/* CodeDuo — blok konten: topik "Netlify".
 * 1 topik (netlify) × 31 pelajaran (10 Dasar, 10 Menengah, 11 Advance). Total 305 soal.
 * Engine di content.js (barrel) & app.js. Format tipe soal: mc | fill | arrange.
 * ESM murni: dipakai Vite (browser) & Node (test).
 */
'use strict';

const CONTENT_NETLIFY = [
  {
    "id": "netlify",
    "name": "Netlify",
    "icon": "◆",
    "color": "#00c7b7",
    "desc": "Atomic Deploys, netlify.toml, Functions, Edge, Forms, dan Blobs",
    "lessons": [
      {
        "id": "netlify-1",
        "level": "Dasar",
        "title": "Pengenalan Netlify & Composable Web",
        "exercises": [
          {
            "type": "arrange",
            "q": "Susun alur dasar deploy proyek SPA ke Netlify:",
            "blocks": [
              "Siapkan berkas netlify.toml dengan build command & publish dir",
              "Hubungkan repositori Git di dashboard Netlify",
              "Tambahkan aturan redirect SPA /* /index.html 200",
              "Verifikasi situs aktif di URL HTTPS Netlify"
            ],
            "explain": "Konfigurasi build dan redirect SPA memastikan semua rute React/Vue berjalan mulus."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Pengenalan Netlify & Composable Web), perintah atau konsep yang berfungsi untuk menerbitkan seluruh berkas situs secara serentak sehingga pengunjung tidak pernah melihat build setengah jadi adalah",
            "options": [
              "Atomic Deploys",
              "[context.deploy-preview]",
              "netlify dev --live",
              "Strict-Transport-Security"
            ],
            "a": 0,
            "explain": "Atomic Deploys digunakan untuk menerbitkan seluruh berkas situs secara serentak sehingga pengunjung tidak pernah melihat build setengah jadi."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Pengenalan Netlify & Composable Web), perintah atau konsep yang berfungsi untuk otomatis membangun dan merilis situs setiap kali terjadi push ke cabang Git terhubung adalah",
            "options": [
              "netlify env:import",
              "Continuous Deployment",
              "Content-Security-Policy (CSP)",
              "config.path"
            ],
            "a": 1,
            "explain": "Continuous Deployment digunakan untuk otomatis membangun dan merilis situs setiap kali terjadi push ke cabang Git terhubung."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Pengenalan Netlify & Composable Web), perintah atau konsep yang berfungsi untuk membuat tautan pratinjau terisolasi untuk setiap pull request agar mudah ditinjau tim adalah",
            "options": [
              "Modern Web Request/Response",
              "context.next()",
              "Deploy Previews",
              "Netlify Blobs"
            ],
            "a": 2,
            "explain": "Deploy Previews digunakan untuk membuat tautan pratinjau terisolasi untuk setiap pull request agar mudah ditinjau tim."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Pengenalan Netlify & Composable Web), perintah atau konsep yang berfungsi untuk mendistribusikan berkas statis dan aset hasil build ke node edge di seluruh dunia adalah",
            "options": [
              "reCAPTCHA / Akismet Filter",
              "Branch Subdomains",
              "DEPLOY_PRIME_URL",
              "Global CDN Edge"
            ],
            "a": 3,
            "explain": "Global CDN Edge digunakan untuk mendistribusikan berkas statis dan aset hasil build ke node edge di seluruh dunia."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Pengenalan Netlify & Composable Web), perintah atau konsep yang berfungsi untuk mengembalikan situs ke snapshot deploy sebelumnya dengan satu klik tanpa rebuild adalah",
            "options": [
              "Instant Rollbacks",
              "Secret Env Values",
              "Stale-While-Revalidate CDN",
              "ignore Command"
            ],
            "a": 0,
            "explain": "Instant Rollbacks digunakan untuk mengembalikan situs ke snapshot deploy sebelumnya dengan satu klik tanpa rebuild."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Atomic Deploys` pada topik Pengenalan Netlify & Composable Web di Netlify?",
            "options": [
              "menerbitkan seluruh berkas situs secara serentak sehingga pengunjung tidak pernah melihat build setengah jadi",
              "mengalirkan log trafik CDN dan fungsi ke Datadog, New Relic, atau S3",
              "mengizinkan Netlify mengakses submodul privat Git secara aman saat build",
              "hanya memperbarui halaman yang terkait konten berubah lewat Cache-Tag alih-alih rebuild penuh"
            ],
            "a": 0,
            "explain": "Atomic Deploys berperan untuk menerbitkan seluruh berkas situs secara serentak sehingga pengunjung tidak pernah melihat build setengah jadi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Continuous Deployment` pada topik Pengenalan Netlify & Composable Web di Netlify?",
            "options": [
              "menyatukan data dari banyak CMS dan ERP ke satu lapisan API ter-cache cepat",
              "otomatis membangun dan merilis situs setiap kali terjadi push ke cabang Git terhubung",
              "mengalihkan bahasa pengunjung berdasarkan Accept-Language dan geo langsung di edge",
              "menguji kebijakan Content-Security-Policy baru tanpa langsung memblokir skrip produksi"
            ],
            "a": 1,
            "explain": "Continuous Deployment berperan untuk otomatis membangun dan merilis situs setiap kali terjadi push ke cabang Git terhubung."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Deploy Previews` pada topik Pengenalan Netlify & Composable Web di Netlify?",
            "options": [
              "memvalidasi header Origin di Functions agar API hanya dapat dipanggil oleh domain resmi",
              "memicu Background Function dari API utama lalu langsung mengembalikan status 202 Accepted",
              "membuat tautan pratinjau terisolasi untuk setiap pull request agar mudah ditinjau tim",
              "memisahkan persetujuan rilis produksi dari penggabungan kode harian di Git"
            ],
            "a": 2,
            "explain": "Deploy Previews berperan untuk membuat tautan pratinjau terisolasi untuk setiap pull request agar mudah ditinjau tim."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Global CDN Edge` pada topik Pengenalan Netlify & Composable Web di Netlify?",
            "options": [
              "mengelola token bersama lintas situs dari satu tempat dengan kontrol akses ketat",
              "membatasi permintaan inferensi per IP/pengguna agar kuota API tetap aman",
              "mengunci versi Node.js build agar tidak terjadi perbedaan perilaku antara lokal dan Netlify",
              "mendistribusikan berkas statis dan aset hasil build ke node edge di seluruh dunia"
            ],
            "a": 3,
            "explain": "Global CDN Edge berperan untuk mendistribusikan berkas statis dan aset hasil build ke node edge di seluruh dunia."
          }
        ]
      },
      {
        "id": "netlify-2",
        "level": "Dasar",
        "title": "Konfigurasi netlify.toml",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Netlify (Konfigurasi netlify.toml), perintah atau konsep yang berfungsi untuk menentukan folder hasil keluaran build (seperti dist atau build) yang akan diterbitkan adalah",
            "options": [
              "netlify/edge-functions/",
              "AJAX Form Submission (SPA)",
              "Netlify DNS",
              "[build] publish"
            ],
            "a": 3,
            "explain": "[build] publish digunakan untuk menentukan folder hasil keluaran build (seperti dist atau build) yang akan diterbitkan."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Konfigurasi netlify.toml), perintah atau konsep yang berfungsi untuk menetapkan perintah build yang dijalankan Netlify sebelum memublikasikan aset adalah",
            "options": [
              "[build] command",
              "allowed_domains Image CDN",
              "Context-Specific Values",
              "durable Directive"
            ],
            "a": 0,
            "explain": "[build] command digunakan untuk menetapkan perintah build yang dijalankan Netlify sebelum memublikasikan aset."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Konfigurasi netlify.toml), perintah atau konsep yang berfungsi untuk menimpa perintah build atau variabel lingkungan khusus untuk Deploy Preview PR adalah",
            "options": [
              "purgeCache({ tags })",
              "[context.deploy-preview]",
              "utils.cache.save/restore",
              "Basic Auth Header"
            ],
            "a": 1,
            "explain": "[context.deploy-preview] digunakan untuk menimpa perintah build atau variabel lingkungan khusus untuk Deploy Preview PR."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Konfigurasi netlify.toml), perintah atau konsep yang berfungsi untuk mendeklarasikan aturan pengalihan URL atau rewrite proxy terstruktur di netlify.toml adalah",
            "options": [
              "Password Protection",
              "GitHub Commit Checks",
              "[[redirects]]",
              "Graceful Error Page (404.html)"
            ],
            "a": 2,
            "explain": "[[redirects]] digunakan untuk mendeklarasikan aturan pengalihan URL atau rewrite proxy terstruktur di netlify.toml."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Konfigurasi netlify.toml), perintah atau konsep yang berfungsi untuk menambahkan header keamanan HTTP atau Cache-Control untuk pola jalur tertentu adalah",
            "options": [
              "Rate Limiting di Edge",
              "NETLIFY_AUTH_TOKEN & SITE_ID",
              "Edge Geolocation Routing",
              "[[headers]]"
            ],
            "a": 3,
            "explain": "[[headers]] digunakan untuk menambahkan header keamanan HTTP atau Cache-Control untuk pola jalur tertentu."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Netlify berikut agar dapat menentukan folder hasil keluaran build (seperti dist atau build) yang akan diterbitkan:",
            "code": "[build]\n  command = \"npm run build\"\n  ___ = \"dist\"",
            "accept": [
              "publish"
            ],
            "explain": "Gunakan publish untuk menentukan folder hasil keluaran build (seperti dist atau build) yang akan diterbitkan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `[build] command` pada topik Konfigurasi netlify.toml di Netlify?",
            "options": [
              "menetapkan perintah build yang dijalankan Netlify sebelum memublikasikan aset",
              "menyimpan kunci LLM di environment server Netlify agar tidak pernah terekspos ke frontend",
              "menghasilkan sitemap.xml terbaru dari CMS dan meng-cache-nya di CDN",
              "mendistribusikan trafik ke beberapa penyedia infrastruktur demi ketahanan tinggi"
            ],
            "a": 0,
            "explain": "[build] command berperan untuk menetapkan perintah build yang dijalankan Netlify sebelum memublikasikan aset."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `[context.deploy-preview]` pada topik Konfigurasi netlify.toml di Netlify?",
            "options": [
              "memeriksa daftar berkas aktual hasil publish untuk memastikan aset dan _redirects terunggah",
              "menimpa perintah build atau variabel lingkungan khusus untuk Deploy Preview PR",
              "mengelola build, routing SPA, proxy API, dan keamanan HTTP sebagai kode di Git",
              "mendistribusikan berkas statis dan aset hasil build ke node edge di seluruh dunia"
            ],
            "a": 1,
            "explain": "[context.deploy-preview] berperan untuk menimpa perintah build atau variabel lingkungan khusus untuk Deploy Preview PR."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Netlify berikut agar dapat mendeklarasikan aturan pengalihan URL atau rewrite proxy terstruktur di netlify.toml:",
            "code": "[[___]]\n  from = \"/*\"\n  to = \"/index.html\"\n  status = 200",
            "accept": [
              "redirects"
            ],
            "explain": "Gunakan redirects untuk mendeklarasikan aturan pengalihan URL atau rewrite proxy terstruktur di netlify.toml."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `[[headers]]` pada topik Konfigurasi netlify.toml di Netlify?",
            "options": [
              "melayani konten tujuan (seperti /index.html atau API proxy) tanpa mengubah URL di browser",
              "mencegah halaman situs disematkan di dalam iframe pihak lain (anti clickjacking)",
              "fungsi serverless yang dijalankan otomatis secara berkala berdasarkan ekspresi cron",
              "menambahkan header keamanan HTTP atau Cache-Control untuk pola jalur tertentu"
            ],
            "a": 3,
            "explain": "[[headers]] berperan untuk menambahkan header keamanan HTTP atau Cache-Control untuk pola jalur tertentu."
          }
        ]
      },
      {
        "id": "netlify-3",
        "level": "Dasar",
        "title": "Netlify CLI & Local Dev",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Netlify (Netlify CLI & Local Dev), perintah atau konsep yang berfungsi untuk menjalankan server lokal lengkap dengan simulasi redirects, headers, dan Netlify Functions adalah",
            "options": [
              "Build Cache Persistence",
              "Multi-Site Same Repo",
              "netlify dev",
              "Deploy Notifications"
            ],
            "a": 2,
            "explain": "netlify dev digunakan untuk menjalankan server lokal lengkap dengan simulasi redirects, headers, dan Netlify Functions."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Netlify CLI & Local Dev), perintah atau konsep yang berfungsi untuk menerbitkan folder build langsung ke situs produksi dari terminal adalah",
            "options": [
              "Build Hooks",
              "On-Demand Builders / SWR",
              "Build Log Diagnostics",
              "netlify deploy --prod"
            ],
            "a": 3,
            "explain": "netlify deploy --prod digunakan untuk menerbitkan folder build langsung ke situs produksi dari terminal."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Netlify CLI & Local Dev), perintah atau konsep yang berfungsi untuk menghubungkan direktori lokal dengan proyek situs di akun Netlify adalah",
            "options": [
              "netlify init / link",
              "Netlify Analytics (Server-Side)",
              "Asset Fingerprinting",
              "Incremental Builds"
            ],
            "a": 0,
            "explain": "netlify init / link digunakan untuk menghubungkan direktori lokal dengan proyek situs di akun Netlify."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Netlify CLI & Local Dev), perintah atau konsep yang berfungsi untuk mengimpor seluruh pasangan kunci dari berkas .env lokal ke pengaturan situs Netlify adalah",
            "options": [
              "Webhook-Driven Cache Invalidation",
              "netlify env:import",
              "Feature Flag Caching Key",
              "Deploy-Scoped Blobs"
            ],
            "a": 1,
            "explain": "netlify env:import digunakan untuk mengimpor seluruh pasangan kunci dari berkas .env lokal ke pengaturan situs Netlify."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Netlify CLI & Local Dev), perintah atau konsep yang berfungsi untuk membuka terowongan HTTPS publik sementara untuk membagikan server lokal ke klien adalah",
            "options": [
              "CSP Report-Only Rollout",
              "Cron Sync External API",
              "netlify dev --live",
              "Custom SAML SSO"
            ],
            "a": 2,
            "explain": "netlify dev --live digunakan untuk membuka terowongan HTTPS publik sementara untuk membagikan server lokal ke klien."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Netlify berikut agar dapat menjalankan server lokal lengkap dengan simulasi redirects, headers, dan Netlify Functions:",
            "code": "npx ___ dev",
            "accept": [
              "netlify"
            ],
            "explain": "Gunakan netlify untuk menjalankan server lokal lengkap dengan simulasi redirects, headers, dan Netlify Functions."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Netlify berikut agar dapat menerbitkan folder build langsung ke situs produksi dari terminal:",
            "code": "netlify deploy ___",
            "accept": [
              "--prod"
            ],
            "explain": "Gunakan --prod untuk menerbitkan folder build langsung ke situs produksi dari terminal."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `netlify init / link` pada topik Netlify CLI & Local Dev di Netlify?",
            "options": [
              "menghubungkan direktori lokal dengan proyek situs di akun Netlify",
              "membatasi sumber skrip, gambar, dan gaya yang boleh dimuat browser untuk mencegah XSS",
              "menetapkan rute URL kustom (seperti /api/users/:id) langsung di dalam berkas fungsi",
              "API bawaan untuk membaca, menetapkan, dan menghapus cookie HTTP di edge"
            ],
            "a": 0,
            "explain": "netlify init / link berperan untuk menghubungkan direktori lokal dengan proyek situs di akun Netlify."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `netlify env:import` pada topik Netlify CLI & Local Dev di Netlify?",
            "options": [
              "meneruskan permintaan ke rute atau aset berikutnya lalu memodifikasi respons HTML yang kembali",
              "mengimpor seluruh pasangan kunci dari berkas .env lokal ke pengaturan situs Netlify",
              "penyimpanan data biner dan JSON terkelola yang mudah diakses langsung dari Functions dan Edge",
              "sertifikat HTTPS gratis yang diterbitkan dan diperpanjang otomatis untuk domain kustom"
            ],
            "a": 1,
            "explain": "netlify env:import berperan untuk mengimpor seluruh pasangan kunci dari berkas .env lokal ke pengaturan situs Netlify."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `netlify dev --live` pada topik Netlify CLI & Local Dev di Netlify?",
            "options": [
              "memetakan branch seperti staging otomatis menjadi staging.domainmu.com",
              "variabel otomatis berisi URL utama yang mewakili deploy produksi atau preview saat ini",
              "membuka terowongan HTTPS publik sementara untuk membagikan server lokal ke klien",
              "ekstensi modular yang berjalan pada fase build seperti onPreBuild, onBuild, dan onPostBuild"
            ],
            "a": 2,
            "explain": "netlify dev --live berperan untuk membuka terowongan HTTPS publik sementara untuk membagikan server lokal ke klien."
          }
        ]
      },
      {
        "id": "netlify-4",
        "level": "Dasar",
        "title": "Redirects, Rewrites & SPA Routing",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Netlify (Redirects, Rewrites & SPA Routing), perintah atau konsep yang berfungsi untuk melayani konten tujuan (seperti /index.html atau API proxy) tanpa mengubah URL di browser adalah",
            "options": [
              "Netlify OpenAPI",
              "Status 200 Rewrite",
              "Data Unification Layer",
              "Zero-JS Redirect Localization"
            ],
            "a": 1,
            "explain": "Status 200 Rewrite digunakan untuk melayani konten tujuan (seperti /index.html atau API proxy) tanpa mengubah URL di browser."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Redirects, Rewrites & SPA Routing), perintah atau konsep yang berfungsi untuk mengalihkan URL lama ke URL baru secara permanen sembari memindahkan nilai SEO adalah",
            "options": [
              "HTML Stream Transformation",
              "CORS Strict Origin Check",
              "Status 301 Permanent Redirect",
              "Async Job Offloading"
            ],
            "a": 2,
            "explain": "Status 301 Permanent Redirect digunakan untuk mengalihkan URL lama ke URL baru secara permanen sembari memindahkan nilai SEO."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Redirects, Rewrites & SPA Routing), perintah atau konsep yang berfungsi untuk memaksa aturan redirect/rewrite berjalan meski ada berkas statis dengan nama sama adalah",
            "options": [
              "Streaming Large Uploads",
              "Team-Level Env Vars",
              "Edge Rate Limiter AI",
              "force = true"
            ],
            "a": 3,
            "explain": "force = true digunakan untuk memaksa aturan redirect/rewrite berjalan meski ada berkas statis dengan nama sama."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Redirects, Rewrites & SPA Routing), perintah atau konsep yang berfungsi untuk menangkap sisa segmen path wildcard (*) untuk diteruskan ke URL tujuan adalah",
            "options": [
              "Splat (:splat)",
              "Prompt Caching di Blobs",
              "Structured Data JSON-LD",
              "Instant Rollback Safety Net"
            ],
            "a": 0,
            "explain": "Splat (:splat) digunakan untuk menangkap sisa segmen path wildcard (*) untuk diteruskan ke URL tujuan."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Redirects, Rewrites & SPA Routing), perintah atau konsep yang berfungsi untuk format teks baris-per-baris alternatif netlify.toml di dalam folder publish adalah",
            "options": [
              "Multi-Cloud Edge Network",
              "Berkas _redirects",
              "Functions + Edge Functions + Blobs",
              "Instant Rollbacks"
            ],
            "a": 1,
            "explain": "Berkas _redirects digunakan untuk format teks baris-per-baris alternatif netlify.toml di dalam folder publish."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Status 200 Rewrite` pada topik Redirects, Rewrites & SPA Routing di Netlify?",
            "options": [
              "direktori default tempat berkas fungsi backend serverless otomatis ditemukan dan di-deploy",
              "melayani konten tujuan (seperti /index.html atau API proxy) tanpa mengubah URL di browser",
              "menyediakan informasi negara, wilayah, dan zona waktu pengunjung langsung di Edge Function",
              "lapisan proteksi tambahan bawaan Netlify Forms untuk memblokir spam"
            ],
            "a": 1,
            "explain": "Status 200 Rewrite berperan untuk melayani konten tujuan (seperti /index.html atau API proxy) tanpa mengubah URL di browser."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Status 301 Permanent Redirect` pada topik Redirects, Rewrites & SPA Routing di Netlify?",
            "options": [
              "mengirim data formulir via fetch POST berformat application/x-www-form-urlencoded di React/Vue",
              "layanan DNS terkelola yang memudahkan penerbitan SSL wildcard dan branch subdomain otomatis",
              "mengalihkan URL lama ke URL baru secara permanen sembari memindahkan nilai SEO",
              "mengunci nilai variabel rahasia agar tidak terlihat di UI maupun log build"
            ],
            "a": 2,
            "explain": "Status 301 Permanent Redirect berperan untuk mengalihkan URL lama ke URL baru secara permanen sembari memindahkan nilai SEO."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `force = true` pada topik Redirects, Rewrites & SPA Routing di Netlify?",
            "options": [
              "memberikan kunci API berbeda untuk Production, Deploy Preview, dan Branch Deploys",
              "menyimpan respons cache di lapisan Durable Cache global agar tetap bertahan lintas node edge",
              "menentukan subfolder paket utama tempat Netlify menjalankan instalasi dan build di monorepo",
              "memaksa aturan redirect/rewrite berjalan meski ada berkas statis dengan nama sama"
            ],
            "a": 3,
            "explain": "force = true berperan untuk memaksa aturan redirect/rewrite berjalan meski ada berkas statis dengan nama sama."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Netlify berikut agar dapat menangkap sisa segmen path wildcard (*) untuk diteruskan ke URL tujuan:",
            "code": "/api/*  https://backend.example.com/:___  200",
            "accept": [
              "splat"
            ],
            "explain": "Gunakan splat untuk menangkap sisa segmen path wildcard (*) untuk diteruskan ke URL tujuan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Berkas _redirects` pada topik Redirects, Rewrites & SPA Routing di Netlify?",
            "options": [
              "menampilkan status build dan tautan Deploy Preview langsung di halaman pull request",
              "format teks baris-per-baris alternatif netlify.toml di dalam folder publish",
              "menyediakan halaman 404 kustom ramah pengguna saat rute statis tidak ditemukan",
              "menerbitkan pratinjau ber-URL tetap dari CI tanpa mengganti situs produksi"
            ],
            "a": 1,
            "explain": "Berkas _redirects berperan untuk format teks baris-per-baris alternatif netlify.toml di dalam folder publish."
          }
        ]
      },
      {
        "id": "netlify-5",
        "level": "Dasar",
        "title": "Headers & Keamanan HTTP",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Netlify (Headers & Keamanan HTTP), perintah atau konsep yang berfungsi untuk membatasi sumber skrip, gambar, dan gaya yang boleh dimuat browser untuk mencegah XSS adalah",
            "options": [
              "Content-Security-Policy (CSP)",
              "Timeout Budgeting",
              "API Key Hiding via Edge",
              "Dynamic Sitemap Function"
            ],
            "a": 0,
            "explain": "Content-Security-Policy (CSP) digunakan untuk membatasi sumber skrip, gambar, dan gaya yang boleh dimuat browser untuk mencegah XSS."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Headers & Keamanan HTTP), perintah atau konsep yang berfungsi untuk memastikan browser selalu memakai HTTPS saat mengunjungi domain situs adalah",
            "options": [
              "Canonical Domain Redirect",
              "Strict-Transport-Security",
              "Inspecting Deploy File Browser",
              "netlify.toml + Redirects + Headers"
            ],
            "a": 1,
            "explain": "Strict-Transport-Security digunakan untuk memastikan browser selalu memakai HTTPS saat mengunjungi domain situs."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Headers & Keamanan HTTP), perintah atau konsep yang berfungsi untuk mencegah halaman situs disematkan di dalam iframe pihak lain (anti clickjacking) adalah",
            "options": [
              "Atomic Deploys + Instant Rollback",
              "Deploy Previews",
              "X-Frame-Options: DENY",
              "[[headers]]"
            ],
            "a": 2,
            "explain": "X-Frame-Options: DENY digunakan untuk mencegah halaman situs disematkan di dalam iframe pihak lain (anti clickjacking)."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Headers & Keamanan HTTP), perintah atau konsep yang berfungsi untuk mengizinkan browser menyimpan aset ber-hash dalam jangka panjang tanpa validasi ulang adalah",
            "options": [
              "[[redirects]]",
              "Status 200 Rewrite",
              "X-Frame-Options: DENY",
              "Cache-Control: immutable"
            ],
            "a": 3,
            "explain": "Cache-Control: immutable digunakan untuk mengizinkan browser menyimpan aset ber-hash dalam jangka panjang tanpa validasi ulang."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Headers & Keamanan HTTP), perintah atau konsep yang berfungsi untuk berkas teks deklaratif di folder publish untuk mengatur header respons per pola rute adalah",
            "options": [
              "Berkas _headers",
              "Strict-Transport-Security",
              "Background Functions (-background)",
              "data-netlify=\"true\""
            ],
            "a": 0,
            "explain": "Berkas _headers digunakan untuk berkas teks deklaratif di folder publish untuk mengatur header respons per pola rute."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Content-Security-Policy (CSP)` pada topik Headers & Keamanan HTTP di Netlify?",
            "options": [
              "membatasi sumber skrip, gambar, dan gaya yang boleh dimuat browser untuk mencegah XSS",
              "menandai halaman atau respons API dengan tag semantik agar mudah dibersihkan secara selektif",
              "mengonfigurasi parameter plugin secara deklaratif di repositori",
              "mengunci seluruh situs atau Deploy Preview menggunakan kata sandi sederhana sebelum peluncuran"
            ],
            "a": 0,
            "explain": "Content-Security-Policy (CSP) berperan untuk membatasi sumber skrip, gambar, dan gaya yang boleh dimuat browser untuk mencegah XSS."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Strict-Transport-Security` pada topik Headers & Keamanan HTTP di Netlify?",
            "options": [
              "menghubungkan beberapa situs Netlify berbeda ke satu repositori monorepo dengan base path berbeda",
              "memastikan browser selalu memakai HTTPS saat mengunjungi domain situs",
              "mengirim status sukses atau gagal build ke Slack, email, atau webhook kustom",
              "menahan lonjakan permintaan pada endpoint API langsung di Edge Function sebelum menyentuh backend"
            ],
            "a": 1,
            "explain": "Strict-Transport-Security berperan untuk memastikan browser selalu memakai HTTPS saat mengunjungi domain situs."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `X-Frame-Options: DENY` pada topik Headers & Keamanan HTTP di Netlify?",
            "options": [
              "merender halaman berat pertama kali saat diminta lalu menyimpannya di CDN",
              "menganalisis durasi tiap langkah build untuk menemukan paket atau skrip yang lambat",
              "mencegah halaman situs disematkan di dalam iframe pihak lain (anti clickjacking)",
              "menghasilkan HTML statis untuk landing page agar skor LCP dan SEO maksimal"
            ],
            "a": 2,
            "explain": "X-Frame-Options: DENY berperan untuk mencegah halaman situs disematkan di dalam iframe pihak lain (anti clickjacking)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Cache-Control: immutable` pada topik Headers & Keamanan HTTP di Netlify?",
            "options": [
              "menggunakan nama berkas ber-hash (Vite/Webpack) agar cache CDN bisa bertahan 1 tahun penuh",
              "melewati regenerasi halaman yang tidak terpengaruh perubahan konten untuk mempercepat waktu terbit",
              "menyajikan versi kanonik bersih untuk crawler mesin pencari saat menjalankan eksperimen",
              "mengizinkan browser menyimpan aset ber-hash dalam jangka panjang tanpa validasi ulang"
            ],
            "a": 3,
            "explain": "Cache-Control: immutable berperan untuk mengizinkan browser menyimpan aset ber-hash dalam jangka panjang tanpa validasi ulang."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Berkas _headers` pada topik Headers & Keamanan HTTP di Netlify?",
            "options": [
              "berkas teks deklaratif di folder publish untuk mengatur header respons per pola rute",
              "menggunakan header Vary agar tiap varian eksperimen tetap ter-cache rapi di CDN",
              "menyimpan data Blob yang terikat pada satu versi deploy dan otomatis dibersihkan saat deploy usang",
              "memastikan pengulangan otomatis tugas latar belakang tidak menimbulkan efek samping ganda"
            ],
            "a": 0,
            "explain": "Berkas _headers berperan untuk berkas teks deklaratif di folder publish untuk mengatur header respons per pola rute."
          }
        ]
      },
      {
        "id": "netlify-6",
        "level": "Dasar",
        "title": "Netlify Functions (Serverless)",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Netlify (Netlify Functions (Serverless)), perintah atau konsep yang berfungsi untuk direktori default tempat berkas fungsi backend serverless otomatis ditemukan dan di-deploy adalah",
            "options": [
              "Atomic Deploys",
              "[context.deploy-preview]",
              "netlify dev --live",
              "netlify/functions/"
            ],
            "a": 3,
            "explain": "netlify/functions/ digunakan untuk direktori default tempat berkas fungsi backend serverless otomatis ditemukan dan di-deploy."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Netlify Functions (Serverless)), perintah atau konsep yang berfungsi untuk format handler Netlify Functions v2 yang menerima Request standar dan mengembalikan Response adalah",
            "options": [
              "Modern Web Request/Response",
              "netlify env:import",
              "Content-Security-Policy (CSP)",
              "config.path"
            ],
            "a": 0,
            "explain": "Modern Web Request/Response digunakan untuk format handler Netlify Functions v2 yang menerima Request standar dan mengembalikan Response."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Netlify Functions (Serverless)), perintah atau konsep yang berfungsi untuk menetapkan rute URL kustom (seperti /api/users/:id) langsung di dalam berkas fungsi adalah",
            "options": [
              "Modern Web Request/Response",
              "config.path",
              "context.next()",
              "Netlify Blobs"
            ],
            "a": 1,
            "explain": "config.path digunakan untuk menetapkan rute URL kustom (seperti /api/users/:id) langsung di dalam berkas fungsi."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Netlify Functions (Serverless)), perintah atau konsep yang berfungsi untuk fungsi asinkron yang dapat berjalan hingga 15 menit untuk tugas berat seperti ekspor PDF adalah",
            "options": [
              "reCAPTCHA / Akismet Filter",
              "Branch Subdomains",
              "Background Functions (-background)",
              "DEPLOY_PRIME_URL"
            ],
            "a": 2,
            "explain": "Background Functions (-background) digunakan untuk fungsi asinkron yang dapat berjalan hingga 15 menit untuk tugas berat seperti ekspor PDF."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Netlify Functions (Serverless)), perintah atau konsep yang berfungsi untuk fungsi serverless yang dijalankan otomatis secara berkala berdasarkan ekspresi cron adalah",
            "options": [
              "Secret Env Values",
              "Stale-While-Revalidate CDN",
              "ignore Command",
              "Scheduled Functions"
            ],
            "a": 3,
            "explain": "Scheduled Functions digunakan untuk fungsi serverless yang dijalankan otomatis secara berkala berdasarkan ekspresi cron."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `netlify/functions/` pada topik Netlify Functions (Serverless) di Netlify?",
            "options": [
              "mengalirkan log trafik CDN dan fungsi ke Datadog, New Relic, atau S3",
              "mengizinkan Netlify mengakses submodul privat Git secara aman saat build",
              "hanya memperbarui halaman yang terkait konten berubah lewat Cache-Tag alih-alih rebuild penuh",
              "direktori default tempat berkas fungsi backend serverless otomatis ditemukan dan di-deploy"
            ],
            "a": 3,
            "explain": "netlify/functions/ berperan untuk direktori default tempat berkas fungsi backend serverless otomatis ditemukan dan di-deploy."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Netlify berikut agar dapat format handler Netlify Functions v2 yang menerima Request standar dan mengembalikan Response:",
            "code": "export default async (req, context) => {\n  return Response.___({ ok: true });\n};",
            "accept": [
              "json"
            ],
            "explain": "Gunakan json untuk format handler Netlify Functions v2 yang menerima Request standar dan mengembalikan Response."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `config.path` pada topik Netlify Functions (Serverless) di Netlify?",
            "options": [
              "memvalidasi header Origin di Functions agar API hanya dapat dipanggil oleh domain resmi",
              "menetapkan rute URL kustom (seperti /api/users/:id) langsung di dalam berkas fungsi",
              "memicu Background Function dari API utama lalu langsung mengembalikan status 202 Accepted",
              "memisahkan persetujuan rilis produksi dari penggabungan kode harian di Git"
            ],
            "a": 1,
            "explain": "config.path berperan untuk menetapkan rute URL kustom (seperti /api/users/:id) langsung di dalam berkas fungsi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Background Functions (-background)` pada topik Netlify Functions (Serverless) di Netlify?",
            "options": [
              "mengelola token bersama lintas situs dari satu tempat dengan kontrol akses ketat",
              "membatasi permintaan inferensi per IP/pengguna agar kuota API tetap aman",
              "fungsi asinkron yang dapat berjalan hingga 15 menit untuk tugas berat seperti ekspor PDF",
              "mengunci versi Node.js build agar tidak terjadi perbedaan perilaku antara lokal dan Netlify"
            ],
            "a": 2,
            "explain": "Background Functions (-background) berperan untuk fungsi asinkron yang dapat berjalan hingga 15 menit untuk tugas berat seperti ekspor PDF."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Scheduled Functions` pada topik Netlify Functions (Serverless) di Netlify?",
            "options": [
              "menyisipkan metadata schema.org yang valid agar rich snippet tampil di hasil pencarian",
              "memulihkan produksi dalam detik jika regresi ditemukan pasca-rilis",
              "menjaga kecepatan CDN maksimal sambil memperbarui konten dinamis secara presisi",
              "fungsi serverless yang dijalankan otomatis secara berkala berdasarkan ekspresi cron"
            ],
            "a": 3,
            "explain": "Scheduled Functions berperan untuk fungsi serverless yang dijalankan otomatis secara berkala berdasarkan ekspresi cron."
          }
        ]
      },
      {
        "id": "netlify-7",
        "level": "Dasar",
        "title": "Netlify Edge Functions (Deno)",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Netlify (Netlify Edge Functions (Deno)), perintah atau konsep yang berfungsi untuk menjalankan TypeScript secara native di edge node terdekat dengan pengguna tanpa build terpisah adalah",
            "options": [
              "netlify/edge-functions/",
              "AJAX Form Submission (SPA)",
              "Deno Runtime di Edge",
              "Netlify DNS"
            ],
            "a": 2,
            "explain": "Deno Runtime di Edge digunakan untuk menjalankan TypeScript secara native di edge node terdekat dengan pengguna tanpa build terpisah."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Netlify Edge Functions (Deno)), perintah atau konsep yang berfungsi untuk folder konvensi untuk menempatkan Edge Functions yang mencegat request sebelum origin adalah",
            "options": [
              "allowed_domains Image CDN",
              "Context-Specific Values",
              "durable Directive",
              "netlify/edge-functions/"
            ],
            "a": 3,
            "explain": "netlify/edge-functions/ digunakan untuk folder konvensi untuk menempatkan Edge Functions yang mencegat request sebelum origin."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Netlify Edge Functions (Deno)), perintah atau konsep yang berfungsi untuk menyediakan informasi negara, wilayah, dan zona waktu pengunjung langsung di Edge Function adalah",
            "options": [
              "context.geo",
              "purgeCache({ tags })",
              "utils.cache.save/restore",
              "Basic Auth Header"
            ],
            "a": 0,
            "explain": "context.geo digunakan untuk menyediakan informasi negara, wilayah, dan zona waktu pengunjung langsung di Edge Function."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Netlify Edge Functions (Deno)), perintah atau konsep yang berfungsi untuk meneruskan permintaan ke rute atau aset berikutnya lalu memodifikasi respons HTML yang kembali adalah",
            "options": [
              "Password Protection",
              "context.next()",
              "GitHub Commit Checks",
              "Graceful Error Page (404.html)"
            ],
            "a": 1,
            "explain": "context.next() digunakan untuk meneruskan permintaan ke rute atau aset berikutnya lalu memodifikasi respons HTML yang kembali."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Netlify Edge Functions (Deno)), perintah atau konsep yang berfungsi untuk API bawaan untuk membaca, menetapkan, dan menghapus cookie HTTP di edge adalah",
            "options": [
              "Rate Limiting di Edge",
              "NETLIFY_AUTH_TOKEN & SITE_ID",
              "context.cookies",
              "Edge Geolocation Routing"
            ],
            "a": 2,
            "explain": "context.cookies digunakan untuk API bawaan untuk membaca, menetapkan, dan menghapus cookie HTTP di edge."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Deno Runtime di Edge` pada topik Netlify Edge Functions (Deno) di Netlify?",
            "options": [
              "menelusuri ribuan objek Blob secara terstruktur memakai prefiks folder virtual",
              "menyeragamkan header keamanan dan kebijakan cache di puluhan situs organisasi",
              "menjalankan TypeScript secara native di edge node terdekat dengan pengguna tanpa build terpisah",
              "menyimpan jawaban AI untuk pertanyaan berulang guna menghemat biaya token"
            ],
            "a": 2,
            "explain": "Deno Runtime di Edge berperan untuk menjalankan TypeScript secara native di edge node terdekat dengan pengguna tanpa build terpisah."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `netlify/edge-functions/` pada topik Netlify Edge Functions (Deno) di Netlify?",
            "options": [
              "menyimpan kunci LLM di environment server Netlify agar tidak pernah terekspos ke frontend",
              "menghasilkan sitemap.xml terbaru dari CMS dan meng-cache-nya di CDN",
              "mendistribusikan trafik ke beberapa penyedia infrastruktur demi ketahanan tinggi",
              "folder konvensi untuk menempatkan Edge Functions yang mencegat request sebelum origin"
            ],
            "a": 3,
            "explain": "netlify/edge-functions/ berperan untuk folder konvensi untuk menempatkan Edge Functions yang mencegat request sebelum origin."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `context.geo` pada topik Netlify Edge Functions (Deno) di Netlify?",
            "options": [
              "menyediakan informasi negara, wilayah, dan zona waktu pengunjung langsung di Edge Function",
              "memeriksa daftar berkas aktual hasil publish untuk memastikan aset dan _redirects terunggah",
              "mengelola build, routing SPA, proxy API, dan keamanan HTTP sebagai kode di Git",
              "mendistribusikan berkas statis dan aset hasil build ke node edge di seluruh dunia"
            ],
            "a": 0,
            "explain": "context.geo berperan untuk menyediakan informasi negara, wilayah, dan zona waktu pengunjung langsung di Edge Function."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `context.next()` pada topik Netlify Edge Functions (Deno) di Netlify?",
            "options": [
              "membuat tautan pratinjau terisolasi untuk setiap pull request agar mudah ditinjau tim",
              "meneruskan permintaan ke rute atau aset berikutnya lalu memodifikasi respons HTML yang kembali",
              "menambahkan header keamanan HTTP atau Cache-Control untuk pola jalur tertentu",
              "mengalihkan URL lama ke URL baru secara permanen sembari memindahkan nilai SEO"
            ],
            "a": 1,
            "explain": "context.next() berperan untuk meneruskan permintaan ke rute atau aset berikutnya lalu memodifikasi respons HTML yang kembali."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `context.cookies` pada topik Netlify Edge Functions (Deno) di Netlify?",
            "options": [
              "melayani konten tujuan (seperti /index.html atau API proxy) tanpa mengubah URL di browser",
              "mencegah halaman situs disematkan di dalam iframe pihak lain (anti clickjacking)",
              "API bawaan untuk membaca, menetapkan, dan menghapus cookie HTTP di edge",
              "fungsi serverless yang dijalankan otomatis secara berkala berdasarkan ekspresi cron"
            ],
            "a": 2,
            "explain": "context.cookies berperan untuk API bawaan untuk membaca, menetapkan, dan menghapus cookie HTTP di edge."
          }
        ]
      },
      {
        "id": "netlify-8",
        "level": "Dasar",
        "title": "Netlify Forms (Formulir Tanpa Backend)",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Netlify (Netlify Forms (Formulir Tanpa Backend)), perintah atau konsep yang berfungsi untuk atribut HTML yang membuat Netlify otomatis menangkap pengiriman formulir tanpa kode server adalah",
            "options": [
              "Build Cache Persistence",
              "data-netlify=\"true\"",
              "Multi-Site Same Repo",
              "Deploy Notifications"
            ],
            "a": 1,
            "explain": "data-netlify=\"true\" digunakan untuk atribut HTML yang membuat Netlify otomatis menangkap pengiriman formulir tanpa kode server."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Netlify Forms (Formulir Tanpa Backend)), perintah atau konsep yang berfungsi untuk kolom input tersembunyi untuk menjebak dan menyaring kiriman spam bot otomatis adalah",
            "options": [
              "Build Hooks",
              "On-Demand Builders / SWR",
              "Honeypot Field",
              "Build Log Diagnostics"
            ],
            "a": 2,
            "explain": "Honeypot Field digunakan untuk kolom input tersembunyi untuk menjebak dan menyaring kiriman spam bot otomatis."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Netlify Forms (Formulir Tanpa Backend)), perintah atau konsep yang berfungsi untuk mengirim email, Slack, atau webhook otomatis setiap kali ada pengunjung mengisi formulir adalah",
            "options": [
              "Netlify Analytics (Server-Side)",
              "Asset Fingerprinting",
              "Incremental Builds",
              "Form Submission Notifications"
            ],
            "a": 3,
            "explain": "Form Submission Notifications digunakan untuk mengirim email, Slack, atau webhook otomatis setiap kali ada pengunjung mengisi formulir."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Netlify Forms (Formulir Tanpa Backend)), perintah atau konsep yang berfungsi untuk mengirim data formulir via fetch POST berformat application/x-www-form-urlencoded di React/Vue adalah",
            "options": [
              "AJAX Form Submission (SPA)",
              "Webhook-Driven Cache Invalidation",
              "Feature Flag Caching Key",
              "Deploy-Scoped Blobs"
            ],
            "a": 0,
            "explain": "AJAX Form Submission (SPA) digunakan untuk mengirim data formulir via fetch POST berformat application/x-www-form-urlencoded di React/Vue."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Netlify Forms (Formulir Tanpa Backend)), perintah atau konsep yang berfungsi untuk lapisan proteksi tambahan bawaan Netlify Forms untuk memblokir spam adalah",
            "options": [
              "CSP Report-Only Rollout",
              "reCAPTCHA / Akismet Filter",
              "Cron Sync External API",
              "Custom SAML SSO"
            ],
            "a": 1,
            "explain": "reCAPTCHA / Akismet Filter digunakan untuk lapisan proteksi tambahan bawaan Netlify Forms untuk memblokir spam."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Netlify berikut agar dapat atribut HTML yang membuat Netlify otomatis menangkap pengiriman formulir tanpa kode server:",
            "code": "<form name=\"kontak\" method=\"POST\" ___=\"true\">",
            "accept": [
              "data-netlify"
            ],
            "explain": "Gunakan data-netlify untuk atribut HTML yang membuat Netlify otomatis menangkap pengiriman formulir tanpa kode server."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Honeypot Field` pada topik Netlify Forms (Formulir Tanpa Backend) di Netlify?",
            "options": [
              "menimpa perintah build atau variabel lingkungan khusus untuk Deploy Preview PR",
              "membuka terowongan HTTPS publik sementara untuk membagikan server lokal ke klien",
              "kolom input tersembunyi untuk menjebak dan menyaring kiriman spam bot otomatis",
              "memastikan browser selalu memakai HTTPS saat mengunjungi domain situs"
            ],
            "a": 2,
            "explain": "Honeypot Field berperan untuk kolom input tersembunyi untuk menjebak dan menyaring kiriman spam bot otomatis."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Form Submission Notifications` pada topik Netlify Forms (Formulir Tanpa Backend) di Netlify?",
            "options": [
              "membatasi sumber skrip, gambar, dan gaya yang boleh dimuat browser untuk mencegah XSS",
              "menetapkan rute URL kustom (seperti /api/users/:id) langsung di dalam berkas fungsi",
              "API bawaan untuk membaca, menetapkan, dan menghapus cookie HTTP di edge",
              "mengirim email, Slack, atau webhook otomatis setiap kali ada pengunjung mengisi formulir"
            ],
            "a": 3,
            "explain": "Form Submission Notifications berperan untuk mengirim email, Slack, atau webhook otomatis setiap kali ada pengunjung mengisi formulir."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `AJAX Form Submission (SPA)` pada topik Netlify Forms (Formulir Tanpa Backend) di Netlify?",
            "options": [
              "mengirim data formulir via fetch POST berformat application/x-www-form-urlencoded di React/Vue",
              "meneruskan permintaan ke rute atau aset berikutnya lalu memodifikasi respons HTML yang kembali",
              "penyimpanan data biner dan JSON terkelola yang mudah diakses langsung dari Functions dan Edge",
              "sertifikat HTTPS gratis yang diterbitkan dan diperpanjang otomatis untuk domain kustom"
            ],
            "a": 0,
            "explain": "AJAX Form Submission (SPA) berperan untuk mengirim data formulir via fetch POST berformat application/x-www-form-urlencoded di React/Vue."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `reCAPTCHA / Akismet Filter` pada topik Netlify Forms (Formulir Tanpa Backend) di Netlify?",
            "options": [
              "memetakan branch seperti staging otomatis menjadi staging.domainmu.com",
              "lapisan proteksi tambahan bawaan Netlify Forms untuk memblokir spam",
              "variabel otomatis berisi URL utama yang mewakili deploy produksi atau preview saat ini",
              "ekstensi modular yang berjalan pada fase build seperti onPreBuild, onBuild, dan onPostBuild"
            ],
            "a": 1,
            "explain": "reCAPTCHA / Akismet Filter berperan untuk lapisan proteksi tambahan bawaan Netlify Forms untuk memblokir spam."
          }
        ]
      },
      {
        "id": "netlify-9",
        "level": "Dasar",
        "title": "Netlify Blobs & Image CDN",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Netlify (Netlify Blobs & Image CDN), perintah atau konsep yang berfungsi untuk penyimpanan data biner dan JSON terkelola yang mudah diakses langsung dari Functions dan Edge adalah",
            "options": [
              "Netlify Blobs",
              "Netlify OpenAPI",
              "Data Unification Layer",
              "Zero-JS Redirect Localization"
            ],
            "a": 0,
            "explain": "Netlify Blobs digunakan untuk penyimpanan data biner dan JSON terkelola yang mudah diakses langsung dari Functions dan Edge."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Netlify Blobs & Image CDN), perintah atau konsep yang berfungsi untuk membuka namespace penyimpanan Netlify Blobs untuk operasi get, set, dan delete adalah",
            "options": [
              "HTML Stream Transformation",
              "getStore()",
              "CORS Strict Origin Check",
              "Async Job Offloading"
            ],
            "a": 1,
            "explain": "getStore() digunakan untuk membuka namespace penyimpanan Netlify Blobs untuk operasi get, set, dan delete."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Netlify Blobs & Image CDN), perintah atau konsep yang berfungsi untuk mengubah ukuran, memotong, dan mengonversi gambar ke AVIF/WebP otomatis di edge adalah",
            "options": [
              "Streaming Large Uploads",
              "Team-Level Env Vars",
              "Netlify Image CDN (/.netlify/images)",
              "Edge Rate Limiter AI"
            ],
            "a": 2,
            "explain": "Netlify Image CDN (/.netlify/images) digunakan untuk mengubah ukuran, memotong, dan mengonversi gambar ke AVIF/WebP otomatis di edge."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Netlify Blobs & Image CDN), perintah atau konsep yang berfungsi untuk pilihan konsistensi baca Netlify Blobs sesuai kebutuhan akurasi data atau kecepatan maksimal adalah",
            "options": [
              "Prompt Caching di Blobs",
              "Structured Data JSON-LD",
              "Instant Rollback Safety Net",
              "Consistency Strong vs Eventual"
            ],
            "a": 3,
            "explain": "Consistency Strong vs Eventual digunakan untuk pilihan konsistensi baca Netlify Blobs sesuai kebutuhan akurasi data atau kecepatan maksimal."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Netlify Blobs & Image CDN), perintah atau konsep yang berfungsi untuk daftar domain sumber eksternal yang diizinkan ditransformasi oleh Netlify Image CDN adalah",
            "options": [
              "allowed_domains Image CDN",
              "Multi-Cloud Edge Network",
              "Functions + Edge Functions + Blobs",
              "Instant Rollbacks"
            ],
            "a": 0,
            "explain": "allowed_domains Image CDN digunakan untuk daftar domain sumber eksternal yang diizinkan ditransformasi oleh Netlify Image CDN."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Netlify Blobs` pada topik Netlify Blobs & Image CDN di Netlify?",
            "options": [
              "penyimpanan data biner dan JSON terkelola yang mudah diakses langsung dari Functions dan Edge",
              "direktori default tempat berkas fungsi backend serverless otomatis ditemukan dan di-deploy",
              "menyediakan informasi negara, wilayah, dan zona waktu pengunjung langsung di Edge Function",
              "lapisan proteksi tambahan bawaan Netlify Forms untuk memblokir spam"
            ],
            "a": 0,
            "explain": "Netlify Blobs berperan untuk penyimpanan data biner dan JSON terkelola yang mudah diakses langsung dari Functions dan Edge."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Netlify berikut agar dapat membuka namespace penyimpanan Netlify Blobs untuk operasi get, set, dan delete:",
            "code": "import { ___ } from \"@netlify/blobs\";",
            "accept": [
              "getStore"
            ],
            "explain": "Gunakan getStore untuk membuka namespace penyimpanan Netlify Blobs untuk operasi get, set, dan delete."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Netlify Image CDN (/.netlify/images)` pada topik Netlify Blobs & Image CDN di Netlify?",
            "options": [
              "memberikan kunci API berbeda untuk Production, Deploy Preview, dan Branch Deploys",
              "menyimpan respons cache di lapisan Durable Cache global agar tetap bertahan lintas node edge",
              "mengubah ukuran, memotong, dan mengonversi gambar ke AVIF/WebP otomatis di edge",
              "menentukan subfolder paket utama tempat Netlify menjalankan instalasi dan build di monorepo"
            ],
            "a": 2,
            "explain": "Netlify Image CDN (/.netlify/images) berperan untuk mengubah ukuran, memotong, dan mengonversi gambar ke AVIF/WebP otomatis di edge."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Consistency Strong vs Eventual` pada topik Netlify Blobs & Image CDN di Netlify?",
            "options": [
              "API plugin untuk menyimpan direktori khusus ke cache build Netlify",
              "memasang autentikasi HTTP dasar pada rute tertentu melalui konfigurasi header",
              "bilah kolaborasi di Deploy Preview untuk memberi komentar visual yang tersinkron ke GitHub/Linear",
              "pilihan konsistensi baca Netlify Blobs sesuai kebutuhan akurasi data atau kecepatan maksimal"
            ],
            "a": 3,
            "explain": "Consistency Strong vs Eventual berperan untuk pilihan konsistensi baca Netlify Blobs sesuai kebutuhan akurasi data atau kecepatan maksimal."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `allowed_domains Image CDN` pada topik Netlify Blobs & Image CDN di Netlify?",
            "options": [
              "daftar domain sumber eksternal yang diizinkan ditransformasi oleh Netlify Image CDN",
              "menampilkan status build dan tautan Deploy Preview langsung di halaman pull request",
              "menyediakan halaman 404 kustom ramah pengguna saat rute statis tidak ditemukan",
              "menerbitkan pratinjau ber-URL tetap dari CI tanpa mengganti situs produksi"
            ],
            "a": 0,
            "explain": "allowed_domains Image CDN berperan untuk daftar domain sumber eksternal yang diizinkan ditransformasi oleh Netlify Image CDN."
          }
        ]
      },
      {
        "id": "netlify-10",
        "level": "Dasar",
        "title": "Domain Kustom, DNS & Branch Subdomains",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Netlify (Domain Kustom, DNS & Branch Subdomains), perintah atau konsep yang berfungsi untuk layanan DNS terkelola yang memudahkan penerbitan SSL wildcard dan branch subdomain otomatis adalah",
            "options": [
              "Timeout Budgeting",
              "API Key Hiding via Edge",
              "Dynamic Sitemap Function",
              "Netlify DNS"
            ],
            "a": 3,
            "explain": "Netlify DNS digunakan untuk layanan DNS terkelola yang memudahkan penerbitan SSL wildcard dan branch subdomain otomatis."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Domain Kustom, DNS & Branch Subdomains), perintah atau konsep yang berfungsi untuk memetakan branch seperti staging otomatis menjadi staging.domainmu.com adalah",
            "options": [
              "Branch Subdomains",
              "Canonical Domain Redirect",
              "Inspecting Deploy File Browser",
              "netlify.toml + Redirects + Headers"
            ],
            "a": 0,
            "explain": "Branch Subdomains digunakan untuk memetakan branch seperti staging otomatis menjadi staging.domainmu.com."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Domain Kustom, DNS & Branch Subdomains), perintah atau konsep yang berfungsi untuk sertifikat HTTPS gratis yang diterbitkan dan diperpanjang otomatis untuk domain kustom adalah",
            "options": [
              "Atomic Deploys + Instant Rollback",
              "Let’s Encrypt Auto SSL",
              "Deploy Previews",
              "[[headers]]"
            ],
            "a": 1,
            "explain": "Let’s Encrypt Auto SSL digunakan untuk sertifikat HTTPS gratis yang diterbitkan dan diperpanjang otomatis untuk domain kustom."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Domain Kustom, DNS & Branch Subdomains), perintah atau konsep yang berfungsi untuk menetapkan domain utama kanonik agar domain cadangan otomatis dialihkan ke sana adalah",
            "options": [
              "[[redirects]]",
              "Status 200 Rewrite",
              "Primary Domain Alias",
              "X-Frame-Options: DENY"
            ],
            "a": 2,
            "explain": "Primary Domain Alias digunakan untuk menetapkan domain utama kanonik agar domain cadangan otomatis dialihkan ke sana."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Domain Kustom, DNS & Branch Subdomains), perintah atau konsep yang berfungsi untuk membagi persentase trafik produksi ke dua branch Git berbeda untuk uji A/B adalah",
            "options": [
              "Strict-Transport-Security",
              "Background Functions (-background)",
              "data-netlify=\"true\"",
              "Split Testing (Branch-Based)"
            ],
            "a": 3,
            "explain": "Split Testing (Branch-Based) digunakan untuk membagi persentase trafik produksi ke dua branch Git berbeda untuk uji A/B."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Netlify DNS` pada topik Domain Kustom, DNS & Branch Subdomains di Netlify?",
            "options": [
              "menandai halaman atau respons API dengan tag semantik agar mudah dibersihkan secara selektif",
              "mengonfigurasi parameter plugin secara deklaratif di repositori",
              "mengunci seluruh situs atau Deploy Preview menggunakan kata sandi sederhana sebelum peluncuran",
              "layanan DNS terkelola yang memudahkan penerbitan SSL wildcard dan branch subdomain otomatis"
            ],
            "a": 3,
            "explain": "Netlify DNS berperan untuk layanan DNS terkelola yang memudahkan penerbitan SSL wildcard dan branch subdomain otomatis."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Branch Subdomains` pada topik Domain Kustom, DNS & Branch Subdomains di Netlify?",
            "options": [
              "memetakan branch seperti staging otomatis menjadi staging.domainmu.com",
              "menghubungkan beberapa situs Netlify berbeda ke satu repositori monorepo dengan base path berbeda",
              "mengirim status sukses atau gagal build ke Slack, email, atau webhook kustom",
              "menahan lonjakan permintaan pada endpoint API langsung di Edge Function sebelum menyentuh backend"
            ],
            "a": 0,
            "explain": "Branch Subdomains berperan untuk memetakan branch seperti staging otomatis menjadi staging.domainmu.com."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Let’s Encrypt Auto SSL` pada topik Domain Kustom, DNS & Branch Subdomains di Netlify?",
            "options": [
              "merender halaman berat pertama kali saat diminta lalu menyimpannya di CDN",
              "sertifikat HTTPS gratis yang diterbitkan dan diperpanjang otomatis untuk domain kustom",
              "menganalisis durasi tiap langkah build untuk menemukan paket atau skrip yang lambat",
              "menghasilkan HTML statis untuk landing page agar skor LCP dan SEO maksimal"
            ],
            "a": 1,
            "explain": "Let’s Encrypt Auto SSL berperan untuk sertifikat HTTPS gratis yang diterbitkan dan diperpanjang otomatis untuk domain kustom."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Primary Domain Alias` pada topik Domain Kustom, DNS & Branch Subdomains di Netlify?",
            "options": [
              "menggunakan nama berkas ber-hash (Vite/Webpack) agar cache CDN bisa bertahan 1 tahun penuh",
              "melewati regenerasi halaman yang tidak terpengaruh perubahan konten untuk mempercepat waktu terbit",
              "menetapkan domain utama kanonik agar domain cadangan otomatis dialihkan ke sana",
              "menyajikan versi kanonik bersih untuk crawler mesin pencari saat menjalankan eksperimen"
            ],
            "a": 2,
            "explain": "Primary Domain Alias berperan untuk menetapkan domain utama kanonik agar domain cadangan otomatis dialihkan ke sana."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Split Testing (Branch-Based)` pada topik Domain Kustom, DNS & Branch Subdomains di Netlify?",
            "options": [
              "menggunakan header Vary agar tiap varian eksperimen tetap ter-cache rapi di CDN",
              "menyimpan data Blob yang terikat pada satu versi deploy dan otomatis dibersihkan saat deploy usang",
              "memastikan pengulangan otomatis tugas latar belakang tidak menimbulkan efek samping ganda",
              "membagi persentase trafik produksi ke dua branch Git berbeda untuk uji A/B"
            ],
            "a": 3,
            "explain": "Split Testing (Branch-Based) berperan untuk membagi persentase trafik produksi ke dua branch Git berbeda untuk uji A/B."
          }
        ]
      },
      {
        "id": "netlify-11",
        "level": "Menengah",
        "title": "Environment Variables & Scopes",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Netlify (Environment Variables & Scopes), perintah atau konsep yang berfungsi untuk membatasi ketersediaan variabel hanya pada tahap build atau runtime fungsi demi keamanan adalah",
            "options": [
              "Atomic Deploys",
              "[context.deploy-preview]",
              "Scoped Env (Builds / Functions)",
              "netlify dev --live"
            ],
            "a": 2,
            "explain": "Scoped Env (Builds / Functions) digunakan untuk membatasi ketersediaan variabel hanya pada tahap build atau runtime fungsi demi keamanan."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Environment Variables & Scopes), perintah atau konsep yang berfungsi untuk memberikan kunci API berbeda untuk Production, Deploy Preview, dan Branch Deploys adalah",
            "options": [
              "netlify env:import",
              "Content-Security-Policy (CSP)",
              "config.path",
              "Context-Specific Values"
            ],
            "a": 3,
            "explain": "Context-Specific Values digunakan untuk memberikan kunci API berbeda untuk Production, Deploy Preview, dan Branch Deploys."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Environment Variables & Scopes), perintah atau konsep yang berfungsi untuk mengunci nilai variabel rahasia agar tidak terlihat di UI maupun log build adalah",
            "options": [
              "Secret Env Values",
              "Modern Web Request/Response",
              "context.next()",
              "Netlify Blobs"
            ],
            "a": 0,
            "explain": "Secret Env Values digunakan untuk mengunci nilai variabel rahasia agar tidak terlihat di UI maupun log build."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Environment Variables & Scopes), perintah atau konsep yang berfungsi untuk variabel otomatis berisi URL utama yang mewakili deploy produksi atau preview saat ini adalah",
            "options": [
              "reCAPTCHA / Akismet Filter",
              "DEPLOY_PRIME_URL",
              "Branch Subdomains",
              "Netlify Build Plugins"
            ],
            "a": 1,
            "explain": "DEPLOY_PRIME_URL digunakan untuk variabel otomatis berisi URL utama yang mewakili deploy produksi atau preview saat ini."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Environment Variables & Scopes), perintah atau konsep yang berfungsi untuk pemindai keamanan bawaan Netlify yang menggagalkan build bila mendeteksi API key bocor ke hasil bundle adalah",
            "options": [
              "Secret Env Values",
              "Stale-While-Revalidate CDN",
              "SECRETS_SCAN_ENABLED",
              "ignore Command"
            ],
            "a": 2,
            "explain": "SECRETS_SCAN_ENABLED digunakan untuk pemindai keamanan bawaan Netlify yang menggagalkan build bila mendeteksi API key bocor ke hasil bundle."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Scoped Env (Builds / Functions)` pada topik Environment Variables & Scopes di Netlify?",
            "options": [
              "mengalirkan log trafik CDN dan fungsi ke Datadog, New Relic, atau S3",
              "mengizinkan Netlify mengakses submodul privat Git secara aman saat build",
              "membatasi ketersediaan variabel hanya pada tahap build atau runtime fungsi demi keamanan",
              "hanya memperbarui halaman yang terkait konten berubah lewat Cache-Tag alih-alih rebuild penuh"
            ],
            "a": 2,
            "explain": "Scoped Env (Builds / Functions) berperan untuk membatasi ketersediaan variabel hanya pada tahap build atau runtime fungsi demi keamanan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Context-Specific Values` pada topik Environment Variables & Scopes di Netlify?",
            "options": [
              "menyatukan data dari banyak CMS dan ERP ke satu lapisan API ter-cache cepat",
              "mengalihkan bahasa pengunjung berdasarkan Accept-Language dan geo langsung di edge",
              "menguji kebijakan Content-Security-Policy baru tanpa langsung memblokir skrip produksi",
              "memberikan kunci API berbeda untuk Production, Deploy Preview, dan Branch Deploys"
            ],
            "a": 3,
            "explain": "Context-Specific Values berperan untuk memberikan kunci API berbeda untuk Production, Deploy Preview, dan Branch Deploys."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Secret Env Values` pada topik Environment Variables & Scopes di Netlify?",
            "options": [
              "mengunci nilai variabel rahasia agar tidak terlihat di UI maupun log build",
              "memvalidasi header Origin di Functions agar API hanya dapat dipanggil oleh domain resmi",
              "memicu Background Function dari API utama lalu langsung mengembalikan status 202 Accepted",
              "memisahkan persetujuan rilis produksi dari penggabungan kode harian di Git"
            ],
            "a": 0,
            "explain": "Secret Env Values berperan untuk mengunci nilai variabel rahasia agar tidak terlihat di UI maupun log build."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `DEPLOY_PRIME_URL` pada topik Environment Variables & Scopes di Netlify?",
            "options": [
              "mengelola token bersama lintas situs dari satu tempat dengan kontrol akses ketat",
              "variabel otomatis berisi URL utama yang mewakili deploy produksi atau preview saat ini",
              "membatasi permintaan inferensi per IP/pengguna agar kuota API tetap aman",
              "mengunci versi Node.js build agar tidak terjadi perbedaan perilaku antara lokal dan Netlify"
            ],
            "a": 1,
            "explain": "DEPLOY_PRIME_URL berperan untuk variabel otomatis berisi URL utama yang mewakili deploy produksi atau preview saat ini."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `SECRETS_SCAN_ENABLED` pada topik Environment Variables & Scopes di Netlify?",
            "options": [
              "menyisipkan metadata schema.org yang valid agar rich snippet tampil di hasil pencarian",
              "memulihkan produksi dalam detik jika regresi ditemukan pasca-rilis",
              "pemindai keamanan bawaan Netlify yang menggagalkan build bila mendeteksi API key bocor ke hasil bundle",
              "menjaga kecepatan CDN maksimal sambil memperbarui konten dinamis secara presisi"
            ],
            "a": 2,
            "explain": "SECRETS_SCAN_ENABLED berperan untuk pemindai keamanan bawaan Netlify yang menggagalkan build bila mendeteksi API key bocor ke hasil bundle."
          }
        ]
      },
      {
        "id": "netlify-12",
        "level": "Menengah",
        "title": "Cache Control & On-Demand Purging",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Netlify (Cache Control & On-Demand Purging), perintah atau konsep yang berfungsi untuk header khusus untuk mengatur caching CDN Netlify secara independen dari cache browser adalah",
            "options": [
              "netlify/edge-functions/",
              "Netlify-CDN-Cache-Control",
              "AJAX Form Submission (SPA)",
              "Netlify DNS"
            ],
            "a": 1,
            "explain": "Netlify-CDN-Cache-Control digunakan untuk header khusus untuk mengatur caching CDN Netlify secara independen dari cache browser."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Cache Control & On-Demand Purging), perintah atau konsep yang berfungsi untuk menandai halaman atau respons API dengan tag semantik agar mudah dibersihkan secara selektif adalah",
            "options": [
              "allowed_domains Image CDN",
              "Context-Specific Values",
              "Cache-Tag Header",
              "durable Directive"
            ],
            "a": 2,
            "explain": "Cache-Tag Header digunakan untuk menandai halaman atau respons API dengan tag semantik agar mudah dibersihkan secara selektif."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Cache Control & On-Demand Purging), perintah atau konsep yang berfungsi untuk menghapus seluruh konten CDN ber-tag tertentu secara instan melalui API @netlify/functions adalah",
            "options": [
              "utils.cache.save/restore",
              "Basic Auth Header",
              "Netlify Drawer",
              "purgeCache({ tags })"
            ],
            "a": 3,
            "explain": "purgeCache({ tags }) digunakan untuk menghapus seluruh konten CDN ber-tag tertentu secara instan melalui API @netlify/functions."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Cache Control & On-Demand Purging), perintah atau konsep yang berfungsi untuk menyimpan respons cache di lapisan Durable Cache global agar tetap bertahan lintas node edge adalah",
            "options": [
              "durable Directive",
              "Password Protection",
              "GitHub Commit Checks",
              "Graceful Error Page (404.html)"
            ],
            "a": 0,
            "explain": "durable Directive digunakan untuk menyimpan respons cache di lapisan Durable Cache global agar tetap bertahan lintas node edge."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Cache Control & On-Demand Purging), perintah atau konsep yang berfungsi untuk mempertahankan latensi rendah saat memperbarui halaman dinamis di belakang layar adalah",
            "options": [
              "Rate Limiting di Edge",
              "Stale-While-Revalidate CDN",
              "NETLIFY_AUTH_TOKEN & SITE_ID",
              "Edge Geolocation Routing"
            ],
            "a": 1,
            "explain": "Stale-While-Revalidate CDN digunakan untuk mempertahankan latensi rendah saat memperbarui halaman dinamis di belakang layar."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Netlify-CDN-Cache-Control` pada topik Cache Control & On-Demand Purging di Netlify?",
            "options": [
              "menelusuri ribuan objek Blob secara terstruktur memakai prefiks folder virtual",
              "header khusus untuk mengatur caching CDN Netlify secara independen dari cache browser",
              "menyeragamkan header keamanan dan kebijakan cache di puluhan situs organisasi",
              "menyimpan jawaban AI untuk pertanyaan berulang guna menghemat biaya token"
            ],
            "a": 1,
            "explain": "Netlify-CDN-Cache-Control berperan untuk header khusus untuk mengatur caching CDN Netlify secara independen dari cache browser."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Cache-Tag Header` pada topik Cache Control & On-Demand Purging di Netlify?",
            "options": [
              "menyimpan kunci LLM di environment server Netlify agar tidak pernah terekspos ke frontend",
              "menghasilkan sitemap.xml terbaru dari CMS dan meng-cache-nya di CDN",
              "menandai halaman atau respons API dengan tag semantik agar mudah dibersihkan secara selektif",
              "mendistribusikan trafik ke beberapa penyedia infrastruktur demi ketahanan tinggi"
            ],
            "a": 2,
            "explain": "Cache-Tag Header berperan untuk menandai halaman atau respons API dengan tag semantik agar mudah dibersihkan secara selektif."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `purgeCache({ tags })` pada topik Cache Control & On-Demand Purging di Netlify?",
            "options": [
              "memeriksa daftar berkas aktual hasil publish untuk memastikan aset dan _redirects terunggah",
              "mengelola build, routing SPA, proxy API, dan keamanan HTTP sebagai kode di Git",
              "mendistribusikan berkas statis dan aset hasil build ke node edge di seluruh dunia",
              "menghapus seluruh konten CDN ber-tag tertentu secara instan melalui API @netlify/functions"
            ],
            "a": 3,
            "explain": "purgeCache({ tags }) berperan untuk menghapus seluruh konten CDN ber-tag tertentu secara instan melalui API @netlify/functions."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `durable Directive` pada topik Cache Control & On-Demand Purging di Netlify?",
            "options": [
              "menyimpan respons cache di lapisan Durable Cache global agar tetap bertahan lintas node edge",
              "membuat tautan pratinjau terisolasi untuk setiap pull request agar mudah ditinjau tim",
              "menambahkan header keamanan HTTP atau Cache-Control untuk pola jalur tertentu",
              "mengalihkan URL lama ke URL baru secara permanen sembari memindahkan nilai SEO"
            ],
            "a": 0,
            "explain": "durable Directive berperan untuk menyimpan respons cache di lapisan Durable Cache global agar tetap bertahan lintas node edge."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Stale-While-Revalidate CDN` pada topik Cache Control & On-Demand Purging di Netlify?",
            "options": [
              "melayani konten tujuan (seperti /index.html atau API proxy) tanpa mengubah URL di browser",
              "mempertahankan latensi rendah saat memperbarui halaman dinamis di belakang layar",
              "mencegah halaman situs disematkan di dalam iframe pihak lain (anti clickjacking)",
              "fungsi serverless yang dijalankan otomatis secara berkala berdasarkan ekspresi cron"
            ],
            "a": 1,
            "explain": "Stale-While-Revalidate CDN berperan untuk mempertahankan latensi rendah saat memperbarui halaman dinamis di belakang layar."
          }
        ]
      },
      {
        "id": "netlify-13",
        "level": "Menengah",
        "title": "Build Plugins & Lifecycle Hooks",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Netlify (Build Plugins & Lifecycle Hooks), perintah atau konsep yang berfungsi untuk ekstensi modular yang berjalan pada fase build seperti onPreBuild, onBuild, dan onPostBuild adalah",
            "options": [
              "Netlify Build Plugins",
              "Build Cache Persistence",
              "Multi-Site Same Repo",
              "Deploy Notifications"
            ],
            "a": 0,
            "explain": "Netlify Build Plugins digunakan untuk ekstensi modular yang berjalan pada fase build seperti onPreBuild, onBuild, dan onPostBuild."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Build Plugins & Lifecycle Hooks), perintah atau konsep yang berfungsi untuk menjalankan tugas setelah build selesai seperti membuat sitemap, mengindeks pencarian, atau cek tautan mati adalah",
            "options": [
              "Build Hooks",
              "onPostBuild Hook",
              "On-Demand Builders / SWR",
              "Build Log Diagnostics"
            ],
            "a": 1,
            "explain": "onPostBuild Hook digunakan untuk menjalankan tugas setelah build selesai seperti membuat sitemap, mengindeks pencarian, atau cek tautan mati."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Build Plugins & Lifecycle Hooks), perintah atau konsep yang berfungsi untuk menyimpan folder cache antar build untuk memangkas waktu kompilasi secara signifikan adalah",
            "options": [
              "Netlify Analytics (Server-Side)",
              "Asset Fingerprinting",
              "Build Cache Persistence",
              "Incremental Builds"
            ],
            "a": 2,
            "explain": "Build Cache Persistence digunakan untuk menyimpan folder cache antar build untuk memangkas waktu kompilasi secara signifikan."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Build Plugins & Lifecycle Hooks), perintah atau konsep yang berfungsi untuk mengonfigurasi parameter plugin secara deklaratif di repositori adalah",
            "options": [
              "Webhook-Driven Cache Invalidation",
              "Feature Flag Caching Key",
              "Deploy-Scoped Blobs",
              "Plugin Inputs di netlify.toml"
            ],
            "a": 3,
            "explain": "Plugin Inputs di netlify.toml digunakan untuk mengonfigurasi parameter plugin secara deklaratif di repositori."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Build Plugins & Lifecycle Hooks), perintah atau konsep yang berfungsi untuk API plugin untuk menyimpan direktori khusus ke cache build Netlify adalah",
            "options": [
              "utils.cache.save/restore",
              "CSP Report-Only Rollout",
              "Cron Sync External API",
              "Custom SAML SSO"
            ],
            "a": 0,
            "explain": "utils.cache.save/restore digunakan untuk API plugin untuk menyimpan direktori khusus ke cache build Netlify."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Netlify Build Plugins` pada topik Build Plugins & Lifecycle Hooks di Netlify?",
            "options": [
              "ekstensi modular yang berjalan pada fase build seperti onPreBuild, onBuild, dan onPostBuild",
              "menurunkan TTL DNS sebelum migrasi domain agar perpindahan ke Netlify berlangsung mulus",
              "otomatis membangun dan merilis situs setiap kali terjadi push ke cabang Git terhubung",
              "mendeklarasikan aturan pengalihan URL atau rewrite proxy terstruktur di netlify.toml"
            ],
            "a": 0,
            "explain": "Netlify Build Plugins berperan untuk ekstensi modular yang berjalan pada fase build seperti onPreBuild, onBuild, dan onPostBuild."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `onPostBuild Hook` pada topik Build Plugins & Lifecycle Hooks di Netlify?",
            "options": [
              "menimpa perintah build atau variabel lingkungan khusus untuk Deploy Preview PR",
              "menjalankan tugas setelah build selesai seperti membuat sitemap, mengindeks pencarian, atau cek tautan mati",
              "membuka terowongan HTTPS publik sementara untuk membagikan server lokal ke klien",
              "memastikan browser selalu memakai HTTPS saat mengunjungi domain situs"
            ],
            "a": 1,
            "explain": "onPostBuild Hook berperan untuk menjalankan tugas setelah build selesai seperti membuat sitemap, mengindeks pencarian, atau cek tautan mati."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Build Cache Persistence` pada topik Build Plugins & Lifecycle Hooks di Netlify?",
            "options": [
              "membatasi sumber skrip, gambar, dan gaya yang boleh dimuat browser untuk mencegah XSS",
              "menetapkan rute URL kustom (seperti /api/users/:id) langsung di dalam berkas fungsi",
              "menyimpan folder cache antar build untuk memangkas waktu kompilasi secara signifikan",
              "API bawaan untuk membaca, menetapkan, dan menghapus cookie HTTP di edge"
            ],
            "a": 2,
            "explain": "Build Cache Persistence berperan untuk menyimpan folder cache antar build untuk memangkas waktu kompilasi secara signifikan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Plugin Inputs di netlify.toml` pada topik Build Plugins & Lifecycle Hooks di Netlify?",
            "options": [
              "meneruskan permintaan ke rute atau aset berikutnya lalu memodifikasi respons HTML yang kembali",
              "penyimpanan data biner dan JSON terkelola yang mudah diakses langsung dari Functions dan Edge",
              "sertifikat HTTPS gratis yang diterbitkan dan diperpanjang otomatis untuk domain kustom",
              "mengonfigurasi parameter plugin secara deklaratif di repositori"
            ],
            "a": 3,
            "explain": "Plugin Inputs di netlify.toml berperan untuk mengonfigurasi parameter plugin secara deklaratif di repositori."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `utils.cache.save/restore` pada topik Build Plugins & Lifecycle Hooks di Netlify?",
            "options": [
              "API plugin untuk menyimpan direktori khusus ke cache build Netlify",
              "memetakan branch seperti staging otomatis menjadi staging.domainmu.com",
              "variabel otomatis berisi URL utama yang mewakili deploy produksi atau preview saat ini",
              "ekstensi modular yang berjalan pada fase build seperti onPreBuild, onBuild, dan onPostBuild"
            ],
            "a": 0,
            "explain": "utils.cache.save/restore berperan untuk API plugin untuk menyimpan direktori khusus ke cache build Netlify."
          }
        ]
      },
      {
        "id": "netlify-14",
        "level": "Menengah",
        "title": "Monorepo & Ignore Build Command",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Netlify (Monorepo & Ignore Build Command), perintah atau konsep yang berfungsi untuk menentukan subfolder paket utama tempat Netlify menjalankan instalasi dan build di monorepo adalah",
            "options": [
              "Netlify OpenAPI",
              "Data Unification Layer",
              "Zero-JS Redirect Localization",
              "base Directory"
            ],
            "a": 3,
            "explain": "base Directory digunakan untuk menentukan subfolder paket utama tempat Netlify menjalankan instalasi dan build di monorepo."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Monorepo & Ignore Build Command), perintah atau konsep yang berfungsi untuk skrip kustom (mis. git diff) yang mengembalikan exit code 0 untuk membatalkan build bila folder tak berubah adalah",
            "options": [
              "ignore Command",
              "HTML Stream Transformation",
              "CORS Strict Origin Check",
              "Async Job Offloading"
            ],
            "a": 0,
            "explain": "ignore Command digunakan untuk skrip kustom (mis. git diff) yang mengembalikan exit code 0 untuk membatalkan build bila folder tak berubah."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Monorepo & Ignore Build Command), perintah atau konsep yang berfungsi untuk menentukan jalur paket spesifik dalam workspace pnpm/yarn/npm pada monorepo adalah",
            "options": [
              "Streaming Large Uploads",
              "package_path",
              "Team-Level Env Vars",
              "Edge Rate Limiter AI"
            ],
            "a": 1,
            "explain": "package_path digunakan untuk menentukan jalur paket spesifik dalam workspace pnpm/yarn/npm pada monorepo."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Monorepo & Ignore Build Command), perintah atau konsep yang berfungsi untuk variabel Git bawaan untuk membandingkan perubahan antara deploy terakhir dan commit baru adalah",
            "options": [
              "Prompt Caching di Blobs",
              "Structured Data JSON-LD",
              "CACHED_COMMIT_REF vs COMMIT_REF",
              "Instant Rollback Safety Net"
            ],
            "a": 2,
            "explain": "CACHED_COMMIT_REF vs COMMIT_REF digunakan untuk variabel Git bawaan untuk membandingkan perubahan antara deploy terakhir dan commit baru."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Monorepo & Ignore Build Command), perintah atau konsep yang berfungsi untuk menghubungkan beberapa situs Netlify berbeda ke satu repositori monorepo dengan base path berbeda adalah",
            "options": [
              "Multi-Cloud Edge Network",
              "Functions + Edge Functions + Blobs",
              "Instant Rollbacks",
              "Multi-Site Same Repo"
            ],
            "a": 3,
            "explain": "Multi-Site Same Repo digunakan untuk menghubungkan beberapa situs Netlify berbeda ke satu repositori monorepo dengan base path berbeda."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `base Directory` pada topik Monorepo & Ignore Build Command di Netlify?",
            "options": [
              "direktori default tempat berkas fungsi backend serverless otomatis ditemukan dan di-deploy",
              "menyediakan informasi negara, wilayah, dan zona waktu pengunjung langsung di Edge Function",
              "lapisan proteksi tambahan bawaan Netlify Forms untuk memblokir spam",
              "menentukan subfolder paket utama tempat Netlify menjalankan instalasi dan build di monorepo"
            ],
            "a": 3,
            "explain": "base Directory berperan untuk menentukan subfolder paket utama tempat Netlify menjalankan instalasi dan build di monorepo."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `ignore Command` pada topik Monorepo & Ignore Build Command di Netlify?",
            "options": [
              "skrip kustom (mis. git diff) yang mengembalikan exit code 0 untuk membatalkan build bila folder tak berubah",
              "mengirim data formulir via fetch POST berformat application/x-www-form-urlencoded di React/Vue",
              "layanan DNS terkelola yang memudahkan penerbitan SSL wildcard dan branch subdomain otomatis",
              "mengunci nilai variabel rahasia agar tidak terlihat di UI maupun log build"
            ],
            "a": 0,
            "explain": "ignore Command berperan untuk skrip kustom (mis. git diff) yang mengembalikan exit code 0 untuk membatalkan build bila folder tak berubah."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `package_path` pada topik Monorepo & Ignore Build Command di Netlify?",
            "options": [
              "memberikan kunci API berbeda untuk Production, Deploy Preview, dan Branch Deploys",
              "menentukan jalur paket spesifik dalam workspace pnpm/yarn/npm pada monorepo",
              "menyimpan respons cache di lapisan Durable Cache global agar tetap bertahan lintas node edge",
              "menentukan subfolder paket utama tempat Netlify menjalankan instalasi dan build di monorepo"
            ],
            "a": 1,
            "explain": "package_path berperan untuk menentukan jalur paket spesifik dalam workspace pnpm/yarn/npm pada monorepo."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `CACHED_COMMIT_REF vs COMMIT_REF` pada topik Monorepo & Ignore Build Command di Netlify?",
            "options": [
              "API plugin untuk menyimpan direktori khusus ke cache build Netlify",
              "memasang autentikasi HTTP dasar pada rute tertentu melalui konfigurasi header",
              "variabel Git bawaan untuk membandingkan perubahan antara deploy terakhir dan commit baru",
              "bilah kolaborasi di Deploy Preview untuk memberi komentar visual yang tersinkron ke GitHub/Linear"
            ],
            "a": 2,
            "explain": "CACHED_COMMIT_REF vs COMMIT_REF berperan untuk variabel Git bawaan untuk membandingkan perubahan antara deploy terakhir dan commit baru."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Multi-Site Same Repo` pada topik Monorepo & Ignore Build Command di Netlify?",
            "options": [
              "menampilkan status build dan tautan Deploy Preview langsung di halaman pull request",
              "menyediakan halaman 404 kustom ramah pengguna saat rute statis tidak ditemukan",
              "menerbitkan pratinjau ber-URL tetap dari CI tanpa mengganti situs produksi",
              "menghubungkan beberapa situs Netlify berbeda ke satu repositori monorepo dengan base path berbeda"
            ],
            "a": 3,
            "explain": "Multi-Site Same Repo berperan untuk menghubungkan beberapa situs Netlify berbeda ke satu repositori monorepo dengan base path berbeda."
          }
        ]
      },
      {
        "id": "netlify-15",
        "level": "Menengah",
        "title": "Role-Based Access Control & Proteksi Situs",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Netlify (Role-Based Access Control & Proteksi Situs), perintah atau konsep yang berfungsi untuk mengunci seluruh situs atau Deploy Preview menggunakan kata sandi sederhana sebelum peluncuran adalah",
            "options": [
              "Timeout Budgeting",
              "API Key Hiding via Edge",
              "Password Protection",
              "Dynamic Sitemap Function"
            ],
            "a": 2,
            "explain": "Password Protection digunakan untuk mengunci seluruh situs atau Deploy Preview menggunakan kata sandi sederhana sebelum peluncuran."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Role-Based Access Control & Proteksi Situs), perintah atau konsep yang berfungsi untuk memasang autentikasi HTTP dasar pada rute tertentu melalui konfigurasi header adalah",
            "options": [
              "Canonical Domain Redirect",
              "Inspecting Deploy File Browser",
              "netlify.toml + Redirects + Headers",
              "Basic Auth Header"
            ],
            "a": 3,
            "explain": "Basic Auth Header digunakan untuk memasang autentikasi HTTP dasar pada rute tertentu melalui konfigurasi header."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Role-Based Access Control & Proteksi Situs), perintah atau konsep yang berfungsi untuk mengarahkan atau memblokir akses ke jalur /admin/* di edge berdasarkan klaim role pada token JWT adalah",
            "options": [
              "JWT Role-Based Redirects",
              "Atomic Deploys + Instant Rollback",
              "Deploy Previews",
              "[[headers]]"
            ],
            "a": 0,
            "explain": "JWT Role-Based Redirects digunakan untuk mengarahkan atau memblokir akses ke jalur /admin/* di edge berdasarkan klaim role pada token JWT."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Role-Based Access Control & Proteksi Situs), perintah atau konsep yang berfungsi untuk menandatangani permintaan proxy ke backend eksternal agar backend yakin request berasal dari Netlify adalah",
            "options": [
              "[[redirects]]",
              "Signed Proxy Redirects (JWS)",
              "Status 200 Rewrite",
              "X-Frame-Options: DENY"
            ],
            "a": 1,
            "explain": "Signed Proxy Redirects (JWS) digunakan untuk menandatangani permintaan proxy ke backend eksternal agar backend yakin request berasal dari Netlify."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Role-Based Access Control & Proteksi Situs), perintah atau konsep yang berfungsi untuk membatasi akses pratinjau hanya untuk anggota tim yang login ke akun Netlify adalah",
            "options": [
              "Strict-Transport-Security",
              "Background Functions (-background)",
              "Visitor Access Controls",
              "data-netlify=\"true\""
            ],
            "a": 2,
            "explain": "Visitor Access Controls digunakan untuk membatasi akses pratinjau hanya untuk anggota tim yang login ke akun Netlify."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Password Protection` pada topik Role-Based Access Control & Proteksi Situs di Netlify?",
            "options": [
              "menandai halaman atau respons API dengan tag semantik agar mudah dibersihkan secara selektif",
              "mengonfigurasi parameter plugin secara deklaratif di repositori",
              "mengunci seluruh situs atau Deploy Preview menggunakan kata sandi sederhana sebelum peluncuran",
              "menampilkan status build dan tautan Deploy Preview langsung di halaman pull request"
            ],
            "a": 2,
            "explain": "Password Protection berperan untuk mengunci seluruh situs atau Deploy Preview menggunakan kata sandi sederhana sebelum peluncuran."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Basic Auth Header` pada topik Role-Based Access Control & Proteksi Situs di Netlify?",
            "options": [
              "menghubungkan beberapa situs Netlify berbeda ke satu repositori monorepo dengan base path berbeda",
              "mengirim status sukses atau gagal build ke Slack, email, atau webhook kustom",
              "menahan lonjakan permintaan pada endpoint API langsung di Edge Function sebelum menyentuh backend",
              "memasang autentikasi HTTP dasar pada rute tertentu melalui konfigurasi header"
            ],
            "a": 3,
            "explain": "Basic Auth Header berperan untuk memasang autentikasi HTTP dasar pada rute tertentu melalui konfigurasi header."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `JWT Role-Based Redirects` pada topik Role-Based Access Control & Proteksi Situs di Netlify?",
            "options": [
              "mengarahkan atau memblokir akses ke jalur /admin/* di edge berdasarkan klaim role pada token JWT",
              "merender halaman berat pertama kali saat diminta lalu menyimpannya di CDN",
              "menganalisis durasi tiap langkah build untuk menemukan paket atau skrip yang lambat",
              "menghasilkan HTML statis untuk landing page agar skor LCP dan SEO maksimal"
            ],
            "a": 0,
            "explain": "JWT Role-Based Redirects berperan untuk mengarahkan atau memblokir akses ke jalur /admin/* di edge berdasarkan klaim role pada token JWT."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Signed Proxy Redirects (JWS)` pada topik Role-Based Access Control & Proteksi Situs di Netlify?",
            "options": [
              "menggunakan nama berkas ber-hash (Vite/Webpack) agar cache CDN bisa bertahan 1 tahun penuh",
              "menandatangani permintaan proxy ke backend eksternal agar backend yakin request berasal dari Netlify",
              "melewati regenerasi halaman yang tidak terpengaruh perubahan konten untuk mempercepat waktu terbit",
              "menyajikan versi kanonik bersih untuk crawler mesin pencari saat menjalankan eksperimen"
            ],
            "a": 1,
            "explain": "Signed Proxy Redirects (JWS) berperan untuk menandatangani permintaan proxy ke backend eksternal agar backend yakin request berasal dari Netlify."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Visitor Access Controls` pada topik Role-Based Access Control & Proteksi Situs di Netlify?",
            "options": [
              "menggunakan header Vary agar tiap varian eksperimen tetap ter-cache rapi di CDN",
              "menyimpan data Blob yang terikat pada satu versi deploy dan otomatis dibersihkan saat deploy usang",
              "membatasi akses pratinjau hanya untuk anggota tim yang login ke akun Netlify",
              "memastikan pengulangan otomatis tugas latar belakang tidak menimbulkan efek samping ganda"
            ],
            "a": 2,
            "explain": "Visitor Access Controls berperan untuk membatasi akses pratinjau hanya untuk anggota tim yang login ke akun Netlify."
          }
        ]
      },
      {
        "id": "netlify-16",
        "level": "Menengah",
        "title": "Webhooks, Build Hooks & Automasi CMS",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Netlify (Webhooks, Build Hooks & Automasi CMS), perintah atau konsep yang berfungsi untuk endpoint POST unik yang memicu rebuild situs saat konten di Headless CMS diperbarui adalah",
            "options": [
              "Atomic Deploys",
              "Build Hooks",
              "[context.deploy-preview]",
              "netlify dev --live"
            ],
            "a": 1,
            "explain": "Build Hooks digunakan untuk endpoint POST unik yang memicu rebuild situs saat konten di Headless CMS diperbarui."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Webhooks, Build Hooks & Automasi CMS), perintah atau konsep yang berfungsi untuk mengirim status sukses atau gagal build ke Slack, email, atau webhook kustom adalah",
            "options": [
              "netlify env:import",
              "Content-Security-Policy (CSP)",
              "Deploy Notifications",
              "config.path"
            ],
            "a": 2,
            "explain": "Deploy Notifications digunakan untuk mengirim status sukses atau gagal build ke Slack, email, atau webhook kustom."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Webhooks, Build Hooks & Automasi CMS), perintah atau konsep yang berfungsi untuk menampilkan status build dan tautan Deploy Preview langsung di halaman pull request adalah",
            "options": [
              "Modern Web Request/Response",
              "context.next()",
              "Netlify Blobs",
              "GitHub Commit Checks"
            ],
            "a": 3,
            "explain": "GitHub Commit Checks digunakan untuk menampilkan status build dan tautan Deploy Preview langsung di halaman pull request."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Webhooks, Build Hooks & Automasi CMS), perintah atau konsep yang berfungsi untuk bilah kolaborasi di Deploy Preview untuk memberi komentar visual yang tersinkron ke GitHub/Linear adalah",
            "options": [
              "Netlify Drawer",
              "reCAPTCHA / Akismet Filter",
              "Branch Subdomains",
              "DEPLOY_PRIME_URL"
            ],
            "a": 0,
            "explain": "Netlify Drawer digunakan untuk bilah kolaborasi di Deploy Preview untuk memberi komentar visual yang tersinkron ke GitHub/Linear."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Webhooks, Build Hooks & Automasi CMS), perintah atau konsep yang berfungsi untuk mengunci produksi pada deploy tertentu (Auto Publishing Off) saat periode freeze rilis adalah",
            "options": [
              "Secret Env Values",
              "API Deploy Lock",
              "Stale-While-Revalidate CDN",
              "ignore Command"
            ],
            "a": 1,
            "explain": "API Deploy Lock digunakan untuk mengunci produksi pada deploy tertentu (Auto Publishing Off) saat periode freeze rilis."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Build Hooks` pada topik Webhooks, Build Hooks & Automasi CMS di Netlify?",
            "options": [
              "mengalirkan log trafik CDN dan fungsi ke Datadog, New Relic, atau S3",
              "endpoint POST unik yang memicu rebuild situs saat konten di Headless CMS diperbarui",
              "mengizinkan Netlify mengakses submodul privat Git secara aman saat build",
              "hanya memperbarui halaman yang terkait konten berubah lewat Cache-Tag alih-alih rebuild penuh"
            ],
            "a": 1,
            "explain": "Build Hooks berperan untuk endpoint POST unik yang memicu rebuild situs saat konten di Headless CMS diperbarui."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Deploy Notifications` pada topik Webhooks, Build Hooks & Automasi CMS di Netlify?",
            "options": [
              "menyatukan data dari banyak CMS dan ERP ke satu lapisan API ter-cache cepat",
              "mengalihkan bahasa pengunjung berdasarkan Accept-Language dan geo langsung di edge",
              "mengirim status sukses atau gagal build ke Slack, email, atau webhook kustom",
              "menguji kebijakan Content-Security-Policy baru tanpa langsung memblokir skrip produksi"
            ],
            "a": 2,
            "explain": "Deploy Notifications berperan untuk mengirim status sukses atau gagal build ke Slack, email, atau webhook kustom."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `GitHub Commit Checks` pada topik Webhooks, Build Hooks & Automasi CMS di Netlify?",
            "options": [
              "memvalidasi header Origin di Functions agar API hanya dapat dipanggil oleh domain resmi",
              "memicu Background Function dari API utama lalu langsung mengembalikan status 202 Accepted",
              "memisahkan persetujuan rilis produksi dari penggabungan kode harian di Git",
              "menampilkan status build dan tautan Deploy Preview langsung di halaman pull request"
            ],
            "a": 3,
            "explain": "GitHub Commit Checks berperan untuk menampilkan status build dan tautan Deploy Preview langsung di halaman pull request."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Netlify Drawer` pada topik Webhooks, Build Hooks & Automasi CMS di Netlify?",
            "options": [
              "bilah kolaborasi di Deploy Preview untuk memberi komentar visual yang tersinkron ke GitHub/Linear",
              "mengelola token bersama lintas situs dari satu tempat dengan kontrol akses ketat",
              "membatasi permintaan inferensi per IP/pengguna agar kuota API tetap aman",
              "mengunci versi Node.js build agar tidak terjadi perbedaan perilaku antara lokal dan Netlify"
            ],
            "a": 0,
            "explain": "Netlify Drawer berperan untuk bilah kolaborasi di Deploy Preview untuk memberi komentar visual yang tersinkron ke GitHub/Linear."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `API Deploy Lock` pada topik Webhooks, Build Hooks & Automasi CMS di Netlify?",
            "options": [
              "menyisipkan metadata schema.org yang valid agar rich snippet tampil di hasil pencarian",
              "mengunci produksi pada deploy tertentu (Auto Publishing Off) saat periode freeze rilis",
              "memulihkan produksi dalam detik jika regresi ditemukan pasca-rilis",
              "menjaga kecepatan CDN maksimal sambil memperbarui konten dinamis secara presisi"
            ],
            "a": 1,
            "explain": "API Deploy Lock berperan untuk mengunci produksi pada deploy tertentu (Auto Publishing Off) saat periode freeze rilis."
          }
        ]
      },
      {
        "id": "netlify-17",
        "level": "Menengah",
        "title": "Streaming & Server-Side Rendering (SSR)",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Netlify (Streaming & Server-Side Rendering (SSR)), perintah atau konsep yang berfungsi untuk menjalankan rute SSR framework modern secara otomatis di atas Netlify Functions & Edge adalah",
            "options": [
              "Framework Adapters (Next/Astro/Nuxt)",
              "netlify/edge-functions/",
              "AJAX Form Submission (SPA)",
              "Netlify DNS"
            ],
            "a": 0,
            "explain": "Framework Adapters (Next/Astro/Nuxt) digunakan untuk menjalankan rute SSR framework modern secara otomatis di atas Netlify Functions & Edge."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Streaming & Server-Side Rendering (SSR)), perintah atau konsep yang berfungsi untuk mengirim bagian atas halaman segera sembari menunggu data lambat selesai dirender adalah",
            "options": [
              "allowed_domains Image CDN",
              "Streaming HTML SSR",
              "Context-Specific Values",
              "durable Directive"
            ],
            "a": 1,
            "explain": "Streaming HTML SSR digunakan untuk mengirim bagian atas halaman segera sembari menunggu data lambat selesai dirender."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Streaming & Server-Side Rendering (SSR)), perintah atau konsep yang berfungsi untuk merender halaman berat pertama kali saat diminta lalu menyimpannya di CDN adalah",
            "options": [
              "purgeCache({ tags })",
              "utils.cache.save/restore",
              "On-Demand Builders / SWR",
              "Basic Auth Header"
            ],
            "a": 2,
            "explain": "On-Demand Builders / SWR digunakan untuk merender halaman berat pertama kali saat diminta lalu menyimpannya di CDN."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Streaming & Server-Side Rendering (SSR)), perintah atau konsep yang berfungsi untuk menahan lonjakan permintaan pada endpoint API langsung di Edge Function sebelum menyentuh backend adalah",
            "options": [
              "Password Protection",
              "GitHub Commit Checks",
              "Graceful Error Page (404.html)",
              "Rate Limiting di Edge"
            ],
            "a": 3,
            "explain": "Rate Limiting di Edge digunakan untuk menahan lonjakan permintaan pada endpoint API langsung di Edge Function sebelum menyentuh backend."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Streaming & Server-Side Rendering (SSR)), perintah atau konsep yang berfungsi untuk menyediakan halaman 404 kustom ramah pengguna saat rute statis tidak ditemukan adalah",
            "options": [
              "Graceful Error Page (404.html)",
              "Rate Limiting di Edge",
              "NETLIFY_AUTH_TOKEN & SITE_ID",
              "Edge Geolocation Routing"
            ],
            "a": 0,
            "explain": "Graceful Error Page (404.html) digunakan untuk menyediakan halaman 404 kustom ramah pengguna saat rute statis tidak ditemukan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Framework Adapters (Next/Astro/Nuxt)` pada topik Streaming & Server-Side Rendering (SSR) di Netlify?",
            "options": [
              "menjalankan rute SSR framework modern secara otomatis di atas Netlify Functions & Edge",
              "menelusuri ribuan objek Blob secara terstruktur memakai prefiks folder virtual",
              "menyeragamkan header keamanan dan kebijakan cache di puluhan situs organisasi",
              "menyimpan jawaban AI untuk pertanyaan berulang guna menghemat biaya token"
            ],
            "a": 0,
            "explain": "Framework Adapters (Next/Astro/Nuxt) berperan untuk menjalankan rute SSR framework modern secara otomatis di atas Netlify Functions & Edge."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Streaming HTML SSR` pada topik Streaming & Server-Side Rendering (SSR) di Netlify?",
            "options": [
              "menyimpan kunci LLM di environment server Netlify agar tidak pernah terekspos ke frontend",
              "mengirim bagian atas halaman segera sembari menunggu data lambat selesai dirender",
              "menghasilkan sitemap.xml terbaru dari CMS dan meng-cache-nya di CDN",
              "mendistribusikan trafik ke beberapa penyedia infrastruktur demi ketahanan tinggi"
            ],
            "a": 1,
            "explain": "Streaming HTML SSR berperan untuk mengirim bagian atas halaman segera sembari menunggu data lambat selesai dirender."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `On-Demand Builders / SWR` pada topik Streaming & Server-Side Rendering (SSR) di Netlify?",
            "options": [
              "memeriksa daftar berkas aktual hasil publish untuk memastikan aset dan _redirects terunggah",
              "mengelola build, routing SPA, proxy API, dan keamanan HTTP sebagai kode di Git",
              "merender halaman berat pertama kali saat diminta lalu menyimpannya di CDN",
              "mendistribusikan berkas statis dan aset hasil build ke node edge di seluruh dunia"
            ],
            "a": 2,
            "explain": "On-Demand Builders / SWR berperan untuk merender halaman berat pertama kali saat diminta lalu menyimpannya di CDN."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Rate Limiting di Edge` pada topik Streaming & Server-Side Rendering (SSR) di Netlify?",
            "options": [
              "membuat tautan pratinjau terisolasi untuk setiap pull request agar mudah ditinjau tim",
              "menambahkan header keamanan HTTP atau Cache-Control untuk pola jalur tertentu",
              "mengalihkan URL lama ke URL baru secara permanen sembari memindahkan nilai SEO",
              "menahan lonjakan permintaan pada endpoint API langsung di Edge Function sebelum menyentuh backend"
            ],
            "a": 3,
            "explain": "Rate Limiting di Edge berperan untuk menahan lonjakan permintaan pada endpoint API langsung di Edge Function sebelum menyentuh backend."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Graceful Error Page (404.html)` pada topik Streaming & Server-Side Rendering (SSR) di Netlify?",
            "options": [
              "menyediakan halaman 404 kustom ramah pengguna saat rute statis tidak ditemukan",
              "melayani konten tujuan (seperti /index.html atau API proxy) tanpa mengubah URL di browser",
              "mencegah halaman situs disematkan di dalam iframe pihak lain (anti clickjacking)",
              "fungsi serverless yang dijalankan otomatis secara berkala berdasarkan ekspresi cron"
            ],
            "a": 0,
            "explain": "Graceful Error Page (404.html) berperan untuk menyediakan halaman 404 kustom ramah pengguna saat rute statis tidak ditemukan."
          }
        ]
      },
      {
        "id": "netlify-18",
        "level": "Menengah",
        "title": "Observabilitas, Logs & Real User Analytics",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Netlify (Observabilitas, Logs & Real User Analytics), perintah atau konsep yang berfungsi untuk memantau stdout, durasi, dan stack trace fungsi serverless langsung di dashboard adalah",
            "options": [
              "Build Cache Persistence",
              "Multi-Site Same Repo",
              "Deploy Notifications",
              "Function Logs Real-Time"
            ],
            "a": 3,
            "explain": "Function Logs Real-Time digunakan untuk memantau stdout, durasi, dan stack trace fungsi serverless langsung di dashboard."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Observabilitas, Logs & Real User Analytics), perintah atau konsep yang berfungsi untuk melacak log eksekusi Deno di edge node untuk debugging routing dan rewrite adalah",
            "options": [
              "Edge Function Logs",
              "Build Hooks",
              "On-Demand Builders / SWR",
              "Build Log Diagnostics"
            ],
            "a": 0,
            "explain": "Edge Function Logs digunakan untuk melacak log eksekusi Deno di edge node untuk debugging routing dan rewrite."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Observabilitas, Logs & Real User Analytics), perintah atau konsep yang berfungsi untuk mengalirkan log trafik CDN dan fungsi ke Datadog, New Relic, atau S3 adalah",
            "options": [
              "Netlify Analytics (Server-Side)",
              "Log Drains Integration",
              "Asset Fingerprinting",
              "Incremental Builds"
            ],
            "a": 1,
            "explain": "Log Drains Integration digunakan untuk mengalirkan log trafik CDN dan fungsi ke Datadog, New Relic, atau S3."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Observabilitas, Logs & Real User Analytics), perintah atau konsep yang berfungsi untuk menghitung trafik langsung dari log CDN edge tanpa menambah skrip JS di browser adalah",
            "options": [
              "Webhook-Driven Cache Invalidation",
              "Feature Flag Caching Key",
              "Netlify Analytics (Server-Side)",
              "Deploy-Scoped Blobs"
            ],
            "a": 2,
            "explain": "Netlify Analytics (Server-Side) digunakan untuk menghitung trafik langsung dari log CDN edge tanpa menambah skrip JS di browser."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Observabilitas, Logs & Real User Analytics), perintah atau konsep yang berfungsi untuk menganalisis durasi tiap langkah build untuk menemukan paket atau skrip yang lambat adalah",
            "options": [
              "CSP Report-Only Rollout",
              "Cron Sync External API",
              "Custom SAML SSO",
              "Build Log Diagnostics"
            ],
            "a": 3,
            "explain": "Build Log Diagnostics digunakan untuk menganalisis durasi tiap langkah build untuk menemukan paket atau skrip yang lambat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Function Logs Real-Time` pada topik Observabilitas, Logs & Real User Analytics di Netlify?",
            "options": [
              "menurunkan TTL DNS sebelum migrasi domain agar perpindahan ke Netlify berlangsung mulus",
              "otomatis membangun dan merilis situs setiap kali terjadi push ke cabang Git terhubung",
              "mendeklarasikan aturan pengalihan URL atau rewrite proxy terstruktur di netlify.toml",
              "memantau stdout, durasi, dan stack trace fungsi serverless langsung di dashboard"
            ],
            "a": 3,
            "explain": "Function Logs Real-Time berperan untuk memantau stdout, durasi, dan stack trace fungsi serverless langsung di dashboard."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Edge Function Logs` pada topik Observabilitas, Logs & Real User Analytics di Netlify?",
            "options": [
              "melacak log eksekusi Deno di edge node untuk debugging routing dan rewrite",
              "menimpa perintah build atau variabel lingkungan khusus untuk Deploy Preview PR",
              "membuka terowongan HTTPS publik sementara untuk membagikan server lokal ke klien",
              "memastikan browser selalu memakai HTTPS saat mengunjungi domain situs"
            ],
            "a": 0,
            "explain": "Edge Function Logs berperan untuk melacak log eksekusi Deno di edge node untuk debugging routing dan rewrite."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Log Drains Integration` pada topik Observabilitas, Logs & Real User Analytics di Netlify?",
            "options": [
              "membatasi sumber skrip, gambar, dan gaya yang boleh dimuat browser untuk mencegah XSS",
              "mengalirkan log trafik CDN dan fungsi ke Datadog, New Relic, atau S3",
              "menetapkan rute URL kustom (seperti /api/users/:id) langsung di dalam berkas fungsi",
              "API bawaan untuk membaca, menetapkan, dan menghapus cookie HTTP di edge"
            ],
            "a": 1,
            "explain": "Log Drains Integration berperan untuk mengalirkan log trafik CDN dan fungsi ke Datadog, New Relic, atau S3."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Netlify Analytics (Server-Side)` pada topik Observabilitas, Logs & Real User Analytics di Netlify?",
            "options": [
              "meneruskan permintaan ke rute atau aset berikutnya lalu memodifikasi respons HTML yang kembali",
              "penyimpanan data biner dan JSON terkelola yang mudah diakses langsung dari Functions dan Edge",
              "menghitung trafik langsung dari log CDN edge tanpa menambah skrip JS di browser",
              "sertifikat HTTPS gratis yang diterbitkan dan diperpanjang otomatis untuk domain kustom"
            ],
            "a": 2,
            "explain": "Netlify Analytics (Server-Side) berperan untuk menghitung trafik langsung dari log CDN edge tanpa menambah skrip JS di browser."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Build Log Diagnostics` pada topik Observabilitas, Logs & Real User Analytics di Netlify?",
            "options": [
              "memetakan branch seperti staging otomatis menjadi staging.domainmu.com",
              "variabel otomatis berisi URL utama yang mewakili deploy produksi atau preview saat ini",
              "ekstensi modular yang berjalan pada fase build seperti onPreBuild, onBuild, dan onPostBuild",
              "menganalisis durasi tiap langkah build untuk menemukan paket atau skrip yang lambat"
            ],
            "a": 3,
            "explain": "Build Log Diagnostics berperan untuk menganalisis durasi tiap langkah build untuk menemukan paket atau skrip yang lambat."
          }
        ]
      },
      {
        "id": "netlify-19",
        "level": "Menengah",
        "title": "Integrasi CI/CD Eksternal & GitHub Actions",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Netlify (Integrasi CI/CD Eksternal & GitHub Actions), perintah atau konsep yang berfungsi untuk kredensial untuk menjalankan netlify deploy dari pipeline GitHub Actions atau GitLab CI adalah",
            "options": [
              "Netlify OpenAPI",
              "Data Unification Layer",
              "NETLIFY_AUTH_TOKEN & SITE_ID",
              "Zero-JS Redirect Localization"
            ],
            "a": 2,
            "explain": "NETLIFY_AUTH_TOKEN & SITE_ID digunakan untuk kredensial untuk menjalankan netlify deploy dari pipeline GitHub Actions atau GitLab CI."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Integrasi CI/CD Eksternal & GitHub Actions), perintah atau konsep yang berfungsi untuk menerbitkan pratinjau ber-URL tetap dari CI tanpa mengganti situs produksi adalah",
            "options": [
              "HTML Stream Transformation",
              "CORS Strict Origin Check",
              "Async Job Offloading",
              "Draft Deploy (--alias)"
            ],
            "a": 3,
            "explain": "Draft Deploy (--alias) digunakan untuk menerbitkan pratinjau ber-URL tetap dari CI tanpa mengganti situs produksi."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Integrasi CI/CD Eksternal & GitHub Actions), perintah atau konsep yang berfungsi untuk menguji URL draft deploy dengan Playwright terlebih dahulu sebelum mempromosikan ke produksi adalah",
            "options": [
              "Pre-Deploy E2E Gate",
              "Streaming Large Uploads",
              "Team-Level Env Vars",
              "Edge Rate Limiter AI"
            ],
            "a": 0,
            "explain": "Pre-Deploy E2E Gate digunakan untuk menguji URL draft deploy dengan Playwright terlebih dahulu sebelum mempromosikan ke produksi."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Integrasi CI/CD Eksternal & GitHub Actions), perintah atau konsep yang berfungsi untuk mengotomasi pembuatan situs, DNS, dan manajemen ENV lewat REST API resmi adalah",
            "options": [
              "Prompt Caching di Blobs",
              "Netlify OpenAPI",
              "Structured Data JSON-LD",
              "Instant Rollback Safety Net"
            ],
            "a": 1,
            "explain": "Netlify OpenAPI digunakan untuk mengotomasi pembuatan situs, DNS, dan manajemen ENV lewat REST API resmi."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Integrasi CI/CD Eksternal & GitHub Actions), perintah atau konsep yang berfungsi untuk mengizinkan Netlify mengakses submodul privat Git secara aman saat build adalah",
            "options": [
              "Multi-Cloud Edge Network",
              "Functions + Edge Functions + Blobs",
              "Deploy Key SSH",
              "Instant Rollbacks"
            ],
            "a": 2,
            "explain": "Deploy Key SSH digunakan untuk mengizinkan Netlify mengakses submodul privat Git secara aman saat build."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `NETLIFY_AUTH_TOKEN & SITE_ID` pada topik Integrasi CI/CD Eksternal & GitHub Actions di Netlify?",
            "options": [
              "direktori default tempat berkas fungsi backend serverless otomatis ditemukan dan di-deploy",
              "menyediakan informasi negara, wilayah, dan zona waktu pengunjung langsung di Edge Function",
              "kredensial untuk menjalankan netlify deploy dari pipeline GitHub Actions atau GitLab CI",
              "lapisan proteksi tambahan bawaan Netlify Forms untuk memblokir spam"
            ],
            "a": 2,
            "explain": "NETLIFY_AUTH_TOKEN & SITE_ID berperan untuk kredensial untuk menjalankan netlify deploy dari pipeline GitHub Actions atau GitLab CI."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Draft Deploy (--alias)` pada topik Integrasi CI/CD Eksternal & GitHub Actions di Netlify?",
            "options": [
              "mengirim data formulir via fetch POST berformat application/x-www-form-urlencoded di React/Vue",
              "layanan DNS terkelola yang memudahkan penerbitan SSL wildcard dan branch subdomain otomatis",
              "mengunci nilai variabel rahasia agar tidak terlihat di UI maupun log build",
              "menerbitkan pratinjau ber-URL tetap dari CI tanpa mengganti situs produksi"
            ],
            "a": 3,
            "explain": "Draft Deploy (--alias) berperan untuk menerbitkan pratinjau ber-URL tetap dari CI tanpa mengganti situs produksi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Pre-Deploy E2E Gate` pada topik Integrasi CI/CD Eksternal & GitHub Actions di Netlify?",
            "options": [
              "menguji URL draft deploy dengan Playwright terlebih dahulu sebelum mempromosikan ke produksi",
              "memberikan kunci API berbeda untuk Production, Deploy Preview, dan Branch Deploys",
              "menyimpan respons cache di lapisan Durable Cache global agar tetap bertahan lintas node edge",
              "menentukan subfolder paket utama tempat Netlify menjalankan instalasi dan build di monorepo"
            ],
            "a": 0,
            "explain": "Pre-Deploy E2E Gate berperan untuk menguji URL draft deploy dengan Playwright terlebih dahulu sebelum mempromosikan ke produksi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Netlify OpenAPI` pada topik Integrasi CI/CD Eksternal & GitHub Actions di Netlify?",
            "options": [
              "API plugin untuk menyimpan direktori khusus ke cache build Netlify",
              "mengotomasi pembuatan situs, DNS, dan manajemen ENV lewat REST API resmi",
              "memasang autentikasi HTTP dasar pada rute tertentu melalui konfigurasi header",
              "bilah kolaborasi di Deploy Preview untuk memberi komentar visual yang tersinkron ke GitHub/Linear"
            ],
            "a": 1,
            "explain": "Netlify OpenAPI berperan untuk mengotomasi pembuatan situs, DNS, dan manajemen ENV lewat REST API resmi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Deploy Key SSH` pada topik Integrasi CI/CD Eksternal & GitHub Actions di Netlify?",
            "options": [
              "menampilkan status build dan tautan Deploy Preview langsung di halaman pull request",
              "menyediakan halaman 404 kustom ramah pengguna saat rute statis tidak ditemukan",
              "mengizinkan Netlify mengakses submodul privat Git secara aman saat build",
              "menerbitkan pratinjau ber-URL tetap dari CI tanpa mengganti situs produksi"
            ],
            "a": 2,
            "explain": "Deploy Key SSH berperan untuk mengizinkan Netlify mengakses submodul privat Git secara aman saat build."
          }
        ]
      },
      {
        "id": "netlify-20",
        "level": "Menengah",
        "title": "Optimasi Bandwidth, Aset & Performa",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Netlify (Optimasi Bandwidth, Aset & Performa), perintah atau konsep yang berfungsi untuk menggunakan nama berkas ber-hash (Vite/Webpack) agar cache CDN bisa bertahan 1 tahun penuh adalah",
            "options": [
              "Timeout Budgeting",
              "Asset Fingerprinting",
              "API Key Hiding via Edge",
              "Dynamic Sitemap Function"
            ],
            "a": 1,
            "explain": "Asset Fingerprinting digunakan untuk menggunakan nama berkas ber-hash (Vite/Webpack) agar cache CDN bisa bertahan 1 tahun penuh."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Optimasi Bandwidth, Aset & Performa), perintah atau konsep yang berfungsi untuk menghasilkan HTML statis untuk landing page agar skor LCP dan SEO maksimal adalah",
            "options": [
              "Canonical Domain Redirect",
              "Inspecting Deploy File Browser",
              "Prerendering Halaman Kritis",
              "netlify.toml + Redirects + Headers"
            ],
            "a": 2,
            "explain": "Prerendering Halaman Kritis digunakan untuk menghasilkan HTML statis untuk landing page agar skor LCP dan SEO maksimal."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Optimasi Bandwidth, Aset & Performa), perintah atau konsep yang berfungsi untuk mengarahkan pengunjung ke konten regional tanpa redirect bolak-balik di sisi klien adalah",
            "options": [
              "Atomic Deploys + Instant Rollback",
              "Deploy Previews",
              "[[headers]]",
              "Edge Geolocation Routing"
            ],
            "a": 3,
            "explain": "Edge Geolocation Routing digunakan untuk mengarahkan pengunjung ke konten regional tanpa redirect bolak-balik di sisi klien."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Optimasi Bandwidth, Aset & Performa), perintah atau konsep yang berfungsi untuk pengiriman aset terkompresi modern otomatis dari seluruh PoP Netlify adalah",
            "options": [
              "Brotli & HTTP/3 CDN",
              "[[redirects]]",
              "Status 200 Rewrite",
              "X-Frame-Options: DENY"
            ],
            "a": 0,
            "explain": "Brotli & HTTP/3 CDN digunakan untuk pengiriman aset terkompresi modern otomatis dari seluruh PoP Netlify."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Optimasi Bandwidth, Aset & Performa), perintah atau konsep yang berfungsi untuk memantau pemakaian bandwidth dan pemanggilan fungsi agar tetap dalam batas kuota adalah",
            "options": [
              "Strict-Transport-Security",
              "Credit & Bandwidth Monitoring",
              "Background Functions (-background)",
              "data-netlify=\"true\""
            ],
            "a": 1,
            "explain": "Credit & Bandwidth Monitoring digunakan untuk memantau pemakaian bandwidth dan pemanggilan fungsi agar tetap dalam batas kuota."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Asset Fingerprinting` pada topik Optimasi Bandwidth, Aset & Performa di Netlify?",
            "options": [
              "menandai halaman atau respons API dengan tag semantik agar mudah dibersihkan secara selektif",
              "menggunakan nama berkas ber-hash (Vite/Webpack) agar cache CDN bisa bertahan 1 tahun penuh",
              "mengonfigurasi parameter plugin secara deklaratif di repositori",
              "mengunci seluruh situs atau Deploy Preview menggunakan kata sandi sederhana sebelum peluncuran"
            ],
            "a": 1,
            "explain": "Asset Fingerprinting berperan untuk menggunakan nama berkas ber-hash (Vite/Webpack) agar cache CDN bisa bertahan 1 tahun penuh."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Prerendering Halaman Kritis` pada topik Optimasi Bandwidth, Aset & Performa di Netlify?",
            "options": [
              "menghubungkan beberapa situs Netlify berbeda ke satu repositori monorepo dengan base path berbeda",
              "mengirim status sukses atau gagal build ke Slack, email, atau webhook kustom",
              "menghasilkan HTML statis untuk landing page agar skor LCP dan SEO maksimal",
              "menahan lonjakan permintaan pada endpoint API langsung di Edge Function sebelum menyentuh backend"
            ],
            "a": 2,
            "explain": "Prerendering Halaman Kritis berperan untuk menghasilkan HTML statis untuk landing page agar skor LCP dan SEO maksimal."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Edge Geolocation Routing` pada topik Optimasi Bandwidth, Aset & Performa di Netlify?",
            "options": [
              "merender halaman berat pertama kali saat diminta lalu menyimpannya di CDN",
              "menganalisis durasi tiap langkah build untuk menemukan paket atau skrip yang lambat",
              "menghasilkan HTML statis untuk landing page agar skor LCP dan SEO maksimal",
              "mengarahkan pengunjung ke konten regional tanpa redirect bolak-balik di sisi klien"
            ],
            "a": 3,
            "explain": "Edge Geolocation Routing berperan untuk mengarahkan pengunjung ke konten regional tanpa redirect bolak-balik di sisi klien."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Brotli & HTTP/3 CDN` pada topik Optimasi Bandwidth, Aset & Performa di Netlify?",
            "options": [
              "pengiriman aset terkompresi modern otomatis dari seluruh PoP Netlify",
              "menggunakan nama berkas ber-hash (Vite/Webpack) agar cache CDN bisa bertahan 1 tahun penuh",
              "melewati regenerasi halaman yang tidak terpengaruh perubahan konten untuk mempercepat waktu terbit",
              "menyajikan versi kanonik bersih untuk crawler mesin pencari saat menjalankan eksperimen"
            ],
            "a": 0,
            "explain": "Brotli & HTTP/3 CDN berperan untuk pengiriman aset terkompresi modern otomatis dari seluruh PoP Netlify."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Credit & Bandwidth Monitoring` pada topik Optimasi Bandwidth, Aset & Performa di Netlify?",
            "options": [
              "menggunakan header Vary agar tiap varian eksperimen tetap ter-cache rapi di CDN",
              "memantau pemakaian bandwidth dan pemanggilan fungsi agar tetap dalam batas kuota",
              "menyimpan data Blob yang terikat pada satu versi deploy dan otomatis dibersihkan saat deploy usang",
              "memastikan pengulangan otomatis tugas latar belakang tidak menimbulkan efek samping ganda"
            ],
            "a": 1,
            "explain": "Credit & Bandwidth Monitoring berperan untuk memantau pemakaian bandwidth dan pemanggilan fungsi agar tetap dalam batas kuota."
          }
        ]
      },
      {
        "id": "netlify-21",
        "level": "Advance",
        "title": "Composable Architecture & Netlify Connect",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Netlify (Composable Architecture & Netlify Connect), perintah atau konsep yang berfungsi untuk menyatukan data dari banyak CMS dan ERP ke satu lapisan API ter-cache cepat adalah",
            "options": [
              "Data Unification Layer",
              "Atomic Deploys",
              "[context.deploy-preview]",
              "netlify dev --live"
            ],
            "a": 0,
            "explain": "Data Unification Layer digunakan untuk menyatukan data dari banyak CMS dan ERP ke satu lapisan API ter-cache cepat."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Composable Architecture & Netlify Connect), perintah atau konsep yang berfungsi untuk hanya memperbarui halaman yang terkait konten berubah lewat Cache-Tag alih-alih rebuild penuh adalah",
            "options": [
              "netlify env:import",
              "Webhook-Driven Cache Invalidation",
              "Content-Security-Policy (CSP)",
              "config.path"
            ],
            "a": 1,
            "explain": "Webhook-Driven Cache Invalidation digunakan untuk hanya memperbarui halaman yang terkait konten berubah lewat Cache-Tag alih-alih rebuild penuh."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Composable Architecture & Netlify Connect), perintah atau konsep yang berfungsi untuk melewati regenerasi halaman yang tidak terpengaruh perubahan konten untuk mempercepat waktu terbit adalah",
            "options": [
              "Modern Web Request/Response",
              "context.next()",
              "Incremental Builds",
              "Netlify Blobs"
            ],
            "a": 2,
            "explain": "Incremental Builds digunakan untuk melewati regenerasi halaman yang tidak terpengaruh perubahan konten untuk mempercepat waktu terbit."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Composable Architecture & Netlify Connect), perintah atau konsep yang berfungsi untuk menggabungkan storefront cepat di Netlify dengan API keranjang/pembayaran eksternal adalah",
            "options": [
              "reCAPTCHA / Akismet Filter",
              "Branch Subdomains",
              "DEPLOY_PRIME_URL",
              "Headless Commerce Proxy"
            ],
            "a": 3,
            "explain": "Headless Commerce Proxy digunakan untuk menggabungkan storefront cepat di Netlify dengan API keranjang/pembayaran eksternal."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Composable Architecture & Netlify Connect), perintah atau konsep yang berfungsi untuk memisahkan siklus rilis antarmuka web dari layanan inti backend perusahaan adalah",
            "options": [
              "Decoupled Frontend/Backend",
              "Secret Env Values",
              "Stale-While-Revalidate CDN",
              "ignore Command"
            ],
            "a": 0,
            "explain": "Decoupled Frontend/Backend digunakan untuk memisahkan siklus rilis antarmuka web dari layanan inti backend perusahaan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Data Unification Layer` pada topik Composable Architecture & Netlify Connect di Netlify?",
            "options": [
              "menyatukan data dari banyak CMS dan ERP ke satu lapisan API ter-cache cepat",
              "mengalirkan log trafik CDN dan fungsi ke Datadog, New Relic, atau S3",
              "mengizinkan Netlify mengakses submodul privat Git secara aman saat build",
              "hanya memperbarui halaman yang terkait konten berubah lewat Cache-Tag alih-alih rebuild penuh"
            ],
            "a": 0,
            "explain": "Data Unification Layer berperan untuk menyatukan data dari banyak CMS dan ERP ke satu lapisan API ter-cache cepat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Webhook-Driven Cache Invalidation` pada topik Composable Architecture & Netlify Connect di Netlify?",
            "options": [
              "menyatukan data dari banyak CMS dan ERP ke satu lapisan API ter-cache cepat",
              "hanya memperbarui halaman yang terkait konten berubah lewat Cache-Tag alih-alih rebuild penuh",
              "mengalihkan bahasa pengunjung berdasarkan Accept-Language dan geo langsung di edge",
              "menguji kebijakan Content-Security-Policy baru tanpa langsung memblokir skrip produksi"
            ],
            "a": 1,
            "explain": "Webhook-Driven Cache Invalidation berperan untuk hanya memperbarui halaman yang terkait konten berubah lewat Cache-Tag alih-alih rebuild penuh."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Incremental Builds` pada topik Composable Architecture & Netlify Connect di Netlify?",
            "options": [
              "memvalidasi header Origin di Functions agar API hanya dapat dipanggil oleh domain resmi",
              "memicu Background Function dari API utama lalu langsung mengembalikan status 202 Accepted",
              "melewati regenerasi halaman yang tidak terpengaruh perubahan konten untuk mempercepat waktu terbit",
              "memisahkan persetujuan rilis produksi dari penggabungan kode harian di Git"
            ],
            "a": 2,
            "explain": "Incremental Builds berperan untuk melewati regenerasi halaman yang tidak terpengaruh perubahan konten untuk mempercepat waktu terbit."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Headless Commerce Proxy` pada topik Composable Architecture & Netlify Connect di Netlify?",
            "options": [
              "mengelola token bersama lintas situs dari satu tempat dengan kontrol akses ketat",
              "membatasi permintaan inferensi per IP/pengguna agar kuota API tetap aman",
              "mengunci versi Node.js build agar tidak terjadi perbedaan perilaku antara lokal dan Netlify",
              "menggabungkan storefront cepat di Netlify dengan API keranjang/pembayaran eksternal"
            ],
            "a": 3,
            "explain": "Headless Commerce Proxy berperan untuk menggabungkan storefront cepat di Netlify dengan API keranjang/pembayaran eksternal."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Decoupled Frontend/Backend` pada topik Composable Architecture & Netlify Connect di Netlify?",
            "options": [
              "memisahkan siklus rilis antarmuka web dari layanan inti backend perusahaan",
              "menyisipkan metadata schema.org yang valid agar rich snippet tampil di hasil pencarian",
              "memulihkan produksi dalam detik jika regresi ditemukan pasca-rilis",
              "menjaga kecepatan CDN maksimal sambil memperbarui konten dinamis secara presisi"
            ],
            "a": 0,
            "explain": "Decoupled Frontend/Backend berperan untuk memisahkan siklus rilis antarmuka web dari layanan inti backend perusahaan."
          }
        ]
      },
      {
        "id": "netlify-22",
        "level": "Advance",
        "title": "Edge Personalization & A/B Testing",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Netlify (Edge Personalization & A/B Testing), perintah atau konsep yang berfungsi untuk menetapkan grup eksperimen konsisten di Edge Function sebelum HTML dikirim adalah",
            "options": [
              "netlify/edge-functions/",
              "AJAX Form Submission (SPA)",
              "Netlify DNS",
              "Cookie-Based Variant Assignment"
            ],
            "a": 3,
            "explain": "Cookie-Based Variant Assignment digunakan untuk menetapkan grup eksperimen konsisten di Edge Function sebelum HTML dikirim."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Edge Personalization & A/B Testing), perintah atau konsep yang berfungsi untuk menyisipkan banner promo atau harga lokal di edge tanpa flicker JavaScript klien adalah",
            "options": [
              "HTML Stream Transformation",
              "allowed_domains Image CDN",
              "Context-Specific Values",
              "durable Directive"
            ],
            "a": 0,
            "explain": "HTML Stream Transformation digunakan untuk menyisipkan banner promo atau harga lokal di edge tanpa flicker JavaScript klien."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Edge Personalization & A/B Testing), perintah atau konsep yang berfungsi untuk mengalihkan bahasa pengunjung berdasarkan Accept-Language dan geo langsung di edge adalah",
            "options": [
              "purgeCache({ tags })",
              "Zero-JS Redirect Localization",
              "utils.cache.save/restore",
              "Basic Auth Header"
            ],
            "a": 1,
            "explain": "Zero-JS Redirect Localization digunakan untuk mengalihkan bahasa pengunjung berdasarkan Accept-Language dan geo langsung di edge."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Edge Personalization & A/B Testing), perintah atau konsep yang berfungsi untuk menggunakan header Vary agar tiap varian eksperimen tetap ter-cache rapi di CDN adalah",
            "options": [
              "Password Protection",
              "GitHub Commit Checks",
              "Feature Flag Caching Key",
              "Graceful Error Page (404.html)"
            ],
            "a": 2,
            "explain": "Feature Flag Caching Key digunakan untuk menggunakan header Vary agar tiap varian eksperimen tetap ter-cache rapi di CDN."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Edge Personalization & A/B Testing), perintah atau konsep yang berfungsi untuk menyajikan versi kanonik bersih untuk crawler mesin pencari saat menjalankan eksperimen adalah",
            "options": [
              "Rate Limiting di Edge",
              "NETLIFY_AUTH_TOKEN & SITE_ID",
              "Edge Geolocation Routing",
              "Bot User-Agent Handling"
            ],
            "a": 3,
            "explain": "Bot User-Agent Handling digunakan untuk menyajikan versi kanonik bersih untuk crawler mesin pencari saat menjalankan eksperimen."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Cookie-Based Variant Assignment` pada topik Edge Personalization & A/B Testing di Netlify?",
            "options": [
              "menelusuri ribuan objek Blob secara terstruktur memakai prefiks folder virtual",
              "menyeragamkan header keamanan dan kebijakan cache di puluhan situs organisasi",
              "menyimpan jawaban AI untuk pertanyaan berulang guna menghemat biaya token",
              "menetapkan grup eksperimen konsisten di Edge Function sebelum HTML dikirim"
            ],
            "a": 3,
            "explain": "Cookie-Based Variant Assignment berperan untuk menetapkan grup eksperimen konsisten di Edge Function sebelum HTML dikirim."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `HTML Stream Transformation` pada topik Edge Personalization & A/B Testing di Netlify?",
            "options": [
              "menyisipkan banner promo atau harga lokal di edge tanpa flicker JavaScript klien",
              "menyimpan kunci LLM di environment server Netlify agar tidak pernah terekspos ke frontend",
              "menghasilkan sitemap.xml terbaru dari CMS dan meng-cache-nya di CDN",
              "mendistribusikan trafik ke beberapa penyedia infrastruktur demi ketahanan tinggi"
            ],
            "a": 0,
            "explain": "HTML Stream Transformation berperan untuk menyisipkan banner promo atau harga lokal di edge tanpa flicker JavaScript klien."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Zero-JS Redirect Localization` pada topik Edge Personalization & A/B Testing di Netlify?",
            "options": [
              "memeriksa daftar berkas aktual hasil publish untuk memastikan aset dan _redirects terunggah",
              "mengalihkan bahasa pengunjung berdasarkan Accept-Language dan geo langsung di edge",
              "mengelola build, routing SPA, proxy API, dan keamanan HTTP sebagai kode di Git",
              "mendistribusikan berkas statis dan aset hasil build ke node edge di seluruh dunia"
            ],
            "a": 1,
            "explain": "Zero-JS Redirect Localization berperan untuk mengalihkan bahasa pengunjung berdasarkan Accept-Language dan geo langsung di edge."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Feature Flag Caching Key` pada topik Edge Personalization & A/B Testing di Netlify?",
            "options": [
              "membuat tautan pratinjau terisolasi untuk setiap pull request agar mudah ditinjau tim",
              "menambahkan header keamanan HTTP atau Cache-Control untuk pola jalur tertentu",
              "menggunakan header Vary agar tiap varian eksperimen tetap ter-cache rapi di CDN",
              "mengalihkan URL lama ke URL baru secara permanen sembari memindahkan nilai SEO"
            ],
            "a": 2,
            "explain": "Feature Flag Caching Key berperan untuk menggunakan header Vary agar tiap varian eksperimen tetap ter-cache rapi di CDN."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Bot User-Agent Handling` pada topik Edge Personalization & A/B Testing di Netlify?",
            "options": [
              "melayani konten tujuan (seperti /index.html atau API proxy) tanpa mengubah URL di browser",
              "mencegah halaman situs disematkan di dalam iframe pihak lain (anti clickjacking)",
              "fungsi serverless yang dijalankan otomatis secara berkala berdasarkan ekspresi cron",
              "menyajikan versi kanonik bersih untuk crawler mesin pencari saat menjalankan eksperimen"
            ],
            "a": 3,
            "explain": "Bot User-Agent Handling berperan untuk menyajikan versi kanonik bersih untuk crawler mesin pencari saat menjalankan eksperimen."
          }
        ]
      },
      {
        "id": "netlify-23",
        "level": "Advance",
        "title": "Keamanan Edge & WAF Rules",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Netlify (Keamanan Edge & WAF Rules), perintah atau konsep yang berfungsi untuk memblokir rentang IP atau negara tertentu di lapisan edge sebelum mencapai fungsi adalah",
            "options": [
              "Build Cache Persistence",
              "Multi-Site Same Repo",
              "Netlify Firewall Traffic Rules",
              "Deploy Notifications"
            ],
            "a": 2,
            "explain": "Netlify Firewall Traffic Rules digunakan untuk memblokir rentang IP atau negara tertentu di lapisan edge sebelum mencapai fungsi."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Keamanan Edge & WAF Rules), perintah atau konsep yang berfungsi untuk membatasi jumlah request per menit pada endpoint sensitif untuk mencegah brute-force adalah",
            "options": [
              "Build Hooks",
              "On-Demand Builders / SWR",
              "Build Log Diagnostics",
              "Rate Limiting Policy"
            ],
            "a": 3,
            "explain": "Rate Limiting Policy digunakan untuk membatasi jumlah request per menit pada endpoint sensitif untuk mencegah brute-force."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Keamanan Edge & WAF Rules), perintah atau konsep yang berfungsi untuk mengonfigurasi pengecualian terkendali hanya untuk kunci publik non-rahasia adalah",
            "options": [
              "Secrets Scanner Custom Omit",
              "Netlify Analytics (Server-Side)",
              "Asset Fingerprinting",
              "Incremental Builds"
            ],
            "a": 0,
            "explain": "Secrets Scanner Custom Omit digunakan untuk mengonfigurasi pengecualian terkendali hanya untuk kunci publik non-rahasia."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Keamanan Edge & WAF Rules), perintah atau konsep yang berfungsi untuk memvalidasi header Origin di Functions agar API hanya dapat dipanggil oleh domain resmi adalah",
            "options": [
              "Webhook-Driven Cache Invalidation",
              "CORS Strict Origin Check",
              "Feature Flag Caching Key",
              "Deploy-Scoped Blobs"
            ],
            "a": 1,
            "explain": "CORS Strict Origin Check digunakan untuk memvalidasi header Origin di Functions agar API hanya dapat dipanggil oleh domain resmi."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Keamanan Edge & WAF Rules), perintah atau konsep yang berfungsi untuk menguji kebijakan Content-Security-Policy baru tanpa langsung memblokir skrip produksi adalah",
            "options": [
              "Cron Sync External API",
              "Custom SAML SSO",
              "CSP Report-Only Rollout",
              "Bulk 301 Redirect Map"
            ],
            "a": 2,
            "explain": "CSP Report-Only Rollout digunakan untuk menguji kebijakan Content-Security-Policy baru tanpa langsung memblokir skrip produksi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Netlify Firewall Traffic Rules` pada topik Keamanan Edge & WAF Rules di Netlify?",
            "options": [
              "menurunkan TTL DNS sebelum migrasi domain agar perpindahan ke Netlify berlangsung mulus",
              "otomatis membangun dan merilis situs setiap kali terjadi push ke cabang Git terhubung",
              "memblokir rentang IP atau negara tertentu di lapisan edge sebelum mencapai fungsi",
              "mendeklarasikan aturan pengalihan URL atau rewrite proxy terstruktur di netlify.toml"
            ],
            "a": 2,
            "explain": "Netlify Firewall Traffic Rules berperan untuk memblokir rentang IP atau negara tertentu di lapisan edge sebelum mencapai fungsi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Rate Limiting Policy` pada topik Keamanan Edge & WAF Rules di Netlify?",
            "options": [
              "menimpa perintah build atau variabel lingkungan khusus untuk Deploy Preview PR",
              "membuka terowongan HTTPS publik sementara untuk membagikan server lokal ke klien",
              "memastikan browser selalu memakai HTTPS saat mengunjungi domain situs",
              "membatasi jumlah request per menit pada endpoint sensitif untuk mencegah brute-force"
            ],
            "a": 3,
            "explain": "Rate Limiting Policy berperan untuk membatasi jumlah request per menit pada endpoint sensitif untuk mencegah brute-force."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Secrets Scanner Custom Omit` pada topik Keamanan Edge & WAF Rules di Netlify?",
            "options": [
              "mengonfigurasi pengecualian terkendali hanya untuk kunci publik non-rahasia",
              "membatasi sumber skrip, gambar, dan gaya yang boleh dimuat browser untuk mencegah XSS",
              "menetapkan rute URL kustom (seperti /api/users/:id) langsung di dalam berkas fungsi",
              "API bawaan untuk membaca, menetapkan, dan menghapus cookie HTTP di edge"
            ],
            "a": 0,
            "explain": "Secrets Scanner Custom Omit berperan untuk mengonfigurasi pengecualian terkendali hanya untuk kunci publik non-rahasia."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `CORS Strict Origin Check` pada topik Keamanan Edge & WAF Rules di Netlify?",
            "options": [
              "meneruskan permintaan ke rute atau aset berikutnya lalu memodifikasi respons HTML yang kembali",
              "memvalidasi header Origin di Functions agar API hanya dapat dipanggil oleh domain resmi",
              "penyimpanan data biner dan JSON terkelola yang mudah diakses langsung dari Functions dan Edge",
              "sertifikat HTTPS gratis yang diterbitkan dan diperpanjang otomatis untuk domain kustom"
            ],
            "a": 1,
            "explain": "CORS Strict Origin Check berperan untuk memvalidasi header Origin di Functions agar API hanya dapat dipanggil oleh domain resmi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `CSP Report-Only Rollout` pada topik Keamanan Edge & WAF Rules di Netlify?",
            "options": [
              "memetakan branch seperti staging otomatis menjadi staging.domainmu.com",
              "variabel otomatis berisi URL utama yang mewakili deploy produksi atau preview saat ini",
              "menguji kebijakan Content-Security-Policy baru tanpa langsung memblokir skrip produksi",
              "ekstensi modular yang berjalan pada fase build seperti onPreBuild, onBuild, dan onPostBuild"
            ],
            "a": 2,
            "explain": "CSP Report-Only Rollout berperan untuk menguji kebijakan Content-Security-Policy baru tanpa langsung memblokir skrip produksi."
          }
        ]
      },
      {
        "id": "netlify-24",
        "level": "Advance",
        "title": "Netlify Blobs Lanjut & Pola State",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Netlify (Netlify Blobs Lanjut & Pola State), perintah atau konsep yang berfungsi untuk menyimpan data Blob yang terikat pada satu versi deploy dan otomatis dibersihkan saat deploy usang adalah",
            "options": [
              "Netlify OpenAPI",
              "Deploy-Scoped Blobs",
              "Data Unification Layer",
              "Zero-JS Redirect Localization"
            ],
            "a": 1,
            "explain": "Deploy-Scoped Blobs digunakan untuk menyimpan data Blob yang terikat pada satu versi deploy dan otomatis dibersihkan saat deploy usang."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Netlify Blobs Lanjut & Pola State), perintah atau konsep yang berfungsi untuk menyimpan data persisten lintas deploy seperti unggahan user atau cache katalog adalah",
            "options": [
              "HTML Stream Transformation",
              "CORS Strict Origin Check",
              "Site-Wide Blobs",
              "Async Job Offloading"
            ],
            "a": 2,
            "explain": "Site-Wide Blobs digunakan untuk menyimpan data persisten lintas deploy seperti unggahan user atau cache katalog."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Netlify Blobs Lanjut & Pola State), perintah atau konsep yang berfungsi untuk menyimpan informasi tambahan dan melakukan update kondisional aman dari race condition adalah",
            "options": [
              "Streaming Large Uploads",
              "Team-Level Env Vars",
              "Edge Rate Limiter AI",
              "Blob Metadata & ETag"
            ],
            "a": 3,
            "explain": "Blob Metadata & ETag digunakan untuk menyimpan informasi tambahan dan melakukan update kondisional aman dari race condition."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Netlify Blobs Lanjut & Pola State), perintah atau konsep yang berfungsi untuk menelusuri ribuan objek Blob secara terstruktur memakai prefiks folder virtual adalah",
            "options": [
              "Prefix Listing Pagination",
              "Prompt Caching di Blobs",
              "Structured Data JSON-LD",
              "Instant Rollback Safety Net"
            ],
            "a": 0,
            "explain": "Prefix Listing Pagination digunakan untuk menelusuri ribuan objek Blob secara terstruktur memakai prefiks folder virtual."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Netlify Blobs Lanjut & Pola State), perintah atau konsep yang berfungsi untuk mengalirkan body permintaan langsung ke Blob tanpa membebani memori fungsi adalah",
            "options": [
              "Multi-Cloud Edge Network",
              "Streaming Large Uploads",
              "Functions + Edge Functions + Blobs",
              "Instant Rollbacks"
            ],
            "a": 1,
            "explain": "Streaming Large Uploads digunakan untuk mengalirkan body permintaan langsung ke Blob tanpa membebani memori fungsi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Deploy-Scoped Blobs` pada topik Netlify Blobs Lanjut & Pola State di Netlify?",
            "options": [
              "direktori default tempat berkas fungsi backend serverless otomatis ditemukan dan di-deploy",
              "menyimpan data Blob yang terikat pada satu versi deploy dan otomatis dibersihkan saat deploy usang",
              "menyediakan informasi negara, wilayah, dan zona waktu pengunjung langsung di Edge Function",
              "lapisan proteksi tambahan bawaan Netlify Forms untuk memblokir spam"
            ],
            "a": 1,
            "explain": "Deploy-Scoped Blobs berperan untuk menyimpan data Blob yang terikat pada satu versi deploy dan otomatis dibersihkan saat deploy usang."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Site-Wide Blobs` pada topik Netlify Blobs Lanjut & Pola State di Netlify?",
            "options": [
              "mengirim data formulir via fetch POST berformat application/x-www-form-urlencoded di React/Vue",
              "layanan DNS terkelola yang memudahkan penerbitan SSL wildcard dan branch subdomain otomatis",
              "menyimpan data persisten lintas deploy seperti unggahan user atau cache katalog",
              "mengunci nilai variabel rahasia agar tidak terlihat di UI maupun log build"
            ],
            "a": 2,
            "explain": "Site-Wide Blobs berperan untuk menyimpan data persisten lintas deploy seperti unggahan user atau cache katalog."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Blob Metadata & ETag` pada topik Netlify Blobs Lanjut & Pola State di Netlify?",
            "options": [
              "memberikan kunci API berbeda untuk Production, Deploy Preview, dan Branch Deploys",
              "menyimpan respons cache di lapisan Durable Cache global agar tetap bertahan lintas node edge",
              "menentukan subfolder paket utama tempat Netlify menjalankan instalasi dan build di monorepo",
              "menyimpan informasi tambahan dan melakukan update kondisional aman dari race condition"
            ],
            "a": 3,
            "explain": "Blob Metadata & ETag berperan untuk menyimpan informasi tambahan dan melakukan update kondisional aman dari race condition."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Prefix Listing Pagination` pada topik Netlify Blobs Lanjut & Pola State di Netlify?",
            "options": [
              "menelusuri ribuan objek Blob secara terstruktur memakai prefiks folder virtual",
              "API plugin untuk menyimpan direktori khusus ke cache build Netlify",
              "memasang autentikasi HTTP dasar pada rute tertentu melalui konfigurasi header",
              "bilah kolaborasi di Deploy Preview untuk memberi komentar visual yang tersinkron ke GitHub/Linear"
            ],
            "a": 0,
            "explain": "Prefix Listing Pagination berperan untuk menelusuri ribuan objek Blob secara terstruktur memakai prefiks folder virtual."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Streaming Large Uploads` pada topik Netlify Blobs Lanjut & Pola State di Netlify?",
            "options": [
              "menampilkan status build dan tautan Deploy Preview langsung di halaman pull request",
              "mengalirkan body permintaan langsung ke Blob tanpa membebani memori fungsi",
              "menyediakan halaman 404 kustom ramah pengguna saat rute statis tidak ditemukan",
              "menerbitkan pratinjau ber-URL tetap dari CI tanpa mengganti situs produksi"
            ],
            "a": 1,
            "explain": "Streaming Large Uploads berperan untuk mengalirkan body permintaan langsung ke Blob tanpa membebani memori fungsi."
          }
        ]
      },
      {
        "id": "netlify-25",
        "level": "Advance",
        "title": "Scheduled & Background Workflows",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Netlify (Scheduled & Background Workflows), perintah atau konsep yang berfungsi untuk memicu Background Function dari API utama lalu langsung mengembalikan status 202 Accepted adalah",
            "options": [
              "Async Job Offloading",
              "Timeout Budgeting",
              "API Key Hiding via Edge",
              "Dynamic Sitemap Function"
            ],
            "a": 0,
            "explain": "Async Job Offloading digunakan untuk memicu Background Function dari API utama lalu langsung mengembalikan status 202 Accepted."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Scheduled & Background Workflows), perintah atau konsep yang berfungsi untuk menarik data harga atau stok berkala via Scheduled Function lalu menyimpannya ke Netlify Blobs adalah",
            "options": [
              "Canonical Domain Redirect",
              "Cron Sync External API",
              "Inspecting Deploy File Browser",
              "netlify.toml + Redirects + Headers"
            ],
            "a": 1,
            "explain": "Cron Sync External API digunakan untuk menarik data harga atau stok berkala via Scheduled Function lalu menyimpannya ke Netlify Blobs."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Scheduled & Background Workflows), perintah atau konsep yang berfungsi untuk memastikan pengulangan otomatis tugas latar belakang tidak menimbulkan efek samping ganda adalah",
            "options": [
              "Atomic Deploys + Instant Rollback",
              "Deploy Previews",
              "Idempotent Retry Handling",
              "[[headers]]"
            ],
            "a": 2,
            "explain": "Idempotent Retry Handling digunakan untuk memastikan pengulangan otomatis tugas latar belakang tidak menimbulkan efek samping ganda."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Scheduled & Background Workflows), perintah atau konsep yang berfungsi untuk menyimpan progres pekerjaan latar belakang di Blobs agar klien dapat memantaunya adalah",
            "options": [
              "[[redirects]]",
              "Status 200 Rewrite",
              "X-Frame-Options: DENY",
              "Status Polling via Blobs"
            ],
            "a": 3,
            "explain": "Status Polling via Blobs digunakan untuk menyimpan progres pekerjaan latar belakang di Blobs agar klien dapat memantaunya."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Scheduled & Background Workflows), perintah atau konsep yang berfungsi untuk menjaga fungsi sinkron tetap di bawah 10 detik dan memindahkan proses lama ke Background Function adalah",
            "options": [
              "Timeout Budgeting",
              "Strict-Transport-Security",
              "Background Functions (-background)",
              "data-netlify=\"true\""
            ],
            "a": 0,
            "explain": "Timeout Budgeting digunakan untuk menjaga fungsi sinkron tetap di bawah 10 detik dan memindahkan proses lama ke Background Function."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Async Job Offloading` pada topik Scheduled & Background Workflows di Netlify?",
            "options": [
              "memicu Background Function dari API utama lalu langsung mengembalikan status 202 Accepted",
              "menandai halaman atau respons API dengan tag semantik agar mudah dibersihkan secara selektif",
              "mengonfigurasi parameter plugin secara deklaratif di repositori",
              "mengunci seluruh situs atau Deploy Preview menggunakan kata sandi sederhana sebelum peluncuran"
            ],
            "a": 0,
            "explain": "Async Job Offloading berperan untuk memicu Background Function dari API utama lalu langsung mengembalikan status 202 Accepted."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Cron Sync External API` pada topik Scheduled & Background Workflows di Netlify?",
            "options": [
              "menghubungkan beberapa situs Netlify berbeda ke satu repositori monorepo dengan base path berbeda",
              "menarik data harga atau stok berkala via Scheduled Function lalu menyimpannya ke Netlify Blobs",
              "mengirim status sukses atau gagal build ke Slack, email, atau webhook kustom",
              "menahan lonjakan permintaan pada endpoint API langsung di Edge Function sebelum menyentuh backend"
            ],
            "a": 1,
            "explain": "Cron Sync External API berperan untuk menarik data harga atau stok berkala via Scheduled Function lalu menyimpannya ke Netlify Blobs."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Idempotent Retry Handling` pada topik Scheduled & Background Workflows di Netlify?",
            "options": [
              "merender halaman berat pertama kali saat diminta lalu menyimpannya di CDN",
              "menganalisis durasi tiap langkah build untuk menemukan paket atau skrip yang lambat",
              "memastikan pengulangan otomatis tugas latar belakang tidak menimbulkan efek samping ganda",
              "menghasilkan HTML statis untuk landing page agar skor LCP dan SEO maksimal"
            ],
            "a": 2,
            "explain": "Idempotent Retry Handling berperan untuk memastikan pengulangan otomatis tugas latar belakang tidak menimbulkan efek samping ganda."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Status Polling via Blobs` pada topik Scheduled & Background Workflows di Netlify?",
            "options": [
              "menggunakan nama berkas ber-hash (Vite/Webpack) agar cache CDN bisa bertahan 1 tahun penuh",
              "melewati regenerasi halaman yang tidak terpengaruh perubahan konten untuk mempercepat waktu terbit",
              "menyajikan versi kanonik bersih untuk crawler mesin pencari saat menjalankan eksperimen",
              "menyimpan progres pekerjaan latar belakang di Blobs agar klien dapat memantaunya"
            ],
            "a": 3,
            "explain": "Status Polling via Blobs berperan untuk menyimpan progres pekerjaan latar belakang di Blobs agar klien dapat memantaunya."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Timeout Budgeting` pada topik Scheduled & Background Workflows di Netlify?",
            "options": [
              "menjaga fungsi sinkron tetap di bawah 10 detik dan memindahkan proses lama ke Background Function",
              "menggunakan header Vary agar tiap varian eksperimen tetap ter-cache rapi di CDN",
              "menyimpan data Blob yang terikat pada satu versi deploy dan otomatis dibersihkan saat deploy usang",
              "memastikan pengulangan otomatis tugas latar belakang tidak menimbulkan efek samping ganda"
            ],
            "a": 0,
            "explain": "Timeout Budgeting berperan untuk menjaga fungsi sinkron tetap di bawah 10 detik dan memindahkan proses lama ke Background Function."
          }
        ]
      },
      {
        "id": "netlify-26",
        "level": "Advance",
        "title": "Multi-Brand & Multi-Site Governance",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Netlify (Multi-Brand & Multi-Site Governance), perintah atau konsep yang berfungsi untuk menyeragamkan header keamanan dan kebijakan cache di puluhan situs organisasi adalah",
            "options": [
              "Atomic Deploys",
              "[context.deploy-preview]",
              "netlify dev --live",
              "Shared netlify.toml Preset"
            ],
            "a": 3,
            "explain": "Shared netlify.toml Preset digunakan untuk menyeragamkan header keamanan dan kebijakan cache di puluhan situs organisasi."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Multi-Brand & Multi-Site Governance), perintah atau konsep yang berfungsi untuk mengelola token bersama lintas situs dari satu tempat dengan kontrol akses ketat adalah",
            "options": [
              "Team-Level Env Vars",
              "netlify env:import",
              "Content-Security-Policy (CSP)",
              "config.path"
            ],
            "a": 0,
            "explain": "Team-Level Env Vars digunakan untuk mengelola token bersama lintas situs dari satu tempat dengan kontrol akses ketat."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Multi-Brand & Multi-Site Governance), perintah atau konsep yang berfungsi untuk memisahkan persetujuan rilis produksi dari penggabungan kode harian di Git adalah",
            "options": [
              "Modern Web Request/Response",
              "Locked Production Deploys",
              "context.next()",
              "Netlify Blobs"
            ],
            "a": 1,
            "explain": "Locked Production Deploys digunakan untuk memisahkan persetujuan rilis produksi dari penggabungan kode harian di Git."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Multi-Brand & Multi-Site Governance), perintah atau konsep yang berfungsi untuk mengintegrasikan akses dashboard tim dengan penyedia identitas perusahaan seperti Okta adalah",
            "options": [
              "reCAPTCHA / Akismet Filter",
              "Branch Subdomains",
              "Custom SAML SSO",
              "DEPLOY_PRIME_URL"
            ],
            "a": 2,
            "explain": "Custom SAML SSO digunakan untuk mengintegrasikan akses dashboard tim dengan penyedia identitas perusahaan seperti Okta."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Multi-Brand & Multi-Site Governance), perintah atau konsep yang berfungsi untuk melacak riwayat perubahan konfigurasi DNS, firewall, dan anggota tim adalah",
            "options": [
              "Secret Env Values",
              "Stale-While-Revalidate CDN",
              "ignore Command",
              "Audit Trail Compliance"
            ],
            "a": 3,
            "explain": "Audit Trail Compliance digunakan untuk melacak riwayat perubahan konfigurasi DNS, firewall, dan anggota tim."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Shared netlify.toml Preset` pada topik Multi-Brand & Multi-Site Governance di Netlify?",
            "options": [
              "mengalirkan log trafik CDN dan fungsi ke Datadog, New Relic, atau S3",
              "mengizinkan Netlify mengakses submodul privat Git secara aman saat build",
              "hanya memperbarui halaman yang terkait konten berubah lewat Cache-Tag alih-alih rebuild penuh",
              "menyeragamkan header keamanan dan kebijakan cache di puluhan situs organisasi"
            ],
            "a": 3,
            "explain": "Shared netlify.toml Preset berperan untuk menyeragamkan header keamanan dan kebijakan cache di puluhan situs organisasi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Team-Level Env Vars` pada topik Multi-Brand & Multi-Site Governance di Netlify?",
            "options": [
              "mengelola token bersama lintas situs dari satu tempat dengan kontrol akses ketat",
              "menyatukan data dari banyak CMS dan ERP ke satu lapisan API ter-cache cepat",
              "mengalihkan bahasa pengunjung berdasarkan Accept-Language dan geo langsung di edge",
              "menguji kebijakan Content-Security-Policy baru tanpa langsung memblokir skrip produksi"
            ],
            "a": 0,
            "explain": "Team-Level Env Vars berperan untuk mengelola token bersama lintas situs dari satu tempat dengan kontrol akses ketat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Locked Production Deploys` pada topik Multi-Brand & Multi-Site Governance di Netlify?",
            "options": [
              "memvalidasi header Origin di Functions agar API hanya dapat dipanggil oleh domain resmi",
              "memisahkan persetujuan rilis produksi dari penggabungan kode harian di Git",
              "memicu Background Function dari API utama lalu langsung mengembalikan status 202 Accepted",
              "memvalidasi keluaran AI di Function sebelum diteruskan ke antarmuka klien"
            ],
            "a": 1,
            "explain": "Locked Production Deploys berperan untuk memisahkan persetujuan rilis produksi dari penggabungan kode harian di Git."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Custom SAML SSO` pada topik Multi-Brand & Multi-Site Governance di Netlify?",
            "options": [
              "mengelola token bersama lintas situs dari satu tempat dengan kontrol akses ketat",
              "membatasi permintaan inferensi per IP/pengguna agar kuota API tetap aman",
              "mengintegrasikan akses dashboard tim dengan penyedia identitas perusahaan seperti Okta",
              "mengunci versi Node.js build agar tidak terjadi perbedaan perilaku antara lokal dan Netlify"
            ],
            "a": 2,
            "explain": "Custom SAML SSO berperan untuk mengintegrasikan akses dashboard tim dengan penyedia identitas perusahaan seperti Okta."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Audit Trail Compliance` pada topik Multi-Brand & Multi-Site Governance di Netlify?",
            "options": [
              "menyisipkan metadata schema.org yang valid agar rich snippet tampil di hasil pencarian",
              "memulihkan produksi dalam detik jika regresi ditemukan pasca-rilis",
              "menjaga kecepatan CDN maksimal sambil memperbarui konten dinamis secara presisi",
              "melacak riwayat perubahan konfigurasi DNS, firewall, dan anggota tim"
            ],
            "a": 3,
            "explain": "Audit Trail Compliance berperan untuk melacak riwayat perubahan konfigurasi DNS, firewall, dan anggota tim."
          }
        ]
      },
      {
        "id": "netlify-27",
        "level": "Advance",
        "title": "AI & Edge Streaming di Netlify",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Netlify (AI & Edge Streaming di Netlify), perintah atau konsep yang berfungsi untuk mengalirkan respons SSE dari model AI langsung ke browser tanpa terhambat buffering adalah",
            "options": [
              "netlify/edge-functions/",
              "AJAX Form Submission (SPA)",
              "Streaming Response Edge",
              "Netlify DNS"
            ],
            "a": 2,
            "explain": "Streaming Response Edge digunakan untuk mengalirkan respons SSE dari model AI langsung ke browser tanpa terhambat buffering."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (AI & Edge Streaming di Netlify), perintah atau konsep yang berfungsi untuk menyimpan kunci LLM di environment server Netlify agar tidak pernah terekspos ke frontend adalah",
            "options": [
              "allowed_domains Image CDN",
              "Context-Specific Values",
              "durable Directive",
              "API Key Hiding via Edge"
            ],
            "a": 3,
            "explain": "API Key Hiding via Edge digunakan untuk menyimpan kunci LLM di environment server Netlify agar tidak pernah terekspos ke frontend."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (AI & Edge Streaming di Netlify), perintah atau konsep yang berfungsi untuk menyimpan jawaban AI untuk pertanyaan berulang guna menghemat biaya token adalah",
            "options": [
              "Prompt Caching di Blobs",
              "purgeCache({ tags })",
              "utils.cache.save/restore",
              "Basic Auth Header"
            ],
            "a": 0,
            "explain": "Prompt Caching di Blobs digunakan untuk menyimpan jawaban AI untuk pertanyaan berulang guna menghemat biaya token."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (AI & Edge Streaming di Netlify), perintah atau konsep yang berfungsi untuk membatasi permintaan inferensi per IP/pengguna agar kuota API tetap aman adalah",
            "options": [
              "Password Protection",
              "Edge Rate Limiter AI",
              "GitHub Commit Checks",
              "Graceful Error Page (404.html)"
            ],
            "a": 1,
            "explain": "Edge Rate Limiter AI digunakan untuk membatasi permintaan inferensi per IP/pengguna agar kuota API tetap aman."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (AI & Edge Streaming di Netlify), perintah atau konsep yang berfungsi untuk memvalidasi keluaran AI di Function sebelum diteruskan ke antarmuka klien adalah",
            "options": [
              "Rate Limiting di Edge",
              "NETLIFY_AUTH_TOKEN & SITE_ID",
              "Structured JSON Validation",
              "Edge Geolocation Routing"
            ],
            "a": 2,
            "explain": "Structured JSON Validation digunakan untuk memvalidasi keluaran AI di Function sebelum diteruskan ke antarmuka klien."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Streaming Response Edge` pada topik AI & Edge Streaming di Netlify di Netlify?",
            "options": [
              "menelusuri ribuan objek Blob secara terstruktur memakai prefiks folder virtual",
              "menyeragamkan header keamanan dan kebijakan cache di puluhan situs organisasi",
              "mengalirkan respons SSE dari model AI langsung ke browser tanpa terhambat buffering",
              "menyimpan jawaban AI untuk pertanyaan berulang guna menghemat biaya token"
            ],
            "a": 2,
            "explain": "Streaming Response Edge berperan untuk mengalirkan respons SSE dari model AI langsung ke browser tanpa terhambat buffering."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `API Key Hiding via Edge` pada topik AI & Edge Streaming di Netlify di Netlify?",
            "options": [
              "menghasilkan sitemap.xml terbaru dari CMS dan meng-cache-nya di CDN",
              "mendistribusikan trafik ke beberapa penyedia infrastruktur demi ketahanan tinggi",
              "membangun backend serverless, personalisasi edge, dan penyimpanan data tanpa kelola server",
              "menyimpan kunci LLM di environment server Netlify agar tidak pernah terekspos ke frontend"
            ],
            "a": 3,
            "explain": "API Key Hiding via Edge berperan untuk menyimpan kunci LLM di environment server Netlify agar tidak pernah terekspos ke frontend."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Prompt Caching di Blobs` pada topik AI & Edge Streaming di Netlify di Netlify?",
            "options": [
              "menyimpan jawaban AI untuk pertanyaan berulang guna menghemat biaya token",
              "memeriksa daftar berkas aktual hasil publish untuk memastikan aset dan _redirects terunggah",
              "mengelola build, routing SPA, proxy API, dan keamanan HTTP sebagai kode di Git",
              "mendistribusikan berkas statis dan aset hasil build ke node edge di seluruh dunia"
            ],
            "a": 0,
            "explain": "Prompt Caching di Blobs berperan untuk menyimpan jawaban AI untuk pertanyaan berulang guna menghemat biaya token."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Edge Rate Limiter AI` pada topik AI & Edge Streaming di Netlify di Netlify?",
            "options": [
              "membuat tautan pratinjau terisolasi untuk setiap pull request agar mudah ditinjau tim",
              "membatasi permintaan inferensi per IP/pengguna agar kuota API tetap aman",
              "menambahkan header keamanan HTTP atau Cache-Control untuk pola jalur tertentu",
              "mengalihkan URL lama ke URL baru secara permanen sembari memindahkan nilai SEO"
            ],
            "a": 1,
            "explain": "Edge Rate Limiter AI berperan untuk membatasi permintaan inferensi per IP/pengguna agar kuota API tetap aman."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Structured JSON Validation` pada topik AI & Edge Streaming di Netlify di Netlify?",
            "options": [
              "melayani konten tujuan (seperti /index.html atau API proxy) tanpa mengubah URL di browser",
              "mencegah halaman situs disematkan di dalam iframe pihak lain (anti clickjacking)",
              "memvalidasi keluaran AI di Function sebelum diteruskan ke antarmuka klien",
              "fungsi serverless yang dijalankan otomatis secara berkala berdasarkan ekspresi cron"
            ],
            "a": 2,
            "explain": "Structured JSON Validation berperan untuk memvalidasi keluaran AI di Function sebelum diteruskan ke antarmuka klien."
          }
        ]
      },
      {
        "id": "netlify-28",
        "level": "Advance",
        "title": "SEO Teknis & Migrasi Domain Besar",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Netlify (SEO Teknis & Migrasi Domain Besar), perintah atau konsep yang berfungsi untuk memetakan ratusan URL lama ke struktur baru di _redirects agar peringkat Google terjaga adalah",
            "options": [
              "Build Cache Persistence",
              "Bulk 301 Redirect Map",
              "Multi-Site Same Repo",
              "Deploy Notifications"
            ],
            "a": 1,
            "explain": "Bulk 301 Redirect Map digunakan untuk memetakan ratusan URL lama ke struktur baru di _redirects agar peringkat Google terjaga."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (SEO Teknis & Migrasi Domain Besar), perintah atau konsep yang berfungsi untuk mencegah URL *.netlify.app dan Deploy Preview terindeks sebagai konten duplikat adalah",
            "options": [
              "Build Hooks",
              "On-Demand Builders / SWR",
              "X-Robots-Tag noindex Preview",
              "Build Log Diagnostics"
            ],
            "a": 2,
            "explain": "X-Robots-Tag noindex Preview digunakan untuk mencegah URL *.netlify.app dan Deploy Preview terindeks sebagai konten duplikat."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (SEO Teknis & Migrasi Domain Besar), perintah atau konsep yang berfungsi untuk mengalihkan semua domain alias dengan 301 ke satu domain utama HTTPS adalah",
            "options": [
              "Netlify Analytics (Server-Side)",
              "Asset Fingerprinting",
              "Incremental Builds",
              "Canonical Domain Redirect"
            ],
            "a": 3,
            "explain": "Canonical Domain Redirect digunakan untuk mengalihkan semua domain alias dengan 301 ke satu domain utama HTTPS."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (SEO Teknis & Migrasi Domain Besar), perintah atau konsep yang berfungsi untuk menghasilkan sitemap.xml terbaru dari CMS dan meng-cache-nya di CDN adalah",
            "options": [
              "Dynamic Sitemap Function",
              "Webhook-Driven Cache Invalidation",
              "Feature Flag Caching Key",
              "Deploy-Scoped Blobs"
            ],
            "a": 0,
            "explain": "Dynamic Sitemap Function digunakan untuk menghasilkan sitemap.xml terbaru dari CMS dan meng-cache-nya di CDN."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (SEO Teknis & Migrasi Domain Besar), perintah atau konsep yang berfungsi untuk menyisipkan metadata schema.org yang valid agar rich snippet tampil di hasil pencarian adalah",
            "options": [
              "CSP Report-Only Rollout",
              "Structured Data JSON-LD",
              "Cron Sync External API",
              "Custom SAML SSO"
            ],
            "a": 1,
            "explain": "Structured Data JSON-LD digunakan untuk menyisipkan metadata schema.org yang valid agar rich snippet tampil di hasil pencarian."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Bulk 301 Redirect Map` pada topik SEO Teknis & Migrasi Domain Besar di Netlify?",
            "options": [
              "menurunkan TTL DNS sebelum migrasi domain agar perpindahan ke Netlify berlangsung mulus",
              "memetakan ratusan URL lama ke struktur baru di _redirects agar peringkat Google terjaga",
              "otomatis membangun dan merilis situs setiap kali terjadi push ke cabang Git terhubung",
              "mendeklarasikan aturan pengalihan URL atau rewrite proxy terstruktur di netlify.toml"
            ],
            "a": 1,
            "explain": "Bulk 301 Redirect Map berperan untuk memetakan ratusan URL lama ke struktur baru di _redirects agar peringkat Google terjaga."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `X-Robots-Tag noindex Preview` pada topik SEO Teknis & Migrasi Domain Besar di Netlify?",
            "options": [
              "menimpa perintah build atau variabel lingkungan khusus untuk Deploy Preview PR",
              "membuka terowongan HTTPS publik sementara untuk membagikan server lokal ke klien",
              "mencegah URL *.netlify.app dan Deploy Preview terindeks sebagai konten duplikat",
              "memastikan browser selalu memakai HTTPS saat mengunjungi domain situs"
            ],
            "a": 2,
            "explain": "X-Robots-Tag noindex Preview berperan untuk mencegah URL *.netlify.app dan Deploy Preview terindeks sebagai konten duplikat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Canonical Domain Redirect` pada topik SEO Teknis & Migrasi Domain Besar di Netlify?",
            "options": [
              "membatasi sumber skrip, gambar, dan gaya yang boleh dimuat browser untuk mencegah XSS",
              "menetapkan rute URL kustom (seperti /api/users/:id) langsung di dalam berkas fungsi",
              "API bawaan untuk membaca, menetapkan, dan menghapus cookie HTTP di edge",
              "mengalihkan semua domain alias dengan 301 ke satu domain utama HTTPS"
            ],
            "a": 3,
            "explain": "Canonical Domain Redirect berperan untuk mengalihkan semua domain alias dengan 301 ke satu domain utama HTTPS."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Dynamic Sitemap Function` pada topik SEO Teknis & Migrasi Domain Besar di Netlify?",
            "options": [
              "menghasilkan sitemap.xml terbaru dari CMS dan meng-cache-nya di CDN",
              "meneruskan permintaan ke rute atau aset berikutnya lalu memodifikasi respons HTML yang kembali",
              "penyimpanan data biner dan JSON terkelola yang mudah diakses langsung dari Functions dan Edge",
              "sertifikat HTTPS gratis yang diterbitkan dan diperpanjang otomatis untuk domain kustom"
            ],
            "a": 0,
            "explain": "Dynamic Sitemap Function berperan untuk menghasilkan sitemap.xml terbaru dari CMS dan meng-cache-nya di CDN."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Structured Data JSON-LD` pada topik SEO Teknis & Migrasi Domain Besar di Netlify?",
            "options": [
              "memetakan branch seperti staging otomatis menjadi staging.domainmu.com",
              "menyisipkan metadata schema.org yang valid agar rich snippet tampil di hasil pencarian",
              "variabel otomatis berisi URL utama yang mewakili deploy produksi atau preview saat ini",
              "ekstensi modular yang berjalan pada fase build seperti onPreBuild, onBuild, dan onPostBuild"
            ],
            "a": 1,
            "explain": "Structured Data JSON-LD berperan untuk menyisipkan metadata schema.org yang valid agar rich snippet tampil di hasil pencarian."
          }
        ]
      },
      {
        "id": "netlify-29",
        "level": "Advance",
        "title": "Troubleshooting Build & Runtime Netlify",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Netlify (Troubleshooting Build & Runtime Netlify), perintah atau konsep yang berfungsi untuk mengunci versi Node.js build agar tidak terjadi perbedaan perilaku antara lokal dan Netlify adalah",
            "options": [
              "NODE_VERSION Pinning (.nvmrc)",
              "Netlify OpenAPI",
              "Data Unification Layer",
              "Zero-JS Redirect Localization"
            ],
            "a": 0,
            "explain": "NODE_VERSION Pinning (.nvmrc) digunakan untuk mengunci versi Node.js build agar tidak terjadi perbedaan perilaku antara lokal dan Netlify."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Troubleshooting Build & Runtime Netlify), perintah atau konsep yang berfungsi untuk membersihkan cache dependensi yang korup saat build gagal karena paket usang adalah",
            "options": [
              "HTML Stream Transformation",
              "Clear Cache and Retry Deploy",
              "CORS Strict Origin Check",
              "Async Job Offloading"
            ],
            "a": 1,
            "explain": "Clear Cache and Retry Deploy digunakan untuk membersihkan cache dependensi yang korup saat build gagal karena paket usang."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Troubleshooting Build & Runtime Netlify), perintah atau konsep yang berfungsi untuk mengonfigurasi included_files di netlify.toml agar berkas non-JS ikut terbawa ke fungsi adalah",
            "options": [
              "Streaming Large Uploads",
              "Team-Level Env Vars",
              "Function Bundler (esbuild)",
              "Edge Rate Limiter AI"
            ],
            "a": 2,
            "explain": "Function Bundler (esbuild) digunakan untuk mengonfigurasi included_files di netlify.toml agar berkas non-JS ikut terbawa ke fungsi."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Troubleshooting Build & Runtime Netlify), perintah atau konsep yang berfungsi untuk meletakkan aturan spesifik di atas wildcard /* agar tidak tertelan aturan SPA fallback adalah",
            "options": [
              "Prompt Caching di Blobs",
              "Structured Data JSON-LD",
              "Instant Rollback Safety Net",
              "Redirect Rule Ordering"
            ],
            "a": 3,
            "explain": "Redirect Rule Ordering digunakan untuk meletakkan aturan spesifik di atas wildcard /* agar tidak tertelan aturan SPA fallback."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Troubleshooting Build & Runtime Netlify), perintah atau konsep yang berfungsi untuk memeriksa daftar berkas aktual hasil publish untuk memastikan aset dan _redirects terunggah adalah",
            "options": [
              "Inspecting Deploy File Browser",
              "Multi-Cloud Edge Network",
              "Functions + Edge Functions + Blobs",
              "Instant Rollbacks"
            ],
            "a": 0,
            "explain": "Inspecting Deploy File Browser digunakan untuk memeriksa daftar berkas aktual hasil publish untuk memastikan aset dan _redirects terunggah."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `NODE_VERSION Pinning (.nvmrc)` pada topik Troubleshooting Build & Runtime Netlify di Netlify?",
            "options": [
              "mengunci versi Node.js build agar tidak terjadi perbedaan perilaku antara lokal dan Netlify",
              "direktori default tempat berkas fungsi backend serverless otomatis ditemukan dan di-deploy",
              "menyediakan informasi negara, wilayah, dan zona waktu pengunjung langsung di Edge Function",
              "lapisan proteksi tambahan bawaan Netlify Forms untuk memblokir spam"
            ],
            "a": 0,
            "explain": "NODE_VERSION Pinning (.nvmrc) berperan untuk mengunci versi Node.js build agar tidak terjadi perbedaan perilaku antara lokal dan Netlify."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Clear Cache and Retry Deploy` pada topik Troubleshooting Build & Runtime Netlify di Netlify?",
            "options": [
              "mengirim data formulir via fetch POST berformat application/x-www-form-urlencoded di React/Vue",
              "membersihkan cache dependensi yang korup saat build gagal karena paket usang",
              "layanan DNS terkelola yang memudahkan penerbitan SSL wildcard dan branch subdomain otomatis",
              "mengunci nilai variabel rahasia agar tidak terlihat di UI maupun log build"
            ],
            "a": 1,
            "explain": "Clear Cache and Retry Deploy berperan untuk membersihkan cache dependensi yang korup saat build gagal karena paket usang."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Function Bundler (esbuild)` pada topik Troubleshooting Build & Runtime Netlify di Netlify?",
            "options": [
              "memberikan kunci API berbeda untuk Production, Deploy Preview, dan Branch Deploys",
              "menyimpan respons cache di lapisan Durable Cache global agar tetap bertahan lintas node edge",
              "mengonfigurasi included_files di netlify.toml agar berkas non-JS ikut terbawa ke fungsi",
              "menentukan subfolder paket utama tempat Netlify menjalankan instalasi dan build di monorepo"
            ],
            "a": 2,
            "explain": "Function Bundler (esbuild) berperan untuk mengonfigurasi included_files di netlify.toml agar berkas non-JS ikut terbawa ke fungsi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Redirect Rule Ordering` pada topik Troubleshooting Build & Runtime Netlify di Netlify?",
            "options": [
              "API plugin untuk menyimpan direktori khusus ke cache build Netlify",
              "memasang autentikasi HTTP dasar pada rute tertentu melalui konfigurasi header",
              "bilah kolaborasi di Deploy Preview untuk memberi komentar visual yang tersinkron ke GitHub/Linear",
              "meletakkan aturan spesifik di atas wildcard /* agar tidak tertelan aturan SPA fallback"
            ],
            "a": 3,
            "explain": "Redirect Rule Ordering berperan untuk meletakkan aturan spesifik di atas wildcard /* agar tidak tertelan aturan SPA fallback."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Inspecting Deploy File Browser` pada topik Troubleshooting Build & Runtime Netlify di Netlify?",
            "options": [
              "memeriksa daftar berkas aktual hasil publish untuk memastikan aset dan _redirects terunggah",
              "menampilkan status build dan tautan Deploy Preview langsung di halaman pull request",
              "menyediakan halaman 404 kustom ramah pengguna saat rute statis tidak ditemukan",
              "menerbitkan pratinjau ber-URL tetap dari CI tanpa mengganti situs produksi"
            ],
            "a": 0,
            "explain": "Inspecting Deploy File Browser berperan untuk memeriksa daftar berkas aktual hasil publish untuk memastikan aset dan _redirects terunggah."
          }
        ]
      },
      {
        "id": "netlify-30",
        "level": "Advance",
        "title": "High-Scale CDN & Reliability",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Netlify (High-Scale CDN & Reliability), perintah atau konsep yang berfungsi untuk mendistribusikan trafik ke beberapa penyedia infrastruktur demi ketahanan tinggi adalah",
            "options": [
              "Timeout Budgeting",
              "API Key Hiding via Edge",
              "Dynamic Sitemap Function",
              "Multi-Cloud Edge Network"
            ],
            "a": 3,
            "explain": "Multi-Cloud Edge Network digunakan untuk mendistribusikan trafik ke beberapa penyedia infrastruktur demi ketahanan tinggi."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (High-Scale CDN & Reliability), perintah atau konsep yang berfungsi untuk memulihkan produksi dalam detik jika regresi ditemukan pasca-rilis adalah",
            "options": [
              "Instant Rollback Safety Net",
              "Canonical Domain Redirect",
              "Inspecting Deploy File Browser",
              "netlify.toml + Redirects + Headers"
            ],
            "a": 0,
            "explain": "Instant Rollback Safety Net digunakan untuk memulihkan produksi dalam detik jika regresi ditemukan pasca-rilis."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (High-Scale CDN & Reliability), perintah atau konsep yang berfungsi untuk menggabungkan permintaan serentak pada cache miss agar hanya satu request menuju origin adalah",
            "options": [
              "Atomic Deploys + Instant Rollback",
              "Cache Stampede Protection",
              "Deploy Previews",
              "[[headers]]"
            ],
            "a": 1,
            "explain": "Cache Stampede Protection digunakan untuk menggabungkan permintaan serentak pada cache miss agar hanya satu request menuju origin."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (High-Scale CDN & Reliability), perintah atau konsep yang berfungsi untuk menguji ketersediaan halaman utama dan API dari berbagai wilayah global secara berkala adalah",
            "options": [
              "[[redirects]]",
              "Status 200 Rewrite",
              "Health Monitoring Synthetics",
              "X-Frame-Options: DENY"
            ],
            "a": 2,
            "explain": "Health Monitoring Synthetics digunakan untuk menguji ketersediaan halaman utama dan API dari berbagai wilayah global secara berkala."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (High-Scale CDN & Reliability), perintah atau konsep yang berfungsi untuk menurunkan TTL DNS sebelum migrasi domain agar perpindahan ke Netlify berlangsung mulus adalah",
            "options": [
              "Strict-Transport-Security",
              "Background Functions (-background)",
              "data-netlify=\"true\"",
              "Zero-Downtime DNS Cutover"
            ],
            "a": 3,
            "explain": "Zero-Downtime DNS Cutover digunakan untuk menurunkan TTL DNS sebelum migrasi domain agar perpindahan ke Netlify berlangsung mulus."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Multi-Cloud Edge Network` pada topik High-Scale CDN & Reliability di Netlify?",
            "options": [
              "menandai halaman atau respons API dengan tag semantik agar mudah dibersihkan secara selektif",
              "mengonfigurasi parameter plugin secara deklaratif di repositori",
              "mengunci seluruh situs atau Deploy Preview menggunakan kata sandi sederhana sebelum peluncuran",
              "mendistribusikan trafik ke beberapa penyedia infrastruktur demi ketahanan tinggi"
            ],
            "a": 3,
            "explain": "Multi-Cloud Edge Network berperan untuk mendistribusikan trafik ke beberapa penyedia infrastruktur demi ketahanan tinggi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Instant Rollback Safety Net` pada topik High-Scale CDN & Reliability di Netlify?",
            "options": [
              "memulihkan produksi dalam detik jika regresi ditemukan pasca-rilis",
              "menghubungkan beberapa situs Netlify berbeda ke satu repositori monorepo dengan base path berbeda",
              "mengirim status sukses atau gagal build ke Slack, email, atau webhook kustom",
              "menahan lonjakan permintaan pada endpoint API langsung di Edge Function sebelum menyentuh backend"
            ],
            "a": 0,
            "explain": "Instant Rollback Safety Net berperan untuk memulihkan produksi dalam detik jika regresi ditemukan pasca-rilis."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Cache Stampede Protection` pada topik High-Scale CDN & Reliability di Netlify?",
            "options": [
              "merender halaman berat pertama kali saat diminta lalu menyimpannya di CDN",
              "menggabungkan permintaan serentak pada cache miss agar hanya satu request menuju origin",
              "menganalisis durasi tiap langkah build untuk menemukan paket atau skrip yang lambat",
              "menghasilkan HTML statis untuk landing page agar skor LCP dan SEO maksimal"
            ],
            "a": 1,
            "explain": "Cache Stampede Protection berperan untuk menggabungkan permintaan serentak pada cache miss agar hanya satu request menuju origin."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Health Monitoring Synthetics` pada topik High-Scale CDN & Reliability di Netlify?",
            "options": [
              "menggunakan nama berkas ber-hash (Vite/Webpack) agar cache CDN bisa bertahan 1 tahun penuh",
              "melewati regenerasi halaman yang tidak terpengaruh perubahan konten untuk mempercepat waktu terbit",
              "menguji ketersediaan halaman utama dan API dari berbagai wilayah global secara berkala",
              "menyajikan versi kanonik bersih untuk crawler mesin pencari saat menjalankan eksperimen"
            ],
            "a": 2,
            "explain": "Health Monitoring Synthetics berperan untuk menguji ketersediaan halaman utama dan API dari berbagai wilayah global secara berkala."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Zero-Downtime DNS Cutover` pada topik High-Scale CDN & Reliability di Netlify?",
            "options": [
              "menggunakan header Vary agar tiap varian eksperimen tetap ter-cache rapi di CDN",
              "menyimpan data Blob yang terikat pada satu versi deploy dan otomatis dibersihkan saat deploy usang",
              "memastikan pengulangan otomatis tugas latar belakang tidak menimbulkan efek samping ganda",
              "menurunkan TTL DNS sebelum migrasi domain agar perpindahan ke Netlify berlangsung mulus"
            ],
            "a": 3,
            "explain": "Zero-Downtime DNS Cutover berperan untuk menurunkan TTL DNS sebelum migrasi domain agar perpindahan ke Netlify berlangsung mulus."
          }
        ]
      },
      {
        "id": "netlify-31",
        "level": "Advance",
        "title": "Master Review Netlify",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Netlify (Master Review Netlify), perintah atau konsep yang berfungsi untuk menjamin setiap rilis konsisten utuh dan dapat dibatalkan seketika bila ada kendala adalah",
            "options": [
              "Atomic Deploys",
              "[context.deploy-preview]",
              "Atomic Deploys + Instant Rollback",
              "netlify dev --live"
            ],
            "a": 2,
            "explain": "Atomic Deploys + Instant Rollback digunakan untuk menjamin setiap rilis konsisten utuh dan dapat dibatalkan seketika bila ada kendala."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Master Review Netlify), perintah atau konsep yang berfungsi untuk mengelola build, routing SPA, proxy API, dan keamanan HTTP sebagai kode di Git adalah",
            "options": [
              "netlify env:import",
              "Content-Security-Policy (CSP)",
              "config.path",
              "netlify.toml + Redirects + Headers"
            ],
            "a": 3,
            "explain": "netlify.toml + Redirects + Headers digunakan untuk mengelola build, routing SPA, proxy API, dan keamanan HTTP sebagai kode di Git."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Master Review Netlify), perintah atau konsep yang berfungsi untuk membangun backend serverless, personalisasi edge, dan penyimpanan data tanpa kelola server adalah",
            "options": [
              "Functions + Edge Functions + Blobs",
              "Modern Web Request/Response",
              "context.next()",
              "Netlify Blobs"
            ],
            "a": 0,
            "explain": "Functions + Edge Functions + Blobs digunakan untuk membangun backend serverless, personalisasi edge, dan penyimpanan data tanpa kelola server."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Master Review Netlify), perintah atau konsep yang berfungsi untuk menjaga kecepatan CDN maksimal sambil memperbarui konten dinamis secara presisi adalah",
            "options": [
              "reCAPTCHA / Akismet Filter",
              "Cache-Tag + On-Demand Purge",
              "Branch Subdomains",
              "DEPLOY_PRIME_URL"
            ],
            "a": 1,
            "explain": "Cache-Tag + On-Demand Purge digunakan untuk menjaga kecepatan CDN maksimal sambil memperbarui konten dinamis secara presisi."
          },
          {
            "type": "mc",
            "q": "Pada Netlify (Master Review Netlify), perintah atau konsep yang berfungsi untuk mencegah kebocoran kredensial ke bundle klien dan memisahkan konfigurasi antar lingkungan adalah",
            "options": [
              "Secret Env Values",
              "Stale-While-Revalidate CDN",
              "Secrets Scanner + Scoped Env",
              "ignore Command"
            ],
            "a": 2,
            "explain": "Secrets Scanner + Scoped Env digunakan untuk mencegah kebocoran kredensial ke bundle klien dan memisahkan konfigurasi antar lingkungan."
          }
        ]
      }
    ]
  }
];

export { CONTENT_NETLIFY };
