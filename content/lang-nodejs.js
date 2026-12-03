/* CodeDuo — blok konten: topik "Node.js".
 * 1 topik (nodejs) × 31 pelajaran (10 Dasar, 10 Menengah, 11 Advance). Total 305 soal.
 * Engine di content.js (barrel) & app.js. Format tipe soal: mc | fill | arrange.
 * ESM murni: dipakai Vite (browser) & Node (test).
 */
'use strict';

const CONTENT_NODEJS = [
  {
    "id": "nodejs",
    "name": "Node.js",
    "icon": "🟢",
    "color": "#339933",
    "desc": "Runtime JavaScript server: event loop, fs, HTTP, streams, dan produksi",
    "lessons": [
      {
        "id": "nodejs-1",
        "level": "Dasar",
        "title": "Pengenalan Node.js & Runtime V8",
        "exercises": [
          {
            "type": "arrange",
            "q": "Susun urutan inisialisasi proyek Node.js baru dari awal:",
            "blocks": [
              "mkdir proyek-api && cd proyek-api",
              "npm init -y",
              "npm install express",
              "node index.js"
            ],
            "explain": "Buat folder, inisialisasi package.json, pasang paket, lalu jalankan aplikasi."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Pengenalan Node.js & Runtime V8), perintah atau konsep yang berfungsi untuk mesin JavaScript berkinerja tinggi milik Chrome yang mengeksekusi kode di Node.js adalah",
            "options": [
              "V8 Engine",
              "node:fs",
              "npx",
              "node --env-file=.env"
            ],
            "a": 0,
            "explain": "V8 Engine digunakan untuk mesin JavaScript berkinerja tinggi milik Chrome yang mengeksekusi kode di Node.js."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Pengenalan Node.js & Runtime V8), perintah atau konsep yang berfungsi untuk pustaka C lintas platform yang menangani event loop dan I/O non-blocking di Node.js adalah",
            "options": [
              "npm run",
              "libuv",
              "process.env",
              "setImmediate()"
            ],
            "a": 1,
            "explain": "libuv digunakan untuk pustaka C lintas platform yang menangani event loop dan I/O non-blocking di Node.js."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Pengenalan Node.js & Runtime V8), perintah atau konsep yang berfungsi untuk menjalankan berkas JavaScript langsung dari terminal menggunakan runtime Node.js adalah",
            "options": [
              "process.nextTick()",
              "server.listen(port)",
              "node index.js",
              "fs.createReadStream()"
            ],
            "a": 2,
            "explain": "node index.js digunakan untuk menjalankan berkas JavaScript langsung dari terminal menggunakan runtime Node.js."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Pengenalan Node.js & Runtime V8), perintah atau konsep yang berfungsi untuk memproses banyak permintaan jaringan serentak tanpa menunggu operasi disk selesai adalah",
            "options": [
              "Uint8Array",
              "emitter.emit()",
              "res.ok",
              "Non-Blocking I/O"
            ],
            "a": 3,
            "explain": "Non-Blocking I/O digunakan untuk memproses banyak permintaan jaringan serentak tanpa menunggu operasi disk selesai."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Pengenalan Node.js & Runtime V8), perintah atau konsep yang berfungsi untuk menghidupkan ulang proses Node.js otomatis setiap kali berkas sumber berubah adalah",
            "options": [
              "node --watch",
              "Undici",
              "JSON Body Limit",
              "node:assert/strict"
            ],
            "a": 0,
            "explain": "node --watch digunakan untuk menghidupkan ulang proses Node.js otomatis setiap kali berkas sumber berubah."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `V8 Engine` pada topik Pengenalan Node.js & Runtime V8 di Node.js?",
            "options": [
              "mesin JavaScript berkinerja tinggi milik Chrome yang mengeksekusi kode di Node.js",
              "menjamin sekumpulan operasi tulis berhasil semua (COMMIT) atau batal semua (ROLLBACK)",
              "mengirim pesan real-time hanya ke grup klien tertentu yang berlangganan topik sama",
              "mengetahui jumlah core CPU tersedia secara akurat untuk menentukan jumlah worker"
            ],
            "a": 0,
            "explain": "V8 Engine berperan untuk mesin JavaScript berkinerja tinggi milik Chrome yang mengeksekusi kode di Node.js."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `libuv` pada topik Pengenalan Node.js & Runtime V8 di Node.js?",
            "options": [
              "menjalankan beberapa proses worker Node.js yang berbagi port server sama lintas core CPU",
              "pustaka C lintas platform yang menangani event loop dan I/O non-blocking di Node.js",
              "sumber memory leak klasik ketika data terus dimasukkan ke objek global tanpa batas atau TTL",
              "penerusan metadata request otomatis ke logger dan klien HTTP keluar"
            ],
            "a": 1,
            "explain": "libuv berperan untuk pustaka C lintas platform yang menangani event loop dan I/O non-blocking di Node.js."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Node.js berikut agar dapat menjalankan berkas JavaScript langsung dari terminal menggunakan runtime Node.js:",
            "code": "___ server.js",
            "accept": [
              "node"
            ],
            "explain": "Gunakan node untuk menjalankan berkas JavaScript langsung dari terminal menggunakan runtime Node.js."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Non-Blocking I/O` pada topik Pengenalan Node.js & Runtime V8 di Node.js?",
            "options": [
              "memperkecil ukuran respons teks/JSON sebelum dikirim melalui jaringan",
              "menyalin dalam (deep clone) objek kompleks secara native tanpa trik JSON.stringify",
              "standar terbuka untuk mengumpulkan trace, metrik, dan log terdistribusi dari layanan Node.js",
              "memproses banyak permintaan jaringan serentak tanpa menunggu operasi disk selesai"
            ],
            "a": 3,
            "explain": "Non-Blocking I/O berperan untuk memproses banyak permintaan jaringan serentak tanpa menunggu operasi disk selesai."
          }
        ]
      },
      {
        "id": "nodejs-2",
        "level": "Dasar",
        "title": "Modul: CommonJS vs ESM",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Node.js (Modul: CommonJS vs ESM), perintah atau konsep yang berfungsi untuk mengaktifkan sintaks import/export standar ESM di package.json adalah",
            "options": [
              "res.writeHead(200, ...)",
              "Buffer.alloc()",
              "emitter.on()",
              "\"type\": \"module\""
            ],
            "a": 3,
            "explain": "\"type\": \"module\" digunakan untuk mengaktifkan sintaks import/export standar ESM di package.json."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Modul: CommonJS vs ESM), perintah atau konsep yang berfungsi untuk memuat modul secara sinkron pada sistem modul klasik CommonJS adalah",
            "options": [
              "require()",
              "for await (const chunk of stream)",
              "AbortSignal.timeout()",
              "Rate Limiting"
            ],
            "a": 0,
            "explain": "require() digunakan untuk memuat modul secara sinkron pada sistem modul klasik CommonJS."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Modul: CommonJS vs ESM), perintah atau konsep yang berfungsi untuk awalan protokol node: untuk mengimpor modul inti bawaan secara eksplisit dan aman adalah",
            "options": [
              "CORS Header",
              "node:fs",
              "Promise.allSettled()",
              "crypto.scrypt()"
            ],
            "a": 1,
            "explain": "node:fs digunakan untuk awalan protokol node: untuk mengimpor modul inti bawaan secara eksplisit dan aman."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Modul: CommonJS vs ESM), perintah atau konsep yang berfungsi untuk mengekspor fungsi atau objek dari berkas CommonJS agar bisa dipakai file lain adalah",
            "options": [
              "crypto.randomUUID()",
              "fork()",
              "module.exports",
              "Thread Pool (UV_THREADPOOL_SIZE)"
            ],
            "a": 2,
            "explain": "module.exports digunakan untuk mengekspor fungsi atau objek dari berkas CommonJS agar bisa dipakai file lain."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Modul: CommonJS vs ESM), perintah atau konsep yang berfungsi untuk mendapatkan URL absolut berkas modul ESM yang sedang dieksekusi adalah",
            "options": [
              "SharedArrayBuffer",
              "Full-Duplex Connection",
              "Request Correlation ID",
              "import.meta.url"
            ],
            "a": 3,
            "explain": "import.meta.url digunakan untuk mendapatkan URL absolut berkas modul ESM yang sedang dieksekusi."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Node.js berikut agar dapat mengaktifkan sintaks import/export standar ESM di package.json:",
            "code": "{\n  \"type\": \"___\"\n}",
            "accept": [
              "module"
            ],
            "explain": "Gunakan module untuk mengaktifkan sintaks import/export standar ESM di package.json."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Node.js berikut agar dapat memuat modul secara sinkron pada sistem modul klasik CommonJS:",
            "code": "const fs = ___(\"node:fs\");",
            "accept": [
              "require"
            ],
            "explain": "Gunakan require untuk memuat modul secara sinkron pada sistem modul klasik CommonJS."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Node.js berikut agar dapat awalan protokol node: untuk mengimpor modul inti bawaan secara eksplisit dan aman:",
            "code": "import fs from \"___:fs/promises\";",
            "accept": [
              "node"
            ],
            "explain": "Gunakan node untuk awalan protokol node: untuk mengimpor modul inti bawaan secara eksplisit dan aman."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `module.exports` pada topik Modul: CommonJS vs ESM di Node.js?",
            "options": [
              "menjalankan berkas JavaScript langsung dari terminal menggunakan runtime Node.js",
              "mendapatkan URL absolut berkas modul ESM yang sedang dieksekusi",
              "mengekspor fungsi atau objek dari berkas CommonJS agar bisa dipakai file lain",
              "menggabungkan segmen jalur direktori secara aman lintas Windows dan Linux"
            ],
            "a": 2,
            "explain": "module.exports berperan untuk mengekspor fungsi atau objek dari berkas CommonJS agar bisa dipakai file lain."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `import.meta.url` pada topik Modul: CommonJS vs ESM di Node.js?",
            "options": [
              "API sistem berkas modern berbasis Promise yang bersih dipakai bersama async/await",
              "array berisi argumen baris perintah yang diteruskan saat menjalankan skrip Node.js",
              "tumpukan eksekusi fungsi JavaScript tunggal yang memproses kode sinkron",
              "mendapatkan URL absolut berkas modul ESM yang sedang dieksekusi"
            ],
            "a": 3,
            "explain": "import.meta.url berperan untuk mendapatkan URL absolut berkas modul ESM yang sedang dieksekusi."
          }
        ]
      },
      {
        "id": "nodejs-3",
        "level": "Dasar",
        "title": "NPM & Manajemen package.json",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Node.js (NPM & Manajemen package.json), perintah atau konsep yang berfungsi untuk memasang dependensi secara bersih dan persis sesuai package-lock.json untuk CI/produksi adalah",
            "options": [
              "Operational Error",
              "beforeEach()",
              "npm ci",
              "execFile()"
            ],
            "a": 2,
            "explain": "npm ci digunakan untuk memasang dependensi secara bersih dan persis sesuai package-lock.json untuk CI/produksi."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (NPM & Manajemen package.json), perintah atau konsep yang berfungsi untuk mengunci pohon versi pasti seluruh dependensi agar build identik di semua mesin adalah",
            "options": [
              "spawn()",
              "workerData",
              "Query Timeout",
              "package-lock.json"
            ],
            "a": 3,
            "explain": "package-lock.json digunakan untuk mengunci pohon versi pasti seluruh dependensi agar build identik di semua mesin."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (NPM & Manajemen package.json), perintah atau konsep yang berfungsi untuk daftar paket yang hanya dibutuhkan saat pengembangan dan pengujian (mis. linter/bundler) adalah",
            "options": [
              "devDependencies",
              "pool.end()",
              "Structured JSON Logging",
              "cluster.isPrimary"
            ],
            "a": 0,
            "explain": "devDependencies digunakan untuk daftar paket yang hanya dibutuhkan saat pengembangan dan pengujian (mis. linter/bundler)."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (NPM & Manajemen package.json), perintah atau konsep yang berfungsi untuk menjalankan skrip kustom yang didefinisikan pada bagian scripts di package.json adalah",
            "options": [
              "os.availableParallelism()",
              "npm run",
              "WeakMap / WeakRef",
              "Prototype Pollution"
            ],
            "a": 1,
            "explain": "npm run digunakan untuk menjalankan skrip kustom yang didefinisikan pada bagian scripts di package.json."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (NPM & Manajemen package.json), perintah atau konsep yang berfungsi untuk menjalankan paket CLI dari node_modules atau sementara tanpa instalasi global adalah",
            "options": [
              "Context Propagation",
              "server.close()",
              "npx",
              "Event Loop Lag Monitoring"
            ],
            "a": 2,
            "explain": "npx digunakan untuk menjalankan paket CLI dari node_modules atau sementara tanpa instalasi global."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Node.js berikut agar dapat memasang dependensi secara bersih dan persis sesuai package-lock.json untuk CI/produksi:",
            "code": "npm ___",
            "accept": [
              "ci"
            ],
            "explain": "Gunakan ci untuk memasang dependensi secara bersih dan persis sesuai package-lock.json untuk CI/produksi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `package-lock.json` pada topik NPM & Manajemen package.json di Node.js?",
            "options": [
              "awalan protokol node: untuk mengimpor modul inti bawaan secara eksplisit dan aman",
              "menjalankan paket CLI dari node_modules atau sementara tanpa instalasi global",
              "memuat berkas .env secara native di Node.js 20+ tanpa pustaka dotenv tambahan",
              "mengunci pohon versi pasti seluruh dependensi agar build identik di semua mesin"
            ],
            "a": 3,
            "explain": "package-lock.json berperan untuk mengunci pohon versi pasti seluruh dependensi agar build identik di semua mesin."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `devDependencies` pada topik NPM & Manajemen package.json di Node.js?",
            "options": [
              "daftar paket yang hanya dibutuhkan saat pengembangan dan pengujian (mis. linter/bundler)",
              "membaca variabel lingkungan seperti PORT dan rahasia API saat runtime",
              "menjalankan callback pada fase check event loop tepat setelah operasi I/O poll",
              "mengurai pathname dan query parameter permintaan HTTP secara aman"
            ],
            "a": 0,
            "explain": "devDependencies berperan untuk daftar paket yang hanya dibutuhkan saat pengembangan dan pengujian (mis. linter/bundler)."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Node.js berikut agar dapat menjalankan skrip kustom yang didefinisikan pada bagian scripts di package.json:",
            "code": "npm ___ build",
            "accept": [
              "run"
            ],
            "explain": "Gunakan run untuk menjalankan skrip kustom yang didefinisikan pada bagian scripts di package.json."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `npx` pada topik NPM & Manajemen package.json di Node.js?",
            "options": [
              "memicu sebuah event bernama sekaligus meneruskan data payload ke seluruh listener",
              "properti boolean yang bernilai true hanya saat kode status HTTP berada di rentang 200–299",
              "menjalankan paket CLI dari node_modules atau sementara tanpa instalasi global",
              "menangkap Promise yang ditolak di dalam fungsi async agar tidak menjadi unhandled rejection"
            ],
            "a": 2,
            "explain": "npx berperan untuk menjalankan paket CLI dari node_modules atau sementara tanpa instalasi global."
          }
        ]
      },
      {
        "id": "nodejs-4",
        "level": "Dasar",
        "title": "Modul Path & Sistem Berkas (fs)",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Node.js (Modul Path & Sistem Berkas (fs)), perintah atau konsep yang berfungsi untuk API sistem berkas modern berbasis Promise yang bersih dipakai bersama async/await adalah",
            "options": [
              "Server-Sent Events (SSE)",
              "fs/promises",
              "node:cluster",
              "Unbounded Map/Cache"
            ],
            "a": 1,
            "explain": "fs/promises digunakan untuk API sistem berkas modern berbasis Promise yang bersih dipakai bersama async/await."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Modul Path & Sistem Berkas (fs)), perintah atau konsep yang berfungsi untuk menggabungkan segmen jalur direktori secara aman lintas Windows dan Linux adalah",
            "options": [
              "process.memoryUsage()",
              "Distributed Tracing",
              "path.join()",
              "process.on(\"SIGTERM\")"
            ],
            "a": 2,
            "explain": "path.join() digunakan untuk menggabungkan segmen jalur direktori secara aman lintas Windows dan Linux."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Modul Path & Sistem Berkas (fs)), perintah atau konsep yang berfungsi untuk membaca seluruh isi berkas secara asinkron tanpa memblokir event loop adalah",
            "options": [
              "Permission Model (--permission)",
              "HTTP Compression (Brotli/Gzip)",
              "structuredClone()",
              "fs.readFile()"
            ],
            "a": 3,
            "explain": "fs.readFile() digunakan untuk membaca seluruh isi berkas secara asinkron tanpa memblokir event loop."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Modul Path & Sistem Berkas (fs)), perintah atau konsep yang berfungsi untuk membuat folder bertingkat otomatis tanpa galat jika folder sudah ada adalah",
            "options": [
              "fs.mkdir(..., { recursive: true })",
              "TextDecoderStream",
              "Dual Package (exports)",
              "Reverse Proxy (Nginx/Caddy)"
            ],
            "a": 0,
            "explain": "fs.mkdir(..., { recursive: true }) digunakan untuk membuat folder bertingkat otomatis tanpa galat jika folder sudah ada."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Modul Path & Sistem Berkas (fs)), perintah atau konsep yang berfungsi untuk mengubah urutan segmen jalur relatif menjadi jalur absolut lengkap adalah",
            "options": [
              "NODE_ENV=production",
              "path.resolve()",
              "SIGTERM + server.close()",
              "\"type\": \"module\""
            ],
            "a": 1,
            "explain": "path.resolve() digunakan untuk mengubah urutan segmen jalur relatif menjadi jalur absolut lengkap."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Node.js berikut agar dapat API sistem berkas modern berbasis Promise yang bersih dipakai bersama async/await:",
            "code": "import { readFile } from \"node:___/promises\";",
            "accept": [
              "fs"
            ],
            "explain": "Gunakan fs untuk API sistem berkas modern berbasis Promise yang bersih dipakai bersama async/await."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Node.js berikut agar dapat menggabungkan segmen jalur direktori secara aman lintas Windows dan Linux:",
            "code": "const file = path.___(dir, \"data.json\");",
            "accept": [
              "join"
            ],
            "explain": "Gunakan join untuk menggabungkan segmen jalur direktori secara aman lintas Windows dan Linux."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Node.js berikut agar dapat membaca seluruh isi berkas secara asinkron tanpa memblokir event loop:",
            "code": "const teks = await ___(filePath, \"utf8\");",
            "accept": [
              "readFile"
            ],
            "explain": "Gunakan readFile untuk membaca seluruh isi berkas secara asinkron tanpa memblokir event loop."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `fs.mkdir(..., { recursive: true })` pada topik Modul Path & Sistem Berkas (fs) di Node.js?",
            "options": [
              "membuat folder bertingkat otomatis tanpa galat jika folder sudah ada",
              "menjalankan banyak tugas paralel dan tetap mengembalikan status tiap tugas meski sebagian gagal",
              "fungsi hash kata sandi lambat yang tahan serangan brute-force GPU",
              "celah keamanan fatal saat memasukkan input pengguna mentah ke string perintah exec()"
            ],
            "a": 0,
            "explain": "fs.mkdir(..., { recursive: true }) berperan untuk membuat folder bertingkat otomatis tanpa galat jika folder sudah ada."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `path.resolve()` pada topik Modul Path & Sistem Berkas (fs) di Node.js?",
            "options": [
              "meluncurkan proses Node.js anak baru yang dilengkapi kanal komunikasi IPC bawaan",
              "mengubah urutan segmen jalur relatif menjadi jalur absolut lengkap",
              "kumpulan thread libuv (default 4) untuk operasi fs, dns, dan crypto asinkron",
              "proses peningkatan koneksi HTTP 101 Switching Protocols menjadi koneksi WebSocket"
            ],
            "a": 1,
            "explain": "path.resolve() berperan untuk mengubah urutan segmen jalur relatif menjadi jalur absolut lengkap."
          }
        ]
      },
      {
        "id": "nodejs-5",
        "level": "Dasar",
        "title": "Objek process & Environment",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Node.js (Objek process & Environment), perintah atau konsep yang berfungsi untuk membaca variabel lingkungan seperti PORT dan rahasia API saat runtime adalah",
            "options": [
              "process.env",
              "Readiness Probe",
              "Readable.toWeb()",
              "tsconfig moduleResolution: NodeNext"
            ],
            "a": 0,
            "explain": "process.env digunakan untuk membaca variabel lingkungan seperti PORT dan rahasia API saat runtime."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Objek process & Environment), perintah atau konsep yang berfungsi untuk memuat berkas .env secara native di Node.js 20+ tanpa pustaka dotenv tambahan adalah",
            "options": [
              "Source Maps (--enable-source-maps)",
              "node --env-file=.env",
              "Histogram Latensi (p95/p99)",
              "AsyncLocalStorage + Structured Logs"
            ],
            "a": 1,
            "explain": "node --env-file=.env digunakan untuk memuat berkas .env secara native di Node.js 20+ tanpa pustaka dotenv tambahan."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Objek process & Environment), perintah atau konsep yang berfungsi untuk array berisi argumen baris perintah yang diteruskan saat menjalankan skrip Node.js adalah",
            "options": [
              "Event Loop + Worker Threads",
              "Non-Blocking I/O",
              "process.argv",
              "npm ci"
            ],
            "a": 2,
            "explain": "process.argv digunakan untuk array berisi argumen baris perintah yang diteruskan saat menjalankan skrip Node.js."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Objek process & Environment), perintah atau konsep yang berfungsi untuk menghentikan proses Node.js dengan kode status galat non-nol adalah",
            "options": [
              "import.meta.url",
              "path.join()",
              "http.createServer()",
              "process.exit(1)"
            ],
            "a": 3,
            "explain": "process.exit(1) digunakan untuk menghentikan proses Node.js dengan kode status galat non-nol."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Objek process & Environment), perintah atau konsep yang berfungsi untuk mengembalikan direktori kerja aktif tempat perintah node dijalankan adalah",
            "options": [
              "process.cwd()",
              "process.argv",
              "Call Stack",
              "buf.toString(\"base64\")"
            ],
            "a": 0,
            "explain": "process.cwd() digunakan untuk mengembalikan direktori kerja aktif tempat perintah node dijalankan."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Node.js berikut agar dapat membaca variabel lingkungan seperti PORT dan rahasia API saat runtime:",
            "code": "const port = ___.env.PORT || 3000;",
            "accept": [
              "process"
            ],
            "explain": "Gunakan process untuk membaca variabel lingkungan seperti PORT dan rahasia API saat runtime."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Node.js berikut agar dapat memuat berkas .env secara native di Node.js 20+ tanpa pustaka dotenv tambahan:",
            "code": "node ___=.env app.js",
            "accept": [
              "--env-file"
            ],
            "explain": "Gunakan --env-file untuk memuat berkas .env secara native di Node.js 20+ tanpa pustaka dotenv tambahan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `process.argv` pada topik Objek process & Environment di Node.js?",
            "options": [
              "data awal yang dikirimkan dari thread utama saat instansiasi Worker baru",
              "membatasi durasi maksimum query agar satu query lambat tidak menghabiskan seluruh pool",
              "array berisi argumen baris perintah yang diteruskan saat menjalankan skrip Node.js",
              "membuka protokol debugger Chrome DevTools untuk breakpoint dan inspeksi memori"
            ],
            "a": 2,
            "explain": "process.argv berperan untuk array berisi argumen baris perintah yang diteruskan saat menjalankan skrip Node.js."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Node.js berikut agar dapat menghentikan proses Node.js dengan kode status galat non-nol:",
            "code": "process.___(1);",
            "accept": [
              "exit"
            ],
            "explain": "Gunakan exit untuk menghentikan proses Node.js dengan kode status galat non-nol."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `process.cwd()` pada topik Objek process & Environment di Node.js?",
            "options": [
              "mengembalikan direktori kerja aktif tempat perintah node dijalankan",
              "menyimpan referensi objek tanpa menghalangi Garbage Collector membersihkannya",
              "serangan manipulasi __proto__ lewat merge objek tak tersaring yang merusak logika aplikasi",
              "sinyal interupsi yang dikirim saat pengembang menekan Ctrl+C di terminal"
            ],
            "a": 0,
            "explain": "process.cwd() berperan untuk mengembalikan direktori kerja aktif tempat perintah node dijalankan."
          }
        ]
      },
      {
        "id": "nodejs-6",
        "level": "Dasar",
        "title": "Event Loop & Antrean Tugas",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Node.js (Event Loop & Antrean Tugas), perintah atau konsep yang berfungsi untuk antrean prioritas tinggi (Promise.then, queueMicrotask) yang dijalankan sebelum fase timer berikutnya adalah",
            "options": [
              "libuv",
              "module.exports",
              "fs/promises",
              "Microtask Queue"
            ],
            "a": 3,
            "explain": "Microtask Queue digunakan untuk antrean prioritas tinggi (Promise.then, queueMicrotask) yang dijalankan sebelum fase timer berikutnya."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Event Loop & Antrean Tugas), perintah atau konsep yang berfungsi untuk menjadwalkan callback tepat setelah operasi sinkron saat ini sebelum microtask lainnya adalah",
            "options": [
              "process.nextTick()",
              "npx",
              "node --env-file=.env",
              "Event Loop Blocking"
            ],
            "a": 0,
            "explain": "process.nextTick() digunakan untuk menjadwalkan callback tepat setelah operasi sinkron saat ini sebelum microtask lainnya."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Event Loop & Antrean Tugas), perintah atau konsep yang berfungsi untuk menjalankan callback pada fase check event loop tepat setelah operasi I/O poll adalah",
            "options": [
              "new URL(req.url, base)",
              "setImmediate()",
              "stream.pipeline()",
              "Event \"error\" tak ditangani"
            ],
            "a": 1,
            "explain": "setImmediate() digunakan untuk menjalankan callback pada fase check event loop tepat setelah operasi I/O poll."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Event Loop & Antrean Tugas), perintah atau konsep yang berfungsi untuk kondisi ketika komputasi sinkron berat membuat seluruh permintaan klien lain tertahan adalah",
            "options": [
              "fs.createReadStream()",
              "emitter.once()",
              "Event Loop Blocking",
              "FormData & Blob"
            ],
            "a": 2,
            "explain": "Event Loop Blocking digunakan untuk kondisi ketika komputasi sinkron berat membuat seluruh permintaan klien lain tertahan."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Event Loop & Antrean Tugas), perintah atau konsep yang berfungsi untuk tumpukan eksekusi fungsi JavaScript tunggal yang memproses kode sinkron adalah",
            "options": [
              "res.ok",
              "try / catch async",
              "describe() & it()",
              "Call Stack"
            ],
            "a": 3,
            "explain": "Call Stack digunakan untuk tumpukan eksekusi fungsi JavaScript tunggal yang memproses kode sinkron."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Microtask Queue` pada topik Event Loop & Antrean Tugas di Node.js?",
            "options": [
              "menjamin sekumpulan operasi tulis berhasil semua (COMMIT) atau batal semua (ROLLBACK)",
              "mengirim pesan real-time hanya ke grup klien tertentu yang berlangganan topik sama",
              "mengetahui jumlah core CPU tersedia secara akurat untuk menentukan jumlah worker",
              "antrean prioritas tinggi (Promise.then, queueMicrotask) yang dijalankan sebelum fase timer berikutnya"
            ],
            "a": 3,
            "explain": "Microtask Queue berperan untuk antrean prioritas tinggi (Promise.then, queueMicrotask) yang dijalankan sebelum fase timer berikutnya."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `process.nextTick()` pada topik Event Loop & Antrean Tugas di Node.js?",
            "options": [
              "menjadwalkan callback tepat setelah operasi sinkron saat ini sebelum microtask lainnya",
              "menjalankan beberapa proses worker Node.js yang berbagi port server sama lintas core CPU",
              "sumber memory leak klasik ketika data terus dimasukkan ke objek global tanpa batas atau TTL",
              "penerusan metadata request otomatis ke logger dan klien HTTP keluar"
            ],
            "a": 0,
            "explain": "process.nextTick() berperan untuk menjadwalkan callback tepat setelah operasi sinkron saat ini sebelum microtask lainnya."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `setImmediate()` pada topik Event Loop & Antrean Tugas di Node.js?",
            "options": [
              "melacak latensi satu permintaan melintasi banyak layanan memakai traceId dari konteks",
              "menjalankan callback pada fase check event loop tepat setelah operasi I/O poll",
              "menangkap sinyal penghentian dari Docker/Kubernetes untuk menutup server dengan bersih",
              "menghemat bandwidth dengan membiarkan klien memakai cache saat sumber daya belum berubah"
            ],
            "a": 1,
            "explain": "setImmediate() berperan untuk menjalankan callback pada fase check event loop tepat setelah operasi I/O poll."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Event Loop Blocking` pada topik Event Loop & Antrean Tugas di Node.js?",
            "options": [
              "memperkecil ukuran respons teks/JSON sebelum dikirim melalui jaringan",
              "menyalin dalam (deep clone) objek kompleks secara native tanpa trik JSON.stringify",
              "kondisi ketika komputasi sinkron berat membuat seluruh permintaan klien lain tertahan",
              "standar terbuka untuk mengumpulkan trace, metrik, dan log terdistribusi dari layanan Node.js"
            ],
            "a": 2,
            "explain": "Event Loop Blocking berperan untuk kondisi ketika komputasi sinkron berat membuat seluruh permintaan klien lain tertahan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Call Stack` pada topik Event Loop & Antrean Tugas di Node.js?",
            "options": [
              "mendukung impor ESM dan CommonJS sekaligus melalui field exports di package.json",
              "menangani terminasi TLS/HTTPS, kompresi statis, dan pembagian beban di depan Node.js",
              "memastikan deployment baru berjalan mulus tanpa memutus permintaan pengguna",
              "tumpukan eksekusi fungsi JavaScript tunggal yang memproses kode sinkron"
            ],
            "a": 3,
            "explain": "Call Stack berperan untuk tumpukan eksekusi fungsi JavaScript tunggal yang memproses kode sinkron."
          }
        ]
      },
      {
        "id": "nodejs-7",
        "level": "Dasar",
        "title": "Membuat Server HTTP Native",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Node.js (Membuat Server HTTP Native), perintah atau konsep yang berfungsi untuk membuat server HTTP bawaan Node.js yang menerima objek req dan res adalah",
            "options": [
              "res.end()",
              "Uint8Array",
              "http.createServer()",
              "emitter.emit()"
            ],
            "a": 2,
            "explain": "http.createServer() digunakan untuk membuat server HTTP bawaan Node.js yang menerima objek req dan res."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Membuat Server HTTP Native), perintah atau konsep yang berfungsi untuk menetapkan kode status HTTP dan header respons sebelum mengirim body adalah",
            "options": [
              "emitter.on()",
              "Undici",
              "JSON Body Limit",
              "res.writeHead(200, ...)"
            ],
            "a": 3,
            "explain": "res.writeHead(200, ...) digunakan untuk menetapkan kode status HTTP dan header respons sebelum mengirim body."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Membuat Server HTTP Native), perintah atau konsep yang berfungsi untuk menutup aliran respons dan mengirimkan data akhir ke klien adalah",
            "options": [
              "res.end()",
              "Rate Limiting",
              "node --test",
              "crypto.timingSafeEqual()"
            ],
            "a": 0,
            "explain": "res.end() digunakan untuk menutup aliran respons dan mengirimkan data akhir ke klien."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Membuat Server HTTP Native), perintah atau konsep yang berfungsi untuk mengikat server pada port jaringan tertentu untuk mulai menerima koneksi adalah",
            "options": [
              "crypto.scrypt()",
              "server.listen(port)",
              "Command Injection",
              "Connection Pool"
            ],
            "a": 1,
            "explain": "server.listen(port) digunakan untuk mengikat server pada port jaringan tertentu untuk mulai menerima koneksi."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Membuat Server HTTP Native), perintah atau konsep yang berfungsi untuk mengurai pathname dan query parameter permintaan HTTP secara aman adalah",
            "options": [
              "Thread Pool (UV_THREADPOOL_SIZE)",
              "HTTP Upgrade Handshake",
              "new URL(req.url, base)",
              "Log Level (info/warn/error)"
            ],
            "a": 2,
            "explain": "new URL(req.url, base) digunakan untuk mengurai pathname dan query parameter permintaan HTTP secara aman."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Node.js berikut agar dapat membuat server HTTP bawaan Node.js yang menerima objek req dan res:",
            "code": "const server = http.___((req, res) => { res.end(\"OK\"); });",
            "accept": [
              "createServer"
            ],
            "explain": "Gunakan createServer untuk membuat server HTTP bawaan Node.js yang menerima objek req dan res."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Node.js berikut agar dapat menetapkan kode status HTTP dan header respons sebelum mengirim body:",
            "code": "res.___(200, { \"Content-Type\": \"application/json\" });",
            "accept": [
              "writeHead"
            ],
            "explain": "Gunakan writeHead untuk menetapkan kode status HTTP dan header respons sebelum mengirim body."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Node.js berikut agar dapat menutup aliran respons dan mengirimkan data akhir ke klien:",
            "code": "res.___(JSON.stringify({ ok: true }));",
            "accept": [
              "end"
            ],
            "explain": "Gunakan end untuk menutup aliran respons dan mengirimkan data akhir ke klien."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Node.js berikut agar dapat mengikat server pada port jaringan tertentu untuk mulai menerima koneksi:",
            "code": "server.___(3000);",
            "accept": [
              "listen"
            ],
            "explain": "Gunakan listen untuk mengikat server pada port jaringan tertentu untuk mulai menerima koneksi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `new URL(req.url, base)` pada topik Membuat Server HTTP Native di Node.js?",
            "options": [
              "API sistem berkas modern berbasis Promise yang bersih dipakai bersama async/await",
              "array berisi argumen baris perintah yang diteruskan saat menjalankan skrip Node.js",
              "mengurai pathname dan query parameter permintaan HTTP secara aman",
              "tumpukan eksekusi fungsi JavaScript tunggal yang memproses kode sinkron"
            ],
            "a": 2,
            "explain": "new URL(req.url, base) berperan untuk mengurai pathname dan query parameter permintaan HTTP secara aman."
          }
        ]
      },
      {
        "id": "nodejs-8",
        "level": "Dasar",
        "title": "Buffer & Data Biner",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Node.js (Buffer & Data Biner), perintah atau konsep yang berfungsi untuk membuat blok memori biner dari string, array byte, atau encoding tertentu adalah",
            "options": [
              "Custom Error Class",
              "Buffer.from()",
              "crypto.randomUUID()",
              "fork()"
            ],
            "a": 1,
            "explain": "Buffer.from() digunakan untuk membuat blok memori biner dari string, array byte, atau encoding tertentu."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Buffer & Data Biner), perintah atau konsep yang berfungsi untuk mengonversi data biner Buffer menjadi string teks berformat Base64 adalah",
            "options": [
              "execFile()",
              "SharedArrayBuffer",
              "buf.toString(\"base64\")",
              "Full-Duplex Connection"
            ],
            "a": 2,
            "explain": "buf.toString(\"base64\") digunakan untuk mengonversi data biner Buffer menjadi string teks berformat Base64."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Buffer & Data Biner), perintah atau konsep yang berfungsi untuk menggabungkan array potongan Buffer menjadi satu Buffer utuh secara efisien adalah",
            "options": [
              "Query Timeout",
              "node --inspect",
              "Zero-Downtime Restart",
              "Buffer.concat()"
            ],
            "a": 3,
            "explain": "Buffer.concat() digunakan untuk menggabungkan array potongan Buffer menjadi satu Buffer utuh secara efisien."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Buffer & Data Biner), perintah atau konsep yang berfungsi untuk mengalokasikan Buffer baru berukuran tetap yang diisi nol demi keamanan memori adalah",
            "options": [
              "Buffer.alloc()",
              "cluster.isPrimary",
              "--max-old-space-size",
              "ReDoS (Regex DoS)"
            ],
            "a": 0,
            "explain": "Buffer.alloc() digunakan untuk mengalokasikan Buffer baru berukuran tetap yang diisi nol demi keamanan memori."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Buffer & Data Biner), perintah atau konsep yang berfungsi untuk kelas TypedArray standar JavaScript yang menjadi dasar pewarisan Buffer di Node.js adalah",
            "options": [
              "Prototype Pollution",
              "Uint8Array",
              "SIGINT",
              "Keep-Alive Pooling"
            ],
            "a": 1,
            "explain": "Uint8Array digunakan untuk kelas TypedArray standar JavaScript yang menjadi dasar pewarisan Buffer di Node.js."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Node.js berikut agar dapat membuat blok memori biner dari string, array byte, atau encoding tertentu:",
            "code": "const buf = Buffer.___(\"Halo\", \"utf8\");",
            "accept": [
              "from"
            ],
            "explain": "Gunakan from untuk membuat blok memori biner dari string, array byte, atau encoding tertentu."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Node.js berikut agar dapat mengonversi data biner Buffer menjadi string teks berformat Base64:",
            "code": "const b64 = buf.___(\"base64\");",
            "accept": [
              "toString"
            ],
            "explain": "Gunakan toString untuk mengonversi data biner Buffer menjadi string teks berformat Base64."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Buffer.concat()` pada topik Buffer & Data Biner di Node.js?",
            "options": [
              "membaca variabel lingkungan seperti PORT dan rahasia API saat runtime",
              "menjalankan callback pada fase check event loop tepat setelah operasi I/O poll",
              "mengurai pathname dan query parameter permintaan HTTP secara aman",
              "menggabungkan array potongan Buffer menjadi satu Buffer utuh secara efisien"
            ],
            "a": 3,
            "explain": "Buffer.concat() berperan untuk menggabungkan array potongan Buffer menjadi satu Buffer utuh secara efisien."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Buffer.alloc()` pada topik Buffer & Data Biner di Node.js?",
            "options": [
              "mengalokasikan Buffer baru berukuran tetap yang diisi nol demi keamanan memori",
              "mengikat server pada port jaringan tertentu untuk mulai menerima koneksi",
              "membaca berkas berukuran besar secara bertahap per potongan (chunk) agar hemat RAM",
              "mendaftarkan listener yang otomatis dihapus setelah terpanggil satu kali"
            ],
            "a": 0,
            "explain": "Buffer.alloc() berperan untuk mengalokasikan Buffer baru berukuran tetap yang diisi nol demi keamanan memori."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Uint8Array` pada topik Buffer & Data Biner di Node.js?",
            "options": [
              "memicu sebuah event bernama sekaligus meneruskan data payload ke seluruh listener",
              "kelas TypedArray standar JavaScript yang menjadi dasar pewarisan Buffer di Node.js",
              "properti boolean yang bernilai true hanya saat kode status HTTP berada di rentang 200–299",
              "menangkap Promise yang ditolak di dalam fungsi async agar tidak menjadi unhandled rejection"
            ],
            "a": 1,
            "explain": "Uint8Array berperan untuk kelas TypedArray standar JavaScript yang menjadi dasar pewarisan Buffer di Node.js."
          }
        ]
      },
      {
        "id": "nodejs-9",
        "level": "Dasar",
        "title": "Streams & Piping",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Node.js (Streams & Piping), perintah atau konsep yang berfungsi untuk membaca berkas berukuran besar secara bertahap per potongan (chunk) agar hemat RAM adalah",
            "options": [
              "fs.createReadStream()",
              "Broadcast Room",
              "os.availableParallelism()",
              "WeakMap / WeakRef"
            ],
            "a": 0,
            "explain": "fs.createReadStream() digunakan untuk membaca berkas berukuran besar secara bertahap per potongan (chunk) agar hemat RAM."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Streams & Piping), perintah atau konsep yang berfungsi untuk merangkai beberapa stream sambil menangani error dan pembersihan sumber daya otomatis adalah",
            "options": [
              "Unbounded Map/Cache",
              "stream.pipeline()",
              "Context Propagation",
              "server.close()"
            ],
            "a": 1,
            "explain": "stream.pipeline() digunakan untuk merangkai beberapa stream sambil menangani error dan pembersihan sumber daya otomatis."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Streams & Piping), perintah atau konsep yang berfungsi untuk mekanisme menahan laju baca sumber ketika tujuan tulis lebih lambat agar memori tidak meluap adalah",
            "options": [
              "process.on(\"SIGTERM\")",
              "ETag & 304 Not Modified",
              "Backpressure",
              "AbortController"
            ],
            "a": 2,
            "explain": "Backpressure digunakan untuk mekanisme menahan laju baca sumber ketika tujuan tulis lebih lambat agar memori tidak meluap."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Streams & Piping), perintah atau konsep yang berfungsi untuk jenis stream yang memodifikasi data saat mengalir (misalnya kompresi zlib atau enkripsi) adalah",
            "options": [
              "structuredClone()",
              "OpenTelemetry SDK",
              "Single-Responsibility Worker",
              "Transform Stream"
            ],
            "a": 3,
            "explain": "Transform Stream digunakan untuk jenis stream yang memodifikasi data saat mengalir (misalnya kompresi zlib atau enkripsi)."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Streams & Piping), perintah atau konsep yang berfungsi untuk membaca potongan data Readable Stream secara bersih memakai iterasi asinkron adalah",
            "options": [
              "for await (const chunk of stream)",
              "Reverse Proxy (Nginx/Caddy)",
              "node:test + node:assert",
              "require()"
            ],
            "a": 0,
            "explain": "for await (const chunk of stream) digunakan untuk membaca potongan data Readable Stream secara bersih memakai iterasi asinkron."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Node.js berikut agar dapat membaca berkas berukuran besar secara bertahap per potongan (chunk) agar hemat RAM:",
            "code": "const s = fs.___(\"video.mp4\");",
            "accept": [
              "createReadStream"
            ],
            "explain": "Gunakan createReadStream untuk membaca berkas berukuran besar secara bertahap per potongan (chunk) agar hemat RAM."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Node.js berikut agar dapat merangkai beberapa stream sambil menangani error dan pembersihan sumber daya otomatis:",
            "code": "await ___(readable, gzip, writable);",
            "accept": [
              "pipeline"
            ],
            "explain": "Gunakan pipeline untuk merangkai beberapa stream sambil menangani error dan pembersihan sumber daya otomatis."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Backpressure` pada topik Streams & Piping di Node.js?",
            "options": [
              "membatalkan permintaan fetch otomatis jika melebihi batas waktu milidetik",
              "membatasi jumlah permintaan per IP dalam jendela waktu untuk mencegah penyalahgunaan API",
              "mekanisme menahan laju baca sumber ketika tujuan tulis lebih lambat agar memori tidak meluap",
              "menjalankan seluruh berkas uji secara otomatis memakai test runner bawaan Node.js"
            ],
            "a": 2,
            "explain": "Backpressure berperan untuk mekanisme menahan laju baca sumber ketika tujuan tulis lebih lambat agar memori tidak meluap."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Transform Stream` pada topik Streams & Piping di Node.js?",
            "options": [
              "menjalankan banyak tugas paralel dan tetap mengembalikan status tiap tugas meski sebagian gagal",
              "fungsi hash kata sandi lambat yang tahan serangan brute-force GPU",
              "celah keamanan fatal saat memasukkan input pengguna mentah ke string perintah exec()",
              "jenis stream yang memodifikasi data saat mengalir (misalnya kompresi zlib atau enkripsi)"
            ],
            "a": 3,
            "explain": "Transform Stream berperan untuk jenis stream yang memodifikasi data saat mengalir (misalnya kompresi zlib atau enkripsi)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `for await (const chunk of stream)` pada topik Streams & Piping di Node.js?",
            "options": [
              "membaca potongan data Readable Stream secara bersih memakai iterasi asinkron",
              "meluncurkan proses Node.js anak baru yang dilengkapi kanal komunikasi IPC bawaan",
              "kumpulan thread libuv (default 4) untuk operasi fs, dns, dan crypto asinkron",
              "proses peningkatan koneksi HTTP 101 Switching Protocols menjadi koneksi WebSocket"
            ],
            "a": 0,
            "explain": "for await (const chunk of stream) berperan untuk membaca potongan data Readable Stream secara bersih memakai iterasi asinkron."
          }
        ]
      },
      {
        "id": "nodejs-10",
        "level": "Dasar",
        "title": "EventEmitter & Pola Pub/Sub",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Node.js (EventEmitter & Pola Pub/Sub), perintah atau konsep yang berfungsi untuk mendaftarkan fungsi pendengar yang dipanggil setiap kali event tertentu dipancarkan adalah",
            "options": [
              "LRU Cache",
              "TextDecoderStream",
              "Dual Package (exports)",
              "emitter.on()"
            ],
            "a": 3,
            "explain": "emitter.on() digunakan untuk mendaftarkan fungsi pendengar yang dipanggil setiap kali event tertentu dipancarkan."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (EventEmitter & Pola Pub/Sub), perintah atau konsep yang berfungsi untuk memicu sebuah event bernama sekaligus meneruskan data payload ke seluruh listener adalah",
            "options": [
              "emitter.emit()",
              "tsconfig moduleResolution: NodeNext",
              "NODE_ENV=production",
              "SIGTERM + server.close()"
            ],
            "a": 0,
            "explain": "emitter.emit() digunakan untuk memicu sebuah event bernama sekaligus meneruskan data payload ke seluruh listener."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (EventEmitter & Pola Pub/Sub), perintah atau konsep yang berfungsi untuk mendaftarkan listener yang otomatis dihapus setelah terpanggil satu kali adalah",
            "options": [
              "AsyncLocalStorage + Structured Logs",
              "emitter.once()",
              "node --watch",
              "package-lock.json"
            ],
            "a": 1,
            "explain": "emitter.once() digunakan untuk mendaftarkan listener yang otomatis dihapus setelah terpanggil satu kali."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (EventEmitter & Pola Pub/Sub), perintah atau konsep yang berfungsi untuk menyebabkan proses Node.js crash bila EventEmitter memancarkan error tanpa listener adalah",
            "options": [
              "npm ci",
              "fs.readFile()",
              "Event \"error\" tak ditangani",
              "process.cwd()"
            ],
            "a": 2,
            "explain": "Event \"error\" tak ditangani digunakan untuk menyebabkan proses Node.js crash bila EventEmitter memancarkan error tanpa listener."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (EventEmitter & Pola Pub/Sub), perintah atau konsep yang berfungsi untuk melepas listener tertentu untuk mencegah kebocoran memori (memory leak) adalah",
            "options": [
              "process.exit(1)",
              "http.createServer()",
              "Buffer.concat()",
              "emitter.off()"
            ],
            "a": 3,
            "explain": "emitter.off() digunakan untuk melepas listener tertentu untuk mencegah kebocoran memori (memory leak)."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Node.js berikut agar dapat mendaftarkan fungsi pendengar yang dipanggil setiap kali event tertentu dipancarkan:",
            "code": "bus.___(\"order\", handleOrder);",
            "accept": [
              "on"
            ],
            "explain": "Gunakan on untuk mendaftarkan fungsi pendengar yang dipanggil setiap kali event tertentu dipancarkan."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Node.js berikut agar dapat memicu sebuah event bernama sekaligus meneruskan data payload ke seluruh listener:",
            "code": "bus.___(\"order\", { id: 1 });",
            "accept": [
              "emit"
            ],
            "explain": "Gunakan emit untuk memicu sebuah event bernama sekaligus meneruskan data payload ke seluruh listener."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Node.js berikut agar dapat mendaftarkan listener yang otomatis dihapus setelah terpanggil satu kali:",
            "code": "bus.___(\"ready\", init);",
            "accept": [
              "once"
            ],
            "explain": "Gunakan once untuk mendaftarkan listener yang otomatis dihapus setelah terpanggil satu kali."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Event \"error\" tak ditangani` pada topik EventEmitter & Pola Pub/Sub di Node.js?",
            "options": [
              "mencatat log dalam format JSON (seperti Pino) agar mudah dicari dan diindeks di produksi",
              "membedakan proses induk pengelola worker dari proses worker penangan trafik",
              "menyebabkan proses Node.js crash bila EventEmitter memancarkan error tanpa listener",
              "mengatur batas maksimum ukuran memori heap V8 sesuai jatah RAM container"
            ],
            "a": 2,
            "explain": "Event \"error\" tak ditangani berperan untuk menyebabkan proses Node.js crash bila EventEmitter memancarkan error tanpa listener."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `emitter.off()` pada topik EventEmitter & Pola Pub/Sub di Node.js?",
            "options": [
              "menyimpan referensi objek tanpa menghalangi Garbage Collector membersihkannya",
              "serangan manipulasi __proto__ lewat merge objek tak tersaring yang merusak logika aplikasi",
              "sinyal interupsi yang dikirim saat pengembang menekan Ctrl+C di terminal",
              "melepas listener tertentu untuk mencegah kebocoran memori (memory leak)"
            ],
            "a": 3,
            "explain": "emitter.off() berperan untuk melepas listener tertentu untuk mencegah kebocoran memori (memory leak)."
          }
        ]
      },
      {
        "id": "nodejs-11",
        "level": "Menengah",
        "title": "Fetch Native & Klien HTTP",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Node.js (Fetch Native & Klien HTTP), perintah atau konsep yang berfungsi untuk melakukan permintaan HTTP/HTTPS berbasis Promise tanpa perlu memasang node-fetch adalah",
            "options": [
              "node index.js",
              "import.meta.url",
              "fetch() bawaan Node 18+",
              "path.join()"
            ],
            "a": 2,
            "explain": "fetch() bawaan Node 18+ digunakan untuk melakukan permintaan HTTP/HTTPS berbasis Promise tanpa perlu memasang node-fetch."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Fetch Native & Klien HTTP), perintah atau konsep yang berfungsi untuk membatalkan permintaan fetch otomatis jika melebihi batas waktu milidetik adalah",
            "options": [
              "fs/promises",
              "process.argv",
              "Call Stack",
              "AbortSignal.timeout()"
            ],
            "a": 3,
            "explain": "AbortSignal.timeout() digunakan untuk membatalkan permintaan fetch otomatis jika melebihi batas waktu milidetik."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Fetch Native & Klien HTTP), perintah atau konsep yang berfungsi untuk klien HTTP/1.1 berkecepatan tinggi yang menjadi mesin di balik fetch() bawaan Node.js adalah",
            "options": [
              "Undici",
              "Event Loop Blocking",
              "Buffer.from()",
              "Backpressure"
            ],
            "a": 0,
            "explain": "Undici digunakan untuk klien HTTP/1.1 berkecepatan tinggi yang menjadi mesin di balik fetch() bawaan Node.js."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Fetch Native & Klien HTTP), perintah atau konsep yang berfungsi untuk properti boolean yang bernilai true hanya saat kode status HTTP berada di rentang 200–299 adalah",
            "options": [
              "stream.pipeline()",
              "res.ok",
              "Event \"error\" tak ditangani",
              "next()"
            ],
            "a": 1,
            "explain": "res.ok digunakan untuk properti boolean yang bernilai true hanya saat kode status HTTP berada di rentang 200–299."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Fetch Native & Klien HTTP), perintah atau konsep yang berfungsi untuk API Web standar di Node.js untuk mengirim unggahan berkas multipart lewat fetch() adalah",
            "options": [
              "unhandledRejection",
              "mock.fn()",
              "FormData & Blob",
              "spawn()"
            ],
            "a": 2,
            "explain": "FormData & Blob digunakan untuk API Web standar di Node.js untuk mengirim unggahan berkas multipart lewat fetch()."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Node.js berikut agar dapat melakukan permintaan HTTP/HTTPS berbasis Promise tanpa perlu memasang node-fetch:",
            "code": "const res = await ___(\"https://api.example.com\");",
            "accept": [
              "fetch"
            ],
            "explain": "Gunakan fetch untuk melakukan permintaan HTTP/HTTPS berbasis Promise tanpa perlu memasang node-fetch."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Node.js berikut agar dapat membatalkan permintaan fetch otomatis jika melebihi batas waktu milidetik:",
            "code": "fetch(url, { signal: AbortSignal.___(5000) });",
            "accept": [
              "timeout"
            ],
            "explain": "Gunakan timeout untuk membatalkan permintaan fetch otomatis jika melebihi batas waktu milidetik."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Undici` pada topik Fetch Native & Klien HTTP di Node.js?",
            "options": [
              "klien HTTP/1.1 berkecepatan tinggi yang menjadi mesin di balik fetch() bawaan Node.js",
              "melacak latensi satu permintaan melintasi banyak layanan memakai traceId dari konteks",
              "menangkap sinyal penghentian dari Docker/Kubernetes untuk menutup server dengan bersih",
              "menghemat bandwidth dengan membiarkan klien memakai cache saat sumber daya belum berubah"
            ],
            "a": 0,
            "explain": "Undici berperan untuk klien HTTP/1.1 berkecepatan tinggi yang menjadi mesin di balik fetch() bawaan Node.js."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `res.ok` pada topik Fetch Native & Klien HTTP di Node.js?",
            "options": [
              "memperkecil ukuran respons teks/JSON sebelum dikirim melalui jaringan",
              "properti boolean yang bernilai true hanya saat kode status HTTP berada di rentang 200–299",
              "menyalin dalam (deep clone) objek kompleks secara native tanpa trik JSON.stringify",
              "standar terbuka untuk mengumpulkan trace, metrik, dan log terdistribusi dari layanan Node.js"
            ],
            "a": 1,
            "explain": "res.ok berperan untuk properti boolean yang bernilai true hanya saat kode status HTTP berada di rentang 200–299."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `FormData & Blob` pada topik Fetch Native & Klien HTTP di Node.js?",
            "options": [
              "mendukung impor ESM dan CommonJS sekaligus melalui field exports di package.json",
              "menangani terminasi TLS/HTTPS, kompresi statis, dan pembagian beban di depan Node.js",
              "API Web standar di Node.js untuk mengirim unggahan berkas multipart lewat fetch()",
              "memastikan deployment baru berjalan mulus tanpa memutus permintaan pengguna"
            ],
            "a": 2,
            "explain": "FormData & Blob berperan untuk API Web standar di Node.js untuk mengirim unggahan berkas multipart lewat fetch()."
          }
        ]
      },
      {
        "id": "nodejs-12",
        "level": "Menengah",
        "title": "Arsitektur Middleware & Routing",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Node.js (Arsitektur Middleware & Routing), perintah atau konsep yang berfungsi untuk meneruskan kontrol eksekusi permintaan ke middleware atau route handler berikutnya adalah",
            "options": [
              "server.listen(port)",
              "next()",
              "fs.createReadStream()",
              "emitter.once()"
            ],
            "a": 1,
            "explain": "next() digunakan untuk meneruskan kontrol eksekusi permintaan ke middleware atau route handler berikutnya."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Arsitektur Middleware & Routing), perintah atau konsep yang berfungsi untuk middleware khusus berparameter 4 (err, req, res, next) untuk menangkap error terpusat adalah",
            "options": [
              "emitter.emit()",
              "res.ok",
              "Error-Handling Middleware",
              "try / catch async"
            ],
            "a": 2,
            "explain": "Error-Handling Middleware digunakan untuk middleware khusus berparameter 4 (err, req, res, next) untuk menangkap error terpusat."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Arsitektur Middleware & Routing), perintah atau konsep yang berfungsi untuk header Access-Control-Allow-Origin yang mengatur domain klien mana yang boleh mengakses API adalah",
            "options": [
              "JSON Body Limit",
              "node:assert/strict",
              "crypto.createHmac()",
              "CORS Header"
            ],
            "a": 3,
            "explain": "CORS Header digunakan untuk header Access-Control-Allow-Origin yang mengatur domain klien mana yang boleh mengakses API."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Arsitektur Middleware & Routing), perintah atau konsep yang berfungsi untuk membatasi jumlah permintaan per IP dalam jendela waktu untuk mencegah penyalahgunaan API adalah",
            "options": [
              "Rate Limiting",
              "crypto.timingSafeEqual()",
              "stdout / stderr pipe",
              "Parameterized Query"
            ],
            "a": 0,
            "explain": "Rate Limiting digunakan untuk membatasi jumlah permintaan per IP dalam jendela waktu untuk mencegah penyalahgunaan API."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Arsitektur Middleware & Routing), perintah atau konsep yang berfungsi untuk membatasi ukuran payload JSON masuk (mis. 1MB) guna melindungi server dari serangan memori adalah",
            "options": [
              "Connection Pool",
              "JSON Body Limit",
              "Heartbeat (Ping/Pong)",
              "Redaksi Data Sensitif"
            ],
            "a": 1,
            "explain": "JSON Body Limit digunakan untuk membatasi ukuran payload JSON masuk (mis. 1MB) guna melindungi server dari serangan memori."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Node.js berikut agar dapat meneruskan kontrol eksekusi permintaan ke middleware atau route handler berikutnya:",
            "code": "function log(req, res, next) {\n  console.log(req.url);\n  ___();\n}",
            "accept": [
              "next"
            ],
            "explain": "Gunakan next untuk meneruskan kontrol eksekusi permintaan ke middleware atau route handler berikutnya."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Error-Handling Middleware` pada topik Arsitektur Middleware & Routing di Node.js?",
            "options": [
              "mengonversi Node.js Readable Stream klasik menjadi Web ReadableStream",
              "mengatur resolusi modul TypeScript agar selaras dengan aturan ESM/CJS Node.js",
              "middleware khusus berparameter 4 (err, req, res, next) untuk menangkap error terpusat",
              "mengaktifkan optimasi caching view/template dan menyembunyikan stack trace sensitif ke klien"
            ],
            "a": 2,
            "explain": "Error-Handling Middleware berperan untuk middleware khusus berparameter 4 (err, req, res, next) untuk menangkap error terpusat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `CORS Header` pada topik Arsitektur Middleware & Routing di Node.js?",
            "options": [
              "mengukur waktu respons persentil atas agar lonjakan latensi terdeteksi akurat",
              "memproses berkas besar dengan backpressure dan pembersihan error otomatis",
              "memproses banyak permintaan jaringan serentak tanpa menunggu operasi disk selesai",
              "header Access-Control-Allow-Origin yang mengatur domain klien mana yang boleh mengakses API"
            ],
            "a": 3,
            "explain": "CORS Header berperan untuk header Access-Control-Allow-Origin yang mengatur domain klien mana yang boleh mengakses API."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Rate Limiting` pada topik Arsitektur Middleware & Routing di Node.js?",
            "options": [
              "membatasi jumlah permintaan per IP dalam jendela waktu untuk mencegah penyalahgunaan API",
              "menjalankan berkas JavaScript langsung dari terminal menggunakan runtime Node.js",
              "mendapatkan URL absolut berkas modul ESM yang sedang dieksekusi",
              "menggabungkan segmen jalur direktori secara aman lintas Windows dan Linux"
            ],
            "a": 0,
            "explain": "Rate Limiting berperan untuk membatasi jumlah permintaan per IP dalam jendela waktu untuk mencegah penyalahgunaan API."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `JSON Body Limit` pada topik Arsitektur Middleware & Routing di Node.js?",
            "options": [
              "API sistem berkas modern berbasis Promise yang bersih dipakai bersama async/await",
              "membatasi ukuran payload JSON masuk (mis. 1MB) guna melindungi server dari serangan memori",
              "array berisi argumen baris perintah yang diteruskan saat menjalankan skrip Node.js",
              "tumpukan eksekusi fungsi JavaScript tunggal yang memproses kode sinkron"
            ],
            "a": 1,
            "explain": "JSON Body Limit berperan untuk membatasi ukuran payload JSON masuk (mis. 1MB) guna melindungi server dari serangan memori."
          }
        ]
      },
      {
        "id": "nodejs-13",
        "level": "Menengah",
        "title": "Error Handling Asinkron",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Node.js (Error Handling Asinkron), perintah atau konsep yang berfungsi untuk menangkap Promise yang ditolak di dalam fungsi async agar tidak menjadi unhandled rejection adalah",
            "options": [
              "try / catch async",
              "Promise.allSettled()",
              "crypto.scrypt()",
              "Command Injection"
            ],
            "a": 0,
            "explain": "try / catch async digunakan untuk menangkap Promise yang ditolak di dalam fungsi async agar tidak menjadi unhandled rejection."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Error Handling Asinkron), perintah atau konsep yang berfungsi untuk event pada process yang terpicu ketika sebuah Promise gagal tanpa blok .catch() adalah",
            "options": [
              "fork()",
              "unhandledRejection",
              "Thread Pool (UV_THREADPOOL_SIZE)",
              "HTTP Upgrade Handshake"
            ],
            "a": 1,
            "explain": "unhandledRejection digunakan untuk event pada process yang terpicu ketika sebuah Promise gagal tanpa blok .catch()."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Error Handling Asinkron), perintah atau konsep yang berfungsi untuk galat terduga saat runtime (seperti timeout jaringan atau input invalid) yang bisa ditangani elegan adalah",
            "options": [
              "Full-Duplex Connection",
              "Request Correlation ID",
              "Operational Error",
              "Stateless Session (Redis)"
            ],
            "a": 2,
            "explain": "Operational Error digunakan untuk galat terduga saat runtime (seperti timeout jaringan atau input invalid) yang bisa ditangani elegan."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Error Handling Asinkron), perintah atau konsep yang berfungsi untuk membuat turunan kelas Error dengan properti statusCode untuk respons API yang konsisten adalah",
            "options": [
              "Zero-Downtime Restart",
              "AsyncLocalStorage",
              "Security Headers (Helmet)",
              "Custom Error Class"
            ],
            "a": 3,
            "explain": "Custom Error Class digunakan untuk membuat turunan kelas Error dengan properti statusCode untuk respons API yang konsisten."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Error Handling Asinkron), perintah atau konsep yang berfungsi untuk menjalankan banyak tugas paralel dan tetap mengembalikan status tiap tugas meski sebagian gagal adalah",
            "options": [
              "Promise.allSettled()",
              "ReDoS (Regex DoS)",
              "Shutdown Timeout Failsafe",
              "ReadableStream (Web)"
            ],
            "a": 0,
            "explain": "Promise.allSettled() digunakan untuk menjalankan banyak tugas paralel dan tetap mengembalikan status tiap tugas meski sebagian gagal."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Node.js berikut agar dapat menangkap Promise yang ditolak di dalam fungsi async agar tidak menjadi unhandled rejection:",
            "code": "___ {\n  await simpanData();\n} catch (err) { handle(err); }",
            "accept": [
              "try"
            ],
            "explain": "Gunakan try untuk menangkap Promise yang ditolak di dalam fungsi async agar tidak menjadi unhandled rejection."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `unhandledRejection` pada topik Error Handling Asinkron di Node.js?",
            "options": [
              "awalan protokol node: untuk mengimpor modul inti bawaan secara eksplisit dan aman",
              "event pada process yang terpicu ketika sebuah Promise gagal tanpa blok .catch()",
              "menjalankan paket CLI dari node_modules atau sementara tanpa instalasi global",
              "memuat berkas .env secara native di Node.js 20+ tanpa pustaka dotenv tambahan"
            ],
            "a": 1,
            "explain": "unhandledRejection berperan untuk event pada process yang terpicu ketika sebuah Promise gagal tanpa blok .catch()."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Operational Error` pada topik Error Handling Asinkron di Node.js?",
            "options": [
              "membaca variabel lingkungan seperti PORT dan rahasia API saat runtime",
              "menjalankan callback pada fase check event loop tepat setelah operasi I/O poll",
              "galat terduga saat runtime (seperti timeout jaringan atau input invalid) yang bisa ditangani elegan",
              "mengurai pathname dan query parameter permintaan HTTP secara aman"
            ],
            "a": 2,
            "explain": "Operational Error berperan untuk galat terduga saat runtime (seperti timeout jaringan atau input invalid) yang bisa ditangani elegan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Custom Error Class` pada topik Error Handling Asinkron di Node.js?",
            "options": [
              "mengikat server pada port jaringan tertentu untuk mulai menerima koneksi",
              "membaca berkas berukuran besar secara bertahap per potongan (chunk) agar hemat RAM",
              "mendaftarkan listener yang otomatis dihapus setelah terpanggil satu kali",
              "membuat turunan kelas Error dengan properti statusCode untuk respons API yang konsisten"
            ],
            "a": 3,
            "explain": "Custom Error Class berperan untuk membuat turunan kelas Error dengan properti statusCode untuk respons API yang konsisten."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Promise.allSettled()` pada topik Error Handling Asinkron di Node.js?",
            "options": [
              "menjalankan banyak tugas paralel dan tetap mengembalikan status tiap tugas meski sebagian gagal",
              "memicu sebuah event bernama sekaligus meneruskan data payload ke seluruh listener",
              "properti boolean yang bernilai true hanya saat kode status HTTP berada di rentang 200–299",
              "menangkap Promise yang ditolak di dalam fungsi async agar tidak menjadi unhandled rejection"
            ],
            "a": 0,
            "explain": "Promise.allSettled() berperan untuk menjalankan banyak tugas paralel dan tetap mengembalikan status tiap tugas meski sebagian gagal."
          }
        ]
      },
      {
        "id": "nodejs-14",
        "level": "Menengah",
        "title": "Testing Native dengan node:test",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Node.js (Testing Native dengan node:test), perintah atau konsep yang berfungsi untuk menjalankan seluruh berkas uji secara otomatis memakai test runner bawaan Node.js adalah",
            "options": [
              "Structured JSON Logging",
              "cluster.isPrimary",
              "--max-old-space-size",
              "node --test"
            ],
            "a": 3,
            "explain": "node --test digunakan untuk menjalankan seluruh berkas uji secara otomatis memakai test runner bawaan Node.js."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Testing Native dengan node:test), perintah atau konsep yang berfungsi untuk modul asersi bawaan untuk memverifikasi kesetaraan ketat nilai hasil pengujian adalah",
            "options": [
              "node:assert/strict",
              "WeakMap / WeakRef",
              "Prototype Pollution",
              "SIGINT"
            ],
            "a": 0,
            "explain": "node:assert/strict digunakan untuk modul asersi bawaan untuk memverifikasi kesetaraan ketat nilai hasil pengujian."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Testing Native dengan node:test), perintah atau konsep yang berfungsi untuk mengelompokkan skenario uji secara terstruktur pada modul node:test adalah",
            "options": [
              "server.close()",
              "describe() & it()",
              "Event Loop Lag Monitoring",
              "Native Type Stripping"
            ],
            "a": 1,
            "explain": "describe() & it() digunakan untuk mengelompokkan skenario uji secara terstruktur pada modul node:test."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Testing Native dengan node:test), perintah atau konsep yang berfungsi untuk membuat fungsi tiruan (spy/mock) bawaan node:test tanpa pustaka pihak ketiga adalah",
            "options": [
              "AbortController",
              "perf_hooks.performance",
              "mock.fn()",
              "Immutable Lockfile Install"
            ],
            "a": 2,
            "explain": "mock.fn() digunakan untuk membuat fungsi tiruan (spy/mock) bawaan node:test tanpa pustaka pihak ketiga."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Testing Native dengan node:test), perintah atau konsep yang berfungsi untuk menjalankan persiapan state bersih sebelum setiap kasus uji dieksekusi adalah",
            "options": [
              "Single-Responsibility Worker",
              "V8 Engine",
              "node:fs",
              "beforeEach()"
            ],
            "a": 3,
            "explain": "beforeEach() digunakan untuk menjalankan persiapan state bersih sebelum setiap kasus uji dieksekusi."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Node.js berikut agar dapat menjalankan seluruh berkas uji secara otomatis memakai test runner bawaan Node.js:",
            "code": "node ___",
            "accept": [
              "--test"
            ],
            "explain": "Gunakan --test untuk menjalankan seluruh berkas uji secara otomatis memakai test runner bawaan Node.js."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Node.js berikut agar dapat modul asersi bawaan untuk memverifikasi kesetaraan ketat nilai hasil pengujian:",
            "code": "import assert from \"node:___/strict\";",
            "accept": [
              "assert"
            ],
            "explain": "Gunakan assert untuk modul asersi bawaan untuk memverifikasi kesetaraan ketat nilai hasil pengujian."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `describe() & it()` pada topik Testing Native dengan node:test di Node.js?",
            "options": [
              "membatalkan permintaan fetch otomatis jika melebihi batas waktu milidetik",
              "mengelompokkan skenario uji secara terstruktur pada modul node:test",
              "membatasi jumlah permintaan per IP dalam jendela waktu untuk mencegah penyalahgunaan API",
              "menjalankan seluruh berkas uji secara otomatis memakai test runner bawaan Node.js"
            ],
            "a": 1,
            "explain": "describe() & it() berperan untuk mengelompokkan skenario uji secara terstruktur pada modul node:test."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `mock.fn()` pada topik Testing Native dengan node:test di Node.js?",
            "options": [
              "menjalankan banyak tugas paralel dan tetap mengembalikan status tiap tugas meski sebagian gagal",
              "fungsi hash kata sandi lambat yang tahan serangan brute-force GPU",
              "membuat fungsi tiruan (spy/mock) bawaan node:test tanpa pustaka pihak ketiga",
              "celah keamanan fatal saat memasukkan input pengguna mentah ke string perintah exec()"
            ],
            "a": 2,
            "explain": "mock.fn() berperan untuk membuat fungsi tiruan (spy/mock) bawaan node:test tanpa pustaka pihak ketiga."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `beforeEach()` pada topik Testing Native dengan node:test di Node.js?",
            "options": [
              "meluncurkan proses Node.js anak baru yang dilengkapi kanal komunikasi IPC bawaan",
              "kumpulan thread libuv (default 4) untuk operasi fs, dns, dan crypto asinkron",
              "proses peningkatan koneksi HTTP 101 Switching Protocols menjadi koneksi WebSocket",
              "menjalankan persiapan state bersih sebelum setiap kasus uji dieksekusi"
            ],
            "a": 3,
            "explain": "beforeEach() berperan untuk menjalankan persiapan state bersih sebelum setiap kasus uji dieksekusi."
          }
        ]
      },
      {
        "id": "nodejs-15",
        "level": "Menengah",
        "title": "Kriptografi dengan node:crypto",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Node.js (Kriptografi dengan node:crypto), perintah atau konsep yang berfungsi untuk menghasilkan pengenal unik UUID v4 yang aman secara kriptografis adalah",
            "options": [
              "HTTP Compression (Brotli/Gzip)",
              "structuredClone()",
              "crypto.randomUUID()",
              "OpenTelemetry SDK"
            ],
            "a": 2,
            "explain": "crypto.randomUUID() digunakan untuk menghasilkan pengenal unik UUID v4 yang aman secara kriptografis."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Kriptografi dengan node:crypto), perintah atau konsep yang berfungsi untuk fungsi hash kata sandi lambat yang tahan serangan brute-force GPU adalah",
            "options": [
              "Dual Package (exports)",
              "Reverse Proxy (Nginx/Caddy)",
              "node:test + node:assert",
              "crypto.scrypt()"
            ],
            "a": 3,
            "explain": "crypto.scrypt() digunakan untuk fungsi hash kata sandi lambat yang tahan serangan brute-force GPU."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Kriptografi dengan node:crypto), perintah atau konsep yang berfungsi untuk membandingkan dua hash dalam waktu konstan guna mencegah timing attack adalah",
            "options": [
              "crypto.timingSafeEqual()",
              "SIGTERM + server.close()",
              "\"type\": \"module\"",
              "devDependencies"
            ],
            "a": 0,
            "explain": "crypto.timingSafeEqual() digunakan untuk membandingkan dua hash dalam waktu konstan guna mencegah timing attack."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Kriptografi dengan node:crypto), perintah atau konsep yang berfungsi untuk membuat tanda tangan HMAC-SHA256 untuk memverifikasi keaslian payload webhook adalah",
            "options": [
              "package-lock.json",
              "crypto.createHmac()",
              "fs.mkdir(..., { recursive: true })",
              "Microtask Queue"
            ],
            "a": 1,
            "explain": "crypto.createHmac() digunakan untuk membuat tanda tangan HMAC-SHA256 untuk memverifikasi keaslian payload webhook."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Kriptografi dengan node:crypto), perintah atau konsep yang berfungsi untuk menghasilkan token acak kriptografis untuk sesi atau reset kata sandi adalah",
            "options": [
              "process.cwd()",
              "res.writeHead(200, ...)",
              "crypto.randomBytes()",
              "Buffer.alloc()"
            ],
            "a": 2,
            "explain": "crypto.randomBytes() digunakan untuk menghasilkan token acak kriptografis untuk sesi atau reset kata sandi."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Node.js berikut agar dapat menghasilkan pengenal unik UUID v4 yang aman secara kriptografis:",
            "code": "const id = crypto.___();",
            "accept": [
              "randomUUID"
            ],
            "explain": "Gunakan randomUUID untuk menghasilkan pengenal unik UUID v4 yang aman secara kriptografis."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `crypto.scrypt()` pada topik Kriptografi dengan node:crypto di Node.js?",
            "options": [
              "menjalankan persiapan state bersih sebelum setiap kasus uji dieksekusi",
              "menjalankan berkas biner langsung tanpa shell sehingga lebih aman dari command injection",
              "berbagi blok memori biner langsung antar thread tanpa menyalin data",
              "fungsi hash kata sandi lambat yang tahan serangan brute-force GPU"
            ],
            "a": 3,
            "explain": "crypto.scrypt() berperan untuk fungsi hash kata sandi lambat yang tahan serangan brute-force GPU."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Node.js berikut agar dapat membandingkan dua hash dalam waktu konstan guna mencegah timing attack:",
            "code": "crypto.___(bufA, bufB);",
            "accept": [
              "timingSafeEqual"
            ],
            "explain": "Gunakan timingSafeEqual untuk membandingkan dua hash dalam waktu konstan guna mencegah timing attack."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `crypto.createHmac()` pada topik Kriptografi dengan node:crypto di Node.js?",
            "options": [
              "mencatat log dalam format JSON (seperti Pino) agar mudah dicari dan diindeks di produksi",
              "membuat tanda tangan HMAC-SHA256 untuk memverifikasi keaslian payload webhook",
              "membedakan proses induk pengelola worker dari proses worker penangan trafik",
              "mengatur batas maksimum ukuran memori heap V8 sesuai jatah RAM container"
            ],
            "a": 1,
            "explain": "crypto.createHmac() berperan untuk membuat tanda tangan HMAC-SHA256 untuk memverifikasi keaslian payload webhook."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `crypto.randomBytes()` pada topik Kriptografi dengan node:crypto di Node.js?",
            "options": [
              "menyimpan referensi objek tanpa menghalangi Garbage Collector membersihkannya",
              "serangan manipulasi __proto__ lewat merge objek tak tersaring yang merusak logika aplikasi",
              "menghasilkan token acak kriptografis untuk sesi atau reset kata sandi",
              "sinyal interupsi yang dikirim saat pengembang menekan Ctrl+C di terminal"
            ],
            "a": 2,
            "explain": "crypto.randomBytes() berperan untuk menghasilkan token acak kriptografis untuk sesi atau reset kata sandi."
          }
        ]
      },
      {
        "id": "nodejs-16",
        "level": "Menengah",
        "title": "Child Process & Eksekusi CLI",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Node.js (Child Process & Eksekusi CLI), perintah atau konsep yang berfungsi untuk menjalankan proses anak secara streaming tanpa menampung seluruh output di RAM adalah",
            "options": [
              "Non-Blocking I/O",
              "spawn()",
              "npm ci",
              "fs.readFile()"
            ],
            "a": 1,
            "explain": "spawn() digunakan untuk menjalankan proses anak secara streaming tanpa menampung seluruh output di RAM."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Child Process & Eksekusi CLI), perintah atau konsep yang berfungsi untuk menjalankan berkas biner langsung tanpa shell sehingga lebih aman dari command injection adalah",
            "options": [
              "path.join()",
              "process.exit(1)",
              "execFile()",
              "http.createServer()"
            ],
            "a": 2,
            "explain": "execFile() digunakan untuk menjalankan berkas biner langsung tanpa shell sehingga lebih aman dari command injection."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Child Process & Eksekusi CLI), perintah atau konsep yang berfungsi untuk meluncurkan proses Node.js anak baru yang dilengkapi kanal komunikasi IPC bawaan adalah",
            "options": [
              "Call Stack",
              "buf.toString(\"base64\")",
              "Transform Stream",
              "fork()"
            ],
            "a": 3,
            "explain": "fork() digunakan untuk meluncurkan proses Node.js anak baru yang dilengkapi kanal komunikasi IPC bawaan."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Child Process & Eksekusi CLI), perintah atau konsep yang berfungsi untuk celah keamanan fatal saat memasukkan input pengguna mentah ke string perintah exec() adalah",
            "options": [
              "Command Injection",
              "Backpressure",
              "emitter.off()",
              "Error-Handling Middleware"
            ],
            "a": 0,
            "explain": "Command Injection digunakan untuk celah keamanan fatal saat memasukkan input pengguna mentah ke string perintah exec()."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Child Process & Eksekusi CLI), perintah atau konsep yang berfungsi untuk menangkap keluaran standar dan galat dari proses anak secara real-time adalah",
            "options": [
              "next()",
              "stdout / stderr pipe",
              "Operational Error",
              "beforeEach()"
            ],
            "a": 1,
            "explain": "stdout / stderr pipe digunakan untuk menangkap keluaran standar dan galat dari proses anak secara real-time."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Node.js berikut agar dapat menjalankan proses anak secara streaming tanpa menampung seluruh output di RAM:",
            "code": "const cp = ___(\"git\", [\"status\"]);",
            "accept": [
              "spawn"
            ],
            "explain": "Gunakan spawn untuk menjalankan proses anak secara streaming tanpa menampung seluruh output di RAM."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `execFile()` pada topik Child Process & Eksekusi CLI di Node.js?",
            "options": [
              "menjalankan beberapa proses worker Node.js yang berbagi port server sama lintas core CPU",
              "sumber memory leak klasik ketika data terus dimasukkan ke objek global tanpa batas atau TTL",
              "menjalankan berkas biner langsung tanpa shell sehingga lebih aman dari command injection",
              "penerusan metadata request otomatis ke logger dan klien HTTP keluar"
            ],
            "a": 2,
            "explain": "execFile() berperan untuk menjalankan berkas biner langsung tanpa shell sehingga lebih aman dari command injection."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `fork()` pada topik Child Process & Eksekusi CLI di Node.js?",
            "options": [
              "melacak latensi satu permintaan melintasi banyak layanan memakai traceId dari konteks",
              "menangkap sinyal penghentian dari Docker/Kubernetes untuk menutup server dengan bersih",
              "menghemat bandwidth dengan membiarkan klien memakai cache saat sumber daya belum berubah",
              "meluncurkan proses Node.js anak baru yang dilengkapi kanal komunikasi IPC bawaan"
            ],
            "a": 3,
            "explain": "fork() berperan untuk meluncurkan proses Node.js anak baru yang dilengkapi kanal komunikasi IPC bawaan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Command Injection` pada topik Child Process & Eksekusi CLI di Node.js?",
            "options": [
              "celah keamanan fatal saat memasukkan input pengguna mentah ke string perintah exec()",
              "memperkecil ukuran respons teks/JSON sebelum dikirim melalui jaringan",
              "menyalin dalam (deep clone) objek kompleks secara native tanpa trik JSON.stringify",
              "standar terbuka untuk mengumpulkan trace, metrik, dan log terdistribusi dari layanan Node.js"
            ],
            "a": 0,
            "explain": "Command Injection berperan untuk celah keamanan fatal saat memasukkan input pengguna mentah ke string perintah exec()."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `stdout / stderr pipe` pada topik Child Process & Eksekusi CLI di Node.js?",
            "options": [
              "mendukung impor ESM dan CommonJS sekaligus melalui field exports di package.json",
              "menangkap keluaran standar dan galat dari proses anak secara real-time",
              "menangani terminasi TLS/HTTPS, kompresi statis, dan pembagian beban di depan Node.js",
              "memastikan deployment baru berjalan mulus tanpa memutus permintaan pengguna"
            ],
            "a": 1,
            "explain": "stdout / stderr pipe berperan untuk menangkap keluaran standar dan galat dari proses anak secara real-time."
          }
        ]
      },
      {
        "id": "nodejs-17",
        "level": "Menengah",
        "title": "Worker Threads & Komputasi CPU",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Node.js (Worker Threads & Komputasi CPU), perintah atau konsep yang berfungsi untuk menjalankan komputasi berat JavaScript di thread terpisah tanpa memblokir event loop utama adalah",
            "options": [
              "node:worker_threads",
              "new URL(req.url, base)",
              "stream.pipeline()",
              "Event \"error\" tak ditangani"
            ],
            "a": 0,
            "explain": "node:worker_threads digunakan untuk menjalankan komputasi berat JavaScript di thread terpisah tanpa memblokir event loop utama."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Worker Threads & Komputasi CPU), perintah atau konsep yang berfungsi untuk mengirim hasil perhitungan dari Worker Thread kembali ke thread utama adalah",
            "options": [
              "emitter.once()",
              "parentPort.postMessage()",
              "FormData & Blob",
              "unhandledRejection"
            ],
            "a": 1,
            "explain": "parentPort.postMessage() digunakan untuk mengirim hasil perhitungan dari Worker Thread kembali ke thread utama."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Worker Threads & Komputasi CPU), perintah atau konsep yang berfungsi untuk data awal yang dikirimkan dari thread utama saat instansiasi Worker baru adalah",
            "options": [
              "try / catch async",
              "describe() & it()",
              "workerData",
              "crypto.randomBytes()"
            ],
            "a": 2,
            "explain": "workerData digunakan untuk data awal yang dikirimkan dari thread utama saat instansiasi Worker baru."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Worker Threads & Komputasi CPU), perintah atau konsep yang berfungsi untuk berbagi blok memori biner langsung antar thread tanpa menyalin data adalah",
            "options": [
              "crypto.createHmac()",
              "node:worker_threads",
              "Database Transaction",
              "SharedArrayBuffer"
            ],
            "a": 3,
            "explain": "SharedArrayBuffer digunakan untuk berbagi blok memori biner langsung antar thread tanpa menyalin data."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Worker Threads & Komputasi CPU), perintah atau konsep yang berfungsi untuk kumpulan thread libuv (default 4) untuk operasi fs, dns, dan crypto asinkron adalah",
            "options": [
              "Thread Pool (UV_THREADPOOL_SIZE)",
              "Parameterized Query",
              "Server-Sent Events (SSE)",
              "node:cluster"
            ],
            "a": 0,
            "explain": "Thread Pool (UV_THREADPOOL_SIZE) digunakan untuk kumpulan thread libuv (default 4) untuk operasi fs, dns, dan crypto asinkron."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Node.js berikut agar dapat menjalankan komputasi berat JavaScript di thread terpisah tanpa memblokir event loop utama:",
            "code": "import { Worker } from \"node:___\";",
            "accept": [
              "worker_threads"
            ],
            "explain": "Gunakan worker_threads untuk menjalankan komputasi berat JavaScript di thread terpisah tanpa memblokir event loop utama."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Node.js berikut agar dapat mengirim hasil perhitungan dari Worker Thread kembali ke thread utama:",
            "code": "parentPort.___(hasil);",
            "accept": [
              "postMessage"
            ],
            "explain": "Gunakan postMessage untuk mengirim hasil perhitungan dari Worker Thread kembali ke thread utama."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `workerData` pada topik Worker Threads & Komputasi CPU di Node.js?",
            "options": [
              "mengukur waktu respons persentil atas agar lonjakan latensi terdeteksi akurat",
              "memproses berkas besar dengan backpressure dan pembersihan error otomatis",
              "data awal yang dikirimkan dari thread utama saat instansiasi Worker baru",
              "memproses banyak permintaan jaringan serentak tanpa menunggu operasi disk selesai"
            ],
            "a": 2,
            "explain": "workerData berperan untuk data awal yang dikirimkan dari thread utama saat instansiasi Worker baru."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `SharedArrayBuffer` pada topik Worker Threads & Komputasi CPU di Node.js?",
            "options": [
              "menjalankan berkas JavaScript langsung dari terminal menggunakan runtime Node.js",
              "mendapatkan URL absolut berkas modul ESM yang sedang dieksekusi",
              "menggabungkan segmen jalur direktori secara aman lintas Windows dan Linux",
              "berbagi blok memori biner langsung antar thread tanpa menyalin data"
            ],
            "a": 3,
            "explain": "SharedArrayBuffer berperan untuk berbagi blok memori biner langsung antar thread tanpa menyalin data."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Thread Pool (UV_THREADPOOL_SIZE)` pada topik Worker Threads & Komputasi CPU di Node.js?",
            "options": [
              "kumpulan thread libuv (default 4) untuk operasi fs, dns, dan crypto asinkron",
              "API sistem berkas modern berbasis Promise yang bersih dipakai bersama async/await",
              "array berisi argumen baris perintah yang diteruskan saat menjalankan skrip Node.js",
              "tumpukan eksekusi fungsi JavaScript tunggal yang memproses kode sinkron"
            ],
            "a": 0,
            "explain": "Thread Pool (UV_THREADPOOL_SIZE) berperan untuk kumpulan thread libuv (default 4) untuk operasi fs, dns, dan crypto asinkron."
          }
        ]
      },
      {
        "id": "nodejs-18",
        "level": "Menengah",
        "title": "Koneksi Database & Connection Pool",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Node.js (Koneksi Database & Connection Pool), perintah atau konsep yang berfungsi untuk menggunakan ulang koneksi database terbuka agar tidak membuang waktu handshake tiap query adalah",
            "options": [
              "node --test",
              "crypto.timingSafeEqual()",
              "stdout / stderr pipe",
              "Connection Pool"
            ],
            "a": 3,
            "explain": "Connection Pool digunakan untuk menggunakan ulang koneksi database terbuka agar tidak membuang waktu handshake tiap query."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Koneksi Database & Connection Pool), perintah atau konsep yang berfungsi untuk memisahkan sintaks SQL dan nilai parameter untuk mencegah SQL Injection sepenuhnya adalah",
            "options": [
              "Parameterized Query",
              "Command Injection",
              "Connection Pool",
              "Heartbeat (Ping/Pong)"
            ],
            "a": 0,
            "explain": "Parameterized Query digunakan untuk memisahkan sintaks SQL dan nilai parameter untuk mencegah SQL Injection sepenuhnya."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Koneksi Database & Connection Pool), perintah atau konsep yang berfungsi untuk menjamin sekumpulan operasi tulis berhasil semua (COMMIT) atau batal semua (ROLLBACK) adalah",
            "options": [
              "HTTP Upgrade Handshake",
              "Database Transaction",
              "Log Level (info/warn/error)",
              "Heap Snapshot"
            ],
            "a": 1,
            "explain": "Database Transaction digunakan untuk menjamin sekumpulan operasi tulis berhasil semua (COMMIT) atau batal semua (ROLLBACK)."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Koneksi Database & Connection Pool), perintah atau konsep yang berfungsi untuk menutup seluruh koneksi pool secara rapi saat server menerima sinyal shutdown adalah",
            "options": [
              "Stateless Session (Redis)",
              "als.run(store, fn)",
              "pool.end()",
              "npm audit"
            ],
            "a": 2,
            "explain": "pool.end() digunakan untuk menutup seluruh koneksi pool secara rapi saat server menerima sinyal shutdown."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Koneksi Database & Connection Pool), perintah atau konsep yang berfungsi untuk membatasi durasi maksimum query agar satu query lambat tidak menghabiskan seluruh pool adalah",
            "options": [
              "Security Headers (Helmet)",
              "Readiness Probe",
              "Readable.toWeb()",
              "Query Timeout"
            ],
            "a": 3,
            "explain": "Query Timeout digunakan untuk membatasi durasi maksimum query agar satu query lambat tidak menghabiskan seluruh pool."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Connection Pool` pada topik Koneksi Database & Connection Pool di Node.js?",
            "options": [
              "menjaga layanan inti tetap responsif dengan fallback atau circuit breaker saat dependensi eksternal turun",
              "pustaka C lintas platform yang menangani event loop dan I/O non-blocking di Node.js",
              "mengekspor fungsi atau objek dari berkas CommonJS agar bisa dipakai file lain",
              "menggunakan ulang koneksi database terbuka agar tidak membuang waktu handshake tiap query"
            ],
            "a": 3,
            "explain": "Connection Pool berperan untuk menggunakan ulang koneksi database terbuka agar tidak membuang waktu handshake tiap query."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Parameterized Query` pada topik Koneksi Database & Connection Pool di Node.js?",
            "options": [
              "memisahkan sintaks SQL dan nilai parameter untuk mencegah SQL Injection sepenuhnya",
              "awalan protokol node: untuk mengimpor modul inti bawaan secara eksplisit dan aman",
              "menjalankan paket CLI dari node_modules atau sementara tanpa instalasi global",
              "memuat berkas .env secara native di Node.js 20+ tanpa pustaka dotenv tambahan"
            ],
            "a": 0,
            "explain": "Parameterized Query berperan untuk memisahkan sintaks SQL dan nilai parameter untuk mencegah SQL Injection sepenuhnya."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Database Transaction` pada topik Koneksi Database & Connection Pool di Node.js?",
            "options": [
              "membaca variabel lingkungan seperti PORT dan rahasia API saat runtime",
              "menjamin sekumpulan operasi tulis berhasil semua (COMMIT) atau batal semua (ROLLBACK)",
              "menjalankan callback pada fase check event loop tepat setelah operasi I/O poll",
              "mengurai pathname dan query parameter permintaan HTTP secara aman"
            ],
            "a": 1,
            "explain": "Database Transaction berperan untuk menjamin sekumpulan operasi tulis berhasil semua (COMMIT) atau batal semua (ROLLBACK)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `pool.end()` pada topik Koneksi Database & Connection Pool di Node.js?",
            "options": [
              "mengikat server pada port jaringan tertentu untuk mulai menerima koneksi",
              "membaca berkas berukuran besar secara bertahap per potongan (chunk) agar hemat RAM",
              "menutup seluruh koneksi pool secara rapi saat server menerima sinyal shutdown",
              "mendaftarkan listener yang otomatis dihapus setelah terpanggil satu kali"
            ],
            "a": 2,
            "explain": "pool.end() berperan untuk menutup seluruh koneksi pool secara rapi saat server menerima sinyal shutdown."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Query Timeout` pada topik Koneksi Database & Connection Pool di Node.js?",
            "options": [
              "memicu sebuah event bernama sekaligus meneruskan data payload ke seluruh listener",
              "properti boolean yang bernilai true hanya saat kode status HTTP berada di rentang 200–299",
              "menangkap Promise yang ditolak di dalam fungsi async agar tidak menjadi unhandled rejection",
              "membatasi durasi maksimum query agar satu query lambat tidak menghabiskan seluruh pool"
            ],
            "a": 3,
            "explain": "Query Timeout berperan untuk membatasi durasi maksimum query agar satu query lambat tidak menghabiskan seluruh pool."
          }
        ]
      },
      {
        "id": "nodejs-19",
        "level": "Menengah",
        "title": "WebSocket & Komunikasi Real-Time",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Node.js (WebSocket & Komunikasi Real-Time), perintah atau konsep yang berfungsi untuk koneksi dua arah persisten di mana server bisa mendorong data ke klien kapan saja adalah",
            "options": [
              "node --inspect",
              "Zero-Downtime Restart",
              "Full-Duplex Connection",
              "AsyncLocalStorage"
            ],
            "a": 2,
            "explain": "Full-Duplex Connection digunakan untuk koneksi dua arah persisten di mana server bisa mendorong data ke klien kapan saja."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (WebSocket & Komunikasi Real-Time), perintah atau konsep yang berfungsi untuk proses peningkatan koneksi HTTP 101 Switching Protocols menjadi koneksi WebSocket adalah",
            "options": [
              "--max-old-space-size",
              "ReDoS (Regex DoS)",
              "Shutdown Timeout Failsafe",
              "HTTP Upgrade Handshake"
            ],
            "a": 3,
            "explain": "HTTP Upgrade Handshake digunakan untuk proses peningkatan koneksi HTTP 101 Switching Protocols menjadi koneksi WebSocket."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (WebSocket & Komunikasi Real-Time), perintah atau konsep yang berfungsi untuk mendeteksi koneksi klien yang terputus diam-diam dan menjaga koneksi tetap hidup adalah",
            "options": [
              "Heartbeat (Ping/Pong)",
              "SIGINT",
              "Keep-Alive Pooling",
              "tsx / esbuild"
            ],
            "a": 0,
            "explain": "Heartbeat (Ping/Pong) digunakan untuk mendeteksi koneksi klien yang terputus diam-diam dan menjaga koneksi tetap hidup."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (WebSocket & Komunikasi Real-Time), perintah atau konsep yang berfungsi untuk alternatif ringan satu arah dari server ke klien memakai koneksi HTTP standar adalah",
            "options": [
              "Native Type Stripping",
              "Server-Sent Events (SSE)",
              "Health Endpoint (/healthz)",
              "Graceful Degradation"
            ],
            "a": 1,
            "explain": "Server-Sent Events (SSE) digunakan untuk alternatif ringan satu arah dari server ke klien memakai koneksi HTTP standar."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (WebSocket & Komunikasi Real-Time), perintah atau konsep yang berfungsi untuk mengirim pesan real-time hanya ke grup klien tertentu yang berlangganan topik sama adalah",
            "options": [
              "Immutable Lockfile Install",
              "libuv",
              "Broadcast Room",
              "module.exports"
            ],
            "a": 2,
            "explain": "Broadcast Room digunakan untuk mengirim pesan real-time hanya ke grup klien tertentu yang berlangganan topik sama."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Full-Duplex Connection` pada topik WebSocket & Komunikasi Real-Time di Node.js?",
            "options": [
              "antrean prioritas tinggi (Promise.then, queueMicrotask) yang dijalankan sebelum fase timer berikutnya",
              "menutup aliran respons dan mengirimkan data akhir ke klien",
              "koneksi dua arah persisten di mana server bisa mendorong data ke klien kapan saja",
              "kelas TypedArray standar JavaScript yang menjadi dasar pewarisan Buffer di Node.js"
            ],
            "a": 2,
            "explain": "Full-Duplex Connection berperan untuk koneksi dua arah persisten di mana server bisa mendorong data ke klien kapan saja."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `HTTP Upgrade Handshake` pada topik WebSocket & Komunikasi Real-Time di Node.js?",
            "options": [
              "mengalokasikan Buffer baru berukuran tetap yang diisi nol demi keamanan memori",
              "mendaftarkan fungsi pendengar yang dipanggil setiap kali event tertentu dipancarkan",
              "klien HTTP/1.1 berkecepatan tinggi yang menjadi mesin di balik fetch() bawaan Node.js",
              "proses peningkatan koneksi HTTP 101 Switching Protocols menjadi koneksi WebSocket"
            ],
            "a": 3,
            "explain": "HTTP Upgrade Handshake berperan untuk proses peningkatan koneksi HTTP 101 Switching Protocols menjadi koneksi WebSocket."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Heartbeat (Ping/Pong)` pada topik WebSocket & Komunikasi Real-Time di Node.js?",
            "options": [
              "mendeteksi koneksi klien yang terputus diam-diam dan menjaga koneksi tetap hidup",
              "membatalkan permintaan fetch otomatis jika melebihi batas waktu milidetik",
              "membatasi jumlah permintaan per IP dalam jendela waktu untuk mencegah penyalahgunaan API",
              "menjalankan seluruh berkas uji secara otomatis memakai test runner bawaan Node.js"
            ],
            "a": 0,
            "explain": "Heartbeat (Ping/Pong) berperan untuk mendeteksi koneksi klien yang terputus diam-diam dan menjaga koneksi tetap hidup."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Server-Sent Events (SSE)` pada topik WebSocket & Komunikasi Real-Time di Node.js?",
            "options": [
              "menjalankan banyak tugas paralel dan tetap mengembalikan status tiap tugas meski sebagian gagal",
              "alternatif ringan satu arah dari server ke klien memakai koneksi HTTP standar",
              "fungsi hash kata sandi lambat yang tahan serangan brute-force GPU",
              "celah keamanan fatal saat memasukkan input pengguna mentah ke string perintah exec()"
            ],
            "a": 1,
            "explain": "Server-Sent Events (SSE) berperan untuk alternatif ringan satu arah dari server ke klien memakai koneksi HTTP standar."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Broadcast Room` pada topik WebSocket & Komunikasi Real-Time di Node.js?",
            "options": [
              "meluncurkan proses Node.js anak baru yang dilengkapi kanal komunikasi IPC bawaan",
              "kumpulan thread libuv (default 4) untuk operasi fs, dns, dan crypto asinkron",
              "mengirim pesan real-time hanya ke grup klien tertentu yang berlangganan topik sama",
              "proses peningkatan koneksi HTTP 101 Switching Protocols menjadi koneksi WebSocket"
            ],
            "a": 2,
            "explain": "Broadcast Room berperan untuk mengirim pesan real-time hanya ke grup klien tertentu yang berlangganan topik sama."
          }
        ]
      },
      {
        "id": "nodejs-20",
        "level": "Menengah",
        "title": "Logging Terstruktur & Debugging",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Node.js (Logging Terstruktur & Debugging), perintah atau konsep yang berfungsi untuk mencatat log dalam format JSON (seperti Pino) agar mudah dicari dan diindeks di produksi adalah",
            "options": [
              "ETag & 304 Not Modified",
              "Structured JSON Logging",
              "AbortController",
              "perf_hooks.performance"
            ],
            "a": 1,
            "explain": "Structured JSON Logging digunakan untuk mencatat log dalam format JSON (seperti Pino) agar mudah dicari dan diindeks di produksi."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Logging Terstruktur & Debugging), perintah atau konsep yang berfungsi untuk membuka protokol debugger Chrome DevTools untuk breakpoint dan inspeksi memori adalah",
            "options": [
              "OpenTelemetry SDK",
              "Single-Responsibility Worker",
              "node --inspect",
              "V8 Engine"
            ],
            "a": 2,
            "explain": "node --inspect digunakan untuk membuka protokol debugger Chrome DevTools untuk breakpoint dan inspeksi memori."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Logging Terstruktur & Debugging), perintah atau konsep yang berfungsi untuk menyematkan ID unik di setiap log permintaan agar alur satu request mudah dilacak adalah",
            "options": [
              "node:test + node:assert",
              "require()",
              "npm run",
              "Request Correlation ID"
            ],
            "a": 3,
            "explain": "Request Correlation ID digunakan untuk menyematkan ID unik di setiap log permintaan agar alur satu request mudah dilacak."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Logging Terstruktur & Debugging), perintah atau konsep yang berfungsi untuk mengelompokkan tingkat keparahan log agar produksi tidak dibanjiri log debug adalah",
            "options": [
              "Log Level (info/warn/error)",
              "devDependencies",
              "path.resolve()",
              "process.nextTick()"
            ],
            "a": 0,
            "explain": "Log Level (info/warn/error) digunakan untuk mengelompokkan tingkat keparahan log agar produksi tidak dibanjiri log debug."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Logging Terstruktur & Debugging), perintah atau konsep yang berfungsi untuk menyembunyikan password, token, dan Authorization header agar tidak bocor ke berkas log adalah",
            "options": [
              "Microtask Queue",
              "Redaksi Data Sensitif",
              "res.end()",
              "Uint8Array"
            ],
            "a": 1,
            "explain": "Redaksi Data Sensitif digunakan untuk menyembunyikan password, token, dan Authorization header agar tidak bocor ke berkas log."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Structured JSON Logging` pada topik Logging Terstruktur & Debugging di Node.js?",
            "options": [
              "middleware khusus berparameter 4 (err, req, res, next) untuk menangkap error terpusat",
              "mencatat log dalam format JSON (seperti Pino) agar mudah dicari dan diindeks di produksi",
              "membuat turunan kelas Error dengan properti statusCode untuk respons API yang konsisten",
              "menghasilkan pengenal unik UUID v4 yang aman secara kriptografis"
            ],
            "a": 1,
            "explain": "Structured JSON Logging berperan untuk mencatat log dalam format JSON (seperti Pino) agar mudah dicari dan diindeks di produksi."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Node.js berikut agar dapat membuka protokol debugger Chrome DevTools untuk breakpoint dan inspeksi memori:",
            "code": "node ___ server.js",
            "accept": [
              "--inspect"
            ],
            "explain": "Gunakan --inspect untuk membuka protokol debugger Chrome DevTools untuk breakpoint dan inspeksi memori."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Request Correlation ID` pada topik Logging Terstruktur & Debugging di Node.js?",
            "options": [
              "data awal yang dikirimkan dari thread utama saat instansiasi Worker baru",
              "membatasi durasi maksimum query agar satu query lambat tidak menghabiskan seluruh pool",
              "membuka protokol debugger Chrome DevTools untuk breakpoint dan inspeksi memori",
              "menyematkan ID unik di setiap log permintaan agar alur satu request mudah dilacak"
            ],
            "a": 3,
            "explain": "Request Correlation ID berperan untuk menyematkan ID unik di setiap log permintaan agar alur satu request mudah dilacak."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Log Level (info/warn/error)` pada topik Logging Terstruktur & Debugging di Node.js?",
            "options": [
              "mengelompokkan tingkat keparahan log agar produksi tidak dibanjiri log debug",
              "mencatat log dalam format JSON (seperti Pino) agar mudah dicari dan diindeks di produksi",
              "membedakan proses induk pengelola worker dari proses worker penangan trafik",
              "mengatur batas maksimum ukuran memori heap V8 sesuai jatah RAM container"
            ],
            "a": 0,
            "explain": "Log Level (info/warn/error) berperan untuk mengelompokkan tingkat keparahan log agar produksi tidak dibanjiri log debug."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Redaksi Data Sensitif` pada topik Logging Terstruktur & Debugging di Node.js?",
            "options": [
              "menyimpan referensi objek tanpa menghalangi Garbage Collector membersihkannya",
              "menyembunyikan password, token, dan Authorization header agar tidak bocor ke berkas log",
              "serangan manipulasi __proto__ lewat merge objek tak tersaring yang merusak logika aplikasi",
              "sinyal interupsi yang dikirim saat pengembang menekan Ctrl+C di terminal"
            ],
            "a": 1,
            "explain": "Redaksi Data Sensitif berperan untuk menyembunyikan password, token, dan Authorization header agar tidak bocor ke berkas log."
          }
        ]
      },
      {
        "id": "nodejs-21",
        "level": "Advance",
        "title": "Cluster Mode & Multi-Core Scaling",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Node.js (Cluster Mode & Multi-Core Scaling), perintah atau konsep yang berfungsi untuk menjalankan beberapa proses worker Node.js yang berbagi port server sama lintas core CPU adalah",
            "options": [
              "node:cluster",
              "node --watch",
              "package-lock.json",
              "fs.mkdir(..., { recursive: true })"
            ],
            "a": 0,
            "explain": "node:cluster digunakan untuk menjalankan beberapa proses worker Node.js yang berbagi port server sama lintas core CPU."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Cluster Mode & Multi-Core Scaling), perintah atau konsep yang berfungsi untuk mengetahui jumlah core CPU tersedia secara akurat untuk menentukan jumlah worker adalah",
            "options": [
              "fs.readFile()",
              "os.availableParallelism()",
              "process.cwd()",
              "res.writeHead(200, ...)"
            ],
            "a": 1,
            "explain": "os.availableParallelism() digunakan untuk mengetahui jumlah core CPU tersedia secara akurat untuk menentukan jumlah worker."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Cluster Mode & Multi-Core Scaling), perintah atau konsep yang berfungsi untuk membedakan proses induk pengelola worker dari proses worker penangan trafik adalah",
            "options": [
              "http.createServer()",
              "Buffer.concat()",
              "cluster.isPrimary",
              "for await (const chunk of stream)"
            ],
            "a": 2,
            "explain": "cluster.isPrimary digunakan untuk membedakan proses induk pengelola worker dari proses worker penangan trafik."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Cluster Mode & Multi-Core Scaling), perintah atau konsep yang berfungsi untuk memulai worker baru terlebih dahulu sebelum mematikan worker lama satu per satu adalah",
            "options": [
              "Transform Stream",
              "fetch() bawaan Node 18+",
              "CORS Header",
              "Zero-Downtime Restart"
            ],
            "a": 3,
            "explain": "Zero-Downtime Restart digunakan untuk memulai worker baru terlebih dahulu sebelum mematikan worker lama satu per satu."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Cluster Mode & Multi-Core Scaling), perintah atau konsep yang berfungsi untuk menyimpan sesi di luar memori proses agar semua worker cluster bisa melayani user yang sama adalah",
            "options": [
              "Stateless Session (Redis)",
              "Error-Handling Middleware",
              "Custom Error Class",
              "crypto.randomUUID()"
            ],
            "a": 0,
            "explain": "Stateless Session (Redis) digunakan untuk menyimpan sesi di luar memori proses agar semua worker cluster bisa melayani user yang sama."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Node.js berikut agar dapat menjalankan beberapa proses worker Node.js yang berbagi port server sama lintas core CPU:",
            "code": "import cluster from \"node:___\";",
            "accept": [
              "cluster"
            ],
            "explain": "Gunakan cluster untuk menjalankan beberapa proses worker Node.js yang berbagi port server sama lintas core CPU."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `os.availableParallelism()` pada topik Cluster Mode & Multi-Core Scaling di Node.js?",
            "options": [
              "menjalankan beberapa proses worker Node.js yang berbagi port server sama lintas core CPU",
              "mengetahui jumlah core CPU tersedia secara akurat untuk menentukan jumlah worker",
              "sumber memory leak klasik ketika data terus dimasukkan ke objek global tanpa batas atau TTL",
              "penerusan metadata request otomatis ke logger dan klien HTTP keluar"
            ],
            "a": 1,
            "explain": "os.availableParallelism() berperan untuk mengetahui jumlah core CPU tersedia secara akurat untuk menentukan jumlah worker."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `cluster.isPrimary` pada topik Cluster Mode & Multi-Core Scaling di Node.js?",
            "options": [
              "melacak latensi satu permintaan melintasi banyak layanan memakai traceId dari konteks",
              "menangkap sinyal penghentian dari Docker/Kubernetes untuk menutup server dengan bersih",
              "membedakan proses induk pengelola worker dari proses worker penangan trafik",
              "menghemat bandwidth dengan membiarkan klien memakai cache saat sumber daya belum berubah"
            ],
            "a": 2,
            "explain": "cluster.isPrimary berperan untuk membedakan proses induk pengelola worker dari proses worker penangan trafik."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Zero-Downtime Restart` pada topik Cluster Mode & Multi-Core Scaling di Node.js?",
            "options": [
              "memperkecil ukuran respons teks/JSON sebelum dikirim melalui jaringan",
              "menyalin dalam (deep clone) objek kompleks secara native tanpa trik JSON.stringify",
              "standar terbuka untuk mengumpulkan trace, metrik, dan log terdistribusi dari layanan Node.js",
              "memulai worker baru terlebih dahulu sebelum mematikan worker lama satu per satu"
            ],
            "a": 3,
            "explain": "Zero-Downtime Restart berperan untuk memulai worker baru terlebih dahulu sebelum mematikan worker lama satu per satu."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Stateless Session (Redis)` pada topik Cluster Mode & Multi-Core Scaling di Node.js?",
            "options": [
              "menyimpan sesi di luar memori proses agar semua worker cluster bisa melayani user yang sama",
              "mendukung impor ESM dan CommonJS sekaligus melalui field exports di package.json",
              "menangani terminasi TLS/HTTPS, kompresi statis, dan pembagian beban di depan Node.js",
              "memastikan deployment baru berjalan mulus tanpa memutus permintaan pengguna"
            ],
            "a": 0,
            "explain": "Stateless Session (Redis) berperan untuk menyimpan sesi di luar memori proses agar semua worker cluster bisa melayani user yang sama."
          }
        ]
      },
      {
        "id": "nodejs-22",
        "level": "Advance",
        "title": "Memory Leak & Heap Profiling",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Node.js (Memory Leak & Heap Profiling), perintah atau konsep yang berfungsi untuk potret alokasi objek di memori V8 untuk menemukan referensi yang gagal dibersihkan GC adalah",
            "options": [
              "Buffer.from()",
              "Backpressure",
              "emitter.off()",
              "Heap Snapshot"
            ],
            "a": 3,
            "explain": "Heap Snapshot digunakan untuk potret alokasi objek di memori V8 untuk menemukan referensi yang gagal dibersihkan GC."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Memory Leak & Heap Profiling), perintah atau konsep yang berfungsi untuk memantau rss, heapTotal, dan heapUsed secara berkala saat aplikasi berjalan adalah",
            "options": [
              "process.memoryUsage()",
              "Event \"error\" tak ditangani",
              "next()",
              "Operational Error"
            ],
            "a": 0,
            "explain": "process.memoryUsage() digunakan untuk memantau rss, heapTotal, dan heapUsed secara berkala saat aplikasi berjalan."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Memory Leak & Heap Profiling), perintah atau konsep yang berfungsi untuk sumber memory leak klasik ketika data terus dimasukkan ke objek global tanpa batas atau TTL adalah",
            "options": [
              "unhandledRejection",
              "Unbounded Map/Cache",
              "mock.fn()",
              "spawn()"
            ],
            "a": 1,
            "explain": "Unbounded Map/Cache digunakan untuk sumber memory leak klasik ketika data terus dimasukkan ke objek global tanpa batas atau TTL."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Memory Leak & Heap Profiling), perintah atau konsep yang berfungsi untuk menyimpan referensi objek tanpa menghalangi Garbage Collector membersihkannya adalah",
            "options": [
              "crypto.randomBytes()",
              "parentPort.postMessage()",
              "WeakMap / WeakRef",
              "pool.end()"
            ],
            "a": 2,
            "explain": "WeakMap / WeakRef digunakan untuk menyimpan referensi objek tanpa menghalangi Garbage Collector membersihkannya."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Memory Leak & Heap Profiling), perintah atau konsep yang berfungsi untuk mengatur batas maksimum ukuran memori heap V8 sesuai jatah RAM container adalah",
            "options": [
              "Database Transaction",
              "Broadcast Room",
              "os.availableParallelism()",
              "--max-old-space-size"
            ],
            "a": 3,
            "explain": "--max-old-space-size digunakan untuk mengatur batas maksimum ukuran memori heap V8 sesuai jatah RAM container."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Heap Snapshot` pada topik Memory Leak & Heap Profiling di Node.js?",
            "options": [
              "memeriksa daftar kerentanan keamanan yang diketahui pada pohon dependensi proyek",
              "menyimpan hasil sering diakses di memori dengan membuang entri paling lama tak dipakai",
              "mengubah aliran byte Uint8Array menjadi string UTF-8 secara streaming",
              "potret alokasi objek di memori V8 untuk menemukan referensi yang gagal dibersihkan GC"
            ],
            "a": 3,
            "explain": "Heap Snapshot berperan untuk potret alokasi objek di memori V8 untuk menemukan referensi yang gagal dibersihkan GC."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Node.js berikut agar dapat memantau rss, heapTotal, dan heapUsed secara berkala saat aplikasi berjalan:",
            "code": "console.log(process.___());",
            "accept": [
              "memoryUsage"
            ],
            "explain": "Gunakan memoryUsage untuk memantau rss, heapTotal, dan heapUsed secara berkala saat aplikasi berjalan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Unbounded Map/Cache` pada topik Memory Leak & Heap Profiling di Node.js?",
            "options": [
              "mengukur waktu respons persentil atas agar lonjakan latensi terdeteksi akurat",
              "sumber memory leak klasik ketika data terus dimasukkan ke objek global tanpa batas atau TTL",
              "memproses berkas besar dengan backpressure dan pembersihan error otomatis",
              "memproses banyak permintaan jaringan serentak tanpa menunggu operasi disk selesai"
            ],
            "a": 1,
            "explain": "Unbounded Map/Cache berperan untuk sumber memory leak klasik ketika data terus dimasukkan ke objek global tanpa batas atau TTL."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `WeakMap / WeakRef` pada topik Memory Leak & Heap Profiling di Node.js?",
            "options": [
              "menjalankan berkas JavaScript langsung dari terminal menggunakan runtime Node.js",
              "mendapatkan URL absolut berkas modul ESM yang sedang dieksekusi",
              "menyimpan referensi objek tanpa menghalangi Garbage Collector membersihkannya",
              "menggabungkan segmen jalur direktori secara aman lintas Windows dan Linux"
            ],
            "a": 2,
            "explain": "WeakMap / WeakRef berperan untuk menyimpan referensi objek tanpa menghalangi Garbage Collector membersihkannya."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `--max-old-space-size` pada topik Memory Leak & Heap Profiling di Node.js?",
            "options": [
              "API sistem berkas modern berbasis Promise yang bersih dipakai bersama async/await",
              "array berisi argumen baris perintah yang diteruskan saat menjalankan skrip Node.js",
              "tumpukan eksekusi fungsi JavaScript tunggal yang memproses kode sinkron",
              "mengatur batas maksimum ukuran memori heap V8 sesuai jatah RAM container"
            ],
            "a": 3,
            "explain": "--max-old-space-size berperan untuk mengatur batas maksimum ukuran memori heap V8 sesuai jatah RAM container."
          }
        ]
      },
      {
        "id": "nodejs-23",
        "level": "Advance",
        "title": "AsyncLocalStorage & Konteks Request",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Node.js (AsyncLocalStorage & Konteks Request), perintah atau konsep yang berfungsi untuk menyimpan konteks per-request (seperti userId/traceId) lintas pemanggilan async tanpa oper argumen manual adalah",
            "options": [
              "node:assert/strict",
              "crypto.createHmac()",
              "AsyncLocalStorage",
              "node:worker_threads"
            ],
            "a": 2,
            "explain": "AsyncLocalStorage digunakan untuk menyimpan konteks per-request (seperti userId/traceId) lintas pemanggilan async tanpa oper argumen manual."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (AsyncLocalStorage & Konteks Request), perintah atau konsep yang berfungsi untuk membungkus eksekusi handler dalam konteks penyimpanan lokal asinkron yang terisolasi adalah",
            "options": [
              "stdout / stderr pipe",
              "Parameterized Query",
              "Server-Sent Events (SSE)",
              "als.run(store, fn)"
            ],
            "a": 3,
            "explain": "als.run(store, fn) digunakan untuk membungkus eksekusi handler dalam konteks penyimpanan lokal asinkron yang terisolasi."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (AsyncLocalStorage & Konteks Request), perintah atau konsep yang berfungsi untuk mengambil data konteks request aktif dari fungsi mana pun di dalam rantai async adalah",
            "options": [
              "als.getStore()",
              "Heartbeat (Ping/Pong)",
              "Redaksi Data Sensitif",
              "process.memoryUsage()"
            ],
            "a": 0,
            "explain": "als.getStore() digunakan untuk mengambil data konteks request aktif dari fungsi mana pun di dalam rantai async."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (AsyncLocalStorage & Konteks Request), perintah atau konsep yang berfungsi untuk melacak latensi satu permintaan melintasi banyak layanan memakai traceId dari konteks adalah",
            "options": [
              "Heap Snapshot",
              "Distributed Tracing",
              "als.getStore()",
              "Permission Model (--permission)"
            ],
            "a": 1,
            "explain": "Distributed Tracing digunakan untuk melacak latensi satu permintaan melintasi banyak layanan memakai traceId dari konteks."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (AsyncLocalStorage & Konteks Request), perintah atau konsep yang berfungsi untuk penerusan metadata request otomatis ke logger dan klien HTTP keluar adalah",
            "options": [
              "npm audit",
              "LRU Cache",
              "Context Propagation",
              "TextDecoderStream"
            ],
            "a": 2,
            "explain": "Context Propagation digunakan untuk penerusan metadata request otomatis ke logger dan klien HTTP keluar."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Node.js berikut agar dapat menyimpan konteks per-request (seperti userId/traceId) lintas pemanggilan async tanpa oper argumen manual:",
            "code": "import { ___ } from \"node:async_hooks\";",
            "accept": [
              "AsyncLocalStorage"
            ],
            "explain": "Gunakan AsyncLocalStorage untuk menyimpan konteks per-request (seperti userId/traceId) lintas pemanggilan async tanpa oper argumen manual."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `als.run(store, fn)` pada topik AsyncLocalStorage & Konteks Request di Node.js?",
            "options": [
              "awalan protokol node: untuk mengimpor modul inti bawaan secara eksplisit dan aman",
              "menjalankan paket CLI dari node_modules atau sementara tanpa instalasi global",
              "memuat berkas .env secara native di Node.js 20+ tanpa pustaka dotenv tambahan",
              "membungkus eksekusi handler dalam konteks penyimpanan lokal asinkron yang terisolasi"
            ],
            "a": 3,
            "explain": "als.run(store, fn) berperan untuk membungkus eksekusi handler dalam konteks penyimpanan lokal asinkron yang terisolasi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `als.getStore()` pada topik AsyncLocalStorage & Konteks Request di Node.js?",
            "options": [
              "mengambil data konteks request aktif dari fungsi mana pun di dalam rantai async",
              "membaca variabel lingkungan seperti PORT dan rahasia API saat runtime",
              "menjalankan callback pada fase check event loop tepat setelah operasi I/O poll",
              "mengurai pathname dan query parameter permintaan HTTP secara aman"
            ],
            "a": 0,
            "explain": "als.getStore() berperan untuk mengambil data konteks request aktif dari fungsi mana pun di dalam rantai async."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Distributed Tracing` pada topik AsyncLocalStorage & Konteks Request di Node.js?",
            "options": [
              "mengikat server pada port jaringan tertentu untuk mulai menerima koneksi",
              "melacak latensi satu permintaan melintasi banyak layanan memakai traceId dari konteks",
              "membaca berkas berukuran besar secara bertahap per potongan (chunk) agar hemat RAM",
              "mendaftarkan listener yang otomatis dihapus setelah terpanggil satu kali"
            ],
            "a": 1,
            "explain": "Distributed Tracing berperan untuk melacak latensi satu permintaan melintasi banyak layanan memakai traceId dari konteks."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Context Propagation` pada topik AsyncLocalStorage & Konteks Request di Node.js?",
            "options": [
              "memicu sebuah event bernama sekaligus meneruskan data payload ke seluruh listener",
              "properti boolean yang bernilai true hanya saat kode status HTTP berada di rentang 200–299",
              "penerusan metadata request otomatis ke logger dan klien HTTP keluar",
              "menangkap Promise yang ditolak di dalam fungsi async agar tidak menjadi unhandled rejection"
            ],
            "a": 2,
            "explain": "Context Propagation berperan untuk penerusan metadata request otomatis ke logger dan klien HTTP keluar."
          }
        ]
      },
      {
        "id": "nodejs-24",
        "level": "Advance",
        "title": "Keamanan Produksi Node.js",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Node.js (Keamanan Produksi Node.js), perintah atau konsep yang berfungsi untuk serangan manipulasi __proto__ lewat merge objek tak tersaring yang merusak logika aplikasi adalah",
            "options": [
              "Request Correlation ID",
              "Prototype Pollution",
              "Stateless Session (Redis)",
              "als.run(store, fn)"
            ],
            "a": 1,
            "explain": "Prototype Pollution digunakan untuk serangan manipulasi __proto__ lewat merge objek tak tersaring yang merusak logika aplikasi."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Keamanan Produksi Node.js), perintah atau konsep yang berfungsi untuk ekspresi reguler dengan backtracking eksponensial yang mampu membekukan event loop adalah",
            "options": [
              "AsyncLocalStorage",
              "Security Headers (Helmet)",
              "ReDoS (Regex DoS)",
              "Readiness Probe"
            ],
            "a": 2,
            "explain": "ReDoS (Regex DoS) digunakan untuk ekspresi reguler dengan backtracking eksponensial yang mampu membekukan event loop."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Keamanan Produksi Node.js), perintah atau konsep yang berfungsi untuk memasang header CSP, HSTS, dan X-Content-Type-Options untuk melindungi klien web adalah",
            "options": [
              "Shutdown Timeout Failsafe",
              "ReadableStream (Web)",
              "Source Maps (--enable-source-maps)",
              "Security Headers (Helmet)"
            ],
            "a": 3,
            "explain": "Security Headers (Helmet) digunakan untuk memasang header CSP, HSTS, dan X-Content-Type-Options untuk melindungi klien web."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Keamanan Produksi Node.js), perintah atau konsep yang berfungsi untuk memeriksa daftar kerentanan keamanan yang diketahui pada pohon dependensi proyek adalah",
            "options": [
              "npm audit",
              "tsx / esbuild",
              "CPU Profile (--cpu-prof)",
              "Event Loop + Worker Threads"
            ],
            "a": 0,
            "explain": "npm audit digunakan untuk memeriksa daftar kerentanan keamanan yang diketahui pada pohon dependensi proyek."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Keamanan Produksi Node.js), perintah atau konsep yang berfungsi untuk membatasi akses sistem berkas, child process, dan worker secara eksplisit di Node.js adalah",
            "options": [
              "Graceful Degradation",
              "Permission Model (--permission)",
              "node index.js",
              "import.meta.url"
            ],
            "a": 1,
            "explain": "Permission Model (--permission) digunakan untuk membatasi akses sistem berkas, child process, dan worker secara eksplisit di Node.js."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Prototype Pollution` pada topik Keamanan Produksi Node.js di Node.js?",
            "options": [
              "antrean prioritas tinggi (Promise.then, queueMicrotask) yang dijalankan sebelum fase timer berikutnya",
              "serangan manipulasi __proto__ lewat merge objek tak tersaring yang merusak logika aplikasi",
              "menutup aliran respons dan mengirimkan data akhir ke klien",
              "kelas TypedArray standar JavaScript yang menjadi dasar pewarisan Buffer di Node.js"
            ],
            "a": 1,
            "explain": "Prototype Pollution berperan untuk serangan manipulasi __proto__ lewat merge objek tak tersaring yang merusak logika aplikasi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `ReDoS (Regex DoS)` pada topik Keamanan Produksi Node.js di Node.js?",
            "options": [
              "mengalokasikan Buffer baru berukuran tetap yang diisi nol demi keamanan memori",
              "mendaftarkan fungsi pendengar yang dipanggil setiap kali event tertentu dipancarkan",
              "ekspresi reguler dengan backtracking eksponensial yang mampu membekukan event loop",
              "klien HTTP/1.1 berkecepatan tinggi yang menjadi mesin di balik fetch() bawaan Node.js"
            ],
            "a": 2,
            "explain": "ReDoS (Regex DoS) berperan untuk ekspresi reguler dengan backtracking eksponensial yang mampu membekukan event loop."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Security Headers (Helmet)` pada topik Keamanan Produksi Node.js di Node.js?",
            "options": [
              "membatalkan permintaan fetch otomatis jika melebihi batas waktu milidetik",
              "membatasi jumlah permintaan per IP dalam jendela waktu untuk mencegah penyalahgunaan API",
              "menjalankan seluruh berkas uji secara otomatis memakai test runner bawaan Node.js",
              "memasang header CSP, HSTS, dan X-Content-Type-Options untuk melindungi klien web"
            ],
            "a": 3,
            "explain": "Security Headers (Helmet) berperan untuk memasang header CSP, HSTS, dan X-Content-Type-Options untuk melindungi klien web."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Node.js berikut agar dapat memeriksa daftar kerentanan keamanan yang diketahui pada pohon dependensi proyek:",
            "code": "npm ___",
            "accept": [
              "audit"
            ],
            "explain": "Gunakan audit untuk memeriksa daftar kerentanan keamanan yang diketahui pada pohon dependensi proyek."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Permission Model (--permission)` pada topik Keamanan Produksi Node.js di Node.js?",
            "options": [
              "meluncurkan proses Node.js anak baru yang dilengkapi kanal komunikasi IPC bawaan",
              "membatasi akses sistem berkas, child process, dan worker secara eksplisit di Node.js",
              "kumpulan thread libuv (default 4) untuk operasi fs, dns, dan crypto asinkron",
              "proses peningkatan koneksi HTTP 101 Switching Protocols menjadi koneksi WebSocket"
            ],
            "a": 1,
            "explain": "Permission Model (--permission) berperan untuk membatasi akses sistem berkas, child process, dan worker secara eksplisit di Node.js."
          }
        ]
      },
      {
        "id": "nodejs-25",
        "level": "Advance",
        "title": "Graceful Shutdown & Sinyal OS",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Node.js (Graceful Shutdown & Sinyal OS), perintah atau konsep yang berfungsi untuk menangkap sinyal penghentian dari Docker/Kubernetes untuk menutup server dengan bersih adalah",
            "options": [
              "process.on(\"SIGTERM\")",
              "Event Loop Lag Monitoring",
              "Native Type Stripping",
              "Health Endpoint (/healthz)"
            ],
            "a": 0,
            "explain": "process.on(\"SIGTERM\") digunakan untuk menangkap sinyal penghentian dari Docker/Kubernetes untuk menutup server dengan bersih."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Graceful Shutdown & Sinyal OS), perintah atau konsep yang berfungsi untuk berhenti menerima koneksi baru sembari menunggu permintaan yang sedang berjalan selesai adalah",
            "options": [
              "perf_hooks.performance",
              "server.close()",
              "Immutable Lockfile Install",
              "libuv"
            ],
            "a": 1,
            "explain": "server.close() digunakan untuk berhenti menerima koneksi baru sembari menunggu permintaan yang sedang berjalan selesai."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Graceful Shutdown & Sinyal OS), perintah atau konsep yang berfungsi untuk sinyal interupsi yang dikirim saat pengembang menekan Ctrl+C di terminal adalah",
            "options": [
              "V8 Engine",
              "node:fs",
              "SIGINT",
              "npx"
            ],
            "a": 2,
            "explain": "SIGINT digunakan untuk sinyal interupsi yang dikirim saat pengembang menekan Ctrl+C di terminal."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Graceful Shutdown & Sinyal OS), perintah atau konsep yang berfungsi untuk memaksa keluar setelah batas waktu (mis. 10 detik) jika ada koneksi hang tak kunjung tutup adalah",
            "options": [
              "npm run",
              "process.env",
              "setImmediate()",
              "Shutdown Timeout Failsafe"
            ],
            "a": 3,
            "explain": "Shutdown Timeout Failsafe digunakan untuk memaksa keluar setelah batas waktu (mis. 10 detik) jika ada koneksi hang tak kunjung tutup."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Graceful Shutdown & Sinyal OS), perintah atau konsep yang berfungsi untuk endpoint /ready yang mengembalikan 503 saat server sedang proses shutdown agar load balancer berhenti mengirim trafik adalah",
            "options": [
              "Readiness Probe",
              "process.nextTick()",
              "server.listen(port)",
              "fs.createReadStream()"
            ],
            "a": 0,
            "explain": "Readiness Probe digunakan untuk endpoint /ready yang mengembalikan 503 saat server sedang proses shutdown agar load balancer berhenti mengirim trafik."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Node.js berikut agar dapat menangkap sinyal penghentian dari Docker/Kubernetes untuk menutup server dengan bersih:",
            "code": "process.on(\"___\", shutdown);",
            "accept": [
              "SIGTERM"
            ],
            "explain": "Gunakan SIGTERM untuk menangkap sinyal penghentian dari Docker/Kubernetes untuk menutup server dengan bersih."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `server.close()` pada topik Graceful Shutdown & Sinyal OS di Node.js?",
            "options": [
              "menjalankan persiapan state bersih sebelum setiap kasus uji dieksekusi",
              "berhenti menerima koneksi baru sembari menunggu permintaan yang sedang berjalan selesai",
              "menjalankan berkas biner langsung tanpa shell sehingga lebih aman dari command injection",
              "berbagi blok memori biner langsung antar thread tanpa menyalin data"
            ],
            "a": 1,
            "explain": "server.close() berperan untuk berhenti menerima koneksi baru sembari menunggu permintaan yang sedang berjalan selesai."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `SIGINT` pada topik Graceful Shutdown & Sinyal OS di Node.js?",
            "options": [
              "data awal yang dikirimkan dari thread utama saat instansiasi Worker baru",
              "membatasi durasi maksimum query agar satu query lambat tidak menghabiskan seluruh pool",
              "sinyal interupsi yang dikirim saat pengembang menekan Ctrl+C di terminal",
              "membuka protokol debugger Chrome DevTools untuk breakpoint dan inspeksi memori"
            ],
            "a": 2,
            "explain": "SIGINT berperan untuk sinyal interupsi yang dikirim saat pengembang menekan Ctrl+C di terminal."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Shutdown Timeout Failsafe` pada topik Graceful Shutdown & Sinyal OS di Node.js?",
            "options": [
              "mencatat log dalam format JSON (seperti Pino) agar mudah dicari dan diindeks di produksi",
              "membedakan proses induk pengelola worker dari proses worker penangan trafik",
              "mengatur batas maksimum ukuran memori heap V8 sesuai jatah RAM container",
              "memaksa keluar setelah batas waktu (mis. 10 detik) jika ada koneksi hang tak kunjung tutup"
            ],
            "a": 3,
            "explain": "Shutdown Timeout Failsafe berperan untuk memaksa keluar setelah batas waktu (mis. 10 detik) jika ada koneksi hang tak kunjung tutup."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Readiness Probe` pada topik Graceful Shutdown & Sinyal OS di Node.js?",
            "options": [
              "endpoint /ready yang mengembalikan 503 saat server sedang proses shutdown agar load balancer berhenti mengirim trafik",
              "menyimpan referensi objek tanpa menghalangi Garbage Collector membersihkannya",
              "serangan manipulasi __proto__ lewat merge objek tak tersaring yang merusak logika aplikasi",
              "sinyal interupsi yang dikirim saat pengembang menekan Ctrl+C di terminal"
            ],
            "a": 0,
            "explain": "Readiness Probe berperan untuk endpoint /ready yang mengembalikan 503 saat server sedang proses shutdown agar load balancer berhenti mengirim trafik."
          }
        ]
      },
      {
        "id": "nodejs-26",
        "level": "Advance",
        "title": "Caching & Optimasi Performa",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Node.js (Caching & Optimasi Performa), perintah atau konsep yang berfungsi untuk menyimpan hasil sering diakses di memori dengan membuang entri paling lama tak dipakai adalah",
            "options": [
              "\"type\": \"module\"",
              "devDependencies",
              "path.resolve()",
              "LRU Cache"
            ],
            "a": 3,
            "explain": "LRU Cache digunakan untuk menyimpan hasil sering diakses di memori dengan membuang entri paling lama tak dipakai."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Caching & Optimasi Performa), perintah atau konsep yang berfungsi untuk memperkecil ukuran respons teks/JSON sebelum dikirim melalui jaringan adalah",
            "options": [
              "HTTP Compression (Brotli/Gzip)",
              "fs.mkdir(..., { recursive: true })",
              "Microtask Queue",
              "res.end()"
            ],
            "a": 0,
            "explain": "HTTP Compression (Brotli/Gzip) digunakan untuk memperkecil ukuran respons teks/JSON sebelum dikirim melalui jaringan."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Caching & Optimasi Performa), perintah atau konsep yang berfungsi untuk menghemat bandwidth dengan membiarkan klien memakai cache saat sumber daya belum berubah adalah",
            "options": [
              "res.writeHead(200, ...)",
              "ETag & 304 Not Modified",
              "Buffer.alloc()",
              "emitter.on()"
            ],
            "a": 1,
            "explain": "ETag & 304 Not Modified digunakan untuk menghemat bandwidth dengan membiarkan klien memakai cache saat sumber daya belum berubah."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Caching & Optimasi Performa), perintah atau konsep yang berfungsi untuk mengukur keterlambatan eksekusi timer dengan perf_hooks untuk mendeteksi beban CPU berlebih adalah",
            "options": [
              "for await (const chunk of stream)",
              "AbortSignal.timeout()",
              "Event Loop Lag Monitoring",
              "Rate Limiting"
            ],
            "a": 2,
            "explain": "Event Loop Lag Monitoring digunakan untuk mengukur keterlambatan eksekusi timer dengan perf_hooks untuk mendeteksi beban CPU berlebih."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Caching & Optimasi Performa), perintah atau konsep yang berfungsi untuk mempertahankan koneksi TCP terbuka untuk panggilan API keluar agar mengurangi latensi TLS adalah",
            "options": [
              "CORS Header",
              "Promise.allSettled()",
              "crypto.scrypt()",
              "Keep-Alive Pooling"
            ],
            "a": 3,
            "explain": "Keep-Alive Pooling digunakan untuk mempertahankan koneksi TCP terbuka untuk panggilan API keluar agar mengurangi latensi TLS."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `LRU Cache` pada topik Caching & Optimasi Performa di Node.js?",
            "options": [
              "menjamin sekumpulan operasi tulis berhasil semua (COMMIT) atau batal semua (ROLLBACK)",
              "mengirim pesan real-time hanya ke grup klien tertentu yang berlangganan topik sama",
              "mengetahui jumlah core CPU tersedia secara akurat untuk menentukan jumlah worker",
              "menyimpan hasil sering diakses di memori dengan membuang entri paling lama tak dipakai"
            ],
            "a": 3,
            "explain": "LRU Cache berperan untuk menyimpan hasil sering diakses di memori dengan membuang entri paling lama tak dipakai."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `HTTP Compression (Brotli/Gzip)` pada topik Caching & Optimasi Performa di Node.js?",
            "options": [
              "memperkecil ukuran respons teks/JSON sebelum dikirim melalui jaringan",
              "menjalankan beberapa proses worker Node.js yang berbagi port server sama lintas core CPU",
              "sumber memory leak klasik ketika data terus dimasukkan ke objek global tanpa batas atau TTL",
              "penerusan metadata request otomatis ke logger dan klien HTTP keluar"
            ],
            "a": 0,
            "explain": "HTTP Compression (Brotli/Gzip) berperan untuk memperkecil ukuran respons teks/JSON sebelum dikirim melalui jaringan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `ETag & 304 Not Modified` pada topik Caching & Optimasi Performa di Node.js?",
            "options": [
              "melacak latensi satu permintaan melintasi banyak layanan memakai traceId dari konteks",
              "menghemat bandwidth dengan membiarkan klien memakai cache saat sumber daya belum berubah",
              "menangkap sinyal penghentian dari Docker/Kubernetes untuk menutup server dengan bersih",
              "membatalkan operasi asinkron seperti fetch, timer, atau listener event secara terpadu"
            ],
            "a": 1,
            "explain": "ETag & 304 Not Modified berperan untuk menghemat bandwidth dengan membiarkan klien memakai cache saat sumber daya belum berubah."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Event Loop Lag Monitoring` pada topik Caching & Optimasi Performa di Node.js?",
            "options": [
              "memperkecil ukuran respons teks/JSON sebelum dikirim melalui jaringan",
              "menyalin dalam (deep clone) objek kompleks secara native tanpa trik JSON.stringify",
              "mengukur keterlambatan eksekusi timer dengan perf_hooks untuk mendeteksi beban CPU berlebih",
              "standar terbuka untuk mengumpulkan trace, metrik, dan log terdistribusi dari layanan Node.js"
            ],
            "a": 2,
            "explain": "Event Loop Lag Monitoring berperan untuk mengukur keterlambatan eksekusi timer dengan perf_hooks untuk mendeteksi beban CPU berlebih."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Keep-Alive Pooling` pada topik Caching & Optimasi Performa di Node.js?",
            "options": [
              "mendukung impor ESM dan CommonJS sekaligus melalui field exports di package.json",
              "menangani terminasi TLS/HTTPS, kompresi statis, dan pembagian beban di depan Node.js",
              "memastikan deployment baru berjalan mulus tanpa memutus permintaan pengguna",
              "mempertahankan koneksi TCP terbuka untuk panggilan API keluar agar mengurangi latensi TLS"
            ],
            "a": 3,
            "explain": "Keep-Alive Pooling berperan untuk mempertahankan koneksi TCP terbuka untuk panggilan API keluar agar mengurangi latensi TLS."
          }
        ]
      },
      {
        "id": "nodejs-27",
        "level": "Advance",
        "title": "Web Streams & Kompatibilitas Standar",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Node.js (Web Streams & Kompatibilitas Standar), perintah atau konsep yang berfungsi untuk API stream lintas runtime standar WHATWG yang juga didukung penuh di Node.js adalah",
            "options": [
              "buf.toString(\"base64\")",
              "Transform Stream",
              "ReadableStream (Web)",
              "fetch() bawaan Node 18+"
            ],
            "a": 2,
            "explain": "ReadableStream (Web) digunakan untuk API stream lintas runtime standar WHATWG yang juga didukung penuh di Node.js."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Web Streams & Kompatibilitas Standar), perintah atau konsep yang berfungsi untuk mengonversi Node.js Readable Stream klasik menjadi Web ReadableStream adalah",
            "options": [
              "emitter.off()",
              "Error-Handling Middleware",
              "Custom Error Class",
              "Readable.toWeb()"
            ],
            "a": 3,
            "explain": "Readable.toWeb() digunakan untuk mengonversi Node.js Readable Stream klasik menjadi Web ReadableStream."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Web Streams & Kompatibilitas Standar), perintah atau konsep yang berfungsi untuk mengubah aliran byte Uint8Array menjadi string UTF-8 secara streaming adalah",
            "options": [
              "TextDecoderStream",
              "Operational Error",
              "beforeEach()",
              "execFile()"
            ],
            "a": 0,
            "explain": "TextDecoderStream digunakan untuk mengubah aliran byte Uint8Array menjadi string UTF-8 secara streaming."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Web Streams & Kompatibilitas Standar), perintah atau konsep yang berfungsi untuk menyalin dalam (deep clone) objek kompleks secara native tanpa trik JSON.stringify adalah",
            "options": [
              "spawn()",
              "structuredClone()",
              "workerData",
              "Query Timeout"
            ],
            "a": 1,
            "explain": "structuredClone() digunakan untuk menyalin dalam (deep clone) objek kompleks secara native tanpa trik JSON.stringify."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Web Streams & Kompatibilitas Standar), perintah atau konsep yang berfungsi untuk membatalkan operasi asinkron seperti fetch, timer, atau listener event secara terpadu adalah",
            "options": [
              "pool.end()",
              "Structured JSON Logging",
              "AbortController",
              "cluster.isPrimary"
            ],
            "a": 2,
            "explain": "AbortController digunakan untuk membatalkan operasi asinkron seperti fetch, timer, atau listener event secara terpadu."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `ReadableStream (Web)` pada topik Web Streams & Kompatibilitas Standar di Node.js?",
            "options": [
              "memeriksa daftar kerentanan keamanan yang diketahui pada pohon dependensi proyek",
              "menyimpan hasil sering diakses di memori dengan membuang entri paling lama tak dipakai",
              "API stream lintas runtime standar WHATWG yang juga didukung penuh di Node.js",
              "mengubah aliran byte Uint8Array menjadi string UTF-8 secara streaming"
            ],
            "a": 2,
            "explain": "ReadableStream (Web) berperan untuk API stream lintas runtime standar WHATWG yang juga didukung penuh di Node.js."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Readable.toWeb()` pada topik Web Streams & Kompatibilitas Standar di Node.js?",
            "options": [
              "mengatur resolusi modul TypeScript agar selaras dengan aturan ESM/CJS Node.js",
              "mengaktifkan optimasi caching view/template dan menyembunyikan stack trace sensitif ke klien",
              "memudahkan pelacakan request end-to-end pada layanan produksi berskala besar",
              "mengonversi Node.js Readable Stream klasik menjadi Web ReadableStream"
            ],
            "a": 3,
            "explain": "Readable.toWeb() berperan untuk mengonversi Node.js Readable Stream klasik menjadi Web ReadableStream."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `TextDecoderStream` pada topik Web Streams & Kompatibilitas Standar di Node.js?",
            "options": [
              "mengubah aliran byte Uint8Array menjadi string UTF-8 secara streaming",
              "mengukur waktu respons persentil atas agar lonjakan latensi terdeteksi akurat",
              "memproses berkas besar dengan backpressure dan pembersihan error otomatis",
              "memproses banyak permintaan jaringan serentak tanpa menunggu operasi disk selesai"
            ],
            "a": 0,
            "explain": "TextDecoderStream berperan untuk mengubah aliran byte Uint8Array menjadi string UTF-8 secara streaming."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `structuredClone()` pada topik Web Streams & Kompatibilitas Standar di Node.js?",
            "options": [
              "menjalankan berkas JavaScript langsung dari terminal menggunakan runtime Node.js",
              "menyalin dalam (deep clone) objek kompleks secara native tanpa trik JSON.stringify",
              "mendapatkan URL absolut berkas modul ESM yang sedang dieksekusi",
              "menggabungkan segmen jalur direktori secara aman lintas Windows dan Linux"
            ],
            "a": 1,
            "explain": "structuredClone() berperan untuk menyalin dalam (deep clone) objek kompleks secara native tanpa trik JSON.stringify."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `AbortController` pada topik Web Streams & Kompatibilitas Standar di Node.js?",
            "options": [
              "API sistem berkas modern berbasis Promise yang bersih dipakai bersama async/await",
              "array berisi argumen baris perintah yang diteruskan saat menjalankan skrip Node.js",
              "membatalkan operasi asinkron seperti fetch, timer, atau listener event secara terpadu",
              "tumpukan eksekusi fungsi JavaScript tunggal yang memproses kode sinkron"
            ],
            "a": 2,
            "explain": "AbortController berperan untuk membatalkan operasi asinkron seperti fetch, timer, atau listener event secara terpadu."
          }
        ]
      },
      {
        "id": "nodejs-28",
        "level": "Advance",
        "title": "TypeScript & Build di Node.js",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Node.js (TypeScript & Build di Node.js), perintah atau konsep yang berfungsi untuk menjalankan berkas .ts langsung di Node.js 22.6+ dengan menghapus anotasi tipe secara cepat adalah",
            "options": [
              "describe() & it()",
              "Native Type Stripping",
              "crypto.randomBytes()",
              "parentPort.postMessage()"
            ],
            "a": 1,
            "explain": "Native Type Stripping digunakan untuk menjalankan berkas .ts langsung di Node.js 22.6+ dengan menghapus anotasi tipe secara cepat."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (TypeScript & Build di Node.js), perintah atau konsep yang berfungsi untuk alat transpilasi super cepat untuk menjalankan dan mem-bundle kode TypeScript di Node.js adalah",
            "options": [
              "node:worker_threads",
              "Database Transaction",
              "tsx / esbuild",
              "Broadcast Room"
            ],
            "a": 2,
            "explain": "tsx / esbuild digunakan untuk alat transpilasi super cepat untuk menjalankan dan mem-bundle kode TypeScript di Node.js."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (TypeScript & Build di Node.js), perintah atau konsep yang berfungsi untuk memetakan stack trace galat produksi kembali ke baris kode TypeScript aslinya adalah",
            "options": [
              "Server-Sent Events (SSE)",
              "node:cluster",
              "Unbounded Map/Cache",
              "Source Maps (--enable-source-maps)"
            ],
            "a": 3,
            "explain": "Source Maps (--enable-source-maps) digunakan untuk memetakan stack trace galat produksi kembali ke baris kode TypeScript aslinya."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (TypeScript & Build di Node.js), perintah atau konsep yang berfungsi untuk mengatur resolusi modul TypeScript agar selaras dengan aturan ESM/CJS Node.js adalah",
            "options": [
              "tsconfig moduleResolution: NodeNext",
              "process.memoryUsage()",
              "Distributed Tracing",
              "process.on(\"SIGTERM\")"
            ],
            "a": 0,
            "explain": "tsconfig moduleResolution: NodeNext digunakan untuk mengatur resolusi modul TypeScript agar selaras dengan aturan ESM/CJS Node.js."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (TypeScript & Build di Node.js), perintah atau konsep yang berfungsi untuk mendukung impor ESM dan CommonJS sekaligus melalui field exports di package.json adalah",
            "options": [
              "Permission Model (--permission)",
              "Dual Package (exports)",
              "HTTP Compression (Brotli/Gzip)",
              "structuredClone()"
            ],
            "a": 1,
            "explain": "Dual Package (exports) digunakan untuk mendukung impor ESM dan CommonJS sekaligus melalui field exports di package.json."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Native Type Stripping` pada topik TypeScript & Build di Node.js di Node.js?",
            "options": [
              "menjaga layanan inti tetap responsif dengan fallback atau circuit breaker saat dependensi eksternal turun",
              "menjalankan berkas .ts langsung di Node.js 22.6+ dengan menghapus anotasi tipe secara cepat",
              "pustaka C lintas platform yang menangani event loop dan I/O non-blocking di Node.js",
              "mengekspor fungsi atau objek dari berkas CommonJS agar bisa dipakai file lain"
            ],
            "a": 1,
            "explain": "Native Type Stripping berperan untuk menjalankan berkas .ts langsung di Node.js 22.6+ dengan menghapus anotasi tipe secara cepat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `tsx / esbuild` pada topik TypeScript & Build di Node.js di Node.js?",
            "options": [
              "awalan protokol node: untuk mengimpor modul inti bawaan secara eksplisit dan aman",
              "menjalankan paket CLI dari node_modules atau sementara tanpa instalasi global",
              "alat transpilasi super cepat untuk menjalankan dan mem-bundle kode TypeScript di Node.js",
              "memuat berkas .env secara native di Node.js 20+ tanpa pustaka dotenv tambahan"
            ],
            "a": 2,
            "explain": "tsx / esbuild berperan untuk alat transpilasi super cepat untuk menjalankan dan mem-bundle kode TypeScript di Node.js."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Source Maps (--enable-source-maps)` pada topik TypeScript & Build di Node.js di Node.js?",
            "options": [
              "membaca variabel lingkungan seperti PORT dan rahasia API saat runtime",
              "menjalankan callback pada fase check event loop tepat setelah operasi I/O poll",
              "mengurai pathname dan query parameter permintaan HTTP secara aman",
              "memetakan stack trace galat produksi kembali ke baris kode TypeScript aslinya"
            ],
            "a": 3,
            "explain": "Source Maps (--enable-source-maps) berperan untuk memetakan stack trace galat produksi kembali ke baris kode TypeScript aslinya."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `tsconfig moduleResolution: NodeNext` pada topik TypeScript & Build di Node.js di Node.js?",
            "options": [
              "mengatur resolusi modul TypeScript agar selaras dengan aturan ESM/CJS Node.js",
              "mengikat server pada port jaringan tertentu untuk mulai menerima koneksi",
              "membaca berkas berukuran besar secara bertahap per potongan (chunk) agar hemat RAM",
              "mendaftarkan listener yang otomatis dihapus setelah terpanggil satu kali"
            ],
            "a": 0,
            "explain": "tsconfig moduleResolution: NodeNext berperan untuk mengatur resolusi modul TypeScript agar selaras dengan aturan ESM/CJS Node.js."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Dual Package (exports)` pada topik TypeScript & Build di Node.js di Node.js?",
            "options": [
              "memicu sebuah event bernama sekaligus meneruskan data payload ke seluruh listener",
              "mendukung impor ESM dan CommonJS sekaligus melalui field exports di package.json",
              "properti boolean yang bernilai true hanya saat kode status HTTP berada di rentang 200–299",
              "menangkap Promise yang ditolak di dalam fungsi async agar tidak menjadi unhandled rejection"
            ],
            "a": 1,
            "explain": "Dual Package (exports) berperan untuk mendukung impor ESM dan CommonJS sekaligus melalui field exports di package.json."
          }
        ]
      },
      {
        "id": "nodejs-29",
        "level": "Advance",
        "title": "Observabilitas: OpenTelemetry & Metrik",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Node.js (Observabilitas: OpenTelemetry & Metrik), perintah atau konsep yang berfungsi untuk standar terbuka untuk mengumpulkan trace, metrik, dan log terdistribusi dari layanan Node.js adalah",
            "options": [
              "OpenTelemetry SDK",
              "Log Level (info/warn/error)",
              "Heap Snapshot",
              "als.getStore()"
            ],
            "a": 0,
            "explain": "OpenTelemetry SDK digunakan untuk standar terbuka untuk mengumpulkan trace, metrik, dan log terdistribusi dari layanan Node.js."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Observabilitas: OpenTelemetry & Metrik), perintah atau konsep yang berfungsi untuk mengukur durasi eksekusi kode dengan presisi sub-milidetik di Node.js adalah",
            "options": [
              "als.run(store, fn)",
              "perf_hooks.performance",
              "npm audit",
              "LRU Cache"
            ],
            "a": 1,
            "explain": "perf_hooks.performance digunakan untuk mengukur durasi eksekusi kode dengan presisi sub-milidetik di Node.js."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Observabilitas: OpenTelemetry & Metrik), perintah atau konsep yang berfungsi untuk rute ringan untuk memastikan proses Node.js hidup dan siap dipantau orkestrator adalah",
            "options": [
              "Readiness Probe",
              "Readable.toWeb()",
              "Health Endpoint (/healthz)",
              "tsconfig moduleResolution: NodeNext"
            ],
            "a": 2,
            "explain": "Health Endpoint (/healthz) digunakan untuk rute ringan untuk memastikan proses Node.js hidup dan siap dipantau orkestrator."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Observabilitas: OpenTelemetry & Metrik), perintah atau konsep yang berfungsi untuk merekam profil pemakaian CPU V8 untuk menemukan fungsi hotspot yang lambat adalah",
            "options": [
              "Source Maps (--enable-source-maps)",
              "Histogram Latensi (p95/p99)",
              "AsyncLocalStorage + Structured Logs",
              "CPU Profile (--cpu-prof)"
            ],
            "a": 3,
            "explain": "CPU Profile (--cpu-prof) digunakan untuk merekam profil pemakaian CPU V8 untuk menemukan fungsi hotspot yang lambat."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Observabilitas: OpenTelemetry & Metrik), perintah atau konsep yang berfungsi untuk mengukur waktu respons persentil atas agar lonjakan latensi terdeteksi akurat adalah",
            "options": [
              "Histogram Latensi (p95/p99)",
              "Event Loop + Worker Threads",
              "Non-Blocking I/O",
              "npm ci"
            ],
            "a": 0,
            "explain": "Histogram Latensi (p95/p99) digunakan untuk mengukur waktu respons persentil atas agar lonjakan latensi terdeteksi akurat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `OpenTelemetry SDK` pada topik Observabilitas: OpenTelemetry & Metrik di Node.js?",
            "options": [
              "standar terbuka untuk mengumpulkan trace, metrik, dan log terdistribusi dari layanan Node.js",
              "antrean prioritas tinggi (Promise.then, queueMicrotask) yang dijalankan sebelum fase timer berikutnya",
              "menutup aliran respons dan mengirimkan data akhir ke klien",
              "kelas TypedArray standar JavaScript yang menjadi dasar pewarisan Buffer di Node.js"
            ],
            "a": 0,
            "explain": "OpenTelemetry SDK berperan untuk standar terbuka untuk mengumpulkan trace, metrik, dan log terdistribusi dari layanan Node.js."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `perf_hooks.performance` pada topik Observabilitas: OpenTelemetry & Metrik di Node.js?",
            "options": [
              "mengalokasikan Buffer baru berukuran tetap yang diisi nol demi keamanan memori",
              "mengukur durasi eksekusi kode dengan presisi sub-milidetik di Node.js",
              "mendaftarkan fungsi pendengar yang dipanggil setiap kali event tertentu dipancarkan",
              "klien HTTP/1.1 berkecepatan tinggi yang menjadi mesin di balik fetch() bawaan Node.js"
            ],
            "a": 1,
            "explain": "perf_hooks.performance berperan untuk mengukur durasi eksekusi kode dengan presisi sub-milidetik di Node.js."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Health Endpoint (/healthz)` pada topik Observabilitas: OpenTelemetry & Metrik di Node.js?",
            "options": [
              "membatalkan permintaan fetch otomatis jika melebihi batas waktu milidetik",
              "membatasi jumlah permintaan per IP dalam jendela waktu untuk mencegah penyalahgunaan API",
              "rute ringan untuk memastikan proses Node.js hidup dan siap dipantau orkestrator",
              "menjalankan seluruh berkas uji secara otomatis memakai test runner bawaan Node.js"
            ],
            "a": 2,
            "explain": "Health Endpoint (/healthz) berperan untuk rute ringan untuk memastikan proses Node.js hidup dan siap dipantau orkestrator."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `CPU Profile (--cpu-prof)` pada topik Observabilitas: OpenTelemetry & Metrik di Node.js?",
            "options": [
              "menjalankan banyak tugas paralel dan tetap mengembalikan status tiap tugas meski sebagian gagal",
              "fungsi hash kata sandi lambat yang tahan serangan brute-force GPU",
              "celah keamanan fatal saat memasukkan input pengguna mentah ke string perintah exec()",
              "merekam profil pemakaian CPU V8 untuk menemukan fungsi hotspot yang lambat"
            ],
            "a": 3,
            "explain": "CPU Profile (--cpu-prof) berperan untuk merekam profil pemakaian CPU V8 untuk menemukan fungsi hotspot yang lambat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Histogram Latensi (p95/p99)` pada topik Observabilitas: OpenTelemetry & Metrik di Node.js?",
            "options": [
              "mengukur waktu respons persentil atas agar lonjakan latensi terdeteksi akurat",
              "meluncurkan proses Node.js anak baru yang dilengkapi kanal komunikasi IPC bawaan",
              "kumpulan thread libuv (default 4) untuk operasi fs, dns, dan crypto asinkron",
              "proses peningkatan koneksi HTTP 101 Switching Protocols menjadi koneksi WebSocket"
            ],
            "a": 0,
            "explain": "Histogram Latensi (p95/p99) berperan untuk mengukur waktu respons persentil atas agar lonjakan latensi terdeteksi akurat."
          }
        ]
      },
      {
        "id": "nodejs-30",
        "level": "Advance",
        "title": "Deployment & Arsitektur Produksi",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Node.js (Deployment & Arsitektur Produksi), perintah atau konsep yang berfungsi untuk mengaktifkan optimasi caching view/template dan menyembunyikan stack trace sensitif ke klien adalah",
            "options": [
              "Keep-Alive Pooling",
              "tsx / esbuild",
              "CPU Profile (--cpu-prof)",
              "NODE_ENV=production"
            ],
            "a": 3,
            "explain": "NODE_ENV=production digunakan untuk mengaktifkan optimasi caching view/template dan menyembunyikan stack trace sensitif ke klien."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Deployment & Arsitektur Produksi), perintah atau konsep yang berfungsi untuk menangani terminasi TLS/HTTPS, kompresi statis, dan pembagian beban di depan Node.js adalah",
            "options": [
              "Reverse Proxy (Nginx/Caddy)",
              "Health Endpoint (/healthz)",
              "Graceful Degradation",
              "node index.js"
            ],
            "a": 0,
            "explain": "Reverse Proxy (Nginx/Caddy) digunakan untuk menangani terminasi TLS/HTTPS, kompresi statis, dan pembagian beban di depan Node.js."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Deployment & Arsitektur Produksi), perintah atau konsep yang berfungsi untuk memisahkan tugas latar belakang berat (email/PDF) ke antrean job seperti BullMQ/Redis adalah",
            "options": [
              "libuv",
              "Single-Responsibility Worker",
              "module.exports",
              "fs/promises"
            ],
            "a": 1,
            "explain": "Single-Responsibility Worker digunakan untuk memisahkan tugas latar belakang berat (email/PDF) ke antrean job seperti BullMQ/Redis."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Deployment & Arsitektur Produksi), perintah atau konsep yang berfungsi untuk memakai npm ci pada Dockerfile agar tidak ada perubahan versi paket tak terduga adalah",
            "options": [
              "npx",
              "node --env-file=.env",
              "Immutable Lockfile Install",
              "Event Loop Blocking"
            ],
            "a": 2,
            "explain": "Immutable Lockfile Install digunakan untuk memakai npm ci pada Dockerfile agar tidak ada perubahan versi paket tak terduga."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Deployment & Arsitektur Produksi), perintah atau konsep yang berfungsi untuk menjaga layanan inti tetap responsif dengan fallback atau circuit breaker saat dependensi eksternal turun adalah",
            "options": [
              "setImmediate()",
              "new URL(req.url, base)",
              "stream.pipeline()",
              "Graceful Degradation"
            ],
            "a": 3,
            "explain": "Graceful Degradation digunakan untuk menjaga layanan inti tetap responsif dengan fallback atau circuit breaker saat dependensi eksternal turun."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `NODE_ENV=production` pada topik Deployment & Arsitektur Produksi di Node.js?",
            "options": [
              "middleware khusus berparameter 4 (err, req, res, next) untuk menangkap error terpusat",
              "membuat turunan kelas Error dengan properti statusCode untuk respons API yang konsisten",
              "menghasilkan pengenal unik UUID v4 yang aman secara kriptografis",
              "mengaktifkan optimasi caching view/template dan menyembunyikan stack trace sensitif ke klien"
            ],
            "a": 3,
            "explain": "NODE_ENV=production berperan untuk mengaktifkan optimasi caching view/template dan menyembunyikan stack trace sensitif ke klien."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Reverse Proxy (Nginx/Caddy)` pada topik Deployment & Arsitektur Produksi di Node.js?",
            "options": [
              "menangani terminasi TLS/HTTPS, kompresi statis, dan pembagian beban di depan Node.js",
              "menjalankan persiapan state bersih sebelum setiap kasus uji dieksekusi",
              "menjalankan berkas biner langsung tanpa shell sehingga lebih aman dari command injection",
              "berbagi blok memori biner langsung antar thread tanpa menyalin data"
            ],
            "a": 0,
            "explain": "Reverse Proxy (Nginx/Caddy) berperan untuk menangani terminasi TLS/HTTPS, kompresi statis, dan pembagian beban di depan Node.js."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Single-Responsibility Worker` pada topik Deployment & Arsitektur Produksi di Node.js?",
            "options": [
              "data awal yang dikirimkan dari thread utama saat instansiasi Worker baru",
              "memisahkan tugas latar belakang berat (email/PDF) ke antrean job seperti BullMQ/Redis",
              "membatasi durasi maksimum query agar satu query lambat tidak menghabiskan seluruh pool",
              "membuka protokol debugger Chrome DevTools untuk breakpoint dan inspeksi memori"
            ],
            "a": 1,
            "explain": "Single-Responsibility Worker berperan untuk memisahkan tugas latar belakang berat (email/PDF) ke antrean job seperti BullMQ/Redis."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Immutable Lockfile Install` pada topik Deployment & Arsitektur Produksi di Node.js?",
            "options": [
              "mencatat log dalam format JSON (seperti Pino) agar mudah dicari dan diindeks di produksi",
              "membedakan proses induk pengelola worker dari proses worker penangan trafik",
              "memakai npm ci pada Dockerfile agar tidak ada perubahan versi paket tak terduga",
              "mengatur batas maksimum ukuran memori heap V8 sesuai jatah RAM container"
            ],
            "a": 2,
            "explain": "Immutable Lockfile Install berperan untuk memakai npm ci pada Dockerfile agar tidak ada perubahan versi paket tak terduga."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Graceful Degradation` pada topik Deployment & Arsitektur Produksi di Node.js?",
            "options": [
              "menyimpan referensi objek tanpa menghalangi Garbage Collector membersihkannya",
              "serangan manipulasi __proto__ lewat merge objek tak tersaring yang merusak logika aplikasi",
              "sinyal interupsi yang dikirim saat pengembang menekan Ctrl+C di terminal",
              "menjaga layanan inti tetap responsif dengan fallback atau circuit breaker saat dependensi eksternal turun"
            ],
            "a": 3,
            "explain": "Graceful Degradation berperan untuk menjaga layanan inti tetap responsif dengan fallback atau circuit breaker saat dependensi eksternal turun."
          }
        ]
      },
      {
        "id": "nodejs-31",
        "level": "Advance",
        "title": "Master Review Node.js",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Node.js (Master Review Node.js), perintah atau konsep yang berfungsi untuk menjaga I/O tetap non-blocking sambil memindahkan komputasi CPU berat ke thread terpisah adalah",
            "options": [
              "require()",
              "npm run",
              "Event Loop + Worker Threads",
              "process.env"
            ],
            "a": 2,
            "explain": "Event Loop + Worker Threads digunakan untuk menjaga I/O tetap non-blocking sambil memindahkan komputasi CPU berat ke thread terpisah."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Master Review Node.js), perintah atau konsep yang berfungsi untuk memproses berkas besar dengan backpressure dan pembersihan error otomatis adalah",
            "options": [
              "path.resolve()",
              "process.nextTick()",
              "server.listen(port)",
              "stream.pipeline()"
            ],
            "a": 3,
            "explain": "stream.pipeline() digunakan untuk memproses berkas besar dengan backpressure dan pembersihan error otomatis."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Master Review Node.js), perintah atau konsep yang berfungsi untuk memudahkan pelacakan request end-to-end pada layanan produksi berskala besar adalah",
            "options": [
              "AsyncLocalStorage + Structured Logs",
              "res.end()",
              "Uint8Array",
              "emitter.emit()"
            ],
            "a": 0,
            "explain": "AsyncLocalStorage + Structured Logs digunakan untuk memudahkan pelacakan request end-to-end pada layanan produksi berskala besar."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Master Review Node.js), perintah atau konsep yang berfungsi untuk memastikan deployment baru berjalan mulus tanpa memutus permintaan pengguna adalah",
            "options": [
              "emitter.on()",
              "SIGTERM + server.close()",
              "Undici",
              "JSON Body Limit"
            ],
            "a": 1,
            "explain": "SIGTERM + server.close() digunakan untuk memastikan deployment baru berjalan mulus tanpa memutus permintaan pengguna."
          },
          {
            "type": "mc",
            "q": "Pada Node.js (Master Review Node.js), perintah atau konsep yang berfungsi untuk menulis pengujian unit cepat tanpa tambahan dependensi eksternal adalah",
            "options": [
              "Rate Limiting",
              "node --test",
              "node:test + node:assert",
              "crypto.timingSafeEqual()"
            ],
            "a": 2,
            "explain": "node:test + node:assert digunakan untuk menulis pengujian unit cepat tanpa tambahan dependensi eksternal."
          }
        ]
      }
    ]
  }
];

export { CONTENT_NODEJS };
