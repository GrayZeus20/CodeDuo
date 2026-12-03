/* CodeDuo — Modul Notifikasi & Pengingat Belajar Realtime (Web & PWA).
 * Mendukung desktop Web browser & mobile PWA (Standalone, Service Worker, Web Push API).
 * Fitur realtime:
 *   - Timer presisi ke detik tepat jam pengingat (setTimeout eksak + heartbeat 15 dtk anti clock-drift).
 *   - Reschedule instan & reset lastSentDate otomatis saat jam pengingat diubah.
 *   - Fallback aman untuk Desktop Web Notification (strip `actions` agar tidak TypeError).
 *   - Sinkronisasi realtime lintas tab (storage event) & perubahan izin browser (Permissions API).
 */
'use strict';

import { dueReviewKeys, getStreakRealtime } from './store.js';
import { SFX } from '../sfx.js';
import { showToast } from './uiFeedback.js';

const STORAGE_KEY = 'codeduo_notifications_config';

const DEFAULT_CONFIG = {
  enabled: false,
  time: '19:00', // Jam 19:00 (malam) sebagai default
  streakReminder: true,
  streakDangerAlert: true, // Peringatan darurat otomatis jika streak mau pecah
  srsReminder: true,
  milestoneAlert: true,
  lastSentDate: null,
  lastDangerSentDate: null,
};

const subscribers = new Set();
let exactTimerId = null;
let heartbeatTimerId = null;
let schedulerInitialized = false;
let checkInFlight = false;

function notifySubscribers() {
  subscribers.forEach((fn) => {
    try { fn(); } catch (_) {}
  });
}

/** Memeriksa apakah Notification API didukung oleh browser saat ini */
export function isNotificationSupported() {
  return typeof window !== 'undefined' && 'Notification' in window;
}

/** Memperoleh status izin notifikasi: 'granted' | 'denied' | 'default' | 'unsupported' */
export function getPermissionStatus() {
  if (!isNotificationSupported()) return 'unsupported';
  return Notification.permission;
}

/** Membaca konfigurasi notifikasi dari localStorage */
export function getNotificationSettings() {
  if (typeof localStorage === 'undefined') return { ...DEFAULT_CONFIG };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_CONFIG };
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_CONFIG, ...parsed };
  } catch (_) {
    return { ...DEFAULT_CONFIG };
  }
}

/** Parse format HH:MM dengan fallback aman ke 19:00 */
function parseTimeHM(timeStr) {
  const parts = String(timeStr || '19:00').split(':').map(Number);
  const h = Number.isInteger(parts[0]) && parts[0] >= 0 && parts[0] <= 23 ? parts[0] : 19;
  const m = Number.isInteger(parts[1]) && parts[1] >= 0 && parts[1] <= 59 ? parts[1] : 0;
  return { hour: h, minute: m };
}

/** Format tanggal lokal YYYY-MM-DD */
function getTodayDateStr(now = new Date()) {
  return now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0');
}

/**
 * Menghitung informasi hitung mundur realtime menuju jadwal pengingat berikutnya.
 */
export function getNextReminderInfo(now = new Date()) {
  const cfg = getNotificationSettings();
  const { hour, minute } = parseTimeHM(cfg.time);
  const today = getTodayDateStr(now);
  const sentToday = cfg.lastSentDate === today;

  const target = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hour, minute, 0, 0);
  let isToday = true;
  if (sentToday || target.getTime() <= now.getTime()) {
    /* Jika sudah terkirim hari ini atau waktunya sudah lewat (dan belum terkirim → akan segera dipicu) */
    if (sentToday) {
      target.setDate(target.getDate() + 1);
      isToday = false;
    }
  }

  const remainingMs = Math.max(0, target.getTime() - now.getTime());
  const totalSec = Math.ceil(remainingMs / 1000);
  const hh = Math.floor(totalSec / 3600);
  const mm = Math.floor((totalSec % 3600) / 60);
  const ss = totalSec % 60;
  const formatted = [
    String(hh).padStart(2, '0'),
    String(mm).padStart(2, '0'),
    String(ss).padStart(2, '0'),
  ].join(':');

  return {
    enabled: !!cfg.enabled && !!cfg.streakReminder,
    time: `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`,
    targetTs: target.getTime(),
    remainingMs,
    formatted,
    isToday,
    sentToday,
  };
}

/** Menjadwalkan ulang timer presisi ke milidetik tepat jam pengingat berikutnya */
export function rescheduleRealtimeTimer() {
  if (typeof window === 'undefined') return;
  if (exactTimerId != null) {
    clearTimeout(exactTimerId);
    exactTimerId = null;
  }

  const cfg = getNotificationSettings();
  if (!cfg.enabled || getPermissionStatus() !== 'granted') return;

  const now = new Date();
  const info = getNextReminderInfo(now);

  /* Jika waktu hari ini sudah tiba dan belum terkirim, jalankan segera;
   * jika masih akan datang, jadwalkan setTimeout tepat ke milidetik target (+150ms buffer). */
  const delayMs = info.sentToday
    ? Math.min(info.remainingMs + 200, 60 * 60 * 1000)
    : Math.min(Math.max(150, info.remainingMs + 150), 60 * 60 * 1000);

  exactTimerId = setTimeout(() => {
    exactTimerId = null;
    checkDailyReminder().catch(() => {}).finally(() => {
      rescheduleRealtimeTimer();
    });
  }, delayMs);
}

/** Menyimpan pembaruan konfigurasi notifikasi & langsung menyinkronkan jadwal realtime */
export function updateNotificationSettings(partial) {
  const current = getNotificationSettings();
  const next = { ...current, ...partial };

  /* Jika user mengubah jam pengingat ke waktu baru, reset lastSentDate agar jadwal baru hari ini aktif realtime! */
  const timeChanged = partial && typeof partial.time === 'string' && partial.time !== current.time;
  if (timeChanged && !('lastSentDate' in partial)) {
    next.lastSentDate = null;
  }

  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    }
  } catch (_) {}

  notifySubscribers();

  if (typeof window !== 'undefined') {
    rescheduleRealtimeTimer();
    if (next.enabled && (timeChanged || (partial && partial.enabled === true))) {
      checkDailyReminder().catch(() => {});
    }
  }

  return next;
}

/** Berlangganan perubahan status/pengaturan notifikasi */
export function subscribeNotifications(fn) {
  subscribers.add(fn);
  return () => { subscribers.delete(fn); };
}

/**
 * Meminta izin notifikasi ke browser dengan dukungan Web & PWA.
 * Jika disetujui, otomatis mengaktifkan setting pengingat dan mendaftarkan periodic background sync.
 */
export async function requestNotificationPermission() {
  if (!isNotificationSupported()) {
    return { ok: false, permission: 'unsupported', message: 'Browser ini tidak mendukung notifikasi Web/PWA.' };
  }

  try {
    const permission = await Notification.requestPermission();
    if (permission === 'granted') {
      updateNotificationSettings({ enabled: true });
      registerPeriodicSync().catch(() => {});
      return { ok: true, permission: 'granted' };
    } else {
      updateNotificationSettings({ enabled: false });
      return {
        ok: false,
        permission,
        message: permission === 'denied'
          ? 'Notifikasi diblokir oleh browser. Klik ikon gembok di sebelah alamat web untuk mengizinkan.'
          : 'Izin notifikasi belum diberikan.'
      };
    }
  } catch (err) {
    return { ok: false, permission: getPermissionStatus(), message: err.message };
  }
}

/**
 * Mengirim notifikasi lokal via Service Worker (standar PWA) dengan fallback aman ke Web Notification API.
 * Catatan penting: `new Notification()` TIDAK mendukung properti `actions` (melempar TypeError di Chrome/Edge),
 * jadi properti khusus SW otomatis disaring saat fallback Desktop Web.
 */
export async function sendLocalNotification(title, options = {}) {
  if (!isNotificationSupported() || getPermissionStatus() !== 'granted') {
    return false;
  }

  const defaultOptions = {
    icon: './icon-192.png',
    badge: './icon.svg',
    vibrate: [120, 60, 120],
    renotify: true,
    data: { url: './' },
  };

  const finalOptions = { ...defaultOptions, ...options };

  // 1. Prioritas: Kirim via Service Worker Registration (PWA & Android Mobile Friendly)
  if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator && navigator.serviceWorker.controller) {
    try {
      const reg = await Promise.race([
        navigator.serviceWorker.ready,
        new Promise((_, reject) => setTimeout(() => reject(new Error('SW timeout')), 1200)),
      ]);
      if (reg && typeof reg.showNotification === 'function') {
        await reg.showNotification(title, finalOptions);
        return true;
      }
    } catch (_) {
      // Fallback ke Notification constructor standar
    }
  }

  // 2. Fallback: Standar Notification constructor (Desktop Web / localhost dev tanpa SW aktif)
  try {
    const { actions: _a, vibrate: _v, renotify: _r, ...webOptions } = finalOptions;
    const notif = new Notification(title, webOptions);
    notif.onclick = () => {
      if (typeof window !== 'undefined') {
        window.focus();
        if (finalOptions.data && finalOptions.data.url) {
          const cleanHash = finalOptions.data.url.replace(/^\.\/?/, '');
          if (cleanHash) window.location.hash = cleanHash;
        }
      }
      notif.close();
    };
    return true;
  } catch (err) {
    console.warn('[Notification Error]', err);
    return false;
  }
}

/** Mengirim notifikasi uji coba umum ke pengguna */
export async function sendTestNotification() {
  const perm = getPermissionStatus();
  if (perm !== 'granted') {
    const res = await requestNotificationPermission();
    if (!res.ok) return res;
  }

  const ok = await sendLocalNotification('🤖 Halo dari Bibit! Notifikasi Aktif!', {
    body: 'Notifikasi pengingat belajar CodeDuo berhasil terpasang dan berjalan realtime 🎉',
    tag: 'codeduo-test-notif',
    data: { url: './' },
    actions: [
      { action: 'open', title: 'Buka CodeDuo 🚀' }
    ]
  });

  if (ok) {
    try { SFX.happy(); } catch (_) {}
    return { ok: true, message: 'Notifikasi uji coba berhasil dikirim!' };
  } else {
    return { ok: false, message: 'Gagal mengirim notifikasi. Pastikan izin diizinkan.' };
  }
}

/** Mengirim notifikasi simulasi peringatan streak mau pecah */
export async function sendStreakDangerTestNotification() {
  const perm = getPermissionStatus();
  if (perm !== 'granted') {
    const res = await requestNotificationPermission();
    if (!res.ok) return res;
  }

  const streakInfo = typeof getStreakRealtime === 'function' ? getStreakRealtime() : null;
  const count = (streakInfo && streakInfo.count > 0) ? streakInfo.count : 5;
  const hours = (streakInfo && streakInfo.hoursLeft > 0) ? streakInfo.hoursLeft : 3;

  const ok = await sendLocalNotification(`🔥⚠️ BAHAYA! Streak ${count} Harimu Mau Pecah!`, {
    body: `Contoh simulasi: Tersisa ${hours} jam lagi sebelum tengah malam! Selesaikan 1 kuis kilat sekarang agar streak ${count} harimu tidak hangus.`,
    tag: 'codeduo-streak-danger-test',
    data: { url: './' },
    vibrate: [200, 100, 200, 100, 200],
    actions: [
      { action: 'study', title: 'Selamatkan Streak Sekarang 🔥' }
    ]
  });

  if (ok) {
    try { SFX.pick(); } catch (_) {}
    return { ok: true, message: 'Notifikasi darurat streak mau pecah berhasil dikirim!' };
  } else {
    return { ok: false, message: 'Gagal mengirim notifikasi. Pastikan izin diizinkan.' };
  }
}

/** Mengirim notifikasi selebrasi kenaikan streak harian */
let lastMilestoneNotified = 0;
export async function notifyStreakMilestone(streakCount) {
  const cfg = getNotificationSettings();
  if (!cfg.enabled || !cfg.milestoneAlert || getPermissionStatus() !== 'granted') return;
  if (!streakCount || streakCount <= 0 || streakCount === lastMilestoneNotified) return;
  lastMilestoneNotified = streakCount;

  await sendLocalNotification(`🔥 Luar Biasa! Streak ${streakCount} Hari!`, {
    body: `Kamu konsisten belajar koding hari ini! Pertahankan ritmemu bersama Bibit 🌟`,
    tag: 'codeduo-streak-milestone',
    data: { url: './' }
  });
}

/** Memeriksa jadwal pengingat belajar harian dan mengirim notifikasi tepat waktu */
export async function checkDailyReminder({ force = false } = {}) {
  if (checkInFlight && !force) return false;
  const cfg = getNotificationSettings();
  if (!cfg.enabled || getPermissionStatus() !== 'granted') return false;

  checkInFlight = true;
  try {
    const now = new Date();
    const today = getTodayDateStr(now);
    const streakInfo = typeof getStreakRealtime === 'function' ? getStreakRealtime() : null;

    // 1. PRIORITAS TERTINGGI: Peringatan Darurat Streak Mau Pecah!
    if (streakInfo && streakInfo.streakAtRisk && cfg.streakDangerAlert !== false) {
      const currentHour = now.getHours();
      const { hour: targetHour } = parseTimeHM(cfg.time);
      const isDangerTime = currentHour >= 18 || streakInfo.hoursLeft < 6 || currentHour >= targetHour;

      if ((isDangerTime || force) && (force || cfg.lastDangerSentDate !== today)) {
        const hoursText = streakInfo.hoursLeft > 0
          ? `${streakInfo.hoursLeft} jam lagi`
          : `${streakInfo.minutesLeft} menit lagi`;

        const title = `🔥⚠️ BAHAYA: Streak ${streakInfo.count} Harimu Mau Pecah!`;
        const body = `Tersisa ${hoursText} sebelum tengah malam! Selesaikan 1 kuis kilat sekarang agar streak ${streakInfo.count} harimu tidak hangus.`;

        const sent = await sendLocalNotification(title, {
          body,
          tag: 'codeduo-streak-danger',
          data: { url: './' },
          vibrate: [200, 100, 200, 100, 200],
          actions: [
            { action: 'study', title: 'Selamatkan Streak Sekarang 🔥' }
          ]
        });

        if (sent) {
          if (typeof document !== 'undefined' && document.visibilityState === 'visible') {
            showToast(title, { type: 'warn', duration: 6000 });
          }
          updateNotificationSettings({ lastDangerSentDate: today });
          return true;
        }
      }
    }

    // 2. Pengingat Rutin Harian (Normal Scheduled Reminder)
    if (!force && cfg.lastSentDate === today) {
      return false;
    }

    if (!force && cfg.time) {
      const currentHour = now.getHours();
      const currentMin = now.getMinutes();
      const { hour: targetHour, minute: targetMin } = parseTimeHM(cfg.time);

      if (currentHour < targetHour || (currentHour === targetHour && currentMin < targetMin)) {
        return false; // Belum waktunya
      }
    }

    const hasLearnedToday = streakInfo ? streakInfo.todayCompleted : false;
    const streak = streakInfo ? streakInfo.count : 0;

    // 2a. Pengingat Streak Belajar jika belum belajar hari ini
    if (!hasLearnedToday && cfg.streakReminder) {
      const title = streak > 0
        ? `🔥 Jaga Streak ${streak} Harimu!`
        : `🔥 Waktunya Belajar Koding Hari Ini!`;
      const body = streak > 0
        ? `Bibit sudah menunggu! Selesaikan 1 step kuis singkat agar streak ${streak} harimu tidak terputus.`
        : `Luangkan 3 menit untuk belajar koding bersama Bibit hari ini!`;

      const sent = await sendLocalNotification(title, {
        body,
        tag: 'codeduo-daily-streak-reminder',
        data: { url: './' },
        actions: [
          { action: 'study', title: 'Mulai Belajar 🚀' }
        ]
      });

      if (sent) {
        if (typeof document !== 'undefined' && document.visibilityState === 'visible') {
          showToast(`${title} — ${body}`, { type: 'info', duration: 6000 });
        }
        updateNotificationSettings({ lastSentDate: today });
        return true;
      }
    }

    // 2b. Pengingat Ulangan SRS jika sudah belajar tapi ada kartu ingatan jatuh tempo
    if (hasLearnedToday && cfg.srsReminder && typeof dueReviewKeys === 'function') {
      const dueCount = dueReviewKeys().length;
      if (dueCount > 0) {
        const title = `🧠 Waktunya Ulangan Ingatan (${dueCount} Soal)`;
        const sent = await sendLocalNotification(title, {
          body: `Ada materi koding yang jatuh tempo review hari ini agar makin melekat di ingatanmu.`,
          tag: 'codeduo-srs-reminder',
          data: { url: './#/' },
          actions: [
            { action: 'review', title: 'Ulangi Sekarang 🧠' }
          ]
        });

        if (sent) {
          if (typeof document !== 'undefined' && document.visibilityState === 'visible') {
            showToast(title, { type: 'info', duration: 6000 });
          }
          updateNotificationSettings({ lastSentDate: today });
          return true;
        }
      }
    }

    return false;
  } finally {
    checkInFlight = false;
  }
}

/** Mendaftarkan Periodic Background Sync (Chromium PWA) */
async function registerPeriodicSync() {
  if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return;
  try {
    const reg = await navigator.serviceWorker.ready;
    if (reg.periodicSync) {
      const status = await navigator.permissions.query({ name: 'periodic-background-sync' }).catch(() => null);
      if (status && (status.state === 'granted' || status.state === 'prompt')) {
        await reg.periodicSync.register('codeduo-daily-reminder', {
          minInterval: 12 * 60 * 60 * 1000 // Minimal per 12 jam
        });
      }
    }
  } catch (_) {}
}

/** Menginisialisasi scheduler realtime saat aplikasi aktif di browser/PWA */
export function initNotificationScheduler() {
  if (schedulerInitialized || typeof window === 'undefined') return;
  schedulerInitialized = true;

  // 1. Cek segera setelah booting (delay 1.5 detik) & pasang timer presisi ke detik target
  setTimeout(() => {
    checkDailyReminder().catch(() => {});
    rescheduleRealtimeTimer();
  }, 1500);

  // 2. Heartbeat ringan tiap 15 detik untuk mengantisipasi laptop sleep/wake & perpindahan hari
  heartbeatTimerId = setInterval(() => {
    checkDailyReminder().catch(() => {});
  }, 15 * 1000);

  // 3. Cek & jadwalkan ulang saat tab kembali aktif atau koneksi kembali online
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      checkDailyReminder().catch(() => {});
      rescheduleRealtimeTimer();
      notifySubscribers();
    }
  });

  window.addEventListener('online', () => {
    checkDailyReminder().catch(() => {});
    rescheduleRealtimeTimer();
  });

  // 4. Sinkronisasi realtime lintas tab saat pengaturan diubah di tab lain
  window.addEventListener('storage', (e) => {
    if (e.key === STORAGE_KEY) {
      rescheduleRealtimeTimer();
      notifySubscribers();
    }
  });

  // 5. Dengarkan perubahan izin notifikasi browser secara realtime (ikon gembok address bar)
  if (typeof navigator !== 'undefined' && navigator.permissions && typeof navigator.permissions.query === 'function') {
    navigator.permissions.query({ name: 'notifications' }).then((permStatus) => {
      permStatus.onchange = () => {
        notifySubscribers();
        if (getPermissionStatus() === 'granted') {
          rescheduleRealtimeTimer();
          checkDailyReminder().catch(() => {});
        }
      };
    }).catch(() => {});
  }
}
