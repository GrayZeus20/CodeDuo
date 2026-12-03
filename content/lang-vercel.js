/* CodeDuo — blok konten: topik "Vercel".
 * 1 topik (vercel) × 31 pelajaran (10 Dasar, 10 Menengah, 11 Advance). Total 305 soal.
 * Engine di content.js (barrel) & app.js. Format tipe soal: mc | fill | arrange.
 * ESM murni: dipakai Vite (browser) & Node (test).
 */
'use strict';

const CONTENT_VERCEL = [
  {
    "id": "vercel",
    "name": "Vercel",
    "icon": "▲",
    "color": "#18181b",
    "desc": "Frontend Cloud: Preview URL, Edge Middleware, ISR, dan Functions",
    "lessons": [
      {
        "id": "vercel-1",
        "level": "Dasar",
        "title": "Pengenalan Vercel & Frontend Cloud",
        "exercises": [
          {
            "type": "arrange",
            "q": "Susun alur kerja deploy standar di Vercel:",
            "blocks": [
              "Hubungkan repositori Git ke proyek Vercel",
              "Push fitur baru ke branch feature",
              "Review tampilan di Preview URL PR",
              "Merge ke main untuk Production Deploy"
            ],
            "explain": "Setiap PR mendapat Preview URL sebelum di-merge ke produksi."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Pengenalan Vercel & Frontend Cloud), perintah atau konsep yang berfungsi untuk membangun dan menerbitkan situs otomatis setiap kali ada push ke repositori Git adalah",
            "options": [
              "Git-Driven Deployment",
              "vercel --prod",
              "crons",
              "Fluid Compute"
            ],
            "a": 0,
            "explain": "Git-Driven Deployment digunakan untuk membangun dan menerbitkan situs otomatis setiap kali ada push ke repositori Git."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Pengenalan Vercel & Frontend Cloud), perintah atau konsep yang berfungsi untuk tautan pratinjau HTTPS terisolasi yang dibuat otomatis untuk setiap pull request adalah",
            "options": [
              "cleanUrls: true",
              "Preview URL",
              "Direktori /api",
              "Geolocation Headers (x-vercel-ip-country)"
            ],
            "a": 1,
            "explain": "Preview URL digunakan untuk tautan pratinjau HTTPS terisolasi yang dibuat otomatis untuk setiap pull request."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Pengenalan Vercel & Frontend Cloud), perintah atau konsep yang berfungsi untuk rilis resmi yang otomatis dipetakan ke domain utama saat branch main diperbarui adalah",
            "options": [
              "matcher config",
              "Wildcard Domain (*.app.com)",
              "Production Deployment",
              "Instant Rollback"
            ],
            "a": 2,
            "explain": "Production Deployment digunakan untuk rilis resmi yang otomatis dipetakan ke domain utama saat branch main diperbarui."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Pengenalan Vercel & Frontend Cloud), perintah atau konsep yang berfungsi untuk jaringan CDN global yang menyimpan aset statis dan menjalankan komputasi dekat pengguna adalah",
            "options": [
              "Data Cache",
              "remotePatterns",
              "Client Upload Blob",
              "Vercel Edge Network"
            ],
            "a": 3,
            "explain": "Vercel Edge Network digunakan untuk jaringan CDN global yang menyimpan aset statis dan menjalankan komputasi dekat pengguna."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Pengenalan Vercel & Frontend Cloud), perintah atau konsep yang berfungsi untuk mendeteksi otomatis pengaturan build untuk Next.js, Vite, Astro, Nuxt, dan SvelteKit adalah",
            "options": [
              "Zero-Config Framework Detection",
              "Marketplace Integrations (Neon/Upstash)",
              "Shared UI Package",
              "Attack Challenge Mode"
            ],
            "a": 0,
            "explain": "Zero-Config Framework Detection digunakan untuk mendeteksi otomatis pengaturan build untuk Next.js, Vite, Astro, Nuxt, dan SvelteKit."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Git-Driven Deployment` pada topik Pengenalan Vercel & Frontend Cloud di Vercel?",
            "options": [
              "membangun dan menerbitkan situs otomatis setiap kali ada push ke repositori Git",
              "mengirim jejak Distributed Tracing OpenTelemetry dari Next.js/Functions ke platform APM",
              "spesifikasi folder standar agar framework apa pun dapat memanfaatkan fitur Edge, ISR, dan Functions Vercel",
              "menambahkan dan memverifikasi domain kustom milik pelanggan secara otomatis lewat kode backend"
            ],
            "a": 0,
            "explain": "Git-Driven Deployment berperan untuk membangun dan menerbitkan situs otomatis setiap kali ada push ke repositori Git."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Preview URL` pada topik Pengenalan Vercel & Frontend Cloud di Vercel?",
            "options": [
              "memetakan setiap subdomain atau domain kustom pelanggan ke rute /_sites/[domain] secara dinamis",
              "tautan pratinjau HTTPS terisolasi yang dibuat otomatis untuk setiap pull request",
              "menghindari bentrok jalur berkas /_next/static antar aplikasi berbeda dalam satu domain",
              "menghindari duplikasi panggilan fetch identik dalam satu siklus render server"
            ],
            "a": 1,
            "explain": "Preview URL berperan untuk tautan pratinjau HTTPS terisolasi yang dibuat otomatis untuk setiap pull request."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Production Deployment` pada topik Pengenalan Vercel & Frontend Cloud di Vercel?",
            "options": [
              "mengontrol caching granular pada level komponen atau fungsi data secara eksplisit",
              "mencatat setiap perubahan ENV, domain, dan deployment oleh anggota tim demi kepatuhan audit",
              "rilis resmi yang otomatis dipetakan ke domain utama saat branch main diperbarui",
              "memecah pemrosesan ribuan item menjadi banyak pemanggilan fungsi paralel berukuran kecil"
            ],
            "a": 2,
            "explain": "Production Deployment berperan untuk rilis resmi yang otomatis dipetakan ke domain utama saat branch main diperbarui."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Vercel Edge Network` pada topik Pengenalan Vercel & Frontend Cloud di Vercel?",
            "options": [
              "memvalidasi tanda tangan kriptografis agar endpoint job hanya mengeksekusi permintaan sah",
              "memberi tahu mesin pencari relasi antar versi bahasa halaman yang sama",
              "menjalankan pengujian end-to-end otomatis pada URL pratinjau unik setiap pull request",
              "jaringan CDN global yang menyimpan aset statis dan menjalankan komputasi dekat pengguna"
            ],
            "a": 3,
            "explain": "Vercel Edge Network berperan untuk jaringan CDN global yang menyimpan aset statis dan menjalankan komputasi dekat pengguna."
          }
        ]
      },
      {
        "id": "vercel-2",
        "level": "Dasar",
        "title": "Vercel CLI & Pengembangan Lokal",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Vercel (Vercel CLI & Pengembangan Lokal), perintah atau konsep yang berfungsi untuk menjalankan lingkungan simulasi serverless functions, env, dan routing Vercel di lokal adalah",
            "options": [
              "Apex A Record (76.76.21.21)",
              "s-maxage & stale-while-revalidate",
              "Vercel Image Optimization",
              "vercel dev"
            ],
            "a": 3,
            "explain": "vercel dev digunakan untuk menjalankan lingkungan simulasi serverless functions, env, dan routing Vercel di lokal."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Vercel CLI & Pengembangan Lokal), perintah atau konsep yang berfungsi untuk mengunduh variabel lingkungan proyek Vercel ke berkas .env.local lokal adalah",
            "options": [
              "vercel env pull",
              "Ignored Build Step",
              "Edge Config",
              "Affected Build Filtering"
            ],
            "a": 0,
            "explain": "vercel env pull digunakan untuk mengunduh variabel lingkungan proyek Vercel ke berkas .env.local lokal."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Vercel CLI & Pengembangan Lokal), perintah atau konsep yang berfungsi untuk memicu deployment langsung ke domain produksi dari terminal lokal adalah",
            "options": [
              "turbo.json pipeline",
              "vercel --prod",
              "Offload Tugas Panjang",
              "Vercel Web Analytics"
            ],
            "a": 1,
            "explain": "vercel --prod digunakan untuk memicu deployment langsung ke domain produksi dari terminal lokal."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Vercel CLI & Pengembangan Lokal), perintah atau konsep yang berfungsi untuk menautkan direktori proyek lokal dengan proyek dan tim tertentu di dashboard Vercel adalah",
            "options": [
              "Speed Insights",
              "Layout Shift Inspector",
              "vercel link",
              "AI Rate Limiting (Upstash)"
            ],
            "a": 2,
            "explain": "vercel link digunakan untuk menautkan direktori proyek lokal dengan proyek dan tim tertentu di dashboard Vercel."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Vercel CLI & Pengembangan Lokal), perintah atau konsep yang berfungsi untuk melihat log runtime fungsi produksi atau preview langsung dari terminal adalah",
            "options": [
              "Edge/Fluid Streaming",
              "vercel pull + vercel build",
              "Spend Management Alerts",
              "vercel logs"
            ],
            "a": 3,
            "explain": "vercel logs digunakan untuk melihat log runtime fungsi produksi atau preview langsung dari terminal."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Vercel berikut agar dapat menjalankan lingkungan simulasi serverless functions, env, dan routing Vercel di lokal:",
            "code": "npx ___ dev",
            "accept": [
              "vercel"
            ],
            "explain": "Gunakan vercel untuk menjalankan lingkungan simulasi serverless functions, env, dan routing Vercel di lokal."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Vercel berikut agar dapat mengunduh variabel lingkungan proyek Vercel ke berkas .env.local lokal:",
            "code": "vercel env ___ .env.local",
            "accept": [
              "pull"
            ],
            "explain": "Gunakan pull untuk mengunduh variabel lingkungan proyek Vercel ke berkas .env.local lokal."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Vercel berikut agar dapat memicu deployment langsung ke domain produksi dari terminal lokal:",
            "code": "vercel ___",
            "accept": [
              "--prod"
            ],
            "explain": "Gunakan --prod untuk memicu deployment langsung ke domain produksi dari terminal lokal."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `vercel link` pada topik Vercel CLI & Pengembangan Lokal di Vercel?",
            "options": [
              "rilis resmi yang otomatis dipetakan ke domain utama saat branch main diperbarui",
              "melihat log runtime fungsi produksi atau preview langsung dari terminal",
              "menautkan direktori proyek lokal dengan proyek dan tim tertentu di dashboard Vercel",
              "awalan khusus variabel yang sengaja diekspos ke bundle JavaScript sisi browser"
            ],
            "a": 2,
            "explain": "vercel link berperan untuk menautkan direktori proyek lokal dengan proyek dan tim tertentu di dashboard Vercel."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `vercel logs` pada topik Vercel CLI & Pengembangan Lokal di Vercel?",
            "options": [
              "memisahkan nilai variabel lingkungan (seperti DB URL) secara independen per tahap rilis",
              "mengatur batas waktu maksimum eksekusi fungsi agar proses AI atau report tidak timeout",
              "keterbatasan Web Standard API tanpa akses sistem berkas lokal atau binary native Node.js",
              "melihat log runtime fungsi produksi atau preview langsung dari terminal"
            ],
            "a": 3,
            "explain": "vercel logs berperan untuk melihat log runtime fungsi produksi atau preview langsung dari terminal."
          }
        ]
      },
      {
        "id": "vercel-3",
        "level": "Dasar",
        "title": "Konfigurasi vercel.json",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Vercel (Konfigurasi vercel.json), perintah atau konsep yang berfungsi untuk mengarahkan permintaan URL secara internal ke tujuan lain (seperti SPA fallback index.html) tanpa mengubah address bar adalah",
            "options": [
              "Idempotensi Cron",
              "Trusted Proxy Headers",
              "rewrites",
              "Feature Flags Override"
            ],
            "a": 2,
            "explain": "rewrites digunakan untuk mengarahkan permintaan URL secara internal ke tujuan lain (seperti SPA fallback index.html) tanpa mengubah address bar."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Konfigurasi vercel.json), perintah atau konsep yang berfungsi untuk mengalihkan pengunjung secara permanen (308) atau sementara (307) ke URL baru adalah",
            "options": [
              "Preview Comments",
              "Tool Calling / Structured Output",
              "Source Maps Sentry",
              "redirects"
            ],
            "a": 3,
            "explain": "redirects digunakan untuk mengalihkan pengunjung secara permanen (308) atau sementara (307) ke URL baru."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Konfigurasi vercel.json), perintah atau konsep yang berfungsi untuk menambahkan header HTTP kustom seperti Cache-Control atau CSP berdasarkan pola rute adalah",
            "options": [
              "headers",
              "Function Invocation Metrics",
              "Function Region Placement",
              "Tenant-Scoped Cache Tags"
            ],
            "a": 0,
            "explain": "headers digunakan untuk menambahkan header HTTP kustom seperti Cache-Control atau CSP berdasarkan pola rute."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Konfigurasi vercel.json), perintah atau konsep yang berfungsi untuk menghapus ekstensi .html dari URL publik secara otomatis adalah",
            "options": [
              "Vercel Domains API",
              "cleanUrls: true",
              "Shared Auth Cookie",
              "Precomputed Flags di Middleware"
            ],
            "a": 1,
            "explain": "cleanUrls: true digunakan untuk menghapus ekstensi .html dari URL publik secara otomatis."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Konfigurasi vercel.json), perintah atau konsep yang berfungsi untuk mendaftarkan jadwal eksekusi otomatis endpoint API Serverless melalui vercel.json adalah",
            "options": [
              "Request Memoization",
              "Secure Compute (VPC Peering)",
              "crons",
              "Dead-Letter Alerting"
            ],
            "a": 2,
            "explain": "crons digunakan untuk mendaftarkan jadwal eksekusi otomatis endpoint API Serverless melalui vercel.json."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Vercel berikut agar dapat mengarahkan permintaan URL secara internal ke tujuan lain (seperti SPA fallback index.html) tanpa mengubah address bar:",
            "code": "{\n  \"___\": [{ \"source\": \"/(.*)\", \"destination\": \"/index.html\" }]\n}",
            "accept": [
              "rewrites"
            ],
            "explain": "Gunakan rewrites untuk mengarahkan permintaan URL secara internal ke tujuan lain (seperti SPA fallback index.html) tanpa mengubah address bar."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `redirects` pada topik Konfigurasi vercel.json di Vercel?",
            "options": [
              "memicu deployment langsung ke domain produksi dari terminal lokal",
              "mendaftarkan jadwal eksekusi otomatis endpoint API Serverless melalui vercel.json",
              "model eksekusi modern Vercel yang berbagi satu instance fungsi untuk banyak request konkuren agar hemat biaya",
              "mengalihkan pengunjung secara permanen (308) atau sementara (307) ke URL baru"
            ],
            "a": 3,
            "explain": "redirects berperan untuk mengalihkan pengunjung secara permanen (308) atau sementara (307) ke URL baru."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `headers` pada topik Konfigurasi vercel.json di Vercel?",
            "options": [
              "menambahkan header HTTP kustom seperti Cache-Control atau CSP berdasarkan pola rute",
              "konvensi penempatan berkas fungsi serverless API tanpa perlu framework berat",
              "membaca negara atau kota pengunjung langsung dari header edge tanpa panggilan API luar",
              "menyatukan domain kanonik agar tidak terjadi duplikasi indeks SEO"
            ],
            "a": 0,
            "explain": "headers berperan untuk menambahkan header HTTP kustom seperti Cache-Control atau CSP berdasarkan pola rute."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `cleanUrls: true` pada topik Konfigurasi vercel.json di Vercel?",
            "options": [
              "mendukung banyak subdomain dinamis sekaligus untuk arsitektur SaaS multi-tenant",
              "menghapus ekstensi .html dari URL publik secara otomatis",
              "mengembalikan domain produksi ke deployment sehat sebelumnya dalam hitungan detik tanpa rebuild",
              "mengunduh Google Fonts saat build agar nol layout shift (CLS) dan nol request ke server luar"
            ],
            "a": 1,
            "explain": "cleanUrls: true berperan untuk menghapus ekstensi .html dari URL publik secara otomatis."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `crons` pada topik Konfigurasi vercel.json di Vercel?",
            "options": [
              "daftar domain eksternal yang diizinkan dioptimalkan agar endpoint gambar tidak disalahgunakan",
              "mengunggah berkas besar langsung dari browser ke Blob memakai token sementara agar tidak melewati batas body fungsi",
              "mendaftarkan jadwal eksekusi otomatis endpoint API Serverless melalui vercel.json",
              "memicu permintaan GET berkala ke rute API internal sesuai ekspresi cron UTC"
            ],
            "a": 2,
            "explain": "crons berperan untuk mendaftarkan jadwal eksekusi otomatis endpoint API Serverless melalui vercel.json."
          }
        ]
      },
      {
        "id": "vercel-4",
        "level": "Dasar",
        "title": "Environment Variables & Secrets",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Vercel (Environment Variables & Secrets), perintah atau konsep yang berfungsi untuk memisahkan nilai variabel lingkungan (seperti DB URL) secara independen per tahap rilis adalah",
            "options": [
              "REST API Deployments",
              "Scope Development / Preview / Production",
              "Middleware Hostname Rewrite",
              "Cross-Zone Asset Prefix"
            ],
            "a": 1,
            "explain": "Scope Development / Preview / Production digunakan untuk memisahkan nilai variabel lingkungan (seperti DB URL) secara independen per tahap rilis."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Environment Variables & Secrets), perintah atau konsep yang berfungsi untuk awalan khusus variabel yang sengaja diekspos ke bundle JavaScript sisi browser adalah",
            "options": [
              "Independent Deployments",
              "Dynamic IO & use cache",
              "NEXT_PUBLIC_ / VITE_",
              "RBAC Tim & Audit Logs"
            ],
            "a": 2,
            "explain": "NEXT_PUBLIC_ / VITE_ digunakan untuk awalan khusus variabel yang sengaja diekspos ke bundle JavaScript sisi browser."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Environment Variables & Secrets), perintah atau konsep yang berfungsi untuk opsi keamanan yang menyembunyikan nilai rahasia agar tidak bisa dibaca ulang di dashboard adalah",
            "options": [
              "Kill Switch Instan",
              "Webhook Signature Verification",
              "hreflang Metadata",
              "Sensitive Environment Variables"
            ],
            "a": 3,
            "explain": "Sensitive Environment Variables digunakan untuk opsi keamanan yang menyembunyikan nilai rahasia agar tidak bisa dibaca ulang di dashboard."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Environment Variables & Secrets), perintah atau konsep yang berfungsi untuk variabel bawaan otomatis berisi hostname deployment aktif saat ini adalah",
            "options": [
              "System Env (VERCEL_URL)",
              "Localized Static Paths",
              "Timeout Alignment",
              "Immutable Deployment History"
            ],
            "a": 0,
            "explain": "System Env (VERCEL_URL) digunakan untuk variabel bawaan otomatis berisi hostname deployment aktif saat ini."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Environment Variables & Secrets), perintah atau konsep yang berfungsi untuk berbagi konfigurasi umum lintas banyak proyek dalam satu tim Vercel adalah",
            "options": [
              "Multi-Region Function Failover",
              "Shared Environment Variables",
              "Edge Middleware + Edge Config",
              "Zero-Config Framework Detection"
            ],
            "a": 1,
            "explain": "Shared Environment Variables digunakan untuk berbagi konfigurasi umum lintas banyak proyek dalam satu tim Vercel."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Scope Development / Preview / Production` pada topik Environment Variables & Secrets di Vercel?",
            "options": [
              "menjalankan logika autentikasi, lokalisasi, atau rewrite cepat sebelum rute halaman diproses",
              "memisahkan nilai variabel lingkungan (seperti DB URL) secara independen per tahap rilis",
              "target CNAME standar untuk menghubungkan subdomain seperti www atau app ke Vercel",
              "menyimpan hasil fetch sisi server lintas permintaan dan deployment di infrastruktur Vercel"
            ],
            "a": 1,
            "explain": "Scope Development / Preview / Production berperan untuk memisahkan nilai variabel lingkungan (seperti DB URL) secara independen per tahap rilis."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `NEXT_PUBLIC_ / VITE_` pada topik Environment Variables & Secrets di Vercel?",
            "options": [
              "menyajikan respons cepat dari cache edge sembari menyegarkan data baru secara asinkron",
              "mengubah ukuran dan format gambar (AVIF/WebP) sesuai lebar layar perangkat secara on-demand",
              "awalan khusus variabel yang sengaja diekspos ke bundle JavaScript sisi browser",
              "menghubungkan PostgreSQL serverless dan Redis langsung dengan sinkronisasi ENV otomatis"
            ],
            "a": 2,
            "explain": "NEXT_PUBLIC_ / VITE_ berperan untuk awalan khusus variabel yang sengaja diekspos ke bundle JavaScript sisi browser."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Sensitive Environment Variables` pada topik Environment Variables & Secrets di Vercel?",
            "options": [
              "penyimpanan JSON ultra-cepat (<1ms baca) untuk feature flag, mode maintenance, dan daftar blokir",
              "hanya men-deploy aplikasi monorepo yang kodenya benar-benar terdampak oleh perubahan commit",
              "memblokir, menantang, atau membatasi laju trafik berdasarkan IP, negara, atau pola path",
              "opsi keamanan yang menyembunyikan nilai rahasia agar tidak bisa dibaca ulang di dashboard"
            ],
            "a": 3,
            "explain": "Sensitive Environment Variables berperan untuk opsi keamanan yang menyembunyikan nilai rahasia agar tidak bisa dibaca ulang di dashboard."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `System Env (VERCEL_URL)` pada topik Environment Variables & Secrets di Vercel?",
            "options": [
              "variabel bawaan otomatis berisi hostname deployment aktif saat ini",
              "memecah pekerjaan berat dari cron ke antrean latar belakang agar tidak menyentuh batas timeout",
              "pelacakan kunjungan halaman ramah privasi tanpa cookie pelacak yang mengganggu pengguna",
              "memeriksa responsivitas klik tombol untuk mengoptimalkan metrik INP"
            ],
            "a": 0,
            "explain": "System Env (VERCEL_URL) berperan untuk variabel bawaan otomatis berisi hostname deployment aktif saat ini."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Shared Environment Variables` pada topik Environment Variables & Secrets di Vercel?",
            "options": [
              "menyoroti elemen halaman yang bergeser saat loading guna memperbaiki skor CLS",
              "berbagi konfigurasi umum lintas banyak proyek dalam satu tim Vercel",
              "membatasi jumlah prompt per pengguna agar biaya token API tetap terkendali",
              "menahan promosi domain produksi hingga pengujian E2E Playwright pada Preview URL lulus"
            ],
            "a": 1,
            "explain": "Shared Environment Variables berperan untuk berbagi konfigurasi umum lintas banyak proyek dalam satu tim Vercel."
          }
        ]
      },
      {
        "id": "vercel-5",
        "level": "Dasar",
        "title": "Vercel Functions (Serverless)",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Vercel (Vercel Functions (Serverless)), perintah atau konsep yang berfungsi untuk konvensi penempatan berkas fungsi serverless API tanpa perlu framework berat adalah",
            "options": [
              "Direktori /api",
              "Secret Rotation Workflow",
              "Locale Cookie Override",
              "Circuit Breaker Fallback"
            ],
            "a": 0,
            "explain": "Direktori /api digunakan untuk konvensi penempatan berkas fungsi serverless API tanpa perlu framework berat."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Vercel Functions (Serverless)), perintah atau konsep yang berfungsi untuk model eksekusi modern Vercel yang berbagi satu instance fungsi untuk banyak request konkuren agar hemat biaya adalah",
            "options": [
              "Cookie HttpOnly Forwarding",
              "Fluid Compute",
              "Smoke Test Post-Deploy",
              "ISR + On-Demand Revalidation"
            ],
            "a": 1,
            "explain": "Fluid Compute digunakan untuk model eksekusi modern Vercel yang berbagi satu instance fungsi untuk banyak request konkuren agar hemat biaya."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Vercel Functions (Serverless)), perintah atau konsep yang berfungsi untuk mengatur batas waktu maksimum eksekusi fungsi agar proses AI atau report tidak timeout adalah",
            "options": [
              "Preview URL + Deployment Checks",
              "Production Deployment",
              "maxDuration",
              "vercel logs"
            ],
            "a": 2,
            "explain": "maxDuration digunakan untuk mengatur batas waktu maksimum eksekusi fungsi agar proses AI atau report tidak timeout."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Vercel Functions (Serverless)), perintah atau konsep yang berfungsi untuk menjalankan tugas asinkron latar belakang setelah respons HTTP selesai dikirim adalah",
            "options": [
              "vercel link",
              "Scope Development / Preview / Production",
              "maxDuration",
              "waitUntil() (@vercel/functions)"
            ],
            "a": 3,
            "explain": "waitUntil() (@vercel/functions) digunakan untuk menjalankan tugas asinkron latar belakang setelah respons HTTP selesai dikirim."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Vercel Functions (Serverless)), perintah atau konsep yang berfungsi untuk mengalirkan chunk data secara bertahap agar pengguna menerima byte pertama lebih cepat adalah",
            "options": [
              "Streaming Responses",
              "Fluid Compute",
              "NextResponse.rewrite()",
              "Incremental Static Regeneration (ISR)"
            ],
            "a": 0,
            "explain": "Streaming Responses digunakan untuk mengalirkan chunk data secara bertahap agar pengguna menerima byte pertama lebih cepat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Direktori /api` pada topik Vercel Functions (Serverless) di Vercel?",
            "options": [
              "konvensi penempatan berkas fungsi serverless API tanpa perlu framework berat",
              "membagikan hasil cache build antar developer dan CI sehingga paket yang tak berubah dibuild dalam milidetik",
              "memeriksa riwayat kode status dan durasi eksekusi setiap jadwal cron di dashboard",
              "mengukur Real User Monitoring (LCP, INP, CLS, TTFB) dari perangkat pengunjung sesungguhnya"
            ],
            "a": 0,
            "explain": "Direktori /api berperan untuk konvensi penempatan berkas fungsi serverless API tanpa perlu framework berat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Fluid Compute` pada topik Vercel Functions (Serverless) di Vercel?",
            "options": [
              "membaca IP asli klien secara aman dari header x-forwarded-for yang disetel edge Vercel",
              "model eksekusi modern Vercel yang berbagi satu instance fungsi untuk banyak request konkuren agar hemat biaya",
              "menguji nyala/mati fitur langsung dari Vercel Toolbar tanpa mengubah kode atau database",
              "menjaga koneksi streaming respons AI tetap aktif tanpa terputus batas timeout pendek"
            ],
            "a": 1,
            "explain": "Fluid Compute berperan untuk model eksekusi modern Vercel yang berbagi satu instance fungsi untuk banyak request konkuren agar hemat biaya."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `maxDuration` pada topik Vercel Functions (Serverless) di Vercel?",
            "options": [
              "meminta model AI menghasilkan objek JSON tervalidasi skema Zod atau memanggil fungsi",
              "mengunggah peta sumber saat build agar stack trace error produksi terbaca jelas",
              "mengatur batas waktu maksimum eksekusi fungsi agar proses AI atau report tidak timeout",
              "mengutamakan halaman statis & ISR untuk mengurangi jumlah pemanggilan Serverless Function"
            ],
            "a": 2,
            "explain": "maxDuration berperan untuk mengatur batas waktu maksimum eksekusi fungsi agar proses AI atau report tidak timeout."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `waitUntil() (@vercel/functions)` pada topik Vercel Functions (Serverless) di Vercel?",
            "options": [
              "menempatkan wilayah eksekusi fungsi sedekat mungkin dengan lokasi database utama",
              "melakukan revalidasi cache hanya untuk satu tenant pelanggan tanpa menghapus cache pelanggan lain",
              "memigrasikan situs legacy halaman demi halaman ke frontend modern menggunakan fallback rewrite",
              "menjalankan tugas asinkron latar belakang setelah respons HTTP selesai dikirim"
            ],
            "a": 3,
            "explain": "waitUntil() (@vercel/functions) berperan untuk menjalankan tugas asinkron latar belakang setelah respons HTTP selesai dikirim."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Streaming Responses` pada topik Vercel Functions (Serverless) di Vercel?",
            "options": [
              "mengalirkan chunk data secara bertahap agar pengguna menerima byte pertama lebih cepat",
              "membagikan sesi login lintas zona menggunakan cookie pada domain induk yang sama",
              "mengevaluasi feature flag di edge lalu menuliskan varian ke URL rewrite agar halaman tetap bisa di-cache",
              "mengautentikasi Vercel Functions ke AWS/GCP tanpa menyimpan kredensial kunci panjang permanen"
            ],
            "a": 0,
            "explain": "Streaming Responses berperan untuk mengalirkan chunk data secara bertahap agar pengguna menerima byte pertama lebih cepat."
          }
        ]
      },
      {
        "id": "vercel-6",
        "level": "Dasar",
        "title": "Edge Middleware & Edge Functions",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Vercel (Edge Middleware & Edge Functions), perintah atau konsep yang berfungsi untuk menjalankan logika autentikasi, lokalisasi, atau rewrite cepat sebelum rute halaman diproses adalah",
            "options": [
              "Git-Driven Deployment",
              "vercel --prod",
              "crons",
              "middleware.ts"
            ],
            "a": 3,
            "explain": "middleware.ts digunakan untuk menjalankan logika autentikasi, lokalisasi, atau rewrite cepat sebelum rute halaman diproses."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Edge Middleware & Edge Functions), perintah atau konsep yang berfungsi untuk membatasi jalur URL mana saja yang memicu eksekusi Edge Middleware agar aset statis tidak terbebani adalah",
            "options": [
              "matcher config",
              "cleanUrls: true",
              "Direktori /api",
              "Geolocation Headers (x-vercel-ip-country)"
            ],
            "a": 0,
            "explain": "matcher config digunakan untuk membatasi jalur URL mana saja yang memicu eksekusi Edge Middleware agar aset statis tidak terbebani."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Edge Middleware & Edge Functions), perintah atau konsep yang berfungsi untuk membaca negara atau kota pengunjung langsung dari header edge tanpa panggilan API luar adalah",
            "options": [
              "matcher config",
              "Geolocation Headers (x-vercel-ip-country)",
              "Wildcard Domain (*.app.com)",
              "Instant Rollback"
            ],
            "a": 1,
            "explain": "Geolocation Headers (x-vercel-ip-country) digunakan untuk membaca negara atau kota pengunjung langsung dari header edge tanpa panggilan API luar."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Edge Middleware & Edge Functions), perintah atau konsep yang berfungsi untuk menampilkan konten rute berbeda (mis. eksperimen A/B) dengan tetap mempertahankan URL browser adalah",
            "options": [
              "Data Cache",
              "remotePatterns",
              "NextResponse.rewrite()",
              "Client Upload Blob"
            ],
            "a": 2,
            "explain": "NextResponse.rewrite() digunakan untuk menampilkan konten rute berbeda (mis. eksperimen A/B) dengan tetap mempertahankan URL browser."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Edge Middleware & Edge Functions), perintah atau konsep yang berfungsi untuk keterbatasan Web Standard API tanpa akses sistem berkas lokal atau binary native Node.js adalah",
            "options": [
              "Marketplace Integrations (Neon/Upstash)",
              "Shared UI Package",
              "Attack Challenge Mode",
              "Edge Runtime Constraints"
            ],
            "a": 3,
            "explain": "Edge Runtime Constraints digunakan untuk keterbatasan Web Standard API tanpa akses sistem berkas lokal atau binary native Node.js."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `middleware.ts` pada topik Edge Middleware & Edge Functions di Vercel?",
            "options": [
              "mengirim jejak Distributed Tracing OpenTelemetry dari Next.js/Functions ke platform APM",
              "spesifikasi folder standar agar framework apa pun dapat memanfaatkan fitur Edge, ISR, dan Functions Vercel",
              "menambahkan dan memverifikasi domain kustom milik pelanggan secara otomatis lewat kode backend",
              "menjalankan logika autentikasi, lokalisasi, atau rewrite cepat sebelum rute halaman diproses"
            ],
            "a": 3,
            "explain": "middleware.ts berperan untuk menjalankan logika autentikasi, lokalisasi, atau rewrite cepat sebelum rute halaman diproses."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `matcher config` pada topik Edge Middleware & Edge Functions di Vercel?",
            "options": [
              "membatasi jalur URL mana saja yang memicu eksekusi Edge Middleware agar aset statis tidak terbebani",
              "memetakan setiap subdomain atau domain kustom pelanggan ke rute /_sites/[domain] secara dinamis",
              "menghindari bentrok jalur berkas /_next/static antar aplikasi berbeda dalam satu domain",
              "menghindari duplikasi panggilan fetch identik dalam satu siklus render server"
            ],
            "a": 0,
            "explain": "matcher config berperan untuk membatasi jalur URL mana saja yang memicu eksekusi Edge Middleware agar aset statis tidak terbebani."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Geolocation Headers (x-vercel-ip-country)` pada topik Edge Middleware & Edge Functions di Vercel?",
            "options": [
              "mengontrol caching granular pada level komponen atau fungsi data secara eksplisit",
              "membaca negara atau kota pengunjung langsung dari header edge tanpa panggilan API luar",
              "mencatat setiap perubahan ENV, domain, dan deployment oleh anggota tim demi kepatuhan audit",
              "memecah pemrosesan ribuan item menjadi banyak pemanggilan fungsi paralel berukuran kecil"
            ],
            "a": 1,
            "explain": "Geolocation Headers (x-vercel-ip-country) berperan untuk membaca negara atau kota pengunjung langsung dari header edge tanpa panggilan API luar."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `NextResponse.rewrite()` pada topik Edge Middleware & Edge Functions di Vercel?",
            "options": [
              "memvalidasi tanda tangan kriptografis agar endpoint job hanya mengeksekusi permintaan sah",
              "memberi tahu mesin pencari relasi antar versi bahasa halaman yang sama",
              "menampilkan konten rute berbeda (mis. eksperimen A/B) dengan tetap mempertahankan URL browser",
              "menjalankan pengujian end-to-end otomatis pada URL pratinjau unik setiap pull request"
            ],
            "a": 2,
            "explain": "NextResponse.rewrite() berperan untuk menampilkan konten rute berbeda (mis. eksperimen A/B) dengan tetap mempertahankan URL browser."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Edge Runtime Constraints` pada topik Edge Middleware & Edge Functions di Vercel?",
            "options": [
              "menyelaraskan timeout panggilan fetch backend agar lebih pendek dari maxDuration fungsi",
              "menyimpan setiap rilis terdahulu secara utuh sehingga rollback selalu instan dan pasti",
              "melindungi pengguna dari error rilis baru dan ketidakcocokan versi aset",
              "keterbatasan Web Standard API tanpa akses sistem berkas lokal atau binary native Node.js"
            ],
            "a": 3,
            "explain": "Edge Runtime Constraints berperan untuk keterbatasan Web Standard API tanpa akses sistem berkas lokal atau binary native Node.js."
          }
        ]
      },
      {
        "id": "vercel-7",
        "level": "Dasar",
        "title": "Domain Kustom, DNS & SSL Otomatis",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Vercel (Domain Kustom, DNS & SSL Otomatis), perintah atau konsep yang berfungsi untuk menerbitkan dan memperbarui sertifikat HTTPS otomatis segera setelah domain terverifikasi adalah",
            "options": [
              "Apex A Record (76.76.21.21)",
              "s-maxage & stale-while-revalidate",
              "Auto TLS Provisioning",
              "Vercel Image Optimization"
            ],
            "a": 2,
            "explain": "Auto TLS Provisioning digunakan untuk menerbitkan dan memperbarui sertifikat HTTPS otomatis segera setelah domain terverifikasi."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Domain Kustom, DNS & SSL Otomatis), perintah atau konsep yang berfungsi untuk alamat IP anycast Vercel untuk mengarahkan domain akar ke jaringan edge Vercel adalah",
            "options": [
              "Ignored Build Step",
              "Edge Config",
              "Affected Build Filtering",
              "Apex A Record (76.76.21.21)"
            ],
            "a": 3,
            "explain": "Apex A Record (76.76.21.21) digunakan untuk alamat IP anycast Vercel untuk mengarahkan domain akar ke jaringan edge Vercel."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Domain Kustom, DNS & SSL Otomatis), perintah atau konsep yang berfungsi untuk target CNAME standar untuk menghubungkan subdomain seperti www atau app ke Vercel adalah",
            "options": [
              "cname.vercel-dns.com",
              "turbo.json pipeline",
              "Offload Tugas Panjang",
              "Vercel Web Analytics"
            ],
            "a": 0,
            "explain": "cname.vercel-dns.com digunakan untuk target CNAME standar untuk menghubungkan subdomain seperti www atau app ke Vercel."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Domain Kustom, DNS & SSL Otomatis), perintah atau konsep yang berfungsi untuk mendukung banyak subdomain dinamis sekaligus untuk arsitektur SaaS multi-tenant adalah",
            "options": [
              "Speed Insights",
              "Wildcard Domain (*.app.com)",
              "Layout Shift Inspector",
              "AI Rate Limiting (Upstash)"
            ],
            "a": 1,
            "explain": "Wildcard Domain (*.app.com) digunakan untuk mendukung banyak subdomain dinamis sekaligus untuk arsitektur SaaS multi-tenant."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Domain Kustom, DNS & SSL Otomatis), perintah atau konsep yang berfungsi untuk menyatukan domain kanonik agar tidak terjadi duplikasi indeks SEO adalah",
            "options": [
              "Edge/Fluid Streaming",
              "vercel pull + vercel build",
              "Redirect www ke non-www",
              "Spend Management Alerts"
            ],
            "a": 2,
            "explain": "Redirect www ke non-www digunakan untuk menyatukan domain kanonik agar tidak terjadi duplikasi indeks SEO."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Auto TLS Provisioning` pada topik Domain Kustom, DNS & SSL Otomatis di Vercel?",
            "options": [
              "membuka fitur baru ke 5% lalu 25% pengguna berdasarkan hash deterministik ID pengguna",
              "menjalankan tugas latar belakang tahan gagal dengan retry, delay, dan fan-out di arsitektur serverless",
              "menerbitkan dan memperbarui sertifikat HTTPS otomatis segera setelah domain terverifikasi",
              "menghasilkan halaman statis terpisah per bahasa agar SEO tiap wilayah optimal"
            ],
            "a": 2,
            "explain": "Auto TLS Provisioning berperan untuk menerbitkan dan memperbarui sertifikat HTTPS otomatis segera setelah domain terverifikasi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Apex A Record (76.76.21.21)` pada topik Domain Kustom, DNS & SSL Otomatis di Vercel?",
            "options": [
              "menghormati pilihan bahasa manual pengguna di atas deteksi otomatis geografis",
              "menyajikan data cache terakhir jika API backend eksternal sedang mengalami gangguan",
              "mengalihkan eksekusi fungsi otomatis ke wilayah terdekat jika satu region cloud terganggu",
              "alamat IP anycast Vercel untuk mengarahkan domain akar ke jaringan edge Vercel"
            ],
            "a": 3,
            "explain": "Apex A Record (76.76.21.21) berperan untuk alamat IP anycast Vercel untuk mengarahkan domain akar ke jaringan edge Vercel."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `cname.vercel-dns.com` pada topik Domain Kustom, DNS & SSL Otomatis di Vercel?",
            "options": [
              "target CNAME standar untuk menghubungkan subdomain seperti www atau app ke Vercel",
              "memverifikasi endpoint /health dan alur kritis segera setelah produksi diperbarui",
              "menggabungkan kecepatan CDN statis dengan kesegaran data dinamis secara efisien",
              "jaringan CDN global yang menyimpan aset statis dan menjalankan komputasi dekat pengguna"
            ],
            "a": 0,
            "explain": "cname.vercel-dns.com berperan untuk target CNAME standar untuk menghubungkan subdomain seperti www atau app ke Vercel."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Wildcard Domain (*.app.com)` pada topik Domain Kustom, DNS & SSL Otomatis di Vercel?",
            "options": [
              "rilis resmi yang otomatis dipetakan ke domain utama saat branch main diperbarui",
              "mendukung banyak subdomain dinamis sekaligus untuk arsitektur SaaS multi-tenant",
              "melihat log runtime fungsi produksi atau preview langsung dari terminal",
              "awalan khusus variabel yang sengaja diekspos ke bundle JavaScript sisi browser"
            ],
            "a": 1,
            "explain": "Wildcard Domain (*.app.com) berperan untuk mendukung banyak subdomain dinamis sekaligus untuk arsitektur SaaS multi-tenant."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Redirect www ke non-www` pada topik Domain Kustom, DNS & SSL Otomatis di Vercel?",
            "options": [
              "memisahkan nilai variabel lingkungan (seperti DB URL) secara independen per tahap rilis",
              "mengatur batas waktu maksimum eksekusi fungsi agar proses AI atau report tidak timeout",
              "menyatukan domain kanonik agar tidak terjadi duplikasi indeks SEO",
              "keterbatasan Web Standard API tanpa akses sistem berkas lokal atau binary native Node.js"
            ],
            "a": 2,
            "explain": "Redirect www ke non-www berperan untuk menyatukan domain kanonik agar tidak terjadi duplikasi indeks SEO."
          }
        ]
      },
      {
        "id": "vercel-8",
        "level": "Dasar",
        "title": "Caching, ISR & On-Demand Revalidation",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Vercel (Caching, ISR & On-Demand Revalidation), perintah atau konsep yang berfungsi untuk memperbarui halaman statis di latar belakang tanpa perlu membangun ulang seluruh situs adalah",
            "options": [
              "Idempotensi Cron",
              "Incremental Static Regeneration (ISR)",
              "Trusted Proxy Headers",
              "Feature Flags Override"
            ],
            "a": 1,
            "explain": "Incremental Static Regeneration (ISR) digunakan untuk memperbarui halaman statis di latar belakang tanpa perlu membangun ulang seluruh situs."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Caching, ISR & On-Demand Revalidation), perintah atau konsep yang berfungsi untuk menghapus cache halaman spesifik seketika saat data di CMS atau database berubah adalah",
            "options": [
              "Preview Comments",
              "Tool Calling / Structured Output",
              "revalidatePath() / revalidateTag()",
              "Source Maps Sentry"
            ],
            "a": 2,
            "explain": "revalidatePath() / revalidateTag() digunakan untuk menghapus cache halaman spesifik seketika saat data di CMS atau database berubah."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Caching, ISR & On-Demand Revalidation), perintah atau konsep yang berfungsi untuk header khusus untuk mengatur perilaku cache di CDN Vercel terpisah dari cache browser adalah",
            "options": [
              "Function Invocation Metrics",
              "Function Region Placement",
              "Tenant-Scoped Cache Tags",
              "CDN-Cache-Control"
            ],
            "a": 3,
            "explain": "CDN-Cache-Control digunakan untuk header khusus untuk mengatur perilaku cache di CDN Vercel terpisah dari cache browser."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Caching, ISR & On-Demand Revalidation), perintah atau konsep yang berfungsi untuk menyajikan respons cepat dari cache edge sembari menyegarkan data baru secara asinkron adalah",
            "options": [
              "s-maxage & stale-while-revalidate",
              "Vercel Domains API",
              "Shared Auth Cookie",
              "Precomputed Flags di Middleware"
            ],
            "a": 0,
            "explain": "s-maxage & stale-while-revalidate digunakan untuk menyajikan respons cepat dari cache edge sembari menyegarkan data baru secara asinkron."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Caching, ISR & On-Demand Revalidation), perintah atau konsep yang berfungsi untuk menyimpan hasil fetch sisi server lintas permintaan dan deployment di infrastruktur Vercel adalah",
            "options": [
              "Request Memoization",
              "Data Cache",
              "Secure Compute (VPC Peering)",
              "Dead-Letter Alerting"
            ],
            "a": 1,
            "explain": "Data Cache digunakan untuk menyimpan hasil fetch sisi server lintas permintaan dan deployment di infrastruktur Vercel."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Incremental Static Regeneration (ISR)` pada topik Caching, ISR & On-Demand Revalidation di Vercel?",
            "options": [
              "memantau ambang batas galat 5xx sebagai acuan apakah rilis fitur baru boleh dilanjutkan",
              "memperbarui halaman statis di latar belakang tanpa perlu membangun ulang seluruh situs",
              "tautan pratinjau HTTPS terisolasi yang dibuat otomatis untuk setiap pull request",
              "menautkan direktori proyek lokal dengan proyek dan tim tertentu di dashboard Vercel"
            ],
            "a": 1,
            "explain": "Incremental Static Regeneration (ISR) berperan untuk memperbarui halaman statis di latar belakang tanpa perlu membangun ulang seluruh situs."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `revalidatePath() / revalidateTag()` pada topik Caching, ISR & On-Demand Revalidation di Vercel?",
            "options": [
              "memicu deployment langsung ke domain produksi dari terminal lokal",
              "mendaftarkan jadwal eksekusi otomatis endpoint API Serverless melalui vercel.json",
              "menghapus cache halaman spesifik seketika saat data di CMS atau database berubah",
              "model eksekusi modern Vercel yang berbagi satu instance fungsi untuk banyak request konkuren agar hemat biaya"
            ],
            "a": 2,
            "explain": "revalidatePath() / revalidateTag() berperan untuk menghapus cache halaman spesifik seketika saat data di CMS atau database berubah."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `CDN-Cache-Control` pada topik Caching, ISR & On-Demand Revalidation di Vercel?",
            "options": [
              "konvensi penempatan berkas fungsi serverless API tanpa perlu framework berat",
              "membaca negara atau kota pengunjung langsung dari header edge tanpa panggilan API luar",
              "menyatukan domain kanonik agar tidak terjadi duplikasi indeks SEO",
              "header khusus untuk mengatur perilaku cache di CDN Vercel terpisah dari cache browser"
            ],
            "a": 3,
            "explain": "CDN-Cache-Control berperan untuk header khusus untuk mengatur perilaku cache di CDN Vercel terpisah dari cache browser."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `s-maxage & stale-while-revalidate` pada topik Caching, ISR & On-Demand Revalidation di Vercel?",
            "options": [
              "menyajikan respons cepat dari cache edge sembari menyegarkan data baru secara asinkron",
              "mendukung banyak subdomain dinamis sekaligus untuk arsitektur SaaS multi-tenant",
              "mengembalikan domain produksi ke deployment sehat sebelumnya dalam hitungan detik tanpa rebuild",
              "mengunduh Google Fonts saat build agar nol layout shift (CLS) dan nol request ke server luar"
            ],
            "a": 0,
            "explain": "s-maxage & stale-while-revalidate berperan untuk menyajikan respons cepat dari cache edge sembari menyegarkan data baru secara asinkron."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Data Cache` pada topik Caching, ISR & On-Demand Revalidation di Vercel?",
            "options": [
              "daftar domain eksternal yang diizinkan dioptimalkan agar endpoint gambar tidak disalahgunakan",
              "menyimpan hasil fetch sisi server lintas permintaan dan deployment di infrastruktur Vercel",
              "mengunggah berkas besar langsung dari browser ke Blob memakai token sementara agar tidak melewati batas body fungsi",
              "memicu permintaan GET berkala ke rute API internal sesuai ekspresi cron UTC"
            ],
            "a": 1,
            "explain": "Data Cache berperan untuk menyimpan hasil fetch sisi server lintas permintaan dan deployment di infrastruktur Vercel."
          }
        ]
      },
      {
        "id": "vercel-9",
        "level": "Dasar",
        "title": "Instant Rollback & Skew Protection",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Vercel (Instant Rollback & Skew Protection), perintah atau konsep yang berfungsi untuk mengembalikan domain produksi ke deployment sehat sebelumnya dalam hitungan detik tanpa rebuild adalah",
            "options": [
              "Instant Rollback",
              "REST API Deployments",
              "Middleware Hostname Rewrite",
              "Cross-Zone Asset Prefix"
            ],
            "a": 0,
            "explain": "Instant Rollback digunakan untuk mengembalikan domain produksi ke deployment sehat sebelumnya dalam hitungan detik tanpa rebuild."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Instant Rollback & Skew Protection), perintah atau konsep yang berfungsi untuk memastikan browser yang membuka versi lama tetap memanggil aset dan API dari deployment versi yang sama adalah",
            "options": [
              "Independent Deployments",
              "Skew Protection",
              "Dynamic IO & use cache",
              "RBAC Tim & Audit Logs"
            ],
            "a": 1,
            "explain": "Skew Protection digunakan untuk memastikan browser yang membuka versi lama tetap memanggil aset dan API dari deployment versi yang sama."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Instant Rollback & Skew Protection), perintah atau konsep yang berfungsi untuk menautkan domain tetap seperti staging.app.com ke branch pengembangan tertentu adalah",
            "options": [
              "Kill Switch Instan",
              "Webhook Signature Verification",
              "Deployment Aliases",
              "hreflang Metadata"
            ],
            "a": 2,
            "explain": "Deployment Aliases digunakan untuk menautkan domain tetap seperti staging.app.com ke branch pengembangan tertentu."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Instant Rollback & Skew Protection), perintah atau konsep yang berfungsi untuk mempromosikan artefak Preview Deployment yang sudah lulus QA langsung menjadi produksi tanpa build ulang adalah",
            "options": [
              "Localized Static Paths",
              "Timeout Alignment",
              "Immutable Deployment History",
              "Promote to Production"
            ],
            "a": 3,
            "explain": "Promote to Production digunakan untuk mempromosikan artefak Preview Deployment yang sudah lulus QA langsung menjadi produksi tanpa build ulang."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Instant Rollback & Skew Protection), perintah atau konsep yang berfungsi untuk melewati build otomatis ketika commit hanya mengubah berkas dokumentasi seperti README.md adalah",
            "options": [
              "Ignored Build Step",
              "Multi-Region Function Failover",
              "Edge Middleware + Edge Config",
              "Zero-Config Framework Detection"
            ],
            "a": 0,
            "explain": "Ignored Build Step digunakan untuk melewati build otomatis ketika commit hanya mengubah berkas dokumentasi seperti README.md."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Instant Rollback` pada topik Instant Rollback & Skew Protection di Vercel?",
            "options": [
              "mengembalikan domain produksi ke deployment sehat sebelumnya dalam hitungan detik tanpa rebuild",
              "menjalankan logika autentikasi, lokalisasi, atau rewrite cepat sebelum rute halaman diproses",
              "target CNAME standar untuk menghubungkan subdomain seperti www atau app ke Vercel",
              "menyimpan hasil fetch sisi server lintas permintaan dan deployment di infrastruktur Vercel"
            ],
            "a": 0,
            "explain": "Instant Rollback berperan untuk mengembalikan domain produksi ke deployment sehat sebelumnya dalam hitungan detik tanpa rebuild."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Skew Protection` pada topik Instant Rollback & Skew Protection di Vercel?",
            "options": [
              "menyajikan respons cepat dari cache edge sembari menyegarkan data baru secara asinkron",
              "memastikan browser yang membuka versi lama tetap memanggil aset dan API dari deployment versi yang sama",
              "mengubah ukuran dan format gambar (AVIF/WebP) sesuai lebar layar perangkat secara on-demand",
              "menghubungkan PostgreSQL serverless dan Redis langsung dengan sinkronisasi ENV otomatis"
            ],
            "a": 1,
            "explain": "Skew Protection berperan untuk memastikan browser yang membuka versi lama tetap memanggil aset dan API dari deployment versi yang sama."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Deployment Aliases` pada topik Instant Rollback & Skew Protection di Vercel?",
            "options": [
              "penyimpanan JSON ultra-cepat (<1ms baca) untuk feature flag, mode maintenance, dan daftar blokir",
              "hanya men-deploy aplikasi monorepo yang kodenya benar-benar terdampak oleh perubahan commit",
              "menautkan domain tetap seperti staging.app.com ke branch pengembangan tertentu",
              "memblokir, menantang, atau membatasi laju trafik berdasarkan IP, negara, atau pola path"
            ],
            "a": 2,
            "explain": "Deployment Aliases berperan untuk menautkan domain tetap seperti staging.app.com ke branch pengembangan tertentu."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Promote to Production` pada topik Instant Rollback & Skew Protection di Vercel?",
            "options": [
              "memecah pekerjaan berat dari cron ke antrean latar belakang agar tidak menyentuh batas timeout",
              "pelacakan kunjungan halaman ramah privasi tanpa cookie pelacak yang mengganggu pengguna",
              "memeriksa responsivitas klik tombol untuk mengoptimalkan metrik INP",
              "mempromosikan artefak Preview Deployment yang sudah lulus QA langsung menjadi produksi tanpa build ulang"
            ],
            "a": 3,
            "explain": "Promote to Production berperan untuk mempromosikan artefak Preview Deployment yang sudah lulus QA langsung menjadi produksi tanpa build ulang."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Ignored Build Step` pada topik Instant Rollback & Skew Protection di Vercel?",
            "options": [
              "melewati build otomatis ketika commit hanya mengubah berkas dokumentasi seperti README.md",
              "menyoroti elemen halaman yang bergeser saat loading guna memperbaiki skor CLS",
              "membatasi jumlah prompt per pengguna agar biaya token API tetap terkendali",
              "menahan promosi domain produksi hingga pengujian E2E Playwright pada Preview URL lulus"
            ],
            "a": 0,
            "explain": "Ignored Build Step berperan untuk melewati build otomatis ketika commit hanya mengubah berkas dokumentasi seperti README.md."
          }
        ]
      },
      {
        "id": "vercel-10",
        "level": "Dasar",
        "title": "Optimasi Gambar & Font",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Vercel (Optimasi Gambar & Font), perintah atau konsep yang berfungsi untuk mengubah ukuran dan format gambar (AVIF/WebP) sesuai lebar layar perangkat secara on-demand adalah",
            "options": [
              "Secret Rotation Workflow",
              "Locale Cookie Override",
              "Circuit Breaker Fallback",
              "Vercel Image Optimization"
            ],
            "a": 3,
            "explain": "Vercel Image Optimization digunakan untuk mengubah ukuran dan format gambar (AVIF/WebP) sesuai lebar layar perangkat secara on-demand."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Optimasi Gambar & Font), perintah atau konsep yang berfungsi untuk daftar domain eksternal yang diizinkan dioptimalkan agar endpoint gambar tidak disalahgunakan adalah",
            "options": [
              "remotePatterns",
              "Cookie HttpOnly Forwarding",
              "Smoke Test Post-Deploy",
              "ISR + On-Demand Revalidation"
            ],
            "a": 0,
            "explain": "remotePatterns digunakan untuk daftar domain eksternal yang diizinkan dioptimalkan agar endpoint gambar tidak disalahgunakan."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Optimasi Gambar & Font), perintah atau konsep yang berfungsi untuk mengunduh Google Fonts saat build agar nol layout shift (CLS) dan nol request ke server luar adalah",
            "options": [
              "Preview URL + Deployment Checks",
              "next/font Self-Hosting",
              "Production Deployment",
              "vercel logs"
            ],
            "a": 1,
            "explain": "next/font Self-Hosting digunakan untuk mengunduh Google Fonts saat build agar nol layout shift (CLS) dan nol request ke server luar."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Optimasi Gambar & Font), perintah atau konsep yang berfungsi untuk merender gambar kartu pratinjau sosial dinamis dari JSX/CSS di edge dalam milidetik adalah",
            "options": [
              "vercel link",
              "Scope Development / Preview / Production",
              "OG Image (@vercel/og)",
              "maxDuration"
            ],
            "a": 2,
            "explain": "OG Image (@vercel/og) digunakan untuk merender gambar kartu pratinjau sosial dinamis dari JSX/CSS di edge dalam milidetik."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Optimasi Gambar & Font), perintah atau konsep yang berfungsi untuk mengatur durasi penyimpanan gambar teroptimasi di CDN untuk menekan biaya transformasi berulang adalah",
            "options": [
              "Fluid Compute",
              "NextResponse.rewrite()",
              "Incremental Static Regeneration (ISR)",
              "Minimum Cache TTL"
            ],
            "a": 3,
            "explain": "Minimum Cache TTL digunakan untuk mengatur durasi penyimpanan gambar teroptimasi di CDN untuk menekan biaya transformasi berulang."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Vercel Image Optimization` pada topik Optimasi Gambar & Font di Vercel?",
            "options": [
              "membagikan hasil cache build antar developer dan CI sehingga paket yang tak berubah dibuild dalam milidetik",
              "memeriksa riwayat kode status dan durasi eksekusi setiap jadwal cron di dashboard",
              "mengukur Real User Monitoring (LCP, INP, CLS, TTFB) dari perangkat pengunjung sesungguhnya",
              "mengubah ukuran dan format gambar (AVIF/WebP) sesuai lebar layar perangkat secara on-demand"
            ],
            "a": 3,
            "explain": "Vercel Image Optimization berperan untuk mengubah ukuran dan format gambar (AVIF/WebP) sesuai lebar layar perangkat secara on-demand."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `remotePatterns` pada topik Optimasi Gambar & Font di Vercel?",
            "options": [
              "daftar domain eksternal yang diizinkan dioptimalkan agar endpoint gambar tidak disalahgunakan",
              "membaca IP asli klien secara aman dari header x-forwarded-for yang disetel edge Vercel",
              "menguji nyala/mati fitur langsung dari Vercel Toolbar tanpa mengubah kode atau database",
              "menjaga koneksi streaming respons AI tetap aktif tanpa terputus batas timeout pendek"
            ],
            "a": 0,
            "explain": "remotePatterns berperan untuk daftar domain eksternal yang diizinkan dioptimalkan agar endpoint gambar tidak disalahgunakan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `next/font Self-Hosting` pada topik Optimasi Gambar & Font di Vercel?",
            "options": [
              "meminta model AI menghasilkan objek JSON tervalidasi skema Zod atau memanggil fungsi",
              "mengunduh Google Fonts saat build agar nol layout shift (CLS) dan nol request ke server luar",
              "mengunggah peta sumber saat build agar stack trace error produksi terbaca jelas",
              "mengutamakan halaman statis & ISR untuk mengurangi jumlah pemanggilan Serverless Function"
            ],
            "a": 1,
            "explain": "next/font Self-Hosting berperan untuk mengunduh Google Fonts saat build agar nol layout shift (CLS) dan nol request ke server luar."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `OG Image (@vercel/og)` pada topik Optimasi Gambar & Font di Vercel?",
            "options": [
              "menempatkan wilayah eksekusi fungsi sedekat mungkin dengan lokasi database utama",
              "melakukan revalidasi cache hanya untuk satu tenant pelanggan tanpa menghapus cache pelanggan lain",
              "merender gambar kartu pratinjau sosial dinamis dari JSX/CSS di edge dalam milidetik",
              "memigrasikan situs legacy halaman demi halaman ke frontend modern menggunakan fallback rewrite"
            ],
            "a": 2,
            "explain": "OG Image (@vercel/og) berperan untuk merender gambar kartu pratinjau sosial dinamis dari JSX/CSS di edge dalam milidetik."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Minimum Cache TTL` pada topik Optimasi Gambar & Font di Vercel?",
            "options": [
              "membagikan sesi login lintas zona menggunakan cookie pada domain induk yang sama",
              "mengevaluasi feature flag di edge lalu menuliskan varian ke URL rewrite agar halaman tetap bisa di-cache",
              "mengautentikasi Vercel Functions ke AWS/GCP tanpa menyimpan kredensial kunci panjang permanen",
              "mengatur durasi penyimpanan gambar teroptimasi di CDN untuk menekan biaya transformasi berulang"
            ],
            "a": 3,
            "explain": "Minimum Cache TTL berperan untuk mengatur durasi penyimpanan gambar teroptimasi di CDN untuk menekan biaya transformasi berulang."
          }
        ]
      },
      {
        "id": "vercel-11",
        "level": "Menengah",
        "title": "Vercel Storage: Blob, Edge Config & Marketplace",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Vercel (Vercel Storage: Blob, Edge Config & Marketplace), perintah atau konsep yang berfungsi untuk penyimpanan objek file cepat untuk unggahan gambar, PDF, dan media pengguna adalah",
            "options": [
              "Git-Driven Deployment",
              "vercel --prod",
              "Vercel Blob",
              "crons"
            ],
            "a": 2,
            "explain": "Vercel Blob digunakan untuk penyimpanan objek file cepat untuk unggahan gambar, PDF, dan media pengguna."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Vercel Storage: Blob, Edge Config & Marketplace), perintah atau konsep yang berfungsi untuk penyimpanan JSON ultra-cepat (<1ms baca) untuk feature flag, mode maintenance, dan daftar blokir adalah",
            "options": [
              "cleanUrls: true",
              "Direktori /api",
              "Geolocation Headers (x-vercel-ip-country)",
              "Edge Config"
            ],
            "a": 3,
            "explain": "Edge Config digunakan untuk penyimpanan JSON ultra-cepat (<1ms baca) untuk feature flag, mode maintenance, dan daftar blokir."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Vercel Storage: Blob, Edge Config & Marketplace), perintah atau konsep yang berfungsi untuk menghubungkan PostgreSQL serverless dan Redis langsung dengan sinkronisasi ENV otomatis adalah",
            "options": [
              "Marketplace Integrations (Neon/Upstash)",
              "matcher config",
              "Wildcard Domain (*.app.com)",
              "Instant Rollback"
            ],
            "a": 0,
            "explain": "Marketplace Integrations (Neon/Upstash) digunakan untuk menghubungkan PostgreSQL serverless dan Redis langsung dengan sinkronisasi ENV otomatis."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Vercel Storage: Blob, Edge Config & Marketplace), perintah atau konsep yang berfungsi untuk mengunggah berkas besar langsung dari browser ke Blob memakai token sementara agar tidak melewati batas body fungsi adalah",
            "options": [
              "Data Cache",
              "Client Upload Blob",
              "remotePatterns",
              "Jadwal Cron vercel.json"
            ],
            "a": 1,
            "explain": "Client Upload Blob digunakan untuk mengunggah berkas besar langsung dari browser ke Blob memakai token sementara agar tidak melewati batas body fungsi."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Vercel Storage: Blob, Edge Config & Marketplace), perintah atau konsep yang berfungsi untuk mencegah kehabisan koneksi database ketika banyak fungsi serverless menyala bersamaan adalah",
            "options": [
              "Marketplace Integrations (Neon/Upstash)",
              "Shared UI Package",
              "Connection Pooling Serverless",
              "Attack Challenge Mode"
            ],
            "a": 2,
            "explain": "Connection Pooling Serverless digunakan untuk mencegah kehabisan koneksi database ketika banyak fungsi serverless menyala bersamaan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Vercel Blob` pada topik Vercel Storage: Blob, Edge Config & Marketplace di Vercel?",
            "options": [
              "mengirim jejak Distributed Tracing OpenTelemetry dari Next.js/Functions ke platform APM",
              "spesifikasi folder standar agar framework apa pun dapat memanfaatkan fitur Edge, ISR, dan Functions Vercel",
              "penyimpanan objek file cepat untuk unggahan gambar, PDF, dan media pengguna",
              "menambahkan dan memverifikasi domain kustom milik pelanggan secara otomatis lewat kode backend"
            ],
            "a": 2,
            "explain": "Vercel Blob berperan untuk penyimpanan objek file cepat untuk unggahan gambar, PDF, dan media pengguna."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Edge Config` pada topik Vercel Storage: Blob, Edge Config & Marketplace di Vercel?",
            "options": [
              "memetakan setiap subdomain atau domain kustom pelanggan ke rute /_sites/[domain] secara dinamis",
              "menghindari bentrok jalur berkas /_next/static antar aplikasi berbeda dalam satu domain",
              "menghindari duplikasi panggilan fetch identik dalam satu siklus render server",
              "penyimpanan JSON ultra-cepat (<1ms baca) untuk feature flag, mode maintenance, dan daftar blokir"
            ],
            "a": 3,
            "explain": "Edge Config berperan untuk penyimpanan JSON ultra-cepat (<1ms baca) untuk feature flag, mode maintenance, dan daftar blokir."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Marketplace Integrations (Neon/Upstash)` pada topik Vercel Storage: Blob, Edge Config & Marketplace di Vercel?",
            "options": [
              "menghubungkan PostgreSQL serverless dan Redis langsung dengan sinkronisasi ENV otomatis",
              "mengontrol caching granular pada level komponen atau fungsi data secara eksplisit",
              "mencatat setiap perubahan ENV, domain, dan deployment oleh anggota tim demi kepatuhan audit",
              "memecah pemrosesan ribuan item menjadi banyak pemanggilan fungsi paralel berukuran kecil"
            ],
            "a": 0,
            "explain": "Marketplace Integrations (Neon/Upstash) berperan untuk menghubungkan PostgreSQL serverless dan Redis langsung dengan sinkronisasi ENV otomatis."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Client Upload Blob` pada topik Vercel Storage: Blob, Edge Config & Marketplace di Vercel?",
            "options": [
              "memvalidasi tanda tangan kriptografis agar endpoint job hanya mengeksekusi permintaan sah",
              "mengunggah berkas besar langsung dari browser ke Blob memakai token sementara agar tidak melewati batas body fungsi",
              "memberi tahu mesin pencari relasi antar versi bahasa halaman yang sama",
              "menjalankan pengujian end-to-end otomatis pada URL pratinjau unik setiap pull request"
            ],
            "a": 1,
            "explain": "Client Upload Blob berperan untuk mengunggah berkas besar langsung dari browser ke Blob memakai token sementara agar tidak melewati batas body fungsi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Connection Pooling Serverless` pada topik Vercel Storage: Blob, Edge Config & Marketplace di Vercel?",
            "options": [
              "menyelaraskan timeout panggilan fetch backend agar lebih pendek dari maxDuration fungsi",
              "menyimpan setiap rilis terdahulu secara utuh sehingga rollback selalu instan dan pasti",
              "mencegah kehabisan koneksi database ketika banyak fungsi serverless menyala bersamaan",
              "melindungi pengguna dari error rilis baru dan ketidakcocokan versi aset"
            ],
            "a": 2,
            "explain": "Connection Pooling Serverless berperan untuk mencegah kehabisan koneksi database ketika banyak fungsi serverless menyala bersamaan."
          }
        ]
      },
      {
        "id": "vercel-12",
        "level": "Menengah",
        "title": "Monorepo & Turborepo di Vercel",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Vercel (Monorepo & Turborepo di Vercel), perintah atau konsep yang berfungsi untuk menentukan subfolder aplikasi spesifik (mis. apps/web) di dalam satu repositori monorepo adalah",
            "options": [
              "Apex A Record (76.76.21.21)",
              "Root Directory Setting",
              "s-maxage & stale-while-revalidate",
              "Vercel Image Optimization"
            ],
            "a": 1,
            "explain": "Root Directory Setting digunakan untuk menentukan subfolder aplikasi spesifik (mis. apps/web) di dalam satu repositori monorepo."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Monorepo & Turborepo di Vercel), perintah atau konsep yang berfungsi untuk membagikan hasil cache build antar developer dan CI sehingga paket yang tak berubah dibuild dalam milidetik adalah",
            "options": [
              "Ignored Build Step",
              "Edge Config",
              "Turborepo Remote Caching",
              "Affected Build Filtering"
            ],
            "a": 2,
            "explain": "Turborepo Remote Caching digunakan untuk membagikan hasil cache build antar developer dan CI sehingga paket yang tak berubah dibuild dalam milidetik."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Monorepo & Turborepo di Vercel), perintah atau konsep yang berfungsi untuk mendefinisikan urutan ketergantungan task build, lint, dan test lintas paket monorepo adalah",
            "options": [
              "Offload Tugas Panjang",
              "Vercel Web Analytics",
              "Interaction Timing Debugger",
              "turbo.json pipeline"
            ],
            "a": 3,
            "explain": "turbo.json pipeline digunakan untuk mendefinisikan urutan ketergantungan task build, lint, dan test lintas paket monorepo."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Monorepo & Turborepo di Vercel), perintah atau konsep yang berfungsi untuk hanya men-deploy aplikasi monorepo yang kodenya benar-benar terdampak oleh perubahan commit adalah",
            "options": [
              "Affected Build Filtering",
              "Speed Insights",
              "Layout Shift Inspector",
              "AI Rate Limiting (Upstash)"
            ],
            "a": 0,
            "explain": "Affected Build Filtering digunakan untuk hanya men-deploy aplikasi monorepo yang kodenya benar-benar terdampak oleh perubahan commit."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Monorepo & Turborepo di Vercel), perintah atau konsep yang berfungsi untuk menggunakan ulang komponen dan utilitas bersama lintas proyek frontend di satu monorepo adalah",
            "options": [
              "Edge/Fluid Streaming",
              "Shared UI Package",
              "vercel pull + vercel build",
              "Spend Management Alerts"
            ],
            "a": 1,
            "explain": "Shared UI Package digunakan untuk menggunakan ulang komponen dan utilitas bersama lintas proyek frontend di satu monorepo."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Root Directory Setting` pada topik Monorepo & Turborepo di Vercel di Vercel?",
            "options": [
              "membuka fitur baru ke 5% lalu 25% pengguna berdasarkan hash deterministik ID pengguna",
              "menentukan subfolder aplikasi spesifik (mis. apps/web) di dalam satu repositori monorepo",
              "menjalankan tugas latar belakang tahan gagal dengan retry, delay, dan fan-out di arsitektur serverless",
              "menghasilkan halaman statis terpisah per bahasa agar SEO tiap wilayah optimal"
            ],
            "a": 1,
            "explain": "Root Directory Setting berperan untuk menentukan subfolder aplikasi spesifik (mis. apps/web) di dalam satu repositori monorepo."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Turborepo Remote Caching` pada topik Monorepo & Turborepo di Vercel di Vercel?",
            "options": [
              "menghormati pilihan bahasa manual pengguna di atas deteksi otomatis geografis",
              "menyajikan data cache terakhir jika API backend eksternal sedang mengalami gangguan",
              "membagikan hasil cache build antar developer dan CI sehingga paket yang tak berubah dibuild dalam milidetik",
              "mengalihkan eksekusi fungsi otomatis ke wilayah terdekat jika satu region cloud terganggu"
            ],
            "a": 2,
            "explain": "Turborepo Remote Caching berperan untuk membagikan hasil cache build antar developer dan CI sehingga paket yang tak berubah dibuild dalam milidetik."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `turbo.json pipeline` pada topik Monorepo & Turborepo di Vercel di Vercel?",
            "options": [
              "memverifikasi endpoint /health dan alur kritis segera setelah produksi diperbarui",
              "menggabungkan kecepatan CDN statis dengan kesegaran data dinamis secara efisien",
              "jaringan CDN global yang menyimpan aset statis dan menjalankan komputasi dekat pengguna",
              "mendefinisikan urutan ketergantungan task build, lint, dan test lintas paket monorepo"
            ],
            "a": 3,
            "explain": "turbo.json pipeline berperan untuk mendefinisikan urutan ketergantungan task build, lint, dan test lintas paket monorepo."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Affected Build Filtering` pada topik Monorepo & Turborepo di Vercel di Vercel?",
            "options": [
              "hanya men-deploy aplikasi monorepo yang kodenya benar-benar terdampak oleh perubahan commit",
              "rilis resmi yang otomatis dipetakan ke domain utama saat branch main diperbarui",
              "melihat log runtime fungsi produksi atau preview langsung dari terminal",
              "awalan khusus variabel yang sengaja diekspos ke bundle JavaScript sisi browser"
            ],
            "a": 0,
            "explain": "Affected Build Filtering berperan untuk hanya men-deploy aplikasi monorepo yang kodenya benar-benar terdampak oleh perubahan commit."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Shared UI Package` pada topik Monorepo & Turborepo di Vercel di Vercel?",
            "options": [
              "memisahkan nilai variabel lingkungan (seperti DB URL) secara independen per tahap rilis",
              "menggunakan ulang komponen dan utilitas bersama lintas proyek frontend di satu monorepo",
              "mengatur batas waktu maksimum eksekusi fungsi agar proses AI atau report tidak timeout",
              "keterbatasan Web Standard API tanpa akses sistem berkas lokal atau binary native Node.js"
            ],
            "a": 1,
            "explain": "Shared UI Package berperan untuk menggunakan ulang komponen dan utilitas bersama lintas proyek frontend di satu monorepo."
          }
        ]
      },
      {
        "id": "vercel-13",
        "level": "Menengah",
        "title": "Cron Jobs di Vercel",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Vercel (Cron Jobs di Vercel), perintah atau konsep yang berfungsi untuk memicu permintaan GET berkala ke rute API internal sesuai ekspresi cron UTC adalah",
            "options": [
              "Jadwal Cron vercel.json",
              "Idempotensi Cron",
              "Trusted Proxy Headers",
              "Feature Flags Override"
            ],
            "a": 0,
            "explain": "Jadwal Cron vercel.json digunakan untuk memicu permintaan GET berkala ke rute API internal sesuai ekspresi cron UTC."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Cron Jobs di Vercel), perintah atau konsep yang berfungsi untuk memverifikasi header Bearer CRON_SECRET agar endpoint cron tidak bisa dipicu sembarang orang adalah",
            "options": [
              "Preview Comments",
              "CRON_SECRET Authorization",
              "Tool Calling / Structured Output",
              "Source Maps Sentry"
            ],
            "a": 1,
            "explain": "CRON_SECRET Authorization digunakan untuk memverifikasi header Bearer CRON_SECRET agar endpoint cron tidak bisa dipicu sembarang orang."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Cron Jobs di Vercel), perintah atau konsep yang berfungsi untuk memastikan eksekusi ganda tidak menimbulkan duplikasi tagihan atau notifikasi adalah",
            "options": [
              "Function Invocation Metrics",
              "Function Region Placement",
              "Idempotensi Cron",
              "Tenant-Scoped Cache Tags"
            ],
            "a": 2,
            "explain": "Idempotensi Cron digunakan untuk memastikan eksekusi ganda tidak menimbulkan duplikasi tagihan atau notifikasi."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Cron Jobs di Vercel), perintah atau konsep yang berfungsi untuk memeriksa riwayat kode status dan durasi eksekusi setiap jadwal cron di dashboard adalah",
            "options": [
              "Vercel Domains API",
              "Shared Auth Cookie",
              "Precomputed Flags di Middleware",
              "Monitoring Cron Logs"
            ],
            "a": 3,
            "explain": "Monitoring Cron Logs digunakan untuk memeriksa riwayat kode status dan durasi eksekusi setiap jadwal cron di dashboard."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Cron Jobs di Vercel), perintah atau konsep yang berfungsi untuk memecah pekerjaan berat dari cron ke antrean latar belakang agar tidak menyentuh batas timeout adalah",
            "options": [
              "Offload Tugas Panjang",
              "Request Memoization",
              "Secure Compute (VPC Peering)",
              "Dead-Letter Alerting"
            ],
            "a": 0,
            "explain": "Offload Tugas Panjang digunakan untuk memecah pekerjaan berat dari cron ke antrean latar belakang agar tidak menyentuh batas timeout."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Jadwal Cron vercel.json` pada topik Cron Jobs di Vercel di Vercel?",
            "options": [
              "memicu permintaan GET berkala ke rute API internal sesuai ekspresi cron UTC",
              "memantau ambang batas galat 5xx sebagai acuan apakah rilis fitur baru boleh dilanjutkan",
              "tautan pratinjau HTTPS terisolasi yang dibuat otomatis untuk setiap pull request",
              "menautkan direktori proyek lokal dengan proyek dan tim tertentu di dashboard Vercel"
            ],
            "a": 0,
            "explain": "Jadwal Cron vercel.json berperan untuk memicu permintaan GET berkala ke rute API internal sesuai ekspresi cron UTC."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `CRON_SECRET Authorization` pada topik Cron Jobs di Vercel di Vercel?",
            "options": [
              "memicu deployment langsung ke domain produksi dari terminal lokal",
              "memverifikasi header Bearer CRON_SECRET agar endpoint cron tidak bisa dipicu sembarang orang",
              "mendaftarkan jadwal eksekusi otomatis endpoint API Serverless melalui vercel.json",
              "model eksekusi modern Vercel yang berbagi satu instance fungsi untuk banyak request konkuren agar hemat biaya"
            ],
            "a": 1,
            "explain": "CRON_SECRET Authorization berperan untuk memverifikasi header Bearer CRON_SECRET agar endpoint cron tidak bisa dipicu sembarang orang."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Idempotensi Cron` pada topik Cron Jobs di Vercel di Vercel?",
            "options": [
              "konvensi penempatan berkas fungsi serverless API tanpa perlu framework berat",
              "membaca negara atau kota pengunjung langsung dari header edge tanpa panggilan API luar",
              "memastikan eksekusi ganda tidak menimbulkan duplikasi tagihan atau notifikasi",
              "menyatukan domain kanonik agar tidak terjadi duplikasi indeks SEO"
            ],
            "a": 2,
            "explain": "Idempotensi Cron berperan untuk memastikan eksekusi ganda tidak menimbulkan duplikasi tagihan atau notifikasi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Monitoring Cron Logs` pada topik Cron Jobs di Vercel di Vercel?",
            "options": [
              "mendukung banyak subdomain dinamis sekaligus untuk arsitektur SaaS multi-tenant",
              "mengembalikan domain produksi ke deployment sehat sebelumnya dalam hitungan detik tanpa rebuild",
              "mengunduh Google Fonts saat build agar nol layout shift (CLS) dan nol request ke server luar",
              "memeriksa riwayat kode status dan durasi eksekusi setiap jadwal cron di dashboard"
            ],
            "a": 3,
            "explain": "Monitoring Cron Logs berperan untuk memeriksa riwayat kode status dan durasi eksekusi setiap jadwal cron di dashboard."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Offload Tugas Panjang` pada topik Cron Jobs di Vercel di Vercel?",
            "options": [
              "memecah pekerjaan berat dari cron ke antrean latar belakang agar tidak menyentuh batas timeout",
              "daftar domain eksternal yang diizinkan dioptimalkan agar endpoint gambar tidak disalahgunakan",
              "mengunggah berkas besar langsung dari browser ke Blob memakai token sementara agar tidak melewati batas body fungsi",
              "memicu permintaan GET berkala ke rute API internal sesuai ekspresi cron UTC"
            ],
            "a": 0,
            "explain": "Offload Tugas Panjang berperan untuk memecah pekerjaan berat dari cron ke antrean latar belakang agar tidak menyentuh batas timeout."
          }
        ]
      },
      {
        "id": "vercel-14",
        "level": "Menengah",
        "title": "Vercel Firewall & Keamanan Aplikasi",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Vercel (Vercel Firewall & Keamanan Aplikasi), perintah atau konsep yang berfungsi untuk memblokir, menantang, atau membatasi laju trafik berdasarkan IP, negara, atau pola path adalah",
            "options": [
              "REST API Deployments",
              "Middleware Hostname Rewrite",
              "Cross-Zone Asset Prefix",
              "Vercel WAF Custom Rules"
            ],
            "a": 3,
            "explain": "Vercel WAF Custom Rules digunakan untuk memblokir, menantang, atau membatasi laju trafik berdasarkan IP, negara, atau pola path."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Vercel Firewall & Keamanan Aplikasi), perintah atau konsep yang berfungsi untuk mengaktifkan verifikasi tantangan otomatis untuk menahan lonjakan serangan DDoS aplikasi adalah",
            "options": [
              "Attack Challenge Mode",
              "Independent Deployments",
              "Dynamic IO & use cache",
              "RBAC Tim & Audit Logs"
            ],
            "a": 0,
            "explain": "Attack Challenge Mode digunakan untuk mengaktifkan verifikasi tantangan otomatis untuk menahan lonjakan serangan DDoS aplikasi."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Vercel Firewall & Keamanan Aplikasi), perintah atau konsep yang berfungsi untuk melindungi URL Preview dengan autentikasi akun Vercel atau kata sandi agar fitur rahasia tidak bocor adalah",
            "options": [
              "Kill Switch Instan",
              "Deployment Protection",
              "Webhook Signature Verification",
              "hreflang Metadata"
            ],
            "a": 1,
            "explain": "Deployment Protection digunakan untuk melindungi URL Preview dengan autentikasi akun Vercel atau kata sandi agar fitur rahasia tidak bocor."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Vercel Firewall & Keamanan Aplikasi), perintah atau konsep yang berfungsi untuk header rahasia agar pengujian E2E CI (Playwright) dapat menembus Deployment Protection Preview adalah",
            "options": [
              "Localized Static Paths",
              "Timeout Alignment",
              "Bypass Token Automation",
              "Immutable Deployment History"
            ],
            "a": 2,
            "explain": "Bypass Token Automation digunakan untuk header rahasia agar pengujian E2E CI (Playwright) dapat menembus Deployment Protection Preview."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Vercel Firewall & Keamanan Aplikasi), perintah atau konsep yang berfungsi untuk membaca IP asli klien secara aman dari header x-forwarded-for yang disetel edge Vercel adalah",
            "options": [
              "Multi-Region Function Failover",
              "Edge Middleware + Edge Config",
              "Zero-Config Framework Detection",
              "Trusted Proxy Headers"
            ],
            "a": 3,
            "explain": "Trusted Proxy Headers digunakan untuk membaca IP asli klien secara aman dari header x-forwarded-for yang disetel edge Vercel."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Vercel WAF Custom Rules` pada topik Vercel Firewall & Keamanan Aplikasi di Vercel?",
            "options": [
              "menjalankan logika autentikasi, lokalisasi, atau rewrite cepat sebelum rute halaman diproses",
              "target CNAME standar untuk menghubungkan subdomain seperti www atau app ke Vercel",
              "menyimpan hasil fetch sisi server lintas permintaan dan deployment di infrastruktur Vercel",
              "memblokir, menantang, atau membatasi laju trafik berdasarkan IP, negara, atau pola path"
            ],
            "a": 3,
            "explain": "Vercel WAF Custom Rules berperan untuk memblokir, menantang, atau membatasi laju trafik berdasarkan IP, negara, atau pola path."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Attack Challenge Mode` pada topik Vercel Firewall & Keamanan Aplikasi di Vercel?",
            "options": [
              "mengaktifkan verifikasi tantangan otomatis untuk menahan lonjakan serangan DDoS aplikasi",
              "menyajikan respons cepat dari cache edge sembari menyegarkan data baru secara asinkron",
              "mengubah ukuran dan format gambar (AVIF/WebP) sesuai lebar layar perangkat secara on-demand",
              "menghubungkan PostgreSQL serverless dan Redis langsung dengan sinkronisasi ENV otomatis"
            ],
            "a": 0,
            "explain": "Attack Challenge Mode berperan untuk mengaktifkan verifikasi tantangan otomatis untuk menahan lonjakan serangan DDoS aplikasi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Deployment Protection` pada topik Vercel Firewall & Keamanan Aplikasi di Vercel?",
            "options": [
              "penyimpanan JSON ultra-cepat (<1ms baca) untuk feature flag, mode maintenance, dan daftar blokir",
              "melindungi URL Preview dengan autentikasi akun Vercel atau kata sandi agar fitur rahasia tidak bocor",
              "hanya men-deploy aplikasi monorepo yang kodenya benar-benar terdampak oleh perubahan commit",
              "memblokir, menantang, atau membatasi laju trafik berdasarkan IP, negara, atau pola path"
            ],
            "a": 1,
            "explain": "Deployment Protection berperan untuk melindungi URL Preview dengan autentikasi akun Vercel atau kata sandi agar fitur rahasia tidak bocor."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Bypass Token Automation` pada topik Vercel Firewall & Keamanan Aplikasi di Vercel?",
            "options": [
              "memecah pekerjaan berat dari cron ke antrean latar belakang agar tidak menyentuh batas timeout",
              "pelacakan kunjungan halaman ramah privasi tanpa cookie pelacak yang mengganggu pengguna",
              "header rahasia agar pengujian E2E CI (Playwright) dapat menembus Deployment Protection Preview",
              "memeriksa responsivitas klik tombol untuk mengoptimalkan metrik INP"
            ],
            "a": 2,
            "explain": "Bypass Token Automation berperan untuk header rahasia agar pengujian E2E CI (Playwright) dapat menembus Deployment Protection Preview."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Trusted Proxy Headers` pada topik Vercel Firewall & Keamanan Aplikasi di Vercel?",
            "options": [
              "menyoroti elemen halaman yang bergeser saat loading guna memperbaiki skor CLS",
              "membatasi jumlah prompt per pengguna agar biaya token API tetap terkendali",
              "menahan promosi domain produksi hingga pengujian E2E Playwright pada Preview URL lulus",
              "membaca IP asli klien secara aman dari header x-forwarded-for yang disetel edge Vercel"
            ],
            "a": 3,
            "explain": "Trusted Proxy Headers berperan untuk membaca IP asli klien secara aman dari header x-forwarded-for yang disetel edge Vercel."
          }
        ]
      },
      {
        "id": "vercel-15",
        "level": "Menengah",
        "title": "Speed Insights & Web Analytics",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Vercel (Speed Insights & Web Analytics), perintah atau konsep yang berfungsi untuk mengukur Real User Monitoring (LCP, INP, CLS, TTFB) dari perangkat pengunjung sesungguhnya adalah",
            "options": [
              "Secret Rotation Workflow",
              "Locale Cookie Override",
              "Speed Insights",
              "Circuit Breaker Fallback"
            ],
            "a": 2,
            "explain": "Speed Insights digunakan untuk mengukur Real User Monitoring (LCP, INP, CLS, TTFB) dari perangkat pengunjung sesungguhnya."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Speed Insights & Web Analytics), perintah atau konsep yang berfungsi untuk pelacakan kunjungan halaman ramah privasi tanpa cookie pelacak yang mengganggu pengguna adalah",
            "options": [
              "Cookie HttpOnly Forwarding",
              "Smoke Test Post-Deploy",
              "ISR + On-Demand Revalidation",
              "Vercel Web Analytics"
            ],
            "a": 3,
            "explain": "Vercel Web Analytics digunakan untuk pelacakan kunjungan halaman ramah privasi tanpa cookie pelacak yang mengganggu pengguna."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Speed Insights & Web Analytics), perintah atau konsep yang berfungsi untuk mencatat aksi bisnis spesifik seperti klik tombol checkout atau pendaftaran adalah",
            "options": [
              "Custom Events Analytics",
              "Preview URL + Deployment Checks",
              "Production Deployment",
              "vercel logs"
            ],
            "a": 0,
            "explain": "Custom Events Analytics digunakan untuk mencatat aksi bisnis spesifik seperti klik tombol checkout atau pendaftaran."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Speed Insights & Web Analytics), perintah atau konsep yang berfungsi untuk mengidentifikasi halaman dinamis mana yang memiliki skor LCP paling lambat adalah",
            "options": [
              "vercel link",
              "Per-Route Performance Breakdown",
              "Scope Development / Preview / Production",
              "maxDuration"
            ],
            "a": 1,
            "explain": "Per-Route Performance Breakdown digunakan untuk mengidentifikasi halaman dinamis mana yang memiliki skor LCP paling lambat."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Speed Insights & Web Analytics), perintah atau konsep yang berfungsi untuk menyajikan skrip analitik dari domain sendiri agar lebih andal terhadap ad-blocker adalah",
            "options": [
              "Fluid Compute",
              "NextResponse.rewrite()",
              "Proxy Rewrite Analytics",
              "Incremental Static Regeneration (ISR)"
            ],
            "a": 2,
            "explain": "Proxy Rewrite Analytics digunakan untuk menyajikan skrip analitik dari domain sendiri agar lebih andal terhadap ad-blocker."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Speed Insights` pada topik Speed Insights & Web Analytics di Vercel?",
            "options": [
              "membagikan hasil cache build antar developer dan CI sehingga paket yang tak berubah dibuild dalam milidetik",
              "memeriksa riwayat kode status dan durasi eksekusi setiap jadwal cron di dashboard",
              "mengukur Real User Monitoring (LCP, INP, CLS, TTFB) dari perangkat pengunjung sesungguhnya",
              "menyoroti elemen halaman yang bergeser saat loading guna memperbaiki skor CLS"
            ],
            "a": 2,
            "explain": "Speed Insights berperan untuk mengukur Real User Monitoring (LCP, INP, CLS, TTFB) dari perangkat pengunjung sesungguhnya."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Vercel Web Analytics` pada topik Speed Insights & Web Analytics di Vercel?",
            "options": [
              "membaca IP asli klien secara aman dari header x-forwarded-for yang disetel edge Vercel",
              "menguji nyala/mati fitur langsung dari Vercel Toolbar tanpa mengubah kode atau database",
              "menjaga koneksi streaming respons AI tetap aktif tanpa terputus batas timeout pendek",
              "pelacakan kunjungan halaman ramah privasi tanpa cookie pelacak yang mengganggu pengguna"
            ],
            "a": 3,
            "explain": "Vercel Web Analytics berperan untuk pelacakan kunjungan halaman ramah privasi tanpa cookie pelacak yang mengganggu pengguna."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Custom Events Analytics` pada topik Speed Insights & Web Analytics di Vercel?",
            "options": [
              "mencatat aksi bisnis spesifik seperti klik tombol checkout atau pendaftaran",
              "meminta model AI menghasilkan objek JSON tervalidasi skema Zod atau memanggil fungsi",
              "mengunggah peta sumber saat build agar stack trace error produksi terbaca jelas",
              "mengutamakan halaman statis & ISR untuk mengurangi jumlah pemanggilan Serverless Function"
            ],
            "a": 0,
            "explain": "Custom Events Analytics berperan untuk mencatat aksi bisnis spesifik seperti klik tombol checkout atau pendaftaran."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Per-Route Performance Breakdown` pada topik Speed Insights & Web Analytics di Vercel?",
            "options": [
              "menempatkan wilayah eksekusi fungsi sedekat mungkin dengan lokasi database utama",
              "mengidentifikasi halaman dinamis mana yang memiliki skor LCP paling lambat",
              "melakukan revalidasi cache hanya untuk satu tenant pelanggan tanpa menghapus cache pelanggan lain",
              "memigrasikan situs legacy halaman demi halaman ke frontend modern menggunakan fallback rewrite"
            ],
            "a": 1,
            "explain": "Per-Route Performance Breakdown berperan untuk mengidentifikasi halaman dinamis mana yang memiliki skor LCP paling lambat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Proxy Rewrite Analytics` pada topik Speed Insights & Web Analytics di Vercel?",
            "options": [
              "membagikan sesi login lintas zona menggunakan cookie pada domain induk yang sama",
              "mengevaluasi feature flag di edge lalu menuliskan varian ke URL rewrite agar halaman tetap bisa di-cache",
              "menyajikan skrip analitik dari domain sendiri agar lebih andal terhadap ad-blocker",
              "mengautentikasi Vercel Functions ke AWS/GCP tanpa menyimpan kredensial kunci panjang permanen"
            ],
            "a": 2,
            "explain": "Proxy Rewrite Analytics berperan untuk menyajikan skrip analitik dari domain sendiri agar lebih andal terhadap ad-blocker."
          }
        ]
      },
      {
        "id": "vercel-16",
        "level": "Menengah",
        "title": "Vercel Toolbar & Kolaborasi Preview",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Vercel (Vercel Toolbar & Kolaborasi Preview), perintah atau konsep yang berfungsi untuk memberi catatan visual langsung pada elemen UI di Preview Deployment untuk tim desain & QA adalah",
            "options": [
              "Git-Driven Deployment",
              "Preview Comments",
              "vercel --prod",
              "crons"
            ],
            "a": 1,
            "explain": "Preview Comments digunakan untuk memberi catatan visual langsung pada elemen UI di Preview Deployment untuk tim desain & QA."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Vercel Toolbar & Kolaborasi Preview), perintah atau konsep yang berfungsi untuk menguji nyala/mati fitur langsung dari Vercel Toolbar tanpa mengubah kode atau database adalah",
            "options": [
              "cleanUrls: true",
              "Direktori /api",
              "Feature Flags Override",
              "Geolocation Headers (x-vercel-ip-country)"
            ],
            "a": 2,
            "explain": "Feature Flags Override digunakan untuk menguji nyala/mati fitur langsung dari Vercel Toolbar tanpa mengubah kode atau database."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Vercel Toolbar & Kolaborasi Preview), perintah atau konsep yang berfungsi untuk menyoroti elemen halaman yang bergeser saat loading guna memperbaiki skor CLS adalah",
            "options": [
              "matcher config",
              "Wildcard Domain (*.app.com)",
              "Instant Rollback",
              "Layout Shift Inspector"
            ],
            "a": 3,
            "explain": "Layout Shift Inspector digunakan untuk menyoroti elemen halaman yang bergeser saat loading guna memperbaiki skor CLS."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Vercel Toolbar & Kolaborasi Preview), perintah atau konsep yang berfungsi untuk memeriksa responsivitas klik tombol untuk mengoptimalkan metrik INP adalah",
            "options": [
              "Interaction Timing Debugger",
              "Data Cache",
              "remotePatterns",
              "Client Upload Blob"
            ],
            "a": 0,
            "explain": "Interaction Timing Debugger digunakan untuk memeriksa responsivitas klik tombol untuk mengoptimalkan metrik INP."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Vercel Toolbar & Kolaborasi Preview), perintah atau konsep yang berfungsi untuk beralih cepat antara konten terbit dan draf CMS pada halaman Preview adalah",
            "options": [
              "Marketplace Integrations (Neon/Upstash)",
              "Draft Mode Toggle",
              "Shared UI Package",
              "Attack Challenge Mode"
            ],
            "a": 1,
            "explain": "Draft Mode Toggle digunakan untuk beralih cepat antara konten terbit dan draf CMS pada halaman Preview."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Preview Comments` pada topik Vercel Toolbar & Kolaborasi Preview di Vercel?",
            "options": [
              "mengirim jejak Distributed Tracing OpenTelemetry dari Next.js/Functions ke platform APM",
              "memberi catatan visual langsung pada elemen UI di Preview Deployment untuk tim desain & QA",
              "spesifikasi folder standar agar framework apa pun dapat memanfaatkan fitur Edge, ISR, dan Functions Vercel",
              "menambahkan dan memverifikasi domain kustom milik pelanggan secara otomatis lewat kode backend"
            ],
            "a": 1,
            "explain": "Preview Comments berperan untuk memberi catatan visual langsung pada elemen UI di Preview Deployment untuk tim desain & QA."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Feature Flags Override` pada topik Vercel Toolbar & Kolaborasi Preview di Vercel?",
            "options": [
              "memetakan setiap subdomain atau domain kustom pelanggan ke rute /_sites/[domain] secara dinamis",
              "menghindari bentrok jalur berkas /_next/static antar aplikasi berbeda dalam satu domain",
              "menguji nyala/mati fitur langsung dari Vercel Toolbar tanpa mengubah kode atau database",
              "menghindari duplikasi panggilan fetch identik dalam satu siklus render server"
            ],
            "a": 2,
            "explain": "Feature Flags Override berperan untuk menguji nyala/mati fitur langsung dari Vercel Toolbar tanpa mengubah kode atau database."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Layout Shift Inspector` pada topik Vercel Toolbar & Kolaborasi Preview di Vercel?",
            "options": [
              "mengontrol caching granular pada level komponen atau fungsi data secara eksplisit",
              "mencatat setiap perubahan ENV, domain, dan deployment oleh anggota tim demi kepatuhan audit",
              "memecah pemrosesan ribuan item menjadi banyak pemanggilan fungsi paralel berukuran kecil",
              "menyoroti elemen halaman yang bergeser saat loading guna memperbaiki skor CLS"
            ],
            "a": 3,
            "explain": "Layout Shift Inspector berperan untuk menyoroti elemen halaman yang bergeser saat loading guna memperbaiki skor CLS."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Interaction Timing Debugger` pada topik Vercel Toolbar & Kolaborasi Preview di Vercel?",
            "options": [
              "memeriksa responsivitas klik tombol untuk mengoptimalkan metrik INP",
              "memvalidasi tanda tangan kriptografis agar endpoint job hanya mengeksekusi permintaan sah",
              "memberi tahu mesin pencari relasi antar versi bahasa halaman yang sama",
              "menjalankan pengujian end-to-end otomatis pada URL pratinjau unik setiap pull request"
            ],
            "a": 0,
            "explain": "Interaction Timing Debugger berperan untuk memeriksa responsivitas klik tombol untuk mengoptimalkan metrik INP."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Draft Mode Toggle` pada topik Vercel Toolbar & Kolaborasi Preview di Vercel?",
            "options": [
              "menyelaraskan timeout panggilan fetch backend agar lebih pendek dari maxDuration fungsi",
              "beralih cepat antara konten terbit dan draf CMS pada halaman Preview",
              "menyimpan setiap rilis terdahulu secara utuh sehingga rollback selalu instan dan pasti",
              "melindungi pengguna dari error rilis baru dan ketidakcocokan versi aset"
            ],
            "a": 1,
            "explain": "Draft Mode Toggle berperan untuk beralih cepat antara konten terbit dan draf CMS pada halaman Preview."
          }
        ]
      },
      {
        "id": "vercel-17",
        "level": "Menengah",
        "title": "AI SDK & Streaming LLM di Vercel",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Vercel (AI SDK & Streaming LLM di Vercel), perintah atau konsep yang berfungsi untuk antarmuka seragam lintas penyedia LLM untuk mengalirkan jawaban AI secara real-time adalah",
            "options": [
              "Vercel AI SDK (streamText)",
              "Apex A Record (76.76.21.21)",
              "s-maxage & stale-while-revalidate",
              "Vercel Image Optimization"
            ],
            "a": 0,
            "explain": "Vercel AI SDK (streamText) digunakan untuk antarmuka seragam lintas penyedia LLM untuk mengalirkan jawaban AI secara real-time."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (AI SDK & Streaming LLM di Vercel), perintah atau konsep yang berfungsi untuk hook React bawaan yang mengelola riwayat pesan, status loading, dan streaming UI otomatis adalah",
            "options": [
              "Ignored Build Step",
              "useChat Hook",
              "Edge Config",
              "Affected Build Filtering"
            ],
            "a": 1,
            "explain": "useChat Hook digunakan untuk hook React bawaan yang mengelola riwayat pesan, status loading, dan streaming UI otomatis."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (AI SDK & Streaming LLM di Vercel), perintah atau konsep yang berfungsi untuk meminta model AI menghasilkan objek JSON tervalidasi skema Zod atau memanggil fungsi adalah",
            "options": [
              "turbo.json pipeline",
              "Offload Tugas Panjang",
              "Tool Calling / Structured Output",
              "Vercel Web Analytics"
            ],
            "a": 2,
            "explain": "Tool Calling / Structured Output digunakan untuk meminta model AI menghasilkan objek JSON tervalidasi skema Zod atau memanggil fungsi."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (AI SDK & Streaming LLM di Vercel), perintah atau konsep yang berfungsi untuk menjaga koneksi streaming respons AI tetap aktif tanpa terputus batas timeout pendek adalah",
            "options": [
              "Speed Insights",
              "Layout Shift Inspector",
              "AI Rate Limiting (Upstash)",
              "Edge/Fluid Streaming"
            ],
            "a": 3,
            "explain": "Edge/Fluid Streaming digunakan untuk menjaga koneksi streaming respons AI tetap aktif tanpa terputus batas timeout pendek."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (AI SDK & Streaming LLM di Vercel), perintah atau konsep yang berfungsi untuk membatasi jumlah prompt per pengguna agar biaya token API tetap terkendali adalah",
            "options": [
              "AI Rate Limiting (Upstash)",
              "Edge/Fluid Streaming",
              "vercel pull + vercel build",
              "Spend Management Alerts"
            ],
            "a": 0,
            "explain": "AI Rate Limiting (Upstash) digunakan untuk membatasi jumlah prompt per pengguna agar biaya token API tetap terkendali."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Vercel AI SDK (streamText)` pada topik AI SDK & Streaming LLM di Vercel di Vercel?",
            "options": [
              "antarmuka seragam lintas penyedia LLM untuk mengalirkan jawaban AI secara real-time",
              "membuka fitur baru ke 5% lalu 25% pengguna berdasarkan hash deterministik ID pengguna",
              "menjalankan tugas latar belakang tahan gagal dengan retry, delay, dan fan-out di arsitektur serverless",
              "menghasilkan halaman statis terpisah per bahasa agar SEO tiap wilayah optimal"
            ],
            "a": 0,
            "explain": "Vercel AI SDK (streamText) berperan untuk antarmuka seragam lintas penyedia LLM untuk mengalirkan jawaban AI secara real-time."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `useChat Hook` pada topik AI SDK & Streaming LLM di Vercel di Vercel?",
            "options": [
              "menghormati pilihan bahasa manual pengguna di atas deteksi otomatis geografis",
              "hook React bawaan yang mengelola riwayat pesan, status loading, dan streaming UI otomatis",
              "menyajikan data cache terakhir jika API backend eksternal sedang mengalami gangguan",
              "mengalihkan eksekusi fungsi otomatis ke wilayah terdekat jika satu region cloud terganggu"
            ],
            "a": 1,
            "explain": "useChat Hook berperan untuk hook React bawaan yang mengelola riwayat pesan, status loading, dan streaming UI otomatis."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Tool Calling / Structured Output` pada topik AI SDK & Streaming LLM di Vercel di Vercel?",
            "options": [
              "memverifikasi endpoint /health dan alur kritis segera setelah produksi diperbarui",
              "menggabungkan kecepatan CDN statis dengan kesegaran data dinamis secara efisien",
              "meminta model AI menghasilkan objek JSON tervalidasi skema Zod atau memanggil fungsi",
              "jaringan CDN global yang menyimpan aset statis dan menjalankan komputasi dekat pengguna"
            ],
            "a": 2,
            "explain": "Tool Calling / Structured Output berperan untuk meminta model AI menghasilkan objek JSON tervalidasi skema Zod atau memanggil fungsi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Edge/Fluid Streaming` pada topik AI SDK & Streaming LLM di Vercel di Vercel?",
            "options": [
              "rilis resmi yang otomatis dipetakan ke domain utama saat branch main diperbarui",
              "melihat log runtime fungsi produksi atau preview langsung dari terminal",
              "awalan khusus variabel yang sengaja diekspos ke bundle JavaScript sisi browser",
              "menjaga koneksi streaming respons AI tetap aktif tanpa terputus batas timeout pendek"
            ],
            "a": 3,
            "explain": "Edge/Fluid Streaming berperan untuk menjaga koneksi streaming respons AI tetap aktif tanpa terputus batas timeout pendek."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `AI Rate Limiting (Upstash)` pada topik AI SDK & Streaming LLM di Vercel di Vercel?",
            "options": [
              "membatasi jumlah prompt per pengguna agar biaya token API tetap terkendali",
              "memisahkan nilai variabel lingkungan (seperti DB URL) secara independen per tahap rilis",
              "mengatur batas waktu maksimum eksekusi fungsi agar proses AI atau report tidak timeout",
              "keterbatasan Web Standard API tanpa akses sistem berkas lokal atau binary native Node.js"
            ],
            "a": 0,
            "explain": "AI Rate Limiting (Upstash) berperan untuk membatasi jumlah prompt per pengguna agar biaya token API tetap terkendali."
          }
        ]
      },
      {
        "id": "vercel-18",
        "level": "Menengah",
        "title": "Observabilitas, Log Drains & OpenTelemetry",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Vercel (Observabilitas, Log Drains & OpenTelemetry), perintah atau konsep yang berfungsi untuk meneruskan log build dan runtime fungsi secara otomatis ke Datadog, Axiom, atau Sentry adalah",
            "options": [
              "Idempotensi Cron",
              "Trusted Proxy Headers",
              "Feature Flags Override",
              "Log Drains"
            ],
            "a": 3,
            "explain": "Log Drains digunakan untuk meneruskan log build dan runtime fungsi secara otomatis ke Datadog, Axiom, atau Sentry."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Observabilitas, Log Drains & OpenTelemetry), perintah atau konsep yang berfungsi untuk menyaring log berdasarkan status 5xx, fungsi tertentu, atau rentang waktu untuk investigasi cepat adalah",
            "options": [
              "Runtime Logs Filtering",
              "Preview Comments",
              "Tool Calling / Structured Output",
              "Source Maps Sentry"
            ],
            "a": 0,
            "explain": "Runtime Logs Filtering digunakan untuk menyaring log berdasarkan status 5xx, fungsi tertentu, atau rentang waktu untuk investigasi cepat."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Observabilitas, Log Drains & OpenTelemetry), perintah atau konsep yang berfungsi untuk mengirim jejak Distributed Tracing OpenTelemetry dari Next.js/Functions ke platform APM adalah",
            "options": [
              "Function Invocation Metrics",
              "@vercel/otel",
              "Function Region Placement",
              "Tenant-Scoped Cache Tags"
            ],
            "a": 1,
            "explain": "@vercel/otel digunakan untuk mengirim jejak Distributed Tracing OpenTelemetry dari Next.js/Functions ke platform APM."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Observabilitas, Log Drains & OpenTelemetry), perintah atau konsep yang berfungsi untuk memantau lonjakan error rate, durasi eksekusi, dan cold start tiap endpoint adalah",
            "options": [
              "Vercel Domains API",
              "Shared Auth Cookie",
              "Function Invocation Metrics",
              "Precomputed Flags di Middleware"
            ],
            "a": 2,
            "explain": "Function Invocation Metrics digunakan untuk memantau lonjakan error rate, durasi eksekusi, dan cold start tiap endpoint."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Observabilitas, Log Drains & OpenTelemetry), perintah atau konsep yang berfungsi untuk mengunggah peta sumber saat build agar stack trace error produksi terbaca jelas adalah",
            "options": [
              "Request Memoization",
              "Secure Compute (VPC Peering)",
              "Dead-Letter Alerting",
              "Source Maps Sentry"
            ],
            "a": 3,
            "explain": "Source Maps Sentry digunakan untuk mengunggah peta sumber saat build agar stack trace error produksi terbaca jelas."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Log Drains` pada topik Observabilitas, Log Drains & OpenTelemetry di Vercel?",
            "options": [
              "memantau ambang batas galat 5xx sebagai acuan apakah rilis fitur baru boleh dilanjutkan",
              "tautan pratinjau HTTPS terisolasi yang dibuat otomatis untuk setiap pull request",
              "menautkan direktori proyek lokal dengan proyek dan tim tertentu di dashboard Vercel",
              "meneruskan log build dan runtime fungsi secara otomatis ke Datadog, Axiom, atau Sentry"
            ],
            "a": 3,
            "explain": "Log Drains berperan untuk meneruskan log build dan runtime fungsi secara otomatis ke Datadog, Axiom, atau Sentry."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Runtime Logs Filtering` pada topik Observabilitas, Log Drains & OpenTelemetry di Vercel?",
            "options": [
              "menyaring log berdasarkan status 5xx, fungsi tertentu, atau rentang waktu untuk investigasi cepat",
              "memicu deployment langsung ke domain produksi dari terminal lokal",
              "mendaftarkan jadwal eksekusi otomatis endpoint API Serverless melalui vercel.json",
              "model eksekusi modern Vercel yang berbagi satu instance fungsi untuk banyak request konkuren agar hemat biaya"
            ],
            "a": 0,
            "explain": "Runtime Logs Filtering berperan untuk menyaring log berdasarkan status 5xx, fungsi tertentu, atau rentang waktu untuk investigasi cepat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `@vercel/otel` pada topik Observabilitas, Log Drains & OpenTelemetry di Vercel?",
            "options": [
              "konvensi penempatan berkas fungsi serverless API tanpa perlu framework berat",
              "mengirim jejak Distributed Tracing OpenTelemetry dari Next.js/Functions ke platform APM",
              "membaca negara atau kota pengunjung langsung dari header edge tanpa panggilan API luar",
              "menyatukan domain kanonik agar tidak terjadi duplikasi indeks SEO"
            ],
            "a": 1,
            "explain": "@vercel/otel berperan untuk mengirim jejak Distributed Tracing OpenTelemetry dari Next.js/Functions ke platform APM."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Function Invocation Metrics` pada topik Observabilitas, Log Drains & OpenTelemetry di Vercel?",
            "options": [
              "mendukung banyak subdomain dinamis sekaligus untuk arsitektur SaaS multi-tenant",
              "mengembalikan domain produksi ke deployment sehat sebelumnya dalam hitungan detik tanpa rebuild",
              "memantau lonjakan error rate, durasi eksekusi, dan cold start tiap endpoint",
              "mengunduh Google Fonts saat build agar nol layout shift (CLS) dan nol request ke server luar"
            ],
            "a": 2,
            "explain": "Function Invocation Metrics berperan untuk memantau lonjakan error rate, durasi eksekusi, dan cold start tiap endpoint."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Source Maps Sentry` pada topik Observabilitas, Log Drains & OpenTelemetry di Vercel?",
            "options": [
              "daftar domain eksternal yang diizinkan dioptimalkan agar endpoint gambar tidak disalahgunakan",
              "mengunggah berkas besar langsung dari browser ke Blob memakai token sementara agar tidak melewati batas body fungsi",
              "memicu permintaan GET berkala ke rute API internal sesuai ekspresi cron UTC",
              "mengunggah peta sumber saat build agar stack trace error produksi terbaca jelas"
            ],
            "a": 3,
            "explain": "Source Maps Sentry berperan untuk mengunggah peta sumber saat build agar stack trace error produksi terbaca jelas."
          }
        ]
      },
      {
        "id": "vercel-19",
        "level": "Menengah",
        "title": "CI/CD Kustom & GitHub Actions + Vercel",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Vercel (CI/CD Kustom & GitHub Actions + Vercel), perintah atau konsep yang berfungsi untuk membangun artefak proyek di runner GitHub Actions sebelum mengunggah hasil jadi via --prebuilt adalah",
            "options": [
              "REST API Deployments",
              "Middleware Hostname Rewrite",
              "vercel pull + vercel build",
              "Cross-Zone Asset Prefix"
            ],
            "a": 2,
            "explain": "vercel pull + vercel build digunakan untuk membangun artefak proyek di runner GitHub Actions sebelum mengunggah hasil jadi via --prebuilt."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (CI/CD Kustom & GitHub Actions + Vercel), perintah atau konsep yang berfungsi untuk menahan promosi domain produksi hingga pengujian E2E Playwright pada Preview URL lulus adalah",
            "options": [
              "Independent Deployments",
              "Dynamic IO & use cache",
              "RBAC Tim & Audit Logs",
              "Deployment Checks"
            ],
            "a": 3,
            "explain": "Deployment Checks digunakan untuk menahan promosi domain produksi hingga pengujian E2E Playwright pada Preview URL lulus."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (CI/CD Kustom & GitHub Actions + Vercel), perintah atau konsep yang berfungsi untuk URL webhook rahasia yang memicu rebuild proyek saat editor menerbitkan artikel baru di CMS adalah",
            "options": [
              "Deploy Hooks",
              "Kill Switch Instan",
              "Webhook Signature Verification",
              "hreflang Metadata"
            ],
            "a": 0,
            "explain": "Deploy Hooks digunakan untuk URL webhook rahasia yang memicu rebuild proyek saat editor menerbitkan artikel baru di CMS."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (CI/CD Kustom & GitHub Actions + Vercel), perintah atau konsep yang berfungsi untuk mengotomatiskan pembuatan proyek, domain, dan variabel lingkungan secara terprogram adalah",
            "options": [
              "Localized Static Paths",
              "REST API Deployments",
              "Timeout Alignment",
              "Immutable Deployment History"
            ],
            "a": 1,
            "explain": "REST API Deployments digunakan untuk mengotomatiskan pembuatan proyek, domain, dan variabel lingkungan secara terprogram."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (CI/CD Kustom & GitHub Actions + Vercel), perintah atau konsep yang berfungsi untuk spesifikasi folder standar agar framework apa pun dapat memanfaatkan fitur Edge, ISR, dan Functions Vercel adalah",
            "options": [
              "Multi-Region Function Failover",
              "Edge Middleware + Edge Config",
              "Build Output API (.vercel/output)",
              "Zero-Config Framework Detection"
            ],
            "a": 2,
            "explain": "Build Output API (.vercel/output) digunakan untuk spesifikasi folder standar agar framework apa pun dapat memanfaatkan fitur Edge, ISR, dan Functions Vercel."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Vercel berikut agar dapat membangun artefak proyek di runner GitHub Actions sebelum mengunggah hasil jadi via --prebuilt:",
            "code": "vercel deploy ___ --prod",
            "accept": [
              "--prebuilt"
            ],
            "explain": "Gunakan --prebuilt untuk membangun artefak proyek di runner GitHub Actions sebelum mengunggah hasil jadi via --prebuilt."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Deployment Checks` pada topik CI/CD Kustom & GitHub Actions + Vercel di Vercel?",
            "options": [
              "menyajikan respons cepat dari cache edge sembari menyegarkan data baru secara asinkron",
              "mengubah ukuran dan format gambar (AVIF/WebP) sesuai lebar layar perangkat secara on-demand",
              "menghubungkan PostgreSQL serverless dan Redis langsung dengan sinkronisasi ENV otomatis",
              "menahan promosi domain produksi hingga pengujian E2E Playwright pada Preview URL lulus"
            ],
            "a": 3,
            "explain": "Deployment Checks berperan untuk menahan promosi domain produksi hingga pengujian E2E Playwright pada Preview URL lulus."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Deploy Hooks` pada topik CI/CD Kustom & GitHub Actions + Vercel di Vercel?",
            "options": [
              "URL webhook rahasia yang memicu rebuild proyek saat editor menerbitkan artikel baru di CMS",
              "penyimpanan JSON ultra-cepat (<1ms baca) untuk feature flag, mode maintenance, dan daftar blokir",
              "hanya men-deploy aplikasi monorepo yang kodenya benar-benar terdampak oleh perubahan commit",
              "memblokir, menantang, atau membatasi laju trafik berdasarkan IP, negara, atau pola path"
            ],
            "a": 0,
            "explain": "Deploy Hooks berperan untuk URL webhook rahasia yang memicu rebuild proyek saat editor menerbitkan artikel baru di CMS."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `REST API Deployments` pada topik CI/CD Kustom & GitHub Actions + Vercel di Vercel?",
            "options": [
              "memecah pekerjaan berat dari cron ke antrean latar belakang agar tidak menyentuh batas timeout",
              "mengotomatiskan pembuatan proyek, domain, dan variabel lingkungan secara terprogram",
              "pelacakan kunjungan halaman ramah privasi tanpa cookie pelacak yang mengganggu pengguna",
              "memeriksa responsivitas klik tombol untuk mengoptimalkan metrik INP"
            ],
            "a": 1,
            "explain": "REST API Deployments berperan untuk mengotomatiskan pembuatan proyek, domain, dan variabel lingkungan secara terprogram."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Build Output API (.vercel/output)` pada topik CI/CD Kustom & GitHub Actions + Vercel di Vercel?",
            "options": [
              "menyoroti elemen halaman yang bergeser saat loading guna memperbaiki skor CLS",
              "membatasi jumlah prompt per pengguna agar biaya token API tetap terkendali",
              "spesifikasi folder standar agar framework apa pun dapat memanfaatkan fitur Edge, ISR, dan Functions Vercel",
              "menahan promosi domain produksi hingga pengujian E2E Playwright pada Preview URL lulus"
            ],
            "a": 2,
            "explain": "Build Output API (.vercel/output) berperan untuk spesifikasi folder standar agar framework apa pun dapat memanfaatkan fitur Edge, ISR, dan Functions Vercel."
          }
        ]
      },
      {
        "id": "vercel-20",
        "level": "Menengah",
        "title": "Optimasi Biaya & Batas Kuota Vercel",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Vercel (Optimasi Biaya & Batas Kuota Vercel), perintah atau konsep yang berfungsi untuk menempatkan wilayah eksekusi fungsi sedekat mungkin dengan lokasi database utama adalah",
            "options": [
              "Secret Rotation Workflow",
              "Function Region Placement",
              "Locale Cookie Override",
              "Circuit Breaker Fallback"
            ],
            "a": 1,
            "explain": "Function Region Placement digunakan untuk menempatkan wilayah eksekusi fungsi sedekat mungkin dengan lokasi database utama."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Optimasi Biaya & Batas Kuota Vercel), perintah atau konsep yang berfungsi untuk mengutamakan halaman statis & ISR untuk mengurangi jumlah pemanggilan Serverless Function adalah",
            "options": [
              "Cookie HttpOnly Forwarding",
              "Smoke Test Post-Deploy",
              "Static Generation First",
              "ISR + On-Demand Revalidation"
            ],
            "a": 2,
            "explain": "Static Generation First digunakan untuk mengutamakan halaman statis & ISR untuk mengurangi jumlah pemanggilan Serverless Function."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Optimasi Biaya & Batas Kuota Vercel), perintah atau konsep yang berfungsi untuk memasang peringatan anggaran dan batas penghentian otomatis agar tagihan tidak melonjak tak terduga adalah",
            "options": [
              "Preview URL + Deployment Checks",
              "Production Deployment",
              "vercel logs",
              "Spend Management Alerts"
            ],
            "a": 3,
            "explain": "Spend Management Alerts digunakan untuk memasang peringatan anggaran dan batas penghentian otomatis agar tagihan tidak melonjak tak terduga."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Optimasi Biaya & Batas Kuota Vercel), perintah atau konsep yang berfungsi untuk menghapus dependensi besar di Serverless Function agar cold-start cepat dan di bawah batas ukuran adalah",
            "options": [
              "Bundle Size Trimming",
              "vercel link",
              "Scope Development / Preview / Production",
              "maxDuration"
            ],
            "a": 0,
            "explain": "Bundle Size Trimming digunakan untuk menghapus dependensi besar di Serverless Function agar cold-start cepat dan di bawah batas ukuran."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Optimasi Biaya & Batas Kuota Vercel), perintah atau konsep yang berfungsi untuk meningkatkan proporsi aset yang dilayani CDN guna menekan penggunaan Fast Origin Transfer adalah",
            "options": [
              "Fluid Compute",
              "Cache Hit Ratio",
              "NextResponse.rewrite()",
              "Incremental Static Regeneration (ISR)"
            ],
            "a": 1,
            "explain": "Cache Hit Ratio digunakan untuk meningkatkan proporsi aset yang dilayani CDN guna menekan penggunaan Fast Origin Transfer."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Function Region Placement` pada topik Optimasi Biaya & Batas Kuota Vercel di Vercel?",
            "options": [
              "membagikan hasil cache build antar developer dan CI sehingga paket yang tak berubah dibuild dalam milidetik",
              "menempatkan wilayah eksekusi fungsi sedekat mungkin dengan lokasi database utama",
              "memeriksa riwayat kode status dan durasi eksekusi setiap jadwal cron di dashboard",
              "mengukur Real User Monitoring (LCP, INP, CLS, TTFB) dari perangkat pengunjung sesungguhnya"
            ],
            "a": 1,
            "explain": "Function Region Placement berperan untuk menempatkan wilayah eksekusi fungsi sedekat mungkin dengan lokasi database utama."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Static Generation First` pada topik Optimasi Biaya & Batas Kuota Vercel di Vercel?",
            "options": [
              "membaca IP asli klien secara aman dari header x-forwarded-for yang disetel edge Vercel",
              "menguji nyala/mati fitur langsung dari Vercel Toolbar tanpa mengubah kode atau database",
              "mengutamakan halaman statis & ISR untuk mengurangi jumlah pemanggilan Serverless Function",
              "menjaga koneksi streaming respons AI tetap aktif tanpa terputus batas timeout pendek"
            ],
            "a": 2,
            "explain": "Static Generation First berperan untuk mengutamakan halaman statis & ISR untuk mengurangi jumlah pemanggilan Serverless Function."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Spend Management Alerts` pada topik Optimasi Biaya & Batas Kuota Vercel di Vercel?",
            "options": [
              "meminta model AI menghasilkan objek JSON tervalidasi skema Zod atau memanggil fungsi",
              "mengunggah peta sumber saat build agar stack trace error produksi terbaca jelas",
              "mengutamakan halaman statis & ISR untuk mengurangi jumlah pemanggilan Serverless Function",
              "memasang peringatan anggaran dan batas penghentian otomatis agar tagihan tidak melonjak tak terduga"
            ],
            "a": 3,
            "explain": "Spend Management Alerts berperan untuk memasang peringatan anggaran dan batas penghentian otomatis agar tagihan tidak melonjak tak terduga."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Bundle Size Trimming` pada topik Optimasi Biaya & Batas Kuota Vercel di Vercel?",
            "options": [
              "menghapus dependensi besar di Serverless Function agar cold-start cepat dan di bawah batas ukuran",
              "menempatkan wilayah eksekusi fungsi sedekat mungkin dengan lokasi database utama",
              "melakukan revalidasi cache hanya untuk satu tenant pelanggan tanpa menghapus cache pelanggan lain",
              "memigrasikan situs legacy halaman demi halaman ke frontend modern menggunakan fallback rewrite"
            ],
            "a": 0,
            "explain": "Bundle Size Trimming berperan untuk menghapus dependensi besar di Serverless Function agar cold-start cepat dan di bawah batas ukuran."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Cache Hit Ratio` pada topik Optimasi Biaya & Batas Kuota Vercel di Vercel?",
            "options": [
              "membagikan sesi login lintas zona menggunakan cookie pada domain induk yang sama",
              "meningkatkan proporsi aset yang dilayani CDN guna menekan penggunaan Fast Origin Transfer",
              "mengevaluasi feature flag di edge lalu menuliskan varian ke URL rewrite agar halaman tetap bisa di-cache",
              "mengautentikasi Vercel Functions ke AWS/GCP tanpa menyimpan kredensial kunci panjang permanen"
            ],
            "a": 1,
            "explain": "Cache Hit Ratio berperan untuk meningkatkan proporsi aset yang dilayani CDN guna menekan penggunaan Fast Origin Transfer."
          }
        ]
      },
      {
        "id": "vercel-21",
        "level": "Advance",
        "title": "Arsitektur Multi-Tenant & Platforms",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Vercel (Arsitektur Multi-Tenant & Platforms), perintah atau konsep yang berfungsi untuk memetakan setiap subdomain atau domain kustom pelanggan ke rute /_sites/[domain] secara dinamis adalah",
            "options": [
              "Middleware Hostname Rewrite",
              "Git-Driven Deployment",
              "vercel --prod",
              "crons"
            ],
            "a": 0,
            "explain": "Middleware Hostname Rewrite digunakan untuk memetakan setiap subdomain atau domain kustom pelanggan ke rute /_sites/[domain] secara dinamis."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Arsitektur Multi-Tenant & Platforms), perintah atau konsep yang berfungsi untuk menambahkan dan memverifikasi domain kustom milik pelanggan secara otomatis lewat kode backend adalah",
            "options": [
              "cleanUrls: true",
              "Vercel Domains API",
              "Direktori /api",
              "Geolocation Headers (x-vercel-ip-country)"
            ],
            "a": 1,
            "explain": "Vercel Domains API digunakan untuk menambahkan dan memverifikasi domain kustom milik pelanggan secara otomatis lewat kode backend."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Arsitektur Multi-Tenant & Platforms), perintah atau konsep yang berfungsi untuk melakukan revalidasi cache hanya untuk satu tenant pelanggan tanpa menghapus cache pelanggan lain adalah",
            "options": [
              "matcher config",
              "Wildcard Domain (*.app.com)",
              "Tenant-Scoped Cache Tags",
              "Instant Rollback"
            ],
            "a": 2,
            "explain": "Tenant-Scoped Cache Tags digunakan untuk melakukan revalidasi cache hanya untuk satu tenant pelanggan tanpa menghapus cache pelanggan lain."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Arsitektur Multi-Tenant & Platforms), perintah atau konsep yang berfungsi untuk menggabungkan subdomain otomatis dengan dukungan apex domain khusus milik pengguna adalah",
            "options": [
              "Data Cache",
              "remotePatterns",
              "Client Upload Blob",
              "SSL Wildcard + Custom Cert"
            ],
            "a": 3,
            "explain": "SSL Wildcard + Custom Cert digunakan untuk menggabungkan subdomain otomatis dengan dukungan apex domain khusus milik pengguna."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Arsitektur Multi-Tenant & Platforms), perintah atau konsep yang berfungsi untuk mencegah lonjakan trafik satu pelanggan mengganggu kuota pelanggan lain adalah",
            "options": [
              "Isolated Rate Limit per Tenant",
              "Marketplace Integrations (Neon/Upstash)",
              "Shared UI Package",
              "Attack Challenge Mode"
            ],
            "a": 0,
            "explain": "Isolated Rate Limit per Tenant digunakan untuk mencegah lonjakan trafik satu pelanggan mengganggu kuota pelanggan lain."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Middleware Hostname Rewrite` pada topik Arsitektur Multi-Tenant & Platforms di Vercel?",
            "options": [
              "memetakan setiap subdomain atau domain kustom pelanggan ke rute /_sites/[domain] secara dinamis",
              "mengirim jejak Distributed Tracing OpenTelemetry dari Next.js/Functions ke platform APM",
              "spesifikasi folder standar agar framework apa pun dapat memanfaatkan fitur Edge, ISR, dan Functions Vercel",
              "menambahkan dan memverifikasi domain kustom milik pelanggan secara otomatis lewat kode backend"
            ],
            "a": 0,
            "explain": "Middleware Hostname Rewrite berperan untuk memetakan setiap subdomain atau domain kustom pelanggan ke rute /_sites/[domain] secara dinamis."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Vercel Domains API` pada topik Arsitektur Multi-Tenant & Platforms di Vercel?",
            "options": [
              "memetakan setiap subdomain atau domain kustom pelanggan ke rute /_sites/[domain] secara dinamis",
              "menambahkan dan memverifikasi domain kustom milik pelanggan secara otomatis lewat kode backend",
              "menghindari bentrok jalur berkas /_next/static antar aplikasi berbeda dalam satu domain",
              "menghindari duplikasi panggilan fetch identik dalam satu siklus render server"
            ],
            "a": 1,
            "explain": "Vercel Domains API berperan untuk menambahkan dan memverifikasi domain kustom milik pelanggan secara otomatis lewat kode backend."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Tenant-Scoped Cache Tags` pada topik Arsitektur Multi-Tenant & Platforms di Vercel?",
            "options": [
              "mengontrol caching granular pada level komponen atau fungsi data secara eksplisit",
              "mencatat setiap perubahan ENV, domain, dan deployment oleh anggota tim demi kepatuhan audit",
              "melakukan revalidasi cache hanya untuk satu tenant pelanggan tanpa menghapus cache pelanggan lain",
              "memecah pemrosesan ribuan item menjadi banyak pemanggilan fungsi paralel berukuran kecil"
            ],
            "a": 2,
            "explain": "Tenant-Scoped Cache Tags berperan untuk melakukan revalidasi cache hanya untuk satu tenant pelanggan tanpa menghapus cache pelanggan lain."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `SSL Wildcard + Custom Cert` pada topik Arsitektur Multi-Tenant & Platforms di Vercel?",
            "options": [
              "memvalidasi tanda tangan kriptografis agar endpoint job hanya mengeksekusi permintaan sah",
              "memberi tahu mesin pencari relasi antar versi bahasa halaman yang sama",
              "menjalankan pengujian end-to-end otomatis pada URL pratinjau unik setiap pull request",
              "menggabungkan subdomain otomatis dengan dukungan apex domain khusus milik pengguna"
            ],
            "a": 3,
            "explain": "SSL Wildcard + Custom Cert berperan untuk menggabungkan subdomain otomatis dengan dukungan apex domain khusus milik pengguna."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Isolated Rate Limit per Tenant` pada topik Arsitektur Multi-Tenant & Platforms di Vercel?",
            "options": [
              "mencegah lonjakan trafik satu pelanggan mengganggu kuota pelanggan lain",
              "menyelaraskan timeout panggilan fetch backend agar lebih pendek dari maxDuration fungsi",
              "menyimpan setiap rilis terdahulu secara utuh sehingga rollback selalu instan dan pasti",
              "melindungi pengguna dari error rilis baru dan ketidakcocokan versi aset"
            ],
            "a": 0,
            "explain": "Isolated Rate Limit per Tenant berperan untuk mencegah lonjakan trafik satu pelanggan mengganggu kuota pelanggan lain."
          }
        ]
      },
      {
        "id": "vercel-22",
        "level": "Advance",
        "title": "Microfrontends & Multi-Zones",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Vercel (Microfrontends & Multi-Zones), perintah atau konsep yang berfungsi untuk menggabungkan beberapa proyek Vercel independen di bawah satu domain utama berdasarkan prefiks path adalah",
            "options": [
              "Apex A Record (76.76.21.21)",
              "s-maxage & stale-while-revalidate",
              "Vercel Image Optimization",
              "Multi-Zones Rewrites"
            ],
            "a": 3,
            "explain": "Multi-Zones Rewrites digunakan untuk menggabungkan beberapa proyek Vercel independen di bawah satu domain utama berdasarkan prefiks path."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Microfrontends & Multi-Zones), perintah atau konsep yang berfungsi untuk mengizinkan tim berbeda merilis modul blog, docs, dan dashboard tanpa saling menunggu build adalah",
            "options": [
              "Independent Deployments",
              "Ignored Build Step",
              "Edge Config",
              "Affected Build Filtering"
            ],
            "a": 0,
            "explain": "Independent Deployments digunakan untuk mengizinkan tim berbeda merilis modul blog, docs, dan dashboard tanpa saling menunggu build."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Microfrontends & Multi-Zones), perintah atau konsep yang berfungsi untuk menghindari bentrok jalur berkas /_next/static antar aplikasi berbeda dalam satu domain adalah",
            "options": [
              "turbo.json pipeline",
              "Cross-Zone Asset Prefix",
              "Offload Tugas Panjang",
              "Vercel Web Analytics"
            ],
            "a": 1,
            "explain": "Cross-Zone Asset Prefix digunakan untuk menghindari bentrok jalur berkas /_next/static antar aplikasi berbeda dalam satu domain."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Microfrontends & Multi-Zones), perintah atau konsep yang berfungsi untuk membagikan sesi login lintas zona menggunakan cookie pada domain induk yang sama adalah",
            "options": [
              "Speed Insights",
              "Layout Shift Inspector",
              "Shared Auth Cookie",
              "AI Rate Limiting (Upstash)"
            ],
            "a": 2,
            "explain": "Shared Auth Cookie digunakan untuk membagikan sesi login lintas zona menggunakan cookie pada domain induk yang sama."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Microfrontends & Multi-Zones), perintah atau konsep yang berfungsi untuk memigrasikan situs legacy halaman demi halaman ke frontend modern menggunakan fallback rewrite adalah",
            "options": [
              "Edge/Fluid Streaming",
              "vercel pull + vercel build",
              "Spend Management Alerts",
              "Incremental Migration"
            ],
            "a": 3,
            "explain": "Incremental Migration digunakan untuk memigrasikan situs legacy halaman demi halaman ke frontend modern menggunakan fallback rewrite."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Multi-Zones Rewrites` pada topik Microfrontends & Multi-Zones di Vercel?",
            "options": [
              "membuka fitur baru ke 5% lalu 25% pengguna berdasarkan hash deterministik ID pengguna",
              "menjalankan tugas latar belakang tahan gagal dengan retry, delay, dan fan-out di arsitektur serverless",
              "menghasilkan halaman statis terpisah per bahasa agar SEO tiap wilayah optimal",
              "menggabungkan beberapa proyek Vercel independen di bawah satu domain utama berdasarkan prefiks path"
            ],
            "a": 3,
            "explain": "Multi-Zones Rewrites berperan untuk menggabungkan beberapa proyek Vercel independen di bawah satu domain utama berdasarkan prefiks path."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Independent Deployments` pada topik Microfrontends & Multi-Zones di Vercel?",
            "options": [
              "mengizinkan tim berbeda merilis modul blog, docs, dan dashboard tanpa saling menunggu build",
              "menghormati pilihan bahasa manual pengguna di atas deteksi otomatis geografis",
              "menyajikan data cache terakhir jika API backend eksternal sedang mengalami gangguan",
              "mengalihkan eksekusi fungsi otomatis ke wilayah terdekat jika satu region cloud terganggu"
            ],
            "a": 0,
            "explain": "Independent Deployments berperan untuk mengizinkan tim berbeda merilis modul blog, docs, dan dashboard tanpa saling menunggu build."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Cross-Zone Asset Prefix` pada topik Microfrontends & Multi-Zones di Vercel?",
            "options": [
              "memverifikasi endpoint /health dan alur kritis segera setelah produksi diperbarui",
              "menghindari bentrok jalur berkas /_next/static antar aplikasi berbeda dalam satu domain",
              "menggabungkan kecepatan CDN statis dengan kesegaran data dinamis secara efisien",
              "jaringan CDN global yang menyimpan aset statis dan menjalankan komputasi dekat pengguna"
            ],
            "a": 1,
            "explain": "Cross-Zone Asset Prefix berperan untuk menghindari bentrok jalur berkas /_next/static antar aplikasi berbeda dalam satu domain."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Shared Auth Cookie` pada topik Microfrontends & Multi-Zones di Vercel?",
            "options": [
              "rilis resmi yang otomatis dipetakan ke domain utama saat branch main diperbarui",
              "melihat log runtime fungsi produksi atau preview langsung dari terminal",
              "membagikan sesi login lintas zona menggunakan cookie pada domain induk yang sama",
              "awalan khusus variabel yang sengaja diekspos ke bundle JavaScript sisi browser"
            ],
            "a": 2,
            "explain": "Shared Auth Cookie berperan untuk membagikan sesi login lintas zona menggunakan cookie pada domain induk yang sama."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Incremental Migration` pada topik Microfrontends & Multi-Zones di Vercel?",
            "options": [
              "memisahkan nilai variabel lingkungan (seperti DB URL) secara independen per tahap rilis",
              "mengatur batas waktu maksimum eksekusi fungsi agar proses AI atau report tidak timeout",
              "keterbatasan Web Standard API tanpa akses sistem berkas lokal atau binary native Node.js",
              "memigrasikan situs legacy halaman demi halaman ke frontend modern menggunakan fallback rewrite"
            ],
            "a": 3,
            "explain": "Incremental Migration berperan untuk memigrasikan situs legacy halaman demi halaman ke frontend modern menggunakan fallback rewrite."
          }
        ]
      },
      {
        "id": "vercel-23",
        "level": "Advance",
        "title": "Partial Prerendering (PPR) & Streaming SSR",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Vercel (Partial Prerendering (PPR) & Streaming SSR), perintah atau konsep yang berfungsi untuk mengirim cangkang statis instan dari CDN lalu mengalirkan bagian dinamis lewat React Suspense adalah",
            "options": [
              "Idempotensi Cron",
              "Trusted Proxy Headers",
              "Partial Prerendering (PPR)",
              "Feature Flags Override"
            ],
            "a": 2,
            "explain": "Partial Prerendering (PPR) digunakan untuk mengirim cangkang statis instan dari CDN lalu mengalirkan bagian dinamis lewat React Suspense."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Partial Prerendering (PPR) & Streaming SSR), perintah atau konsep yang berfungsi untuk memisahkan komponen lambat berbasis data user agar tidak menahan render awal seluruh halaman adalah",
            "options": [
              "Preview Comments",
              "Tool Calling / Structured Output",
              "Source Maps Sentry",
              "Suspense Boundary"
            ],
            "a": 3,
            "explain": "Suspense Boundary digunakan untuk memisahkan komponen lambat berbasis data user agar tidak menahan render awal seluruh halaman."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Partial Prerendering (PPR) & Streaming SSR), perintah atau konsep yang berfungsi untuk waktu tunggu byte pertama sangat rendah karena kerangka HTML sudah siap di edge adalah",
            "options": [
              "TTFB Sub-100ms",
              "Function Invocation Metrics",
              "Function Region Placement",
              "Tenant-Scoped Cache Tags"
            ],
            "a": 0,
            "explain": "TTFB Sub-100ms digunakan untuk waktu tunggu byte pertama sangat rendah karena kerangka HTML sudah siap di edge."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Partial Prerendering (PPR) & Streaming SSR), perintah atau konsep yang berfungsi untuk mengontrol caching granular pada level komponen atau fungsi data secara eksplisit adalah",
            "options": [
              "Vercel Domains API",
              "Dynamic IO & use cache",
              "Shared Auth Cookie",
              "Precomputed Flags di Middleware"
            ],
            "a": 1,
            "explain": "Dynamic IO & use cache digunakan untuk mengontrol caching granular pada level komponen atau fungsi data secara eksplisit."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Partial Prerendering (PPR) & Streaming SSR), perintah atau konsep yang berfungsi untuk menghindari duplikasi panggilan fetch identik dalam satu siklus render server adalah",
            "options": [
              "Secure Compute (VPC Peering)",
              "Dead-Letter Alerting",
              "Request Memoization",
              "BFF (Backend for Frontend)"
            ],
            "a": 2,
            "explain": "Request Memoization digunakan untuk menghindari duplikasi panggilan fetch identik dalam satu siklus render server."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Partial Prerendering (PPR)` pada topik Partial Prerendering (PPR) & Streaming SSR di Vercel?",
            "options": [
              "memantau ambang batas galat 5xx sebagai acuan apakah rilis fitur baru boleh dilanjutkan",
              "tautan pratinjau HTTPS terisolasi yang dibuat otomatis untuk setiap pull request",
              "mengirim cangkang statis instan dari CDN lalu mengalirkan bagian dinamis lewat React Suspense",
              "menautkan direktori proyek lokal dengan proyek dan tim tertentu di dashboard Vercel"
            ],
            "a": 2,
            "explain": "Partial Prerendering (PPR) berperan untuk mengirim cangkang statis instan dari CDN lalu mengalirkan bagian dinamis lewat React Suspense."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Suspense Boundary` pada topik Partial Prerendering (PPR) & Streaming SSR di Vercel?",
            "options": [
              "memicu deployment langsung ke domain produksi dari terminal lokal",
              "mendaftarkan jadwal eksekusi otomatis endpoint API Serverless melalui vercel.json",
              "model eksekusi modern Vercel yang berbagi satu instance fungsi untuk banyak request konkuren agar hemat biaya",
              "memisahkan komponen lambat berbasis data user agar tidak menahan render awal seluruh halaman"
            ],
            "a": 3,
            "explain": "Suspense Boundary berperan untuk memisahkan komponen lambat berbasis data user agar tidak menahan render awal seluruh halaman."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `TTFB Sub-100ms` pada topik Partial Prerendering (PPR) & Streaming SSR di Vercel?",
            "options": [
              "waktu tunggu byte pertama sangat rendah karena kerangka HTML sudah siap di edge",
              "konvensi penempatan berkas fungsi serverless API tanpa perlu framework berat",
              "membaca negara atau kota pengunjung langsung dari header edge tanpa panggilan API luar",
              "menyatukan domain kanonik agar tidak terjadi duplikasi indeks SEO"
            ],
            "a": 0,
            "explain": "TTFB Sub-100ms berperan untuk waktu tunggu byte pertama sangat rendah karena kerangka HTML sudah siap di edge."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Dynamic IO & use cache` pada topik Partial Prerendering (PPR) & Streaming SSR di Vercel?",
            "options": [
              "mendukung banyak subdomain dinamis sekaligus untuk arsitektur SaaS multi-tenant",
              "mengontrol caching granular pada level komponen atau fungsi data secara eksplisit",
              "mengembalikan domain produksi ke deployment sehat sebelumnya dalam hitungan detik tanpa rebuild",
              "mengunduh Google Fonts saat build agar nol layout shift (CLS) dan nol request ke server luar"
            ],
            "a": 1,
            "explain": "Dynamic IO & use cache berperan untuk mengontrol caching granular pada level komponen atau fungsi data secara eksplisit."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Request Memoization` pada topik Partial Prerendering (PPR) & Streaming SSR di Vercel?",
            "options": [
              "daftar domain eksternal yang diizinkan dioptimalkan agar endpoint gambar tidak disalahgunakan",
              "mengunggah berkas besar langsung dari browser ke Blob memakai token sementara agar tidak melewati batas body fungsi",
              "menghindari duplikasi panggilan fetch identik dalam satu siklus render server",
              "memicu permintaan GET berkala ke rute API internal sesuai ekspresi cron UTC"
            ],
            "a": 2,
            "explain": "Request Memoization berperan untuk menghindari duplikasi panggilan fetch identik dalam satu siklus render server."
          }
        ]
      },
      {
        "id": "vercel-24",
        "level": "Advance",
        "title": "Feature Flags & Eksperimen Tanpa Flicker",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Vercel (Feature Flags & Eksperimen Tanpa Flicker), perintah atau konsep yang berfungsi untuk mengevaluasi feature flag di edge lalu menuliskan varian ke URL rewrite agar halaman tetap bisa di-cache adalah",
            "options": [
              "REST API Deployments",
              "Precomputed Flags di Middleware",
              "Middleware Hostname Rewrite",
              "Cross-Zone Asset Prefix"
            ],
            "a": 1,
            "explain": "Precomputed Flags di Middleware digunakan untuk mengevaluasi feature flag di edge lalu menuliskan varian ke URL rewrite agar halaman tetap bisa di-cache."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Feature Flags & Eksperimen Tanpa Flicker), perintah atau konsep yang berfungsi untuk mengubah status fitur produksi secara instan global tanpa perlu redeploy aplikasi adalah",
            "options": [
              "Independent Deployments",
              "Dynamic IO & use cache",
              "Edge Config + Flags SDK",
              "RBAC Tim & Audit Logs"
            ],
            "a": 2,
            "explain": "Edge Config + Flags SDK digunakan untuk mengubah status fitur produksi secara instan global tanpa perlu redeploy aplikasi."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Feature Flags & Eksperimen Tanpa Flicker), perintah atau konsep yang berfungsi untuk mencegah tampilan melompat karena varian A/B sudah ditentukan sebelum HTML tiba di browser adalah",
            "options": [
              "Kill Switch Instan",
              "Webhook Signature Verification",
              "hreflang Metadata",
              "Zero-CLS Experimentation"
            ],
            "a": 3,
            "explain": "Zero-CLS Experimentation digunakan untuk mencegah tampilan melompat karena varian A/B sudah ditentukan sebelum HTML tiba di browser."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Feature Flags & Eksperimen Tanpa Flicker), perintah atau konsep yang berfungsi untuk membuka fitur baru ke 5% lalu 25% pengguna berdasarkan hash deterministik ID pengguna adalah",
            "options": [
              "Gradual Rollout Percentage",
              "Localized Static Paths",
              "Timeout Alignment",
              "Immutable Deployment History"
            ],
            "a": 0,
            "explain": "Gradual Rollout Percentage digunakan untuk membuka fitur baru ke 5% lalu 25% pengguna berdasarkan hash deterministik ID pengguna."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Feature Flags & Eksperimen Tanpa Flicker), perintah atau konsep yang berfungsi untuk mematikan integrasi pihak ketiga yang bermasalah dalam hitungan detik lewat Edge Config adalah",
            "options": [
              "Multi-Region Function Failover",
              "Kill Switch Instan",
              "Edge Middleware + Edge Config",
              "Zero-Config Framework Detection"
            ],
            "a": 1,
            "explain": "Kill Switch Instan digunakan untuk mematikan integrasi pihak ketiga yang bermasalah dalam hitungan detik lewat Edge Config."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Precomputed Flags di Middleware` pada topik Feature Flags & Eksperimen Tanpa Flicker di Vercel?",
            "options": [
              "menjalankan logika autentikasi, lokalisasi, atau rewrite cepat sebelum rute halaman diproses",
              "mengevaluasi feature flag di edge lalu menuliskan varian ke URL rewrite agar halaman tetap bisa di-cache",
              "target CNAME standar untuk menghubungkan subdomain seperti www atau app ke Vercel",
              "menyimpan hasil fetch sisi server lintas permintaan dan deployment di infrastruktur Vercel"
            ],
            "a": 1,
            "explain": "Precomputed Flags di Middleware berperan untuk mengevaluasi feature flag di edge lalu menuliskan varian ke URL rewrite agar halaman tetap bisa di-cache."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Edge Config + Flags SDK` pada topik Feature Flags & Eksperimen Tanpa Flicker di Vercel?",
            "options": [
              "menyajikan respons cepat dari cache edge sembari menyegarkan data baru secara asinkron",
              "mengubah ukuran dan format gambar (AVIF/WebP) sesuai lebar layar perangkat secara on-demand",
              "mengubah status fitur produksi secara instan global tanpa perlu redeploy aplikasi",
              "menghubungkan PostgreSQL serverless dan Redis langsung dengan sinkronisasi ENV otomatis"
            ],
            "a": 2,
            "explain": "Edge Config + Flags SDK berperan untuk mengubah status fitur produksi secara instan global tanpa perlu redeploy aplikasi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Zero-CLS Experimentation` pada topik Feature Flags & Eksperimen Tanpa Flicker di Vercel?",
            "options": [
              "penyimpanan JSON ultra-cepat (<1ms baca) untuk feature flag, mode maintenance, dan daftar blokir",
              "hanya men-deploy aplikasi monorepo yang kodenya benar-benar terdampak oleh perubahan commit",
              "memblokir, menantang, atau membatasi laju trafik berdasarkan IP, negara, atau pola path",
              "mencegah tampilan melompat karena varian A/B sudah ditentukan sebelum HTML tiba di browser"
            ],
            "a": 3,
            "explain": "Zero-CLS Experimentation berperan untuk mencegah tampilan melompat karena varian A/B sudah ditentukan sebelum HTML tiba di browser."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Gradual Rollout Percentage` pada topik Feature Flags & Eksperimen Tanpa Flicker di Vercel?",
            "options": [
              "membuka fitur baru ke 5% lalu 25% pengguna berdasarkan hash deterministik ID pengguna",
              "memecah pekerjaan berat dari cron ke antrean latar belakang agar tidak menyentuh batas timeout",
              "pelacakan kunjungan halaman ramah privasi tanpa cookie pelacak yang mengganggu pengguna",
              "memeriksa responsivitas klik tombol untuk mengoptimalkan metrik INP"
            ],
            "a": 0,
            "explain": "Gradual Rollout Percentage berperan untuk membuka fitur baru ke 5% lalu 25% pengguna berdasarkan hash deterministik ID pengguna."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Kill Switch Instan` pada topik Feature Flags & Eksperimen Tanpa Flicker di Vercel?",
            "options": [
              "menyoroti elemen halaman yang bergeser saat loading guna memperbaiki skor CLS",
              "mematikan integrasi pihak ketiga yang bermasalah dalam hitungan detik lewat Edge Config",
              "membatasi jumlah prompt per pengguna agar biaya token API tetap terkendali",
              "menahan promosi domain produksi hingga pengujian E2E Playwright pada Preview URL lulus"
            ],
            "a": 1,
            "explain": "Kill Switch Instan berperan untuk mematikan integrasi pihak ketiga yang bermasalah dalam hitungan detik lewat Edge Config."
          }
        ]
      },
      {
        "id": "vercel-25",
        "level": "Advance",
        "title": "Keamanan Supply Chain & Compliance",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Vercel (Keamanan Supply Chain & Compliance), perintah atau konsep yang berfungsi untuk mencatat setiap perubahan ENV, domain, dan deployment oleh anggota tim demi kepatuhan audit adalah",
            "options": [
              "RBAC Tim & Audit Logs",
              "Secret Rotation Workflow",
              "Locale Cookie Override",
              "Circuit Breaker Fallback"
            ],
            "a": 0,
            "explain": "RBAC Tim & Audit Logs digunakan untuk mencatat setiap perubahan ENV, domain, dan deployment oleh anggota tim demi kepatuhan audit."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Keamanan Supply Chain & Compliance), perintah atau konsep yang berfungsi untuk menghubungkan Vercel Functions ke database privat di AWS/GCP dengan alamat IP keluar statis adalah",
            "options": [
              "Cookie HttpOnly Forwarding",
              "Secure Compute (VPC Peering)",
              "Smoke Test Post-Deploy",
              "ISR + On-Demand Revalidation"
            ],
            "a": 1,
            "explain": "Secure Compute (VPC Peering) digunakan untuk menghubungkan Vercel Functions ke database privat di AWS/GCP dengan alamat IP keluar statis."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Keamanan Supply Chain & Compliance), perintah atau konsep yang berfungsi untuk mengautentikasi Vercel Functions ke AWS/GCP tanpa menyimpan kredensial kunci panjang permanen adalah",
            "options": [
              "Preview URL + Deployment Checks",
              "Production Deployment",
              "OIDC Federation",
              "vercel logs"
            ],
            "a": 2,
            "explain": "OIDC Federation digunakan untuk mengautentikasi Vercel Functions ke AWS/GCP tanpa menyimpan kredensial kunci panjang permanen."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Keamanan Supply Chain & Compliance), perintah atau konsep yang berfungsi untuk menghasilkan nonce kriptografis per request di Middleware untuk memblokir skrip XSS tak sah adalah",
            "options": [
              "vercel link",
              "Scope Development / Preview / Production",
              "maxDuration",
              "Strict CSP Nonce"
            ],
            "a": 3,
            "explain": "Strict CSP Nonce digunakan untuk menghasilkan nonce kriptografis per request di Middleware untuk memblokir skrip XSS tak sah."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Keamanan Supply Chain & Compliance), perintah atau konsep yang berfungsi untuk memperbarui API key berkala dan memicu redeploy aman tanpa downtime adalah",
            "options": [
              "Secret Rotation Workflow",
              "Fluid Compute",
              "NextResponse.rewrite()",
              "Incremental Static Regeneration (ISR)"
            ],
            "a": 0,
            "explain": "Secret Rotation Workflow digunakan untuk memperbarui API key berkala dan memicu redeploy aman tanpa downtime."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `RBAC Tim & Audit Logs` pada topik Keamanan Supply Chain & Compliance di Vercel?",
            "options": [
              "mencatat setiap perubahan ENV, domain, dan deployment oleh anggota tim demi kepatuhan audit",
              "membagikan hasil cache build antar developer dan CI sehingga paket yang tak berubah dibuild dalam milidetik",
              "memeriksa riwayat kode status dan durasi eksekusi setiap jadwal cron di dashboard",
              "mengukur Real User Monitoring (LCP, INP, CLS, TTFB) dari perangkat pengunjung sesungguhnya"
            ],
            "a": 0,
            "explain": "RBAC Tim & Audit Logs berperan untuk mencatat setiap perubahan ENV, domain, dan deployment oleh anggota tim demi kepatuhan audit."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Secure Compute (VPC Peering)` pada topik Keamanan Supply Chain & Compliance di Vercel?",
            "options": [
              "membaca IP asli klien secara aman dari header x-forwarded-for yang disetel edge Vercel",
              "menghubungkan Vercel Functions ke database privat di AWS/GCP dengan alamat IP keluar statis",
              "menguji nyala/mati fitur langsung dari Vercel Toolbar tanpa mengubah kode atau database",
              "menjaga koneksi streaming respons AI tetap aktif tanpa terputus batas timeout pendek"
            ],
            "a": 1,
            "explain": "Secure Compute (VPC Peering) berperan untuk menghubungkan Vercel Functions ke database privat di AWS/GCP dengan alamat IP keluar statis."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `OIDC Federation` pada topik Keamanan Supply Chain & Compliance di Vercel?",
            "options": [
              "meminta model AI menghasilkan objek JSON tervalidasi skema Zod atau memanggil fungsi",
              "mengunggah peta sumber saat build agar stack trace error produksi terbaca jelas",
              "mengautentikasi Vercel Functions ke AWS/GCP tanpa menyimpan kredensial kunci panjang permanen",
              "mengutamakan halaman statis & ISR untuk mengurangi jumlah pemanggilan Serverless Function"
            ],
            "a": 2,
            "explain": "OIDC Federation berperan untuk mengautentikasi Vercel Functions ke AWS/GCP tanpa menyimpan kredensial kunci panjang permanen."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Strict CSP Nonce` pada topik Keamanan Supply Chain & Compliance di Vercel?",
            "options": [
              "menempatkan wilayah eksekusi fungsi sedekat mungkin dengan lokasi database utama",
              "melakukan revalidasi cache hanya untuk satu tenant pelanggan tanpa menghapus cache pelanggan lain",
              "memigrasikan situs legacy halaman demi halaman ke frontend modern menggunakan fallback rewrite",
              "menghasilkan nonce kriptografis per request di Middleware untuk memblokir skrip XSS tak sah"
            ],
            "a": 3,
            "explain": "Strict CSP Nonce berperan untuk menghasilkan nonce kriptografis per request di Middleware untuk memblokir skrip XSS tak sah."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Secret Rotation Workflow` pada topik Keamanan Supply Chain & Compliance di Vercel?",
            "options": [
              "memperbarui API key berkala dan memicu redeploy aman tanpa downtime",
              "membagikan sesi login lintas zona menggunakan cookie pada domain induk yang sama",
              "mengevaluasi feature flag di edge lalu menuliskan varian ke URL rewrite agar halaman tetap bisa di-cache",
              "mengautentikasi Vercel Functions ke AWS/GCP tanpa menyimpan kredensial kunci panjang permanen"
            ],
            "a": 0,
            "explain": "Secret Rotation Workflow berperan untuk memperbarui API key berkala dan memicu redeploy aman tanpa downtime."
          }
        ]
      },
      {
        "id": "vercel-26",
        "level": "Advance",
        "title": "Background Jobs & Workflow Queues",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Vercel (Background Jobs & Workflow Queues), perintah atau konsep yang berfungsi untuk menjalankan tugas latar belakang tahan gagal dengan retry, delay, dan fan-out di arsitektur serverless adalah",
            "options": [
              "Git-Driven Deployment",
              "vercel --prod",
              "crons",
              "QStash / Inngest Integration"
            ],
            "a": 3,
            "explain": "QStash / Inngest Integration digunakan untuk menjalankan tugas latar belakang tahan gagal dengan retry, delay, dan fan-out di arsitektur serverless."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Background Jobs & Workflow Queues), perintah atau konsep yang berfungsi untuk memvalidasi tanda tangan kriptografis agar endpoint job hanya mengeksekusi permintaan sah adalah",
            "options": [
              "Webhook Signature Verification",
              "cleanUrls: true",
              "Direktori /api",
              "Geolocation Headers (x-vercel-ip-country)"
            ],
            "a": 0,
            "explain": "Webhook Signature Verification digunakan untuk memvalidasi tanda tangan kriptografis agar endpoint job hanya mengeksekusi permintaan sah."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Background Jobs & Workflow Queues), perintah atau konsep yang berfungsi untuk memecah pemrosesan ribuan item menjadi banyak pemanggilan fungsi paralel berukuran kecil adalah",
            "options": [
              "matcher config",
              "Fan-Out Processing",
              "Wildcard Domain (*.app.com)",
              "Instant Rollback"
            ],
            "a": 1,
            "explain": "Fan-Out Processing digunakan untuk memecah pemrosesan ribuan item menjadi banyak pemanggilan fungsi paralel berukuran kecil."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Background Jobs & Workflow Queues), perintah atau konsep yang berfungsi untuk mengirim notifikasi ke tim ketika pekerjaan latar belakang gagal melampaui batas retry adalah",
            "options": [
              "Data Cache",
              "remotePatterns",
              "Dead-Letter Alerting",
              "Client Upload Blob"
            ],
            "a": 2,
            "explain": "Dead-Letter Alerting digunakan untuk mengirim notifikasi ke tim ketika pekerjaan latar belakang gagal melampaui batas retry."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Background Jobs & Workflow Queues), perintah atau konsep yang berfungsi untuk mengembalikan jobId segera ke klien lalu memberi tahu setelah berkas laporan selesai di-generate adalah",
            "options": [
              "Marketplace Integrations (Neon/Upstash)",
              "Shared UI Package",
              "Attack Challenge Mode",
              "Async Export Pattern"
            ],
            "a": 3,
            "explain": "Async Export Pattern digunakan untuk mengembalikan jobId segera ke klien lalu memberi tahu setelah berkas laporan selesai di-generate."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `QStash / Inngest Integration` pada topik Background Jobs & Workflow Queues di Vercel?",
            "options": [
              "mengirim jejak Distributed Tracing OpenTelemetry dari Next.js/Functions ke platform APM",
              "spesifikasi folder standar agar framework apa pun dapat memanfaatkan fitur Edge, ISR, dan Functions Vercel",
              "menambahkan dan memverifikasi domain kustom milik pelanggan secara otomatis lewat kode backend",
              "menjalankan tugas latar belakang tahan gagal dengan retry, delay, dan fan-out di arsitektur serverless"
            ],
            "a": 3,
            "explain": "QStash / Inngest Integration berperan untuk menjalankan tugas latar belakang tahan gagal dengan retry, delay, dan fan-out di arsitektur serverless."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Webhook Signature Verification` pada topik Background Jobs & Workflow Queues di Vercel?",
            "options": [
              "memvalidasi tanda tangan kriptografis agar endpoint job hanya mengeksekusi permintaan sah",
              "memetakan setiap subdomain atau domain kustom pelanggan ke rute /_sites/[domain] secara dinamis",
              "menghindari bentrok jalur berkas /_next/static antar aplikasi berbeda dalam satu domain",
              "menghindari duplikasi panggilan fetch identik dalam satu siklus render server"
            ],
            "a": 0,
            "explain": "Webhook Signature Verification berperan untuk memvalidasi tanda tangan kriptografis agar endpoint job hanya mengeksekusi permintaan sah."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Fan-Out Processing` pada topik Background Jobs & Workflow Queues di Vercel?",
            "options": [
              "mengontrol caching granular pada level komponen atau fungsi data secara eksplisit",
              "memecah pemrosesan ribuan item menjadi banyak pemanggilan fungsi paralel berukuran kecil",
              "mencatat setiap perubahan ENV, domain, dan deployment oleh anggota tim demi kepatuhan audit",
              "menampilkan mata uang lokal memanfaatkan header geolocation edge"
            ],
            "a": 1,
            "explain": "Fan-Out Processing berperan untuk memecah pemrosesan ribuan item menjadi banyak pemanggilan fungsi paralel berukuran kecil."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Dead-Letter Alerting` pada topik Background Jobs & Workflow Queues di Vercel?",
            "options": [
              "memvalidasi tanda tangan kriptografis agar endpoint job hanya mengeksekusi permintaan sah",
              "memberi tahu mesin pencari relasi antar versi bahasa halaman yang sama",
              "mengirim notifikasi ke tim ketika pekerjaan latar belakang gagal melampaui batas retry",
              "menjalankan pengujian end-to-end otomatis pada URL pratinjau unik setiap pull request"
            ],
            "a": 2,
            "explain": "Dead-Letter Alerting berperan untuk mengirim notifikasi ke tim ketika pekerjaan latar belakang gagal melampaui batas retry."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Async Export Pattern` pada topik Background Jobs & Workflow Queues di Vercel?",
            "options": [
              "menyelaraskan timeout panggilan fetch backend agar lebih pendek dari maxDuration fungsi",
              "menyimpan setiap rilis terdahulu secara utuh sehingga rollback selalu instan dan pasti",
              "melindungi pengguna dari error rilis baru dan ketidakcocokan versi aset",
              "mengembalikan jobId segera ke klien lalu memberi tahu setelah berkas laporan selesai di-generate"
            ],
            "a": 3,
            "explain": "Async Export Pattern berperan untuk mengembalikan jobId segera ke klien lalu memberi tahu setelah berkas laporan selesai di-generate."
          }
        ]
      },
      {
        "id": "vercel-27",
        "level": "Advance",
        "title": "Internasionalisasi (i18n) di Edge",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Vercel (Internasionalisasi (i18n) di Edge), perintah atau konsep yang berfungsi untuk mendeteksi bahasa preferensi browser di Edge Middleware untuk mengarahkan ke /id atau /en adalah",
            "options": [
              "Apex A Record (76.76.21.21)",
              "s-maxage & stale-while-revalidate",
              "Accept-Language Detection",
              "Vercel Image Optimization"
            ],
            "a": 2,
            "explain": "Accept-Language Detection digunakan untuk mendeteksi bahasa preferensi browser di Edge Middleware untuk mengarahkan ke /id atau /en."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Internasionalisasi (i18n) di Edge), perintah atau konsep yang berfungsi untuk menghormati pilihan bahasa manual pengguna di atas deteksi otomatis geografis adalah",
            "options": [
              "Ignored Build Step",
              "Edge Config",
              "Affected Build Filtering",
              "Locale Cookie Override"
            ],
            "a": 3,
            "explain": "Locale Cookie Override digunakan untuk menghormati pilihan bahasa manual pengguna di atas deteksi otomatis geografis."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Internasionalisasi (i18n) di Edge), perintah atau konsep yang berfungsi untuk menghasilkan halaman statis terpisah per bahasa agar SEO tiap wilayah optimal adalah",
            "options": [
              "Localized Static Paths",
              "turbo.json pipeline",
              "Offload Tugas Panjang",
              "Vercel Web Analytics"
            ],
            "a": 0,
            "explain": "Localized Static Paths digunakan untuk menghasilkan halaman statis terpisah per bahasa agar SEO tiap wilayah optimal."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Internasionalisasi (i18n) di Edge), perintah atau konsep yang berfungsi untuk memberi tahu mesin pencari relasi antar versi bahasa halaman yang sama adalah",
            "options": [
              "Speed Insights",
              "hreflang Metadata",
              "Layout Shift Inspector",
              "AI Rate Limiting (Upstash)"
            ],
            "a": 1,
            "explain": "hreflang Metadata digunakan untuk memberi tahu mesin pencari relasi antar versi bahasa halaman yang sama."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Internasionalisasi (i18n) di Edge), perintah atau konsep yang berfungsi untuk menampilkan mata uang lokal memanfaatkan header geolocation edge adalah",
            "options": [
              "Edge/Fluid Streaming",
              "vercel pull + vercel build",
              "Currency & Region Personalization",
              "Spend Management Alerts"
            ],
            "a": 2,
            "explain": "Currency & Region Personalization digunakan untuk menampilkan mata uang lokal memanfaatkan header geolocation edge."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Accept-Language Detection` pada topik Internasionalisasi (i18n) di Edge di Vercel?",
            "options": [
              "membuka fitur baru ke 5% lalu 25% pengguna berdasarkan hash deterministik ID pengguna",
              "menjalankan tugas latar belakang tahan gagal dengan retry, delay, dan fan-out di arsitektur serverless",
              "mendeteksi bahasa preferensi browser di Edge Middleware untuk mengarahkan ke /id atau /en",
              "menghasilkan halaman statis terpisah per bahasa agar SEO tiap wilayah optimal"
            ],
            "a": 2,
            "explain": "Accept-Language Detection berperan untuk mendeteksi bahasa preferensi browser di Edge Middleware untuk mengarahkan ke /id atau /en."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Locale Cookie Override` pada topik Internasionalisasi (i18n) di Edge di Vercel?",
            "options": [
              "menyajikan data cache terakhir jika API backend eksternal sedang mengalami gangguan",
              "mengalihkan eksekusi fungsi otomatis ke wilayah terdekat jika satu region cloud terganggu",
              "menangani autentikasi, lokalisasi, dan feature flag dalam milidetik sebelum render",
              "menghormati pilihan bahasa manual pengguna di atas deteksi otomatis geografis"
            ],
            "a": 3,
            "explain": "Locale Cookie Override berperan untuk menghormati pilihan bahasa manual pengguna di atas deteksi otomatis geografis."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Localized Static Paths` pada topik Internasionalisasi (i18n) di Edge di Vercel?",
            "options": [
              "menghasilkan halaman statis terpisah per bahasa agar SEO tiap wilayah optimal",
              "memverifikasi endpoint /health dan alur kritis segera setelah produksi diperbarui",
              "menggabungkan kecepatan CDN statis dengan kesegaran data dinamis secara efisien",
              "jaringan CDN global yang menyimpan aset statis dan menjalankan komputasi dekat pengguna"
            ],
            "a": 0,
            "explain": "Localized Static Paths berperan untuk menghasilkan halaman statis terpisah per bahasa agar SEO tiap wilayah optimal."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `hreflang Metadata` pada topik Internasionalisasi (i18n) di Edge di Vercel?",
            "options": [
              "rilis resmi yang otomatis dipetakan ke domain utama saat branch main diperbarui",
              "memberi tahu mesin pencari relasi antar versi bahasa halaman yang sama",
              "melihat log runtime fungsi produksi atau preview langsung dari terminal",
              "awalan khusus variabel yang sengaja diekspos ke bundle JavaScript sisi browser"
            ],
            "a": 1,
            "explain": "hreflang Metadata berperan untuk memberi tahu mesin pencari relasi antar versi bahasa halaman yang sama."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Currency & Region Personalization` pada topik Internasionalisasi (i18n) di Edge di Vercel?",
            "options": [
              "memisahkan nilai variabel lingkungan (seperti DB URL) secara independen per tahap rilis",
              "mengatur batas waktu maksimum eksekusi fungsi agar proses AI atau report tidak timeout",
              "menampilkan mata uang lokal memanfaatkan header geolocation edge",
              "keterbatasan Web Standard API tanpa akses sistem berkas lokal atau binary native Node.js"
            ],
            "a": 2,
            "explain": "Currency & Region Personalization berperan untuk menampilkan mata uang lokal memanfaatkan header geolocation edge."
          }
        ]
      },
      {
        "id": "vercel-28",
        "level": "Advance",
        "title": "Migrasi & Integrasi Backend Eksternal",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Vercel (Migrasi & Integrasi Backend Eksternal), perintah atau konsep yang berfungsi untuk memakai Vercel Functions sebagai lapisan agregasi aman di depan microservice internal adalah",
            "options": [
              "Idempotensi Cron",
              "BFF (Backend for Frontend)",
              "Trusted Proxy Headers",
              "Feature Flags Override"
            ],
            "a": 1,
            "explain": "BFF (Backend for Frontend) digunakan untuk memakai Vercel Functions sebagai lapisan agregasi aman di depan microservice internal."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Migrasi & Integrasi Backend Eksternal), perintah atau konsep yang berfungsi untuk meneruskan rute /api/v1/* ke server backend lama agar terhindar dari masalah CORS browser adalah",
            "options": [
              "Preview Comments",
              "Tool Calling / Structured Output",
              "API Proxy Rewrite",
              "Source Maps Sentry"
            ],
            "a": 2,
            "explain": "API Proxy Rewrite digunakan untuk meneruskan rute /api/v1/* ke server backend lama agar terhindar dari masalah CORS browser."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Migrasi & Integrasi Backend Eksternal), perintah atau konsep yang berfungsi untuk menjaga token autentikasi aman di cookie server-side saat berkomunikasi lewat BFF adalah",
            "options": [
              "Function Invocation Metrics",
              "Function Region Placement",
              "Tenant-Scoped Cache Tags",
              "Cookie HttpOnly Forwarding"
            ],
            "a": 3,
            "explain": "Cookie HttpOnly Forwarding digunakan untuk menjaga token autentikasi aman di cookie server-side saat berkomunikasi lewat BFF."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Migrasi & Integrasi Backend Eksternal), perintah atau konsep yang berfungsi untuk menyajikan data cache terakhir jika API backend eksternal sedang mengalami gangguan adalah",
            "options": [
              "Circuit Breaker Fallback",
              "Vercel Domains API",
              "Shared Auth Cookie",
              "Precomputed Flags di Middleware"
            ],
            "a": 0,
            "explain": "Circuit Breaker Fallback digunakan untuk menyajikan data cache terakhir jika API backend eksternal sedang mengalami gangguan."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Migrasi & Integrasi Backend Eksternal), perintah atau konsep yang berfungsi untuk menyelaraskan timeout panggilan fetch backend agar lebih pendek dari maxDuration fungsi adalah",
            "options": [
              "Request Memoization",
              "Timeout Alignment",
              "Secure Compute (VPC Peering)",
              "Dead-Letter Alerting"
            ],
            "a": 1,
            "explain": "Timeout Alignment digunakan untuk menyelaraskan timeout panggilan fetch backend agar lebih pendek dari maxDuration fungsi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `BFF (Backend for Frontend)` pada topik Migrasi & Integrasi Backend Eksternal di Vercel?",
            "options": [
              "memantau ambang batas galat 5xx sebagai acuan apakah rilis fitur baru boleh dilanjutkan",
              "memakai Vercel Functions sebagai lapisan agregasi aman di depan microservice internal",
              "tautan pratinjau HTTPS terisolasi yang dibuat otomatis untuk setiap pull request",
              "menautkan direktori proyek lokal dengan proyek dan tim tertentu di dashboard Vercel"
            ],
            "a": 1,
            "explain": "BFF (Backend for Frontend) berperan untuk memakai Vercel Functions sebagai lapisan agregasi aman di depan microservice internal."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `API Proxy Rewrite` pada topik Migrasi & Integrasi Backend Eksternal di Vercel?",
            "options": [
              "memicu deployment langsung ke domain produksi dari terminal lokal",
              "mendaftarkan jadwal eksekusi otomatis endpoint API Serverless melalui vercel.json",
              "meneruskan rute /api/v1/* ke server backend lama agar terhindar dari masalah CORS browser",
              "model eksekusi modern Vercel yang berbagi satu instance fungsi untuk banyak request konkuren agar hemat biaya"
            ],
            "a": 2,
            "explain": "API Proxy Rewrite berperan untuk meneruskan rute /api/v1/* ke server backend lama agar terhindar dari masalah CORS browser."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Cookie HttpOnly Forwarding` pada topik Migrasi & Integrasi Backend Eksternal di Vercel?",
            "options": [
              "konvensi penempatan berkas fungsi serverless API tanpa perlu framework berat",
              "membaca negara atau kota pengunjung langsung dari header edge tanpa panggilan API luar",
              "menyatukan domain kanonik agar tidak terjadi duplikasi indeks SEO",
              "menjaga token autentikasi aman di cookie server-side saat berkomunikasi lewat BFF"
            ],
            "a": 3,
            "explain": "Cookie HttpOnly Forwarding berperan untuk menjaga token autentikasi aman di cookie server-side saat berkomunikasi lewat BFF."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Circuit Breaker Fallback` pada topik Migrasi & Integrasi Backend Eksternal di Vercel?",
            "options": [
              "menyajikan data cache terakhir jika API backend eksternal sedang mengalami gangguan",
              "mendukung banyak subdomain dinamis sekaligus untuk arsitektur SaaS multi-tenant",
              "mengembalikan domain produksi ke deployment sehat sebelumnya dalam hitungan detik tanpa rebuild",
              "mengunduh Google Fonts saat build agar nol layout shift (CLS) dan nol request ke server luar"
            ],
            "a": 0,
            "explain": "Circuit Breaker Fallback berperan untuk menyajikan data cache terakhir jika API backend eksternal sedang mengalami gangguan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Timeout Alignment` pada topik Migrasi & Integrasi Backend Eksternal di Vercel?",
            "options": [
              "daftar domain eksternal yang diizinkan dioptimalkan agar endpoint gambar tidak disalahgunakan",
              "menyelaraskan timeout panggilan fetch backend agar lebih pendek dari maxDuration fungsi",
              "mengunggah berkas besar langsung dari browser ke Blob memakai token sementara agar tidak melewati batas body fungsi",
              "memicu permintaan GET berkala ke rute API internal sesuai ekspresi cron UTC"
            ],
            "a": 1,
            "explain": "Timeout Alignment berperan untuk menyelaraskan timeout panggilan fetch backend agar lebih pendek dari maxDuration fungsi."
          }
        ]
      },
      {
        "id": "vercel-29",
        "level": "Advance",
        "title": "Testing E2E & Preview Automation",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Vercel (Testing E2E & Preview Automation), perintah atau konsep yang berfungsi untuk menjalankan pengujian end-to-end otomatis pada URL pratinjau unik setiap pull request adalah",
            "options": [
              "Playwright on Preview URL",
              "REST API Deployments",
              "Middleware Hostname Rewrite",
              "Cross-Zone Asset Prefix"
            ],
            "a": 0,
            "explain": "Playwright on Preview URL digunakan untuk menjalankan pengujian end-to-end otomatis pada URL pratinjau unik setiap pull request."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Testing E2E & Preview Automation), perintah atau konsep yang berfungsi untuk membandingkan tangkapan layar UI antar commit sebelum merge ke produksi adalah",
            "options": [
              "Independent Deployments",
              "Visual Regression Testing",
              "Dynamic IO & use cache",
              "RBAC Tim & Audit Logs"
            ],
            "a": 1,
            "explain": "Visual Regression Testing digunakan untuk membandingkan tangkapan layar UI antar commit sebelum merge ke produksi."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Testing E2E & Preview Automation), perintah atau konsep yang berfungsi untuk menjaga skor performa, aksesibilitas, dan SEO tidak turun pada setiap rilis adalah",
            "options": [
              "Kill Switch Instan",
              "Webhook Signature Verification",
              "Lighthouse CI Gate",
              "hreflang Metadata"
            ],
            "a": 2,
            "explain": "Lighthouse CI Gate digunakan untuk menjaga skor performa, aksesibilitas, dan SEO tidak turun pada setiap rilis."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Testing E2E & Preview Automation), perintah atau konsep yang berfungsi untuk membuat cabang database sementara (mis. Neon branching) untuk tiap Preview Deployment adalah",
            "options": [
              "Localized Static Paths",
              "Timeout Alignment",
              "Immutable Deployment History",
              "Isolated Preview Database Branch"
            ],
            "a": 3,
            "explain": "Isolated Preview Database Branch digunakan untuk membuat cabang database sementara (mis. Neon branching) untuk tiap Preview Deployment."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Testing E2E & Preview Automation), perintah atau konsep yang berfungsi untuk memverifikasi endpoint /health dan alur kritis segera setelah produksi diperbarui adalah",
            "options": [
              "Smoke Test Post-Deploy",
              "Multi-Region Function Failover",
              "Edge Middleware + Edge Config",
              "Zero-Config Framework Detection"
            ],
            "a": 0,
            "explain": "Smoke Test Post-Deploy digunakan untuk memverifikasi endpoint /health dan alur kritis segera setelah produksi diperbarui."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Playwright on Preview URL` pada topik Testing E2E & Preview Automation di Vercel?",
            "options": [
              "menjalankan pengujian end-to-end otomatis pada URL pratinjau unik setiap pull request",
              "menjalankan logika autentikasi, lokalisasi, atau rewrite cepat sebelum rute halaman diproses",
              "target CNAME standar untuk menghubungkan subdomain seperti www atau app ke Vercel",
              "menyimpan hasil fetch sisi server lintas permintaan dan deployment di infrastruktur Vercel"
            ],
            "a": 0,
            "explain": "Playwright on Preview URL berperan untuk menjalankan pengujian end-to-end otomatis pada URL pratinjau unik setiap pull request."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Visual Regression Testing` pada topik Testing E2E & Preview Automation di Vercel?",
            "options": [
              "menyajikan respons cepat dari cache edge sembari menyegarkan data baru secara asinkron",
              "membandingkan tangkapan layar UI antar commit sebelum merge ke produksi",
              "mengubah ukuran dan format gambar (AVIF/WebP) sesuai lebar layar perangkat secara on-demand",
              "menghubungkan PostgreSQL serverless dan Redis langsung dengan sinkronisasi ENV otomatis"
            ],
            "a": 1,
            "explain": "Visual Regression Testing berperan untuk membandingkan tangkapan layar UI antar commit sebelum merge ke produksi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Lighthouse CI Gate` pada topik Testing E2E & Preview Automation di Vercel?",
            "options": [
              "penyimpanan JSON ultra-cepat (<1ms baca) untuk feature flag, mode maintenance, dan daftar blokir",
              "hanya men-deploy aplikasi monorepo yang kodenya benar-benar terdampak oleh perubahan commit",
              "menjaga skor performa, aksesibilitas, dan SEO tidak turun pada setiap rilis",
              "memblokir, menantang, atau membatasi laju trafik berdasarkan IP, negara, atau pola path"
            ],
            "a": 2,
            "explain": "Lighthouse CI Gate berperan untuk menjaga skor performa, aksesibilitas, dan SEO tidak turun pada setiap rilis."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Isolated Preview Database Branch` pada topik Testing E2E & Preview Automation di Vercel?",
            "options": [
              "memecah pekerjaan berat dari cron ke antrean latar belakang agar tidak menyentuh batas timeout",
              "pelacakan kunjungan halaman ramah privasi tanpa cookie pelacak yang mengganggu pengguna",
              "memeriksa responsivitas klik tombol untuk mengoptimalkan metrik INP",
              "membuat cabang database sementara (mis. Neon branching) untuk tiap Preview Deployment"
            ],
            "a": 3,
            "explain": "Isolated Preview Database Branch berperan untuk membuat cabang database sementara (mis. Neon branching) untuk tiap Preview Deployment."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Smoke Test Post-Deploy` pada topik Testing E2E & Preview Automation di Vercel?",
            "options": [
              "memverifikasi endpoint /health dan alur kritis segera setelah produksi diperbarui",
              "menyoroti elemen halaman yang bergeser saat loading guna memperbaiki skor CLS",
              "membatasi jumlah prompt per pengguna agar biaya token API tetap terkendali",
              "menahan promosi domain produksi hingga pengujian E2E Playwright pada Preview URL lulus"
            ],
            "a": 0,
            "explain": "Smoke Test Post-Deploy berperan untuk memverifikasi endpoint /health dan alur kritis segera setelah produksi diperbarui."
          }
        ]
      },
      {
        "id": "vercel-30",
        "level": "Advance",
        "title": "High-Availability & Disaster Strategy",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Vercel (High-Availability & Disaster Strategy), perintah atau konsep yang berfungsi untuk mengalihkan eksekusi fungsi otomatis ke wilayah terdekat jika satu region cloud terganggu adalah",
            "options": [
              "Secret Rotation Workflow",
              "Locale Cookie Override",
              "Circuit Breaker Fallback",
              "Multi-Region Function Failover"
            ],
            "a": 3,
            "explain": "Multi-Region Function Failover digunakan untuk mengalihkan eksekusi fungsi otomatis ke wilayah terdekat jika satu region cloud terganggu."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (High-Availability & Disaster Strategy), perintah atau konsep yang berfungsi untuk menyimpan setiap rilis terdahulu secara utuh sehingga rollback selalu instan dan pasti adalah",
            "options": [
              "Immutable Deployment History",
              "Cookie HttpOnly Forwarding",
              "Smoke Test Post-Deploy",
              "ISR + On-Demand Revalidation"
            ],
            "a": 0,
            "explain": "Immutable Deployment History digunakan untuk menyimpan setiap rilis terdahulu secara utuh sehingga rollback selalu instan dan pasti."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (High-Availability & Disaster Strategy), perintah atau konsep yang berfungsi untuk menampilkan halaman pemeliharaan langsung dari Edge Config saat database sedang migrasi besar adalah",
            "options": [
              "Preview URL + Deployment Checks",
              "Static Maintenance Page",
              "Production Deployment",
              "vercel logs"
            ],
            "a": 1,
            "explain": "Static Maintenance Page digunakan untuk menampilkan halaman pemeliharaan langsung dari Edge Config saat database sedang migrasi besar."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (High-Availability & Disaster Strategy), perintah atau konsep yang berfungsi untuk menahan lonjakan trafik (cache stampede) agar tidak menghantam database utama secara bersamaan adalah",
            "options": [
              "vercel link",
              "Scope Development / Preview / Production",
              "Origin Shielding",
              "maxDuration"
            ],
            "a": 2,
            "explain": "Origin Shielding digunakan untuk menahan lonjakan trafik (cache stampede) agar tidak menghantam database utama secara bersamaan."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (High-Availability & Disaster Strategy), perintah atau konsep yang berfungsi untuk memantau ambang batas galat 5xx sebagai acuan apakah rilis fitur baru boleh dilanjutkan adalah",
            "options": [
              "Fluid Compute",
              "NextResponse.rewrite()",
              "Incremental Static Regeneration (ISR)",
              "SLO Error Budget"
            ],
            "a": 3,
            "explain": "SLO Error Budget digunakan untuk memantau ambang batas galat 5xx sebagai acuan apakah rilis fitur baru boleh dilanjutkan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Multi-Region Function Failover` pada topik High-Availability & Disaster Strategy di Vercel?",
            "options": [
              "membagikan hasil cache build antar developer dan CI sehingga paket yang tak berubah dibuild dalam milidetik",
              "memeriksa riwayat kode status dan durasi eksekusi setiap jadwal cron di dashboard",
              "mengukur Real User Monitoring (LCP, INP, CLS, TTFB) dari perangkat pengunjung sesungguhnya",
              "mengalihkan eksekusi fungsi otomatis ke wilayah terdekat jika satu region cloud terganggu"
            ],
            "a": 3,
            "explain": "Multi-Region Function Failover berperan untuk mengalihkan eksekusi fungsi otomatis ke wilayah terdekat jika satu region cloud terganggu."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Immutable Deployment History` pada topik High-Availability & Disaster Strategy di Vercel?",
            "options": [
              "menyimpan setiap rilis terdahulu secara utuh sehingga rollback selalu instan dan pasti",
              "membaca IP asli klien secara aman dari header x-forwarded-for yang disetel edge Vercel",
              "menguji nyala/mati fitur langsung dari Vercel Toolbar tanpa mengubah kode atau database",
              "menjaga koneksi streaming respons AI tetap aktif tanpa terputus batas timeout pendek"
            ],
            "a": 0,
            "explain": "Immutable Deployment History berperan untuk menyimpan setiap rilis terdahulu secara utuh sehingga rollback selalu instan dan pasti."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Static Maintenance Page` pada topik High-Availability & Disaster Strategy di Vercel?",
            "options": [
              "meminta model AI menghasilkan objek JSON tervalidasi skema Zod atau memanggil fungsi",
              "menampilkan halaman pemeliharaan langsung dari Edge Config saat database sedang migrasi besar",
              "mengunggah peta sumber saat build agar stack trace error produksi terbaca jelas",
              "mengutamakan halaman statis & ISR untuk mengurangi jumlah pemanggilan Serverless Function"
            ],
            "a": 1,
            "explain": "Static Maintenance Page berperan untuk menampilkan halaman pemeliharaan langsung dari Edge Config saat database sedang migrasi besar."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Origin Shielding` pada topik High-Availability & Disaster Strategy di Vercel?",
            "options": [
              "menempatkan wilayah eksekusi fungsi sedekat mungkin dengan lokasi database utama",
              "melakukan revalidasi cache hanya untuk satu tenant pelanggan tanpa menghapus cache pelanggan lain",
              "menahan lonjakan trafik (cache stampede) agar tidak menghantam database utama secara bersamaan",
              "memigrasikan situs legacy halaman demi halaman ke frontend modern menggunakan fallback rewrite"
            ],
            "a": 2,
            "explain": "Origin Shielding berperan untuk menahan lonjakan trafik (cache stampede) agar tidak menghantam database utama secara bersamaan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `SLO Error Budget` pada topik High-Availability & Disaster Strategy di Vercel?",
            "options": [
              "membagikan sesi login lintas zona menggunakan cookie pada domain induk yang sama",
              "mengevaluasi feature flag di edge lalu menuliskan varian ke URL rewrite agar halaman tetap bisa di-cache",
              "mengautentikasi Vercel Functions ke AWS/GCP tanpa menyimpan kredensial kunci panjang permanen",
              "memantau ambang batas galat 5xx sebagai acuan apakah rilis fitur baru boleh dilanjutkan"
            ],
            "a": 3,
            "explain": "SLO Error Budget berperan untuk memantau ambang batas galat 5xx sebagai acuan apakah rilis fitur baru boleh dilanjutkan."
          }
        ]
      },
      {
        "id": "vercel-31",
        "level": "Advance",
        "title": "Master Review Vercel",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Vercel (Master Review Vercel), perintah atau konsep yang berfungsi untuk menjamin setiap fitur diuji menyeluruh di lingkungan mirip produksi sebelum merge adalah",
            "options": [
              "Git-Driven Deployment",
              "vercel --prod",
              "Preview URL + Deployment Checks",
              "crons"
            ],
            "a": 2,
            "explain": "Preview URL + Deployment Checks digunakan untuk menjamin setiap fitur diuji menyeluruh di lingkungan mirip produksi sebelum merge."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Master Review Vercel), perintah atau konsep yang berfungsi untuk menggabungkan kecepatan CDN statis dengan kesegaran data dinamis secara efisien adalah",
            "options": [
              "cleanUrls: true",
              "Direktori /api",
              "Geolocation Headers (x-vercel-ip-country)",
              "ISR + On-Demand Revalidation"
            ],
            "a": 3,
            "explain": "ISR + On-Demand Revalidation digunakan untuk menggabungkan kecepatan CDN statis dengan kesegaran data dinamis secara efisien."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Master Review Vercel), perintah atau konsep yang berfungsi untuk menangani autentikasi, lokalisasi, dan feature flag dalam milidetik sebelum render adalah",
            "options": [
              "Edge Middleware + Edge Config",
              "matcher config",
              "Wildcard Domain (*.app.com)",
              "Instant Rollback"
            ],
            "a": 0,
            "explain": "Edge Middleware + Edge Config digunakan untuk menangani autentikasi, lokalisasi, dan feature flag dalam milidetik sebelum render."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Master Review Vercel), perintah atau konsep yang berfungsi untuk melindungi pengguna dari error rilis baru dan ketidakcocokan versi aset adalah",
            "options": [
              "Data Cache",
              "Instant Rollback + Skew Protection",
              "remotePatterns",
              "Client Upload Blob"
            ],
            "a": 1,
            "explain": "Instant Rollback + Skew Protection digunakan untuk melindungi pengguna dari error rilis baru dan ketidakcocokan versi aset."
          },
          {
            "type": "mc",
            "q": "Pada Vercel (Master Review Vercel), perintah atau konsep yang berfungsi untuk mempercepat build monorepo skala besar dengan remote caching deterministik adalah",
            "options": [
              "Marketplace Integrations (Neon/Upstash)",
              "Shared UI Package",
              "Turborepo + --prebuilt CI",
              "Attack Challenge Mode"
            ],
            "a": 2,
            "explain": "Turborepo + --prebuilt CI digunakan untuk mempercepat build monorepo skala besar dengan remote caching deterministik."
          }
        ]
      }
    ]
  }
];

export { CONTENT_VERCEL };
