/* CodeDuo — blok konten: topik "Cloudflare".
 * 1 topik (cloudflare) × 31 pelajaran (10 Dasar, 10 Menengah, 11 Advance). Total 305 soal.
 * Engine di content.js (barrel) & app.js. Format tipe soal: mc | fill | arrange.
 * ESM murni: dipakai Vite (browser) & Node (test).
 */
'use strict';

const CONTENT_CLOUDFLARE = [
  {
    "id": "cloudflare",
    "name": "Cloudflare",
    "icon": "☁️",
    "color": "#f38020",
    "desc": "Edge CDN, DNS, Workers, D1, R2, Tunnel, dan keamanan WAF",
    "lessons": [
      {
        "id": "cloudflare-1",
        "level": "Dasar",
        "title": "Pengenalan Cloudflare & Edge Network",
        "exercises": [
          {
            "type": "arrange",
            "q": "Susun alur permintaan HTTP melalui Cloudflare proxy:",
            "blocks": [
              "Browser mengirim request ke DNS Cloudflare",
              "Anycast mengarahkan ke Edge PoP terdekat",
              "Edge memeriksa WAF & Cache",
              "Cache miss diteruskan ke Origin Server"
            ],
            "explain": "Permintaan masuk ke edge terdekat, disaring WAF/cache, baru ke origin bila perlu."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Pengenalan Cloudflare & Edge Network), perintah atau konsep yang berfungsi untuk mengarahkan permintaan pengguna otomatis ke pusat data edge Cloudflare terdekat secara geografis adalah",
            "options": [
              "Anycast Network",
              "MX & TXT Record",
              "HSTS Header",
              "Preview Deployments"
            ],
            "a": 0,
            "explain": "Anycast Network digunakan untuk mengarahkan permintaan pengguna otomatis ke pusat data edge Cloudflare terdekat secara geografis."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Pengenalan Cloudflare & Edge Network), perintah atau konsep yang berfungsi untuk melewatkan trafik domain melalui Cloudflare untuk caching, proteksi DDoS, dan TLS adalah",
            "options": [
              "Always Use HTTPS",
              "Reverse Proxy (Orange Cloud)",
              "Cloudflare Pages",
              "Wrangler CLI"
            ],
            "a": 1,
            "explain": "Reverse Proxy (Orange Cloud) digunakan untuk melewatkan trafik domain melalui Cloudflare untuk caching, proteksi DDoS, dan TLS."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Pengenalan Cloudflare & Edge Network), perintah atau konsep yang berfungsi untuk menggunakan Cloudflare murni sebagai resolver DNS cepat tanpa memproksi trafik HTTP adalah",
            "options": [
              "export default { fetch(req, env, ctx) }",
              "Eventually Consistent",
              "DNS Only (Grey Cloud)",
              "Cloudflare R2"
            ],
            "a": 2,
            "explain": "DNS Only (Grey Cloud) digunakan untuk menggunakan Cloudflare murni sebagai resolver DNS cepat tanpa memproksi trafik HTTP."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Pengenalan Cloudflare & Edge Network), perintah atau konsep yang berfungsi untuk lokasi server edge global yang melayani aset dekat dengan pengguna akhir adalah",
            "options": [
              "Time Travel D1",
              "Rate Limiting Rules",
              "Quick Tunnel (--url)",
              "PoP (Point of Presence)"
            ],
            "a": 3,
            "explain": "PoP (Point of Presence) digunakan untuk lokasi server edge global yang melayani aset dekat dengan pengguna akhir."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Pengenalan Cloudflare & Edge Network), perintah atau konsep yang berfungsi untuk server asal tempat aplikasi utama berjalan di belakang jaringan proxy Cloudflare adalah",
            "options": [
              "Origin Server",
              "Ingress Rules Tunnel",
              "Gateway DNS Filtering",
              "env.QUEUE.send()"
            ],
            "a": 0,
            "explain": "Origin Server digunakan untuk server asal tempat aplikasi utama berjalan di belakang jaringan proxy Cloudflare."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Anycast Network` pada topik Pengenalan Cloudflare & Edge Network di Cloudflare?",
            "options": [
              "mengarahkan permintaan pengguna otomatis ke pusat data edge Cloudflare terdekat secara geografis",
              "menangkap aliran log console.log dan exception dari Worker produksi untuk dikirim ke SIEM",
              "membatasi akses gambar privat hanya bagi pengguna yang memiliki tanda tangan valid",
              "meng-cache hasil query SELECT yang sering dibaca di dekat pengguna secara otomatis"
            ],
            "a": 0,
            "explain": "Anycast Network berperan untuk mengarahkan permintaan pengguna otomatis ke pusat data edge Cloudflare terdekat secara geografis."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Reverse Proxy (Orange Cloud)` pada topik Pengenalan Cloudflare & Edge Network di Cloudflare?",
            "options": [
              "mempercepat koneksi Workers ke database PostgreSQL/MySQL regional lewat global connection pooling",
              "melewatkan trafik domain melalui Cloudflare untuk caching, proteksi DDoS, dan TLS",
              "menjeda eksekusi workflow selama menit, jam, atau hari tanpa memakan biaya CPU aktif",
              "menyuntikkan Open Graph meta tag spesifik rute agar pratinjau tautan SPA terbaca crawler"
            ],
            "a": 1,
            "explain": "Reverse Proxy (Orange Cloud) berperan untuk melewatkan trafik domain melalui Cloudflare untuk caching, proteksi DDoS, dan TLS."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `DNS Only (Grey Cloud)` pada topik Pengenalan Cloudflare & Edge Network di Cloudflare?",
            "options": [
              "membagi varian antarmuka pengguna berdasarkan cookie langsung di edge tanpa flicker klien",
              "meneruskan email domain kustom ke kotak masuk pribadi secara gratis dengan proteksi SPF/DKIM",
              "menggunakan Cloudflare murni sebagai resolver DNS cepat tanpa memproksi trafik HTTP",
              "mengontrol halaman browser dari Worker memakai API otomatisasi yang sudah familier"
            ],
            "a": 2,
            "explain": "DNS Only (Grey Cloud) berperan untuk menggunakan Cloudflare murni sebagai resolver DNS cepat tanpa memproksi trafik HTTP."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `PoP (Point of Presence)` pada topik Pengenalan Cloudflare & Edge Network di Cloudflare?",
            "options": [
              "menggunakan ulang sesi browser terbuka antar request untuk menekan latensi peluncuran",
              "API kriptografi standar bawaan Workers (crypto.subtle) untuk signing JWT dan enkripsi AES",
              "mengelola catatan DNS, WAF, Workers, dan Zero Trust secara deklaratif dan tercatat di Git",
              "lokasi server edge global yang melayani aset dekat dengan pengguna akhir"
            ],
            "a": 3,
            "explain": "PoP (Point of Presence) berperan untuk lokasi server edge global yang melayani aset dekat dengan pengguna akhir."
          }
        ]
      },
      {
        "id": "cloudflare-2",
        "level": "Dasar",
        "title": "Manajemen DNS di Cloudflare",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Cloudflare (Manajemen DNS di Cloudflare), perintah atau konsep yang berfungsi untuk memetakan nama domain menuju alamat IPv4 atau IPv6 server origin adalah",
            "options": [
              "env.MY_KV.get()",
              "db.batch()",
              "Web Application Firewall (WAF)",
              "A / AAAA Record"
            ],
            "a": 3,
            "explain": "A / AAAA Record digunakan untuk memetakan nama domain menuju alamat IPv4 atau IPv6 server origin."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Manajemen DNS di Cloudflare), perintah atau konsep yang berfungsi untuk mengizinkan pemetaan CNAME pada root domain (apex) sambil tetap mematuhi standar DNS adalah",
            "options": [
              "CNAME Flattening",
              "Public Custom Domain R2",
              "Zero Public IP Exposure",
              "CF-Access-JWT-Assertion"
            ],
            "a": 0,
            "explain": "CNAME Flattening digunakan untuk mengizinkan pemetaan CNAME pada root domain (apex) sambil tetap mematuhi standar DNS."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Manajemen DNS di Cloudflare), perintah atau konsep yang berfungsi untuk mengatur server penerima email serta verifikasi keamanan SPF, DKIM, dan DMARC adalah",
            "options": [
              "Service Token",
              "MX & TXT Record",
              "Alarms API",
              "[triggers] crons"
            ],
            "a": 1,
            "explain": "MX & TXT Record digunakan untuk mengatur server penerima email serta verifikasi keamanan SPF, DKIM, dan DMARC."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Manajemen DNS di Cloudflare), perintah atau konsep yang berfungsi untuk menandatangani respons DNS secara kriptografis untuk mencegah DNS spoofing adalah",
            "options": [
              "scheduled(event, env, ctx)",
              "AI Gateway",
              "DNSSEC",
              "Snippets"
            ],
            "a": 2,
            "explain": "DNSSEC digunakan untuk menandatangani respons DNS secara kriptografis untuk mencegah DNS spoofing."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Manajemen DNS di Cloudflare), perintah atau konsep yang berfungsi untuk membiarkan Cloudflare mengatur masa hidup cache DNS secara optimal pada record terproksi adalah",
            "options": [
              "Origin Rules",
              "Image Transformations (/cdn-cgi/image)",
              "Analytics Engine",
              "TTL Auto"
            ],
            "a": 3,
            "explain": "TTL Auto digunakan untuk membiarkan Cloudflare mengatur masa hidup cache DNS secara optimal pada record terproksi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `A / AAAA Record` pada topik Manajemen DNS di Cloudflare di Cloudflare?",
            "options": [
              "menyisipkan ID tenant pelanggan langsung ke objek request.cf untuk routing multi-tenant cepat",
              "menjalankan Chromium headless di edge untuk screenshot, PDF, dan scraping terkelola",
              "mesin runtime Workers open-source berbasis V8 yang dioptimalkan untuk standar Web WinterCG",
              "memetakan nama domain menuju alamat IPv4 atau IPv6 server origin"
            ],
            "a": 3,
            "explain": "A / AAAA Record berperan untuk memetakan nama domain menuju alamat IPv4 atau IPv6 server origin."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `CNAME Flattening` pada topik Manajemen DNS di Cloudflare di Cloudflare?",
            "options": [
              "mengizinkan pemetaan CNAME pada root domain (apex) sambil tetap mematuhi standar DNS",
              "mengunci perilaku API runtime Workers pada tanggal rilis tertentu agar pembaruan tidak memecahkan kode lama",
              "memantau skrip pihak ketiga di browser pengguna untuk mendeteksi serangan supply-chain Magecart",
              "mengirim petunjuk preload CSS/font ke browser lebih awal sembari origin menyiapkan HTML"
            ],
            "a": 0,
            "explain": "CNAME Flattening berperan untuk mengizinkan pemetaan CNAME pada root domain (apex) sambil tetap mematuhi standar DNS."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `MX & TXT Record` pada topik Manajemen DNS di Cloudflare di Cloudflare?",
            "options": [
              "memisahkan binding KV/D1/R2 antara lingkungan staging dan produksi di satu wrangler.toml",
              "mengatur server penerima email serta verifikasi keamanan SPF, DKIM, dan DMARC",
              "tumpukan fullstack edge global berlatensi rendah tanpa biaya egress bandwidth",
              "lokasi server edge global yang melayani aset dekat dengan pengguna akhir"
            ],
            "a": 1,
            "explain": "MX & TXT Record berperan untuk mengatur server penerima email serta verifikasi keamanan SPF, DKIM, dan DMARC."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `DNSSEC` pada topik Manajemen DNS di Cloudflare di Cloudflare?",
            "options": [
              "menggunakan Cloudflare murni sebagai resolver DNS cepat tanpa memproksi trafik HTTP",
              "membiarkan Cloudflare mengatur masa hidup cache DNS secara optimal pada record terproksi",
              "menandatangani respons DNS secara kriptografis untuk mencegah DNS spoofing",
              "aturan fleksibel untuk menentukan rute mana yang di-cache, dilewati (bypass), atau diubah TTL-nya"
            ],
            "a": 2,
            "explain": "DNSSEC berperan untuk menandatangani respons DNS secara kriptografis untuk mencegah DNS spoofing."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `TTL Auto` pada topik Manajemen DNS di Cloudflare di Cloudflare?",
            "options": [
              "header respons yang menandakan aset berhasil dilayani langsung dari cache edge Cloudflare",
              "menjalankan kode serverless edge berbasis file-routing tepat di dalam proyek Pages",
              "menjalankan tugas latar belakang (seperti logging/analitik) setelah respons terkirim ke klien",
              "membiarkan Cloudflare mengatur masa hidup cache DNS secara optimal pada record terproksi"
            ],
            "a": 3,
            "explain": "TTL Auto berperan untuk membiarkan Cloudflare mengatur masa hidup cache DNS secara optimal pada record terproksi."
          }
        ]
      },
      {
        "id": "cloudflare-3",
        "level": "Dasar",
        "title": "SSL/TLS & Enkripsi Penuh",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Cloudflare (SSL/TLS & Enkripsi Penuh), perintah atau konsep yang berfungsi untuk mode enkripsi teraman yang memvalidasi sertifikat valid dari edge hingga server origin adalah",
            "options": [
              "WebSocket Hibernation API",
              "msg.ack() / msg.retry()",
              "Full (Strict) SSL",
              "Cloudflare Vectorize"
            ],
            "a": 2,
            "explain": "Full (Strict) SSL digunakan untuk mode enkripsi teraman yang memvalidasi sertifikat valid dari edge hingga server origin."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (SSL/TLS & Enkripsi Penuh), perintah atau konsep yang berfungsi untuk mode yang mengenkripsi browser-ke-edge tetapi membiarkan edge-ke-origin tetap HTTP polos adalah",
            "options": [
              "Workers AI (env.AI.run)",
              "URL Rewrite",
              ".dev.vars",
              "Flexible SSL (Hindari di Produksi)"
            ],
            "a": 3,
            "explain": "Flexible SSL (Hindari di Produksi) digunakan untuk mode yang mengenkripsi browser-ke-edge tetapi membiarkan edge-ke-origin tetap HTTP polos."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (SSL/TLS & Enkripsi Penuh), perintah atau konsep yang berfungsi untuk sertifikat TLS gratis berjangka panjang buatan Cloudflare khusus antara edge dan origin adalah",
            "options": [
              "Origin CA Certificate",
              "Wrangler Secrets",
              "wrangler tail",
              "Zero Handshake Penalty"
            ],
            "a": 0,
            "explain": "Origin CA Certificate digunakan untuk sertifikat TLS gratis berjangka panjang buatan Cloudflare khusus antara edge dan origin."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (SSL/TLS & Enkripsi Penuh), perintah atau konsep yang berfungsi untuk mengalihkan otomatis seluruh permintaan HTTP port 80 menuju HTTPS aman adalah",
            "options": [
              "Edge Query Caching",
              "Always Use HTTPS",
              "step.waitForEvent()",
              "Cloudflare for SaaS"
            ],
            "a": 1,
            "explain": "Always Use HTTPS digunakan untuk mengalihkan otomatis seluruh permintaan HTTP port 80 menuju HTTPS aman."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (SSL/TLS & Enkripsi Penuh), perintah atau konsep yang berfungsi untuk memerintahkan browser agar selalu mengakses domain hanya melalui koneksi HTTPS adalah",
            "options": [
              "Dynamic OG Tags",
              "Email Workers (email handler)",
              "HSTS Header",
              "Dynamic PDF Invoice"
            ],
            "a": 2,
            "explain": "HSTS Header digunakan untuk memerintahkan browser agar selalu mengakses domain hanya melalui koneksi HTTPS."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Full (Strict) SSL` pada topik SSL/TLS & Enkripsi Penuh di Cloudflare?",
            "options": [
              "memilih jalur jaringan internet paling lancar secara real-time menuju server origin",
              "melewatkan trafik domain melalui Cloudflare untuk caching, proteksi DDoS, dan TLS",
              "mode enkripsi teraman yang memvalidasi sertifikat valid dari edge hingga server origin",
              "menandatangani respons DNS secara kriptografis untuk mencegah DNS spoofing"
            ],
            "a": 2,
            "explain": "Full (Strict) SSL berperan untuk mode enkripsi teraman yang memvalidasi sertifikat valid dari edge hingga server origin."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Flexible SSL (Hindari di Produksi)` pada topik SSL/TLS & Enkripsi Penuh di Cloudflare?",
            "options": [
              "mengatur server penerima email serta verifikasi keamanan SPF, DKIM, dan DMARC",
              "memerintahkan browser agar selalu mengakses domain hanya melalui koneksi HTTPS",
              "membuat URL pratinjau unik otomatis untuk setiap branch dan pull request Git",
              "mode yang mengenkripsi browser-ke-edge tetapi membiarkan edge-ke-origin tetap HTTP polos"
            ],
            "a": 3,
            "explain": "Flexible SSL (Hindari di Produksi) berperan untuk mode yang mengenkripsi browser-ke-edge tetapi membiarkan edge-ke-origin tetap HTTP polos."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Origin CA Certificate` pada topik SSL/TLS & Enkripsi Penuh di Cloudflare?",
            "options": [
              "sertifikat TLS gratis berjangka panjang buatan Cloudflare khusus antara edge dan origin",
              "platform hosting JAMstack & fullstack terintegrasi Git dengan bandwidth tanpa batas",
              "alat resmi untuk pengembangan lokal, pengujian, dan deploy Workers & Pages",
              "menghubungkan ID namespace KV di wrangler.toml ke properti objek env di Worker"
            ],
            "a": 0,
            "explain": "Origin CA Certificate berperan untuk sertifikat TLS gratis berjangka panjang buatan Cloudflare khusus antara edge dan origin."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Always Use HTTPS` pada topik SSL/TLS & Enkripsi Penuh di Cloudflare?",
            "options": [
              "sifat replikasi KV di mana perubahan butuh beberapa detik menyebar merata ke semua edge",
              "mengalihkan otomatis seluruh permintaan HTTP port 80 menuju HTTPS aman",
              "penyimpanan objek kompatibel S3 tanpa biaya egress bandwidth keluar",
              "pengganti CAPTCHA ramah privasi untuk memverifikasi pengunjung manusia tanpa teka-teki rumit"
            ],
            "a": 1,
            "explain": "Always Use HTTPS berperan untuk mengalihkan otomatis seluruh permintaan HTTP port 80 menuju HTTPS aman."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `HSTS Header` pada topik SSL/TLS & Enkripsi Penuh di Cloudflare?",
            "options": [
              "membatasi lonjakan permintaan berulang pada endpoint sensitif seperti /login",
              "membuat URL HTTPS publik sementara untuk menguji server lokal localhost secara cepat",
              "memerintahkan browser agar selalu mengakses domain hanya melalui koneksi HTTPS",
              "objek stateful berlokasi tunggal dengan konsistensi kuat untuk chat room, kolaborasi, dan rate limiter presisi"
            ],
            "a": 2,
            "explain": "HSTS Header berperan untuk memerintahkan browser agar selalu mengakses domain hanya melalui koneksi HTTPS."
          }
        ]
      },
      {
        "id": "cloudflare-4",
        "level": "Dasar",
        "title": "Caching & CDN Optimization",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Cloudflare (Caching & CDN Optimization), perintah atau konsep yang berfungsi untuk header respons yang menandakan aset berhasil dilayani langsung dari cache edge Cloudflare adalah",
            "options": [
              "Polish & Mirage",
              "CF-Cache-Status: HIT",
              "Cloudflare Hyperdrive",
              "step.sleep()"
            ],
            "a": 1,
            "explain": "CF-Cache-Status: HIT digunakan untuk header respons yang menandakan aset berhasil dilayani langsung dari cache edge Cloudflare."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Caching & CDN Optimization), perintah atau konsep yang berfungsi untuk aturan fleksibel untuk menentukan rute mana yang di-cache, dilewati (bypass), atau diubah TTL-nya adalah",
            "options": [
              "step.do()",
              "A/B Testing di Edge",
              "Cache Rules",
              "Cloudflare Email Routing"
            ],
            "a": 2,
            "explain": "Cache Rules digunakan untuk aturan fleksibel untuk menentukan rute mana yang di-cache, dilewati (bypass), atau diubah TTL-nya."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Caching & CDN Optimization), perintah atau konsep yang berfungsi untuk menghapus salinan cache lama di seluruh edge global setelah pembaruan konten adalah",
            "options": [
              "Apex Proxying",
              "Session Reuse",
              "Web Crypto API",
              "Purge Cache"
            ],
            "a": 3,
            "explain": "Purge Cache digunakan untuk menghapus salinan cache lama di seluruh edge global setelah pembaruan konten."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Caching & CDN Optimization), perintah atau konsep yang berfungsi untuk mengelompokkan edge bawah mengambil dari edge atas guna menekan beban ke origin server adalah",
            "options": [
              "Tiered Cache",
              "workerd Runtime",
              "Leaked Credentials Check",
              "HTTP/3 (QUIC)"
            ],
            "a": 0,
            "explain": "Tiered Cache digunakan untuk mengelompokkan edge bawah mengambil dari edge atas guna menekan beban ke origin server."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Caching & CDN Optimization), perintah atau konsep yang berfungsi untuk menyajikan konten cache lama seketika sembari memperbarui salinan baru di latar belakang adalah",
            "options": [
              "Early Hints (103)",
              "Stale-While-Revalidate",
              "WAF + Turnstile + Rate Limit",
              "Origin Server"
            ],
            "a": 1,
            "explain": "Stale-While-Revalidate digunakan untuk menyajikan konten cache lama seketika sembari memperbarui salinan baru di latar belakang."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `CF-Cache-Status: HIT` pada topik Caching & CDN Optimization di Cloudflare?",
            "options": [
              "lingkungan eksekusi ringan di Workers dengan cold-start mendekati 0 ms tanpa container berat",
              "header respons yang menandakan aset berhasil dilayani langsung dari cache edge Cloudflare",
              "menyimpan pasangan kunci-nilai dengan masa kedaluwarsa otomatis dalam detik",
              "memulihkan kondisi database D1 ke titik waktu menit tertentu dalam 30 hari terakhir"
            ],
            "a": 1,
            "explain": "CF-Cache-Status: HIT berperan untuk header respons yang menandakan aset berhasil dilayani langsung dari cache edge Cloudflare."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Cache Rules` pada topik Caching & CDN Optimization di Cloudflare?",
            "options": [
              "mengirim beberapa pernyataan SQL sekaligus dalam satu transaksi atomik D1",
              "menyaring pola serangan seperti SQLi, XSS, dan bot berbahaya sebelum mencapai origin",
              "aturan fleksibel untuk menentukan rute mana yang di-cache, dilewati (bypass), atau diubah TTL-nya",
              "memetakan beberapa subdomain ke layanan lokal berbeda melalui satu daemon cloudflared"
            ],
            "a": 2,
            "explain": "Cache Rules berperan untuk aturan fleksibel untuk menentukan rute mana yang di-cache, dilewati (bypass), atau diubah TTL-nya."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Purge Cache` pada topik Caching & CDN Optimization di Cloudflare?",
            "options": [
              "menyembunyikan alamat IP asli server origin agar kebal dari serangan langsung",
              "header token JWT bertanda tangan yang dapat diverifikasi backend untuk memastikan identitas user",
              "antrean pesan terkelola untuk memproses tugas berat secara asinkron di luar jalur respons HTTP",
              "menghapus salinan cache lama di seluruh edge global setelah pembaruan konten"
            ],
            "a": 3,
            "explain": "Purge Cache berperan untuk menghapus salinan cache lama di seluruh edge global setelah pembaruan konten."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Tiered Cache` pada topik Caching & CDN Optimization di Cloudflare?",
            "options": [
              "mengelompokkan edge bawah mengambil dari edge atas guna menekan beban ke origin server",
              "menjadwalkan eksekusi metode alarm() di masa depan secara andal pada Durable Object",
              "daftar ekspresi cron UTC di wrangler.toml untuk menjadwalkan eksekusi berkala",
              "mengalirkan token jawaban LLM secara bertahap agar pengguna melihat teks langsung muncul"
            ],
            "a": 0,
            "explain": "Tiered Cache berperan untuk mengelompokkan edge bawah mengambil dari edge atas guna menekan beban ke origin server."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Stale-While-Revalidate` pada topik Caching & CDN Optimization di Cloudflare?",
            "options": [
              "lapisan proxy untuk caching respons AI, rate-limiting, logging, dan fallback antar penyedia LLM",
              "menyajikan konten cache lama seketika sembari memperbarui salinan baru di latar belakang",
              "menjalankan potongan JavaScript ultra-ringan di edge untuk modifikasi header/routing cepat",
              "memilih format gambar paling hemat bandwidth sesuai dukungan browser pengunjung"
            ],
            "a": 1,
            "explain": "Stale-While-Revalidate berperan untuk menyajikan konten cache lama seketika sembari memperbarui salinan baru di latar belakang."
          }
        ]
      },
      {
        "id": "cloudflare-5",
        "level": "Dasar",
        "title": "Cloudflare Pages (Static & Fullstack)",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Cloudflare (Cloudflare Pages (Static & Fullstack)), perintah atau konsep yang berfungsi untuk platform hosting JAMstack & fullstack terintegrasi Git dengan bandwidth tanpa batas adalah",
            "options": [
              "Cloudflare Pages",
              "message.forward()",
              "compatibility_date",
              "Page Shield"
            ],
            "a": 0,
            "explain": "Cloudflare Pages digunakan untuk platform hosting JAMstack & fullstack terintegrasi Git dengan bandwidth tanpa batas."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Cloudflare Pages (Static & Fullstack)), perintah atau konsep yang berfungsi untuk membuat URL pratinjau unik otomatis untuk setiap branch dan pull request Git adalah",
            "options": [
              "API Shield (Schema Validation)",
              "Preview Deployments",
              "Environments ([env.staging])",
              "Workers + D1 + R2 + KV"
            ],
            "a": 1,
            "explain": "Preview Deployments digunakan untuk membuat URL pratinjau unik otomatis untuk setiap branch dan pull request Git."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Cloudflare Pages (Static & Fullstack)), perintah atau konsep yang berfungsi untuk menjalankan kode serverless edge berbasis file-routing tepat di dalam proyek Pages adalah",
            "options": [
              "Full (Strict) + Tunnel",
              "DNS Only (Grey Cloud)",
              "Pages Functions (/functions)",
              "TTL Auto"
            ],
            "a": 2,
            "explain": "Pages Functions (/functions) digunakan untuk menjalankan kode serverless edge berbasis file-routing tepat di dalam proyek Pages."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Cloudflare Pages (Static & Fullstack)), perintah atau konsep yang berfungsi untuk berkas konfigurasi ringan di folder build untuk aturan pengalihan URL dan header keamanan adalah",
            "options": [
              "DNSSEC",
              "CF-Cache-Status: HIT",
              "Pages Functions (/functions)",
              "_redirects & _headers"
            ],
            "a": 3,
            "explain": "_redirects & _headers digunakan untuk berkas konfigurasi ringan di folder build untuk aturan pengalihan URL dan header keamanan."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Cloudflare Pages (Static & Fullstack)), perintah atau konsep yang berfungsi untuk mengunggah folder hasil build langsung ke Cloudflare Pages melalui CLI adalah",
            "options": [
              "wrangler pages deploy",
              "Preview Deployments",
              "wrangler.toml / wrangler.jsonc",
              "Cloudflare D1"
            ],
            "a": 0,
            "explain": "wrangler pages deploy digunakan untuk mengunggah folder hasil build langsung ke Cloudflare Pages melalui CLI."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Cloudflare Pages` pada topik Cloudflare Pages (Static & Fullstack) di Cloudflare?",
            "options": [
              "platform hosting JAMstack & fullstack terintegrasi Git dengan bandwidth tanpa batas",
              "aturan yang menentukan grup email, negara, atau postur perangkat mana yang diizinkan masuk",
              "penyimpanan SQLite lokal berlatensi nol di dalam setiap instance Durable Object",
              "handler Worker yang dieksekusi otomatis sesuai jadwal cron tanpa server selalu menyala"
            ],
            "a": 0,
            "explain": "Cloudflare Pages berperan untuk platform hosting JAMstack & fullstack terintegrasi Git dengan bandwidth tanpa batas."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Preview Deployments` pada topik Cloudflare Pages (Static & Fullstack) di Cloudflare?",
            "options": [
              "menandai pesan individual selesai atau meminta penjadwalan ulang saat kegagalan parsial",
              "membuat URL pratinjau unik otomatis untuk setiap branch dan pull request Git",
              "basis data vektor terdistribusi di edge untuk pencarian semantik dan aplikasi RAG",
              "mengarahkan rute tertentu ke host atau port origin berbeda tanpa mengubah DNS"
            ],
            "a": 1,
            "explain": "Preview Deployments berperan untuk membuat URL pratinjau unik otomatis untuk setiap branch dan pull request Git."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Pages Functions (/functions)` pada topik Cloudflare Pages (Static & Fullstack) di Cloudflare?",
            "options": [
              "mengubah path permintaan secara transparan sebelum diteruskan ke server origin",
              "berkas lokal (di-gitignore) tempat menyimpan variabel rahasia saat menjalankan wrangler dev",
              "menjalankan kode serverless edge berbasis file-routing tepat di dalam proyek Pages",
              "penyimpanan log terindeks bawaan di dashboard Cloudflare untuk menelusuri error historis"
            ],
            "a": 2,
            "explain": "Pages Functions (/functions) berperan untuk menjalankan kode serverless edge berbasis file-routing tepat di dalam proyek Pages."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `_redirects & _headers` pada topik Cloudflare Pages (Static & Fullstack) di Cloudflare?",
            "options": [
              "memantau log real-time dan status HTTP dari Worker produksi langsung di terminal",
              "memangkas 7+ round-trip TCP/TLS ke database jauh menjadi satu koneksi pooled cepat",
              "melewati langkah yang sudah berhasil saat workflow dilanjutkan kembali setelah jeda",
              "berkas konfigurasi ringan di folder build untuk aturan pengalihan URL dan header keamanan"
            ],
            "a": 3,
            "explain": "_redirects & _headers berperan untuk berkas konfigurasi ringan di folder build untuk aturan pengalihan URL dan header keamanan."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Cloudflare berikut agar dapat mengunggah folder hasil build langsung ke Cloudflare Pages melalui CLI:",
            "code": "npx wrangler ___ deploy ./dist",
            "accept": [
              "pages"
            ],
            "explain": "Gunakan pages untuk mengunggah folder hasil build langsung ke Cloudflare Pages melalui CLI."
          }
        ]
      },
      {
        "id": "cloudflare-6",
        "level": "Dasar",
        "title": "Cloudflare Workers Dasar",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Cloudflare (Cloudflare Workers Dasar), perintah atau konsep yang berfungsi untuk lingkungan eksekusi ringan di Workers dengan cold-start mendekati 0 ms tanpa container berat adalah",
            "options": [
              "Anycast Network",
              "MX & TXT Record",
              "HSTS Header",
              "V8 Isolates"
            ],
            "a": 3,
            "explain": "V8 Isolates digunakan untuk lingkungan eksekusi ringan di Workers dengan cold-start mendekati 0 ms tanpa container berat."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Cloudflare Workers Dasar), perintah atau konsep yang berfungsi untuk struktur handler standar Module Worker untuk memproses permintaan HTTP di edge adalah",
            "options": [
              "export default { fetch(req, env, ctx) }",
              "Always Use HTTPS",
              "Cloudflare Pages",
              "Wrangler CLI"
            ],
            "a": 0,
            "explain": "export default { fetch(req, env, ctx) } digunakan untuk struktur handler standar Module Worker untuk memproses permintaan HTTP di edge."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Cloudflare Workers Dasar), perintah atau konsep yang berfungsi untuk alat resmi untuk pengembangan lokal, pengujian, dan deploy Workers & Pages adalah",
            "options": [
              "export default { fetch(req, env, ctx) }",
              "Wrangler CLI",
              "Eventually Consistent",
              "Cloudflare R2"
            ],
            "a": 1,
            "explain": "Wrangler CLI digunakan untuk alat resmi untuk pengembangan lokal, pengujian, dan deploy Workers & Pages."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Cloudflare Workers Dasar), perintah atau konsep yang berfungsi untuk berkas konfigurasi proyek Worker untuk binding KV, D1, R2, dan rute domain adalah",
            "options": [
              "Time Travel D1",
              "Rate Limiting Rules",
              "wrangler.toml / wrangler.jsonc",
              "Quick Tunnel (--url)"
            ],
            "a": 2,
            "explain": "wrangler.toml / wrangler.jsonc digunakan untuk berkas konfigurasi proyek Worker untuk binding KV, D1, R2, dan rute domain."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Cloudflare Workers Dasar), perintah atau konsep yang berfungsi untuk menjalankan tugas latar belakang (seperti logging/analitik) setelah respons terkirim ke klien adalah",
            "options": [
              "Ingress Rules Tunnel",
              "Gateway DNS Filtering",
              "env.QUEUE.send()",
              "ctx.waitUntil()"
            ],
            "a": 3,
            "explain": "ctx.waitUntil() digunakan untuk menjalankan tugas latar belakang (seperti logging/analitik) setelah respons terkirim ke klien."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `V8 Isolates` pada topik Cloudflare Workers Dasar di Cloudflare?",
            "options": [
              "menangkap aliran log console.log dan exception dari Worker produksi untuk dikirim ke SIEM",
              "membatasi akses gambar privat hanya bagi pengguna yang memiliki tanda tangan valid",
              "meng-cache hasil query SELECT yang sering dibaca di dekat pengguna secara otomatis",
              "lingkungan eksekusi ringan di Workers dengan cold-start mendekati 0 ms tanpa container berat"
            ],
            "a": 3,
            "explain": "V8 Isolates berperan untuk lingkungan eksekusi ringan di Workers dengan cold-start mendekati 0 ms tanpa container berat."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Cloudflare berikut agar dapat struktur handler standar Module Worker untuk memproses permintaan HTTP di edge:",
            "code": "export default {\n  async ___(request, env, ctx) {\n    return new Response(\"OK\");\n  }\n};",
            "accept": [
              "fetch"
            ],
            "explain": "Gunakan fetch untuk struktur handler standar Module Worker untuk memproses permintaan HTTP di edge."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Cloudflare berikut agar dapat alat resmi untuk pengembangan lokal, pengujian, dan deploy Workers & Pages:",
            "code": "npx ___ deploy",
            "accept": [
              "wrangler"
            ],
            "explain": "Gunakan wrangler untuk alat resmi untuk pengembangan lokal, pengujian, dan deploy Workers & Pages."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `wrangler.toml / wrangler.jsonc` pada topik Cloudflare Workers Dasar di Cloudflare?",
            "options": [
              "menggunakan ulang sesi browser terbuka antar request untuk menekan latensi peluncuran",
              "API kriptografi standar bawaan Workers (crypto.subtle) untuk signing JWT dan enkripsi AES",
              "berkas konfigurasi proyek Worker untuk binding KV, D1, R2, dan rute domain",
              "mengelola catatan DNS, WAF, Workers, dan Zero Trust secara deklaratif dan tercatat di Git"
            ],
            "a": 2,
            "explain": "wrangler.toml / wrangler.jsonc berperan untuk berkas konfigurasi proyek Worker untuk binding KV, D1, R2, dan rute domain."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Cloudflare berikut agar dapat menjalankan tugas latar belakang (seperti logging/analitik) setelah respons terkirim ke klien:",
            "code": "ctx.___(kirimLog(req));",
            "accept": [
              "waitUntil"
            ],
            "explain": "Gunakan waitUntil untuk menjalankan tugas latar belakang (seperti logging/analitik) setelah respons terkirim ke klien."
          }
        ]
      },
      {
        "id": "cloudflare-7",
        "level": "Dasar",
        "title": "Workers KV (Key-Value Global)",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Cloudflare (Workers KV (Key-Value Global)), perintah atau konsep yang berfungsi untuk penyimpanan key-value global read-heavy berlatensi sangat rendah di edge adalah",
            "options": [
              "env.MY_KV.get()",
              "db.batch()",
              "Workers KV",
              "Web Application Firewall (WAF)"
            ],
            "a": 2,
            "explain": "Workers KV digunakan untuk penyimpanan key-value global read-heavy berlatensi sangat rendah di edge."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Workers KV (Key-Value Global)), perintah atau konsep yang berfungsi untuk membaca nilai tersimpan dari namespace KV berdasarkan kunci adalah",
            "options": [
              "Public Custom Domain R2",
              "Zero Public IP Exposure",
              "CF-Access-JWT-Assertion",
              "env.MY_KV.get()"
            ],
            "a": 3,
            "explain": "env.MY_KV.get() digunakan untuk membaca nilai tersimpan dari namespace KV berdasarkan kunci."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Workers KV (Key-Value Global)), perintah atau konsep yang berfungsi untuk menyimpan pasangan kunci-nilai dengan masa kedaluwarsa otomatis dalam detik adalah",
            "options": [
              "env.MY_KV.put(..., { expirationTtl })",
              "Service Token",
              "Alarms API",
              "[triggers] crons"
            ],
            "a": 0,
            "explain": "env.MY_KV.put(..., { expirationTtl }) digunakan untuk menyimpan pasangan kunci-nilai dengan masa kedaluwarsa otomatis dalam detik."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Workers KV (Key-Value Global)), perintah atau konsep yang berfungsi untuk sifat replikasi KV di mana perubahan butuh beberapa detik menyebar merata ke semua edge adalah",
            "options": [
              "scheduled(event, env, ctx)",
              "Eventually Consistent",
              "AI Gateway",
              "Snippets"
            ],
            "a": 1,
            "explain": "Eventually Consistent digunakan untuk sifat replikasi KV di mana perubahan butuh beberapa detik menyebar merata ke semua edge."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Workers KV (Key-Value Global)), perintah atau konsep yang berfungsi untuk menghubungkan ID namespace KV di wrangler.toml ke properti objek env di Worker adalah",
            "options": [
              "Origin Rules",
              "Image Transformations (/cdn-cgi/image)",
              "Binding Namespace",
              "Analytics Engine"
            ],
            "a": 2,
            "explain": "Binding Namespace digunakan untuk menghubungkan ID namespace KV di wrangler.toml ke properti objek env di Worker."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Workers KV` pada topik Workers KV (Key-Value Global) di Cloudflare?",
            "options": [
              "menyisipkan ID tenant pelanggan langsung ke objek request.cf untuk routing multi-tenant cepat",
              "menjalankan Chromium headless di edge untuk screenshot, PDF, dan scraping terkelola",
              "penyimpanan key-value global read-heavy berlatensi sangat rendah di edge",
              "mesin runtime Workers open-source berbasis V8 yang dioptimalkan untuk standar Web WinterCG"
            ],
            "a": 2,
            "explain": "Workers KV berperan untuk penyimpanan key-value global read-heavy berlatensi sangat rendah di edge."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Cloudflare berikut agar dapat membaca nilai tersimpan dari namespace KV berdasarkan kunci:",
            "code": "const val = await env.CACHE.___(\"user:1\");",
            "accept": [
              "get"
            ],
            "explain": "Gunakan get untuk membaca nilai tersimpan dari namespace KV berdasarkan kunci."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Cloudflare berikut agar dapat menyimpan pasangan kunci-nilai dengan masa kedaluwarsa otomatis dalam detik:",
            "code": "await env.CACHE.___(\"k\", \"v\", { expirationTtl: 60 });",
            "accept": [
              "put"
            ],
            "explain": "Gunakan put untuk menyimpan pasangan kunci-nilai dengan masa kedaluwarsa otomatis dalam detik."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Eventually Consistent` pada topik Workers KV (Key-Value Global) di Cloudflare?",
            "options": [
              "menggunakan Cloudflare murni sebagai resolver DNS cepat tanpa memproksi trafik HTTP",
              "sifat replikasi KV di mana perubahan butuh beberapa detik menyebar merata ke semua edge",
              "membiarkan Cloudflare mengatur masa hidup cache DNS secara optimal pada record terproksi",
              "aturan fleksibel untuk menentukan rute mana yang di-cache, dilewati (bypass), atau diubah TTL-nya"
            ],
            "a": 1,
            "explain": "Eventually Consistent berperan untuk sifat replikasi KV di mana perubahan butuh beberapa detik menyebar merata ke semua edge."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Binding Namespace` pada topik Workers KV (Key-Value Global) di Cloudflare?",
            "options": [
              "header respons yang menandakan aset berhasil dilayani langsung dari cache edge Cloudflare",
              "menjalankan kode serverless edge berbasis file-routing tepat di dalam proyek Pages",
              "menghubungkan ID namespace KV di wrangler.toml ke properti objek env di Worker",
              "menjalankan tugas latar belakang (seperti logging/analitik) setelah respons terkirim ke klien"
            ],
            "a": 2,
            "explain": "Binding Namespace berperan untuk menghubungkan ID namespace KV di wrangler.toml ke properti objek env di Worker."
          }
        ]
      },
      {
        "id": "cloudflare-8",
        "level": "Dasar",
        "title": "Cloudflare D1 (SQLite di Edge)",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Cloudflare (Cloudflare D1 (SQLite di Edge)), perintah atau konsep yang berfungsi untuk basis data SQLite serverless terkelola yang terintegrasi langsung dengan Workers adalah",
            "options": [
              "WebSocket Hibernation API",
              "Cloudflare D1",
              "msg.ack() / msg.retry()",
              "Cloudflare Vectorize"
            ],
            "a": 1,
            "explain": "Cloudflare D1 digunakan untuk basis data SQLite serverless terkelola yang terintegrasi langsung dengan Workers."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Cloudflare D1 (SQLite di Edge)), perintah atau konsep yang berfungsi untuk menjalankan query SQL berparameter aman dari SQL Injection di D1 adalah",
            "options": [
              "Workers AI (env.AI.run)",
              "URL Rewrite",
              "env.DB.prepare().bind()",
              ".dev.vars"
            ],
            "a": 2,
            "explain": "env.DB.prepare().bind() digunakan untuk menjalankan query SQL berparameter aman dari SQL Injection di D1."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Cloudflare D1 (SQLite di Edge)), perintah atau konsep yang berfungsi untuk menerapkan berkas migrasi skema SQL secara bertahap ke database D1 lokal atau remote adalah",
            "options": [
              "Wrangler Secrets",
              "wrangler tail",
              "Zero Handshake Penalty",
              "wrangler d1 migrations apply"
            ],
            "a": 3,
            "explain": "wrangler d1 migrations apply digunakan untuk menerapkan berkas migrasi skema SQL secara bertahap ke database D1 lokal atau remote."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Cloudflare D1 (SQLite di Edge)), perintah atau konsep yang berfungsi untuk mengirim beberapa pernyataan SQL sekaligus dalam satu transaksi atomik D1 adalah",
            "options": [
              "db.batch()",
              "Edge Query Caching",
              "step.waitForEvent()",
              "Cloudflare for SaaS"
            ],
            "a": 0,
            "explain": "db.batch() digunakan untuk mengirim beberapa pernyataan SQL sekaligus dalam satu transaksi atomik D1."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Cloudflare D1 (SQLite di Edge)), perintah atau konsep yang berfungsi untuk memulihkan kondisi database D1 ke titik waktu menit tertentu dalam 30 hari terakhir adalah",
            "options": [
              "Dynamic OG Tags",
              "Time Travel D1",
              "Email Workers (email handler)",
              "Dynamic PDF Invoice"
            ],
            "a": 1,
            "explain": "Time Travel D1 digunakan untuk memulihkan kondisi database D1 ke titik waktu menit tertentu dalam 30 hari terakhir."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Cloudflare D1` pada topik Cloudflare D1 (SQLite di Edge) di Cloudflare?",
            "options": [
              "memilih jalur jaringan internet paling lancar secara real-time menuju server origin",
              "basis data SQLite serverless terkelola yang terintegrasi langsung dengan Workers",
              "melewatkan trafik domain melalui Cloudflare untuk caching, proteksi DDoS, dan TLS",
              "menandatangani respons DNS secara kriptografis untuk mencegah DNS spoofing"
            ],
            "a": 1,
            "explain": "Cloudflare D1 berperan untuk basis data SQLite serverless terkelola yang terintegrasi langsung dengan Workers."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Cloudflare berikut agar dapat menjalankan query SQL berparameter aman dari SQL Injection di D1:",
            "code": "const { results } = await env.DB.___(\"SELECT * FROM users WHERE id = ?\").bind(1).all();",
            "accept": [
              "prepare"
            ],
            "explain": "Gunakan prepare untuk menjalankan query SQL berparameter aman dari SQL Injection di D1."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `wrangler d1 migrations apply` pada topik Cloudflare D1 (SQLite di Edge) di Cloudflare?",
            "options": [
              "platform hosting JAMstack & fullstack terintegrasi Git dengan bandwidth tanpa batas",
              "alat resmi untuk pengembangan lokal, pengujian, dan deploy Workers & Pages",
              "menghubungkan ID namespace KV di wrangler.toml ke properti objek env di Worker",
              "menerapkan berkas migrasi skema SQL secara bertahap ke database D1 lokal atau remote"
            ],
            "a": 3,
            "explain": "wrangler d1 migrations apply berperan untuk menerapkan berkas migrasi skema SQL secara bertahap ke database D1 lokal atau remote."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `db.batch()` pada topik Cloudflare D1 (SQLite di Edge) di Cloudflare?",
            "options": [
              "mengirim beberapa pernyataan SQL sekaligus dalam satu transaksi atomik D1",
              "sifat replikasi KV di mana perubahan butuh beberapa detik menyebar merata ke semua edge",
              "penyimpanan objek kompatibel S3 tanpa biaya egress bandwidth keluar",
              "pengganti CAPTCHA ramah privasi untuk memverifikasi pengunjung manusia tanpa teka-teki rumit"
            ],
            "a": 0,
            "explain": "db.batch() berperan untuk mengirim beberapa pernyataan SQL sekaligus dalam satu transaksi atomik D1."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Time Travel D1` pada topik Cloudflare D1 (SQLite di Edge) di Cloudflare?",
            "options": [
              "membatasi lonjakan permintaan berulang pada endpoint sensitif seperti /login",
              "memulihkan kondisi database D1 ke titik waktu menit tertentu dalam 30 hari terakhir",
              "membuat URL HTTPS publik sementara untuk menguji server lokal localhost secara cepat",
              "objek stateful berlokasi tunggal dengan konsistensi kuat untuk chat room, kolaborasi, dan rate limiter presisi"
            ],
            "a": 1,
            "explain": "Time Travel D1 berperan untuk memulihkan kondisi database D1 ke titik waktu menit tertentu dalam 30 hari terakhir."
          }
        ]
      },
      {
        "id": "cloudflare-9",
        "level": "Dasar",
        "title": "Cloudflare R2 (Object Storage Tanpa Egress)",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Cloudflare (Cloudflare R2 (Object Storage Tanpa Egress)), perintah atau konsep yang berfungsi untuk penyimpanan objek kompatibel S3 tanpa biaya egress bandwidth keluar adalah",
            "options": [
              "Cloudflare R2",
              "Polish & Mirage",
              "Cloudflare Hyperdrive",
              "step.sleep()"
            ],
            "a": 0,
            "explain": "Cloudflare R2 digunakan untuk penyimpanan objek kompatibel S3 tanpa biaya egress bandwidth keluar."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Cloudflare R2 (Object Storage Tanpa Egress)), perintah atau konsep yang berfungsi untuk mengunggah berkas gambar, video, atau artefak langsung ke bucket R2 dari Worker adalah",
            "options": [
              "step.do()",
              "env.BUCKET.put()",
              "A/B Testing di Edge",
              "Cloudflare Email Routing"
            ],
            "a": 1,
            "explain": "env.BUCKET.put() digunakan untuk mengunggah berkas gambar, video, atau artefak langsung ke bucket R2 dari Worker."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Cloudflare R2 (Object Storage Tanpa Egress)), perintah atau konsep yang berfungsi untuk mengambil objek berkas secara streaming beserta metadata HTTP dari bucket R2 adalah",
            "options": [
              "Apex Proxying",
              "Session Reuse",
              "env.BUCKET.get()",
              "Web Crypto API"
            ],
            "a": 2,
            "explain": "env.BUCKET.get() digunakan untuk mengambil objek berkas secara streaming beserta metadata HTTP dari bucket R2."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Cloudflare R2 (Object Storage Tanpa Egress)), perintah atau konsep yang berfungsi untuk tautan sementara bertanda tangan agar browser bisa mengunggah file besar langsung ke R2 adalah",
            "options": [
              "workerd Runtime",
              "Leaked Credentials Check",
              "HTTP/3 (QUIC)",
              "Presigned URL R2"
            ],
            "a": 3,
            "explain": "Presigned URL R2 digunakan untuk tautan sementara bertanda tangan agar browser bisa mengunggah file besar langsung ke R2."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Cloudflare R2 (Object Storage Tanpa Egress)), perintah atau konsep yang berfungsi untuk menghubungkan domain sendiri ke bucket R2 dengan dukungan cache CDN Cloudflare adalah",
            "options": [
              "Public Custom Domain R2",
              "Early Hints (103)",
              "WAF + Turnstile + Rate Limit",
              "Origin Server"
            ],
            "a": 0,
            "explain": "Public Custom Domain R2 digunakan untuk menghubungkan domain sendiri ke bucket R2 dengan dukungan cache CDN Cloudflare."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Cloudflare R2` pada topik Cloudflare R2 (Object Storage Tanpa Egress) di Cloudflare?",
            "options": [
              "penyimpanan objek kompatibel S3 tanpa biaya egress bandwidth keluar",
              "lingkungan eksekusi ringan di Workers dengan cold-start mendekati 0 ms tanpa container berat",
              "menyimpan pasangan kunci-nilai dengan masa kedaluwarsa otomatis dalam detik",
              "memulihkan kondisi database D1 ke titik waktu menit tertentu dalam 30 hari terakhir"
            ],
            "a": 0,
            "explain": "Cloudflare R2 berperan untuk penyimpanan objek kompatibel S3 tanpa biaya egress bandwidth keluar."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Cloudflare berikut agar dapat mengunggah berkas gambar, video, atau artefak langsung ke bucket R2 dari Worker:",
            "code": "await env.BUCKET.___(\"foto.png\", req.body);",
            "accept": [
              "put"
            ],
            "explain": "Gunakan put untuk mengunggah berkas gambar, video, atau artefak langsung ke bucket R2 dari Worker."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Cloudflare berikut agar dapat mengambil objek berkas secara streaming beserta metadata HTTP dari bucket R2:",
            "code": "const obj = await env.BUCKET.___(\"foto.png\");",
            "accept": [
              "get"
            ],
            "explain": "Gunakan get untuk mengambil objek berkas secara streaming beserta metadata HTTP dari bucket R2."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Presigned URL R2` pada topik Cloudflare R2 (Object Storage Tanpa Egress) di Cloudflare?",
            "options": [
              "menjadwalkan eksekusi metode alarm() di masa depan secara andal pada Durable Object",
              "daftar ekspresi cron UTC di wrangler.toml untuk menjadwalkan eksekusi berkala",
              "mengalirkan token jawaban LLM secara bertahap agar pengguna melihat teks langsung muncul",
              "tautan sementara bertanda tangan agar browser bisa mengunggah file besar langsung ke R2"
            ],
            "a": 3,
            "explain": "Presigned URL R2 berperan untuk tautan sementara bertanda tangan agar browser bisa mengunggah file besar langsung ke R2."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Public Custom Domain R2` pada topik Cloudflare R2 (Object Storage Tanpa Egress) di Cloudflare?",
            "options": [
              "menghubungkan domain sendiri ke bucket R2 dengan dukungan cache CDN Cloudflare",
              "lapisan proxy untuk caching respons AI, rate-limiting, logging, dan fallback antar penyedia LLM",
              "menjalankan potongan JavaScript ultra-ringan di edge untuk modifikasi header/routing cepat",
              "memilih format gambar paling hemat bandwidth sesuai dukungan browser pengunjung"
            ],
            "a": 0,
            "explain": "Public Custom Domain R2 berperan untuk menghubungkan domain sendiri ke bucket R2 dengan dukungan cache CDN Cloudflare."
          }
        ]
      },
      {
        "id": "cloudflare-10",
        "level": "Dasar",
        "title": "WAF, DDoS Protection & Keamanan",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Cloudflare (WAF, DDoS Protection & Keamanan), perintah atau konsep yang berfungsi untuk menyaring pola serangan seperti SQLi, XSS, dan bot berbahaya sebelum mencapai origin adalah",
            "options": [
              "message.forward()",
              "compatibility_date",
              "Page Shield",
              "Web Application Firewall (WAF)"
            ],
            "a": 3,
            "explain": "Web Application Firewall (WAF) digunakan untuk menyaring pola serangan seperti SQLi, XSS, dan bot berbahaya sebelum mencapai origin."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (WAF, DDoS Protection & Keamanan), perintah atau konsep yang berfungsi untuk membatasi lonjakan permintaan berulang pada endpoint sensitif seperti /login adalah",
            "options": [
              "Rate Limiting Rules",
              "API Shield (Schema Validation)",
              "Environments ([env.staging])",
              "Workers + D1 + R2 + KV"
            ],
            "a": 0,
            "explain": "Rate Limiting Rules digunakan untuk membatasi lonjakan permintaan berulang pada endpoint sensitif seperti /login."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (WAF, DDoS Protection & Keamanan), perintah atau konsep yang berfungsi untuk pengganti CAPTCHA ramah privasi untuk memverifikasi pengunjung manusia tanpa teka-teki rumit adalah",
            "options": [
              "Full (Strict) + Tunnel",
              "Cloudflare Turnstile",
              "DNS Only (Grey Cloud)",
              "TTL Auto"
            ],
            "a": 1,
            "explain": "Cloudflare Turnstile digunakan untuk pengganti CAPTCHA ramah privasi untuk memverifikasi pengunjung manusia tanpa teka-teki rumit."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (WAF, DDoS Protection & Keamanan), perintah atau konsep yang berfungsi untuk mode darurat yang menampilkan tantangan JS/Managed Challenge pada seluruh pengunjung adalah",
            "options": [
              "DNSSEC",
              "CF-Cache-Status: HIT",
              "Under Attack Mode",
              "Pages Functions (/functions)"
            ],
            "a": 2,
            "explain": "Under Attack Mode digunakan untuk mode darurat yang menampilkan tantangan JS/Managed Challenge pada seluruh pengunjung."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (WAF, DDoS Protection & Keamanan), perintah atau konsep yang berfungsi untuk mengidentifikasi dan menahan trafik bot otomatis yang menghabiskan sumber daya server adalah",
            "options": [
              "Preview Deployments",
              "wrangler.toml / wrangler.jsonc",
              "Cloudflare D1",
              "Bot Fight Mode"
            ],
            "a": 3,
            "explain": "Bot Fight Mode digunakan untuk mengidentifikasi dan menahan trafik bot otomatis yang menghabiskan sumber daya server."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Web Application Firewall (WAF)` pada topik WAF, DDoS Protection & Keamanan di Cloudflare?",
            "options": [
              "aturan yang menentukan grup email, negara, atau postur perangkat mana yang diizinkan masuk",
              "penyimpanan SQLite lokal berlatensi nol di dalam setiap instance Durable Object",
              "handler Worker yang dieksekusi otomatis sesuai jadwal cron tanpa server selalu menyala",
              "menyaring pola serangan seperti SQLi, XSS, dan bot berbahaya sebelum mencapai origin"
            ],
            "a": 3,
            "explain": "Web Application Firewall (WAF) berperan untuk menyaring pola serangan seperti SQLi, XSS, dan bot berbahaya sebelum mencapai origin."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Rate Limiting Rules` pada topik WAF, DDoS Protection & Keamanan di Cloudflare?",
            "options": [
              "membatasi lonjakan permintaan berulang pada endpoint sensitif seperti /login",
              "menandai pesan individual selesai atau meminta penjadwalan ulang saat kegagalan parsial",
              "basis data vektor terdistribusi di edge untuk pencarian semantik dan aplikasi RAG",
              "mengarahkan rute tertentu ke host atau port origin berbeda tanpa mengubah DNS"
            ],
            "a": 0,
            "explain": "Rate Limiting Rules berperan untuk membatasi lonjakan permintaan berulang pada endpoint sensitif seperti /login."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Cloudflare Turnstile` pada topik WAF, DDoS Protection & Keamanan di Cloudflare?",
            "options": [
              "mengubah path permintaan secara transparan sebelum diteruskan ke server origin",
              "pengganti CAPTCHA ramah privasi untuk memverifikasi pengunjung manusia tanpa teka-teki rumit",
              "berkas lokal (di-gitignore) tempat menyimpan variabel rahasia saat menjalankan wrangler dev",
              "penyimpanan log terindeks bawaan di dashboard Cloudflare untuk menelusuri error historis"
            ],
            "a": 1,
            "explain": "Cloudflare Turnstile berperan untuk pengganti CAPTCHA ramah privasi untuk memverifikasi pengunjung manusia tanpa teka-teki rumit."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Under Attack Mode` pada topik WAF, DDoS Protection & Keamanan di Cloudflare?",
            "options": [
              "memantau log real-time dan status HTTP dari Worker produksi langsung di terminal",
              "memangkas 7+ round-trip TCP/TLS ke database jauh menjadi satu koneksi pooled cepat",
              "mode darurat yang menampilkan tantangan JS/Managed Challenge pada seluruh pengunjung",
              "melewati langkah yang sudah berhasil saat workflow dilanjutkan kembali setelah jeda"
            ],
            "a": 2,
            "explain": "Under Attack Mode berperan untuk mode darurat yang menampilkan tantangan JS/Managed Challenge pada seluruh pengunjung."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Bot Fight Mode` pada topik WAF, DDoS Protection & Keamanan di Cloudflare?",
            "options": [
              "menunggu sinyal webhook atau persetujuan eksternal sebelum melanjutkan langkah berikutnya",
              "memungkinkan pelanggan aplikasi SaaS memasang domain kustom mereka dengan SSL otomatis",
              "memantau laporan autentikasi email untuk mencegah pemalsuan domain (spoofing)",
              "mengidentifikasi dan menahan trafik bot otomatis yang menghabiskan sumber daya server"
            ],
            "a": 3,
            "explain": "Bot Fight Mode berperan untuk mengidentifikasi dan menahan trafik bot otomatis yang menghabiskan sumber daya server."
          }
        ]
      },
      {
        "id": "cloudflare-11",
        "level": "Menengah",
        "title": "Cloudflare Tunnel (Zero-Port Exposure)",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Cloudflare (Cloudflare Tunnel (Zero-Port Exposure)), perintah atau konsep yang berfungsi untuk menghubungkan server lokal atau privat ke internet lewat koneksi keluar terenkripsi tanpa membuka port firewall adalah",
            "options": [
              "Anycast Network",
              "MX & TXT Record",
              "cloudflared Tunnel",
              "HSTS Header"
            ],
            "a": 2,
            "explain": "cloudflared Tunnel digunakan untuk menghubungkan server lokal atau privat ke internet lewat koneksi keluar terenkripsi tanpa membuka port firewall."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Cloudflare Tunnel (Zero-Port Exposure)), perintah atau konsep yang berfungsi untuk menyembunyikan alamat IP asli server origin agar kebal dari serangan langsung adalah",
            "options": [
              "Always Use HTTPS",
              "Cloudflare Pages",
              "Wrangler CLI",
              "Zero Public IP Exposure"
            ],
            "a": 3,
            "explain": "Zero Public IP Exposure digunakan untuk menyembunyikan alamat IP asli server origin agar kebal dari serangan langsung."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Cloudflare Tunnel (Zero-Port Exposure)), perintah atau konsep yang berfungsi untuk memetakan beberapa subdomain ke layanan lokal berbeda melalui satu daemon cloudflared adalah",
            "options": [
              "Ingress Rules Tunnel",
              "export default { fetch(req, env, ctx) }",
              "Eventually Consistent",
              "Cloudflare R2"
            ],
            "a": 0,
            "explain": "Ingress Rules Tunnel digunakan untuk memetakan beberapa subdomain ke layanan lokal berbeda melalui satu daemon cloudflared."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Cloudflare Tunnel (Zero-Port Exposure)), perintah atau konsep yang berfungsi untuk membuat URL HTTPS publik sementara untuk menguji server lokal localhost secara cepat adalah",
            "options": [
              "Time Travel D1",
              "Quick Tunnel (--url)",
              "Rate Limiting Rules",
              "Durable Objects"
            ],
            "a": 1,
            "explain": "Quick Tunnel (--url) digunakan untuk membuat URL HTTPS publik sementara untuk menguji server lokal localhost secara cepat."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Cloudflare Tunnel (Zero-Port Exposure)), perintah atau konsep yang berfungsi untuk mengakses jaringan internal perusahaan secara aman melalui WARP dan Tunnel adalah",
            "options": [
              "Ingress Rules Tunnel",
              "Gateway DNS Filtering",
              "Private Network Routing",
              "env.QUEUE.send()"
            ],
            "a": 2,
            "explain": "Private Network Routing digunakan untuk mengakses jaringan internal perusahaan secara aman melalui WARP dan Tunnel."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `cloudflared Tunnel` pada topik Cloudflare Tunnel (Zero-Port Exposure) di Cloudflare?",
            "options": [
              "menangkap aliran log console.log dan exception dari Worker produksi untuk dikirim ke SIEM",
              "membatasi akses gambar privat hanya bagi pengguna yang memiliki tanda tangan valid",
              "menghubungkan server lokal atau privat ke internet lewat koneksi keluar terenkripsi tanpa membuka port firewall",
              "meng-cache hasil query SELECT yang sering dibaca di dekat pengguna secara otomatis"
            ],
            "a": 2,
            "explain": "cloudflared Tunnel berperan untuk menghubungkan server lokal atau privat ke internet lewat koneksi keluar terenkripsi tanpa membuka port firewall."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Zero Public IP Exposure` pada topik Cloudflare Tunnel (Zero-Port Exposure) di Cloudflare?",
            "options": [
              "mempercepat koneksi Workers ke database PostgreSQL/MySQL regional lewat global connection pooling",
              "menjeda eksekusi workflow selama menit, jam, atau hari tanpa memakan biaya CPU aktif",
              "menyuntikkan Open Graph meta tag spesifik rute agar pratinjau tautan SPA terbaca crawler",
              "menyembunyikan alamat IP asli server origin agar kebal dari serangan langsung"
            ],
            "a": 3,
            "explain": "Zero Public IP Exposure berperan untuk menyembunyikan alamat IP asli server origin agar kebal dari serangan langsung."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Ingress Rules Tunnel` pada topik Cloudflare Tunnel (Zero-Port Exposure) di Cloudflare?",
            "options": [
              "memetakan beberapa subdomain ke layanan lokal berbeda melalui satu daemon cloudflared",
              "membagi varian antarmuka pengguna berdasarkan cookie langsung di edge tanpa flicker klien",
              "meneruskan email domain kustom ke kotak masuk pribadi secara gratis dengan proteksi SPF/DKIM",
              "mengontrol halaman browser dari Worker memakai API otomatisasi yang sudah familier"
            ],
            "a": 0,
            "explain": "Ingress Rules Tunnel berperan untuk memetakan beberapa subdomain ke layanan lokal berbeda melalui satu daemon cloudflared."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Cloudflare berikut agar dapat membuat URL HTTPS publik sementara untuk menguji server lokal localhost secara cepat:",
            "code": "cloudflared tunnel ___ http://localhost:3000",
            "accept": [
              "--url"
            ],
            "explain": "Gunakan --url untuk membuat URL HTTPS publik sementara untuk menguji server lokal localhost secara cepat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Private Network Routing` pada topik Cloudflare Tunnel (Zero-Port Exposure) di Cloudflare?",
            "options": [
              "mendeteksi percobaan login memakai pasangan email/password yang pernah bocor di internet",
              "protokol transport berbasis UDP yang mempercepat koneksi ulang pada jaringan seluler tak stabil",
              "mengakses jaringan internal perusahaan secara aman melalui WARP dan Tunnel",
              "alur rilis Workers aman dengan pengujian Miniflare lokal dan peluncuran bertahap"
            ],
            "a": 2,
            "explain": "Private Network Routing berperan untuk mengakses jaringan internal perusahaan secara aman melalui WARP dan Tunnel."
          }
        ]
      },
      {
        "id": "cloudflare-12",
        "level": "Menengah",
        "title": "Zero Trust Access",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Cloudflare (Zero Trust Access), perintah atau konsep yang berfungsi untuk melindungi aplikasi internal atau panel admin dengan autentikasi identitas SSO di edge tanpa VPN adalah",
            "options": [
              "env.MY_KV.get()",
              "Cloudflare Access",
              "db.batch()",
              "Web Application Firewall (WAF)"
            ],
            "a": 1,
            "explain": "Cloudflare Access digunakan untuk melindungi aplikasi internal atau panel admin dengan autentikasi identitas SSO di edge tanpa VPN."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Zero Trust Access), perintah atau konsep yang berfungsi untuk aturan yang menentukan grup email, negara, atau postur perangkat mana yang diizinkan masuk adalah",
            "options": [
              "Public Custom Domain R2",
              "Zero Public IP Exposure",
              "Access Policy",
              "CF-Access-JWT-Assertion"
            ],
            "a": 2,
            "explain": "Access Policy digunakan untuk aturan yang menentukan grup email, negara, atau postur perangkat mana yang diizinkan masuk."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Zero Trust Access), perintah atau konsep yang berfungsi untuk pasangan Client-ID dan Client-Secret untuk autentikasi skrip otomatis/CI melewati Cloudflare Access adalah",
            "options": [
              "Alarms API",
              "[triggers] crons",
              "Streaming SSE Response",
              "Service Token"
            ],
            "a": 3,
            "explain": "Service Token digunakan untuk pasangan Client-ID dan Client-Secret untuk autentikasi skrip otomatis/CI melewati Cloudflare Access."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Zero Trust Access), perintah atau konsep yang berfungsi untuk header token JWT bertanda tangan yang dapat diverifikasi backend untuk memastikan identitas user adalah",
            "options": [
              "CF-Access-JWT-Assertion",
              "scheduled(event, env, ctx)",
              "AI Gateway",
              "Snippets"
            ],
            "a": 0,
            "explain": "CF-Access-JWT-Assertion digunakan untuk header token JWT bertanda tangan yang dapat diverifikasi backend untuk memastikan identitas user."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Zero Trust Access), perintah atau konsep yang berfungsi untuk memblokir domain phishing dan malware di tingkat jaringan perangkat karyawan adalah",
            "options": [
              "Origin Rules",
              "Gateway DNS Filtering",
              "Image Transformations (/cdn-cgi/image)",
              "Analytics Engine"
            ],
            "a": 1,
            "explain": "Gateway DNS Filtering digunakan untuk memblokir domain phishing dan malware di tingkat jaringan perangkat karyawan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Cloudflare Access` pada topik Zero Trust Access di Cloudflare?",
            "options": [
              "menyisipkan ID tenant pelanggan langsung ke objek request.cf untuk routing multi-tenant cepat",
              "melindungi aplikasi internal atau panel admin dengan autentikasi identitas SSO di edge tanpa VPN",
              "menjalankan Chromium headless di edge untuk screenshot, PDF, dan scraping terkelola",
              "mesin runtime Workers open-source berbasis V8 yang dioptimalkan untuk standar Web WinterCG"
            ],
            "a": 1,
            "explain": "Cloudflare Access berperan untuk melindungi aplikasi internal atau panel admin dengan autentikasi identitas SSO di edge tanpa VPN."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Access Policy` pada topik Zero Trust Access di Cloudflare?",
            "options": [
              "mengunci perilaku API runtime Workers pada tanggal rilis tertentu agar pembaruan tidak memecahkan kode lama",
              "memantau skrip pihak ketiga di browser pengguna untuk mendeteksi serangan supply-chain Magecart",
              "aturan yang menentukan grup email, negara, atau postur perangkat mana yang diizinkan masuk",
              "mengirim petunjuk preload CSS/font ke browser lebih awal sembari origin menyiapkan HTML"
            ],
            "a": 2,
            "explain": "Access Policy berperan untuk aturan yang menentukan grup email, negara, atau postur perangkat mana yang diizinkan masuk."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Service Token` pada topik Zero Trust Access di Cloudflare?",
            "options": [
              "memisahkan binding KV/D1/R2 antara lingkungan staging dan produksi di satu wrangler.toml",
              "tumpukan fullstack edge global berlatensi rendah tanpa biaya egress bandwidth",
              "lokasi server edge global yang melayani aset dekat dengan pengguna akhir",
              "pasangan Client-ID dan Client-Secret untuk autentikasi skrip otomatis/CI melewati Cloudflare Access"
            ],
            "a": 3,
            "explain": "Service Token berperan untuk pasangan Client-ID dan Client-Secret untuk autentikasi skrip otomatis/CI melewati Cloudflare Access."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `CF-Access-JWT-Assertion` pada topik Zero Trust Access di Cloudflare?",
            "options": [
              "header token JWT bertanda tangan yang dapat diverifikasi backend untuk memastikan identitas user",
              "menggunakan Cloudflare murni sebagai resolver DNS cepat tanpa memproksi trafik HTTP",
              "membiarkan Cloudflare mengatur masa hidup cache DNS secara optimal pada record terproksi",
              "aturan fleksibel untuk menentukan rute mana yang di-cache, dilewati (bypass), atau diubah TTL-nya"
            ],
            "a": 0,
            "explain": "CF-Access-JWT-Assertion berperan untuk header token JWT bertanda tangan yang dapat diverifikasi backend untuk memastikan identitas user."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Gateway DNS Filtering` pada topik Zero Trust Access di Cloudflare?",
            "options": [
              "header respons yang menandakan aset berhasil dilayani langsung dari cache edge Cloudflare",
              "memblokir domain phishing dan malware di tingkat jaringan perangkat karyawan",
              "menjalankan kode serverless edge berbasis file-routing tepat di dalam proyek Pages",
              "menjalankan tugas latar belakang (seperti logging/analitik) setelah respons terkirim ke klien"
            ],
            "a": 1,
            "explain": "Gateway DNS Filtering berperan untuk memblokir domain phishing dan malware di tingkat jaringan perangkat karyawan."
          }
        ]
      },
      {
        "id": "cloudflare-13",
        "level": "Menengah",
        "title": "Durable Objects (State Konsisten)",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Cloudflare (Durable Objects (State Konsisten)), perintah atau konsep yang berfungsi untuk objek stateful berlokasi tunggal dengan konsistensi kuat untuk chat room, kolaborasi, dan rate limiter presisi adalah",
            "options": [
              "Durable Objects",
              "WebSocket Hibernation API",
              "msg.ack() / msg.retry()",
              "Cloudflare Vectorize"
            ],
            "a": 0,
            "explain": "Durable Objects digunakan untuk objek stateful berlokasi tunggal dengan konsistensi kuat untuk chat room, kolaborasi, dan rate limiter presisi."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Durable Objects (State Konsisten)), perintah atau konsep yang berfungsi untuk mendapatkan ID deterministik agar semua pengguna di ruang yang sama terhubung ke satu instance DO adalah",
            "options": [
              "Workers AI (env.AI.run)",
              "idFromName()",
              "URL Rewrite",
              ".dev.vars"
            ],
            "a": 1,
            "explain": "idFromName() digunakan untuk mendapatkan ID deterministik agar semua pengguna di ruang yang sama terhubung ke satu instance DO."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Durable Objects (State Konsisten)), perintah atau konsep yang berfungsi untuk menidurkan Durable Object saat koneksi WebSocket diam guna menghemat biaya durasi komputasi adalah",
            "options": [
              "Wrangler Secrets",
              "wrangler tail",
              "WebSocket Hibernation API",
              "Zero Handshake Penalty"
            ],
            "a": 2,
            "explain": "WebSocket Hibernation API digunakan untuk menidurkan Durable Object saat koneksi WebSocket diam guna menghemat biaya durasi komputasi."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Durable Objects (State Konsisten)), perintah atau konsep yang berfungsi untuk penyimpanan SQLite lokal berlatensi nol di dalam setiap instance Durable Object adalah",
            "options": [
              "Edge Query Caching",
              "step.waitForEvent()",
              "Cloudflare for SaaS",
              "SQLite-backed DO"
            ],
            "a": 3,
            "explain": "SQLite-backed DO digunakan untuk penyimpanan SQLite lokal berlatensi nol di dalam setiap instance Durable Object."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Durable Objects (State Konsisten)), perintah atau konsep yang berfungsi untuk menjadwalkan eksekusi metode alarm() di masa depan secara andal pada Durable Object adalah",
            "options": [
              "Alarms API",
              "Dynamic OG Tags",
              "Email Workers (email handler)",
              "Dynamic PDF Invoice"
            ],
            "a": 0,
            "explain": "Alarms API digunakan untuk menjadwalkan eksekusi metode alarm() di masa depan secara andal pada Durable Object."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Durable Objects` pada topik Durable Objects (State Konsisten) di Cloudflare?",
            "options": [
              "objek stateful berlokasi tunggal dengan konsistensi kuat untuk chat room, kolaborasi, dan rate limiter presisi",
              "memilih jalur jaringan internet paling lancar secara real-time menuju server origin",
              "melewatkan trafik domain melalui Cloudflare untuk caching, proteksi DDoS, dan TLS",
              "menandatangani respons DNS secara kriptografis untuk mencegah DNS spoofing"
            ],
            "a": 0,
            "explain": "Durable Objects berperan untuk objek stateful berlokasi tunggal dengan konsistensi kuat untuk chat room, kolaborasi, dan rate limiter presisi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `idFromName()` pada topik Durable Objects (State Konsisten) di Cloudflare?",
            "options": [
              "mengatur server penerima email serta verifikasi keamanan SPF, DKIM, dan DMARC",
              "mendapatkan ID deterministik agar semua pengguna di ruang yang sama terhubung ke satu instance DO",
              "memerintahkan browser agar selalu mengakses domain hanya melalui koneksi HTTPS",
              "membuat URL pratinjau unik otomatis untuk setiap branch dan pull request Git"
            ],
            "a": 1,
            "explain": "idFromName() berperan untuk mendapatkan ID deterministik agar semua pengguna di ruang yang sama terhubung ke satu instance DO."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `WebSocket Hibernation API` pada topik Durable Objects (State Konsisten) di Cloudflare?",
            "options": [
              "platform hosting JAMstack & fullstack terintegrasi Git dengan bandwidth tanpa batas",
              "alat resmi untuk pengembangan lokal, pengujian, dan deploy Workers & Pages",
              "menidurkan Durable Object saat koneksi WebSocket diam guna menghemat biaya durasi komputasi",
              "menghubungkan ID namespace KV di wrangler.toml ke properti objek env di Worker"
            ],
            "a": 2,
            "explain": "WebSocket Hibernation API berperan untuk menidurkan Durable Object saat koneksi WebSocket diam guna menghemat biaya durasi komputasi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `SQLite-backed DO` pada topik Durable Objects (State Konsisten) di Cloudflare?",
            "options": [
              "sifat replikasi KV di mana perubahan butuh beberapa detik menyebar merata ke semua edge",
              "penyimpanan objek kompatibel S3 tanpa biaya egress bandwidth keluar",
              "pengganti CAPTCHA ramah privasi untuk memverifikasi pengunjung manusia tanpa teka-teki rumit",
              "penyimpanan SQLite lokal berlatensi nol di dalam setiap instance Durable Object"
            ],
            "a": 3,
            "explain": "SQLite-backed DO berperan untuk penyimpanan SQLite lokal berlatensi nol di dalam setiap instance Durable Object."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Alarms API` pada topik Durable Objects (State Konsisten) di Cloudflare?",
            "options": [
              "menjadwalkan eksekusi metode alarm() di masa depan secara andal pada Durable Object",
              "membatasi lonjakan permintaan berulang pada endpoint sensitif seperti /login",
              "membuat URL HTTPS publik sementara untuk menguji server lokal localhost secara cepat",
              "objek stateful berlokasi tunggal dengan konsistensi kuat untuk chat room, kolaborasi, dan rate limiter presisi"
            ],
            "a": 0,
            "explain": "Alarms API berperan untuk menjadwalkan eksekusi metode alarm() di masa depan secara andal pada Durable Object."
          }
        ]
      },
      {
        "id": "cloudflare-14",
        "level": "Menengah",
        "title": "Cloudflare Queues (Antrean Asinkron)",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Cloudflare (Cloudflare Queues (Antrean Asinkron)), perintah atau konsep yang berfungsi untuk antrean pesan terkelola untuk memproses tugas berat secara asinkron di luar jalur respons HTTP adalah",
            "options": [
              "Polish & Mirage",
              "Cloudflare Hyperdrive",
              "step.sleep()",
              "Cloudflare Queues"
            ],
            "a": 3,
            "explain": "Cloudflare Queues digunakan untuk antrean pesan terkelola untuk memproses tugas berat secara asinkron di luar jalur respons HTTP."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Cloudflare Queues (Antrean Asinkron)), perintah atau konsep yang berfungsi untuk memasukkan pesan pekerjaan baru dari Producer Worker ke dalam antrean adalah",
            "options": [
              "env.QUEUE.send()",
              "step.do()",
              "A/B Testing di Edge",
              "Cloudflare Email Routing"
            ],
            "a": 0,
            "explain": "env.QUEUE.send() digunakan untuk memasukkan pesan pekerjaan baru dari Producer Worker ke dalam antrean."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Cloudflare Queues (Antrean Asinkron)), perintah atau konsep yang berfungsi untuk handler Worker yang memproses sekelompok pesan secara batch dengan dukungan retry otomatis adalah",
            "options": [
              "Apex Proxying",
              "queue(batch, env) Consumer",
              "Session Reuse",
              "Web Crypto API"
            ],
            "a": 1,
            "explain": "queue(batch, env) Consumer digunakan untuk handler Worker yang memproses sekelompok pesan secara batch dengan dukungan retry otomatis."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Cloudflare Queues (Antrean Asinkron)), perintah atau konsep yang berfungsi untuk antrean penampungan bagi pesan yang terus gagal setelah melewati batas percobaan ulang adalah",
            "options": [
              "workerd Runtime",
              "Leaked Credentials Check",
              "Dead Letter Queue (DLQ)",
              "HTTP/3 (QUIC)"
            ],
            "a": 2,
            "explain": "Dead Letter Queue (DLQ) digunakan untuk antrean penampungan bagi pesan yang terus gagal setelah melewati batas percobaan ulang."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Cloudflare Queues (Antrean Asinkron)), perintah atau konsep yang berfungsi untuk menandai pesan individual selesai atau meminta penjadwalan ulang saat kegagalan parsial adalah",
            "options": [
              "Early Hints (103)",
              "WAF + Turnstile + Rate Limit",
              "Origin Server",
              "msg.ack() / msg.retry()"
            ],
            "a": 3,
            "explain": "msg.ack() / msg.retry() digunakan untuk menandai pesan individual selesai atau meminta penjadwalan ulang saat kegagalan parsial."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Cloudflare Queues` pada topik Cloudflare Queues (Antrean Asinkron) di Cloudflare?",
            "options": [
              "lingkungan eksekusi ringan di Workers dengan cold-start mendekati 0 ms tanpa container berat",
              "menyimpan pasangan kunci-nilai dengan masa kedaluwarsa otomatis dalam detik",
              "memulihkan kondisi database D1 ke titik waktu menit tertentu dalam 30 hari terakhir",
              "antrean pesan terkelola untuk memproses tugas berat secara asinkron di luar jalur respons HTTP"
            ],
            "a": 3,
            "explain": "Cloudflare Queues berperan untuk antrean pesan terkelola untuk memproses tugas berat secara asinkron di luar jalur respons HTTP."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Cloudflare berikut agar dapat memasukkan pesan pekerjaan baru dari Producer Worker ke dalam antrean:",
            "code": "await env.JOBS.___({ userId: 42 });",
            "accept": [
              "send"
            ],
            "explain": "Gunakan send untuk memasukkan pesan pekerjaan baru dari Producer Worker ke dalam antrean."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `queue(batch, env) Consumer` pada topik Cloudflare Queues (Antrean Asinkron) di Cloudflare?",
            "options": [
              "menyembunyikan alamat IP asli server origin agar kebal dari serangan langsung",
              "handler Worker yang memproses sekelompok pesan secara batch dengan dukungan retry otomatis",
              "header token JWT bertanda tangan yang dapat diverifikasi backend untuk memastikan identitas user",
              "antrean pesan terkelola untuk memproses tugas berat secara asinkron di luar jalur respons HTTP"
            ],
            "a": 1,
            "explain": "queue(batch, env) Consumer berperan untuk handler Worker yang memproses sekelompok pesan secara batch dengan dukungan retry otomatis."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Dead Letter Queue (DLQ)` pada topik Cloudflare Queues (Antrean Asinkron) di Cloudflare?",
            "options": [
              "menjadwalkan eksekusi metode alarm() di masa depan secara andal pada Durable Object",
              "daftar ekspresi cron UTC di wrangler.toml untuk menjadwalkan eksekusi berkala",
              "antrean penampungan bagi pesan yang terus gagal setelah melewati batas percobaan ulang",
              "mengalirkan token jawaban LLM secara bertahap agar pengguna melihat teks langsung muncul"
            ],
            "a": 2,
            "explain": "Dead Letter Queue (DLQ) berperan untuk antrean penampungan bagi pesan yang terus gagal setelah melewati batas percobaan ulang."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `msg.ack() / msg.retry()` pada topik Cloudflare Queues (Antrean Asinkron) di Cloudflare?",
            "options": [
              "lapisan proxy untuk caching respons AI, rate-limiting, logging, dan fallback antar penyedia LLM",
              "menjalankan potongan JavaScript ultra-ringan di edge untuk modifikasi header/routing cepat",
              "memilih format gambar paling hemat bandwidth sesuai dukungan browser pengunjung",
              "menandai pesan individual selesai atau meminta penjadwalan ulang saat kegagalan parsial"
            ],
            "a": 3,
            "explain": "msg.ack() / msg.retry() berperan untuk menandai pesan individual selesai atau meminta penjadwalan ulang saat kegagalan parsial."
          }
        ]
      },
      {
        "id": "cloudflare-15",
        "level": "Menengah",
        "title": "Cron Triggers & Tugas Terjadwal",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Cloudflare (Cron Triggers & Tugas Terjadwal), perintah atau konsep yang berfungsi untuk handler Worker yang dieksekusi otomatis sesuai jadwal cron tanpa server selalu menyala adalah",
            "options": [
              "message.forward()",
              "compatibility_date",
              "scheduled(event, env, ctx)",
              "Page Shield"
            ],
            "a": 2,
            "explain": "scheduled(event, env, ctx) digunakan untuk handler Worker yang dieksekusi otomatis sesuai jadwal cron tanpa server selalu menyala."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Cron Triggers & Tugas Terjadwal), perintah atau konsep yang berfungsi untuk daftar ekspresi cron UTC di wrangler.toml untuk menjadwalkan eksekusi berkala adalah",
            "options": [
              "API Shield (Schema Validation)",
              "Environments ([env.staging])",
              "Workers + D1 + R2 + KV",
              "[triggers] crons"
            ],
            "a": 3,
            "explain": "[triggers] crons digunakan untuk daftar ekspresi cron UTC di wrangler.toml untuk menjadwalkan eksekusi berkala."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Cron Triggers & Tugas Terjadwal), perintah atau konsep yang berfungsi untuk menguji handler scheduled secara lokal lewat endpoint /__scheduled sebelum deploy adalah",
            "options": [
              "wrangler dev --test-scheduled",
              "Full (Strict) + Tunnel",
              "DNS Only (Grey Cloud)",
              "TTL Auto"
            ],
            "a": 0,
            "explain": "wrangler dev --test-scheduled digunakan untuk menguji handler scheduled secara lokal lewat endpoint /__scheduled sebelum deploy."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Cron Triggers & Tugas Terjadwal), perintah atau konsep yang berfungsi untuk merancang tugas terjadwal agar aman dijalankan ulang tanpa menduplikasi data adalah",
            "options": [
              "DNSSEC",
              "Idempotent Cron Job",
              "CF-Cache-Status: HIT",
              "Pages Functions (/functions)"
            ],
            "a": 1,
            "explain": "Idempotent Cron Job digunakan untuk merancang tugas terjadwal agar aman dijalankan ulang tanpa menduplikasi data."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Cron Triggers & Tugas Terjadwal), perintah atau konsep yang berfungsi untuk menjalankan Worker dekat dengan database backend alih-alih dekat user demi mengurangi round-trip adalah",
            "options": [
              "Preview Deployments",
              "wrangler.toml / wrangler.jsonc",
              "Smart Placement",
              "Cloudflare D1"
            ],
            "a": 2,
            "explain": "Smart Placement digunakan untuk menjalankan Worker dekat dengan database backend alih-alih dekat user demi mengurangi round-trip."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Cloudflare berikut agar dapat handler Worker yang dieksekusi otomatis sesuai jadwal cron tanpa server selalu menyala:",
            "code": "export default {\n  async ___(event, env, ctx) {}\n};",
            "accept": [
              "scheduled"
            ],
            "explain": "Gunakan scheduled untuk handler Worker yang dieksekusi otomatis sesuai jadwal cron tanpa server selalu menyala."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `[triggers] crons` pada topik Cron Triggers & Tugas Terjadwal di Cloudflare?",
            "options": [
              "menandai pesan individual selesai atau meminta penjadwalan ulang saat kegagalan parsial",
              "basis data vektor terdistribusi di edge untuk pencarian semantik dan aplikasi RAG",
              "mengarahkan rute tertentu ke host atau port origin berbeda tanpa mengubah DNS",
              "daftar ekspresi cron UTC di wrangler.toml untuk menjadwalkan eksekusi berkala"
            ],
            "a": 3,
            "explain": "[triggers] crons berperan untuk daftar ekspresi cron UTC di wrangler.toml untuk menjadwalkan eksekusi berkala."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `wrangler dev --test-scheduled` pada topik Cron Triggers & Tugas Terjadwal di Cloudflare?",
            "options": [
              "menguji handler scheduled secara lokal lewat endpoint /__scheduled sebelum deploy",
              "mengubah path permintaan secara transparan sebelum diteruskan ke server origin",
              "berkas lokal (di-gitignore) tempat menyimpan variabel rahasia saat menjalankan wrangler dev",
              "penyimpanan log terindeks bawaan di dashboard Cloudflare untuk menelusuri error historis"
            ],
            "a": 0,
            "explain": "wrangler dev --test-scheduled berperan untuk menguji handler scheduled secara lokal lewat endpoint /__scheduled sebelum deploy."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Idempotent Cron Job` pada topik Cron Triggers & Tugas Terjadwal di Cloudflare?",
            "options": [
              "memantau log real-time dan status HTTP dari Worker produksi langsung di terminal",
              "merancang tugas terjadwal agar aman dijalankan ulang tanpa menduplikasi data",
              "memangkas 7+ round-trip TCP/TLS ke database jauh menjadi satu koneksi pooled cepat",
              "melewati langkah yang sudah berhasil saat workflow dilanjutkan kembali setelah jeda"
            ],
            "a": 1,
            "explain": "Idempotent Cron Job berperan untuk merancang tugas terjadwal agar aman dijalankan ulang tanpa menduplikasi data."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Smart Placement` pada topik Cron Triggers & Tugas Terjadwal di Cloudflare?",
            "options": [
              "menunggu sinyal webhook atau persetujuan eksternal sebelum melanjutkan langkah berikutnya",
              "memungkinkan pelanggan aplikasi SaaS memasang domain kustom mereka dengan SSL otomatis",
              "menjalankan Worker dekat dengan database backend alih-alih dekat user demi mengurangi round-trip",
              "memantau laporan autentikasi email untuk mencegah pemalsuan domain (spoofing)"
            ],
            "a": 2,
            "explain": "Smart Placement berperan untuk menjalankan Worker dekat dengan database backend alih-alih dekat user demi mengurangi round-trip."
          }
        ]
      },
      {
        "id": "cloudflare-16",
        "level": "Menengah",
        "title": "Workers AI & Vectorize",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Cloudflare (Workers AI & Vectorize), perintah atau konsep yang berfungsi untuk menjalankan inferensi model LLM, embedding, dan visi di GPU edge global tanpa kelola server adalah",
            "options": [
              "Anycast Network",
              "Workers AI (env.AI.run)",
              "MX & TXT Record",
              "HSTS Header"
            ],
            "a": 1,
            "explain": "Workers AI (env.AI.run) digunakan untuk menjalankan inferensi model LLM, embedding, dan visi di GPU edge global tanpa kelola server."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Workers AI & Vectorize), perintah atau konsep yang berfungsi untuk basis data vektor terdistribusi di edge untuk pencarian semantik dan aplikasi RAG adalah",
            "options": [
              "Always Use HTTPS",
              "Cloudflare Pages",
              "Cloudflare Vectorize",
              "Wrangler CLI"
            ],
            "a": 2,
            "explain": "Cloudflare Vectorize digunakan untuk basis data vektor terdistribusi di edge untuk pencarian semantik dan aplikasi RAG."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Workers AI & Vectorize), perintah atau konsep yang berfungsi untuk lapisan proxy untuk caching respons AI, rate-limiting, logging, dan fallback antar penyedia LLM adalah",
            "options": [
              "export default { fetch(req, env, ctx) }",
              "Eventually Consistent",
              "Cloudflare R2",
              "AI Gateway"
            ],
            "a": 3,
            "explain": "AI Gateway digunakan untuk lapisan proxy untuk caching respons AI, rate-limiting, logging, dan fallback antar penyedia LLM."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Workers AI & Vectorize), perintah atau konsep yang berfungsi untuk mengalirkan token jawaban LLM secara bertahap agar pengguna melihat teks langsung muncul adalah",
            "options": [
              "Streaming SSE Response",
              "Time Travel D1",
              "Rate Limiting Rules",
              "Quick Tunnel (--url)"
            ],
            "a": 0,
            "explain": "Streaming SSE Response digunakan untuk mengalirkan token jawaban LLM secara bertahap agar pengguna melihat teks langsung muncul."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Workers AI & Vectorize), perintah atau konsep yang berfungsi untuk ukuran vektor numerik keluaran model embedding yang harus cocok dengan konfigurasi indeks Vectorize adalah",
            "options": [
              "Ingress Rules Tunnel",
              "Embedding Dimension",
              "Gateway DNS Filtering",
              "env.QUEUE.send()"
            ],
            "a": 1,
            "explain": "Embedding Dimension digunakan untuk ukuran vektor numerik keluaran model embedding yang harus cocok dengan konfigurasi indeks Vectorize."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Cloudflare berikut agar dapat menjalankan inferensi model LLM, embedding, dan visi di GPU edge global tanpa kelola server:",
            "code": "const res = await env.AI.___(\"@cf/meta/llama-3.1-8b-instruct\", { prompt });",
            "accept": [
              "run"
            ],
            "explain": "Gunakan run untuk menjalankan inferensi model LLM, embedding, dan visi di GPU edge global tanpa kelola server."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Cloudflare Vectorize` pada topik Workers AI & Vectorize di Cloudflare?",
            "options": [
              "mempercepat koneksi Workers ke database PostgreSQL/MySQL regional lewat global connection pooling",
              "menjeda eksekusi workflow selama menit, jam, atau hari tanpa memakan biaya CPU aktif",
              "basis data vektor terdistribusi di edge untuk pencarian semantik dan aplikasi RAG",
              "menyuntikkan Open Graph meta tag spesifik rute agar pratinjau tautan SPA terbaca crawler"
            ],
            "a": 2,
            "explain": "Cloudflare Vectorize berperan untuk basis data vektor terdistribusi di edge untuk pencarian semantik dan aplikasi RAG."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `AI Gateway` pada topik Workers AI & Vectorize di Cloudflare?",
            "options": [
              "membagi varian antarmuka pengguna berdasarkan cookie langsung di edge tanpa flicker klien",
              "meneruskan email domain kustom ke kotak masuk pribadi secara gratis dengan proteksi SPF/DKIM",
              "mengontrol halaman browser dari Worker memakai API otomatisasi yang sudah familier",
              "lapisan proxy untuk caching respons AI, rate-limiting, logging, dan fallback antar penyedia LLM"
            ],
            "a": 3,
            "explain": "AI Gateway berperan untuk lapisan proxy untuk caching respons AI, rate-limiting, logging, dan fallback antar penyedia LLM."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Streaming SSE Response` pada topik Workers AI & Vectorize di Cloudflare?",
            "options": [
              "mengalirkan token jawaban LLM secara bertahap agar pengguna melihat teks langsung muncul",
              "menggunakan ulang sesi browser terbuka antar request untuk menekan latensi peluncuran",
              "API kriptografi standar bawaan Workers (crypto.subtle) untuk signing JWT dan enkripsi AES",
              "mengelola catatan DNS, WAF, Workers, dan Zero Trust secara deklaratif dan tercatat di Git"
            ],
            "a": 0,
            "explain": "Streaming SSE Response berperan untuk mengalirkan token jawaban LLM secara bertahap agar pengguna melihat teks langsung muncul."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Embedding Dimension` pada topik Workers AI & Vectorize di Cloudflare?",
            "options": [
              "mendeteksi percobaan login memakai pasangan email/password yang pernah bocor di internet",
              "ukuran vektor numerik keluaran model embedding yang harus cocok dengan konfigurasi indeks Vectorize",
              "protokol transport berbasis UDP yang mempercepat koneksi ulang pada jaringan seluler tak stabil",
              "alur rilis Workers aman dengan pengujian Miniflare lokal dan peluncuran bertahap"
            ],
            "a": 1,
            "explain": "Embedding Dimension berperan untuk ukuran vektor numerik keluaran model embedding yang harus cocok dengan konfigurasi indeks Vectorize."
          }
        ]
      },
      {
        "id": "cloudflare-17",
        "level": "Menengah",
        "title": "Transform Rules, Redirects & Page Rules",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Cloudflare (Transform Rules, Redirects & Page Rules), perintah atau konsep yang berfungsi untuk mengalihkan URL dinamis atau domain lama ke domain baru langsung di edge tanpa membebani origin adalah",
            "options": [
              "Redirect Rules",
              "env.MY_KV.get()",
              "db.batch()",
              "Web Application Firewall (WAF)"
            ],
            "a": 0,
            "explain": "Redirect Rules digunakan untuk mengalihkan URL dinamis atau domain lama ke domain baru langsung di edge tanpa membebani origin."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Transform Rules, Redirects & Page Rules), perintah atau konsep yang berfungsi untuk menambahkan header keamanan seperti CSP dan Permissions-Policy ke setiap respons di edge adalah",
            "options": [
              "Public Custom Domain R2",
              "Response Header Transform",
              "Zero Public IP Exposure",
              "CF-Access-JWT-Assertion"
            ],
            "a": 1,
            "explain": "Response Header Transform digunakan untuk menambahkan header keamanan seperti CSP dan Permissions-Policy ke setiap respons di edge."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Transform Rules, Redirects & Page Rules), perintah atau konsep yang berfungsi untuk mengubah path permintaan secara transparan sebelum diteruskan ke server origin adalah",
            "options": [
              "Service Token",
              "Alarms API",
              "URL Rewrite",
              "[triggers] crons"
            ],
            "a": 2,
            "explain": "URL Rewrite digunakan untuk mengubah path permintaan secara transparan sebelum diteruskan ke server origin."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Transform Rules, Redirects & Page Rules), perintah atau konsep yang berfungsi untuk mengarahkan rute tertentu ke host atau port origin berbeda tanpa mengubah DNS adalah",
            "options": [
              "scheduled(event, env, ctx)",
              "AI Gateway",
              "Snippets",
              "Origin Rules"
            ],
            "a": 3,
            "explain": "Origin Rules digunakan untuk mengarahkan rute tertentu ke host atau port origin berbeda tanpa mengubah DNS."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Transform Rules, Redirects & Page Rules), perintah atau konsep yang berfungsi untuk menjalankan potongan JavaScript ultra-ringan di edge untuk modifikasi header/routing cepat adalah",
            "options": [
              "Snippets",
              "Origin Rules",
              "Image Transformations (/cdn-cgi/image)",
              "Analytics Engine"
            ],
            "a": 0,
            "explain": "Snippets digunakan untuk menjalankan potongan JavaScript ultra-ringan di edge untuk modifikasi header/routing cepat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Redirect Rules` pada topik Transform Rules, Redirects & Page Rules di Cloudflare?",
            "options": [
              "mengalihkan URL dinamis atau domain lama ke domain baru langsung di edge tanpa membebani origin",
              "menyisipkan ID tenant pelanggan langsung ke objek request.cf untuk routing multi-tenant cepat",
              "menjalankan Chromium headless di edge untuk screenshot, PDF, dan scraping terkelola",
              "mesin runtime Workers open-source berbasis V8 yang dioptimalkan untuk standar Web WinterCG"
            ],
            "a": 0,
            "explain": "Redirect Rules berperan untuk mengalihkan URL dinamis atau domain lama ke domain baru langsung di edge tanpa membebani origin."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Response Header Transform` pada topik Transform Rules, Redirects & Page Rules di Cloudflare?",
            "options": [
              "mengunci perilaku API runtime Workers pada tanggal rilis tertentu agar pembaruan tidak memecahkan kode lama",
              "menambahkan header keamanan seperti CSP dan Permissions-Policy ke setiap respons di edge",
              "memantau skrip pihak ketiga di browser pengguna untuk mendeteksi serangan supply-chain Magecart",
              "mengirim petunjuk preload CSS/font ke browser lebih awal sembari origin menyiapkan HTML"
            ],
            "a": 1,
            "explain": "Response Header Transform berperan untuk menambahkan header keamanan seperti CSP dan Permissions-Policy ke setiap respons di edge."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `URL Rewrite` pada topik Transform Rules, Redirects & Page Rules di Cloudflare?",
            "options": [
              "memisahkan binding KV/D1/R2 antara lingkungan staging dan produksi di satu wrangler.toml",
              "tumpukan fullstack edge global berlatensi rendah tanpa biaya egress bandwidth",
              "mengubah path permintaan secara transparan sebelum diteruskan ke server origin",
              "lokasi server edge global yang melayani aset dekat dengan pengguna akhir"
            ],
            "a": 2,
            "explain": "URL Rewrite berperan untuk mengubah path permintaan secara transparan sebelum diteruskan ke server origin."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Origin Rules` pada topik Transform Rules, Redirects & Page Rules di Cloudflare?",
            "options": [
              "menggunakan Cloudflare murni sebagai resolver DNS cepat tanpa memproksi trafik HTTP",
              "membiarkan Cloudflare mengatur masa hidup cache DNS secara optimal pada record terproksi",
              "aturan fleksibel untuk menentukan rute mana yang di-cache, dilewati (bypass), atau diubah TTL-nya",
              "mengarahkan rute tertentu ke host atau port origin berbeda tanpa mengubah DNS"
            ],
            "a": 3,
            "explain": "Origin Rules berperan untuk mengarahkan rute tertentu ke host atau port origin berbeda tanpa mengubah DNS."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Snippets` pada topik Transform Rules, Redirects & Page Rules di Cloudflare?",
            "options": [
              "menjalankan potongan JavaScript ultra-ringan di edge untuk modifikasi header/routing cepat",
              "header respons yang menandakan aset berhasil dilayani langsung dari cache edge Cloudflare",
              "menjalankan kode serverless edge berbasis file-routing tepat di dalam proyek Pages",
              "menjalankan tugas latar belakang (seperti logging/analitik) setelah respons terkirim ke klien"
            ],
            "a": 0,
            "explain": "Snippets berperan untuk menjalankan potongan JavaScript ultra-ringan di edge untuk modifikasi header/routing cepat."
          }
        ]
      },
      {
        "id": "cloudflare-18",
        "level": "Menengah",
        "title": "Service Bindings & Micro-Workers",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Cloudflare (Service Bindings & Micro-Workers), perintah atau konsep yang berfungsi untuk menghubungkan satu Worker memanggil Worker lain secara langsung di memori tanpa overhead jaringan publik adalah",
            "options": [
              "WebSocket Hibernation API",
              "msg.ack() / msg.retry()",
              "Cloudflare Vectorize",
              "Service Bindings"
            ],
            "a": 3,
            "explain": "Service Bindings digunakan untuk menghubungkan satu Worker memanggil Worker lain secara langsung di memori tanpa overhead jaringan publik."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Service Bindings & Micro-Workers), perintah atau konsep yang berfungsi untuk memanggil metode JavaScript terketik pada Worker lain secara langsung alih-alih membangun JSON HTTP manual adalah",
            "options": [
              "WorkerEntrypoint RPC",
              "Workers AI (env.AI.run)",
              "URL Rewrite",
              ".dev.vars"
            ],
            "a": 0,
            "explain": "WorkerEntrypoint RPC digunakan untuk memanggil metode JavaScript terketik pada Worker lain secara langsung alih-alih membangun JSON HTTP manual."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Service Bindings & Micro-Workers), perintah atau konsep yang berfungsi untuk menangkap aliran log console.log dan exception dari Worker produksi untuk dikirim ke SIEM adalah",
            "options": [
              "Wrangler Secrets",
              "Tail Workers",
              "wrangler tail",
              "Zero Handshake Penalty"
            ],
            "a": 1,
            "explain": "Tail Workers digunakan untuk menangkap aliran log console.log dan exception dari Worker produksi untuk dikirim ke SIEM."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Service Bindings & Micro-Workers), perintah atau konsep yang berfungsi untuk menyimpan API key terenkripsi di produksi memakai perintah npx wrangler secret put adalah",
            "options": [
              "Edge Query Caching",
              "step.waitForEvent()",
              "Wrangler Secrets",
              "Cloudflare for SaaS"
            ],
            "a": 2,
            "explain": "Wrangler Secrets digunakan untuk menyimpan API key terenkripsi di produksi memakai perintah npx wrangler secret put."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Service Bindings & Micro-Workers), perintah atau konsep yang berfungsi untuk berkas lokal (di-gitignore) tempat menyimpan variabel rahasia saat menjalankan wrangler dev adalah",
            "options": [
              "Dynamic OG Tags",
              "Email Workers (email handler)",
              "Dynamic PDF Invoice",
              ".dev.vars"
            ],
            "a": 3,
            "explain": ".dev.vars digunakan untuk berkas lokal (di-gitignore) tempat menyimpan variabel rahasia saat menjalankan wrangler dev."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Service Bindings` pada topik Service Bindings & Micro-Workers di Cloudflare?",
            "options": [
              "memilih jalur jaringan internet paling lancar secara real-time menuju server origin",
              "melewatkan trafik domain melalui Cloudflare untuk caching, proteksi DDoS, dan TLS",
              "menandatangani respons DNS secara kriptografis untuk mencegah DNS spoofing",
              "menghubungkan satu Worker memanggil Worker lain secara langsung di memori tanpa overhead jaringan publik"
            ],
            "a": 3,
            "explain": "Service Bindings berperan untuk menghubungkan satu Worker memanggil Worker lain secara langsung di memori tanpa overhead jaringan publik."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `WorkerEntrypoint RPC` pada topik Service Bindings & Micro-Workers di Cloudflare?",
            "options": [
              "memanggil metode JavaScript terketik pada Worker lain secara langsung alih-alih membangun JSON HTTP manual",
              "mengatur server penerima email serta verifikasi keamanan SPF, DKIM, dan DMARC",
              "memerintahkan browser agar selalu mengakses domain hanya melalui koneksi HTTPS",
              "membuat URL pratinjau unik otomatis untuk setiap branch dan pull request Git"
            ],
            "a": 0,
            "explain": "WorkerEntrypoint RPC berperan untuk memanggil metode JavaScript terketik pada Worker lain secara langsung alih-alih membangun JSON HTTP manual."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Tail Workers` pada topik Service Bindings & Micro-Workers di Cloudflare?",
            "options": [
              "platform hosting JAMstack & fullstack terintegrasi Git dengan bandwidth tanpa batas",
              "menangkap aliran log console.log dan exception dari Worker produksi untuk dikirim ke SIEM",
              "alat resmi untuk pengembangan lokal, pengujian, dan deploy Workers & Pages",
              "menghubungkan ID namespace KV di wrangler.toml ke properti objek env di Worker"
            ],
            "a": 1,
            "explain": "Tail Workers berperan untuk menangkap aliran log console.log dan exception dari Worker produksi untuk dikirim ke SIEM."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Cloudflare berikut agar dapat menyimpan API key terenkripsi di produksi memakai perintah npx wrangler secret put:",
            "code": "npx wrangler ___ put API_KEY",
            "accept": [
              "secret"
            ],
            "explain": "Gunakan secret untuk menyimpan API key terenkripsi di produksi memakai perintah npx wrangler secret put."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `.dev.vars` pada topik Service Bindings & Micro-Workers di Cloudflare?",
            "options": [
              "membatasi lonjakan permintaan berulang pada endpoint sensitif seperti /login",
              "membuat URL HTTPS publik sementara untuk menguji server lokal localhost secara cepat",
              "objek stateful berlokasi tunggal dengan konsistensi kuat untuk chat room, kolaborasi, dan rate limiter presisi",
              "berkas lokal (di-gitignore) tempat menyimpan variabel rahasia saat menjalankan wrangler dev"
            ],
            "a": 3,
            "explain": ".dev.vars berperan untuk berkas lokal (di-gitignore) tempat menyimpan variabel rahasia saat menjalankan wrangler dev."
          }
        ]
      },
      {
        "id": "cloudflare-19",
        "level": "Menengah",
        "title": "Cloudflare Images & Stream",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Cloudflare (Cloudflare Images & Stream), perintah atau konsep yang berfungsi untuk mengubah ukuran, mengompresi, dan mengonversi gambar ke WebP/AVIF otomatis di edge adalah",
            "options": [
              "Polish & Mirage",
              "Cloudflare Hyperdrive",
              "Image Transformations (/cdn-cgi/image)",
              "step.sleep()"
            ],
            "a": 2,
            "explain": "Image Transformations (/cdn-cgi/image) digunakan untuk mengubah ukuran, mengompresi, dan mengonversi gambar ke WebP/AVIF otomatis di edge."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Cloudflare Images & Stream), perintah atau konsep yang berfungsi untuk memilih format gambar paling hemat bandwidth sesuai dukungan browser pengunjung adalah",
            "options": [
              "step.do()",
              "A/B Testing di Edge",
              "Cloudflare Email Routing",
              "format=auto"
            ],
            "a": 3,
            "explain": "format=auto digunakan untuk memilih format gambar paling hemat bandwidth sesuai dukungan browser pengunjung."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Cloudflare Images & Stream), perintah atau konsep yang berfungsi untuk platform encoding, penyimpanan, dan pengiriman video adaptif HLS/DASH global adalah",
            "options": [
              "Cloudflare Stream",
              "Apex Proxying",
              "Session Reuse",
              "Web Crypto API"
            ],
            "a": 0,
            "explain": "Cloudflare Stream digunakan untuk platform encoding, penyimpanan, dan pengiriman video adaptif HLS/DASH global."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Cloudflare Images & Stream), perintah atau konsep yang berfungsi untuk optimasi kompresi gambar otomatis untuk mempercepat LCP pada jaringan seluler lambat adalah",
            "options": [
              "workerd Runtime",
              "Polish & Mirage",
              "Leaked Credentials Check",
              "HTTP/3 (QUIC)"
            ],
            "a": 1,
            "explain": "Polish & Mirage digunakan untuk optimasi kompresi gambar otomatis untuk mempercepat LCP pada jaringan seluler lambat."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Cloudflare Images & Stream), perintah atau konsep yang berfungsi untuk membatasi akses gambar privat hanya bagi pengguna yang memiliki tanda tangan valid adalah",
            "options": [
              "Early Hints (103)",
              "WAF + Turnstile + Rate Limit",
              "Signed Image URLs",
              "Origin Server"
            ],
            "a": 2,
            "explain": "Signed Image URLs digunakan untuk membatasi akses gambar privat hanya bagi pengguna yang memiliki tanda tangan valid."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Image Transformations (/cdn-cgi/image)` pada topik Cloudflare Images & Stream di Cloudflare?",
            "options": [
              "lingkungan eksekusi ringan di Workers dengan cold-start mendekati 0 ms tanpa container berat",
              "menyimpan pasangan kunci-nilai dengan masa kedaluwarsa otomatis dalam detik",
              "mengubah ukuran, mengompresi, dan mengonversi gambar ke WebP/AVIF otomatis di edge",
              "memulihkan kondisi database D1 ke titik waktu menit tertentu dalam 30 hari terakhir"
            ],
            "a": 2,
            "explain": "Image Transformations (/cdn-cgi/image) berperan untuk mengubah ukuran, mengompresi, dan mengonversi gambar ke WebP/AVIF otomatis di edge."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `format=auto` pada topik Cloudflare Images & Stream di Cloudflare?",
            "options": [
              "mengirim beberapa pernyataan SQL sekaligus dalam satu transaksi atomik D1",
              "menyaring pola serangan seperti SQLi, XSS, dan bot berbahaya sebelum mencapai origin",
              "memetakan beberapa subdomain ke layanan lokal berbeda melalui satu daemon cloudflared",
              "memilih format gambar paling hemat bandwidth sesuai dukungan browser pengunjung"
            ],
            "a": 3,
            "explain": "format=auto berperan untuk memilih format gambar paling hemat bandwidth sesuai dukungan browser pengunjung."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Cloudflare Stream` pada topik Cloudflare Images & Stream di Cloudflare?",
            "options": [
              "platform encoding, penyimpanan, dan pengiriman video adaptif HLS/DASH global",
              "menyembunyikan alamat IP asli server origin agar kebal dari serangan langsung",
              "header token JWT bertanda tangan yang dapat diverifikasi backend untuk memastikan identitas user",
              "antrean pesan terkelola untuk memproses tugas berat secara asinkron di luar jalur respons HTTP"
            ],
            "a": 0,
            "explain": "Cloudflare Stream berperan untuk platform encoding, penyimpanan, dan pengiriman video adaptif HLS/DASH global."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Polish & Mirage` pada topik Cloudflare Images & Stream di Cloudflare?",
            "options": [
              "menjadwalkan eksekusi metode alarm() di masa depan secara andal pada Durable Object",
              "optimasi kompresi gambar otomatis untuk mempercepat LCP pada jaringan seluler lambat",
              "daftar ekspresi cron UTC di wrangler.toml untuk menjadwalkan eksekusi berkala",
              "mengalirkan token jawaban LLM secara bertahap agar pengguna melihat teks langsung muncul"
            ],
            "a": 1,
            "explain": "Polish & Mirage berperan untuk optimasi kompresi gambar otomatis untuk mempercepat LCP pada jaringan seluler lambat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Signed Image URLs` pada topik Cloudflare Images & Stream di Cloudflare?",
            "options": [
              "lapisan proxy untuk caching respons AI, rate-limiting, logging, dan fallback antar penyedia LLM",
              "menjalankan potongan JavaScript ultra-ringan di edge untuk modifikasi header/routing cepat",
              "membatasi akses gambar privat hanya bagi pengguna yang memiliki tanda tangan valid",
              "memilih format gambar paling hemat bandwidth sesuai dukungan browser pengunjung"
            ],
            "a": 2,
            "explain": "Signed Image URLs berperan untuk membatasi akses gambar privat hanya bagi pengguna yang memiliki tanda tangan valid."
          }
        ]
      },
      {
        "id": "cloudflare-20",
        "level": "Menengah",
        "title": "Observabilitas & Debugging Workers",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Cloudflare (Observabilitas & Debugging Workers), perintah atau konsep yang berfungsi untuk memantau log real-time dan status HTTP dari Worker produksi langsung di terminal adalah",
            "options": [
              "message.forward()",
              "wrangler tail",
              "compatibility_date",
              "Page Shield"
            ],
            "a": 1,
            "explain": "wrangler tail digunakan untuk memantau log real-time dan status HTTP dari Worker produksi langsung di terminal."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Observabilitas & Debugging Workers), perintah atau konsep yang berfungsi untuk penyimpanan log terindeks bawaan di dashboard Cloudflare untuk menelusuri error historis adalah",
            "options": [
              "API Shield (Schema Validation)",
              "Environments ([env.staging])",
              "Workers Logs",
              "Workers + D1 + R2 + KV"
            ],
            "a": 2,
            "explain": "Workers Logs digunakan untuk penyimpanan log terindeks bawaan di dashboard Cloudflare untuk menelusuri error historis."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Observabilitas & Debugging Workers), perintah atau konsep yang berfungsi untuk menyimpan data titik metrik bervolume sangat tinggi dari Worker dengan query SQL adalah",
            "options": [
              "Full (Strict) + Tunnel",
              "DNS Only (Grey Cloud)",
              "TTL Auto",
              "Analytics Engine"
            ],
            "a": 3,
            "explain": "Analytics Engine digunakan untuk menyimpan data titik metrik bervolume sangat tinggi dari Worker dengan query SQL."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Observabilitas & Debugging Workers), perintah atau konsep yang berfungsi untuk simulator lokal akurat yang dipakai wrangler dev untuk meniru KV, D1, R2, dan Queues offline adalah",
            "options": [
              "Miniflare",
              "DNSSEC",
              "CF-Cache-Status: HIT",
              "Pages Functions (/functions)"
            ],
            "a": 0,
            "explain": "Miniflare digunakan untuk simulator lokal akurat yang dipakai wrangler dev untuk meniru KV, D1, R2, dan Queues offline."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Observabilitas & Debugging Workers), perintah atau konsep yang berfungsi untuk menjalankan unit dan integration test langsung di dalam runtime workerd asli adalah",
            "options": [
              "Preview Deployments",
              "Vitest Pool Workers",
              "wrangler.toml / wrangler.jsonc",
              "Cloudflare D1"
            ],
            "a": 1,
            "explain": "Vitest Pool Workers digunakan untuk menjalankan unit dan integration test langsung di dalam runtime workerd asli."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Cloudflare berikut agar dapat memantau log real-time dan status HTTP dari Worker produksi langsung di terminal:",
            "code": "npx wrangler ___",
            "accept": [
              "tail"
            ],
            "explain": "Gunakan tail untuk memantau log real-time dan status HTTP dari Worker produksi langsung di terminal."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Workers Logs` pada topik Observabilitas & Debugging Workers di Cloudflare?",
            "options": [
              "menandai pesan individual selesai atau meminta penjadwalan ulang saat kegagalan parsial",
              "basis data vektor terdistribusi di edge untuk pencarian semantik dan aplikasi RAG",
              "penyimpanan log terindeks bawaan di dashboard Cloudflare untuk menelusuri error historis",
              "mengarahkan rute tertentu ke host atau port origin berbeda tanpa mengubah DNS"
            ],
            "a": 2,
            "explain": "Workers Logs berperan untuk penyimpanan log terindeks bawaan di dashboard Cloudflare untuk menelusuri error historis."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Analytics Engine` pada topik Observabilitas & Debugging Workers di Cloudflare?",
            "options": [
              "mengubah path permintaan secara transparan sebelum diteruskan ke server origin",
              "berkas lokal (di-gitignore) tempat menyimpan variabel rahasia saat menjalankan wrangler dev",
              "penyimpanan log terindeks bawaan di dashboard Cloudflare untuk menelusuri error historis",
              "menyimpan data titik metrik bervolume sangat tinggi dari Worker dengan query SQL"
            ],
            "a": 3,
            "explain": "Analytics Engine berperan untuk menyimpan data titik metrik bervolume sangat tinggi dari Worker dengan query SQL."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Miniflare` pada topik Observabilitas & Debugging Workers di Cloudflare?",
            "options": [
              "simulator lokal akurat yang dipakai wrangler dev untuk meniru KV, D1, R2, dan Queues offline",
              "memantau log real-time dan status HTTP dari Worker produksi langsung di terminal",
              "memangkas 7+ round-trip TCP/TLS ke database jauh menjadi satu koneksi pooled cepat",
              "melewati langkah yang sudah berhasil saat workflow dilanjutkan kembali setelah jeda"
            ],
            "a": 0,
            "explain": "Miniflare berperan untuk simulator lokal akurat yang dipakai wrangler dev untuk meniru KV, D1, R2, dan Queues offline."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Vitest Pool Workers` pada topik Observabilitas & Debugging Workers di Cloudflare?",
            "options": [
              "menunggu sinyal webhook atau persetujuan eksternal sebelum melanjutkan langkah berikutnya",
              "menjalankan unit dan integration test langsung di dalam runtime workerd asli",
              "memungkinkan pelanggan aplikasi SaaS memasang domain kustom mereka dengan SSL otomatis",
              "memantau laporan autentikasi email untuk mencegah pemalsuan domain (spoofing)"
            ],
            "a": 1,
            "explain": "Vitest Pool Workers berperan untuk menjalankan unit dan integration test langsung di dalam runtime workerd asli."
          }
        ]
      },
      {
        "id": "cloudflare-21",
        "level": "Advance",
        "title": "Hyperdrive (Akselerasi PostgreSQL/MySQL)",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Cloudflare (Hyperdrive (Akselerasi PostgreSQL/MySQL)), perintah atau konsep yang berfungsi untuk mempercepat koneksi Workers ke database PostgreSQL/MySQL regional lewat global connection pooling adalah",
            "options": [
              "Cloudflare Hyperdrive",
              "Anycast Network",
              "MX & TXT Record",
              "HSTS Header"
            ],
            "a": 0,
            "explain": "Cloudflare Hyperdrive digunakan untuk mempercepat koneksi Workers ke database PostgreSQL/MySQL regional lewat global connection pooling."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Hyperdrive (Akselerasi PostgreSQL/MySQL)), perintah atau konsep yang berfungsi untuk meng-cache hasil query SELECT yang sering dibaca di dekat pengguna secara otomatis adalah",
            "options": [
              "Always Use HTTPS",
              "Edge Query Caching",
              "Cloudflare Pages",
              "Wrangler CLI"
            ],
            "a": 1,
            "explain": "Edge Query Caching digunakan untuk meng-cache hasil query SELECT yang sering dibaca di dekat pengguna secara otomatis."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Hyperdrive (Akselerasi PostgreSQL/MySQL)), perintah atau konsep yang berfungsi untuk memangkas 7+ round-trip TCP/TLS ke database jauh menjadi satu koneksi pooled cepat adalah",
            "options": [
              "export default { fetch(req, env, ctx) }",
              "Eventually Consistent",
              "Zero Handshake Penalty",
              "Cloudflare R2"
            ],
            "a": 2,
            "explain": "Zero Handshake Penalty digunakan untuk memangkas 7+ round-trip TCP/TLS ke database jauh menjadi satu koneksi pooled cepat."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Hyperdrive (Akselerasi PostgreSQL/MySQL)), perintah atau konsep yang berfungsi untuk memastikan query mutasi INSERT/UPDATE tidak pernah di-cache dan langsung ke database utama adalah",
            "options": [
              "Time Travel D1",
              "Rate Limiting Rules",
              "Quick Tunnel (--url)",
              "Read-After-Write Safety"
            ],
            "a": 3,
            "explain": "Read-After-Write Safety digunakan untuk memastikan query mutasi INSERT/UPDATE tidak pernah di-cache dan langsung ke database utama."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Hyperdrive (Akselerasi PostgreSQL/MySQL)), perintah atau konsep yang berfungsi untuk menyediakan string koneksi lokal terakselerasi yang langsung dipakai driver pg atau postgres.js adalah",
            "options": [
              "env.HYPERDRIVE.connectionString",
              "Ingress Rules Tunnel",
              "Gateway DNS Filtering",
              "env.QUEUE.send()"
            ],
            "a": 0,
            "explain": "env.HYPERDRIVE.connectionString digunakan untuk menyediakan string koneksi lokal terakselerasi yang langsung dipakai driver pg atau postgres.js."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Cloudflare Hyperdrive` pada topik Hyperdrive (Akselerasi PostgreSQL/MySQL) di Cloudflare?",
            "options": [
              "mempercepat koneksi Workers ke database PostgreSQL/MySQL regional lewat global connection pooling",
              "menangkap aliran log console.log dan exception dari Worker produksi untuk dikirim ke SIEM",
              "membatasi akses gambar privat hanya bagi pengguna yang memiliki tanda tangan valid",
              "meng-cache hasil query SELECT yang sering dibaca di dekat pengguna secara otomatis"
            ],
            "a": 0,
            "explain": "Cloudflare Hyperdrive berperan untuk mempercepat koneksi Workers ke database PostgreSQL/MySQL regional lewat global connection pooling."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Edge Query Caching` pada topik Hyperdrive (Akselerasi PostgreSQL/MySQL) di Cloudflare?",
            "options": [
              "mempercepat koneksi Workers ke database PostgreSQL/MySQL regional lewat global connection pooling",
              "meng-cache hasil query SELECT yang sering dibaca di dekat pengguna secara otomatis",
              "menjeda eksekusi workflow selama menit, jam, atau hari tanpa memakan biaya CPU aktif",
              "menyuntikkan Open Graph meta tag spesifik rute agar pratinjau tautan SPA terbaca crawler"
            ],
            "a": 1,
            "explain": "Edge Query Caching berperan untuk meng-cache hasil query SELECT yang sering dibaca di dekat pengguna secara otomatis."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Zero Handshake Penalty` pada topik Hyperdrive (Akselerasi PostgreSQL/MySQL) di Cloudflare?",
            "options": [
              "membagi varian antarmuka pengguna berdasarkan cookie langsung di edge tanpa flicker klien",
              "meneruskan email domain kustom ke kotak masuk pribadi secara gratis dengan proteksi SPF/DKIM",
              "memangkas 7+ round-trip TCP/TLS ke database jauh menjadi satu koneksi pooled cepat",
              "mengontrol halaman browser dari Worker memakai API otomatisasi yang sudah familier"
            ],
            "a": 2,
            "explain": "Zero Handshake Penalty berperan untuk memangkas 7+ round-trip TCP/TLS ke database jauh menjadi satu koneksi pooled cepat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Read-After-Write Safety` pada topik Hyperdrive (Akselerasi PostgreSQL/MySQL) di Cloudflare?",
            "options": [
              "menggunakan ulang sesi browser terbuka antar request untuk menekan latensi peluncuran",
              "API kriptografi standar bawaan Workers (crypto.subtle) untuk signing JWT dan enkripsi AES",
              "mengelola catatan DNS, WAF, Workers, dan Zero Trust secara deklaratif dan tercatat di Git",
              "memastikan query mutasi INSERT/UPDATE tidak pernah di-cache dan langsung ke database utama"
            ],
            "a": 3,
            "explain": "Read-After-Write Safety berperan untuk memastikan query mutasi INSERT/UPDATE tidak pernah di-cache dan langsung ke database utama."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `env.HYPERDRIVE.connectionString` pada topik Hyperdrive (Akselerasi PostgreSQL/MySQL) di Cloudflare?",
            "options": [
              "menyediakan string koneksi lokal terakselerasi yang langsung dipakai driver pg atau postgres.js",
              "mendeteksi percobaan login memakai pasangan email/password yang pernah bocor di internet",
              "protokol transport berbasis UDP yang mempercepat koneksi ulang pada jaringan seluler tak stabil",
              "alur rilis Workers aman dengan pengujian Miniflare lokal dan peluncuran bertahap"
            ],
            "a": 0,
            "explain": "env.HYPERDRIVE.connectionString berperan untuk menyediakan string koneksi lokal terakselerasi yang langsung dipakai driver pg atau postgres.js."
          }
        ]
      },
      {
        "id": "cloudflare-22",
        "level": "Advance",
        "title": "Cloudflare Workflows (Durable Execution)",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Cloudflare (Cloudflare Workflows (Durable Execution)), perintah atau konsep yang berfungsi untuk menjalankan alur kerja multi-langkah tahan kegagalan yang dapat tertidur berhari-hari dan lanjut otomatis adalah",
            "options": [
              "env.MY_KV.get()",
              "db.batch()",
              "Web Application Firewall (WAF)",
              "Cloudflare Workflows"
            ],
            "a": 3,
            "explain": "Cloudflare Workflows digunakan untuk menjalankan alur kerja multi-langkah tahan kegagalan yang dapat tertidur berhari-hari dan lanjut otomatis."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Cloudflare Workflows (Durable Execution)), perintah atau konsep yang berfungsi untuk membungkus satu unit pekerjaan idempoten dengan retry otomatis dan penyimpanan hasil state adalah",
            "options": [
              "step.do()",
              "Public Custom Domain R2",
              "Zero Public IP Exposure",
              "CF-Access-JWT-Assertion"
            ],
            "a": 0,
            "explain": "step.do() digunakan untuk membungkus satu unit pekerjaan idempoten dengan retry otomatis dan penyimpanan hasil state."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Cloudflare Workflows (Durable Execution)), perintah atau konsep yang berfungsi untuk menjeda eksekusi workflow selama menit, jam, atau hari tanpa memakan biaya CPU aktif adalah",
            "options": [
              "Service Token",
              "step.sleep()",
              "Alarms API",
              "[triggers] crons"
            ],
            "a": 1,
            "explain": "step.sleep() digunakan untuk menjeda eksekusi workflow selama menit, jam, atau hari tanpa memakan biaya CPU aktif."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Cloudflare Workflows (Durable Execution)), perintah atau konsep yang berfungsi untuk menunggu sinyal webhook atau persetujuan eksternal sebelum melanjutkan langkah berikutnya adalah",
            "options": [
              "scheduled(event, env, ctx)",
              "AI Gateway",
              "step.waitForEvent()",
              "Snippets"
            ],
            "a": 2,
            "explain": "step.waitForEvent() digunakan untuk menunggu sinyal webhook atau persetujuan eksternal sebelum melanjutkan langkah berikutnya."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Cloudflare Workflows (Durable Execution)), perintah atau konsep yang berfungsi untuk melewati langkah yang sudah berhasil saat workflow dilanjutkan kembali setelah jeda adalah",
            "options": [
              "Origin Rules",
              "Image Transformations (/cdn-cgi/image)",
              "Analytics Engine",
              "Deterministic Replay"
            ],
            "a": 3,
            "explain": "Deterministic Replay digunakan untuk melewati langkah yang sudah berhasil saat workflow dilanjutkan kembali setelah jeda."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Cloudflare Workflows` pada topik Cloudflare Workflows (Durable Execution) di Cloudflare?",
            "options": [
              "menyisipkan ID tenant pelanggan langsung ke objek request.cf untuk routing multi-tenant cepat",
              "menjalankan Chromium headless di edge untuk screenshot, PDF, dan scraping terkelola",
              "mesin runtime Workers open-source berbasis V8 yang dioptimalkan untuk standar Web WinterCG",
              "menjalankan alur kerja multi-langkah tahan kegagalan yang dapat tertidur berhari-hari dan lanjut otomatis"
            ],
            "a": 3,
            "explain": "Cloudflare Workflows berperan untuk menjalankan alur kerja multi-langkah tahan kegagalan yang dapat tertidur berhari-hari dan lanjut otomatis."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `step.do()` pada topik Cloudflare Workflows (Durable Execution) di Cloudflare?",
            "options": [
              "membungkus satu unit pekerjaan idempoten dengan retry otomatis dan penyimpanan hasil state",
              "mengunci perilaku API runtime Workers pada tanggal rilis tertentu agar pembaruan tidak memecahkan kode lama",
              "memantau skrip pihak ketiga di browser pengguna untuk mendeteksi serangan supply-chain Magecart",
              "mengirim petunjuk preload CSS/font ke browser lebih awal sembari origin menyiapkan HTML"
            ],
            "a": 0,
            "explain": "step.do() berperan untuk membungkus satu unit pekerjaan idempoten dengan retry otomatis dan penyimpanan hasil state."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `step.sleep()` pada topik Cloudflare Workflows (Durable Execution) di Cloudflare?",
            "options": [
              "memisahkan binding KV/D1/R2 antara lingkungan staging dan produksi di satu wrangler.toml",
              "menjeda eksekusi workflow selama menit, jam, atau hari tanpa memakan biaya CPU aktif",
              "tumpukan fullstack edge global berlatensi rendah tanpa biaya egress bandwidth",
              "lokasi server edge global yang melayani aset dekat dengan pengguna akhir"
            ],
            "a": 1,
            "explain": "step.sleep() berperan untuk menjeda eksekusi workflow selama menit, jam, atau hari tanpa memakan biaya CPU aktif."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `step.waitForEvent()` pada topik Cloudflare Workflows (Durable Execution) di Cloudflare?",
            "options": [
              "menggunakan Cloudflare murni sebagai resolver DNS cepat tanpa memproksi trafik HTTP",
              "membiarkan Cloudflare mengatur masa hidup cache DNS secara optimal pada record terproksi",
              "menunggu sinyal webhook atau persetujuan eksternal sebelum melanjutkan langkah berikutnya",
              "aturan fleksibel untuk menentukan rute mana yang di-cache, dilewati (bypass), atau diubah TTL-nya"
            ],
            "a": 2,
            "explain": "step.waitForEvent() berperan untuk menunggu sinyal webhook atau persetujuan eksternal sebelum melanjutkan langkah berikutnya."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Deterministic Replay` pada topik Cloudflare Workflows (Durable Execution) di Cloudflare?",
            "options": [
              "header respons yang menandakan aset berhasil dilayani langsung dari cache edge Cloudflare",
              "menjalankan kode serverless edge berbasis file-routing tepat di dalam proyek Pages",
              "menjalankan tugas latar belakang (seperti logging/analitik) setelah respons terkirim ke klien",
              "melewati langkah yang sudah berhasil saat workflow dilanjutkan kembali setelah jeda"
            ],
            "a": 3,
            "explain": "Deterministic Replay berperan untuk melewati langkah yang sudah berhasil saat workflow dilanjutkan kembali setelah jeda."
          }
        ]
      },
      {
        "id": "cloudflare-23",
        "level": "Advance",
        "title": "HTMLRewriter (Streaming HTML di Edge)",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Cloudflare (HTMLRewriter (Streaming HTML di Edge)), perintah atau konsep yang berfungsi untuk memodifikasi DOM HTML secara streaming di edge untuk injeksi meta tag SEO atau personalisasi cepat adalah",
            "options": [
              "WebSocket Hibernation API",
              "msg.ack() / msg.retry()",
              "HTMLRewriter",
              "Cloudflare Vectorize"
            ],
            "a": 2,
            "explain": "HTMLRewriter digunakan untuk memodifikasi DOM HTML secara streaming di edge untuk injeksi meta tag SEO atau personalisasi cepat."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (HTMLRewriter (Streaming HTML di Edge)), perintah atau konsep yang berfungsi untuk mengubah atribut, teks, atau menyisipkan konten pada elemen yang cocok dengan CSS selector adalah",
            "options": [
              "Workers AI (env.AI.run)",
              "URL Rewrite",
              ".dev.vars",
              "element(el) handler"
            ],
            "a": 3,
            "explain": "element(el) handler digunakan untuk mengubah atribut, teks, atau menyisipkan konten pada elemen yang cocok dengan CSS selector."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (HTMLRewriter (Streaming HTML di Edge)), perintah atau konsep yang berfungsi untuk memproses HTML potongan demi potongan tanpa memuat seluruh halaman ke RAM Worker adalah",
            "options": [
              "Streaming Zero-Buffer",
              "Wrangler Secrets",
              "wrangler tail",
              "Zero Handshake Penalty"
            ],
            "a": 0,
            "explain": "Streaming Zero-Buffer digunakan untuk memproses HTML potongan demi potongan tanpa memuat seluruh halaman ke RAM Worker."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (HTMLRewriter (Streaming HTML di Edge)), perintah atau konsep yang berfungsi untuk membagi varian antarmuka pengguna berdasarkan cookie langsung di edge tanpa flicker klien adalah",
            "options": [
              "Edge Query Caching",
              "A/B Testing di Edge",
              "step.waitForEvent()",
              "Cloudflare for SaaS"
            ],
            "a": 1,
            "explain": "A/B Testing di Edge digunakan untuk membagi varian antarmuka pengguna berdasarkan cookie langsung di edge tanpa flicker klien."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (HTMLRewriter (Streaming HTML di Edge)), perintah atau konsep yang berfungsi untuk menyuntikkan Open Graph meta tag spesifik rute agar pratinjau tautan SPA terbaca crawler adalah",
            "options": [
              "Email Workers (email handler)",
              "Dynamic PDF Invoice",
              "Dynamic OG Tags",
              "Authenticated Origin Pulls (mTLS)"
            ],
            "a": 2,
            "explain": "Dynamic OG Tags digunakan untuk menyuntikkan Open Graph meta tag spesifik rute agar pratinjau tautan SPA terbaca crawler."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `HTMLRewriter` pada topik HTMLRewriter (Streaming HTML di Edge) di Cloudflare?",
            "options": [
              "memilih jalur jaringan internet paling lancar secara real-time menuju server origin",
              "melewatkan trafik domain melalui Cloudflare untuk caching, proteksi DDoS, dan TLS",
              "memodifikasi DOM HTML secara streaming di edge untuk injeksi meta tag SEO atau personalisasi cepat",
              "menandatangani respons DNS secara kriptografis untuk mencegah DNS spoofing"
            ],
            "a": 2,
            "explain": "HTMLRewriter berperan untuk memodifikasi DOM HTML secara streaming di edge untuk injeksi meta tag SEO atau personalisasi cepat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `element(el) handler` pada topik HTMLRewriter (Streaming HTML di Edge) di Cloudflare?",
            "options": [
              "mengatur server penerima email serta verifikasi keamanan SPF, DKIM, dan DMARC",
              "memerintahkan browser agar selalu mengakses domain hanya melalui koneksi HTTPS",
              "membuat URL pratinjau unik otomatis untuk setiap branch dan pull request Git",
              "mengubah atribut, teks, atau menyisipkan konten pada elemen yang cocok dengan CSS selector"
            ],
            "a": 3,
            "explain": "element(el) handler berperan untuk mengubah atribut, teks, atau menyisipkan konten pada elemen yang cocok dengan CSS selector."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Streaming Zero-Buffer` pada topik HTMLRewriter (Streaming HTML di Edge) di Cloudflare?",
            "options": [
              "memproses HTML potongan demi potongan tanpa memuat seluruh halaman ke RAM Worker",
              "platform hosting JAMstack & fullstack terintegrasi Git dengan bandwidth tanpa batas",
              "alat resmi untuk pengembangan lokal, pengujian, dan deploy Workers & Pages",
              "menghubungkan ID namespace KV di wrangler.toml ke properti objek env di Worker"
            ],
            "a": 0,
            "explain": "Streaming Zero-Buffer berperan untuk memproses HTML potongan demi potongan tanpa memuat seluruh halaman ke RAM Worker."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `A/B Testing di Edge` pada topik HTMLRewriter (Streaming HTML di Edge) di Cloudflare?",
            "options": [
              "sifat replikasi KV di mana perubahan butuh beberapa detik menyebar merata ke semua edge",
              "membagi varian antarmuka pengguna berdasarkan cookie langsung di edge tanpa flicker klien",
              "penyimpanan objek kompatibel S3 tanpa biaya egress bandwidth keluar",
              "pengganti CAPTCHA ramah privasi untuk memverifikasi pengunjung manusia tanpa teka-teki rumit"
            ],
            "a": 1,
            "explain": "A/B Testing di Edge berperan untuk membagi varian antarmuka pengguna berdasarkan cookie langsung di edge tanpa flicker klien."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Dynamic OG Tags` pada topik HTMLRewriter (Streaming HTML di Edge) di Cloudflare?",
            "options": [
              "membatasi lonjakan permintaan berulang pada endpoint sensitif seperti /login",
              "membuat URL HTTPS publik sementara untuk menguji server lokal localhost secara cepat",
              "menyuntikkan Open Graph meta tag spesifik rute agar pratinjau tautan SPA terbaca crawler",
              "objek stateful berlokasi tunggal dengan konsistensi kuat untuk chat room, kolaborasi, dan rate limiter presisi"
            ],
            "a": 2,
            "explain": "Dynamic OG Tags berperan untuk menyuntikkan Open Graph meta tag spesifik rute agar pratinjau tautan SPA terbaca crawler."
          }
        ]
      },
      {
        "id": "cloudflare-24",
        "level": "Advance",
        "title": "Custom Hostnames (Cloudflare for SaaS)",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Cloudflare (Custom Hostnames (Cloudflare for SaaS)), perintah atau konsep yang berfungsi untuk memungkinkan pelanggan aplikasi SaaS memasang domain kustom mereka dengan SSL otomatis adalah",
            "options": [
              "Polish & Mirage",
              "Cloudflare for SaaS",
              "Cloudflare Hyperdrive",
              "step.sleep()"
            ],
            "a": 1,
            "explain": "Cloudflare for SaaS digunakan untuk memungkinkan pelanggan aplikasi SaaS memasang domain kustom mereka dengan SSL otomatis."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Custom Hostnames (Cloudflare for SaaS)), perintah atau konsep yang berfungsi untuk server origin pusat tujuan seluruh trafik domain kustom pelanggan adalah",
            "options": [
              "step.do()",
              "A/B Testing di Edge",
              "Fallback Origin",
              "Cloudflare Email Routing"
            ],
            "a": 2,
            "explain": "Fallback Origin digunakan untuk server origin pusat tujuan seluruh trafik domain kustom pelanggan."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Custom Hostnames (Cloudflare for SaaS)), perintah atau konsep yang berfungsi untuk verifikasi kepemilikan domain pelanggan lewat TXT/HTTP sebelum sertifikat TLS diterbitkan adalah",
            "options": [
              "Apex Proxying",
              "Session Reuse",
              "Web Crypto API",
              "DCV (Domain Control Validation)"
            ],
            "a": 3,
            "explain": "DCV (Domain Control Validation) digunakan untuk verifikasi kepemilikan domain pelanggan lewat TXT/HTTP sebelum sertifikat TLS diterbitkan."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Custom Hostnames (Cloudflare for SaaS)), perintah atau konsep yang berfungsi untuk menyisipkan ID tenant pelanggan langsung ke objek request.cf untuk routing multi-tenant cepat adalah",
            "options": [
              "Custom Metadata Hostname",
              "workerd Runtime",
              "Leaked Credentials Check",
              "HTTP/3 (QUIC)"
            ],
            "a": 0,
            "explain": "Custom Metadata Hostname digunakan untuk menyisipkan ID tenant pelanggan langsung ke objek request.cf untuk routing multi-tenant cepat."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Custom Hostnames (Cloudflare for SaaS)), perintah atau konsep yang berfungsi untuk dukungan pemetaan domain akar pelanggan ke aplikasi SaaS tanpa repot mengelola IP statis adalah",
            "options": [
              "Early Hints (103)",
              "Apex Proxying",
              "WAF + Turnstile + Rate Limit",
              "Origin Server"
            ],
            "a": 1,
            "explain": "Apex Proxying digunakan untuk dukungan pemetaan domain akar pelanggan ke aplikasi SaaS tanpa repot mengelola IP statis."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Cloudflare for SaaS` pada topik Custom Hostnames (Cloudflare for SaaS) di Cloudflare?",
            "options": [
              "lingkungan eksekusi ringan di Workers dengan cold-start mendekati 0 ms tanpa container berat",
              "memungkinkan pelanggan aplikasi SaaS memasang domain kustom mereka dengan SSL otomatis",
              "menyimpan pasangan kunci-nilai dengan masa kedaluwarsa otomatis dalam detik",
              "memulihkan kondisi database D1 ke titik waktu menit tertentu dalam 30 hari terakhir"
            ],
            "a": 1,
            "explain": "Cloudflare for SaaS berperan untuk memungkinkan pelanggan aplikasi SaaS memasang domain kustom mereka dengan SSL otomatis."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Fallback Origin` pada topik Custom Hostnames (Cloudflare for SaaS) di Cloudflare?",
            "options": [
              "mengirim beberapa pernyataan SQL sekaligus dalam satu transaksi atomik D1",
              "menyaring pola serangan seperti SQLi, XSS, dan bot berbahaya sebelum mencapai origin",
              "server origin pusat tujuan seluruh trafik domain kustom pelanggan",
              "memetakan beberapa subdomain ke layanan lokal berbeda melalui satu daemon cloudflared"
            ],
            "a": 2,
            "explain": "Fallback Origin berperan untuk server origin pusat tujuan seluruh trafik domain kustom pelanggan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `DCV (Domain Control Validation)` pada topik Custom Hostnames (Cloudflare for SaaS) di Cloudflare?",
            "options": [
              "menyembunyikan alamat IP asli server origin agar kebal dari serangan langsung",
              "header token JWT bertanda tangan yang dapat diverifikasi backend untuk memastikan identitas user",
              "antrean pesan terkelola untuk memproses tugas berat secara asinkron di luar jalur respons HTTP",
              "verifikasi kepemilikan domain pelanggan lewat TXT/HTTP sebelum sertifikat TLS diterbitkan"
            ],
            "a": 3,
            "explain": "DCV (Domain Control Validation) berperan untuk verifikasi kepemilikan domain pelanggan lewat TXT/HTTP sebelum sertifikat TLS diterbitkan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Custom Metadata Hostname` pada topik Custom Hostnames (Cloudflare for SaaS) di Cloudflare?",
            "options": [
              "menyisipkan ID tenant pelanggan langsung ke objek request.cf untuk routing multi-tenant cepat",
              "menjadwalkan eksekusi metode alarm() di masa depan secara andal pada Durable Object",
              "daftar ekspresi cron UTC di wrangler.toml untuk menjadwalkan eksekusi berkala",
              "mengalirkan token jawaban LLM secara bertahap agar pengguna melihat teks langsung muncul"
            ],
            "a": 0,
            "explain": "Custom Metadata Hostname berperan untuk menyisipkan ID tenant pelanggan langsung ke objek request.cf untuk routing multi-tenant cepat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Apex Proxying` pada topik Custom Hostnames (Cloudflare for SaaS) di Cloudflare?",
            "options": [
              "lapisan proxy untuk caching respons AI, rate-limiting, logging, dan fallback antar penyedia LLM",
              "dukungan pemetaan domain akar pelanggan ke aplikasi SaaS tanpa repot mengelola IP statis",
              "menjalankan potongan JavaScript ultra-ringan di edge untuk modifikasi header/routing cepat",
              "memilih format gambar paling hemat bandwidth sesuai dukungan browser pengunjung"
            ],
            "a": 1,
            "explain": "Apex Proxying berperan untuk dukungan pemetaan domain akar pelanggan ke aplikasi SaaS tanpa repot mengelola IP statis."
          }
        ]
      },
      {
        "id": "cloudflare-25",
        "level": "Advance",
        "title": "Email Routing & Email Workers",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Cloudflare (Email Routing & Email Workers), perintah atau konsep yang berfungsi untuk meneruskan email domain kustom ke kotak masuk pribadi secara gratis dengan proteksi SPF/DKIM adalah",
            "options": [
              "Cloudflare Email Routing",
              "message.forward()",
              "compatibility_date",
              "Page Shield"
            ],
            "a": 0,
            "explain": "Cloudflare Email Routing digunakan untuk meneruskan email domain kustom ke kotak masuk pribadi secara gratis dengan proteksi SPF/DKIM."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Email Routing & Email Workers), perintah atau konsep yang berfungsi untuk memproses, memfilter, atau menyimpan lampiran email masuk secara terprogram di edge adalah",
            "options": [
              "API Shield (Schema Validation)",
              "Email Workers (email handler)",
              "Environments ([env.staging])",
              "Workers + D1 + R2 + KV"
            ],
            "a": 1,
            "explain": "Email Workers (email handler) digunakan untuk memproses, memfilter, atau menyimpan lampiran email masuk secara terprogram di edge."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Email Routing & Email Workers), perintah atau konsep yang berfungsi untuk memantau laporan autentikasi email untuk mencegah pemalsuan domain (spoofing) adalah",
            "options": [
              "Full (Strict) + Tunnel",
              "DNS Only (Grey Cloud)",
              "DMARC Management",
              "TTL Auto"
            ],
            "a": 2,
            "explain": "DMARC Management digunakan untuk memantau laporan autentikasi email untuk mencegah pemalsuan domain (spoofing)."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Email Routing & Email Workers), perintah atau konsep yang berfungsi untuk menangkap alamat email tak terdaftar untuk diarahkan ke alamat cadangan atau ditolak adalah",
            "options": [
              "DNSSEC",
              "CF-Cache-Status: HIT",
              "Pages Functions (/functions)",
              "Catch-All Routing"
            ],
            "a": 3,
            "explain": "Catch-All Routing digunakan untuk menangkap alamat email tak terdaftar untuk diarahkan ke alamat cadangan atau ditolak."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Email Routing & Email Workers), perintah atau konsep yang berfungsi untuk meneruskan email yang lolos validasi Worker ke alamat tujuan terverifikasi adalah",
            "options": [
              "message.forward()",
              "Preview Deployments",
              "wrangler.toml / wrangler.jsonc",
              "Cloudflare D1"
            ],
            "a": 0,
            "explain": "message.forward() digunakan untuk meneruskan email yang lolos validasi Worker ke alamat tujuan terverifikasi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Cloudflare Email Routing` pada topik Email Routing & Email Workers di Cloudflare?",
            "options": [
              "meneruskan email domain kustom ke kotak masuk pribadi secara gratis dengan proteksi SPF/DKIM",
              "aturan yang menentukan grup email, negara, atau postur perangkat mana yang diizinkan masuk",
              "penyimpanan SQLite lokal berlatensi nol di dalam setiap instance Durable Object",
              "handler Worker yang dieksekusi otomatis sesuai jadwal cron tanpa server selalu menyala"
            ],
            "a": 0,
            "explain": "Cloudflare Email Routing berperan untuk meneruskan email domain kustom ke kotak masuk pribadi secara gratis dengan proteksi SPF/DKIM."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Email Workers (email handler)` pada topik Email Routing & Email Workers di Cloudflare?",
            "options": [
              "menandai pesan individual selesai atau meminta penjadwalan ulang saat kegagalan parsial",
              "memproses, memfilter, atau menyimpan lampiran email masuk secara terprogram di edge",
              "basis data vektor terdistribusi di edge untuk pencarian semantik dan aplikasi RAG",
              "mengarahkan rute tertentu ke host atau port origin berbeda tanpa mengubah DNS"
            ],
            "a": 1,
            "explain": "Email Workers (email handler) berperan untuk memproses, memfilter, atau menyimpan lampiran email masuk secara terprogram di edge."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `DMARC Management` pada topik Email Routing & Email Workers di Cloudflare?",
            "options": [
              "mengubah path permintaan secara transparan sebelum diteruskan ke server origin",
              "berkas lokal (di-gitignore) tempat menyimpan variabel rahasia saat menjalankan wrangler dev",
              "memantau laporan autentikasi email untuk mencegah pemalsuan domain (spoofing)",
              "penyimpanan log terindeks bawaan di dashboard Cloudflare untuk menelusuri error historis"
            ],
            "a": 2,
            "explain": "DMARC Management berperan untuk memantau laporan autentikasi email untuk mencegah pemalsuan domain (spoofing)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Catch-All Routing` pada topik Email Routing & Email Workers di Cloudflare?",
            "options": [
              "memantau log real-time dan status HTTP dari Worker produksi langsung di terminal",
              "memangkas 7+ round-trip TCP/TLS ke database jauh menjadi satu koneksi pooled cepat",
              "melewati langkah yang sudah berhasil saat workflow dilanjutkan kembali setelah jeda",
              "menangkap alamat email tak terdaftar untuk diarahkan ke alamat cadangan atau ditolak"
            ],
            "a": 3,
            "explain": "Catch-All Routing berperan untuk menangkap alamat email tak terdaftar untuk diarahkan ke alamat cadangan atau ditolak."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `message.forward()` pada topik Email Routing & Email Workers di Cloudflare?",
            "options": [
              "meneruskan email yang lolos validasi Worker ke alamat tujuan terverifikasi",
              "menunggu sinyal webhook atau persetujuan eksternal sebelum melanjutkan langkah berikutnya",
              "memungkinkan pelanggan aplikasi SaaS memasang domain kustom mereka dengan SSL otomatis",
              "memantau laporan autentikasi email untuk mencegah pemalsuan domain (spoofing)"
            ],
            "a": 0,
            "explain": "message.forward() berperan untuk meneruskan email yang lolos validasi Worker ke alamat tujuan terverifikasi."
          }
        ]
      },
      {
        "id": "cloudflare-26",
        "level": "Advance",
        "title": "Browser Rendering & Headless Edge",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Cloudflare (Browser Rendering & Headless Edge), perintah atau konsep yang berfungsi untuk menjalankan Chromium headless di edge untuk screenshot, PDF, dan scraping terkelola adalah",
            "options": [
              "Anycast Network",
              "MX & TXT Record",
              "HSTS Header",
              "Cloudflare Browser Rendering"
            ],
            "a": 3,
            "explain": "Cloudflare Browser Rendering digunakan untuk menjalankan Chromium headless di edge untuk screenshot, PDF, dan scraping terkelola."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Browser Rendering & Headless Edge), perintah atau konsep yang berfungsi untuk menggunakan ulang sesi browser terbuka antar request untuk menekan latensi peluncuran adalah",
            "options": [
              "Session Reuse",
              "Always Use HTTPS",
              "Cloudflare Pages",
              "Wrangler CLI"
            ],
            "a": 0,
            "explain": "Session Reuse digunakan untuk menggunakan ulang sesi browser terbuka antar request untuk menekan latensi peluncuran."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Browser Rendering & Headless Edge), perintah atau konsep yang berfungsi untuk mengontrol halaman browser dari Worker memakai API otomatisasi yang sudah familier adalah",
            "options": [
              "export default { fetch(req, env, ctx) }",
              "Puppeteer / Playwright Edge",
              "Eventually Consistent",
              "Cloudflare R2"
            ],
            "a": 1,
            "explain": "Puppeteer / Playwright Edge digunakan untuk mengontrol halaman browser dari Worker memakai API otomatisasi yang sudah familier."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Browser Rendering & Headless Edge), perintah atau konsep yang berfungsi untuk menghasilkan dokumen PDF dari template HTML langsung di Worker lalu menyimpannya ke R2 adalah",
            "options": [
              "Time Travel D1",
              "Rate Limiting Rules",
              "Dynamic PDF Invoice",
              "Quick Tunnel (--url)"
            ],
            "a": 2,
            "explain": "Dynamic PDF Invoice digunakan untuk menghasilkan dokumen PDF dari template HTML langsung di Worker lalu menyimpannya ke R2."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Browser Rendering & Headless Edge), perintah atau konsep yang berfungsi untuk merender gambar pratinjau media sosial dinamis lalu menyimpannya di cache edge adalah",
            "options": [
              "Ingress Rules Tunnel",
              "Gateway DNS Filtering",
              "env.QUEUE.send()",
              "OG Image Generation"
            ],
            "a": 3,
            "explain": "OG Image Generation digunakan untuk merender gambar pratinjau media sosial dinamis lalu menyimpannya di cache edge."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Cloudflare Browser Rendering` pada topik Browser Rendering & Headless Edge di Cloudflare?",
            "options": [
              "menangkap aliran log console.log dan exception dari Worker produksi untuk dikirim ke SIEM",
              "membatasi akses gambar privat hanya bagi pengguna yang memiliki tanda tangan valid",
              "meng-cache hasil query SELECT yang sering dibaca di dekat pengguna secara otomatis",
              "menjalankan Chromium headless di edge untuk screenshot, PDF, dan scraping terkelola"
            ],
            "a": 3,
            "explain": "Cloudflare Browser Rendering berperan untuk menjalankan Chromium headless di edge untuk screenshot, PDF, dan scraping terkelola."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Session Reuse` pada topik Browser Rendering & Headless Edge di Cloudflare?",
            "options": [
              "menggunakan ulang sesi browser terbuka antar request untuk menekan latensi peluncuran",
              "mempercepat koneksi Workers ke database PostgreSQL/MySQL regional lewat global connection pooling",
              "menjeda eksekusi workflow selama menit, jam, atau hari tanpa memakan biaya CPU aktif",
              "menyuntikkan Open Graph meta tag spesifik rute agar pratinjau tautan SPA terbaca crawler"
            ],
            "a": 0,
            "explain": "Session Reuse berperan untuk menggunakan ulang sesi browser terbuka antar request untuk menekan latensi peluncuran."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Puppeteer / Playwright Edge` pada topik Browser Rendering & Headless Edge di Cloudflare?",
            "options": [
              "membagi varian antarmuka pengguna berdasarkan cookie langsung di edge tanpa flicker klien",
              "mengontrol halaman browser dari Worker memakai API otomatisasi yang sudah familier",
              "meneruskan email domain kustom ke kotak masuk pribadi secara gratis dengan proteksi SPF/DKIM",
              "melayani berkas SPA frontend dan API Worker dari satu deployment terpadu"
            ],
            "a": 1,
            "explain": "Puppeteer / Playwright Edge berperan untuk mengontrol halaman browser dari Worker memakai API otomatisasi yang sudah familier."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Dynamic PDF Invoice` pada topik Browser Rendering & Headless Edge di Cloudflare?",
            "options": [
              "menggunakan ulang sesi browser terbuka antar request untuk menekan latensi peluncuran",
              "API kriptografi standar bawaan Workers (crypto.subtle) untuk signing JWT dan enkripsi AES",
              "menghasilkan dokumen PDF dari template HTML langsung di Worker lalu menyimpannya ke R2",
              "mengelola catatan DNS, WAF, Workers, dan Zero Trust secara deklaratif dan tercatat di Git"
            ],
            "a": 2,
            "explain": "Dynamic PDF Invoice berperan untuk menghasilkan dokumen PDF dari template HTML langsung di Worker lalu menyimpannya ke R2."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `OG Image Generation` pada topik Browser Rendering & Headless Edge di Cloudflare?",
            "options": [
              "mendeteksi percobaan login memakai pasangan email/password yang pernah bocor di internet",
              "protokol transport berbasis UDP yang mempercepat koneksi ulang pada jaringan seluler tak stabil",
              "alur rilis Workers aman dengan pengujian Miniflare lokal dan peluncuran bertahap",
              "merender gambar pratinjau media sosial dinamis lalu menyimpannya di cache edge"
            ],
            "a": 3,
            "explain": "OG Image Generation berperan untuk merender gambar pratinjau media sosial dinamis lalu menyimpannya di cache edge."
          }
        ]
      },
      {
        "id": "cloudflare-27",
        "level": "Advance",
        "title": "Node.js Compatibility & nodejs_compat",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Cloudflare (Node.js Compatibility & nodejs_compat), perintah atau konsep yang berfungsi untuk mengaktifkan dukungan modul inti Node.js (Buffer, crypto, stream, fs terbatas) di runtime workerd adalah",
            "options": [
              "env.MY_KV.get()",
              "db.batch()",
              "nodejs_compat flag",
              "Web Application Firewall (WAF)"
            ],
            "a": 2,
            "explain": "nodejs_compat flag digunakan untuk mengaktifkan dukungan modul inti Node.js (Buffer, crypto, stream, fs terbatas) di runtime workerd."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Node.js Compatibility & nodejs_compat), perintah atau konsep yang berfungsi untuk mengunci perilaku API runtime Workers pada tanggal rilis tertentu agar pembaruan tidak memecahkan kode lama adalah",
            "options": [
              "Public Custom Domain R2",
              "Zero Public IP Exposure",
              "CF-Access-JWT-Assertion",
              "compatibility_date"
            ],
            "a": 3,
            "explain": "compatibility_date digunakan untuk mengunci perilaku API runtime Workers pada tanggal rilis tertentu agar pembaruan tidak memecahkan kode lama."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Node.js Compatibility & nodejs_compat), perintah atau konsep yang berfungsi untuk mesin runtime Workers open-source berbasis V8 yang dioptimalkan untuk standar Web WinterCG adalah",
            "options": [
              "workerd Runtime",
              "Service Token",
              "Alarms API",
              "[triggers] crons"
            ],
            "a": 0,
            "explain": "workerd Runtime digunakan untuk mesin runtime Workers open-source berbasis V8 yang dioptimalkan untuk standar Web WinterCG."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Node.js Compatibility & nodejs_compat), perintah atau konsep yang berfungsi untuk API kriptografi standar bawaan Workers (crypto.subtle) untuk signing JWT dan enkripsi AES adalah",
            "options": [
              "scheduled(event, env, ctx)",
              "Web Crypto API",
              "AI Gateway",
              "Snippets"
            ],
            "a": 1,
            "explain": "Web Crypto API digunakan untuk API kriptografi standar bawaan Workers (crypto.subtle) untuk signing JWT dan enkripsi AES."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Node.js Compatibility & nodejs_compat), perintah atau konsep yang berfungsi untuk melayani berkas SPA frontend dan API Worker dari satu deployment terpadu adalah",
            "options": [
              "Origin Rules",
              "Image Transformations (/cdn-cgi/image)",
              "Static Assets Binding",
              "Analytics Engine"
            ],
            "a": 2,
            "explain": "Static Assets Binding digunakan untuk melayani berkas SPA frontend dan API Worker dari satu deployment terpadu."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Cloudflare berikut agar dapat mengaktifkan dukungan modul inti Node.js (Buffer, crypto, stream, fs terbatas) di runtime workerd:",
            "code": "compatibility_flags = [\"___\"]",
            "accept": [
              "nodejs_compat"
            ],
            "explain": "Gunakan nodejs_compat untuk mengaktifkan dukungan modul inti Node.js (Buffer, crypto, stream, fs terbatas) di runtime workerd."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `compatibility_date` pada topik Node.js Compatibility & nodejs_compat di Cloudflare?",
            "options": [
              "memantau skrip pihak ketiga di browser pengguna untuk mendeteksi serangan supply-chain Magecart",
              "mengirim petunjuk preload CSS/font ke browser lebih awal sembari origin menyiapkan HTML",
              "lapisan pertahanan otomatis terhadap DDoS, bot scraping, dan brute-force login",
              "mengunci perilaku API runtime Workers pada tanggal rilis tertentu agar pembaruan tidak memecahkan kode lama"
            ],
            "a": 3,
            "explain": "compatibility_date berperan untuk mengunci perilaku API runtime Workers pada tanggal rilis tertentu agar pembaruan tidak memecahkan kode lama."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `workerd Runtime` pada topik Node.js Compatibility & nodejs_compat di Cloudflare?",
            "options": [
              "mesin runtime Workers open-source berbasis V8 yang dioptimalkan untuk standar Web WinterCG",
              "memisahkan binding KV/D1/R2 antara lingkungan staging dan produksi di satu wrangler.toml",
              "tumpukan fullstack edge global berlatensi rendah tanpa biaya egress bandwidth",
              "lokasi server edge global yang melayani aset dekat dengan pengguna akhir"
            ],
            "a": 0,
            "explain": "workerd Runtime berperan untuk mesin runtime Workers open-source berbasis V8 yang dioptimalkan untuk standar Web WinterCG."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Web Crypto API` pada topik Node.js Compatibility & nodejs_compat di Cloudflare?",
            "options": [
              "menggunakan Cloudflare murni sebagai resolver DNS cepat tanpa memproksi trafik HTTP",
              "API kriptografi standar bawaan Workers (crypto.subtle) untuk signing JWT dan enkripsi AES",
              "membiarkan Cloudflare mengatur masa hidup cache DNS secara optimal pada record terproksi",
              "aturan fleksibel untuk menentukan rute mana yang di-cache, dilewati (bypass), atau diubah TTL-nya"
            ],
            "a": 1,
            "explain": "Web Crypto API berperan untuk API kriptografi standar bawaan Workers (crypto.subtle) untuk signing JWT dan enkripsi AES."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Static Assets Binding` pada topik Node.js Compatibility & nodejs_compat di Cloudflare?",
            "options": [
              "header respons yang menandakan aset berhasil dilayani langsung dari cache edge Cloudflare",
              "menjalankan kode serverless edge berbasis file-routing tepat di dalam proyek Pages",
              "melayani berkas SPA frontend dan API Worker dari satu deployment terpadu",
              "menjalankan tugas latar belakang (seperti logging/analitik) setelah respons terkirim ke klien"
            ],
            "a": 2,
            "explain": "Static Assets Binding berperan untuk melayani berkas SPA frontend dan API Worker dari satu deployment terpadu."
          }
        ]
      },
      {
        "id": "cloudflare-28",
        "level": "Advance",
        "title": "Keamanan Origin & Authenticated Origin Pulls",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Cloudflare (Keamanan Origin & Authenticated Origin Pulls), perintah atau konsep yang berfungsi untuk memastikan server origin hanya menerima koneksi TLS yang benar-benar berasal dari edge Cloudflare adalah",
            "options": [
              "WebSocket Hibernation API",
              "Authenticated Origin Pulls (mTLS)",
              "msg.ack() / msg.retry()",
              "Cloudflare Vectorize"
            ],
            "a": 1,
            "explain": "Authenticated Origin Pulls (mTLS) digunakan untuk memastikan server origin hanya menerima koneksi TLS yang benar-benar berasal dari edge Cloudflare."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Keamanan Origin & Authenticated Origin Pulls), perintah atau konsep yang berfungsi untuk memblokir akses langsung ke port 80/443 origin selain dari rentang IP resmi Cloudflare adalah",
            "options": [
              "Workers AI (env.AI.run)",
              "URL Rewrite",
              "Firewall IP Allowlist",
              ".dev.vars"
            ],
            "a": 2,
            "explain": "Firewall IP Allowlist digunakan untuk memblokir akses langsung ke port 80/443 origin selain dari rentang IP resmi Cloudflare."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Keamanan Origin & Authenticated Origin Pulls), perintah atau konsep yang berfungsi untuk memvalidasi struktur permintaan API terhadap spesifikasi OpenAPI langsung di edge adalah",
            "options": [
              "Wrangler Secrets",
              "wrangler tail",
              "Zero Handshake Penalty",
              "API Shield (Schema Validation)"
            ],
            "a": 3,
            "explain": "API Shield (Schema Validation) digunakan untuk memvalidasi struktur permintaan API terhadap spesifikasi OpenAPI langsung di edge."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Keamanan Origin & Authenticated Origin Pulls), perintah atau konsep yang berfungsi untuk memantau skrip pihak ketiga di browser pengguna untuk mendeteksi serangan supply-chain Magecart adalah",
            "options": [
              "Page Shield",
              "Edge Query Caching",
              "step.waitForEvent()",
              "Cloudflare for SaaS"
            ],
            "a": 0,
            "explain": "Page Shield digunakan untuk memantau skrip pihak ketiga di browser pengguna untuk mendeteksi serangan supply-chain Magecart."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Keamanan Origin & Authenticated Origin Pulls), perintah atau konsep yang berfungsi untuk mendeteksi percobaan login memakai pasangan email/password yang pernah bocor di internet adalah",
            "options": [
              "Dynamic OG Tags",
              "Leaked Credentials Check",
              "Email Workers (email handler)",
              "Dynamic PDF Invoice"
            ],
            "a": 1,
            "explain": "Leaked Credentials Check digunakan untuk mendeteksi percobaan login memakai pasangan email/password yang pernah bocor di internet."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Authenticated Origin Pulls (mTLS)` pada topik Keamanan Origin & Authenticated Origin Pulls di Cloudflare?",
            "options": [
              "memilih jalur jaringan internet paling lancar secara real-time menuju server origin",
              "memastikan server origin hanya menerima koneksi TLS yang benar-benar berasal dari edge Cloudflare",
              "melewatkan trafik domain melalui Cloudflare untuk caching, proteksi DDoS, dan TLS",
              "menandatangani respons DNS secara kriptografis untuk mencegah DNS spoofing"
            ],
            "a": 1,
            "explain": "Authenticated Origin Pulls (mTLS) berperan untuk memastikan server origin hanya menerima koneksi TLS yang benar-benar berasal dari edge Cloudflare."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Firewall IP Allowlist` pada topik Keamanan Origin & Authenticated Origin Pulls di Cloudflare?",
            "options": [
              "mengatur server penerima email serta verifikasi keamanan SPF, DKIM, dan DMARC",
              "memerintahkan browser agar selalu mengakses domain hanya melalui koneksi HTTPS",
              "memblokir akses langsung ke port 80/443 origin selain dari rentang IP resmi Cloudflare",
              "membuat URL pratinjau unik otomatis untuk setiap branch dan pull request Git"
            ],
            "a": 2,
            "explain": "Firewall IP Allowlist berperan untuk memblokir akses langsung ke port 80/443 origin selain dari rentang IP resmi Cloudflare."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `API Shield (Schema Validation)` pada topik Keamanan Origin & Authenticated Origin Pulls di Cloudflare?",
            "options": [
              "platform hosting JAMstack & fullstack terintegrasi Git dengan bandwidth tanpa batas",
              "alat resmi untuk pengembangan lokal, pengujian, dan deploy Workers & Pages",
              "menghubungkan ID namespace KV di wrangler.toml ke properti objek env di Worker",
              "memvalidasi struktur permintaan API terhadap spesifikasi OpenAPI langsung di edge"
            ],
            "a": 3,
            "explain": "API Shield (Schema Validation) berperan untuk memvalidasi struktur permintaan API terhadap spesifikasi OpenAPI langsung di edge."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Page Shield` pada topik Keamanan Origin & Authenticated Origin Pulls di Cloudflare?",
            "options": [
              "memantau skrip pihak ketiga di browser pengguna untuk mendeteksi serangan supply-chain Magecart",
              "sifat replikasi KV di mana perubahan butuh beberapa detik menyebar merata ke semua edge",
              "penyimpanan objek kompatibel S3 tanpa biaya egress bandwidth keluar",
              "pengganti CAPTCHA ramah privasi untuk memverifikasi pengunjung manusia tanpa teka-teki rumit"
            ],
            "a": 0,
            "explain": "Page Shield berperan untuk memantau skrip pihak ketiga di browser pengguna untuk mendeteksi serangan supply-chain Magecart."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Leaked Credentials Check` pada topik Keamanan Origin & Authenticated Origin Pulls di Cloudflare?",
            "options": [
              "membatasi lonjakan permintaan berulang pada endpoint sensitif seperti /login",
              "mendeteksi percobaan login memakai pasangan email/password yang pernah bocor di internet",
              "membuat URL HTTPS publik sementara untuk menguji server lokal localhost secara cepat",
              "objek stateful berlokasi tunggal dengan konsistensi kuat untuk chat room, kolaborasi, dan rate limiter presisi"
            ],
            "a": 1,
            "explain": "Leaked Credentials Check berperan untuk mendeteksi percobaan login memakai pasangan email/password yang pernah bocor di internet."
          }
        ]
      },
      {
        "id": "cloudflare-29",
        "level": "Advance",
        "title": "Terraform & Infrastructure as Code Cloudflare",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Cloudflare (Terraform & Infrastructure as Code Cloudflare), perintah atau konsep yang berfungsi untuk mengelola catatan DNS, WAF, Workers, dan Zero Trust secara deklaratif dan tercatat di Git adalah",
            "options": [
              "Cloudflare Terraform Provider",
              "Polish & Mirage",
              "Cloudflare Hyperdrive",
              "step.sleep()"
            ],
            "a": 0,
            "explain": "Cloudflare Terraform Provider digunakan untuk mengelola catatan DNS, WAF, Workers, dan Zero Trust secara deklaratif dan tercatat di Git."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Terraform & Infrastructure as Code Cloudflare), perintah atau konsep yang berfungsi untuk mengekspor konfigurasi akun Cloudflare yang sudah ada ke berkas HCL Terraform otomatis adalah",
            "options": [
              "step.do()",
              "cf-terraforming",
              "A/B Testing di Edge",
              "Cloudflare Email Routing"
            ],
            "a": 1,
            "explain": "cf-terraforming digunakan untuk mengekspor konfigurasi akun Cloudflare yang sudah ada ke berkas HCL Terraform otomatis."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Terraform & Infrastructure as Code Cloudflare), perintah atau konsep yang berfungsi untuk token dengan izin minimal khusus per zona/layanan alih-alih Global API Key yang terlalu luas adalah",
            "options": [
              "Apex Proxying",
              "Session Reuse",
              "Scoped API Token",
              "Web Crypto API"
            ],
            "a": 2,
            "explain": "Scoped API Token digunakan untuk token dengan izin minimal khusus per zona/layanan alih-alih Global API Key yang terlalu luas."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Terraform & Infrastructure as Code Cloudflare), perintah atau konsep yang berfungsi untuk menggulirkan versi Worker baru secara bertahap (mis. 10% trafik) sebelum promosi 100% adalah",
            "options": [
              "workerd Runtime",
              "Leaked Credentials Check",
              "HTTP/3 (QUIC)",
              "Gradual Deployments (Versions)"
            ],
            "a": 3,
            "explain": "Gradual Deployments (Versions) digunakan untuk menggulirkan versi Worker baru secara bertahap (mis. 10% trafik) sebelum promosi 100%."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Terraform & Infrastructure as Code Cloudflare), perintah atau konsep yang berfungsi untuk memisahkan binding KV/D1/R2 antara lingkungan staging dan produksi di satu wrangler.toml adalah",
            "options": [
              "Environments ([env.staging])",
              "Early Hints (103)",
              "WAF + Turnstile + Rate Limit",
              "Origin Server"
            ],
            "a": 0,
            "explain": "Environments ([env.staging]) digunakan untuk memisahkan binding KV/D1/R2 antara lingkungan staging dan produksi di satu wrangler.toml."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Cloudflare Terraform Provider` pada topik Terraform & Infrastructure as Code Cloudflare di Cloudflare?",
            "options": [
              "mengelola catatan DNS, WAF, Workers, dan Zero Trust secara deklaratif dan tercatat di Git",
              "lingkungan eksekusi ringan di Workers dengan cold-start mendekati 0 ms tanpa container berat",
              "menyimpan pasangan kunci-nilai dengan masa kedaluwarsa otomatis dalam detik",
              "memulihkan kondisi database D1 ke titik waktu menit tertentu dalam 30 hari terakhir"
            ],
            "a": 0,
            "explain": "Cloudflare Terraform Provider berperan untuk mengelola catatan DNS, WAF, Workers, dan Zero Trust secara deklaratif dan tercatat di Git."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `cf-terraforming` pada topik Terraform & Infrastructure as Code Cloudflare di Cloudflare?",
            "options": [
              "mengirim beberapa pernyataan SQL sekaligus dalam satu transaksi atomik D1",
              "mengekspor konfigurasi akun Cloudflare yang sudah ada ke berkas HCL Terraform otomatis",
              "menyaring pola serangan seperti SQLi, XSS, dan bot berbahaya sebelum mencapai origin",
              "memetakan beberapa subdomain ke layanan lokal berbeda melalui satu daemon cloudflared"
            ],
            "a": 1,
            "explain": "cf-terraforming berperan untuk mengekspor konfigurasi akun Cloudflare yang sudah ada ke berkas HCL Terraform otomatis."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Scoped API Token` pada topik Terraform & Infrastructure as Code Cloudflare di Cloudflare?",
            "options": [
              "menyembunyikan alamat IP asli server origin agar kebal dari serangan langsung",
              "header token JWT bertanda tangan yang dapat diverifikasi backend untuk memastikan identitas user",
              "token dengan izin minimal khusus per zona/layanan alih-alih Global API Key yang terlalu luas",
              "antrean pesan terkelola untuk memproses tugas berat secara asinkron di luar jalur respons HTTP"
            ],
            "a": 2,
            "explain": "Scoped API Token berperan untuk token dengan izin minimal khusus per zona/layanan alih-alih Global API Key yang terlalu luas."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Gradual Deployments (Versions)` pada topik Terraform & Infrastructure as Code Cloudflare di Cloudflare?",
            "options": [
              "menjadwalkan eksekusi metode alarm() di masa depan secara andal pada Durable Object",
              "daftar ekspresi cron UTC di wrangler.toml untuk menjadwalkan eksekusi berkala",
              "mengalirkan token jawaban LLM secara bertahap agar pengguna melihat teks langsung muncul",
              "menggulirkan versi Worker baru secara bertahap (mis. 10% trafik) sebelum promosi 100%"
            ],
            "a": 3,
            "explain": "Gradual Deployments (Versions) berperan untuk menggulirkan versi Worker baru secara bertahap (mis. 10% trafik) sebelum promosi 100%."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Environments ([env.staging])` pada topik Terraform & Infrastructure as Code Cloudflare di Cloudflare?",
            "options": [
              "memisahkan binding KV/D1/R2 antara lingkungan staging dan produksi di satu wrangler.toml",
              "lapisan proxy untuk caching respons AI, rate-limiting, logging, dan fallback antar penyedia LLM",
              "menjalankan potongan JavaScript ultra-ringan di edge untuk modifikasi header/routing cepat",
              "memilih format gambar paling hemat bandwidth sesuai dukungan browser pengunjung"
            ],
            "a": 0,
            "explain": "Environments ([env.staging]) berperan untuk memisahkan binding KV/D1/R2 antara lingkungan staging dan produksi di satu wrangler.toml."
          }
        ]
      },
      {
        "id": "cloudflare-30",
        "level": "Advance",
        "title": "Optimasi Performa Core Web Vitals di Edge",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Cloudflare (Optimasi Performa Core Web Vitals di Edge), perintah atau konsep yang berfungsi untuk mengirim petunjuk preload CSS/font ke browser lebih awal sembari origin menyiapkan HTML adalah",
            "options": [
              "message.forward()",
              "compatibility_date",
              "Page Shield",
              "Early Hints (103)"
            ],
            "a": 3,
            "explain": "Early Hints (103) digunakan untuk mengirim petunjuk preload CSS/font ke browser lebih awal sembari origin menyiapkan HTML."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Optimasi Performa Core Web Vitals di Edge), perintah atau konsep yang berfungsi untuk protokol transport berbasis UDP yang mempercepat koneksi ulang pada jaringan seluler tak stabil adalah",
            "options": [
              "HTTP/3 (QUIC)",
              "API Shield (Schema Validation)",
              "Environments ([env.staging])",
              "Workers + D1 + R2 + KV"
            ],
            "a": 0,
            "explain": "HTTP/3 (QUIC) digunakan untuk protokol transport berbasis UDP yang mempercepat koneksi ulang pada jaringan seluler tak stabil."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Optimasi Performa Core Web Vitals di Edge), perintah atau konsep yang berfungsi untuk kompresi aset teks lebih ringkas dibanding Gzip yang otomatis diterapkan di edge adalah",
            "options": [
              "Full (Strict) + Tunnel",
              "Brotli Compression",
              "DNS Only (Grey Cloud)",
              "TTL Auto"
            ],
            "a": 1,
            "explain": "Brotli Compression digunakan untuk kompresi aset teks lebih ringkas dibanding Gzip yang otomatis diterapkan di edge."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Optimasi Performa Core Web Vitals di Edge), perintah atau konsep yang berfungsi untuk memindahkan eksekusi skrip analitik pihak ketiga ke edge agar tidak memperlambat thread utama browser adalah",
            "options": [
              "DNSSEC",
              "CF-Cache-Status: HIT",
              "Zaraz",
              "Pages Functions (/functions)"
            ],
            "a": 2,
            "explain": "Zaraz digunakan untuk memindahkan eksekusi skrip analitik pihak ketiga ke edge agar tidak memperlambat thread utama browser."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Optimasi Performa Core Web Vitals di Edge), perintah atau konsep yang berfungsi untuk memilih jalur jaringan internet paling lancar secara real-time menuju server origin adalah",
            "options": [
              "Preview Deployments",
              "wrangler.toml / wrangler.jsonc",
              "Cloudflare D1",
              "Argo Smart Routing"
            ],
            "a": 3,
            "explain": "Argo Smart Routing digunakan untuk memilih jalur jaringan internet paling lancar secara real-time menuju server origin."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Early Hints (103)` pada topik Optimasi Performa Core Web Vitals di Edge di Cloudflare?",
            "options": [
              "aturan yang menentukan grup email, negara, atau postur perangkat mana yang diizinkan masuk",
              "penyimpanan SQLite lokal berlatensi nol di dalam setiap instance Durable Object",
              "handler Worker yang dieksekusi otomatis sesuai jadwal cron tanpa server selalu menyala",
              "mengirim petunjuk preload CSS/font ke browser lebih awal sembari origin menyiapkan HTML"
            ],
            "a": 3,
            "explain": "Early Hints (103) berperan untuk mengirim petunjuk preload CSS/font ke browser lebih awal sembari origin menyiapkan HTML."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `HTTP/3 (QUIC)` pada topik Optimasi Performa Core Web Vitals di Edge di Cloudflare?",
            "options": [
              "protokol transport berbasis UDP yang mempercepat koneksi ulang pada jaringan seluler tak stabil",
              "menandai pesan individual selesai atau meminta penjadwalan ulang saat kegagalan parsial",
              "basis data vektor terdistribusi di edge untuk pencarian semantik dan aplikasi RAG",
              "mengarahkan rute tertentu ke host atau port origin berbeda tanpa mengubah DNS"
            ],
            "a": 0,
            "explain": "HTTP/3 (QUIC) berperan untuk protokol transport berbasis UDP yang mempercepat koneksi ulang pada jaringan seluler tak stabil."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Brotli Compression` pada topik Optimasi Performa Core Web Vitals di Edge di Cloudflare?",
            "options": [
              "mengubah path permintaan secara transparan sebelum diteruskan ke server origin",
              "kompresi aset teks lebih ringkas dibanding Gzip yang otomatis diterapkan di edge",
              "berkas lokal (di-gitignore) tempat menyimpan variabel rahasia saat menjalankan wrangler dev",
              "penyimpanan log terindeks bawaan di dashboard Cloudflare untuk menelusuri error historis"
            ],
            "a": 1,
            "explain": "Brotli Compression berperan untuk kompresi aset teks lebih ringkas dibanding Gzip yang otomatis diterapkan di edge."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Zaraz` pada topik Optimasi Performa Core Web Vitals di Edge di Cloudflare?",
            "options": [
              "memantau log real-time dan status HTTP dari Worker produksi langsung di terminal",
              "memangkas 7+ round-trip TCP/TLS ke database jauh menjadi satu koneksi pooled cepat",
              "memindahkan eksekusi skrip analitik pihak ketiga ke edge agar tidak memperlambat thread utama browser",
              "melewati langkah yang sudah berhasil saat workflow dilanjutkan kembali setelah jeda"
            ],
            "a": 2,
            "explain": "Zaraz berperan untuk memindahkan eksekusi skrip analitik pihak ketiga ke edge agar tidak memperlambat thread utama browser."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Argo Smart Routing` pada topik Optimasi Performa Core Web Vitals di Edge di Cloudflare?",
            "options": [
              "menunggu sinyal webhook atau persetujuan eksternal sebelum melanjutkan langkah berikutnya",
              "memungkinkan pelanggan aplikasi SaaS memasang domain kustom mereka dengan SSL otomatis",
              "memantau laporan autentikasi email untuk mencegah pemalsuan domain (spoofing)",
              "memilih jalur jaringan internet paling lancar secara real-time menuju server origin"
            ],
            "a": 3,
            "explain": "Argo Smart Routing berperan untuk memilih jalur jaringan internet paling lancar secara real-time menuju server origin."
          }
        ]
      },
      {
        "id": "cloudflare-31",
        "level": "Advance",
        "title": "Master Review Cloudflare",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Cloudflare (Master Review Cloudflare), perintah atau konsep yang berfungsi untuk melindungi origin sepenuhnya dengan enkripsi end-to-end tanpa membuka port publik firewall adalah",
            "options": [
              "Anycast Network",
              "MX & TXT Record",
              "Full (Strict) + Tunnel",
              "HSTS Header"
            ],
            "a": 2,
            "explain": "Full (Strict) + Tunnel digunakan untuk melindungi origin sepenuhnya dengan enkripsi end-to-end tanpa membuka port publik firewall."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Master Review Cloudflare), perintah atau konsep yang berfungsi untuk tumpukan fullstack edge global berlatensi rendah tanpa biaya egress bandwidth adalah",
            "options": [
              "Always Use HTTPS",
              "Cloudflare Pages",
              "Wrangler CLI",
              "Workers + D1 + R2 + KV"
            ],
            "a": 3,
            "explain": "Workers + D1 + R2 + KV digunakan untuk tumpukan fullstack edge global berlatensi rendah tanpa biaya egress bandwidth."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Master Review Cloudflare), perintah atau konsep yang berfungsi untuk lapisan pertahanan otomatis terhadap DDoS, bot scraping, dan brute-force login adalah",
            "options": [
              "WAF + Turnstile + Rate Limit",
              "export default { fetch(req, env, ctx) }",
              "Eventually Consistent",
              "Cloudflare R2"
            ],
            "a": 0,
            "explain": "WAF + Turnstile + Rate Limit digunakan untuk lapisan pertahanan otomatis terhadap DDoS, bot scraping, dan brute-force login."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Master Review Cloudflare), perintah atau konsep yang berfungsi untuk alur rilis Workers aman dengan pengujian Miniflare lokal dan peluncuran bertahap adalah",
            "options": [
              "Time Travel D1",
              "Wrangler + Gradual Deploy",
              "Rate Limiting Rules",
              "Quick Tunnel (--url)"
            ],
            "a": 1,
            "explain": "Wrangler + Gradual Deploy digunakan untuk alur rilis Workers aman dengan pengujian Miniflare lokal dan peluncuran bertahap."
          },
          {
            "type": "mc",
            "q": "Pada Cloudflare (Master Review Cloudflare), perintah atau konsep yang berfungsi untuk memaksimalkan rasio HIT edge dan mempercepat skor LCP bagi pengunjung global adalah",
            "options": [
              "Ingress Rules Tunnel",
              "Gateway DNS Filtering",
              "Cache Rules + Early Hints",
              "env.QUEUE.send()"
            ],
            "a": 2,
            "explain": "Cache Rules + Early Hints digunakan untuk memaksimalkan rasio HIT edge dan mempercepat skor LCP bagi pengunjung global."
          }
        ]
      }
    ]
  }
];

export { CONTENT_CLOUDFLARE };
