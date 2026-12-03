/* CodeDuo — blok konten: Blok Web (peta fungsi & arsitektur web).
 * 1 topik (web) × 31 pelajaran (10 Dasar, 10 Menengah, 11 Advance). Total 305 soal.
 * Materi per bahasa (React, Laravel, Go, dst.) kini punya topik sendiri di content/lang-*.js.
 * Engine di content.js (barrel) & app.js. Format tipe soal: mc | fill | code | preview | arrange.
 * ESM murni: dipakai Vite (browser) & Node (test).
 */
'use strict';

const CONTENT_WEB = [
  {
    "id": "web",
    "name": "Blok Web",
    "icon": "🧩",
    "color": "#0ea5e9",
    "desc": "Apa fungsi tiap blok pembangun website",
    "lessons": [
      {
        "id": "web-1",
        "level": "Dasar",
        "title": "Blok & Perannya",
        "exercises": [
          {
            "type": "mc",
            "q": "Yang bertugas MEMBANGUN STRUKTUR & isi halaman (teks, gambar, tombol):",
            "options": [
              "CSS",
              "HTML",
              "SQL",
              "JavaScript"
            ],
            "a": 1,
            "explain": "HTML = kerangka dan isi konten halaman."
          },
          {
            "type": "mc",
            "q": "Yang bertugas MENGATUR TAMPILAN — warna, ukuran, jarak, tata letak:",
            "options": [
              "HTML",
              "CSS",
              "JavaScript",
              "JSON"
            ],
            "a": 1,
            "explain": "CSS = lapisan gaya: warna, ukuran, jarak, posisi."
          },
          {
            "type": "mc",
            "q": "Yang membuat halaman BEREAKSI — klik, hitung, ambil data:",
            "options": [
              "CSS",
              "HTML",
              "JavaScript",
              "SQL"
            ],
            "a": 2,
            "explain": "JavaScript = logika dan interaktivitas."
          },
          {
            "type": "arrange",
            "q": "Urutkan perjalanan satu request dari klik sampai terlihat:",
            "blocks": [
              "Browser minta halaman (request)",
              "Server balas berkas (response)",
              "Browser susun HTML jadi DOM",
              "CSS & JS memoles dan menghidupkan"
            ],
            "explain": "Request → response → render → interaksi."
          },
          {
            "type": "fill",
            "q": "Lengkapi analogi blok: HTML = tulang, CSS = ___, JavaScript = otot:",
            "code": "HTML = tulang, CSS = ___, JavaScript = otot",
            "accept": [
              "kulit",
              "pakaian",
              "baju"
            ],
            "explain": "CSS = kulit/penampilan, JS = otot yang menggerakkan."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Blok & Perannya), konsep atau sintaks yang berfungsi untuk membangun kerangka semantik dokumen seperti judul, paragraf, formulir, dan navigasi adalah",
            "options": [
              "SPA (Single-Page Application)",
              "Server State vs UI State",
              "Design Tokens (CSS Variables)",
              "HTML (Struktur)"
            ],
            "a": 3,
            "explain": "HTML (Struktur) digunakan untuk membangun kerangka semantik dokumen seperti judul, paragraf, formulir, dan navigasi."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Blok & Perannya), konsep atau sintaks yang berfungsi untuk mengatur tata letak, warna, tipografi, tema terang/malam, dan responsivitas layar adalah",
            "options": [
              "CSS (Presentasi)",
              "Composition over Inheritance",
              "INP (Interaction to Next Paint)",
              "Lie-Fi Resilience"
            ],
            "a": 0,
            "explain": "CSS (Presentasi) digunakan untuk mengatur tata letak, warna, tipografi, tema terang/malam, dan responsivitas layar."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Blok & Perannya), konsep atau sintaks yang berfungsi untuk menghidupkan logika klien, validasi input, manipulasi DOM, dan komunikasi API adalah",
            "options": [
              "Cache-First vs Network-First",
              "JavaScript (Interaktivitas)",
              "Jangan Simpan Rahasia di Frontend",
              "Content Hashing (index-Ab12Cd.js)"
            ],
            "a": 1,
            "explain": "JavaScript (Interaktivitas) digunakan untuk menghidupkan logika klien, validasi input, manipulasi DOM, dan komunikasi API."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Blok & Perannya), konsep atau sintaks yang berfungsi untuk media pendukung visual yang dioptimalkan format dan ukurannya agar halaman cepat adalah",
            "options": [
              "Vite (Native ESM Dev + Rollup)",
              "SSG (Static Site Generation)",
              "Asset Statis (Gambar/Font/Icon)",
              "Testing Pyramid"
            ],
            "a": 2,
            "explain": "Asset Statis (Gambar/Font/Icon) digunakan untuk media pendukung visual yang dioptimalkan format dan ukurannya agar halaman cepat."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Blok & Perannya), konsep atau sintaks yang berfungsi untuk mesin browser yang mengurai HTML/CSS menjadi DOM + CSSOM lalu melukis piksel ke layar adalah",
            "options": [
              "Visual & Accessibility Audit",
              "API Layer Abstraction",
              "Graceful Degradation",
              "Browser Rendering Engine"
            ],
            "a": 3,
            "explain": "Browser Rendering Engine digunakan untuk mesin browser yang mengurai HTML/CSS menjadi DOM + CSSOM lalu melukis piksel ke layar."
          }
        ]
      },
      {
        "id": "web-2",
        "level": "Dasar",
        "title": "Divisi Tugas Tiga Bahasa",
        "exercises": [
          {
            "type": "mc",
            "q": "Menambahkan tombol baru ke halaman — bagian mana yang MENANDAI bahwa itu tombol?",
            "options": [
              "HTML (<button>)",
              "CSS",
              "server",
              "database"
            ],
            "a": 0,
            "explain": "HTML menandai elemen; CSS baru mempercantiknya."
          },
          {
            "type": "mc",
            "q": "Kamu ingin tombol itu jadi hijau dan membulat. Kamu ubah:",
            "options": [
              "HTML",
              "CSS",
              "JavaScript",
              "SQL"
            ],
            "a": 1,
            "explain": "Warna dan bentuk = tugas CSS."
          },
          {
            "type": "mc",
            "q": "Kamu ingin tombol itu menampilkan \"Halo!\" saat diklik. Kamu tambah:",
            "options": [
              "JavaScript",
              "CSS",
              "HTML",
              "JSON"
            ],
            "a": 0,
            "explain": "Perilaku saat diklik = logika JavaScript."
          },
          {
            "type": "fill",
            "q": "Baris HTML ini memanggil blok gaya dari luar — lengkapi ekstensinya:",
            "code": "<link rel=\"stylesheet\" href=\"styles.___\">",
            "accept": [
              "css"
            ],
            "explain": "Berkas .css memuat aturan tampilan."
          },
          {
            "type": "mc",
            "q": "Berkas .js biasanya dipasang di HTML lewat:",
            "options": [
              "<script src=\"app.js\"></script>",
              "<style src=\"app.js\">",
              "<link href=\"app.js\">",
              "<js src=\"app.js\">"
            ],
            "a": 0,
            "explain": "<script src=...> memuat JavaScript ke halaman."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Divisi Tugas Tiga Bahasa), konsep atau sintaks yang berfungsi untuk memisahkan struktur HTML, gaya CSS, dan logika JS agar kode mudah dirawat dan diuji adalah",
            "options": [
              "Content Security Policy (CSP)",
              "Structured Data (JSON-LD)",
              "Separation of Concerns",
              "SSR (Server-Side Rendering)"
            ],
            "a": 2,
            "explain": "Separation of Concerns digunakan untuk memisahkan struktur HTML, gaya CSS, dan logika JS agar kode mudah dirawat dan diuji."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Divisi Tugas Tiga Bahasa), konsep atau sintaks yang berfungsi untuk membangun fondasi HTML yang sudah berfungsi lalu memperkayanya dengan CSS dan JS adalah",
            "options": [
              "CSR (Client-Side Rendering)",
              "E2E Testing (Playwright)",
              "Hormat Reduced Motion",
              "Progressive Enhancement"
            ],
            "a": 3,
            "explain": "Progressive Enhancement digunakan untuk membangun fondasi HTML yang sudah berfungsi lalu memperkayanya dengan CSS dan JS."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Divisi Tugas Tiga Bahasa), konsep atau sintaks yang berfungsi untuk memakai <button> dan <nav> asli alih-alih <div> agar keyboard dan screen reader bekerja alami adalah",
            "options": [
              "Semantic HTML untuk A11y",
              "Spring Physics Motion",
              "Click → Action → Store → Render",
              "A11y Built-In"
            ],
            "a": 0,
            "explain": "Semantic HTML untuk A11y digunakan untuk memakai <button> dan <nav> asli alih-alih <div> agar keyboard dan screen reader bekerja alami."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Divisi Tugas Tiga Bahasa), konsep atau sintaks yang berfungsi untuk memakai transisi transform/opacity CSS untuk animasi halus 60fps tanpa membebani JS adalah",
            "options": [
              "Primitive Components",
              "CSS-First Animation",
              "On-Device Machine Learning",
              "Lockfile Integrity"
            ],
            "a": 1,
            "explain": "CSS-First Animation digunakan untuk memakai transisi transform/opacity CSS untuk animasi halus 60fps tanpa membebani JS."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Divisi Tugas Tiga Bahasa), konsep atau sintaks yang berfungsi untuk menjaga JS fokus pada pengelolaan state, event pengguna, dan pemanggilan data server adalah",
            "options": [
              "Network Information API",
              "Message Catalog & Pluralization",
              "JS untuk State & Data",
              "Contract Boundaries"
            ],
            "a": 2,
            "explain": "JS untuk State & Data digunakan untuk menjaga JS fokus pada pengelolaan state, event pengguna, dan pemanggilan data server."
          }
        ]
      },
      {
        "id": "web-3",
        "level": "Dasar",
        "title": "Peta Framework & Toolkit",
        "exercises": [
          {
            "type": "mc",
            "q": "Framework berbasis React untuk membangun aplikasi web dengan routing dan rendering server:",
            "options": [
              "Next.js",
              "Laravel",
              "Flutter",
              "MATLAB"
            ],
            "a": 0,
            "explain": "Next.js adalah framework React yang menyediakan routing dan pilihan rendering di server maupun client."
          },
          {
            "type": "mc",
            "q": "Library JavaScript untuk membangun antarmuka dari komponen yang dapat digunakan ulang:",
            "options": [
              "React",
              "Elysia",
              "Kotlin",
              "C"
            ],
            "a": 0,
            "explain": "React adalah library JavaScript untuk membangun UI berbasis komponen."
          },
          {
            "type": "mc",
            "q": "Framework PHP yang menyediakan routing, ORM, dan fitur aplikasi web:",
            "options": [
              "Laravel",
              "Next.js",
              "Ruby",
              "Java"
            ],
            "a": 0,
            "explain": "Laravel adalah framework web PHP dengan fitur seperti routing dan Eloquent ORM."
          },
          {
            "type": "mc",
            "q": "Framework TypeScript untuk membuat API web yang berjalan di runtime Bun:",
            "options": [
              "Elysia",
              "Flutter",
              "MATLAB",
              "C++"
            ],
            "a": 0,
            "explain": "Elysia adalah framework server/API TypeScript yang dirancang untuk Bun."
          },
          {
            "type": "mc",
            "q": "Toolkit UI berbasis Dart untuk membangun aplikasi dari satu codebase ke beberapa platform:",
            "options": [
              "Flutter",
              "React",
              "PHP",
              "Go"
            ],
            "a": 0,
            "explain": "Flutter adalah UI toolkit lintas platform; bahasa yang umum dipakai bersamanya adalah Dart."
          },
          {
            "type": "mc",
            "q": "Bahasa yang banyak digunakan untuk aplikasi Android dan berjalan di ekosistem JVM:",
            "options": [
              "Kotlin",
              "Ruby",
              "CSS",
              "Laravel"
            ],
            "a": 0,
            "explain": "Kotlin adalah bahasa modern yang didukung untuk pengembangan Android dan kompatibel dengan JVM."
          },
          {
            "type": "mc",
            "q": "Bahasa pemrograman berorientasi objek yang berjalan di JVM dan banyak dipakai pada sistem enterprise:",
            "options": [
              "Java",
              "Elysia",
              "Flutter",
              "PHP"
            ],
            "a": 0,
            "explain": "Java adalah bahasa general-purpose yang berjalan di Java Virtual Machine (JVM)."
          },
          {
            "type": "mc",
            "q": "Hubungan yang tepat antara Next.js dan React adalah:",
            "options": [
              "Next.js dibangun di atas React",
              "React adalah runtime wajib Next.js",
              "Keduanya bahasa pemrograman",
              "Next.js adalah database untuk React"
            ],
            "a": 0,
            "explain": "React menyediakan UI berbasis komponen; Next.js menambahkan kerangka aplikasi dan fitur rendering."
          },
          {
            "type": "mc",
            "q": "Manakah yang merupakan bahasa, bukan framework atau UI toolkit?",
            "options": [
              "Kotlin",
              "Next.js",
              "Laravel",
              "Flutter"
            ],
            "a": 0,
            "explain": "Kotlin adalah bahasa pemrograman; Next.js, Laravel, dan Flutter adalah framework/toolkit."
          },
          {
            "type": "mc",
            "q": "Pasangan teknologi dan perannya yang benar:",
            "options": [
              "Laravel — framework web PHP",
              "React — bahasa pemrograman baru",
              "Flutter — database relasional",
              "Elysia — framework CSS"
            ],
            "a": 0,
            "explain": "Laravel adalah framework aplikasi web yang ditulis untuk ekosistem PHP."
          }
        ]
      },
      {
        "id": "web-4",
        "level": "Dasar",
        "title": "Blok Bahasa Pemrograman",
        "exercises": [
          {
            "type": "mc",
            "q": "Bahasa pemrograman Google yang dikenal dengan goroutine untuk concurrency:",
            "options": [
              "Go (Golang)",
              "Ruby",
              "Java",
              "MATLAB"
            ],
            "a": 0,
            "explain": "Go, yang juga disebut Golang, memiliki goroutine dan channel untuk membangun program concurrent."
          },
          {
            "type": "mc",
            "q": "Bahasa dinamis yang terkenal dengan sintaks ekspresif dan menjadi dasar framework Rails:",
            "options": [
              "Ruby",
              "Kotlin",
              "C",
              "PHP"
            ],
            "a": 0,
            "explain": "Ruby adalah bahasa pemrograman dinamis; Ruby on Rails adalah framework web yang dibangun dengannya."
          },
          {
            "type": "mc",
            "q": "Bahasa serbaguna dengan sintaks yang mudah dibaca dan banyak dipakai untuk otomasi serta data science:",
            "options": [
              "Python",
              "Java",
              "Elysia",
              "C++"
            ],
            "a": 0,
            "explain": "Python digunakan untuk berbagai keperluan, termasuk scripting, otomasi, dan data science."
          },
          {
            "type": "mc",
            "q": "Lingkungan komputasi yang berfokus pada komputasi numerik, matriks, dan analisis teknik:",
            "options": [
              "MATLAB",
              "Next.js",
              "Flutter",
              "Laravel"
            ],
            "a": 0,
            "explain": "MATLAB dirancang untuk komputasi numerik, analisis matriks, dan pemodelan teknik."
          },
          {
            "type": "mc",
            "q": "Bahasa yang umum dipakai untuk membuat halaman web dinamis di sisi server:",
            "options": [
              "PHP",
              "React",
              "Kotlin",
              "MATLAB"
            ],
            "a": 0,
            "explain": "PHP dapat dijalankan di server untuk menghasilkan halaman web dan menangani request."
          },
          {
            "type": "mc",
            "q": "Bahasa pemrograman sistem yang menjadi dasar banyak API dan program tingkat rendah:",
            "options": [
              "C",
              "Laravel",
              "Ruby",
              "Next.js"
            ],
            "a": 0,
            "explain": "C adalah bahasa compiled yang banyak dipakai untuk sistem operasi, embedded, dan pustaka tingkat rendah."
          },
          {
            "type": "mc",
            "q": "Bahasa compiled yang mendukung pemrograman berorientasi objek dan banyak dipakai pada game/performa tinggi:",
            "options": [
              "C++",
              "Elysia",
              "PHP",
              "Flutter"
            ],
            "a": 0,
            "explain": "C++ menggabungkan kontrol tingkat rendah dengan abstraksi dan sering dipilih untuk game serta aplikasi performa tinggi."
          },
          {
            "type": "mc",
            "q": "Pasangan framework dan bahasa utama yang benar:",
            "options": [
              "Elysia — TypeScript/JavaScript di runtime Bun",
              "Laravel — Kotlin",
              "Next.js — PHP",
              "Flutter — MATLAB"
            ],
            "a": 0,
            "explain": "Elysia dibuat untuk membangun server dan API dengan TypeScript atau JavaScript pada Bun."
          },
          {
            "type": "mc",
            "q": "Manakah pasangan bahasa dan penggunaan yang tepat?",
            "options": [
              "Python — otomasi dan data science",
              "MATLAB — styling halaman web",
              "C — framework UI lintas platform",
              "Ruby — runtime untuk Next.js"
            ],
            "a": 0,
            "explain": "Python memiliki ekosistem luas untuk otomasi, analisis data, dan machine learning."
          },
          {
            "type": "mc",
            "q": "Pilihan yang tepat untuk membuat aplikasi Android native adalah:",
            "options": [
              "Kotlin atau Java",
              "Next.js atau Laravel",
              "MATLAB atau CSS",
              "Elysia atau Flutter"
            ],
            "a": 0,
            "explain": "Kotlin dan Java sama-sama didukung untuk pengembangan Android native."
          }
        ]
      },
      {
        "id": "web-5",
        "level": "Dasar",
        "title": "DNS, HTTP & Cara Kerja Browser",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Blok Web (DNS, HTTP & Cara Kerja Browser), konsep atau sintaks yang berfungsi untuk menerjemahkan nama domain ramah manusia menjadi alamat IP server tujuan adalah",
            "options": [
              "Responsive Breakpoints (@media)",
              "Disable Submit Saat Loading",
              "SPA (Single-Page Application)",
              "DNS Resolution"
            ],
            "a": 3,
            "explain": "DNS Resolution digunakan untuk menerjemahkan nama domain ramah manusia menjadi alamat IP server tujuan."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (DNS, HTTP & Cara Kerja Browser), konsep atau sintaks yang berfungsi untuk membangun koneksi jaringan aman HTTPS sebelum data HTML mulai dikirim adalah",
            "options": [
              "TCP + TLS Handshake",
              "Inline Error Feedback",
              "MPA (Multi-Page Application)",
              "Global Store (Store/Zustand/Redux)"
            ],
            "a": 0,
            "explain": "TCP + TLS Handshake digunakan untuk membangun koneksi jaringan aman HTTPS sebelum data HTML mulai dikirim."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (DNS, HTTP & Cara Kerja Browser), konsep atau sintaks yang berfungsi untuk tahapan browser mengubah HTML & CSS menjadi DOM, CSSOM, Render Tree, Layout, dan Paint adalah",
            "options": [
              "Lifting State Up",
              "Critical Rendering Path",
              "Props Drilling vs Context",
              "LCP (Largest Contentful Paint)"
            ],
            "a": 1,
            "explain": "Critical Rendering Path digunakan untuk tahapan browser mengubah HTML & CSS menjadi DOM, CSSOM, Render Tree, Layout, dan Paint."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (DNS, HTTP & Cara Kerja Browser), konsep atau sintaks yang berfungsi untuk skrip tanpa defer/async yang menghentikan penguraian HTML sementara hingga selesai diunduh adalah",
            "options": [
              "Mobile-First Responsive",
              "Service Worker",
              "Parser-Blocking Script",
              "rel=\"noopener noreferrer\""
            ],
            "a": 2,
            "explain": "Parser-Blocking Script digunakan untuk skrip tanpa defer/async yang menghentikan penguraian HTML sementara hingga selesai diunduh."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (DNS, HTTP & Cara Kerja Browser), konsep atau sintaks yang berfungsi untuk memuat skrip ES modern secara otomatis deferred tanpa memblokir tampilan awal adalah",
            "options": [
              "Content Security Policy (CSP)",
              "Structured Data (JSON-LD)",
              "SSR (Server-Side Rendering)",
              "<script type=\"module\">"
            ],
            "a": 3,
            "explain": "<script type=\"module\"> digunakan untuk memuat skrip ES modern secara otomatis deferred tanpa memblokir tampilan awal."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `DNS Resolution` dalam topik DNS, HTTP & Cara Kerja Browser (Blok Web)?",
            "options": [
              "menyediakan fallback fungsional bila fitur browser modern (seperti Web Audio/SW) tidak tersedia",
              "mendokumentasikan aturan pakai komponen agar tampilan tetap kohesif saat tim berkembang",
              "transfer audio, video, dan data berlatensi ultra-rendah langsung antar browser",
              "menerjemahkan nama domain ramah manusia menjadi alamat IP server tujuan"
            ],
            "a": 3,
            "explain": "DNS Resolution berperan untuk menerjemahkan nama domain ramah manusia menjadi alamat IP server tujuan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `TCP + TLS Handshake` dalam topik DNS, HTTP & Cara Kerja Browser (Blok Web)?",
            "options": [
              "membangun koneksi jaringan aman HTTPS sebelum data HTML mulai dikirim",
              "komunikasi real-time dua arah untuk chat, notifikasi langsung, dan kolaborasi",
              "menghindari paket pihak ketiga tak perlu demi memperkecil bundle dan permukaan serangan",
              "memberi ruang fleksibel pada tombol dan kartu karena panjang teks berbeda tiap bahasa"
            ],
            "a": 0,
            "explain": "TCP + TLS Handshake berperan untuk membangun koneksi jaringan aman HTTPS sebelum data HTML mulai dikirim."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Critical Rendering Path` dalam topik DNS, HTTP & Cara Kerja Browser (Blok Web)?",
            "options": [
              "hanya mengunduh kamus bahasa aktif agar ukuran bundle awal tetap ramping",
              "tahapan browser mengubah HTML & CSS menjadi DOM, CSSOM, Render Tree, Layout, dan Paint",
              "mengunggah source map ke layanan error tracking tanpa mengekspos kode sumber mentah ke publik",
              "menjadikan aksesibilitas syarat rilis setara dengan fungsionalitas dan keamanan"
            ],
            "a": 1,
            "explain": "Critical Rendering Path berperan untuk tahapan browser mengubah HTML & CSS menjadi DOM, CSSOM, Render Tree, Layout, dan Paint."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Parser-Blocking Script` dalam topik DNS, HTTP & Cara Kerja Browser (Blok Web)?",
            "options": [
              "menetapkan batas ukuran bundle JS dan skor LCP yang ditegakkan otomatis di CI",
              "melindungi pengguna dan data aplikasi dari celah keamanan web paling umum",
              "skrip tanpa defer/async yang menghentikan penguraian HTML sementara hingga selesai diunduh",
              "memisahkan struktur HTML, gaya CSS, dan logika JS agar kode mudah dirawat dan diuji"
            ],
            "a": 2,
            "explain": "Parser-Blocking Script berperan untuk skrip tanpa defer/async yang menghentikan penguraian HTML sementara hingga selesai diunduh."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `<script type=\"module\">` dalam topik DNS, HTTP & Cara Kerja Browser (Blok Web)?",
            "options": [
              "mesin browser yang mengurai HTML/CSS menjadi DOM + CSSOM lalu melukis piksel ke layar",
              "membangun koneksi jaringan aman HTTPS sebelum data HTML mulai dikirim",
              "mengubah gaya komponen berdasarkan ukuran wadah induknya, bukan lebar seluruh jendela",
              "memuat skrip ES modern secara otomatis deferred tanpa memblokir tampilan awal"
            ],
            "a": 3,
            "explain": "<script type=\"module\"> berperan untuk memuat skrip ES modern secara otomatis deferred tanpa memblokir tampilan awal."
          }
        ]
      },
      {
        "id": "web-6",
        "level": "Dasar",
        "title": "Layout Modern: Flexbox & CSS Grid",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Blok Web (Layout Modern: Flexbox & CSS Grid), konsep atau sintaks yang berfungsi untuk mengatur kesejajaran elemen sepanjang satu sumbu baris atau kolom secara fleksibel adalah",
            "options": [
              "Presentational vs Container",
              "Empty, Loading & Error States",
              "Flexbox (1 Dimensi)",
              "Web App Manifest (manifest.json)"
            ],
            "a": 2,
            "explain": "Flexbox (1 Dimensi) digunakan untuk mengatur kesejajaran elemen sepanjang satu sumbu baris atau kolom secara fleksibel."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Layout Modern: Flexbox & CSS Grid), konsep atau sintaks yang berfungsi untuk menyusun tata letak baris dan kolom sekaligus seperti bento grid dan dashboard adalah",
            "options": [
              "Lazy Loading Gambar (loading=\"lazy\")",
              "CSRF (Cross-Site Request Forgery)",
              "Canonical URL",
              "CSS Grid (2 Dimensi)"
            ],
            "a": 3,
            "explain": "CSS Grid (2 Dimensi) digunakan untuk menyusun tata letak baris dan kolom sekaligus seperti bento grid dan dashboard."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Layout Modern: Flexbox & CSS Grid), konsep atau sintaks yang berfungsi untuk menyesuaikan susunan kolom antara layar ponsel sempit dan monitor desktop lebar adalah",
            "options": [
              "Responsive Breakpoints (@media)",
              "robots.txt & sitemap.xml",
              "Environment Modes (.env)",
              "Component Testing"
            ],
            "a": 0,
            "explain": "Responsive Breakpoints (@media) digunakan untuk menyesuaikan susunan kolom antara layar ponsel sempit dan monitor desktop lebar."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Layout Modern: Flexbox & CSS Grid), konsep atau sintaks yang berfungsi untuk mengubah gaya komponen berdasarkan ukuran wadah induknya, bukan lebar seluruh jendela adalah",
            "options": [
              "Unit Testing",
              "Container Queries (@container)",
              "Durasi Mikro-Interaksi (150–250ms)",
              "Streaming Data Rendering"
            ],
            "a": 1,
            "explain": "Container Queries (@container) digunakan untuk mengubah gaya komponen berdasarkan ukuran wadah induknya, bukan lebar seluruh jendela."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Layout Modern: Flexbox & CSS Grid), konsep atau sintaks yang berfungsi untuk mengatur ukuran font dan spasi mengalir mulus tanpa lonjakan kasar antar breakpoint adalah",
            "options": [
              "Offline Queue & Sync",
              "Token Semantik (--bg, --ink, --line)",
              "Fluid Sizing (clamp)",
              "SharedArrayBuffer & COOP/COEP"
            ],
            "a": 2,
            "explain": "Fluid Sizing (clamp) digunakan untuk mengatur ukuran font dan spasi mengalir mulus tanpa lonjakan kasar antar breakpoint."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Flexbox (1 Dimensi)` dalam topik Layout Modern: Flexbox & CSS Grid (Blok Web)?",
            "options": [
              "berkomunikasi antar microfrontend lewat URL, CustomEvent, atau API minimal",
              "mengutamakan API standar browser (fetch, URL, Web Crypto, CSS modern) agar kode awet lintas dekade",
              "mengatur kesejajaran elemen sepanjang satu sumbu baris atau kolom secara fleksibel",
              "membuat web bekerja andal layaknya aplikasi native bahkan saat jaringan buruk"
            ],
            "a": 2,
            "explain": "Flexbox (1 Dimensi) berperan untuk mengatur kesejajaran elemen sepanjang satu sumbu baris atau kolom secara fleksibel."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `CSS Grid (2 Dimensi)` dalam topik Layout Modern: Flexbox & CSS Grid (Blok Web)?",
            "options": [
              "menjaga muat awal cepat, respons interaksi sigap, dan tata letak bebas lompat",
              "media pendukung visual yang dioptimalkan format dan ukurannya agar halaman cepat",
              "menerjemahkan nama domain ramah manusia menjadi alamat IP server tujuan",
              "menyusun tata letak baris dan kolom sekaligus seperti bento grid dan dashboard"
            ],
            "a": 3,
            "explain": "CSS Grid (2 Dimensi) berperan untuk menyusun tata letak baris dan kolom sekaligus seperti bento grid dan dashboard."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Responsive Breakpoints (@media)` dalam topik Layout Modern: Flexbox & CSS Grid (Blok Web)?",
            "options": [
              "menyesuaikan susunan kolom antara layar ponsel sempit dan monitor desktop lebar",
              "menjaga JS fokus pada pengelolaan state, event pengguna, dan pemanggilan data server",
              "menyusun tata letak baris dan kolom sekaligus seperti bento grid dan dashboard",
              "menampilkan pesan kesalahan tepat di bawah kolom terkait dengan warna kontras jelas"
            ],
            "a": 0,
            "explain": "Responsive Breakpoints (@media) berperan untuk menyesuaikan susunan kolom antara layar ponsel sempit dan monitor desktop lebar."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Container Queries (@container)` dalam topik Layout Modern: Flexbox & CSS Grid (Blok Web)?",
            "options": [
              "validasi klien memberi umpan balik instan; validasi server menjaga keamanan data mutlak",
              "mengubah gaya komponen berdasarkan ukuran wadah induknya, bukan lebar seluruh jendela",
              "menghormati pengaturan perangkat pengguna untuk mengurangi animasi berlebihan",
              "memindahkan state bersama ke komponen induk terdekat agar beberapa anak tetap sinkron"
            ],
            "a": 1,
            "explain": "Container Queries (@container) berperan untuk mengubah gaya komponen berdasarkan ukuran wadah induknya, bukan lebar seluruh jendela."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Fluid Sizing (clamp)` dalam topik Layout Modern: Flexbox & CSS Grid (Blok Web)?",
            "options": [
              "state privat untuk satu komponen seperti status buka/tutup dropdown atau isi input",
              "mengekstrak logika stateful berulang (seperti timer streak atau media query) agar tidak duplikat",
              "mengatur ukuran font dan spasi mengalir mulus tanpa lonjakan kasar antar breakpoint",
              "merancang kenyamanan layar sentuh (target sentuh ≥ 44px) terlebih dahulu lalu memperluas ke desktop"
            ],
            "a": 2,
            "explain": "Fluid Sizing (clamp) berperan untuk mengatur ukuran font dan spasi mengalir mulus tanpa lonjakan kasar antar breakpoint."
          }
        ]
      },
      {
        "id": "web-7",
        "level": "Dasar",
        "title": "Form, Validasi & UX Input",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Blok Web (Form, Validasi & UX Input), konsep atau sintaks yang berfungsi untuk menghubungkan teks label dengan input agar area klik luas dan terbaca screen reader adalah",
            "options": [
              "Manual Chunks Splitting",
              "<label for=\"...\">",
              "Hydration",
              "Easing Alami (cubic-bezier)"
            ],
            "a": 1,
            "explain": "<label for=\"...\"> digunakan untuk menghubungkan teks label dengan input agar area klik luas dan terbaca screen reader."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Form, Validasi & UX Input), konsep atau sintaks yang berfungsi untuk memunculkan papan ketik seluler yang sesuai dan menyediakan validasi bawaan adalah",
            "options": [
              "GPU-Composited Properties",
              "Optimistic Concurrency",
              "Tipe Input Semantik (email/tel/search)",
              "Release Verification Loop"
            ],
            "a": 2,
            "explain": "Tipe Input Semantik (email/tel/search) digunakan untuk memunculkan papan ketik seluler yang sesuai dan menyediakan validasi bawaan."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Form, Validasi & UX Input), konsep atau sintaks yang berfungsi untuk validasi klien memberi umpan balik instan; validasi server menjaga keamanan data mutlak adalah",
            "options": [
              "Observabilitas Klien (RUM)",
              "Offloading Heavy Compute",
              "HTTP/3 (QUIC)",
              "Client + Server Validation"
            ],
            "a": 3,
            "explain": "Client + Server Validation digunakan untuk validasi klien memberi umpan balik instan; validasi server menjaga keamanan data mutlak."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Form, Validasi & UX Input), konsep atau sintaks yang berfungsi untuk menampilkan pesan kesalahan tepat di bawah kolom terkait dengan warna kontras jelas adalah",
            "options": [
              "Inline Error Feedback",
              "WebRTC Peer-to-Peer",
              "DOMPurify untuk Konten User",
              "Independent Team Ownership"
            ],
            "a": 0,
            "explain": "Inline Error Feedback digunakan untuk menampilkan pesan kesalahan tepat di bawah kolom terkait dengan warna kontras jelas."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Form, Validasi & UX Input), konsep atau sintaks yang berfungsi untuk mencegah pengiriman formulir ganda akibat klik berulang saat jaringan lambat adalah",
            "options": [
              "Cultural & Text Expansion",
              "Disable Submit Saat Loading",
              "Session Replay & Breadcrumbs",
              "Offline-First Mindset"
            ],
            "a": 1,
            "explain": "Disable Submit Saat Loading digunakan untuk mencegah pengiriman formulir ganda akibat klik berulang saat jaringan lambat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `<label for=\"...\">` dalam topik Form, Validasi & UX Input (Blok Web)?",
            "options": [
              "memuat skrip ES modern secara otomatis deferred tanpa memblokir tampilan awal",
              "menghubungkan teks label dengan input agar area klik luas dan terbaca screen reader",
              "memunculkan papan ketik seluler yang sesuai dan menyediakan validasi bawaan",
              "memberi tahu status dinamis seperti toast notifikasi (role=\"status\") kepada teknologi bantu"
            ],
            "a": 1,
            "explain": "<label for=\"...\"> berperan untuk menghubungkan teks label dengan input agar area klik luas dan terbaca screen reader."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Tipe Input Semantik (email/tel/search)` dalam topik Form, Validasi & UX Input (Blok Web)?",
            "options": [
              "menyediakan deskripsi teks bermakna bagi pengguna pembaca layar dan saat gambar gagal muat",
              "memuat bundel JavaScript halaman hanya saat pengguna mengunjungi rute tersebut",
              "memunculkan papan ketik seluler yang sesuai dan menyediakan validasi bawaan",
              "memisahkan komponen tampilan murni dari logika pengambilan data atau store"
            ],
            "a": 2,
            "explain": "Tipe Input Semantik (email/tel/search) berperan untuk memunculkan papan ketik seluler yang sesuai dan menyediakan validasi bawaan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Client + Server Validation` dalam topik Form, Validasi & UX Input (Blok Web)?",
            "options": [
              "menjaga tiap komponen fokus pada satu tugas jelas agar mudah dibaca dan dipakai ulang",
              "menempatkan maksimal satu tombol utama mencolok per tampilan agar pengguna tak bingung",
              "menunda pemuatan gambar di bawah lipatan layar demi mempercepat muat awal",
              "validasi klien memberi umpan balik instan; validasi server menjaga keamanan data mutlak"
            ],
            "a": 3,
            "explain": "Client + Server Validation berperan untuk validasi klien memberi umpan balik instan; validasi server menjaga keamanan data mutlak."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Inline Error Feedback` dalam topik Form, Validasi & UX Input (Blok Web)?",
            "options": [
              "menampilkan pesan kesalahan tepat di bawah kolom terkait dengan warna kontras jelas",
              "memprioritaskan pengunduhan aset hero kritis lebih awal oleh browser",
              "serangan penyuntikan skrip berbahaya yang dicegah dengan escaping otomatis dan menghindari innerHTML mentah",
              "memandu crawler mesin pencari halaman mana yang boleh dan prioritas untuk diindeks"
            ],
            "a": 0,
            "explain": "Inline Error Feedback berperan untuk menampilkan pesan kesalahan tepat di bawah kolom terkait dengan warna kontras jelas."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Disable Submit Saat Loading` dalam topik Form, Validasi & UX Input (Blok Web)?",
            "options": [
              "mengatur judul, deskripsi, dan gambar pratinjau saat tautan dibagikan ke WhatsApp/X",
              "mencegah pengiriman formulir ganda akibat klik berulang saat jaringan lambat",
              "menghapus karakter tak perlu dan mengompresi aset dengan Brotli/Gzip",
              "menguji fungsi logika murni (store, kalkulasi, validator) dengan cepat tanpa browser"
            ],
            "a": 1,
            "explain": "Disable Submit Saat Loading berperan untuk mencegah pengiriman formulir ganda akibat klik berulang saat jaringan lambat."
          }
        ]
      },
      {
        "id": "web-8",
        "level": "Dasar",
        "title": "Aksesibilitas Web (WCAG)",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Blok Web (Aksesibilitas Web (WCAG)), konsep atau sintaks yang berfungsi untuk memastikan rasio kontras teks minimal 4.5:1 di mode terang maupun mode malam adalah",
            "options": [
              "Kontras Warna WCAG AA",
              "Visual Consistency",
              "WebSocket Full-Duplex",
              "Minimal Dependency Footprint"
            ],
            "a": 0,
            "explain": "Kontras Warna WCAG AA digunakan untuk memastikan rasio kontras teks minimal 4.5:1 di mode terang maupun mode malam."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Aksesibilitas Web (WCAG)), konsep atau sintaks yang berfungsi untuk memastikan semua tombol dan menu dapat dijangkau lewat Tab dengan indikator fokus jelas adalah",
            "options": [
              "Subresource Integrity (SRI)",
              "Keyboard Navigation & Focus Ring",
              "Lazy Loading Locale Bundles",
              "Source Maps Privat"
            ],
            "a": 1,
            "explain": "Keyboard Navigation & Focus Ring digunakan untuk memastikan semua tombol dan menu dapat dijangkau lewat Tab dengan indikator fokus jelas."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Aksesibilitas Web (WCAG)), konsep atau sintaks yang berfungsi untuk menyediakan deskripsi teks bermakna bagi pengguna pembaca layar dan saat gambar gagal muat adalah",
            "options": [
              "Kapan Monolith Frontend Lebih Baik",
              "Performance Budget",
              "Atribut alt Gambar",
              "Keamanan XSS/CSRF/CSP"
            ],
            "a": 2,
            "explain": "Atribut alt Gambar digunakan untuk menyediakan deskripsi teks bermakna bagi pengguna pembaca layar dan saat gambar gagal muat."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Aksesibilitas Web (WCAG)), konsep atau sintaks yang berfungsi untuk memberi tahu status dinamis seperti toast notifikasi (role=\"status\") kepada teknologi bantu adalah",
            "options": [
              "PWA + Service Worker + Lie-Fi",
              "Browser Rendering Engine",
              "TCP + TLS Handshake",
              "ARIA Roles & Live Regions"
            ],
            "a": 3,
            "explain": "ARIA Roles & Live Regions digunakan untuk memberi tahu status dinamis seperti toast notifikasi (role=\"status\") kepada teknologi bantu."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Aksesibilitas Web (WCAG)), konsep atau sintaks yang berfungsi untuk menghormati pengaturan perangkat pengguna untuk mengurangi animasi berlebihan adalah",
            "options": [
              "prefers-reduced-motion",
              "DNS Resolution",
              "Responsive Breakpoints (@media)",
              "Disable Submit Saat Loading"
            ],
            "a": 0,
            "explain": "prefers-reduced-motion digunakan untuk menghormati pengaturan perangkat pengguna untuk mengurangi animasi berlebihan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Kontras Warna WCAG AA` dalam topik Aksesibilitas Web (WCAG) (Blok Web)?",
            "options": [
              "memastikan rasio kontras teks minimal 4.5:1 di mode terang maupun mode malam",
              "menyimpan warna, spasi, dan radius di :root agar tema terang dan malam mudah dikelola",
              "mengukur kestabilan visual agar konten tidak melompat tiba-tiba saat gambar/font dimuat",
              "memperbarui Service Worker baru secara halus tanpa memutus sesi aktif pengguna"
            ],
            "a": 0,
            "explain": "Kontras Warna WCAG AA berperan untuk memastikan rasio kontras teks minimal 4.5:1 di mode terang maupun mode malam."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Keyboard Navigation & Focus Ring` dalam topik Aksesibilitas Web (WCAG) (Blok Web)?",
            "options": [
              "memasang batas waktu fetch cepat (mis. 2.5 detik) agar aplikasi tidak blank pada sinyal lemah",
              "memastikan semua tombol dan menu dapat dijangkau lewat Tab dengan indikator fokus jelas",
              "membantu mesin pencari dan pengguna memahami isi spesifik tiap halaman",
              "memisahkan vendor besar dan modul konten agar pembaruan 1 file tidak memaksa unduh ulang semua"
            ],
            "a": 1,
            "explain": "Keyboard Navigation & Focus Ring berperan untuk memastikan semua tombol dan menu dapat dijangkau lewat Tab dengan indikator fokus jelas."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Atribut alt Gambar` dalam topik Aksesibilitas Web (WCAG) (Blok Web)?",
            "options": [
              "menyematkan hash isi pada nama file agar cache browser aman bertahan lama tanpa file basi",
              "memperbarui halaman statis secara berkala di latar belakang tanpa rebuild seluruh situs",
              "menyediakan deskripsi teks bermakna bagi pengguna pembaca layar dan saat gambar gagal muat",
              "memprioritaskan transform dan opacity agar animasi bebas jank dan tidak memicu reflow layout"
            ],
            "a": 2,
            "explain": "Atribut alt Gambar berperan untuk menyediakan deskripsi teks bermakna bagi pengguna pembaca layar dan saat gambar gagal muat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `ARIA Roles & Live Regions` dalam topik Aksesibilitas Web (WCAG) (Blok Web)?",
            "options": [
              "menyeimbangkan banyak unit test cepat di dasar dengan E2E test fokus alur kritis di puncak",
              "menyimpan koleksi entitas berdasarkan ID agar pembaruan satu item konsisten di seluruh UI",
              "melacak error JavaScript produksi dan skor Core Web Vitals dari pengguna nyata",
              "memberi tahu status dinamis seperti toast notifikasi (role=\"status\") kepada teknologi bantu"
            ],
            "a": 3,
            "explain": "ARIA Roles & Live Regions berperan untuk memberi tahu status dinamis seperti toast notifikasi (role=\"status\") kepada teknologi bantu."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `prefers-reduced-motion` dalam topik Aksesibilitas Web (WCAG) (Blok Web)?",
            "options": [
              "menghormati pengaturan perangkat pengguna untuk mengurangi animasi berlebihan",
              "menyediakan fallback fungsional bila fitur browser modern (seperti Web Audio/SW) tidak tersedia",
              "mendokumentasikan aturan pakai komponen agar tampilan tetap kohesif saat tim berkembang",
              "transfer audio, video, dan data berlatensi ultra-rendah langsung antar browser"
            ],
            "a": 0,
            "explain": "prefers-reduced-motion berperan untuk menghormati pengaturan perangkat pengguna untuk mengurangi animasi berlebihan."
          }
        ]
      },
      {
        "id": "web-9",
        "level": "Dasar",
        "title": "Routing SPA vs MPA",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Blok Web (Routing SPA vs MPA), konsep atau sintaks yang berfungsi untuk setiap perpindahan halaman memuat dokumen HTML baru penuh dari server adalah",
            "options": [
              "Feature Flag Kill Switch",
              "Core Web Vitals + Code Splitting",
              "Asset Statis (Gambar/Font/Icon)",
              "MPA (Multi-Page Application)"
            ],
            "a": 3,
            "explain": "MPA (Multi-Page Application) digunakan untuk setiap perpindahan halaman memuat dokumen HTML baru penuh dari server."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Routing SPA vs MPA), konsep atau sintaks yang berfungsi untuk memperbarui tampilan secara dinamis di klien tanpa reload penuh memakai History/Hash API adalah",
            "options": [
              "SPA (Single-Page Application)",
              "JavaScript (Interaktivitas)",
              "JS untuk State & Data",
              "CSS Grid (2 Dimensi)"
            ],
            "a": 0,
            "explain": "SPA (Single-Page Application) digunakan untuk memperbarui tampilan secara dinamis di klien tanpa reload penuh memakai History/Hash API."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Routing SPA vs MPA), konsep atau sintaks yang berfungsi untuk rute sisi klien berbasis fragmen URL yang 100% aman di static hosting tanpa konfigurasi server adalah",
            "options": [
              "Flexbox (1 Dimensi)",
              "Hash Routing (#/topic/js)",
              "Client + Server Validation",
              "prefers-reduced-motion"
            ],
            "a": 1,
            "explain": "Hash Routing (#/topic/js) digunakan untuk rute sisi klien berbasis fragmen URL yang 100% aman di static hosting tanpa konfigurasi server."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Routing SPA vs MPA), konsep atau sintaks yang berfungsi untuk menghasilkan URL bersih (/topic/js) yang membutuhkan aturan fallback rewrite ke index.html adalah",
            "options": [
              "ARIA Roles & Live Regions",
              "Local Component State",
              "History API (pushState)",
              "Custom Hooks / Composables"
            ],
            "a": 2,
            "explain": "History API (pushState) digunakan untuk menghasilkan URL bersih (/topic/js) yang membutuhkan aturan fallback rewrite ke index.html."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Routing SPA vs MPA), konsep atau sintaks yang berfungsi untuk memuat bundel JavaScript halaman hanya saat pengguna mengunjungi rute tersebut adalah",
            "options": [
              "Presentational vs Container",
              "Empty, Loading & Error States",
              "Web App Manifest (manifest.json)",
              "Code Splitting per Route"
            ],
            "a": 3,
            "explain": "Code Splitting per Route digunakan untuk memuat bundel JavaScript halaman hanya saat pengguna mengunjungi rute tersebut."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `MPA (Multi-Page Application)` dalam topik Routing SPA vs MPA (Blok Web)?",
            "options": [
              "server menghasilkan HTML utuh per request untuk SEO kuat dan data selalu real-time",
              "memeriksa kontras, label ARIA, dan bebas console error pada desktop maupun mobile",
              "memusatkan konfigurasi baseURL, header auth, dan parsing error di satu modul klien API",
              "setiap perpindahan halaman memuat dokumen HTML baru penuh dari server"
            ],
            "a": 3,
            "explain": "MPA (Multi-Page Application) berperan untuk setiap perpindahan halaman memuat dokumen HTML baru penuh dari server."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `SPA (Single-Page Application)` dalam topik Routing SPA vs MPA (Blok Web)?",
            "options": [
              "memperbarui tampilan secara dinamis di klien tanpa reload penuh memakai History/Hash API",
              "menonaktifkan gerakan besar otomatis bila pengguna mengaktifkan prefers-reduced-motion",
              "menangkap galat render React pada batas komponen agar aplikasi tidak berubah menjadi layar putih",
              "menghindari nilai sembarang (arbitrary px) dan menjaga skala tipografi serta spasi seragam"
            ],
            "a": 0,
            "explain": "SPA (Single-Page Application) berperan untuk memperbarui tampilan secara dinamis di klien tanpa reload penuh memakai History/Hash API."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Hash Routing (#/topic/js)` dalam topik Routing SPA vs MPA (Blok Web)?",
            "options": [
              "menanamkan keyboard navigation, focus trap, dan ARIA langsung di dalam komponen dasar",
              "rute sisi klien berbasis fragmen URL yang 100% aman di static hosting tanpa konfigurasi server",
              "menjadwalkan pekerjaan latar belakang non-kritis saat thread utama browser sedang senggang",
              "memverifikasi hash kriptografis skrip/CSS eksternal dari CDN sebelum dieksekusi browser"
            ],
            "a": 1,
            "explain": "Hash Routing (#/topic/js) berperan untuk rute sisi klien berbasis fragmen URL yang 100% aman di static hosting tanpa konfigurasi server."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `History API (pushState)` dalam topik Routing SPA vs MPA (Blok Web)?",
            "options": [
              "mengunci hash SHA dependensi di package-lock.json agar paket tak dapat disusupi saat install",
              "memakai properti logis CSS (margin-inline-start) agar tata letak otomatis mendukung bahasa kanan-ke-kiri",
              "menghasilkan URL bersih (/topic/js) yang membutuhkan aturan fallback rewrite ke index.html",
              "menghindari kompleksitas microfrontend pada tim kecil karena monorepo modular jauh lebih efisien"
            ],
            "a": 2,
            "explain": "History API (pushState) berperan untuk menghasilkan URL bersih (/topic/js) yang membutuhkan aturan fallback rewrite ke index.html."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Code Splitting per Route` dalam topik Routing SPA vs MPA (Blok Web)?",
            "options": [
              "berkomunikasi antar microfrontend lewat URL, CustomEvent, atau API minimal",
              "mengutamakan API standar browser (fetch, URL, Web Crypto, CSS modern) agar kode awet lintas dekade",
              "membuat web bekerja andal layaknya aplikasi native bahkan saat jaringan buruk",
              "memuat bundel JavaScript halaman hanya saat pengguna mengunjungi rute tersebut"
            ],
            "a": 3,
            "explain": "Code Splitting per Route berperan untuk memuat bundel JavaScript halaman hanya saat pengguna mengunjungi rute tersebut."
          }
        ]
      },
      {
        "id": "web-10",
        "level": "Dasar",
        "title": "State Management di Frontend",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Blok Web (State Management di Frontend), konsep atau sintaks yang berfungsi untuk state privat untuk satu komponen seperti status buka/tutup dropdown atau isi input adalah",
            "options": [
              "<label for=\"...\">",
              "Atribut alt Gambar",
              "Local Component State",
              "Code Splitting per Route"
            ],
            "a": 2,
            "explain": "Local Component State digunakan untuk state privat untuk satu komponen seperti status buka/tutup dropdown atau isi input."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (State Management di Frontend), konsep atau sintaks yang berfungsi untuk memindahkan state bersama ke komponen induk terdekat agar beberapa anak tetap sinkron adalah",
            "options": [
              "History API (pushState)",
              "Single Responsibility Component",
              "Hierarki Aksi (One Primary CTA)",
              "Lifting State Up"
            ],
            "a": 3,
            "explain": "Lifting State Up digunakan untuk memindahkan state bersama ke komponen induk terdekat agar beberapa anak tetap sinkron."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (State Management di Frontend), konsep atau sintaks yang berfungsi untuk menyimpan data lintas halaman seperti sesi login, tema, dan progres belajar adalah",
            "options": [
              "Global Store (Store/Zustand/Redux)",
              "Skala Spasi 4px/8px",
              "Preload & Fetchpriority",
              "XSS (Cross-Site Scripting)"
            ],
            "a": 0,
            "explain": "Global Store (Store/Zustand/Redux) digunakan untuk menyimpan data lintas halaman seperti sesi login, tema, dan progres belajar."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (State Management di Frontend), konsep atau sintaks yang berfungsi untuk membedakan data cache dari API (butuh sinkronisasi) dari state tampilan lokal adalah",
            "options": [
              "Safe Update Flow",
              "Server State vs UI State",
              "Open Graph & Twitter Cards",
              "Minification & Compression"
            ],
            "a": 1,
            "explain": "Server State vs UI State digunakan untuk membedakan data cache dari API (butuh sinkronisasi) dari state tampilan lokal."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (State Management di Frontend), konsep atau sintaks yang berfungsi untuk menghitung nilai turunan langsung saat render alih-alih menduplikasinya ke state terpisah adalah",
            "options": [
              "Manual Chunks Splitting",
              "Hydration",
              "Derived State",
              "Easing Alami (cubic-bezier)"
            ],
            "a": 2,
            "explain": "Derived State digunakan untuk menghitung nilai turunan langsung saat render alih-alih menduplikasinya ke state terpisah."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Local Component State` dalam topik State Management di Frontend (Blok Web)?",
            "options": [
              "mengaktifkan memori bersama lintas thread browser dengan header isolasi lintas origin",
              "menyesuaikan kualitas media atau prefetch berdasarkan kondisi koneksi pengguna",
              "state privat untuk satu komponen seperti status buka/tutup dropdown atau isi input",
              "memisahkan teks antarmuka ke kamus terjemahan dengan dukungan aturan bentuk jamak"
            ],
            "a": 2,
            "explain": "Local Component State berperan untuk state privat untuk satu komponen seperti status buka/tutup dropdown atau isi input."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Lifting State Up` dalam topik State Management di Frontend (Blok Web)?",
            "options": [
              "memformat mata uang, angka, dan tanggal sesuai lokal pengguna secara native tanpa pustaka besar",
              "menjaga keseragaman visual lintas microfrontend tanpa mengikat versi framework secara kaku",
              "mematikan fitur frontend bermasalah secara instan tanpa menunggu build ulang",
              "memindahkan state bersama ke komponen induk terdekat agar beberapa anak tetap sinkron"
            ],
            "a": 3,
            "explain": "Lifting State Up berperan untuk memindahkan state bersama ke komponen induk terdekat agar beberapa anak tetap sinkron."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Global Store (Store/Zustand/Redux)` dalam topik State Management di Frontend (Blok Web)?",
            "options": [
              "menyimpan data lintas halaman seperti sesi login, tema, dan progres belajar",
              "membandingkan heap snapshot untuk menemukan event listener atau timer yang lupa dibersihkan",
              "fondasi aplikasi web modern yang aksesibel, cepat, dan mudah dirawat",
              "menghidupkan logika klien, validasi input, manipulasi DOM, dan komunikasi API"
            ],
            "a": 0,
            "explain": "Global Store (Store/Zustand/Redux) berperan untuk menyimpan data lintas halaman seperti sesi login, tema, dan progres belajar."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Server State vs UI State` dalam topik State Management di Frontend (Blok Web)?",
            "options": [
              "mengatur tata letak, warna, tipografi, tema terang/malam, dan responsivitas layar",
              "membedakan data cache dari API (butuh sinkronisasi) dari state tampilan lokal",
              "memakai transisi transform/opacity CSS untuk animasi halus 60fps tanpa membebani JS",
              "mengatur kesejajaran elemen sepanjang satu sumbu baris atau kolom secara fleksibel"
            ],
            "a": 1,
            "explain": "Server State vs UI State berperan untuk membedakan data cache dari API (butuh sinkronisasi) dari state tampilan lokal."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Derived State` dalam topik State Management di Frontend (Blok Web)?",
            "options": [
              "memuat skrip ES modern secara otomatis deferred tanpa memblokir tampilan awal",
              "memunculkan papan ketik seluler yang sesuai dan menyediakan validasi bawaan",
              "menghitung nilai turunan langsung saat render alih-alih menduplikasinya ke state terpisah",
              "memberi tahu status dinamis seperti toast notifikasi (role=\"status\") kepada teknologi bantu"
            ],
            "a": 2,
            "explain": "Derived State berperan untuk menghitung nilai turunan langsung saat render alih-alih menduplikasinya ke state terpisah."
          }
        ]
      },
      {
        "id": "web-11",
        "level": "Menengah",
        "title": "Memecah Fitur Jadi Blok",
        "exercises": [
          {
            "type": "mc",
            "q": "Fitur \"ganti tema gelap/terang\" — yang menyimpan ATURAN WARNA tiap tema:",
            "options": [
              "CSS",
              "HTML",
              "database",
              "REST"
            ],
            "a": 0,
            "explain": "Aturan warna tiap tema hidup di CSS (mis. variabel --bg)."
          },
          {
            "type": "mc",
            "q": "Yang menyimpan PILIHAN tema milik user setelah browser ditutup:",
            "options": [
              "CSS",
              "localStorage atau server (JS)",
              "tag <p>",
              "font"
            ],
            "a": 1,
            "explain": "Pilihan disimpan di localStorage atau server, bukan di HTML/CSS."
          },
          {
            "type": "mc",
            "q": "Yang mengurus klik tombol \"ganti tema\" lalu mengganti kelas di <body>:",
            "options": [
              "HTML",
              "CSS",
              "JavaScript",
              "SQL"
            ],
            "a": 2,
            "explain": "JS menangkap klik dan mengubah kelas pemicu CSS."
          },
          {
            "type": "arrange",
            "q": "Urutkan blok untuk fitur \"daftar akun\":",
            "blocks": [
              "Form di HTML",
              "Validasi di JavaScript",
              "Kirim lewat API (fetch)",
              "Simpan ke database",
              "Tampilkan pesan balikan"
            ],
            "explain": "Tampilan (HTML) -> logika (JS) -> transport (API) -> simpan (DB) -> umpan balik."
          },
          {
            "type": "mc",
            "q": "Memecah fitur jadi blok berguna karena:",
            "options": [
              "File jadi lebih besar",
              "Tiap blok satu tanggung jawab -> gampang dirawat dan di-debug",
              "Wajib oleh browser",
              "Menghapus kebutuhan CSS"
            ],
            "a": 1,
            "explain": "Satu blok satu tanggung jawab = kode rapi dan mudah dilacak."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Memecah Fitur Jadi Blok), konsep atau sintaks yang berfungsi untuk menjaga tiap komponen fokus pada satu tugas jelas agar mudah dibaca dan dipakai ulang adalah",
            "options": [
              "INP (Interaction to Next Paint)",
              "Single Responsibility Component",
              "Lie-Fi Resilience",
              "Title & Meta Description Unik"
            ],
            "a": 1,
            "explain": "Single Responsibility Component digunakan untuk menjaga tiap komponen fokus pada satu tugas jelas agar mudah dibaca dan dipakai ulang."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Memecah Fitur Jadi Blok), konsep atau sintaks yang berfungsi untuk memisahkan komponen tampilan murni dari logika pengambilan data atau store adalah",
            "options": [
              "Jangan Simpan Rahasia di Frontend",
              "Content Hashing (index-Ab12Cd.js)",
              "Presentational vs Container",
              "ISR (Incremental Static Regeneration)"
            ],
            "a": 2,
            "explain": "Presentational vs Container digunakan untuk memisahkan komponen tampilan murni dari logika pengambilan data atau store."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Memecah Fitur Jadi Blok), konsep atau sintaks yang berfungsi untuk mengekstrak logika stateful berulang (seperti timer streak atau media query) agar tidak duplikat adalah",
            "options": [
              "SSG (Static Site Generation)",
              "Testing Pyramid",
              "Data Normalization",
              "Custom Hooks / Composables"
            ],
            "a": 3,
            "explain": "Custom Hooks / Composables digunakan untuk mengekstrak logika stateful berulang (seperti timer streak atau media query) agar tidak duplikat."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Memecah Fitur Jadi Blok), konsep atau sintaks yang berfungsi untuk menghindari oper props melewati 5 lapisan komponen dengan memakai Context atau Store adalah",
            "options": [
              "Props Drilling vs Context",
              "API Layer Abstraction",
              "Graceful Degradation",
              "Documentation & Guidelines"
            ],
            "a": 0,
            "explain": "Props Drilling vs Context digunakan untuk menghindari oper props melewati 5 lapisan komponen dengan memakai Context atau Store."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Memecah Fitur Jadi Blok), konsep atau sintaks yang berfungsi untuk merangkai komponen fleksibel menggunakan children/slot ketimbang pewarisan kelas kaku adalah",
            "options": [
              "Visual Consistency",
              "Composition over Inheritance",
              "WebSocket Full-Duplex",
              "Minimal Dependency Footprint"
            ],
            "a": 1,
            "explain": "Composition over Inheritance digunakan untuk merangkai komponen fleksibel menggunakan children/slot ketimbang pewarisan kelas kaku."
          }
        ]
      },
      {
        "id": "web-12",
        "level": "Menengah",
        "title": "Blok Perancang Tampilan",
        "exercises": [
          {
            "type": "mc",
            "q": "CSS framework yang menyediakan class siap pakai (mis. bg-blue-500) disebut:",
            "options": [
              "Tailwind",
              "Node.js",
              "MongoDB",
              "REST"
            ],
            "a": 0,
            "explain": "Tailwind = utility-first CSS framework."
          },
          {
            "type": "mc",
            "q": "SASS/SCSS berguna untuk:",
            "options": [
              "Bahasa database",
              "CSS dengan variabel, nesting, mixin -> di-compile jadi CSS",
              "Bahasa server",
              "Format API"
            ],
            "a": 1,
            "explain": "SASS = preprocessor CSS; hasil akhirnya tetap CSS biasa."
          },
          {
            "type": "mc",
            "q": "Kelebihan CSS di berkas terpisah (bukan inline di tiap tag):",
            "options": [
              "Gaya bisa dipakai ulang dan diubah dari satu tempat",
              "Lebih berat",
              "Tidak bisa responsif",
              "Menghapus HTML"
            ],
            "a": 0,
            "explain": "Satu stylesheet mengatur banyak halaman sekaligus."
          },
          {
            "type": "fill",
            "q": "Tailwind: class ___ membuat sudut kartu membulat:",
            "code": "<div class=\"___\">...</div>",
            "accept": [
              "rounded"
            ],
            "explain": "rounded = border-radius di Tailwind."
          },
          {
            "type": "mc",
            "q": "Responsive artinya tampilan:",
            "options": [
              "Sama di semua ukuran layar",
              "Menyesuaikan lebar layar (HP/tablet/desktop)",
              "Selalu gelap",
              "Tanpa warna"
            ],
            "a": 1,
            "explain": "CSS responsif menyesuaikan tata letak ke ukuran layar."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Blok Perancang Tampilan), konsep atau sintaks yang berfungsi untuk menyimpan warna, spasi, dan radius di :root agar tema terang dan malam mudah dikelola adalah",
            "options": [
              "Design Tokens (CSS Variables)",
              "E2E Testing (Playwright)",
              "Hormat Reduced Motion",
              "Error Boundary"
            ],
            "a": 0,
            "explain": "Design Tokens (CSS Variables) digunakan untuk menyimpan warna, spasi, dan radius di :root agar tema terang dan malam mudah dikelola."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Blok Perancang Tampilan), konsep atau sintaks yang berfungsi untuk menjaga ritme visual rapi dan konsisten di seluruh kartu, tombol, dan bagian halaman adalah",
            "options": [
              "Click → Action → Store → Render",
              "Skala Spasi 4px/8px",
              "A11y Built-In",
              "Idle Callback (requestIdleCallback)"
            ],
            "a": 1,
            "explain": "Skala Spasi 4px/8px digunakan untuk menjaga ritme visual rapi dan konsisten di seluruh kartu, tombol, dan bagian halaman."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Blok Perancang Tampilan), konsep atau sintaks yang berfungsi untuk menempatkan maksimal satu tombol utama mencolok per tampilan agar pengguna tak bingung adalah",
            "options": [
              "On-Device Machine Learning",
              "Lockfile Integrity",
              "Hierarki Aksi (One Primary CTA)",
              "RTL Layout Support (dir=\"rtl\")"
            ],
            "a": 2,
            "explain": "Hierarki Aksi (One Primary CTA) digunakan untuk menempatkan maksimal satu tombol utama mencolok per tampilan agar pengguna tak bingung."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Blok Perancang Tampilan), konsep atau sintaks yang berfungsi untuk merancang tampilan jelas saat data kosong, sedang memuat, atau gagal diambil adalah",
            "options": [
              "Message Catalog & Pluralization",
              "Contract Boundaries",
              "Web Standards First",
              "Empty, Loading & Error States"
            ],
            "a": 3,
            "explain": "Empty, Loading & Error States digunakan untuk merancang tampilan jelas saat data kosong, sedang memuat, atau gagal diambil."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Blok Perancang Tampilan), konsep atau sintaks yang berfungsi untuk merancang kenyamanan layar sentuh (target sentuh ≥ 44px) terlebih dahulu lalu memperluas ke desktop adalah",
            "options": [
              "Mobile-First Responsive",
              "Feature Flag Kill Switch",
              "Core Web Vitals + Code Splitting",
              "Asset Statis (Gambar/Font/Icon)"
            ],
            "a": 0,
            "explain": "Mobile-First Responsive digunakan untuk merancang kenyamanan layar sentuh (target sentuh ≥ 44px) terlebih dahulu lalu memperluas ke desktop."
          }
        ]
      },
      {
        "id": "web-13",
        "level": "Menengah",
        "title": "Core Web Vitals & Performa Web",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Blok Web (Core Web Vitals & Performa Web), konsep atau sintaks yang berfungsi untuk mengukur kecepatan elemen utama terbesar (hero/gambar) tampil — target sehat ≤ 2.5 detik adalah",
            "options": [
              "Reconnection with Backoff",
              "Intl.NumberFormat & DateTimeFormat",
              "Shared Design Tokens",
              "LCP (Largest Contentful Paint)"
            ],
            "a": 3,
            "explain": "LCP (Largest Contentful Paint) digunakan untuk mengukur kecepatan elemen utama terbesar (hero/gambar) tampil — target sehat ≤ 2.5 detik."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Core Web Vitals & Performa Web), konsep atau sintaks yang berfungsi untuk mengukur responsivitas halaman terhadap klik dan ketikan pengguna — target ≤ 200 ms adalah",
            "options": [
              "INP (Interaction to Next Paint)",
              "Module Federation / Multi-Zones",
              "Memory Leak Snapshot",
              "HTML Semantik + CSS Tokens + JS Modular"
            ],
            "a": 0,
            "explain": "INP (Interaction to Next Paint) digunakan untuk mengukur responsivitas halaman terhadap klik dan ketikan pengguna — target ≤ 200 ms."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Core Web Vitals & Performa Web), konsep atau sintaks yang berfungsi untuk mengukur kestabilan visual agar konten tidak melompat tiba-tiba saat gambar/font dimuat adalah",
            "options": [
              "Continuous Refactoring",
              "CLS (Cumulative Layout Shift)",
              "CSS (Presentasi)",
              "CSS-First Animation"
            ],
            "a": 1,
            "explain": "CLS (Cumulative Layout Shift) digunakan untuk mengukur kestabilan visual agar konten tidak melompat tiba-tiba saat gambar/font dimuat."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Core Web Vitals & Performa Web), konsep atau sintaks yang berfungsi untuk memprioritaskan pengunduhan aset hero kritis lebih awal oleh browser adalah",
            "options": [
              "Semantic HTML untuk A11y",
              "<script type=\"module\">",
              "Preload & Fetchpriority",
              "Tipe Input Semantik (email/tel/search)"
            ],
            "a": 2,
            "explain": "Preload & Fetchpriority digunakan untuk memprioritaskan pengunduhan aset hero kritis lebih awal oleh browser."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Core Web Vitals & Performa Web), konsep atau sintaks yang berfungsi untuk menunda pemuatan gambar di bawah lipatan layar demi mempercepat muat awal adalah",
            "options": [
              "<label for=\"...\">",
              "Atribut alt Gambar",
              "Code Splitting per Route",
              "Lazy Loading Gambar (loading=\"lazy\")"
            ],
            "a": 3,
            "explain": "Lazy Loading Gambar (loading=\"lazy\") digunakan untuk menunda pemuatan gambar di bawah lipatan layar demi mempercepat muat awal."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `LCP (Largest Contentful Paint)` dalam topik Core Web Vitals & Performa Web (Blok Web)?",
            "options": [
              "mendefinisikan nama, ikon, warna tema, dan mode standalone agar web bisa dipasang di HP",
              "header HTTP yang menentukan domain skrip, gaya, dan koneksi mana saja yang sah",
              "menyediakan konteks semantik bagi mesin pencari untuk menampilkan rich snippets",
              "mengukur kecepatan elemen utama terbesar (hero/gambar) tampil — target sehat ≤ 2.5 detik"
            ],
            "a": 3,
            "explain": "LCP (Largest Contentful Paint) berperan untuk mengukur kecepatan elemen utama terbesar (hero/gambar) tampil — target sehat ≤ 2.5 detik."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `INP (Interaction to Next Paint)` dalam topik Core Web Vitals & Performa Web (Blok Web)?",
            "options": [
              "mengukur responsivitas halaman terhadap klik dan ketikan pengguna — target ≤ 200 ms",
              "mencegah penalti konten duplikat ketika satu halaman bisa diakses lewat beberapa parameter URL",
              "browser merender UI memakai JS — cocok untuk dashboard interaktif dan PWA offline",
              "menguji alur nyata pengguna di browser sungguhan (klik, isi form, navigasi, responsif)"
            ],
            "a": 0,
            "explain": "INP (Interaction to Next Paint) berperan untuk mengukur responsivitas halaman terhadap klik dan ketikan pengguna — target ≤ 200 ms."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `CLS (Cumulative Layout Shift)` dalam topik Core Web Vitals & Performa Web (Blok Web)?",
            "options": [
              "menguji interaksi dan output tampilan komponen secara terisolasi",
              "mengukur kestabilan visual agar konten tidak melompat tiba-tiba saat gambar/font dimuat",
              "gerakan pegas responsif yang dapat diinterupsi secara mulus di tengah animasi",
              "aliran data satu arah (unidirectional) yang membuat debugging perubahan state mudah dilacak"
            ],
            "a": 1,
            "explain": "CLS (Cumulative Layout Shift) berperan untuk mengukur kestabilan visual agar konten tidak melompat tiba-tiba saat gambar/font dimuat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Preload & Fetchpriority` dalam topik Core Web Vitals & Performa Web (Blok Web)?",
            "options": [
              "menampilkan potongan respons server secara progresif tanpa menunggu seluruh payload tuntas",
              "membangun blok dasar konsisten (Button, Card, Input, Modal, Toast) sebelum merangkai halaman",
              "memprioritaskan pengunduhan aset hero kritis lebih awal oleh browser",
              "menjalankan model ML ringan langsung di perangkat pengguna (nol biaya server & 100% privat)"
            ],
            "a": 2,
            "explain": "Preload & Fetchpriority berperan untuk memprioritaskan pengunduhan aset hero kritis lebih awal oleh browser."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Lazy Loading Gambar (loading=\"lazy\")` dalam topik Core Web Vitals & Performa Web (Blok Web)?",
            "options": [
              "mengaktifkan memori bersama lintas thread browser dengan header isolasi lintas origin",
              "menyesuaikan kualitas media atau prefetch berdasarkan kondisi koneksi pengguna",
              "memisahkan teks antarmuka ke kamus terjemahan dengan dukungan aturan bentuk jamak",
              "menunda pemuatan gambar di bawah lipatan layar demi mempercepat muat awal"
            ],
            "a": 3,
            "explain": "Lazy Loading Gambar (loading=\"lazy\") berperan untuk menunda pemuatan gambar di bawah lipatan layar demi mempercepat muat awal."
          }
        ]
      },
      {
        "id": "web-14",
        "level": "Menengah",
        "title": "PWA (Progressive Web App) & Offline",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Blok Web (PWA (Progressive Web App) & Offline), konsep atau sintaks yang berfungsi untuk mendefinisikan nama, ikon, warna tema, dan mode standalone agar web bisa dipasang di HP adalah",
            "options": [
              "Testing Piramida + Observabilitas",
              "Progressive Enhancement",
              "Web App Manifest (manifest.json)",
              "Parser-Blocking Script"
            ],
            "a": 2,
            "explain": "Web App Manifest (manifest.json) digunakan untuk mendefinisikan nama, ikon, warna tema, dan mode standalone agar web bisa dipasang di HP."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (PWA (Progressive Web App) & Offline), konsep atau sintaks yang berfungsi untuk skrip latar belakang yang mencegat permintaan jaringan untuk caching dan dukungan 100% offline adalah",
            "options": [
              "Critical Rendering Path",
              "Fluid Sizing (clamp)",
              "Keyboard Navigation & Focus Ring",
              "Service Worker"
            ],
            "a": 3,
            "explain": "Service Worker digunakan untuk skrip latar belakang yang mencegat permintaan jaringan untuk caching dan dukungan 100% offline."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (PWA (Progressive Web App) & Offline), konsep atau sintaks yang berfungsi untuk memakai cache-first untuk aset ber-hash imutabel dan network-first ber-timeout untuk HTML adalah",
            "options": [
              "Cache-First vs Network-First",
              "Kontras Warna WCAG AA",
              "Hash Routing (#/topic/js)",
              "Derived State"
            ],
            "a": 0,
            "explain": "Cache-First vs Network-First digunakan untuk memakai cache-first untuk aset ber-hash imutabel dan network-first ber-timeout untuk HTML."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (PWA (Progressive Web App) & Offline), konsep atau sintaks yang berfungsi untuk memasang batas waktu fetch cepat (mis. 2.5 detik) agar aplikasi tidak blank pada sinyal lemah adalah",
            "options": [
              "Server State vs UI State",
              "Lie-Fi Resilience",
              "Design Tokens (CSS Variables)",
              "CLS (Cumulative Layout Shift)"
            ],
            "a": 1,
            "explain": "Lie-Fi Resilience digunakan untuk memasang batas waktu fetch cepat (mis. 2.5 detik) agar aplikasi tidak blank pada sinyal lemah."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (PWA (Progressive Web App) & Offline), konsep atau sintaks yang berfungsi untuk memperbarui Service Worker baru secara halus tanpa memutus sesi aktif pengguna adalah",
            "options": [
              "INP (Interaction to Next Paint)",
              "Lie-Fi Resilience",
              "Safe Update Flow",
              "Title & Meta Description Unik"
            ],
            "a": 2,
            "explain": "Safe Update Flow digunakan untuk memperbarui Service Worker baru secara halus tanpa memutus sesi aktif pengguna."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Web App Manifest (manifest.json)` dalam topik PWA (Progressive Web App) & Offline (Blok Web)?",
            "options": [
              "memakai kurva ease-out untuk elemen masuk dan ease-in untuk keluar agar terasa organik",
              "menampung aksi pengguna saat offline lalu mengirimkannya otomatis ketika koneksi pulih",
              "mendefinisikan nama, ikon, warna tema, dan mode standalone agar web bisa dipasang di HP",
              "memetakan token warna berdasarkan fungsi agar pergantian tema berjalan otomatis"
            ],
            "a": 2,
            "explain": "Web App Manifest (manifest.json) berperan untuk mendefinisikan nama, ikon, warna tema, dan mode standalone agar web bisa dipasang di HP."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Service Worker` dalam topik PWA (Progressive Web App) & Offline (Blok Web)?",
            "options": [
              "memastikan setiap fitur melewati uji unit, build bersih, dan verifikasi tampilan sebelum rilis",
              "menjalankan modul C/Rust/Zig berkecepatan mendekati native langsung di dalam browser",
              "menyambungkan ulang koneksi real-time yang putus secara bertahap dengan jitter",
              "skrip latar belakang yang mencegat permintaan jaringan untuk caching dan dukungan 100% offline"
            ],
            "a": 3,
            "explain": "Service Worker berperan untuk skrip latar belakang yang mencegat permintaan jaringan untuk caching dan dukungan 100% offline."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Cache-First vs Network-First` dalam topik PWA (Progressive Web App) & Offline (Blok Web)?",
            "options": [
              "memakai cache-first untuk aset ber-hash imutabel dan network-first ber-timeout untuk HTML",
              "mengurangi latensi koneksi ulang saat pengguna berpindah antara Wi-Fi dan seluler",
              "mendeteksi dan menambal paket frontend rentan secara rutin di CI",
              "menggabungkan modul frontend lintas repositori pada runtime atau lapisan routing"
            ],
            "a": 0,
            "explain": "Cache-First vs Network-First berperan untuk memakai cache-first untuk aset ber-hash imutabel dan network-first ber-timeout untuk HTML."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Lie-Fi Resilience` dalam topik PWA (Progressive Web App) & Offline (Blok Web)?",
            "options": [
              "memungkinkan beberapa tim mengembangkan dan merilis bagian aplikasi web secara otonom",
              "memasang batas waktu fetch cepat (mis. 2.5 detik) agar aplikasi tidak blank pada sinyal lemah",
              "menganalisis flame chart JavaScript dan layout thrashing guna menghilangkan frame drop",
              "menjaga kebersihan arsitektur dan menghapus kode mati secara rutin"
            ],
            "a": 1,
            "explain": "Lie-Fi Resilience berperan untuk memasang batas waktu fetch cepat (mis. 2.5 detik) agar aplikasi tidak blank pada sinyal lemah."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Safe Update Flow` dalam topik PWA (Progressive Web App) & Offline (Blok Web)?",
            "options": [
              "merancang pengalaman tangguh yang tetap berfungsi nyaman meski jaringan tidak stabil",
              "membangun kerangka semantik dokumen seperti judul, paragraf, formulir, dan navigasi",
              "memperbarui Service Worker baru secara halus tanpa memutus sesi aktif pengguna",
              "memakai <button> dan <nav> asli alih-alih <div> agar keyboard dan screen reader bekerja alami"
            ],
            "a": 2,
            "explain": "Safe Update Flow berperan untuk memperbarui Service Worker baru secara halus tanpa memutus sesi aktif pengguna."
          }
        ]
      },
      {
        "id": "web-15",
        "level": "Menengah",
        "title": "Keamanan Frontend (XSS, CSRF, CSP)",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Blok Web (Keamanan Frontend (XSS, CSRF, CSP)), konsep atau sintaks yang berfungsi untuk serangan penyuntikan skrip berbahaya yang dicegah dengan escaping otomatis dan menghindari innerHTML mentah adalah",
            "options": [
              "MPA (Multi-Page Application)",
              "XSS (Cross-Site Scripting)",
              "Global Store (Store/Zustand/Redux)",
              "Composition over Inheritance"
            ],
            "a": 1,
            "explain": "XSS (Cross-Site Scripting) digunakan untuk serangan penyuntikan skrip berbahaya yang dicegah dengan escaping otomatis dan menghindari innerHTML mentah."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Keamanan Frontend (XSS, CSRF, CSP)), konsep atau sintaks yang berfungsi untuk serangan memanfaatkan cookie otomatis yang ditahan memakai atribut SameSite=Lax/Strict dan token CSRF adalah",
            "options": [
              "Props Drilling vs Context",
              "LCP (Largest Contentful Paint)",
              "CSRF (Cross-Site Request Forgery)",
              "Cache-First vs Network-First"
            ],
            "a": 2,
            "explain": "CSRF (Cross-Site Request Forgery) digunakan untuk serangan memanfaatkan cookie otomatis yang ditahan memakai atribut SameSite=Lax/Strict dan token CSRF."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Keamanan Frontend (XSS, CSRF, CSP)), konsep atau sintaks yang berfungsi untuk header HTTP yang menentukan domain skrip, gaya, dan koneksi mana saja yang sah adalah",
            "options": [
              "Service Worker",
              "rel=\"noopener noreferrer\"",
              "Vite (Native ESM Dev + Rollup)",
              "Content Security Policy (CSP)"
            ],
            "a": 3,
            "explain": "Content Security Policy (CSP) digunakan untuk header HTTP yang menentukan domain skrip, gaya, dan koneksi mana saja yang sah."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Keamanan Frontend (XSS, CSRF, CSP)), konsep atau sintaks yang berfungsi untuk mencegah tab baru (target=\"_blank\") mengakses window.opener halaman asal adalah",
            "options": [
              "rel=\"noopener noreferrer\"",
              "Structured Data (JSON-LD)",
              "SSR (Server-Side Rendering)",
              "Visual & Accessibility Audit"
            ],
            "a": 0,
            "explain": "rel=\"noopener noreferrer\" digunakan untuk mencegah tab baru (target=\"_blank\") mengakses window.opener halaman asal."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Keamanan Frontend (XSS, CSRF, CSP)), konsep atau sintaks yang berfungsi untuk menyadari seluruh kode dan variabel VITE_/NEXT_PUBLIC_ dapat dilihat siapa saja di DevTools adalah",
            "options": [
              "E2E Testing (Playwright)",
              "Jangan Simpan Rahasia di Frontend",
              "Hormat Reduced Motion",
              "Error Boundary"
            ],
            "a": 1,
            "explain": "Jangan Simpan Rahasia di Frontend digunakan untuk menyadari seluruh kode dan variabel VITE_/NEXT_PUBLIC_ dapat dilihat siapa saja di DevTools."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `XSS (Cross-Site Scripting)` dalam topik Keamanan Frontend (XSS, CSRF, CSP) (Blok Web)?",
            "options": [
              "menghindari paket pihak ketiga tak perlu demi memperkecil bundle dan permukaan serangan",
              "serangan penyuntikan skrip berbahaya yang dicegah dengan escaping otomatis dan menghindari innerHTML mentah",
              "memberi ruang fleksibel pada tombol dan kartu karena panjang teks berbeda tiap bahasa",
              "merekam urutan klik dan navigasi sebelum crash agar bug sulit direproduksi cepat teratasi"
            ],
            "a": 1,
            "explain": "XSS (Cross-Site Scripting) berperan untuk serangan penyuntikan skrip berbahaya yang dicegah dengan escaping otomatis dan menghindari innerHTML mentah."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `CSRF (Cross-Site Request Forgery)` dalam topik Keamanan Frontend (XSS, CSRF, CSP) (Blok Web)?",
            "options": [
              "mengunggah source map ke layanan error tracking tanpa mengekspos kode sumber mentah ke publik",
              "menjadikan aksesibilitas syarat rilis setara dengan fungsionalitas dan keamanan",
              "serangan memanfaatkan cookie otomatis yang ditahan memakai atribut SameSite=Lax/Strict dan token CSRF",
              "memastikan setiap rilis web terverifikasi otomatis dan mudah dipantau di produksi"
            ],
            "a": 2,
            "explain": "CSRF (Cross-Site Request Forgery) berperan untuk serangan memanfaatkan cookie otomatis yang ditahan memakai atribut SameSite=Lax/Strict dan token CSRF."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Content Security Policy (CSP)` dalam topik Keamanan Frontend (XSS, CSRF, CSP) (Blok Web)?",
            "options": [
              "melindungi pengguna dan data aplikasi dari celah keamanan web paling umum",
              "memisahkan struktur HTML, gaya CSS, dan logika JS agar kode mudah dirawat dan diuji",
              "tahapan browser mengubah HTML & CSS menjadi DOM, CSSOM, Render Tree, Layout, dan Paint",
              "header HTTP yang menentukan domain skrip, gaya, dan koneksi mana saja yang sah"
            ],
            "a": 3,
            "explain": "Content Security Policy (CSP) berperan untuk header HTTP yang menentukan domain skrip, gaya, dan koneksi mana saja yang sah."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `rel=\"noopener noreferrer\"` dalam topik Keamanan Frontend (XSS, CSRF, CSP) (Blok Web)?",
            "options": [
              "mencegah tab baru (target=\"_blank\") mengakses window.opener halaman asal",
              "membangun koneksi jaringan aman HTTPS sebelum data HTML mulai dikirim",
              "mengubah gaya komponen berdasarkan ukuran wadah induknya, bukan lebar seluruh jendela",
              "memastikan rasio kontras teks minimal 4.5:1 di mode terang maupun mode malam"
            ],
            "a": 0,
            "explain": "rel=\"noopener noreferrer\" berperan untuk mencegah tab baru (target=\"_blank\") mengakses window.opener halaman asal."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Jangan Simpan Rahasia di Frontend` dalam topik Keamanan Frontend (XSS, CSRF, CSP) (Blok Web)?",
            "options": [
              "mencegah pengiriman formulir ganda akibat klik berulang saat jaringan lambat",
              "menyadari seluruh kode dan variabel VITE_/NEXT_PUBLIC_ dapat dilihat siapa saja di DevTools",
              "memperbarui tampilan secara dinamis di klien tanpa reload penuh memakai History/Hash API",
              "membedakan data cache dari API (butuh sinkronisasi) dari state tampilan lokal"
            ],
            "a": 1,
            "explain": "Jangan Simpan Rahasia di Frontend berperan untuk menyadari seluruh kode dan variabel VITE_/NEXT_PUBLIC_ dapat dilihat siapa saja di DevTools."
          }
        ]
      },
      {
        "id": "web-16",
        "level": "Menengah",
        "title": "SEO Teknis & Metadata Sosial",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Blok Web (SEO Teknis & Metadata Sosial), konsep atau sintaks yang berfungsi untuk membantu mesin pencari dan pengguna memahami isi spesifik tiap halaman adalah",
            "options": [
              "Title & Meta Description Unik",
              "CSRF (Cross-Site Request Forgery)",
              "Canonical URL",
              "CSR (Client-Side Rendering)"
            ],
            "a": 0,
            "explain": "Title & Meta Description Unik digunakan untuk membantu mesin pencari dan pengguna memahami isi spesifik tiap halaman."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (SEO Teknis & Metadata Sosial), konsep atau sintaks yang berfungsi untuk mengatur judul, deskripsi, dan gambar pratinjau saat tautan dibagikan ke WhatsApp/X adalah",
            "options": [
              "Environment Modes (.env)",
              "Open Graph & Twitter Cards",
              "Component Testing",
              "Spring Physics Motion"
            ],
            "a": 1,
            "explain": "Open Graph & Twitter Cards digunakan untuk mengatur judul, deskripsi, dan gambar pratinjau saat tautan dibagikan ke WhatsApp/X."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (SEO Teknis & Metadata Sosial), konsep atau sintaks yang berfungsi untuk memandu crawler mesin pencari halaman mana yang boleh dan prioritas untuk diindeks adalah",
            "options": [
              "Durasi Mikro-Interaksi (150–250ms)",
              "Streaming Data Rendering",
              "robots.txt & sitemap.xml",
              "Primitive Components"
            ],
            "a": 2,
            "explain": "robots.txt & sitemap.xml digunakan untuk memandu crawler mesin pencari halaman mana yang boleh dan prioritas untuk diindeks."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (SEO Teknis & Metadata Sosial), konsep atau sintaks yang berfungsi untuk mencegah penalti konten duplikat ketika satu halaman bisa diakses lewat beberapa parameter URL adalah",
            "options": [
              "Token Semantik (--bg, --ink, --line)",
              "SharedArrayBuffer & COOP/COEP",
              "Network Information API",
              "Canonical URL"
            ],
            "a": 3,
            "explain": "Canonical URL digunakan untuk mencegah penalti konten duplikat ketika satu halaman bisa diakses lewat beberapa parameter URL."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (SEO Teknis & Metadata Sosial), konsep atau sintaks yang berfungsi untuk menyediakan konteks semantik bagi mesin pencari untuk menampilkan rich snippets adalah",
            "options": [
              "Structured Data (JSON-LD)",
              "Reconnection with Backoff",
              "Intl.NumberFormat & DateTimeFormat",
              "Shared Design Tokens"
            ],
            "a": 0,
            "explain": "Structured Data (JSON-LD) digunakan untuk menyediakan konteks semantik bagi mesin pencari untuk menampilkan rich snippets."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Title & Meta Description Unik` dalam topik SEO Teknis & Metadata Sosial (Blok Web)?",
            "options": [
              "membantu mesin pencari dan pengguna memahami isi spesifik tiap halaman",
              "media pendukung visual yang dioptimalkan format dan ukurannya agar halaman cepat",
              "menerjemahkan nama domain ramah manusia menjadi alamat IP server tujuan",
              "menyesuaikan susunan kolom antara layar ponsel sempit dan monitor desktop lebar"
            ],
            "a": 0,
            "explain": "Title & Meta Description Unik berperan untuk membantu mesin pencari dan pengguna memahami isi spesifik tiap halaman."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Open Graph & Twitter Cards` dalam topik SEO Teknis & Metadata Sosial (Blok Web)?",
            "options": [
              "menyusun tata letak baris dan kolom sekaligus seperti bento grid dan dashboard",
              "mengatur judul, deskripsi, dan gambar pratinjau saat tautan dibagikan ke WhatsApp/X",
              "menampilkan pesan kesalahan tepat di bawah kolom terkait dengan warna kontras jelas",
              "setiap perpindahan halaman memuat dokumen HTML baru penuh dari server"
            ],
            "a": 1,
            "explain": "Open Graph & Twitter Cards berperan untuk mengatur judul, deskripsi, dan gambar pratinjau saat tautan dibagikan ke WhatsApp/X."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `robots.txt & sitemap.xml` dalam topik SEO Teknis & Metadata Sosial (Blok Web)?",
            "options": [
              "menghormati pengaturan perangkat pengguna untuk mengurangi animasi berlebihan",
              "memindahkan state bersama ke komponen induk terdekat agar beberapa anak tetap sinkron",
              "memandu crawler mesin pencari halaman mana yang boleh dan prioritas untuk diindeks",
              "menghindari oper props melewati 5 lapisan komponen dengan memakai Context atau Store"
            ],
            "a": 2,
            "explain": "robots.txt & sitemap.xml berperan untuk memandu crawler mesin pencari halaman mana yang boleh dan prioritas untuk diindeks."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Canonical URL` dalam topik SEO Teknis & Metadata Sosial (Blok Web)?",
            "options": [
              "mengekstrak logika stateful berulang (seperti timer streak atau media query) agar tidak duplikat",
              "merancang kenyamanan layar sentuh (target sentuh ≥ 44px) terlebih dahulu lalu memperluas ke desktop",
              "skrip latar belakang yang mencegat permintaan jaringan untuk caching dan dukungan 100% offline",
              "mencegah penalti konten duplikat ketika satu halaman bisa diakses lewat beberapa parameter URL"
            ],
            "a": 3,
            "explain": "Canonical URL berperan untuk mencegah penalti konten duplikat ketika satu halaman bisa diakses lewat beberapa parameter URL."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Structured Data (JSON-LD)` dalam topik SEO Teknis & Metadata Sosial (Blok Web)?",
            "options": [
              "menyediakan konteks semantik bagi mesin pencari untuk menampilkan rich snippets",
              "mendefinisikan nama, ikon, warna tema, dan mode standalone agar web bisa dipasang di HP",
              "header HTTP yang menentukan domain skrip, gaya, dan koneksi mana saja yang sah",
              "server menghasilkan HTML utuh per request untuk SEO kuat dan data selalu real-time"
            ],
            "a": 0,
            "explain": "Structured Data (JSON-LD) berperan untuk menyediakan konteks semantik bagi mesin pencari untuk menampilkan rich snippets."
          }
        ]
      },
      {
        "id": "web-17",
        "level": "Menengah",
        "title": "Build Tools & Bundling Modern",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Blok Web (Build Tools & Bundling Modern), konsep atau sintaks yang berfungsi untuk memberikan startup dev instan dengan HMR cepat dan bundle produksi teroptimasi adalah",
            "options": [
              "Optimistic Concurrency",
              "Release Verification Loop",
              "WebAssembly (WASM)",
              "Vite (Native ESM Dev + Rollup)"
            ],
            "a": 3,
            "explain": "Vite (Native ESM Dev + Rollup) digunakan untuk memberikan startup dev instan dengan HMR cepat dan bundle produksi teroptimasi."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Build Tools & Bundling Modern), konsep atau sintaks yang berfungsi untuk menyematkan hash isi pada nama file agar cache browser aman bertahan lama tanpa file basi adalah",
            "options": [
              "Content Hashing (index-Ab12Cd.js)",
              "Offloading Heavy Compute",
              "HTTP/3 (QUIC)",
              "Automated Audit (npm audit/Dependabot)"
            ],
            "a": 0,
            "explain": "Content Hashing (index-Ab12Cd.js) digunakan untuk menyematkan hash isi pada nama file agar cache browser aman bertahan lama tanpa file basi."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Build Tools & Bundling Modern), konsep atau sintaks yang berfungsi untuk memisahkan vendor besar dan modul konten agar pembaruan 1 file tidak memaksa unduh ulang semua adalah",
            "options": [
              "DOMPurify untuk Konten User",
              "Manual Chunks Splitting",
              "Independent Team Ownership",
              "Performance Profiler DevTools"
            ],
            "a": 1,
            "explain": "Manual Chunks Splitting digunakan untuk memisahkan vendor besar dan modul konten agar pembaruan 1 file tidak memaksa unduh ulang semua."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Build Tools & Bundling Modern), konsep atau sintaks yang berfungsi untuk menghapus karakter tak perlu dan mengompresi aset dengan Brotli/Gzip adalah",
            "options": [
              "Session Replay & Breadcrumbs",
              "Offline-First Mindset",
              "Minification & Compression",
              "HTML (Struktur)"
            ],
            "a": 2,
            "explain": "Minification & Compression digunakan untuk menghapus karakter tak perlu dan mengompresi aset dengan Brotli/Gzip."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Build Tools & Bundling Modern), konsep atau sintaks yang berfungsi untuk membedakan konfigurasi URL API pengembangan lokal dari server produksi adalah",
            "options": [
              "Testing Piramida + Observabilitas",
              "Progressive Enhancement",
              "Parser-Blocking Script",
              "Environment Modes (.env)"
            ],
            "a": 3,
            "explain": "Environment Modes (.env) digunakan untuk membedakan konfigurasi URL API pengembangan lokal dari server produksi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Vite (Native ESM Dev + Rollup)` dalam topik Build Tools & Bundling Modern (Blok Web)?",
            "options": [
              "memuat bundel JavaScript halaman hanya saat pengguna mengunjungi rute tersebut",
              "memisahkan komponen tampilan murni dari logika pengambilan data atau store",
              "merancang tampilan jelas saat data kosong, sedang memuat, atau gagal diambil",
              "memberikan startup dev instan dengan HMR cepat dan bundle produksi teroptimasi"
            ],
            "a": 3,
            "explain": "Vite (Native ESM Dev + Rollup) berperan untuk memberikan startup dev instan dengan HMR cepat dan bundle produksi teroptimasi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Content Hashing (index-Ab12Cd.js)` dalam topik Build Tools & Bundling Modern (Blok Web)?",
            "options": [
              "menyematkan hash isi pada nama file agar cache browser aman bertahan lama tanpa file basi",
              "menempatkan maksimal satu tombol utama mencolok per tampilan agar pengguna tak bingung",
              "menunda pemuatan gambar di bawah lipatan layar demi mempercepat muat awal",
              "serangan memanfaatkan cookie otomatis yang ditahan memakai atribut SameSite=Lax/Strict dan token CSRF"
            ],
            "a": 0,
            "explain": "Content Hashing (index-Ab12Cd.js) berperan untuk menyematkan hash isi pada nama file agar cache browser aman bertahan lama tanpa file basi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Manual Chunks Splitting` dalam topik Build Tools & Bundling Modern (Blok Web)?",
            "options": [
              "serangan penyuntikan skrip berbahaya yang dicegah dengan escaping otomatis dan menghindari innerHTML mentah",
              "memisahkan vendor besar dan modul konten agar pembaruan 1 file tidak memaksa unduh ulang semua",
              "memandu crawler mesin pencari halaman mana yang boleh dan prioritas untuk diindeks",
              "membedakan konfigurasi URL API pengembangan lokal dari server produksi"
            ],
            "a": 1,
            "explain": "Manual Chunks Splitting berperan untuk memisahkan vendor besar dan modul konten agar pembaruan 1 file tidak memaksa unduh ulang semua."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Minification & Compression` dalam topik Build Tools & Bundling Modern (Blok Web)?",
            "options": [
              "menguji fungsi logika murni (store, kalkulasi, validator) dengan cepat tanpa browser",
              "menjaga umpan balik klik/transisi cepat dan sigap tanpa membuat pengguna menunggu",
              "menghapus karakter tak perlu dan mengompresi aset dengan Brotli/Gzip",
              "menampilkan potongan respons server secara progresif tanpa menunggu seluruh payload tuntas"
            ],
            "a": 2,
            "explain": "Minification & Compression berperan untuk menghapus karakter tak perlu dan mengompresi aset dengan Brotli/Gzip."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Environment Modes (.env)` dalam topik Build Tools & Bundling Modern (Blok Web)?",
            "options": [
              "memakai kurva ease-out untuk elemen masuk dan ease-in untuk keluar agar terasa organik",
              "menampung aksi pengguna saat offline lalu mengirimkannya otomatis ketika koneksi pulih",
              "memetakan token warna berdasarkan fungsi agar pergantian tema berjalan otomatis",
              "membedakan konfigurasi URL API pengembangan lokal dari server produksi"
            ],
            "a": 3,
            "explain": "Environment Modes (.env) berperan untuk membedakan konfigurasi URL API pengembangan lokal dari server produksi."
          }
        ]
      },
      {
        "id": "web-18",
        "level": "Menengah",
        "title": "Strategi Rendering: CSR, SSR, SSG & ISR",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Blok Web (Strategi Rendering: CSR, SSR, SSG & ISR), konsep atau sintaks yang berfungsi untuk browser merender UI memakai JS — cocok untuk dashboard interaktif dan PWA offline adalah",
            "options": [
              "Lazy Loading Locale Bundles",
              "Source Maps Privat",
              "CSR (Client-Side Rendering)",
              "Accessible by Default"
            ],
            "a": 2,
            "explain": "CSR (Client-Side Rendering) digunakan untuk browser merender UI memakai JS — cocok untuk dashboard interaktif dan PWA offline."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Strategi Rendering: CSR, SSR, SSG & ISR), konsep atau sintaks yang berfungsi untuk server menghasilkan HTML utuh per request untuk SEO kuat dan data selalu real-time adalah",
            "options": [
              "Performance Budget",
              "Keamanan XSS/CSRF/CSP",
              "Separation of Concerns",
              "SSR (Server-Side Rendering)"
            ],
            "a": 3,
            "explain": "SSR (Server-Side Rendering) digunakan untuk server menghasilkan HTML utuh per request untuk SEO kuat dan data selalu real-time."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Strategi Rendering: CSR, SSR, SSG & ISR), konsep atau sintaks yang berfungsi untuk membangun berkas HTML saat build time untuk kecepatan CDN maksimal (blog/dokumentasi) adalah",
            "options": [
              "SSG (Static Site Generation)",
              "Browser Rendering Engine",
              "TCP + TLS Handshake",
              "Container Queries (@container)"
            ],
            "a": 0,
            "explain": "SSG (Static Site Generation) digunakan untuk membangun berkas HTML saat build time untuk kecepatan CDN maksimal (blog/dokumentasi)."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Strategi Rendering: CSR, SSR, SSG & ISR), konsep atau sintaks yang berfungsi untuk memperbarui halaman statis secara berkala di latar belakang tanpa rebuild seluruh situs adalah",
            "options": [
              "Responsive Breakpoints (@media)",
              "ISR (Incremental Static Regeneration)",
              "Disable Submit Saat Loading",
              "SPA (Single-Page Application)"
            ],
            "a": 1,
            "explain": "ISR (Incremental Static Regeneration) digunakan untuk memperbarui halaman statis secara berkala di latar belakang tanpa rebuild seluruh situs."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Strategi Rendering: CSR, SSR, SSG & ISR), konsep atau sintaks yang berfungsi untuk proses browser memasang event listener JavaScript ke HTML hasil render server adalah",
            "options": [
              "MPA (Multi-Page Application)",
              "Global Store (Store/Zustand/Redux)",
              "Hydration",
              "Composition over Inheritance"
            ],
            "a": 2,
            "explain": "Hydration digunakan untuk proses browser memasang event listener JavaScript ke HTML hasil render server."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `CSR (Client-Side Rendering)` dalam topik Strategi Rendering: CSR, SSR, SSG & ISR (Blok Web)?",
            "options": [
              "membantu mesin pencari dan pengguna memahami isi spesifik tiap halaman",
              "memisahkan vendor besar dan modul konten agar pembaruan 1 file tidak memaksa unduh ulang semua",
              "browser merender UI memakai JS — cocok untuk dashboard interaktif dan PWA offline",
              "proses browser memasang event listener JavaScript ke HTML hasil render server"
            ],
            "a": 2,
            "explain": "CSR (Client-Side Rendering) berperan untuk browser merender UI memakai JS — cocok untuk dashboard interaktif dan PWA offline."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `SSR (Server-Side Rendering)` dalam topik Strategi Rendering: CSR, SSR, SSG & ISR (Blok Web)?",
            "options": [
              "memperbarui halaman statis secara berkala di latar belakang tanpa rebuild seluruh situs",
              "memprioritaskan transform dan opacity agar animasi bebas jank dan tidak memicu reflow layout",
              "menampilkan hasil aksi cepat di UI sambil menyelaraskan konfirmasi akhir dari server",
              "server menghasilkan HTML utuh per request untuk SEO kuat dan data selalu real-time"
            ],
            "a": 3,
            "explain": "SSR (Server-Side Rendering) berperan untuk server menghasilkan HTML utuh per request untuk SEO kuat dan data selalu real-time."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `SSG (Static Site Generation)` dalam topik Strategi Rendering: CSR, SSR, SSG & ISR (Blok Web)?",
            "options": [
              "membangun berkas HTML saat build time untuk kecepatan CDN maksimal (blog/dokumentasi)",
              "menyimpan koleksi entitas berdasarkan ID agar pembaruan satu item konsisten di seluruh UI",
              "melacak error JavaScript produksi dan skor Core Web Vitals dari pengguna nyata",
              "memindahkan parsing besar, kompresi, atau simulasi kode ke Web Worker agar UI tak membeku"
            ],
            "a": 0,
            "explain": "SSG (Static Site Generation) berperan untuk membangun berkas HTML saat build time untuk kecepatan CDN maksimal (blog/dokumentasi)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `ISR (Incremental Static Regeneration)` dalam topik Strategi Rendering: CSR, SSR, SSG & ISR (Blok Web)?",
            "options": [
              "mendokumentasikan aturan pakai komponen agar tampilan tetap kohesif saat tim berkembang",
              "memperbarui halaman statis secara berkala di latar belakang tanpa rebuild seluruh situs",
              "transfer audio, video, dan data berlatensi ultra-rendah langsung antar browser",
              "mensanitasi HTML kiriman pengguna secara ketat bila fitur rich-text benar-benar diperlukan"
            ],
            "a": 1,
            "explain": "ISR (Incremental Static Regeneration) berperan untuk memperbarui halaman statis secara berkala di latar belakang tanpa rebuild seluruh situs."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Hydration` dalam topik Strategi Rendering: CSR, SSR, SSG & ISR (Blok Web)?",
            "options": [
              "menghindari paket pihak ketiga tak perlu demi memperkecil bundle dan permukaan serangan",
              "memberi ruang fleksibel pada tombol dan kartu karena panjang teks berbeda tiap bahasa",
              "proses browser memasang event listener JavaScript ke HTML hasil render server",
              "merekam urutan klik dan navigasi sebelum crash agar bug sulit direproduksi cepat teratasi"
            ],
            "a": 2,
            "explain": "Hydration berperan untuk proses browser memasang event listener JavaScript ke HTML hasil render server."
          }
        ]
      },
      {
        "id": "web-19",
        "level": "Menengah",
        "title": "Testing Web: Unit, Component & E2E",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Blok Web (Testing Web: Unit, Component & E2E), konsep atau sintaks yang berfungsi untuk menguji fungsi logika murni (store, kalkulasi, validator) dengan cepat tanpa browser adalah",
            "options": [
              "JS untuk State & Data",
              "Unit Testing",
              "CSS Grid (2 Dimensi)",
              "Inline Error Feedback"
            ],
            "a": 1,
            "explain": "Unit Testing digunakan untuk menguji fungsi logika murni (store, kalkulasi, validator) dengan cepat tanpa browser."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Testing Web: Unit, Component & E2E), konsep atau sintaks yang berfungsi untuk menguji interaksi dan output tampilan komponen secara terisolasi adalah",
            "options": [
              "Client + Server Validation",
              "prefers-reduced-motion",
              "Component Testing",
              "Lifting State Up"
            ],
            "a": 2,
            "explain": "Component Testing digunakan untuk menguji interaksi dan output tampilan komponen secara terisolasi."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Testing Web: Unit, Component & E2E), konsep atau sintaks yang berfungsi untuk menguji alur nyata pengguna di browser sungguhan (klik, isi form, navigasi, responsif) adalah",
            "options": [
              "Local Component State",
              "Custom Hooks / Composables",
              "Mobile-First Responsive",
              "E2E Testing (Playwright)"
            ],
            "a": 3,
            "explain": "E2E Testing (Playwright) digunakan untuk menguji alur nyata pengguna di browser sungguhan (klik, isi form, navigasi, responsif)."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Testing Web: Unit, Component & E2E), konsep atau sintaks yang berfungsi untuk memeriksa kontras, label ARIA, dan bebas console error pada desktop maupun mobile adalah",
            "options": [
              "Visual & Accessibility Audit",
              "Empty, Loading & Error States",
              "Web App Manifest (manifest.json)",
              "Content Security Policy (CSP)"
            ],
            "a": 0,
            "explain": "Visual & Accessibility Audit digunakan untuk memeriksa kontras, label ARIA, dan bebas console error pada desktop maupun mobile."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Testing Web: Unit, Component & E2E), konsep atau sintaks yang berfungsi untuk menyeimbangkan banyak unit test cepat di dasar dengan E2E test fokus alur kritis di puncak adalah",
            "options": [
              "CSRF (Cross-Site Request Forgery)",
              "Testing Pyramid",
              "Canonical URL",
              "CSR (Client-Side Rendering)"
            ],
            "a": 1,
            "explain": "Testing Pyramid digunakan untuk menyeimbangkan banyak unit test cepat di dasar dengan E2E test fokus alur kritis di puncak."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Unit Testing` dalam topik Testing Web: Unit, Component & E2E (Blok Web)?",
            "options": [
              "menangkap galat render React pada batas komponen agar aplikasi tidak berubah menjadi layar putih",
              "menguji fungsi logika murni (store, kalkulasi, validator) dengan cepat tanpa browser",
              "menghindari nilai sembarang (arbitrary px) dan menjaga skala tipografi serta spasi seragam",
              "komunikasi real-time dua arah untuk chat, notifikasi langsung, dan kolaborasi"
            ],
            "a": 1,
            "explain": "Unit Testing berperan untuk menguji fungsi logika murni (store, kalkulasi, validator) dengan cepat tanpa browser."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Component Testing` dalam topik Testing Web: Unit, Component & E2E (Blok Web)?",
            "options": [
              "menjadwalkan pekerjaan latar belakang non-kritis saat thread utama browser sedang senggang",
              "memverifikasi hash kriptografis skrip/CSS eksternal dari CDN sebelum dieksekusi browser",
              "menguji interaksi dan output tampilan komponen secara terisolasi",
              "hanya mengunduh kamus bahasa aktif agar ukuran bundle awal tetap ramping"
            ],
            "a": 2,
            "explain": "Component Testing berperan untuk menguji interaksi dan output tampilan komponen secara terisolasi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `E2E Testing (Playwright)` dalam topik Testing Web: Unit, Component & E2E (Blok Web)?",
            "options": [
              "memakai properti logis CSS (margin-inline-start) agar tata letak otomatis mendukung bahasa kanan-ke-kiri",
              "menghindari kompleksitas microfrontend pada tim kecil karena monorepo modular jauh lebih efisien",
              "menetapkan batas ukuran bundle JS dan skor LCP yang ditegakkan otomatis di CI",
              "menguji alur nyata pengguna di browser sungguhan (klik, isi form, navigasi, responsif)"
            ],
            "a": 3,
            "explain": "E2E Testing (Playwright) berperan untuk menguji alur nyata pengguna di browser sungguhan (klik, isi form, navigasi, responsif)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Visual & Accessibility Audit` dalam topik Testing Web: Unit, Component & E2E (Blok Web)?",
            "options": [
              "memeriksa kontras, label ARIA, dan bebas console error pada desktop maupun mobile",
              "mengutamakan API standar browser (fetch, URL, Web Crypto, CSS modern) agar kode awet lintas dekade",
              "membuat web bekerja andal layaknya aplikasi native bahkan saat jaringan buruk",
              "mesin browser yang mengurai HTML/CSS menjadi DOM + CSSOM lalu melukis piksel ke layar"
            ],
            "a": 0,
            "explain": "Visual & Accessibility Audit berperan untuk memeriksa kontras, label ARIA, dan bebas console error pada desktop maupun mobile."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Testing Pyramid` dalam topik Testing Web: Unit, Component & E2E (Blok Web)?",
            "options": [
              "media pendukung visual yang dioptimalkan format dan ukurannya agar halaman cepat",
              "menyeimbangkan banyak unit test cepat di dasar dengan E2E test fokus alur kritis di puncak",
              "menerjemahkan nama domain ramah manusia menjadi alamat IP server tujuan",
              "menyesuaikan susunan kolom antara layar ponsel sempit dan monitor desktop lebar"
            ],
            "a": 1,
            "explain": "Testing Pyramid berperan untuk menyeimbangkan banyak unit test cepat di dasar dengan E2E test fokus alur kritis di puncak."
          }
        ]
      },
      {
        "id": "web-20",
        "level": "Menengah",
        "title": "Animasi & Mikro-Interaksi Web",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Blok Web (Animasi & Mikro-Interaksi Web), konsep atau sintaks yang berfungsi untuk memprioritaskan transform dan opacity agar animasi bebas jank dan tidak memicu reflow layout adalah",
            "options": [
              "GPU-Composited Properties",
              "Single Responsibility Component",
              "Hierarki Aksi (One Primary CTA)",
              "Lazy Loading Gambar (loading=\"lazy\")"
            ],
            "a": 0,
            "explain": "GPU-Composited Properties digunakan untuk memprioritaskan transform dan opacity agar animasi bebas jank dan tidak memicu reflow layout."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Animasi & Mikro-Interaksi Web), konsep atau sintaks yang berfungsi untuk memakai kurva ease-out untuk elemen masuk dan ease-in untuk keluar agar terasa organik adalah",
            "options": [
              "Preload & Fetchpriority",
              "Easing Alami (cubic-bezier)",
              "XSS (Cross-Site Scripting)",
              "robots.txt & sitemap.xml"
            ],
            "a": 1,
            "explain": "Easing Alami (cubic-bezier) digunakan untuk memakai kurva ease-out untuk elemen masuk dan ease-in untuk keluar agar terasa organik."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Animasi & Mikro-Interaksi Web), konsep atau sintaks yang berfungsi untuk menjaga umpan balik klik/transisi cepat dan sigap tanpa membuat pengguna menunggu adalah",
            "options": [
              "Open Graph & Twitter Cards",
              "Minification & Compression",
              "Durasi Mikro-Interaksi (150–250ms)",
              "Unit Testing"
            ],
            "a": 2,
            "explain": "Durasi Mikro-Interaksi (150–250ms) digunakan untuk menjaga umpan balik klik/transisi cepat dan sigap tanpa membuat pengguna menunggu."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Animasi & Mikro-Interaksi Web), konsep atau sintaks yang berfungsi untuk gerakan pegas responsif yang dapat diinterupsi secara mulus di tengah animasi adalah",
            "options": [
              "Hydration",
              "Easing Alami (cubic-bezier)",
              "Offline Queue & Sync",
              "Spring Physics Motion"
            ],
            "a": 3,
            "explain": "Spring Physics Motion digunakan untuk gerakan pegas responsif yang dapat diinterupsi secara mulus di tengah animasi."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Animasi & Mikro-Interaksi Web), konsep atau sintaks yang berfungsi untuk menonaktifkan gerakan besar otomatis bila pengguna mengaktifkan prefers-reduced-motion adalah",
            "options": [
              "Hormat Reduced Motion",
              "Optimistic Concurrency",
              "Release Verification Loop",
              "WebAssembly (WASM)"
            ],
            "a": 0,
            "explain": "Hormat Reduced Motion digunakan untuk menonaktifkan gerakan besar otomatis bila pengguna mengaktifkan prefers-reduced-motion."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `GPU-Composited Properties` dalam topik Animasi & Mikro-Interaksi Web (Blok Web)?",
            "options": [
              "memprioritaskan transform dan opacity agar animasi bebas jank dan tidak memicu reflow layout",
              "menjaga keseragaman visual lintas microfrontend tanpa mengikat versi framework secara kaku",
              "mematikan fitur frontend bermasalah secara instan tanpa menunggu build ulang",
              "menjaga muat awal cepat, respons interaksi sigap, dan tata letak bebas lompat"
            ],
            "a": 0,
            "explain": "GPU-Composited Properties berperan untuk memprioritaskan transform dan opacity agar animasi bebas jank dan tidak memicu reflow layout."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Easing Alami (cubic-bezier)` dalam topik Animasi & Mikro-Interaksi Web (Blok Web)?",
            "options": [
              "fondasi aplikasi web modern yang aksesibel, cepat, dan mudah dirawat",
              "memakai kurva ease-out untuk elemen masuk dan ease-in untuk keluar agar terasa organik",
              "menghidupkan logika klien, validasi input, manipulasi DOM, dan komunikasi API",
              "menjaga JS fokus pada pengelolaan state, event pengguna, dan pemanggilan data server"
            ],
            "a": 1,
            "explain": "Easing Alami (cubic-bezier) berperan untuk memakai kurva ease-out untuk elemen masuk dan ease-in untuk keluar agar terasa organik."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Durasi Mikro-Interaksi (150–250ms)` dalam topik Animasi & Mikro-Interaksi Web (Blok Web)?",
            "options": [
              "memakai transisi transform/opacity CSS untuk animasi halus 60fps tanpa membebani JS",
              "mengatur kesejajaran elemen sepanjang satu sumbu baris atau kolom secara fleksibel",
              "menjaga umpan balik klik/transisi cepat dan sigap tanpa membuat pengguna menunggu",
              "validasi klien memberi umpan balik instan; validasi server menjaga keamanan data mutlak"
            ],
            "a": 2,
            "explain": "Durasi Mikro-Interaksi (150–250ms) berperan untuk menjaga umpan balik klik/transisi cepat dan sigap tanpa membuat pengguna menunggu."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Spring Physics Motion` dalam topik Animasi & Mikro-Interaksi Web (Blok Web)?",
            "options": [
              "memunculkan papan ketik seluler yang sesuai dan menyediakan validasi bawaan",
              "memberi tahu status dinamis seperti toast notifikasi (role=\"status\") kepada teknologi bantu",
              "state privat untuk satu komponen seperti status buka/tutup dropdown atau isi input",
              "gerakan pegas responsif yang dapat diinterupsi secara mulus di tengah animasi"
            ],
            "a": 3,
            "explain": "Spring Physics Motion berperan untuk gerakan pegas responsif yang dapat diinterupsi secara mulus di tengah animasi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Hormat Reduced Motion` dalam topik Animasi & Mikro-Interaksi Web (Blok Web)?",
            "options": [
              "menonaktifkan gerakan besar otomatis bila pengguna mengaktifkan prefers-reduced-motion",
              "memuat bundel JavaScript halaman hanya saat pengguna mengunjungi rute tersebut",
              "memisahkan komponen tampilan murni dari logika pengambilan data atau store",
              "merancang tampilan jelas saat data kosong, sedang memuat, atau gagal diambil"
            ],
            "a": 0,
            "explain": "Hormat Reduced Motion berperan untuk menonaktifkan gerakan besar otomatis bila pengguna mengaktifkan prefers-reduced-motion."
          }
        ]
      },
      {
        "id": "web-21",
        "level": "Advance",
        "title": "Blok Server & Data",
        "exercises": [
          {
            "type": "mc",
            "q": "Blok yang berjalan di SERVER, bukan di browser pengunjung:",
            "options": [
              "CSS",
              "Node.js / backend",
              "HTML",
              "font"
            ],
            "a": 1,
            "explain": "Backend berjalan di server dan melayani banyak pengunjung."
          },
          {
            "type": "mc",
            "q": "Tugas utama database:",
            "options": [
              "Membuat warna",
              "Menyimpan dan mengambil data secara permanen",
              "Menggambar tombol",
              "Menulis HTML"
            ],
            "a": 1,
            "explain": "DB = gudang data yang tahan mati (persist)."
          },
          {
            "type": "mc",
            "q": "SQL adalah:",
            "options": [
              "Bahasa untuk bertanya dan mengubah data di database relasional",
              "Framework CSS",
              "Alat desain",
              "Browser"
            ],
            "a": 0,
            "explain": "SQL = bahasa query untuk database tabel."
          },
          {
            "type": "arrange",
            "q": "Urutkan alur menyimpan nilai kuis:",
            "blocks": [
              "Browser kirim jawaban via fetch",
              "Server terima request",
              "Server validasi",
              "Server tulis ke database",
              "Balas status ke browser"
            ],
            "explain": "Client -> server -> validasi -> DB -> balasan."
          },
          {
            "type": "mc",
            "q": "Perbedaan utama HTML dan SQL:",
            "options": [
              "HTML menyusun tampilan; SQL mengelola data",
              "Keduanya bahasa database",
              "HTML untuk server, SQL untuk browser",
              "Sama saja"
            ],
            "a": 0,
            "explain": "HTML = tampilan (client); SQL = data (database)."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Blok Server & Data), konsep atau sintaks yang berfungsi untuk memusatkan konfigurasi baseURL, header auth, dan parsing error di satu modul klien API adalah",
            "options": [
              "Content Hashing (index-Ab12Cd.js)",
              "ISR (Incremental Static Regeneration)",
              "GPU-Composited Properties",
              "API Layer Abstraction"
            ],
            "a": 3,
            "explain": "API Layer Abstraction digunakan untuk memusatkan konfigurasi baseURL, header auth, dan parsing error di satu modul klien API."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Blok Server & Data), konsep atau sintaks yang berfungsi untuk menyimpan koleksi entitas berdasarkan ID agar pembaruan satu item konsisten di seluruh UI adalah",
            "options": [
              "Data Normalization",
              "Testing Pyramid",
              "Observabilitas Klien (RUM)",
              "Offloading Heavy Compute"
            ],
            "a": 0,
            "explain": "Data Normalization digunakan untuk menyimpan koleksi entitas berdasarkan ID agar pembaruan satu item konsisten di seluruh UI."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Blok Server & Data), konsep atau sintaks yang berfungsi untuk menampilkan hasil aksi cepat di UI sambil menyelaraskan konfirmasi akhir dari server adalah",
            "options": [
              "Graceful Degradation",
              "Optimistic Concurrency",
              "Documentation & Guidelines",
              "WebRTC Peer-to-Peer"
            ],
            "a": 1,
            "explain": "Optimistic Concurrency digunakan untuk menampilkan hasil aksi cepat di UI sambil menyelaraskan konfirmasi akhir dari server."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Blok Server & Data), konsep atau sintaks yang berfungsi untuk menampung aksi pengguna saat offline lalu mengirimkannya otomatis ketika koneksi pulih adalah",
            "options": [
              "WebSocket Full-Duplex",
              "Minimal Dependency Footprint",
              "Offline Queue & Sync",
              "Cultural & Text Expansion"
            ],
            "a": 2,
            "explain": "Offline Queue & Sync digunakan untuk menampung aksi pengguna saat offline lalu mengirimkannya otomatis ketika koneksi pulih."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Blok Server & Data), konsep atau sintaks yang berfungsi untuk menampilkan potongan respons server secara progresif tanpa menunggu seluruh payload tuntas adalah",
            "options": [
              "Lazy Loading Locale Bundles",
              "Source Maps Privat",
              "Accessible by Default",
              "Streaming Data Rendering"
            ],
            "a": 3,
            "explain": "Streaming Data Rendering digunakan untuk menampilkan potongan respons server secara progresif tanpa menunggu seluruh payload tuntas."
          }
        ]
      },
      {
        "id": "web-22",
        "level": "Advance",
        "title": "Alur End-to-End",
        "exercises": [
          {
            "type": "mc",
            "q": "API itu ibarat:",
            "options": [
              "Jembatan yang menghubungkan client ke server/data",
              "Bahasa tampilan",
              "Berkas gambar",
              "Jenis database"
            ],
            "a": 0,
            "explain": "API = perantara client dengan server."
          },
          {
            "type": "mc",
            "q": "Format data yang paling umum dipakai API web saat ini:",
            "options": [
              "JSON",
              "MP3",
              "DOCX",
              "EXE"
            ],
            "a": 0,
            "explain": "JSON ringan dan mudah dibaca mesin maupun manusia."
          },
          {
            "type": "mc",
            "q": "Mengapa frontend dan backend dipisah (decoupled)?",
            "options": [
              "Agar tiap sisi bisa dikembangkan atau diganti sendiri via API",
              "Karena wajib",
              "Supaya tidak bisa diuji",
              "Untuk menghapus database"
            ],
            "a": 0,
            "explain": "Kontrak API yang stabil membuat frontend dan backend bebas berevolusi."
          },
          {
            "type": "arrange",
            "q": "Urutkan perjalanan membuka halaman berisi daftar artikel:",
            "blocks": [
              "Browser buka URL",
              "Server balas HTML/CSS/JS",
              "JS panggil API (fetch)",
              "API balas JSON",
              "JS render daftar ke halaman"
            ],
            "explain": "Muat app -> ambil data -> tampilkan."
          },
          {
            "type": "fill",
            "q": "Lengkapi: data bolak-balik lewat API, biasanya berformat ___:",
            "code": "... API mengirim data berformat ___ ke browser.",
            "accept": [
              "json"
            ],
            "explain": "JSON = format pertukaran data standar di web."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Alur End-to-End), konsep atau sintaks yang berfungsi untuk aliran data satu arah (unidirectional) yang membuat debugging perubahan state mudah dilacak adalah",
            "options": [
              "A11y Built-In",
              "Idle Callback (requestIdleCallback)",
              "Click → Action → Store → Render",
              "Subresource Integrity (SRI)"
            ],
            "a": 2,
            "explain": "Click → Action → Store → Render digunakan untuk aliran data satu arah (unidirectional) yang membuat debugging perubahan state mudah dilacak."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Alur End-to-End), konsep atau sintaks yang berfungsi untuk menangkap galat render React pada batas komponen agar aplikasi tidak berubah menjadi layar putih adalah",
            "options": [
              "Lockfile Integrity",
              "RTL Layout Support (dir=\"rtl\")",
              "Kapan Monolith Frontend Lebih Baik",
              "Error Boundary"
            ],
            "a": 3,
            "explain": "Error Boundary digunakan untuk menangkap galat render React pada batas komponen agar aplikasi tidak berubah menjadi layar putih."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Alur End-to-End), konsep atau sintaks yang berfungsi untuk menyediakan fallback fungsional bila fitur browser modern (seperti Web Audio/SW) tidak tersedia adalah",
            "options": [
              "Graceful Degradation",
              "Contract Boundaries",
              "Web Standards First",
              "PWA + Service Worker + Lie-Fi"
            ],
            "a": 0,
            "explain": "Graceful Degradation digunakan untuk menyediakan fallback fungsional bila fitur browser modern (seperti Web Audio/SW) tidak tersedia."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Alur End-to-End), konsep atau sintaks yang berfungsi untuk melacak error JavaScript produksi dan skor Core Web Vitals dari pengguna nyata adalah",
            "options": [
              "Core Web Vitals + Code Splitting",
              "Observabilitas Klien (RUM)",
              "Asset Statis (Gambar/Font/Icon)",
              "DNS Resolution"
            ],
            "a": 1,
            "explain": "Observabilitas Klien (RUM) digunakan untuk melacak error JavaScript produksi dan skor Core Web Vitals dari pengguna nyata."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Alur End-to-End), konsep atau sintaks yang berfungsi untuk memastikan setiap fitur melewati uji unit, build bersih, dan verifikasi tampilan sebelum rilis adalah",
            "options": [
              "JS untuk State & Data",
              "CSS Grid (2 Dimensi)",
              "Release Verification Loop",
              "Inline Error Feedback"
            ],
            "a": 2,
            "explain": "Release Verification Loop digunakan untuk memastikan setiap fitur melewati uji unit, build bersih, dan verifikasi tampilan sebelum rilis."
          }
        ]
      },
      {
        "id": "web-23",
        "level": "Advance",
        "title": "Arsitektur Design System",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Blok Web (Arsitektur Design System), konsep atau sintaks yang berfungsi untuk memetakan token warna berdasarkan fungsi agar pergantian tema berjalan otomatis adalah",
            "options": [
              "Memory Leak Snapshot",
              "Token Semantik (--bg, --ink, --line)",
              "HTML Semantik + CSS Tokens + JS Modular",
              "JavaScript (Interaktivitas)"
            ],
            "a": 1,
            "explain": "Token Semantik (--bg, --ink, --line) digunakan untuk memetakan token warna berdasarkan fungsi agar pergantian tema berjalan otomatis."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Arsitektur Design System), konsep atau sintaks yang berfungsi untuk membangun blok dasar konsisten (Button, Card, Input, Modal, Toast) sebelum merangkai halaman adalah",
            "options": [
              "CSS (Presentasi)",
              "CSS-First Animation",
              "Primitive Components",
              "Flexbox (1 Dimensi)"
            ],
            "a": 2,
            "explain": "Primitive Components digunakan untuk membangun blok dasar konsisten (Button, Card, Input, Modal, Toast) sebelum merangkai halaman."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Arsitektur Design System), konsep atau sintaks yang berfungsi untuk menanamkan keyboard navigation, focus trap, dan ARIA langsung di dalam komponen dasar adalah",
            "options": [
              "<script type=\"module\">",
              "Tipe Input Semantik (email/tel/search)",
              "ARIA Roles & Live Regions",
              "A11y Built-In"
            ],
            "a": 3,
            "explain": "A11y Built-In digunakan untuk menanamkan keyboard navigation, focus trap, dan ARIA langsung di dalam komponen dasar."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Arsitektur Design System), konsep atau sintaks yang berfungsi untuk menghindari nilai sembarang (arbitrary px) dan menjaga skala tipografi serta spasi seragam adalah",
            "options": [
              "Visual Consistency",
              "Atribut alt Gambar",
              "Code Splitting per Route",
              "Presentational vs Container"
            ],
            "a": 0,
            "explain": "Visual Consistency digunakan untuk menghindari nilai sembarang (arbitrary px) dan menjaga skala tipografi serta spasi seragam."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Arsitektur Design System), konsep atau sintaks yang berfungsi untuk mendokumentasikan aturan pakai komponen agar tampilan tetap kohesif saat tim berkembang adalah",
            "options": [
              "Single Responsibility Component",
              "Documentation & Guidelines",
              "Hierarki Aksi (One Primary CTA)",
              "Lazy Loading Gambar (loading=\"lazy\")"
            ],
            "a": 1,
            "explain": "Documentation & Guidelines digunakan untuk mendokumentasikan aturan pakai komponen agar tampilan tetap kohesif saat tim berkembang."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Token Semantik (--bg, --ink, --line)` dalam topik Arsitektur Design System (Blok Web)?",
            "options": [
              "browser merender UI memakai JS — cocok untuk dashboard interaktif dan PWA offline",
              "memetakan token warna berdasarkan fungsi agar pergantian tema berjalan otomatis",
              "menguji alur nyata pengguna di browser sungguhan (klik, isi form, navigasi, responsif)",
              "menonaktifkan gerakan besar otomatis bila pengguna mengaktifkan prefers-reduced-motion"
            ],
            "a": 1,
            "explain": "Token Semantik (--bg, --ink, --line) berperan untuk memetakan token warna berdasarkan fungsi agar pergantian tema berjalan otomatis."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Primitive Components` dalam topik Arsitektur Design System (Blok Web)?",
            "options": [
              "gerakan pegas responsif yang dapat diinterupsi secara mulus di tengah animasi",
              "aliran data satu arah (unidirectional) yang membuat debugging perubahan state mudah dilacak",
              "membangun blok dasar konsisten (Button, Card, Input, Modal, Toast) sebelum merangkai halaman",
              "menanamkan keyboard navigation, focus trap, dan ARIA langsung di dalam komponen dasar"
            ],
            "a": 2,
            "explain": "Primitive Components berperan untuk membangun blok dasar konsisten (Button, Card, Input, Modal, Toast) sebelum merangkai halaman."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `A11y Built-In` dalam topik Arsitektur Design System (Blok Web)?",
            "options": [
              "membangun blok dasar konsisten (Button, Card, Input, Modal, Toast) sebelum merangkai halaman",
              "menjalankan model ML ringan langsung di perangkat pengguna (nol biaya server & 100% privat)",
              "mengunci hash SHA dependensi di package-lock.json agar paket tak dapat disusupi saat install",
              "menanamkan keyboard navigation, focus trap, dan ARIA langsung di dalam komponen dasar"
            ],
            "a": 3,
            "explain": "A11y Built-In berperan untuk menanamkan keyboard navigation, focus trap, dan ARIA langsung di dalam komponen dasar."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Visual Consistency` dalam topik Arsitektur Design System (Blok Web)?",
            "options": [
              "menghindari nilai sembarang (arbitrary px) dan menjaga skala tipografi serta spasi seragam",
              "menyesuaikan kualitas media atau prefetch berdasarkan kondisi koneksi pengguna",
              "memisahkan teks antarmuka ke kamus terjemahan dengan dukungan aturan bentuk jamak",
              "berkomunikasi antar microfrontend lewat URL, CustomEvent, atau API minimal"
            ],
            "a": 0,
            "explain": "Visual Consistency berperan untuk menghindari nilai sembarang (arbitrary px) dan menjaga skala tipografi serta spasi seragam."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Documentation & Guidelines` dalam topik Arsitektur Design System (Blok Web)?",
            "options": [
              "menjaga keseragaman visual lintas microfrontend tanpa mengikat versi framework secara kaku",
              "mendokumentasikan aturan pakai komponen agar tampilan tetap kohesif saat tim berkembang",
              "mematikan fitur frontend bermasalah secara instan tanpa menunggu build ulang",
              "menjaga muat awal cepat, respons interaksi sigap, dan tata letak bebas lompat"
            ],
            "a": 1,
            "explain": "Documentation & Guidelines berperan untuk mendokumentasikan aturan pakai komponen agar tampilan tetap kohesif saat tim berkembang."
          }
        ]
      },
      {
        "id": "web-24",
        "level": "Advance",
        "title": "Web Workers, WASM & Komputasi Klien",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Blok Web (Web Workers, WASM & Komputasi Klien), konsep atau sintaks yang berfungsi untuk memindahkan parsing besar, kompresi, atau simulasi kode ke Web Worker agar UI tak membeku adalah",
            "options": [
              "Offloading Heavy Compute",
              "Fluid Sizing (clamp)",
              "Keyboard Navigation & Focus Ring",
              "History API (pushState)"
            ],
            "a": 0,
            "explain": "Offloading Heavy Compute digunakan untuk memindahkan parsing besar, kompresi, atau simulasi kode ke Web Worker agar UI tak membeku."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Web Workers, WASM & Komputasi Klien), konsep atau sintaks yang berfungsi untuk menjalankan modul C/Rust/Zig berkecepatan mendekati native langsung di dalam browser adalah",
            "options": [
              "Hash Routing (#/topic/js)",
              "WebAssembly (WASM)",
              "Derived State",
              "Skala Spasi 4px/8px"
            ],
            "a": 1,
            "explain": "WebAssembly (WASM) digunakan untuk menjalankan modul C/Rust/Zig berkecepatan mendekati native langsung di dalam browser."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Web Workers, WASM & Komputasi Klien), konsep atau sintaks yang berfungsi untuk mengaktifkan memori bersama lintas thread browser dengan header isolasi lintas origin adalah",
            "options": [
              "Design Tokens (CSS Variables)",
              "CLS (Cumulative Layout Shift)",
              "SharedArrayBuffer & COOP/COEP",
              "Safe Update Flow"
            ],
            "a": 2,
            "explain": "SharedArrayBuffer & COOP/COEP digunakan untuk mengaktifkan memori bersama lintas thread browser dengan header isolasi lintas origin."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Web Workers, WASM & Komputasi Klien), konsep atau sintaks yang berfungsi untuk menjalankan model ML ringan langsung di perangkat pengguna (nol biaya server & 100% privat) adalah",
            "options": [
              "Lie-Fi Resilience",
              "Title & Meta Description Unik",
              "Manual Chunks Splitting",
              "On-Device Machine Learning"
            ],
            "a": 3,
            "explain": "On-Device Machine Learning digunakan untuk menjalankan model ML ringan langsung di perangkat pengguna (nol biaya server & 100% privat)."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Web Workers, WASM & Komputasi Klien), konsep atau sintaks yang berfungsi untuk menjadwalkan pekerjaan latar belakang non-kritis saat thread utama browser sedang senggang adalah",
            "options": [
              "Idle Callback (requestIdleCallback)",
              "Content Hashing (index-Ab12Cd.js)",
              "ISR (Incremental Static Regeneration)",
              "GPU-Composited Properties"
            ],
            "a": 0,
            "explain": "Idle Callback (requestIdleCallback) digunakan untuk menjadwalkan pekerjaan latar belakang non-kritis saat thread utama browser sedang senggang."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Offloading Heavy Compute` dalam topik Web Workers, WASM & Komputasi Klien (Blok Web)?",
            "options": [
              "memindahkan parsing besar, kompresi, atau simulasi kode ke Web Worker agar UI tak membeku",
              "menjalankan modul C/Rust/Zig berkecepatan mendekati native langsung di dalam browser",
              "menyambungkan ulang koneksi real-time yang putus secara bertahap dengan jitter",
              "memformat mata uang, angka, dan tanggal sesuai lokal pengguna secara native tanpa pustaka besar"
            ],
            "a": 0,
            "explain": "Offloading Heavy Compute berperan untuk memindahkan parsing besar, kompresi, atau simulasi kode ke Web Worker agar UI tak membeku."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `WebAssembly (WASM)` dalam topik Web Workers, WASM & Komputasi Klien (Blok Web)?",
            "options": [
              "mendeteksi dan menambal paket frontend rentan secara rutin di CI",
              "menjalankan modul C/Rust/Zig berkecepatan mendekati native langsung di dalam browser",
              "menggabungkan modul frontend lintas repositori pada runtime atau lapisan routing",
              "membandingkan heap snapshot untuk menemukan event listener atau timer yang lupa dibersihkan"
            ],
            "a": 1,
            "explain": "WebAssembly (WASM) berperan untuk menjalankan modul C/Rust/Zig berkecepatan mendekati native langsung di dalam browser."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `SharedArrayBuffer & COOP/COEP` dalam topik Web Workers, WASM & Komputasi Klien (Blok Web)?",
            "options": [
              "menganalisis flame chart JavaScript dan layout thrashing guna menghilangkan frame drop",
              "menjaga kebersihan arsitektur dan menghapus kode mati secara rutin",
              "mengaktifkan memori bersama lintas thread browser dengan header isolasi lintas origin",
              "mengatur tata letak, warna, tipografi, tema terang/malam, dan responsivitas layar"
            ],
            "a": 2,
            "explain": "SharedArrayBuffer & COOP/COEP berperan untuk mengaktifkan memori bersama lintas thread browser dengan header isolasi lintas origin."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `On-Device Machine Learning` dalam topik Web Workers, WASM & Komputasi Klien (Blok Web)?",
            "options": [
              "membangun kerangka semantik dokumen seperti judul, paragraf, formulir, dan navigasi",
              "memakai <button> dan <nav> asli alih-alih <div> agar keyboard dan screen reader bekerja alami",
              "memuat skrip ES modern secara otomatis deferred tanpa memblokir tampilan awal",
              "menjalankan model ML ringan langsung di perangkat pengguna (nol biaya server & 100% privat)"
            ],
            "a": 3,
            "explain": "On-Device Machine Learning berperan untuk menjalankan model ML ringan langsung di perangkat pengguna (nol biaya server & 100% privat)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Idle Callback (requestIdleCallback)` dalam topik Web Workers, WASM & Komputasi Klien (Blok Web)?",
            "options": [
              "menjadwalkan pekerjaan latar belakang non-kritis saat thread utama browser sedang senggang",
              "skrip tanpa defer/async yang menghentikan penguraian HTML sementara hingga selesai diunduh",
              "menghubungkan teks label dengan input agar area klik luas dan terbaca screen reader",
              "menyediakan deskripsi teks bermakna bagi pengguna pembaca layar dan saat gambar gagal muat"
            ],
            "a": 0,
            "explain": "Idle Callback (requestIdleCallback) berperan untuk menjadwalkan pekerjaan latar belakang non-kritis saat thread utama browser sedang senggang."
          }
        ]
      },
      {
        "id": "web-25",
        "level": "Advance",
        "title": "Jaringan Modern: WebRTC, WebSocket & QUIC",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Blok Web (Jaringan Modern: WebRTC, WebSocket & QUIC), konsep atau sintaks yang berfungsi untuk komunikasi real-time dua arah untuk chat, notifikasi langsung, dan kolaborasi adalah",
            "options": [
              "LCP (Largest Contentful Paint)",
              "Cache-First vs Network-First",
              "Jangan Simpan Rahasia di Frontend",
              "WebSocket Full-Duplex"
            ],
            "a": 3,
            "explain": "WebSocket Full-Duplex digunakan untuk komunikasi real-time dua arah untuk chat, notifikasi langsung, dan kolaborasi."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Jaringan Modern: WebRTC, WebSocket & QUIC), konsep atau sintaks yang berfungsi untuk transfer audio, video, dan data berlatensi ultra-rendah langsung antar browser adalah",
            "options": [
              "WebRTC Peer-to-Peer",
              "rel=\"noopener noreferrer\"",
              "Vite (Native ESM Dev + Rollup)",
              "SSG (Static Site Generation)"
            ],
            "a": 0,
            "explain": "WebRTC Peer-to-Peer digunakan untuk transfer audio, video, dan data berlatensi ultra-rendah langsung antar browser."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Jaringan Modern: WebRTC, WebSocket & QUIC), konsep atau sintaks yang berfungsi untuk mengurangi latensi koneksi ulang saat pengguna berpindah antara Wi-Fi dan seluler adalah",
            "options": [
              "SSR (Server-Side Rendering)",
              "HTTP/3 (QUIC)",
              "Visual & Accessibility Audit",
              "API Layer Abstraction"
            ],
            "a": 1,
            "explain": "HTTP/3 (QUIC) digunakan untuk mengurangi latensi koneksi ulang saat pengguna berpindah antara Wi-Fi dan seluler."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Jaringan Modern: WebRTC, WebSocket & QUIC), konsep atau sintaks yang berfungsi untuk menyambungkan ulang koneksi real-time yang putus secara bertahap dengan jitter adalah",
            "options": [
              "Hormat Reduced Motion",
              "Error Boundary",
              "Reconnection with Backoff",
              "Visual Consistency"
            ],
            "a": 2,
            "explain": "Reconnection with Backoff digunakan untuk menyambungkan ulang koneksi real-time yang putus secara bertahap dengan jitter."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Jaringan Modern: WebRTC, WebSocket & QUIC), konsep atau sintaks yang berfungsi untuk menyesuaikan kualitas media atau prefetch berdasarkan kondisi koneksi pengguna adalah",
            "options": [
              "A11y Built-In",
              "Idle Callback (requestIdleCallback)",
              "Subresource Integrity (SRI)",
              "Network Information API"
            ],
            "a": 3,
            "explain": "Network Information API digunakan untuk menyesuaikan kualitas media atau prefetch berdasarkan kondisi koneksi pengguna."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `WebSocket Full-Duplex` dalam topik Jaringan Modern: WebRTC, WebSocket & QUIC (Blok Web)?",
            "options": [
              "menjadikan aksesibilitas syarat rilis setara dengan fungsionalitas dan keamanan",
              "memastikan setiap rilis web terverifikasi otomatis dan mudah dipantau di produksi",
              "membangun fondasi HTML yang sudah berfungsi lalu memperkayanya dengan CSS dan JS",
              "komunikasi real-time dua arah untuk chat, notifikasi langsung, dan kolaborasi"
            ],
            "a": 3,
            "explain": "WebSocket Full-Duplex berperan untuk komunikasi real-time dua arah untuk chat, notifikasi langsung, dan kolaborasi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `WebRTC Peer-to-Peer` dalam topik Jaringan Modern: WebRTC, WebSocket & QUIC (Blok Web)?",
            "options": [
              "transfer audio, video, dan data berlatensi ultra-rendah langsung antar browser",
              "memisahkan struktur HTML, gaya CSS, dan logika JS agar kode mudah dirawat dan diuji",
              "tahapan browser mengubah HTML & CSS menjadi DOM, CSSOM, Render Tree, Layout, dan Paint",
              "mengatur ukuran font dan spasi mengalir mulus tanpa lonjakan kasar antar breakpoint"
            ],
            "a": 0,
            "explain": "WebRTC Peer-to-Peer berperan untuk transfer audio, video, dan data berlatensi ultra-rendah langsung antar browser."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `HTTP/3 (QUIC)` dalam topik Jaringan Modern: WebRTC, WebSocket & QUIC (Blok Web)?",
            "options": [
              "mengubah gaya komponen berdasarkan ukuran wadah induknya, bukan lebar seluruh jendela",
              "mengurangi latensi koneksi ulang saat pengguna berpindah antara Wi-Fi dan seluler",
              "memastikan rasio kontras teks minimal 4.5:1 di mode terang maupun mode malam",
              "rute sisi klien berbasis fragmen URL yang 100% aman di static hosting tanpa konfigurasi server"
            ],
            "a": 1,
            "explain": "HTTP/3 (QUIC) berperan untuk mengurangi latensi koneksi ulang saat pengguna berpindah antara Wi-Fi dan seluler."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Reconnection with Backoff` dalam topik Jaringan Modern: WebRTC, WebSocket & QUIC (Blok Web)?",
            "options": [
              "memperbarui tampilan secara dinamis di klien tanpa reload penuh memakai History/Hash API",
              "membedakan data cache dari API (butuh sinkronisasi) dari state tampilan lokal",
              "menyambungkan ulang koneksi real-time yang putus secara bertahap dengan jitter",
              "menyimpan warna, spasi, dan radius di :root agar tema terang dan malam mudah dikelola"
            ],
            "a": 2,
            "explain": "Reconnection with Backoff berperan untuk menyambungkan ulang koneksi real-time yang putus secara bertahap dengan jitter."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Network Information API` dalam topik Jaringan Modern: WebRTC, WebSocket & QUIC (Blok Web)?",
            "options": [
              "merangkai komponen fleksibel menggunakan children/slot ketimbang pewarisan kelas kaku",
              "mengukur responsivitas halaman terhadap klik dan ketikan pengguna — target ≤ 200 ms",
              "memasang batas waktu fetch cepat (mis. 2.5 detik) agar aplikasi tidak blank pada sinyal lemah",
              "menyesuaikan kualitas media atau prefetch berdasarkan kondisi koneksi pengguna"
            ],
            "a": 3,
            "explain": "Network Information API berperan untuk menyesuaikan kualitas media atau prefetch berdasarkan kondisi koneksi pengguna."
          }
        ]
      },
      {
        "id": "web-26",
        "level": "Advance",
        "title": "Keamanan Supply Chain & Audit Frontend",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Blok Web (Keamanan Supply Chain & Audit Frontend), konsep atau sintaks yang berfungsi untuk mengunci hash SHA dependensi di package-lock.json agar paket tak dapat disusupi saat install adalah",
            "options": [
              "Component Testing",
              "Spring Physics Motion",
              "Lockfile Integrity",
              "Click → Action → Store → Render"
            ],
            "a": 2,
            "explain": "Lockfile Integrity digunakan untuk mengunci hash SHA dependensi di package-lock.json agar paket tak dapat disusupi saat install."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Keamanan Supply Chain & Audit Frontend), konsep atau sintaks yang berfungsi untuk memverifikasi hash kriptografis skrip/CSS eksternal dari CDN sebelum dieksekusi browser adalah",
            "options": [
              "Streaming Data Rendering",
              "Primitive Components",
              "On-Device Machine Learning",
              "Subresource Integrity (SRI)"
            ],
            "a": 3,
            "explain": "Subresource Integrity (SRI) digunakan untuk memverifikasi hash kriptografis skrip/CSS eksternal dari CDN sebelum dieksekusi browser."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Keamanan Supply Chain & Audit Frontend), konsep atau sintaks yang berfungsi untuk menghindari paket pihak ketiga tak perlu demi memperkecil bundle dan permukaan serangan adalah",
            "options": [
              "Minimal Dependency Footprint",
              "SharedArrayBuffer & COOP/COEP",
              "Network Information API",
              "Message Catalog & Pluralization"
            ],
            "a": 0,
            "explain": "Minimal Dependency Footprint digunakan untuk menghindari paket pihak ketiga tak perlu demi memperkecil bundle dan permukaan serangan."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Keamanan Supply Chain & Audit Frontend), konsep atau sintaks yang berfungsi untuk mensanitasi HTML kiriman pengguna secara ketat bila fitur rich-text benar-benar diperlukan adalah",
            "options": [
              "Intl.NumberFormat & DateTimeFormat",
              "DOMPurify untuk Konten User",
              "Shared Design Tokens",
              "Feature Flag Kill Switch"
            ],
            "a": 1,
            "explain": "DOMPurify untuk Konten User digunakan untuk mensanitasi HTML kiriman pengguna secara ketat bila fitur rich-text benar-benar diperlukan."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Keamanan Supply Chain & Audit Frontend), konsep atau sintaks yang berfungsi untuk mendeteksi dan menambal paket frontend rentan secara rutin di CI adalah",
            "options": [
              "Memory Leak Snapshot",
              "HTML Semantik + CSS Tokens + JS Modular",
              "Automated Audit (npm audit/Dependabot)",
              "JavaScript (Interaktivitas)"
            ],
            "a": 2,
            "explain": "Automated Audit (npm audit/Dependabot) digunakan untuk mendeteksi dan menambal paket frontend rentan secara rutin di CI."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Lockfile Integrity` dalam topik Keamanan Supply Chain & Audit Frontend (Blok Web)?",
            "options": [
              "menampilkan pesan kesalahan tepat di bawah kolom terkait dengan warna kontras jelas",
              "setiap perpindahan halaman memuat dokumen HTML baru penuh dari server",
              "mengunci hash SHA dependensi di package-lock.json agar paket tak dapat disusupi saat install",
              "menyimpan data lintas halaman seperti sesi login, tema, dan progres belajar"
            ],
            "a": 2,
            "explain": "Lockfile Integrity berperan untuk mengunci hash SHA dependensi di package-lock.json agar paket tak dapat disusupi saat install."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Subresource Integrity (SRI)` dalam topik Keamanan Supply Chain & Audit Frontend (Blok Web)?",
            "options": [
              "memindahkan state bersama ke komponen induk terdekat agar beberapa anak tetap sinkron",
              "menghindari oper props melewati 5 lapisan komponen dengan memakai Context atau Store",
              "mengukur kecepatan elemen utama terbesar (hero/gambar) tampil — target sehat ≤ 2.5 detik",
              "memverifikasi hash kriptografis skrip/CSS eksternal dari CDN sebelum dieksekusi browser"
            ],
            "a": 3,
            "explain": "Subresource Integrity (SRI) berperan untuk memverifikasi hash kriptografis skrip/CSS eksternal dari CDN sebelum dieksekusi browser."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Minimal Dependency Footprint` dalam topik Keamanan Supply Chain & Audit Frontend (Blok Web)?",
            "options": [
              "menghindari paket pihak ketiga tak perlu demi memperkecil bundle dan permukaan serangan",
              "merancang kenyamanan layar sentuh (target sentuh ≥ 44px) terlebih dahulu lalu memperluas ke desktop",
              "skrip latar belakang yang mencegat permintaan jaringan untuk caching dan dukungan 100% offline",
              "mencegah tab baru (target=\"_blank\") mengakses window.opener halaman asal"
            ],
            "a": 0,
            "explain": "Minimal Dependency Footprint berperan untuk menghindari paket pihak ketiga tak perlu demi memperkecil bundle dan permukaan serangan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `DOMPurify untuk Konten User` dalam topik Keamanan Supply Chain & Audit Frontend (Blok Web)?",
            "options": [
              "header HTTP yang menentukan domain skrip, gaya, dan koneksi mana saja yang sah",
              "mensanitasi HTML kiriman pengguna secara ketat bila fitur rich-text benar-benar diperlukan",
              "menyediakan konteks semantik bagi mesin pencari untuk menampilkan rich snippets",
              "server menghasilkan HTML utuh per request untuk SEO kuat dan data selalu real-time"
            ],
            "a": 1,
            "explain": "DOMPurify untuk Konten User berperan untuk mensanitasi HTML kiriman pengguna secara ketat bila fitur rich-text benar-benar diperlukan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Automated Audit (npm audit/Dependabot)` dalam topik Keamanan Supply Chain & Audit Frontend (Blok Web)?",
            "options": [
              "browser merender UI memakai JS — cocok untuk dashboard interaktif dan PWA offline",
              "menguji alur nyata pengguna di browser sungguhan (klik, isi form, navigasi, responsif)",
              "mendeteksi dan menambal paket frontend rentan secara rutin di CI",
              "menonaktifkan gerakan besar otomatis bila pengguna mengaktifkan prefers-reduced-motion"
            ],
            "a": 2,
            "explain": "Automated Audit (npm audit/Dependabot) berperan untuk mendeteksi dan menambal paket frontend rentan secara rutin di CI."
          }
        ]
      },
      {
        "id": "web-27",
        "level": "Advance",
        "title": "Internasionalisasi (i18n) & Lokalisasi (l10n)",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Blok Web (Internasionalisasi (i18n) & Lokalisasi (l10n)), konsep atau sintaks yang berfungsi untuk memformat mata uang, angka, dan tanggal sesuai lokal pengguna secara native tanpa pustaka besar adalah",
            "options": [
              "HTTP/3 (QUIC)",
              "Intl.NumberFormat & DateTimeFormat",
              "Automated Audit (npm audit/Dependabot)",
              "Module Federation / Multi-Zones"
            ],
            "a": 1,
            "explain": "Intl.NumberFormat & DateTimeFormat digunakan untuk memformat mata uang, angka, dan tanggal sesuai lokal pengguna secara native tanpa pustaka besar."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Internasionalisasi (i18n) & Lokalisasi (l10n)), konsep atau sintaks yang berfungsi untuk memisahkan teks antarmuka ke kamus terjemahan dengan dukungan aturan bentuk jamak adalah",
            "options": [
              "Independent Team Ownership",
              "Performance Profiler DevTools",
              "Message Catalog & Pluralization",
              "Continuous Refactoring"
            ],
            "a": 2,
            "explain": "Message Catalog & Pluralization digunakan untuk memisahkan teks antarmuka ke kamus terjemahan dengan dukungan aturan bentuk jamak."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Internasionalisasi (i18n) & Lokalisasi (l10n)), konsep atau sintaks yang berfungsi untuk memakai properti logis CSS (margin-inline-start) agar tata letak otomatis mendukung bahasa kanan-ke-kiri adalah",
            "options": [
              "Offline-First Mindset",
              "HTML (Struktur)",
              "Semantic HTML untuk A11y",
              "RTL Layout Support (dir=\"rtl\")"
            ],
            "a": 3,
            "explain": "RTL Layout Support (dir=\"rtl\") digunakan untuk memakai properti logis CSS (margin-inline-start) agar tata letak otomatis mendukung bahasa kanan-ke-kiri."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Internasionalisasi (i18n) & Lokalisasi (l10n)), konsep atau sintaks yang berfungsi untuk hanya mengunduh kamus bahasa aktif agar ukuran bundle awal tetap ramping adalah",
            "options": [
              "Lazy Loading Locale Bundles",
              "Progressive Enhancement",
              "Parser-Blocking Script",
              "<label for=\"...\">"
            ],
            "a": 0,
            "explain": "Lazy Loading Locale Bundles digunakan untuk hanya mengunduh kamus bahasa aktif agar ukuran bundle awal tetap ramping."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Internasionalisasi (i18n) & Lokalisasi (l10n)), konsep atau sintaks yang berfungsi untuk memberi ruang fleksibel pada tombol dan kartu karena panjang teks berbeda tiap bahasa adalah",
            "options": [
              "Fluid Sizing (clamp)",
              "Cultural & Text Expansion",
              "Keyboard Navigation & Focus Ring",
              "History API (pushState)"
            ],
            "a": 1,
            "explain": "Cultural & Text Expansion digunakan untuk memberi ruang fleksibel pada tombol dan kartu karena panjang teks berbeda tiap bahasa."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Intl.NumberFormat & DateTimeFormat` dalam topik Internasionalisasi (i18n) & Lokalisasi (l10n) (Blok Web)?",
            "options": [
              "menunda pemuatan gambar di bawah lipatan layar demi mempercepat muat awal",
              "memformat mata uang, angka, dan tanggal sesuai lokal pengguna secara native tanpa pustaka besar",
              "serangan memanfaatkan cookie otomatis yang ditahan memakai atribut SameSite=Lax/Strict dan token CSRF",
              "mencegah penalti konten duplikat ketika satu halaman bisa diakses lewat beberapa parameter URL"
            ],
            "a": 1,
            "explain": "Intl.NumberFormat & DateTimeFormat berperan untuk memformat mata uang, angka, dan tanggal sesuai lokal pengguna secara native tanpa pustaka besar."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Message Catalog & Pluralization` dalam topik Internasionalisasi (i18n) & Lokalisasi (l10n) (Blok Web)?",
            "options": [
              "memandu crawler mesin pencari halaman mana yang boleh dan prioritas untuk diindeks",
              "membedakan konfigurasi URL API pengembangan lokal dari server produksi",
              "memisahkan teks antarmuka ke kamus terjemahan dengan dukungan aturan bentuk jamak",
              "menguji interaksi dan output tampilan komponen secara terisolasi"
            ],
            "a": 2,
            "explain": "Message Catalog & Pluralization berperan untuk memisahkan teks antarmuka ke kamus terjemahan dengan dukungan aturan bentuk jamak."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `RTL Layout Support (dir=\"rtl\")` dalam topik Internasionalisasi (i18n) & Lokalisasi (l10n) (Blok Web)?",
            "options": [
              "menguji fungsi logika murni (store, kalkulasi, validator) dengan cepat tanpa browser",
              "menjaga umpan balik klik/transisi cepat dan sigap tanpa membuat pengguna menunggu",
              "menampilkan potongan respons server secara progresif tanpa menunggu seluruh payload tuntas",
              "memakai properti logis CSS (margin-inline-start) agar tata letak otomatis mendukung bahasa kanan-ke-kiri"
            ],
            "a": 3,
            "explain": "RTL Layout Support (dir=\"rtl\") berperan untuk memakai properti logis CSS (margin-inline-start) agar tata letak otomatis mendukung bahasa kanan-ke-kiri."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Lazy Loading Locale Bundles` dalam topik Internasionalisasi (i18n) & Lokalisasi (l10n) (Blok Web)?",
            "options": [
              "hanya mengunduh kamus bahasa aktif agar ukuran bundle awal tetap ramping",
              "menampung aksi pengguna saat offline lalu mengirimkannya otomatis ketika koneksi pulih",
              "memetakan token warna berdasarkan fungsi agar pergantian tema berjalan otomatis",
              "mengaktifkan memori bersama lintas thread browser dengan header isolasi lintas origin"
            ],
            "a": 0,
            "explain": "Lazy Loading Locale Bundles berperan untuk hanya mengunduh kamus bahasa aktif agar ukuran bundle awal tetap ramping."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Cultural & Text Expansion` dalam topik Internasionalisasi (i18n) & Lokalisasi (l10n) (Blok Web)?",
            "options": [
              "menjalankan modul C/Rust/Zig berkecepatan mendekati native langsung di dalam browser",
              "memberi ruang fleksibel pada tombol dan kartu karena panjang teks berbeda tiap bahasa",
              "menyambungkan ulang koneksi real-time yang putus secara bertahap dengan jitter",
              "memformat mata uang, angka, dan tanggal sesuai lokal pengguna secara native tanpa pustaka besar"
            ],
            "a": 1,
            "explain": "Cultural & Text Expansion berperan untuk memberi ruang fleksibel pada tombol dan kartu karena panjang teks berbeda tiap bahasa."
          }
        ]
      },
      {
        "id": "web-28",
        "level": "Advance",
        "title": "Microfrontends & Skala Organisasi",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Blok Web (Microfrontends & Skala Organisasi), konsep atau sintaks yang berfungsi untuk memungkinkan beberapa tim mengembangkan dan merilis bagian aplikasi web secara otonom adalah",
            "options": [
              "Independent Team Ownership",
              "Keamanan XSS/CSRF/CSP",
              "Separation of Concerns",
              "Critical Rendering Path"
            ],
            "a": 0,
            "explain": "Independent Team Ownership digunakan untuk memungkinkan beberapa tim mengembangkan dan merilis bagian aplikasi web secara otonom."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Microfrontends & Skala Organisasi), konsep atau sintaks yang berfungsi untuk menggabungkan modul frontend lintas repositori pada runtime atau lapisan routing adalah",
            "options": [
              "TCP + TLS Handshake",
              "Module Federation / Multi-Zones",
              "Container Queries (@container)",
              "Kontras Warna WCAG AA"
            ],
            "a": 1,
            "explain": "Module Federation / Multi-Zones digunakan untuk menggabungkan modul frontend lintas repositori pada runtime atau lapisan routing."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Microfrontends & Skala Organisasi), konsep atau sintaks yang berfungsi untuk menjaga keseragaman visual lintas microfrontend tanpa mengikat versi framework secara kaku adalah",
            "options": [
              "Disable Submit Saat Loading",
              "SPA (Single-Page Application)",
              "Shared Design Tokens",
              "Server State vs UI State"
            ],
            "a": 2,
            "explain": "Shared Design Tokens digunakan untuk menjaga keseragaman visual lintas microfrontend tanpa mengikat versi framework secara kaku."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Microfrontends & Skala Organisasi), konsep atau sintaks yang berfungsi untuk berkomunikasi antar microfrontend lewat URL, CustomEvent, atau API minimal adalah",
            "options": [
              "Global Store (Store/Zustand/Redux)",
              "Composition over Inheritance",
              "INP (Interaction to Next Paint)",
              "Contract Boundaries"
            ],
            "a": 3,
            "explain": "Contract Boundaries digunakan untuk berkomunikasi antar microfrontend lewat URL, CustomEvent, atau API minimal."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Microfrontends & Skala Organisasi), konsep atau sintaks yang berfungsi untuk menghindari kompleksitas microfrontend pada tim kecil karena monorepo modular jauh lebih efisien adalah",
            "options": [
              "Kapan Monolith Frontend Lebih Baik",
              "LCP (Largest Contentful Paint)",
              "Cache-First vs Network-First",
              "Jangan Simpan Rahasia di Frontend"
            ],
            "a": 0,
            "explain": "Kapan Monolith Frontend Lebih Baik digunakan untuk menghindari kompleksitas microfrontend pada tim kecil karena monorepo modular jauh lebih efisien."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Independent Team Ownership` dalam topik Microfrontends & Skala Organisasi (Blok Web)?",
            "options": [
              "memungkinkan beberapa tim mengembangkan dan merilis bagian aplikasi web secara otonom",
              "memprioritaskan transform dan opacity agar animasi bebas jank dan tidak memicu reflow layout",
              "menampilkan hasil aksi cepat di UI sambil menyelaraskan konfirmasi akhir dari server",
              "memastikan setiap fitur melewati uji unit, build bersih, dan verifikasi tampilan sebelum rilis"
            ],
            "a": 0,
            "explain": "Independent Team Ownership berperan untuk memungkinkan beberapa tim mengembangkan dan merilis bagian aplikasi web secara otonom."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Module Federation / Multi-Zones` dalam topik Microfrontends & Skala Organisasi (Blok Web)?",
            "options": [
              "melacak error JavaScript produksi dan skor Core Web Vitals dari pengguna nyata",
              "menggabungkan modul frontend lintas repositori pada runtime atau lapisan routing",
              "memindahkan parsing besar, kompresi, atau simulasi kode ke Web Worker agar UI tak membeku",
              "mengurangi latensi koneksi ulang saat pengguna berpindah antara Wi-Fi dan seluler"
            ],
            "a": 1,
            "explain": "Module Federation / Multi-Zones berperan untuk menggabungkan modul frontend lintas repositori pada runtime atau lapisan routing."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Shared Design Tokens` dalam topik Microfrontends & Skala Organisasi (Blok Web)?",
            "options": [
              "transfer audio, video, dan data berlatensi ultra-rendah langsung antar browser",
              "mensanitasi HTML kiriman pengguna secara ketat bila fitur rich-text benar-benar diperlukan",
              "menjaga keseragaman visual lintas microfrontend tanpa mengikat versi framework secara kaku",
              "memungkinkan beberapa tim mengembangkan dan merilis bagian aplikasi web secara otonom"
            ],
            "a": 2,
            "explain": "Shared Design Tokens berperan untuk menjaga keseragaman visual lintas microfrontend tanpa mengikat versi framework secara kaku."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Contract Boundaries` dalam topik Microfrontends & Skala Organisasi (Blok Web)?",
            "options": [
              "memberi ruang fleksibel pada tombol dan kartu karena panjang teks berbeda tiap bahasa",
              "merekam urutan klik dan navigasi sebelum crash agar bug sulit direproduksi cepat teratasi",
              "merancang pengalaman tangguh yang tetap berfungsi nyaman meski jaringan tidak stabil",
              "berkomunikasi antar microfrontend lewat URL, CustomEvent, atau API minimal"
            ],
            "a": 3,
            "explain": "Contract Boundaries berperan untuk berkomunikasi antar microfrontend lewat URL, CustomEvent, atau API minimal."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Kapan Monolith Frontend Lebih Baik` dalam topik Microfrontends & Skala Organisasi (Blok Web)?",
            "options": [
              "menghindari kompleksitas microfrontend pada tim kecil karena monorepo modular jauh lebih efisien",
              "menjadikan aksesibilitas syarat rilis setara dengan fungsionalitas dan keamanan",
              "memastikan setiap rilis web terverifikasi otomatis dan mudah dipantau di produksi",
              "membangun fondasi HTML yang sudah berfungsi lalu memperkayanya dengan CSS dan JS"
            ],
            "a": 0,
            "explain": "Kapan Monolith Frontend Lebih Baik berperan untuk menghindari kompleksitas microfrontend pada tim kecil karena monorepo modular jauh lebih efisien."
          }
        ]
      },
      {
        "id": "web-29",
        "level": "Advance",
        "title": "Observabilitas & Debugging Produksi Web",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Blok Web (Observabilitas & Debugging Produksi Web), konsep atau sintaks yang berfungsi untuk mengunggah source map ke layanan error tracking tanpa mengekspos kode sumber mentah ke publik adalah",
            "options": [
              "prefers-reduced-motion",
              "Lifting State Up",
              "Props Drilling vs Context",
              "Source Maps Privat"
            ],
            "a": 3,
            "explain": "Source Maps Privat digunakan untuk mengunggah source map ke layanan error tracking tanpa mengekspos kode sumber mentah ke publik."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Observabilitas & Debugging Produksi Web), konsep atau sintaks yang berfungsi untuk merekam urutan klik dan navigasi sebelum crash agar bug sulit direproduksi cepat teratasi adalah",
            "options": [
              "Session Replay & Breadcrumbs",
              "Custom Hooks / Composables",
              "Mobile-First Responsive",
              "Service Worker"
            ],
            "a": 0,
            "explain": "Session Replay & Breadcrumbs digunakan untuk merekam urutan klik dan navigasi sebelum crash agar bug sulit direproduksi cepat teratasi."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Observabilitas & Debugging Produksi Web), konsep atau sintaks yang berfungsi untuk menganalisis flame chart JavaScript dan layout thrashing guna menghilangkan frame drop adalah",
            "options": [
              "Web App Manifest (manifest.json)",
              "Performance Profiler DevTools",
              "Content Security Policy (CSP)",
              "Structured Data (JSON-LD)"
            ],
            "a": 1,
            "explain": "Performance Profiler DevTools digunakan untuk menganalisis flame chart JavaScript dan layout thrashing guna menghilangkan frame drop."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Observabilitas & Debugging Produksi Web), konsep atau sintaks yang berfungsi untuk membandingkan heap snapshot untuk menemukan event listener atau timer yang lupa dibersihkan adalah",
            "options": [
              "Canonical URL",
              "CSR (Client-Side Rendering)",
              "Memory Leak Snapshot",
              "E2E Testing (Playwright)"
            ],
            "a": 2,
            "explain": "Memory Leak Snapshot digunakan untuk membandingkan heap snapshot untuk menemukan event listener atau timer yang lupa dibersihkan."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Observabilitas & Debugging Produksi Web), konsep atau sintaks yang berfungsi untuk mematikan fitur frontend bermasalah secara instan tanpa menunggu build ulang adalah",
            "options": [
              "Component Testing",
              "Spring Physics Motion",
              "Click → Action → Store → Render",
              "Feature Flag Kill Switch"
            ],
            "a": 3,
            "explain": "Feature Flag Kill Switch digunakan untuk mematikan fitur frontend bermasalah secara instan tanpa menunggu build ulang."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Source Maps Privat` dalam topik Observabilitas & Debugging Produksi Web (Blok Web)?",
            "options": [
              "memverifikasi hash kriptografis skrip/CSS eksternal dari CDN sebelum dieksekusi browser",
              "hanya mengunduh kamus bahasa aktif agar ukuran bundle awal tetap ramping",
              "menjadikan aksesibilitas syarat rilis setara dengan fungsionalitas dan keamanan",
              "mengunggah source map ke layanan error tracking tanpa mengekspos kode sumber mentah ke publik"
            ],
            "a": 3,
            "explain": "Source Maps Privat berperan untuk mengunggah source map ke layanan error tracking tanpa mengekspos kode sumber mentah ke publik."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Session Replay & Breadcrumbs` dalam topik Observabilitas & Debugging Produksi Web (Blok Web)?",
            "options": [
              "merekam urutan klik dan navigasi sebelum crash agar bug sulit direproduksi cepat teratasi",
              "menghindari kompleksitas microfrontend pada tim kecil karena monorepo modular jauh lebih efisien",
              "menetapkan batas ukuran bundle JS dan skor LCP yang ditegakkan otomatis di CI",
              "melindungi pengguna dan data aplikasi dari celah keamanan web paling umum"
            ],
            "a": 0,
            "explain": "Session Replay & Breadcrumbs berperan untuk merekam urutan klik dan navigasi sebelum crash agar bug sulit direproduksi cepat teratasi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Performance Profiler DevTools` dalam topik Observabilitas & Debugging Produksi Web (Blok Web)?",
            "options": [
              "membuat web bekerja andal layaknya aplikasi native bahkan saat jaringan buruk",
              "menganalisis flame chart JavaScript dan layout thrashing guna menghilangkan frame drop",
              "mesin browser yang mengurai HTML/CSS menjadi DOM + CSSOM lalu melukis piksel ke layar",
              "membangun koneksi jaringan aman HTTPS sebelum data HTML mulai dikirim"
            ],
            "a": 1,
            "explain": "Performance Profiler DevTools berperan untuk menganalisis flame chart JavaScript dan layout thrashing guna menghilangkan frame drop."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Memory Leak Snapshot` dalam topik Observabilitas & Debugging Produksi Web (Blok Web)?",
            "options": [
              "menerjemahkan nama domain ramah manusia menjadi alamat IP server tujuan",
              "menyesuaikan susunan kolom antara layar ponsel sempit dan monitor desktop lebar",
              "membandingkan heap snapshot untuk menemukan event listener atau timer yang lupa dibersihkan",
              "mencegah pengiriman formulir ganda akibat klik berulang saat jaringan lambat"
            ],
            "a": 2,
            "explain": "Memory Leak Snapshot berperan untuk membandingkan heap snapshot untuk menemukan event listener atau timer yang lupa dibersihkan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Feature Flag Kill Switch` dalam topik Observabilitas & Debugging Produksi Web (Blok Web)?",
            "options": [
              "menampilkan pesan kesalahan tepat di bawah kolom terkait dengan warna kontras jelas",
              "setiap perpindahan halaman memuat dokumen HTML baru penuh dari server",
              "menyimpan data lintas halaman seperti sesi login, tema, dan progres belajar",
              "mematikan fitur frontend bermasalah secara instan tanpa menunggu build ulang"
            ],
            "a": 3,
            "explain": "Feature Flag Kill Switch berperan untuk mematikan fitur frontend bermasalah secara instan tanpa menunggu build ulang."
          }
        ]
      },
      {
        "id": "web-30",
        "level": "Advance",
        "title": "Arsitektur Web Tahan Masa Depan",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Blok Web (Arsitektur Web Tahan Masa Depan), konsep atau sintaks yang berfungsi untuk mengutamakan API standar browser (fetch, URL, Web Crypto, CSS modern) agar kode awet lintas dekade adalah",
            "options": [
              "XSS (Cross-Site Scripting)",
              "robots.txt & sitemap.xml",
              "Web Standards First",
              "Environment Modes (.env)"
            ],
            "a": 2,
            "explain": "Web Standards First digunakan untuk mengutamakan API standar browser (fetch, URL, Web Crypto, CSS modern) agar kode awet lintas dekade."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Arsitektur Web Tahan Masa Depan), konsep atau sintaks yang berfungsi untuk menetapkan batas ukuran bundle JS dan skor LCP yang ditegakkan otomatis di CI adalah",
            "options": [
              "Minification & Compression",
              "Unit Testing",
              "Durasi Mikro-Interaksi (150–250ms)",
              "Performance Budget"
            ],
            "a": 3,
            "explain": "Performance Budget digunakan untuk menetapkan batas ukuran bundle JS dan skor LCP yang ditegakkan otomatis di CI."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Arsitektur Web Tahan Masa Depan), konsep atau sintaks yang berfungsi untuk menjadikan aksesibilitas syarat rilis setara dengan fungsionalitas dan keamanan adalah",
            "options": [
              "Accessible by Default",
              "Easing Alami (cubic-bezier)",
              "Offline Queue & Sync",
              "Token Semantik (--bg, --ink, --line)"
            ],
            "a": 0,
            "explain": "Accessible by Default digunakan untuk menjadikan aksesibilitas syarat rilis setara dengan fungsionalitas dan keamanan."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Arsitektur Web Tahan Masa Depan), konsep atau sintaks yang berfungsi untuk merancang pengalaman tangguh yang tetap berfungsi nyaman meski jaringan tidak stabil adalah",
            "options": [
              "Release Verification Loop",
              "Offline-First Mindset",
              "WebAssembly (WASM)",
              "Reconnection with Backoff"
            ],
            "a": 1,
            "explain": "Offline-First Mindset digunakan untuk merancang pengalaman tangguh yang tetap berfungsi nyaman meski jaringan tidak stabil."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Arsitektur Web Tahan Masa Depan), konsep atau sintaks yang berfungsi untuk menjaga kebersihan arsitektur dan menghapus kode mati secara rutin adalah",
            "options": [
              "HTTP/3 (QUIC)",
              "Automated Audit (npm audit/Dependabot)",
              "Continuous Refactoring",
              "Module Federation / Multi-Zones"
            ],
            "a": 2,
            "explain": "Continuous Refactoring digunakan untuk menjaga kebersihan arsitektur dan menghapus kode mati secara rutin."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Web Standards First` dalam topik Arsitektur Web Tahan Masa Depan (Blok Web)?",
            "options": [
              "menghidupkan logika klien, validasi input, manipulasi DOM, dan komunikasi API",
              "menjaga JS fokus pada pengelolaan state, event pengguna, dan pemanggilan data server",
              "mengutamakan API standar browser (fetch, URL, Web Crypto, CSS modern) agar kode awet lintas dekade",
              "menyusun tata letak baris dan kolom sekaligus seperti bento grid dan dashboard"
            ],
            "a": 2,
            "explain": "Web Standards First berperan untuk mengutamakan API standar browser (fetch, URL, Web Crypto, CSS modern) agar kode awet lintas dekade."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Performance Budget` dalam topik Arsitektur Web Tahan Masa Depan (Blok Web)?",
            "options": [
              "mengatur kesejajaran elemen sepanjang satu sumbu baris atau kolom secara fleksibel",
              "validasi klien memberi umpan balik instan; validasi server menjaga keamanan data mutlak",
              "menghormati pengaturan perangkat pengguna untuk mengurangi animasi berlebihan",
              "menetapkan batas ukuran bundle JS dan skor LCP yang ditegakkan otomatis di CI"
            ],
            "a": 3,
            "explain": "Performance Budget berperan untuk menetapkan batas ukuran bundle JS dan skor LCP yang ditegakkan otomatis di CI."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Accessible by Default` dalam topik Arsitektur Web Tahan Masa Depan (Blok Web)?",
            "options": [
              "menjadikan aksesibilitas syarat rilis setara dengan fungsionalitas dan keamanan",
              "memberi tahu status dinamis seperti toast notifikasi (role=\"status\") kepada teknologi bantu",
              "state privat untuk satu komponen seperti status buka/tutup dropdown atau isi input",
              "mengekstrak logika stateful berulang (seperti timer streak atau media query) agar tidak duplikat"
            ],
            "a": 0,
            "explain": "Accessible by Default berperan untuk menjadikan aksesibilitas syarat rilis setara dengan fungsionalitas dan keamanan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Offline-First Mindset` dalam topik Arsitektur Web Tahan Masa Depan (Blok Web)?",
            "options": [
              "memisahkan komponen tampilan murni dari logika pengambilan data atau store",
              "merancang pengalaman tangguh yang tetap berfungsi nyaman meski jaringan tidak stabil",
              "merancang tampilan jelas saat data kosong, sedang memuat, atau gagal diambil",
              "mendefinisikan nama, ikon, warna tema, dan mode standalone agar web bisa dipasang di HP"
            ],
            "a": 1,
            "explain": "Offline-First Mindset berperan untuk merancang pengalaman tangguh yang tetap berfungsi nyaman meski jaringan tidak stabil."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Continuous Refactoring` dalam topik Arsitektur Web Tahan Masa Depan (Blok Web)?",
            "options": [
              "menunda pemuatan gambar di bawah lipatan layar demi mempercepat muat awal",
              "serangan memanfaatkan cookie otomatis yang ditahan memakai atribut SameSite=Lax/Strict dan token CSRF",
              "menjaga kebersihan arsitektur dan menghapus kode mati secara rutin",
              "mencegah penalti konten duplikat ketika satu halaman bisa diakses lewat beberapa parameter URL"
            ],
            "a": 2,
            "explain": "Continuous Refactoring berperan untuk menjaga kebersihan arsitektur dan menghapus kode mati secara rutin."
          }
        ]
      },
      {
        "id": "web-31",
        "level": "Advance",
        "title": "Master Review Blok Web",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Blok Web (Master Review Blok Web), konsep atau sintaks yang berfungsi untuk fondasi aplikasi web modern yang aksesibel, cepat, dan mudah dirawat adalah",
            "options": [
              "Data Normalization",
              "HTML Semantik + CSS Tokens + JS Modular",
              "Observabilitas Klien (RUM)",
              "Offloading Heavy Compute"
            ],
            "a": 1,
            "explain": "HTML Semantik + CSS Tokens + JS Modular digunakan untuk fondasi aplikasi web modern yang aksesibel, cepat, dan mudah dirawat."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Master Review Blok Web), konsep atau sintaks yang berfungsi untuk menjaga muat awal cepat, respons interaksi sigap, dan tata letak bebas lompat adalah",
            "options": [
              "Documentation & Guidelines",
              "WebRTC Peer-to-Peer",
              "Core Web Vitals + Code Splitting",
              "DOMPurify untuk Konten User"
            ],
            "a": 2,
            "explain": "Core Web Vitals + Code Splitting digunakan untuk menjaga muat awal cepat, respons interaksi sigap, dan tata letak bebas lompat."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Master Review Blok Web), konsep atau sintaks yang berfungsi untuk membuat web bekerja andal layaknya aplikasi native bahkan saat jaringan buruk adalah",
            "options": [
              "Minimal Dependency Footprint",
              "Cultural & Text Expansion",
              "Session Replay & Breadcrumbs",
              "PWA + Service Worker + Lie-Fi"
            ],
            "a": 3,
            "explain": "PWA + Service Worker + Lie-Fi digunakan untuk membuat web bekerja andal layaknya aplikasi native bahkan saat jaringan buruk."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Master Review Blok Web), konsep atau sintaks yang berfungsi untuk melindungi pengguna dan data aplikasi dari celah keamanan web paling umum adalah",
            "options": [
              "Keamanan XSS/CSRF/CSP",
              "Source Maps Privat",
              "Accessible by Default",
              "Testing Piramida + Observabilitas"
            ],
            "a": 0,
            "explain": "Keamanan XSS/CSRF/CSP digunakan untuk melindungi pengguna dan data aplikasi dari celah keamanan web paling umum."
          },
          {
            "type": "mc",
            "q": "Pada Blok Web (Master Review Blok Web), konsep atau sintaks yang berfungsi untuk memastikan setiap rilis web terverifikasi otomatis dan mudah dipantau di produksi adalah",
            "options": [
              "Keamanan XSS/CSRF/CSP",
              "Testing Piramida + Observabilitas",
              "Separation of Concerns",
              "Critical Rendering Path"
            ],
            "a": 1,
            "explain": "Testing Piramida + Observabilitas digunakan untuk memastikan setiap rilis web terverifikasi otomatis dan mudah dipantau di produksi."
          }
        ]
      }
    ]
  }
];

export { CONTENT_WEB };
