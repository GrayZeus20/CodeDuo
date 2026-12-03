/* CodeDuo — blok konten: topik "Bun".
 * 1 topik (bun) × 31 pelajaran (10 Dasar, 10 Menengah, 11 Advance). Total 305 soal.
 * Engine di content.js (barrel) & app.js. Format tipe soal: mc | fill | arrange.
 * ESM murni: dipakai Vite (browser) & Node (test).
 */
'use strict';

const CONTENT_BUN = [
  {
    "id": "bun",
    "name": "Bun",
    "icon": "🥟",
    "color": "#f472b6",
    "desc": "Runtime JS/TS all-in-one super cepat: bundler, test runner, dan SQLite",
    "lessons": [
      {
        "id": "bun-1",
        "level": "Dasar",
        "title": "Pengenalan Bun & JavaScriptCore",
        "exercises": [
          {
            "type": "arrange",
            "q": "Susun alur memulai proyek baru dengan Bun:",
            "blocks": [
              "bun init -y",
              "bun add elysia",
              "bun --watch run index.ts",
              "bun test"
            ],
            "explain": "Inisialisasi proyek, pasang paket super cepat, jalankan mode watch, lalu jalankan pengujian."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Pengenalan Bun & JavaScriptCore), perintah atau konsep yang berfungsi untuk mesin JS milik WebKit/Safari yang dipakai Bun agar waktu startup sangat cepat adalah",
            "options": [
              "JavaScriptCore (JSC)",
              "bun.lock",
              "Path Aliases tsconfig",
              "await file.json()"
            ],
            "a": 0,
            "explain": "JavaScriptCore (JSC) digunakan untuk mesin JS milik WebKit/Safari yang dipakai Bun agar waktu startup sangat cepat."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Pengenalan Bun & JavaScriptCore), perintah atau konsep yang berfungsi untuk bahasa pemrograman sistem tingkat rendah yang dipakai membangun inti runtime Bun adalah",
            "options": [
              "Auto .env Loading",
              "Zig",
              "Bun.file()",
              "bun test --watch"
            ],
            "a": 1,
            "explain": "Zig digunakan untuk bahasa pemrograman sistem tingkat rendah yang dipakai membangun inti runtime Bun."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Pengenalan Bun & JavaScriptCore), perintah atau konsep yang berfungsi untuk menggabungkan runtime, package manager, bundler, dan test runner dalam satu biner adalah",
            "options": [
              "expect(x).toBe(y)",
              "db.transaction()",
              "All-in-One Toolkit",
              "import { $ } from \"bun\""
            ],
            "a": 2,
            "explain": "All-in-One Toolkit digunakan untuk menggabungkan runtime, package manager, bundler, dan test runner dalam satu biner."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Pengenalan Bun & JavaScriptCore), perintah atau konsep yang berfungsi untuk mengeksekusi berkas TypeScript atau JSX secara langsung tanpa langkah kompilasi terpisah adalah",
            "options": [
              "Bun.CryptoHasher",
              "Web Standard API",
              "--splitting",
              "bun run index.ts"
            ],
            "a": 3,
            "explain": "bun run index.ts digunakan untuk mengeksekusi berkas TypeScript atau JSX secara langsung tanpa langkah kompilasi terpisah."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Pengenalan Bun & JavaScriptCore), perintah atau konsep yang berfungsi untuk memuat ulang modul yang berubah tanpa menghentikan proses server atau memutus koneksi adalah",
            "options": [
              "bun --hot",
              "--target=bun / browser / node",
              "--bytecode",
              "glob.scan()"
            ],
            "a": 0,
            "explain": "bun --hot digunakan untuk memuat ulang modul yang berubah tanpa menghentikan proses server atau memutus koneksi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `JavaScriptCore (JSC)` pada topik Pengenalan Bun & JavaScriptCore di Bun?",
            "options": [
              "mesin JS milik WebKit/Safari yang dipakai Bun agar waktu startup sangat cepat",
              "menjalankan perintah eksternal secara sinkron untuk skrip CLI singkat",
              "menggabungkan endpoint API dan halaman antarmuka dalam satu konfigurasi Bun.serve()",
              "menghilangkan beban kalkulasi saat runtime karena hasil macro sudah menjadi konstanta di bundle"
            ],
            "a": 0,
            "explain": "JavaScriptCore (JSC) berperan untuk mesin JS milik WebKit/Safari yang dipakai Bun agar waktu startup sangat cepat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Zig` pada topik Pengenalan Bun & JavaScriptCore di Bun?",
            "options": [
              "menjalankan fungsi pada saat bundle-time lalu menanamkan hasilnya langsung sebagai nilai statis",
              "bahasa pemrograman sistem tingkat rendah yang dipakai membangun inti runtime Bun",
              "enum pemetaan tipe data tingkat rendah seperti i32, f64, ptr, dan cstring",
              "memindahkan kepemilikan buffer besar antar thread dalam waktu O(1) tanpa menyalin byte"
            ],
            "a": 1,
            "explain": "Zig berperan untuk bahasa pemrograman sistem tingkat rendah yang dipakai membangun inti runtime Bun."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `All-in-One Toolkit` pada topik Pengenalan Bun & JavaScriptCore di Bun?",
            "options": [
              "mengizinkan proses utama selesai tanpa menunggu worker latar belakang yang sudah idle",
              "menyimpan dan membandingkan struktur keluaran besar secara otomatis antar perubahan kode",
              "menggabungkan runtime, package manager, bundler, dan test runner dalam satu biner",
              "hanya memasang dependensi produksi secara deterministik di dalam Dockerfile"
            ],
            "a": 2,
            "explain": "All-in-One Toolkit berperan untuk menggabungkan runtime, package manager, bundler, dan test runner dalam satu biner."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Bun berikut agar dapat mengeksekusi berkas TypeScript atau JSX secara langsung tanpa langkah kompilasi terpisah:",
            "code": "___ run index.ts",
            "accept": [
              "bun"
            ],
            "explain": "Gunakan bun untuk mengeksekusi berkas TypeScript atau JSX secara langsung tanpa langkah kompilasi terpisah."
          }
        ]
      },
      {
        "id": "bun-2",
        "level": "Dasar",
        "title": "Package Manager Super Cepat",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Bun (Package Manager Super Cepat), perintah atau konsep yang berfungsi untuk memasang dependensi dengan kecepatan tinggi memakai global cache dan hardlink/clonefile adalah",
            "options": [
              "db.query().all()",
              "Bun.hash()",
              "node:fs / node:path di Bun",
              "bun install"
            ],
            "a": 3,
            "explain": "bun install digunakan untuk memasang dependensi dengan kecepatan tinggi memakai global cache dan hardlink/clonefile."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Package Manager Super Cepat), perintah atau konsep yang berfungsi untuk menambahkan paket baru ke dependencies di package.json adalah",
            "options": [
              "bun add",
              ".nothrow()",
              "--minify",
              "Embedded Assets"
            ],
            "a": 0,
            "explain": "bun add digunakan untuk menambahkan paket baru ke dependencies di package.json."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Package Manager Super Cepat), perintah atau konsep yang berfungsi untuk berkas lockfile teks JSONC bawaan Bun yang mudah ditinjau pada pull request Git adalah",
            "options": [
              "Zero Runtime Dependency",
              "bun.lock",
              "perMessageDeflate",
              "workspace:*"
            ],
            "a": 1,
            "explain": "bun.lock digunakan untuk berkas lockfile teks JSONC bawaan Bun yang mudah ditinjau pada pull request Git."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Package Manager Super Cepat), perintah atau konsep yang berfungsi untuk menjalankan paket biner CLI secara instan tanpa perlu instalasi global adalah",
            "options": [
              "\"workspaces\": [\"packages/*\"]",
              "[install] exact = true",
              "bunx",
              "loader: \"object\""
            ],
            "a": 2,
            "explain": "bunx digunakan untuk menjalankan paket biner CLI secara instan tanpa perlu instalasi global."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Package Manager Super Cepat), perintah atau konsep yang berfungsi untuk memastikan instalasi di CI gagal bila package.json tidak cocok dengan lockfile adalah",
            "options": [
              "Kompatibilitas Plugin esbuild",
              "Import HTML di Bun.serve()",
              "Bun.redis",
              "bun install --frozen-lockfile"
            ],
            "a": 3,
            "explain": "bun install --frozen-lockfile digunakan untuk memastikan instalasi di CI gagal bila package.json tidak cocok dengan lockfile."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Bun berikut agar dapat memasang dependensi dengan kecepatan tinggi memakai global cache dan hardlink/clonefile:",
            "code": "bun ___",
            "accept": [
              "install",
              "i"
            ],
            "explain": "Gunakan install untuk memasang dependensi dengan kecepatan tinggi memakai global cache dan hardlink/clonefile."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Bun berikut agar dapat menambahkan paket baru ke dependencies di package.json:",
            "code": "bun ___ zod",
            "accept": [
              "add"
            ],
            "explain": "Gunakan add untuk menambahkan paket baru ke dependencies di package.json."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `bun.lock` pada topik Package Manager Super Cepat di Bun?",
            "options": [
              "menghasilkan dokumentasi Swagger/Scalar otomatis dari skema validasi tipe runtime",
              "berkas lockfile teks JSONC bawaan Bun yang mudah ditinjau pada pull request Git",
              "menyimpan data lokal cepat dan mengamankan kata sandi Argon2id tanpa paket luar",
              "mengeksekusi berkas TypeScript atau JSX secara langsung tanpa langkah kompilasi terpisah"
            ],
            "a": 1,
            "explain": "bun.lock berperan untuk berkas lockfile teks JSONC bawaan Bun yang mudah ditinjau pada pull request Git."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Bun berikut agar dapat menjalankan paket biner CLI secara instan tanpa perlu instalasi global:",
            "code": "___ create-vite",
            "accept": [
              "bunx"
            ],
            "explain": "Gunakan bunx untuk menjalankan paket biner CLI secara instan tanpa perlu instalasi global."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `bun install --frozen-lockfile` pada topik Package Manager Super Cepat di Bun?",
            "options": [
              "membuat server HTTP berkinerja sangat tinggi berbasis Web Request dan Response",
              "menulis string, Buffer, Response, atau file lain dengan syscall OS tercepat",
              "membuat fungsi tiruan dan memantau panggilan metode langsung dari bun:test",
              "memastikan instalasi di CI gagal bila package.json tidak cocok dengan lockfile"
            ],
            "a": 3,
            "explain": "bun install --frozen-lockfile berperan untuk memastikan instalasi di CI gagal bila package.json tidak cocok dengan lockfile."
          }
        ]
      },
      {
        "id": "bun-3",
        "level": "Dasar",
        "title": "Native TypeScript & JSX",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Bun (Native TypeScript & JSX), perintah atau konsep yang berfungsi untuk mengubah TypeScript dan JSX ke JavaScript di memori secara instan saat file diimpor adalah",
            "options": [
              "ws.subscribe(topic)",
              "Bun.ArrayBufferSink",
              "Transpiler Native Bun",
              "[test] coverage = true"
            ],
            "a": 2,
            "explain": "Transpiler Native Bun digunakan untuk mengubah TypeScript dan JSX ke JavaScript di memori secara instan saat file diimpor."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Native TypeScript & JSX), perintah atau konsep yang berfungsi untuk menyiapkan proyek baru lengkap dengan tsconfig.json dan tipe @types/bun adalah",
            "options": [
              "preload = [\"./setup.ts\"]",
              "build.onResolve()",
              "ipc(message)",
              "bun init"
            ],
            "a": 3,
            "explain": "bun init digunakan untuk menyiapkan proyek baru lengkap dengan tsconfig.json dan tipe @types/bun."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Native TypeScript & JSX), perintah atau konsep yang berfungsi untuk membaca variabel lingkungan (termasuk dari .env yang otomatis dimuat Bun) adalah",
            "options": [
              "bun.env",
              "new Response(proc.stdout).text()",
              "Bun.sql (PostgreSQL)",
              "Build-Time Metadata"
            ],
            "a": 0,
            "explain": "bun.env digunakan untuk membaca variabel lingkungan (termasuk dari .env yang otomatis dimuat Bun)."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Native TypeScript & JSX), perintah atau konsep yang berfungsi untuk memuat berkas .env, .env.local, dan .env.production otomatis tanpa paket dotenv adalah",
            "options": [
              "Zero Runtime Cost",
              "Auto .env Loading",
              "ptr(typedArray)",
              "sendfile / copy_file_range"
            ],
            "a": 1,
            "explain": "Auto .env Loading digunakan untuk memuat berkas .env, .env.local, dan .env.production otomatis tanpa paket dotenv."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Native TypeScript & JSX), perintah atau konsep yang berfungsi untuk mendukung pemetaan path seperti @/* dari tsconfig.json langsung saat runtime adalah",
            "options": [
              "Transferable ArrayBuffer",
              "mock.module()",
              "Path Aliases tsconfig",
              "USER bun"
            ],
            "a": 2,
            "explain": "Path Aliases tsconfig digunakan untuk mendukung pemetaan path seperti @/* dari tsconfig.json langsung saat runtime."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Transpiler Native Bun` pada topik Native TypeScript & JSX di Bun?",
            "options": [
              "memangkas ketergantungan dotenv, ts-node, nodemon, dan rimraf berkat fitur bawaan Bun",
              "bahasa pemrograman sistem tingkat rendah yang dipakai membangun inti runtime Bun",
              "mengubah TypeScript dan JSX ke JavaScript di memori secara instan saat file diimpor",
              "menjalankan paket biner CLI secara instan tanpa perlu instalasi global"
            ],
            "a": 2,
            "explain": "Transpiler Native Bun berperan untuk mengubah TypeScript dan JSX ke JavaScript di memori secara instan saat file diimpor."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Bun berikut agar dapat menyiapkan proyek baru lengkap dengan tsconfig.json dan tipe @types/bun:",
            "code": "bun ___",
            "accept": [
              "init"
            ],
            "explain": "Gunakan init untuk menyiapkan proyek baru lengkap dengan tsconfig.json dan tipe @types/bun."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Bun berikut agar dapat membaca variabel lingkungan (termasuk dari .env yang otomatis dimuat Bun):",
            "code": "const port = ___.env.PORT;",
            "accept": [
              "Bun"
            ],
            "explain": "Gunakan Bun untuk membaca variabel lingkungan (termasuk dari .env yang otomatis dimuat Bun)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Auto .env Loading` pada topik Native TypeScript & JSX di Bun?",
            "options": [
              "membungkus banyak operasi INSERT/UPDATE dalam satu transaksi atomik berkecepatan tinggi",
              "memuat berkas .env, .env.local, dan .env.production otomatis tanpa paket dotenv",
              "menjalankan perintah shell lintas Windows, macOS, dan Linux langsung lewat tagged template",
              "menjeda eksekusi fungsi async selama sekian milidetik tanpa boilerplate setTimeout"
            ],
            "a": 1,
            "explain": "Auto .env Loading berperan untuk memuat berkas .env, .env.local, dan .env.production otomatis tanpa paket dotenv."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Path Aliases tsconfig` pada topik Native TypeScript & JSX di Bun?",
            "options": [
              "mengutamakan fetch, Request, Response, WebSocket, dan ReadableStream standar browser",
              "memecah kode bersama ke chunk terpisah untuk impor dinamis agar muat halaman lebih cepat",
              "mendukung pemetaan path seperti @/* dari tsconfig.json langsung saat runtime",
              "meningkatkan permintaan HTTP masuk menjadi koneksi WebSocket native berkecepatan C++"
            ],
            "a": 2,
            "explain": "Path Aliases tsconfig berperan untuk mendukung pemetaan path seperti @/* dari tsconfig.json langsung saat runtime."
          }
        ]
      },
      {
        "id": "bun-4",
        "level": "Dasar",
        "title": "Server HTTP dengan Bun.serve()",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Bun (Server HTTP dengan Bun.serve()), perintah atau konsep yang berfungsi untuk membuat server HTTP berkinerja sangat tinggi berbasis Web Request dan Response adalah",
            "options": [
              "Static Route Caching",
              "Bun.serve()",
              "with { type: \"macro\" }",
              "FFIType"
            ],
            "a": 1,
            "explain": "Bun.serve() digunakan untuk membuat server HTTP berkinerja sangat tinggi berbasis Web Request dan Response."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Server HTTP dengan Bun.serve()), perintah atau konsep yang berfungsi untuk mengembalikan respons JSON lengkap dengan header Content-Type otomatis adalah",
            "options": [
              "dlopen()",
              "worker.unref()",
              "Response.json()",
              "toMatchSnapshot()"
            ],
            "a": 2,
            "explain": "Response.json() digunakan untuk mengembalikan respons JSON lengkap dengan header Content-Type otomatis."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Server HTTP dengan Bun.serve()), perintah atau konsep yang berfungsi untuk mendefinisikan rute statis dan berparameter secara deklaratif langsung di Bun.serve() adalah",
            "options": [
              "Bun.file().slice()",
              "oven/bun:distroless",
              "bun --smol",
              "routes: { ... }"
            ],
            "a": 3,
            "explain": "routes: { ... } digunakan untuk mendefinisikan rute statis dan berparameter secara deklaratif langsung di Bun.serve()."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Server HTTP dengan Bun.serve()), perintah atau konsep yang berfungsi untuk menangkap pengecualian tak terduga di dalam Bun.serve() dan mengembalikan respons 500 rapi adalah",
            "options": [
              "error(err) handler",
              "Bun.gc(true)",
              "bun pm trust",
              "bun --bun"
            ],
            "a": 0,
            "explain": "error(err) handler digunakan untuk menangkap pengecualian tak terduga di dalam Bun.serve() dan mengembalikan respons 500 rapi."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Server HTTP dengan Bun.serve()), perintah atau konsep yang berfungsi untuk memperbarui handler fetch server secara langsung tanpa menutup port yang sedang aktif adalah",
            "options": [
              "Drop-in Package Replacement",
              "server.reload()",
              "Bun.$ Shell",
              "bun install"
            ],
            "a": 1,
            "explain": "server.reload() digunakan untuk memperbarui handler fetch server secara langsung tanpa menutup port yang sedang aktif."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Bun berikut agar dapat membuat server HTTP berkinerja sangat tinggi berbasis Web Request dan Response:",
            "code": "Bun.___({\n  port: 3000,\n  fetch(req) { return new Response(\"Halo\"); }\n});",
            "accept": [
              "serve"
            ],
            "explain": "Gunakan serve untuk membuat server HTTP berkinerja sangat tinggi berbasis Web Request dan Response."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Bun berikut agar dapat mengembalikan respons JSON lengkap dengan header Content-Type otomatis:",
            "code": "return Response.___({ ok: true });",
            "accept": [
              "json"
            ],
            "explain": "Gunakan json untuk mengembalikan respons JSON lengkap dengan header Content-Type otomatis."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `routes: { ... }` pada topik Server HTTP dengan Bun.serve() di Bun?",
            "options": [
              "menghapus spasi, komentar, dan mempersingkat pengenal agar ukuran bundle produksi minimal",
              "menyematkan berkas statis atau template langsung ke dalam biner tunggal saat kompilasi",
              "mencocokkan dan memindai berkas direktori berdasarkan pola wildcard super cepat",
              "mendefinisikan rute statis dan berparameter secara deklaratif langsung di Bun.serve()"
            ],
            "a": 3,
            "explain": "routes: { ... } berperan untuk mendefinisikan rute statis dan berparameter secara deklaratif langsung di Bun.serve()."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `error(err) handler` pada topik Server HTTP dengan Bun.serve() di Bun?",
            "options": [
              "menangkap pengecualian tak terduga di dalam Bun.serve() dan mengembalikan respons 500 rapi",
              "mengaktifkan kompresi otomatis frame WebSocket untuk menghemat bandwidth",
              "menautkan paket internal monorepo secara otomatis tanpa menerbitkannya ke npm",
              "menyuntikkan modul persiapan dari CLI sebelum mengeksekusi berkas utama"
            ],
            "a": 0,
            "explain": "error(err) handler berperan untuk menangkap pengecualian tak terduga di dalam Bun.serve() dan mengembalikan respons 500 rapi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `server.reload()` pada topik Server HTTP dengan Bun.serve() di Bun?",
            "options": [
              "menyimpan versi paket eksak tanpa tanda ^ setiap kali menjalankan bun add",
              "memperbarui handler fetch server secara langsung tanpa menutup port yang sedang aktif",
              "mengembalikan objek JavaScript hasil parsing langsung dari hook onLoad tanpa serialisasi ulang",
              "mengaktifkan Hot Module Replacement dan pesan galat browser interaktif saat pengembangan"
            ],
            "a": 1,
            "explain": "server.reload() berperan untuk memperbarui handler fetch server secara langsung tanpa menutup port yang sedang aktif."
          }
        ]
      },
      {
        "id": "bun-5",
        "level": "Dasar",
        "title": "Membaca & Menulis File (Bun.file)",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Bun (Membaca & Menulis File (Bun.file)), perintah atau konsep yang berfungsi untuk membuat referensi lazy BunFile yang efisien untuk membaca berkas lokal adalah",
            "options": [
              "Bun.file()",
              "--bail",
              "bun:jsc heapStats()",
              "Trusted Dependencies"
            ],
            "a": 0,
            "explain": "Bun.file() digunakan untuk membuat referensi lazy BunFile yang efisien untuk membaca berkas lokal."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Membaca & Menulis File (Bun.file)), perintah atau konsep yang berfungsi untuk mengurai isi berkas JSON secara langsung dari objek BunFile adalah",
            "options": [
              "TLS di Bun.serve()",
              "await file.json()",
              "OpenAPI Auto-Docs",
              "bun:sqlite + Bun.password"
            ],
            "a": 1,
            "explain": "await file.json() digunakan untuk mengurai isi berkas JSON secara langsung dari objek BunFile."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Membaca & Menulis File (Bun.file)), perintah atau konsep yang berfungsi untuk menulis string, Buffer, Response, atau file lain dengan syscall OS tercepat adalah",
            "options": [
              "Bun.serve() + WebSocket",
              "bun run index.ts",
              "Bun.write()",
              "Transpiler Native Bun"
            ],
            "a": 2,
            "explain": "Bun.write() digunakan untuk menulis string, Buffer, Response, atau file lain dengan syscall OS tercepat."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Membaca & Menulis File (Bun.file)), perintah atau konsep yang berfungsi untuk memeriksa secara asinkron apakah berkas target ada di disk tanpa melempar error adalah",
            "options": [
              "bun install --frozen-lockfile",
              "Response.json()",
              "bun:sqlite",
              "await file.exists()"
            ],
            "a": 3,
            "explain": "await file.exists() digunakan untuk memeriksa secara asinkron apakah berkas target ada di disk tanpa melempar error."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Membaca & Menulis File (Bun.file)), perintah atau konsep yang berfungsi untuk mengirim berkas statis secara zero-copy langsung dari kernel ke koneksi HTTP adalah",
            "options": [
              "new Response(Bun.file(...))",
              "Bun.write()",
              "mock() & spyOn()",
              "Bun.password.verify()"
            ],
            "a": 0,
            "explain": "new Response(Bun.file(...)) digunakan untuk mengirim berkas statis secara zero-copy langsung dari kernel ke koneksi HTTP."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Bun berikut agar dapat membuat referensi lazy BunFile yang efisien untuk membaca berkas lokal:",
            "code": "const f = Bun.___(\"data.json\");",
            "accept": [
              "file"
            ],
            "explain": "Gunakan file untuk membuat referensi lazy BunFile yang efisien untuk membaca berkas lokal."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Bun berikut agar dapat mengurai isi berkas JSON secara langsung dari objek BunFile:",
            "code": "const data = await file.___();",
            "accept": [
              "json"
            ],
            "explain": "Gunakan json untuk mengurai isi berkas JSON secara langsung dari objek BunFile."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Bun berikut agar dapat menulis string, Buffer, Response, atau file lain dengan syscall OS tercepat:",
            "code": "await Bun.___(\"out.txt\", \"Halo Bun\");",
            "accept": [
              "write"
            ],
            "explain": "Gunakan write untuk menulis string, Buffer, Response, atau file lain dengan syscall OS tercepat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `await file.exists()` pada topik Membaca & Menulis File (Bun.file) di Bun?",
            "options": [
              "klien SQL tagged-template bawaan yang otomatis memparameterisasi query anti SQL Injection",
              "menyisipkan tanggal build, hash commit, atau konfigurasi statis tanpa membaca disk di produksi",
              "mengurangi biaya jembatan JS-ke-native dibanding addon N-API konvensional",
              "memeriksa secara asinkron apakah berkas target ada di disk tanpa melempar error"
            ],
            "a": 3,
            "explain": "await file.exists() berperan untuk memeriksa secara asinkron apakah berkas target ada di disk tanpa melempar error."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `new Response(Bun.file(...))` pada topik Membaca & Menulis File (Bun.file) di Bun?",
            "options": [
              "mengirim berkas statis secara zero-copy langsung dari kernel ke koneksi HTTP",
              "mendapatkan alamat pointer memori dari TypedArray agar bisa diproses langsung oleh kode C/Rust",
              "syscall OS yang dimanfaatkan Bun agar transfer berkas melewati ruang memori JavaScript",
              "membekukan waktu jam sistem pada bun:test agar pengujian berbasis tanggal deterministik"
            ],
            "a": 0,
            "explain": "new Response(Bun.file(...)) berperan untuk mengirim berkas statis secara zero-copy langsung dari kernel ke koneksi HTTP."
          }
        ]
      },
      {
        "id": "bun-6",
        "level": "Dasar",
        "title": "Test Runner Bawaan (bun test)",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Bun (Test Runner Bawaan (bun test)), perintah atau konsep yang berfungsi untuk modul bawaan kompatibel Jest yang menyediakan test, expect, describe, dan mock adalah",
            "options": [
              "Zig",
              "bunx",
              "Bun.serve()",
              "bun:test"
            ],
            "a": 3,
            "explain": "bun:test digunakan untuk modul bawaan kompatibel Jest yang menyediakan test, expect, describe, dan mock."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Test Runner Bawaan (bun test)), perintah atau konsep yang berfungsi untuk memverifikasi kesetaraan ketat nilai keluaran di dalam pengujian bun test adalah",
            "options": [
              "expect(x).toBe(y)",
              "Path Aliases tsconfig",
              "await file.json()",
              "bun test --coverage"
            ],
            "a": 0,
            "explain": "expect(x).toBe(y) digunakan untuk memverifikasi kesetaraan ketat nilai keluaran di dalam pengujian bun test."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Test Runner Bawaan (bun test)), perintah atau konsep yang berfungsi untuk menjalankan ulang pengujian terkait secara otomatis setiap kali berkas disimpan adalah",
            "options": [
              "PRAGMA journal_mode = WAL",
              "bun test --watch",
              "Auto-Escaping $",
              "Bun.which()"
            ],
            "a": 1,
            "explain": "bun test --watch digunakan untuk menjalankan ulang pengujian terkait secara otomatis setiap kali berkas disimpan."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Test Runner Bawaan (bun test)), perintah atau konsep yang berfungsi untuk menghasilkan laporan cakupan kode (code coverage) secara bawaan tanpa konfigurasi ekstra adalah",
            "options": [
              "import { $ } from \"bun\"",
              "Bun.sleep()",
              "bun test --coverage",
              "Bun.build() API"
            ],
            "a": 2,
            "explain": "bun test --coverage digunakan untuk menghasilkan laporan cakupan kode (code coverage) secara bawaan tanpa konfigurasi ekstra."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Test Runner Bawaan (bun test)), perintah atau konsep yang berfungsi untuk membuat fungsi tiruan dan memantau panggilan metode langsung dari bun:test adalah",
            "options": [
              "--splitting",
              "server.upgrade(req)",
              "bun --watch",
              "mock() & spyOn()"
            ],
            "a": 3,
            "explain": "mock() & spyOn() digunakan untuk membuat fungsi tiruan dan memantau panggilan metode langsung dari bun:test."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Bun berikut agar dapat modul bawaan kompatibel Jest yang menyediakan test, expect, describe, dan mock:",
            "code": "import { expect, test } from \"___:test\";",
            "accept": [
              "bun"
            ],
            "explain": "Gunakan bun untuk modul bawaan kompatibel Jest yang menyediakan test, expect, describe, dan mock."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Bun berikut agar dapat memverifikasi kesetaraan ketat nilai keluaran di dalam pengujian bun test:",
            "code": "expect(2 + 2).___(4);",
            "accept": [
              "toBe"
            ],
            "explain": "Gunakan toBe untuk memverifikasi kesetaraan ketat nilai keluaran di dalam pengujian bun test."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Bun berikut agar dapat menjalankan ulang pengujian terkait secara otomatis setiap kali berkas disimpan:",
            "code": "bun test ___",
            "accept": [
              "--watch"
            ],
            "explain": "Gunakan --watch untuk menjalankan ulang pengujian terkait secara otomatis setiap kali berkas disimpan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `bun test --coverage` pada topik Test Runner Bawaan (bun test) di Bun?",
            "options": [
              "image produksi ultra-minimal untuk menjalankan biner hasil bun build --compile",
              "menjalankan Bun dalam mode hemat RAM dengan GC lebih agresif untuk container bermemori kecil",
              "menghasilkan laporan cakupan kode (code coverage) secara bawaan tanpa konfigurasi ekstra",
              "framework web ultra-ringan berbasis Web Standard Request/Response yang berjalan mulus di Bun"
            ],
            "a": 2,
            "explain": "bun test --coverage berperan untuk menghasilkan laporan cakupan kode (code coverage) secara bawaan tanpa konfigurasi ekstra."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `mock() & spyOn()` pada topik Test Runner Bawaan (bun test) di Bun?",
            "options": [
              "mengizinkan skrip lifecycle hanya untuk paket tertentu yang sudah diverifikasi pengembang",
              "memaksa skrip CLI yang punya shebang #!/usr/bin/env node agar tetap dijalankan dengan runtime Bun",
              "menulis skrip otomasi lintas OS yang aman dari celah shell injection",
              "membuat fungsi tiruan dan memantau panggilan metode langsung dari bun:test"
            ],
            "a": 3,
            "explain": "mock() & spyOn() berperan untuk membuat fungsi tiruan dan memantau panggilan metode langsung dari bun:test."
          }
        ]
      },
      {
        "id": "bun-7",
        "level": "Dasar",
        "title": "SQLite Bawaan (bun:sqlite)",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Bun (SQLite Bawaan (bun:sqlite)), perintah atau konsep yang berfungsi untuk driver SQLite sinkron super cepat yang tertanam langsung di biner Bun adalah",
            "options": [
              "new Database(\":memory:\")",
              "Bun.CryptoHasher",
              "bun:sqlite",
              "Web Standard API"
            ],
            "a": 2,
            "explain": "bun:sqlite digunakan untuk driver SQLite sinkron super cepat yang tertanam langsung di biner Bun."
          },
          {
            "type": "mc",
            "q": "Pada Bun (SQLite Bawaan (bun:sqlite)), perintah atau konsep yang berfungsi untuk menyiapkan prepared statement ter-cache dan mengembalikan seluruh baris hasil adalah",
            "options": [
              "node:fs / node:path di Bun",
              "--target=bun / browser / node",
              "--bytecode",
              "db.query().all()"
            ],
            "a": 3,
            "explain": "db.query().all() digunakan untuk menyiapkan prepared statement ter-cache dan mengembalikan seluruh baris hasil."
          },
          {
            "type": "mc",
            "q": "Pada Bun (SQLite Bawaan (bun:sqlite)), perintah atau konsep yang berfungsi untuk membuat basis data SQLite sementara di RAM yang ideal untuk pengujian unit cepat adalah",
            "options": [
              "new Database(\":memory:\")",
              "Embedded Assets",
              "new Bun.Glob()",
              "bun run --filter"
            ],
            "a": 0,
            "explain": "new Database(\":memory:\") digunakan untuk membuat basis data SQLite sementara di RAM yang ideal untuk pengujian unit cepat."
          },
          {
            "type": "mc",
            "q": "Pada Bun (SQLite Bawaan (bun:sqlite)), perintah atau konsep yang berfungsi untuk membungkus banyak operasi INSERT/UPDATE dalam satu transaksi atomik berkecepatan tinggi adalah",
            "options": [
              "workspace:*",
              "db.transaction()",
              "bun --preload",
              "Bun.spawn()"
            ],
            "a": 1,
            "explain": "db.transaction() digunakan untuk membungkus banyak operasi INSERT/UPDATE dalam satu transaksi atomik berkecepatan tinggi."
          },
          {
            "type": "mc",
            "q": "Pada Bun (SQLite Bawaan (bun:sqlite)), perintah atau konsep yang berfungsi untuk mengaktifkan Write-Ahead Logging agar pembacaan dan penulisan SQLite paralel lebih lancar adalah",
            "options": [
              "loader: \"object\"",
              "development: { hmr: true }",
              "PRAGMA journal_mode = WAL",
              "Bun.gzipSync() / zstd"
            ],
            "a": 2,
            "explain": "PRAGMA journal_mode = WAL digunakan untuk mengaktifkan Write-Ahead Logging agar pembacaan dan penulisan SQLite paralel lebih lancar."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Bun berikut agar dapat driver SQLite sinkron super cepat yang tertanam langsung di biner Bun:",
            "code": "import { Database } from \"___:sqlite\";",
            "accept": [
              "bun"
            ],
            "explain": "Gunakan bun untuk driver SQLite sinkron super cepat yang tertanam langsung di biner Bun."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Bun berikut agar dapat menyiapkan prepared statement ter-cache dan mengembalikan seluruh baris hasil:",
            "code": "const rows = db.query(\"SELECT * FROM users\").___();",
            "accept": [
              "all"
            ],
            "explain": "Gunakan all untuk menyiapkan prepared statement ter-cache dan mengembalikan seluruh baris hasil."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `new Database(\":memory:\")` pada topik SQLite Bawaan (bun:sqlite) di Bun?",
            "options": [
              "membuat basis data SQLite sementara di RAM yang ideal untuk pengujian unit cepat",
              "menghasilkan dokumentasi Swagger/Scalar otomatis dari skema validasi tipe runtime",
              "menyimpan data lokal cepat dan mengamankan kata sandi Argon2id tanpa paket luar",
              "mengeksekusi berkas TypeScript atau JSX secara langsung tanpa langkah kompilasi terpisah"
            ],
            "a": 0,
            "explain": "new Database(\":memory:\") berperan untuk membuat basis data SQLite sementara di RAM yang ideal untuk pengujian unit cepat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `db.transaction()` pada topik SQLite Bawaan (bun:sqlite) di Bun?",
            "options": [
              "menggabungkan runtime, package manager, bundler, dan test runner dalam satu biner",
              "membungkus banyak operasi INSERT/UPDATE dalam satu transaksi atomik berkecepatan tinggi",
              "memastikan instalasi di CI gagal bila package.json tidak cocok dengan lockfile",
              "mengembalikan respons JSON lengkap dengan header Content-Type otomatis"
            ],
            "a": 1,
            "explain": "db.transaction() berperan untuk membungkus banyak operasi INSERT/UPDATE dalam satu transaksi atomik berkecepatan tinggi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `PRAGMA journal_mode = WAL` pada topik SQLite Bawaan (bun:sqlite) di Bun?",
            "options": [
              "membuat server HTTP berkinerja sangat tinggi berbasis Web Request dan Response",
              "menulis string, Buffer, Response, atau file lain dengan syscall OS tercepat",
              "mengaktifkan Write-Ahead Logging agar pembacaan dan penulisan SQLite paralel lebih lancar",
              "membuat fungsi tiruan dan memantau panggilan metode langsung dari bun:test"
            ],
            "a": 2,
            "explain": "PRAGMA journal_mode = WAL berperan untuk mengaktifkan Write-Ahead Logging agar pembacaan dan penulisan SQLite paralel lebih lancar."
          }
        ]
      },
      {
        "id": "bun-8",
        "level": "Dasar",
        "title": "Password Hashing & Utilitas Kripto",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Bun (Password Hashing & Utilitas Kripto), perintah atau konsep yang berfungsi untuk melakukan hashing kata sandi aman memakai Argon2id atau bcrypt secara native adalah",
            "options": [
              "ws.data",
              "Bun.password.hash()",
              "\"workspaces\": [\"packages/*\"]",
              "[install] exact = true"
            ],
            "a": 1,
            "explain": "Bun.password.hash() digunakan untuk melakukan hashing kata sandi aman memakai Argon2id atau bcrypt secara native."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Password Hashing & Utilitas Kripto), perintah atau konsep yang berfungsi untuk memverifikasi kecocokan kata sandi mentah terhadap hash tersimpan secara aman adalah",
            "options": [
              "[test] coverage = true",
              "Kompatibilitas Plugin esbuild",
              "Bun.password.verify()",
              "Import HTML di Bun.serve()"
            ],
            "a": 2,
            "explain": "Bun.password.verify() digunakan untuk memverifikasi kecocokan kata sandi mentah terhadap hash tersimpan secara aman."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Password Hashing & Utilitas Kripto), perintah atau konsep yang berfungsi untuk algoritma hashing default Bun.password yang tahan terhadap serangan GPU dan side-channel adalah",
            "options": [
              "ipc(message)",
              "Bun.s3",
              "Dead Code Elimination",
              "Argon2id"
            ],
            "a": 3,
            "explain": "Argon2id digunakan untuk algoritma hashing default Bun.password yang tahan terhadap serangan GPU dan side-channel."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Password Hashing & Utilitas Kripto), perintah atau konsep yang berfungsi untuk menghasilkan hash non-kriptografis super cepat (Wyhash/xxHash) untuk checksum atau kunci cache adalah",
            "options": [
              "Bun.hash()",
              "Build-Time Metadata",
              "Low-Overhead Binding",
              "Bun.readableStreamToJSON()"
            ],
            "a": 0,
            "explain": "Bun.hash() digunakan untuk menghasilkan hash non-kriptografis super cepat (Wyhash/xxHash) untuk checksum atau kunci cache."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Password Hashing & Utilitas Kripto), perintah atau konsep yang berfungsi untuk menghitung digest SHA-256 atau HMAC secara incremental dan cepat adalah",
            "options": [
              "sendfile / copy_file_range",
              "Bun.CryptoHasher",
              "setSystemTime()",
              "Multi-Stage Bun Build"
            ],
            "a": 1,
            "explain": "Bun.CryptoHasher digunakan untuk menghitung digest SHA-256 atau HMAC secara incremental dan cepat."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Bun berikut agar dapat melakukan hashing kata sandi aman memakai Argon2id atau bcrypt secara native:",
            "code": "const h = await Bun.password.___(\"rahasia\");",
            "accept": [
              "hash"
            ],
            "explain": "Gunakan hash untuk melakukan hashing kata sandi aman memakai Argon2id atau bcrypt secara native."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Bun berikut agar dapat memverifikasi kecocokan kata sandi mentah terhadap hash tersimpan secara aman:",
            "code": "const ok = await Bun.password.___(input, hash);",
            "accept": [
              "verify"
            ],
            "explain": "Gunakan verify untuk memverifikasi kecocokan kata sandi mentah terhadap hash tersimpan secara aman."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Argon2id` pada topik Password Hashing & Utilitas Kripto di Bun?",
            "options": [
              "membuat referensi lazy BunFile yang efisien untuk membaca berkas lokal",
              "menjalankan ulang pengujian terkait secara otomatis setiap kali berkas disimpan",
              "mengaktifkan Write-Ahead Logging agar pembacaan dan penulisan SQLite paralel lebih lancar",
              "algoritma hashing default Bun.password yang tahan terhadap serangan GPU dan side-channel"
            ],
            "a": 3,
            "explain": "Argon2id berperan untuk algoritma hashing default Bun.password yang tahan terhadap serangan GPU dan side-channel."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Bun.hash()` pada topik Password Hashing & Utilitas Kripto di Bun?",
            "options": [
              "menghasilkan hash non-kriptografis super cepat (Wyhash/xxHash) untuk checksum atau kunci cache",
              "membungkus banyak operasi INSERT/UPDATE dalam satu transaksi atomik berkecepatan tinggi",
              "menjalankan perintah shell lintas Windows, macOS, dan Linux langsung lewat tagged template",
              "menjeda eksekusi fungsi async selama sekian milidetik tanpa boilerplate setTimeout"
            ],
            "a": 0,
            "explain": "Bun.hash() berperan untuk menghasilkan hash non-kriptografis super cepat (Wyhash/xxHash) untuk checksum atau kunci cache."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Bun.CryptoHasher` pada topik Password Hashing & Utilitas Kripto di Bun?",
            "options": [
              "mengutamakan fetch, Request, Response, WebSocket, dan ReadableStream standar browser",
              "menghitung digest SHA-256 atau HMAC secara incremental dan cepat",
              "memecah kode bersama ke chunk terpisah untuk impor dinamis agar muat halaman lebih cepat",
              "meningkatkan permintaan HTTP masuk menjadi koneksi WebSocket native berkecepatan C++"
            ],
            "a": 1,
            "explain": "Bun.CryptoHasher berperan untuk menghitung digest SHA-256 atau HMAC secara incremental dan cepat."
          }
        ]
      },
      {
        "id": "bun-9",
        "level": "Dasar",
        "title": "Bun Shell (Bun.$) Lintas Platform",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Bun (Bun Shell (Bun.$) Lintas Platform), perintah atau konsep yang berfungsi untuk menjalankan perintah shell lintas Windows, macOS, dan Linux langsung lewat tagged template adalah",
            "options": [
              "import { $ } from \"bun\"",
              "API + Frontend Satu Server",
              "Zero Runtime Cost",
              "ptr(typedArray)"
            ],
            "a": 0,
            "explain": "import { $ } from \"bun\" digunakan untuk menjalankan perintah shell lintas Windows, macOS, dan Linux langsung lewat tagged template."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Bun Shell (Bun.$) Lintas Platform), perintah atau konsep yang berfungsi untuk mengamankan variabel interpolasi di dalam $`...` otomatis agar bebas dari shell injection adalah",
            "options": [
              "FFIType",
              "Auto-Escaping $",
              "Transferable ArrayBuffer",
              "mock.module()"
            ],
            "a": 1,
            "explain": "Auto-Escaping $ digunakan untuk mengamankan variabel interpolasi di dalam $`...` otomatis agar bebas dari shell injection."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Bun Shell (Bun.$) Lintas Platform), perintah atau konsep yang berfungsi untuk membaca keluaran stdout perintah Bun.$ langsung sebagai string atau objek JSON adalah",
            "options": [
              "toMatchSnapshot()",
              "bun install --frozen-lockfile --production",
              ".text() / .json()",
              "Startup Cold-Start"
            ],
            "a": 2,
            "explain": ".text() / .json() digunakan untuk membaca keluaran stdout perintah Bun.$ langsung sebagai string atau objek JSON."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Bun Shell (Bun.$) Lintas Platform), perintah atau konsep yang berfungsi untuk menekan pencetakan keluaran perintah Bun.$ ke terminal sambil tetap menangkap hasilnya adalah",
            "options": [
              "bun --smol",
              "Hono di Bun",
              "Cek Native Addons",
              ".quiet()"
            ],
            "a": 3,
            "explain": ".quiet() digunakan untuk menekan pencetakan keluaran perintah Bun.$ ke terminal sambil tetap menangkap hasilnya."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Bun Shell (Bun.$) Lintas Platform), perintah atau konsep yang berfungsi untuk mencegah Bun.$ melempar exception saat exit code non-nol agar bisa diperiksa manual adalah",
            "options": [
              ".nothrow()",
              "bun --bun",
              "bun test + bun.lock",
              "bun add"
            ],
            "a": 0,
            "explain": ".nothrow() digunakan untuk mencegah Bun.$ melempar exception saat exit code non-nol agar bisa diperiksa manual."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Bun berikut agar dapat menjalankan perintah shell lintas Windows, macOS, dan Linux langsung lewat tagged template:",
            "code": "import { ___ } from \"bun\";\nawait $`echo Halo`;",
            "accept": [
              "$"
            ],
            "explain": "Gunakan $ untuk menjalankan perintah shell lintas Windows, macOS, dan Linux langsung lewat tagged template."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Auto-Escaping $` pada topik Bun Shell (Bun.$) Lintas Platform di Bun?",
            "options": [
              "menghasilkan hash non-kriptografis super cepat (Wyhash/xxHash) untuk checksum atau kunci cache",
              "mengamankan variabel interpolasi di dalam $`...` otomatis agar bebas dari shell injection",
              "menjalankan sebagian besar kode dan paket npm Node.js secara native tanpa modifikasi",
              "menyesuaikan format keluaran bundler dengan lingkungan eksekusi tujuan"
            ],
            "a": 1,
            "explain": "Auto-Escaping $ berperan untuk mengamankan variabel interpolasi di dalam $`...` otomatis agar bebas dari shell injection."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Bun berikut agar dapat membaca keluaran stdout perintah Bun.$ langsung sebagai string atau objek JSON:",
            "code": "const out = await $`git rev-parse HEAD`.___();",
            "accept": [
              "text"
            ],
            "explain": "Gunakan text untuk membaca keluaran stdout perintah Bun.$ langsung sebagai string atau objek JSON."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `.quiet()` pada topik Bun Shell (Bun.$) Lintas Platform di Bun?",
            "options": [
              "mengaktifkan kompresi otomatis frame WebSocket untuk menghemat bandwidth",
              "menautkan paket internal monorepo secara otomatis tanpa menerbitkannya ke npm",
              "menyuntikkan modul persiapan dari CLI sebelum mengeksekusi berkas utama",
              "menekan pencetakan keluaran perintah Bun.$ ke terminal sambil tetap menangkap hasilnya"
            ],
            "a": 3,
            "explain": ".quiet() berperan untuk menekan pencetakan keluaran perintah Bun.$ ke terminal sambil tetap menangkap hasilnya."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `.nothrow()` pada topik Bun Shell (Bun.$) Lintas Platform di Bun?",
            "options": [
              "mencegah Bun.$ melempar exception saat exit code non-nol agar bisa diperiksa manual",
              "menyimpan versi paket eksak tanpa tanda ^ setiap kali menjalankan bun add",
              "mengembalikan objek JavaScript hasil parsing langsung dari hook onLoad tanpa serialisasi ulang",
              "mengaktifkan Hot Module Replacement dan pesan galat browser interaktif saat pengembangan"
            ],
            "a": 0,
            "explain": ".nothrow() berperan untuk mencegah Bun.$ melempar exception saat exit code non-nol agar bisa diperiksa manual."
          }
        ]
      },
      {
        "id": "bun-10",
        "level": "Dasar",
        "title": "Kompatibilitas Node.js & Web API",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Bun (Kompatibilitas Node.js & Web API), perintah atau konsep yang berfungsi untuk menjalankan sebagian besar kode dan paket npm Node.js secara native tanpa modifikasi adalah",
            "options": [
              "oven/bun:1-alpine",
              "Bun.gc(true)",
              "bun pm trust",
              "node:fs / node:path di Bun"
            ],
            "a": 3,
            "explain": "node:fs / node:path di Bun digunakan untuk menjalankan sebagian besar kode dan paket npm Node.js secara native tanpa modifikasi."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Kompatibilitas Node.js & Web API), perintah atau konsep yang berfungsi untuk mengutamakan fetch, Request, Response, WebSocket, dan ReadableStream standar browser adalah",
            "options": [
              "Web Standard API",
              "Trusted Dependencies",
              "Drop-in Package Replacement",
              "Bun.$ Shell"
            ],
            "a": 0,
            "explain": "Web Standard API digunakan untuk mengutamakan fetch, Request, Response, WebSocket, dan ReadableStream standar browser."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Kompatibilitas Node.js & Web API), perintah atau konsep yang berfungsi untuk menjeda eksekusi fungsi async selama sekian milidetik tanpa boilerplate setTimeout adalah",
            "options": [
              "bun:sqlite + Bun.password",
              "Bun.sleep()",
              "bun --hot",
              "bun init"
            ],
            "a": 1,
            "explain": "Bun.sleep() digunakan untuk menjeda eksekusi fungsi async selama sekian milidetik tanpa boilerplate setTimeout."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Kompatibilitas Node.js & Web API), perintah atau konsep yang berfungsi untuk mencari jalur absolut biner CLI yang tersedia di PATH sistem adalah",
            "options": [
              "Transpiler Native Bun",
              "routes: { ... }",
              "Bun.which()",
              "new Response(Bun.file(...))"
            ],
            "a": 2,
            "explain": "Bun.which() digunakan untuk mencari jalur absolut biner CLI yang tersedia di PATH sistem."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Kompatibilitas Node.js & Web API), perintah atau konsep yang berfungsi untuk berkas konfigurasi terpusat untuk mengatur perilaku install, test, dan preload di Bun adalah",
            "options": [
              "await file.exists()",
              "bun:sqlite",
              "Argon2id",
              "bunfig.toml"
            ],
            "a": 3,
            "explain": "bunfig.toml digunakan untuk berkas konfigurasi terpusat untuk mengatur perilaku install, test, dan preload di Bun."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `node:fs / node:path di Bun` pada topik Kompatibilitas Node.js & Web API di Bun?",
            "options": [
              "melakukan cross-compile berkas biner mandiri untuk OS dan arsitektur server target",
              "menyimpan metadata terketik (seperti userId) yang terikat langsung pada tiap koneksi WebSocket",
              "mengelola banyak paket lokal dalam satu repositori dengan resolusi dependensi bersama",
              "menjalankan sebagian besar kode dan paket npm Node.js secara native tanpa modifikasi"
            ],
            "a": 3,
            "explain": "node:fs / node:path di Bun berperan untuk menjalankan sebagian besar kode dan paket npm Node.js secara native tanpa modifikasi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Web Standard API` pada topik Kompatibilitas Node.js & Web API di Bun?",
            "options": [
              "mengutamakan fetch, Request, Response, WebSocket, dan ReadableStream standar browser",
              "mengumpulkan potongan biner secara dinamis dengan alokasi memori minimal",
              "mengaktifkan pelaporan cakupan pengujian secara otomatis lewat bunfig.toml",
              "memungkinkan sebagian besar plugin esbuild dipakai ulang langsung pada Bun.build()"
            ],
            "a": 0,
            "explain": "Web Standard API berperan untuk mengutamakan fetch, Request, Response, WebSocket, dan ReadableStream standar browser."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Bun berikut agar dapat menjeda eksekusi fungsi async selama sekian milidetik tanpa boilerplate setTimeout:",
            "code": "await Bun.___(500);",
            "accept": [
              "sleep"
            ],
            "explain": "Gunakan sleep untuk menjeda eksekusi fungsi async selama sekian milidetik tanpa boilerplate setTimeout."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Bun berikut agar dapat mencari jalur absolut biner CLI yang tersedia di PATH sistem:",
            "code": "const gitPath = Bun.___(\"git\");",
            "accept": [
              "which"
            ],
            "explain": "Gunakan which untuk mencari jalur absolut biner CLI yang tersedia di PATH sistem."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `bunfig.toml` pada topik Kompatibilitas Node.js & Web API di Bun?",
            "options": [
              "mendapatkan alamat pointer memori dari TypedArray agar bisa diproses langsung oleh kode C/Rust",
              "syscall OS yang dimanfaatkan Bun agar transfer berkas melewati ruang memori JavaScript",
              "membekukan waktu jam sistem pada bun:test agar pengujian berbasis tanggal deterministik",
              "berkas konfigurasi terpusat untuk mengatur perilaku install, test, dan preload di Bun"
            ],
            "a": 3,
            "explain": "bunfig.toml berperan untuk berkas konfigurasi terpusat untuk mengatur perilaku install, test, dan preload di Bun."
          }
        ]
      },
      {
        "id": "bun-11",
        "level": "Menengah",
        "title": "Bundler Native (bun build)",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Bun (Bundler Native (bun build)), perintah atau konsep yang berfungsi untuk mem-bundle, mentranspilasi, dan meminifikasi kode JS/TS/CSS sangat cepat tanpa plugin berat adalah",
            "options": [
              "All-in-One Toolkit",
              "bun install --frozen-lockfile",
              "bun build",
              "Response.json()"
            ],
            "a": 2,
            "explain": "bun build digunakan untuk mem-bundle, mentranspilasi, dan meminifikasi kode JS/TS/CSS sangat cepat tanpa plugin berat."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Bundler Native (bun build)), perintah atau konsep yang berfungsi untuk menghapus spasi, komentar, dan mempersingkat pengenal agar ukuran bundle produksi minimal adalah",
            "options": [
              "Bun.serve()",
              "Bun.write()",
              "mock() & spyOn()",
              "--minify"
            ],
            "a": 3,
            "explain": "--minify digunakan untuk menghapus spasi, komentar, dan mempersingkat pengenal agar ukuran bundle produksi minimal."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Bundler Native (bun build)), perintah atau konsep yang berfungsi untuk menyesuaikan format keluaran bundler dengan lingkungan eksekusi tujuan adalah",
            "options": [
              "--target=bun / browser / node",
              "bun test --coverage",
              "Bun.password.hash()",
              ".text() / .json()"
            ],
            "a": 0,
            "explain": "--target=bun / browser / node digunakan untuk menyesuaikan format keluaran bundler dengan lingkungan eksekusi tujuan."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Bundler Native (bun build)), perintah atau konsep yang berfungsi untuk memecah kode bersama ke chunk terpisah untuk impor dinamis agar muat halaman lebih cepat adalah",
            "options": [
              "Auto-Escaping $",
              "--splitting",
              "Bun.which()",
              "bun build --compile"
            ],
            "a": 1,
            "explain": "--splitting digunakan untuk memecah kode bersama ke chunk terpisah untuk impor dinamis agar muat halaman lebih cepat."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Bundler Native (bun build)), perintah atau konsep yang berfungsi untuk menjalankan proses bundling secara terprogram dari skrip TypeScript dengan dukungan plugin adalah",
            "options": [
              "websocket.publish()",
              "Bun.file().stream()",
              "Bun.build() API",
              "preload = [\"./setup.ts\"]"
            ],
            "a": 2,
            "explain": "Bun.build() API digunakan untuk menjalankan proses bundling secara terprogram dari skrip TypeScript dengan dukungan plugin."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Bun berikut agar dapat mem-bundle, mentranspilasi, dan meminifikasi kode JS/TS/CSS sangat cepat tanpa plugin berat:",
            "code": "bun ___ ./src/index.ts --outdir ./dist",
            "accept": [
              "build"
            ],
            "explain": "Gunakan build untuk mem-bundle, mentranspilasi, dan meminifikasi kode JS/TS/CSS sangat cepat tanpa plugin berat."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Bun berikut agar dapat menghapus spasi, komentar, dan mempersingkat pengenal agar ukuran bundle produksi minimal:",
            "code": "bun build src/app.ts --outdir dist ___",
            "accept": [
              "--minify"
            ],
            "explain": "Gunakan --minify untuk menghapus spasi, komentar, dan mempersingkat pengenal agar ukuran bundle produksi minimal."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `--target=bun / browser / node` pada topik Bundler Native (bun build) di Bun?",
            "options": [
              "menyesuaikan format keluaran bundler dengan lingkungan eksekusi tujuan",
              "mengizinkan proses utama selesai tanpa menunggu worker latar belakang yang sudah idle",
              "menyimpan dan membandingkan struktur keluaran besar secara otomatis antar perubahan kode",
              "hanya memasang dependensi produksi secara deterministik di dalam Dockerfile"
            ],
            "a": 0,
            "explain": "--target=bun / browser / node berperan untuk menyesuaikan format keluaran bundler dengan lingkungan eksekusi tujuan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `--splitting` pada topik Bundler Native (bun build) di Bun?",
            "options": [
              "image produksi ultra-minimal untuk menjalankan biner hasil bun build --compile",
              "memecah kode bersama ke chunk terpisah untuk impor dinamis agar muat halaman lebih cepat",
              "menjalankan Bun dalam mode hemat RAM dengan GC lebih agresif untuk container bermemori kecil",
              "framework web ultra-ringan berbasis Web Standard Request/Response yang berjalan mulus di Bun"
            ],
            "a": 1,
            "explain": "--splitting berperan untuk memecah kode bersama ke chunk terpisah untuk impor dinamis agar muat halaman lebih cepat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Bun.build() API` pada topik Bundler Native (bun build) di Bun?",
            "options": [
              "mengizinkan skrip lifecycle hanya untuk paket tertentu yang sudah diverifikasi pengembang",
              "memaksa skrip CLI yang punya shebang #!/usr/bin/env node agar tetap dijalankan dengan runtime Bun",
              "menjalankan proses bundling secara terprogram dari skrip TypeScript dengan dukungan plugin",
              "menulis skrip otomasi lintas OS yang aman dari celah shell injection"
            ],
            "a": 2,
            "explain": "Bun.build() API berperan untuk menjalankan proses bundling secara terprogram dari skrip TypeScript dengan dukungan plugin."
          }
        ]
      },
      {
        "id": "bun-12",
        "level": "Menengah",
        "title": "Single-File Executable (--compile)",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Bun (Single-File Executable (--compile)), perintah atau konsep yang berfungsi untuk mengemas aplikasi TS/JS beserta runtime Bun menjadi satu berkas biner mandiri adalah",
            "options": [
              "db.transaction()",
              "bun build --compile",
              "import { $ } from \"bun\"",
              "Bun.sleep()"
            ],
            "a": 1,
            "explain": "bun build --compile digunakan untuk mengemas aplikasi TS/JS beserta runtime Bun menjadi satu berkas biner mandiri."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Single-File Executable (--compile)), perintah atau konsep yang berfungsi untuk melakukan cross-compile berkas biner mandiri untuk OS dan arsitektur server target adalah",
            "options": [
              "Web Standard API",
              "--splitting",
              "--target=bun-linux-x64",
              "server.upgrade(req)"
            ],
            "a": 2,
            "explain": "--target=bun-linux-x64 digunakan untuk melakukan cross-compile berkas biner mandiri untuk OS dan arsitektur server target."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Single-File Executable (--compile)), perintah atau konsep yang berfungsi untuk memungkinkan biner hasil --compile dijalankan di server/container tanpa menginstal Bun adalah",
            "options": [
              "--bytecode",
              "glob.scan()",
              "Hoisting Dependensi",
              "Zero Runtime Dependency"
            ],
            "a": 3,
            "explain": "Zero Runtime Dependency digunakan untuk memungkinkan biner hasil --compile dijalankan di server/container tanpa menginstal Bun."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Single-File Executable (--compile)), perintah atau konsep yang berfungsi untuk menyematkan berkas statis atau template langsung ke dalam biner tunggal saat kompilasi adalah",
            "options": [
              "Embedded Assets",
              "bun run --filter",
              "Private Registry Token",
              "await proc.exited"
            ],
            "a": 0,
            "explain": "Embedded Assets digunakan untuk menyematkan berkas statis atau template langsung ke dalam biner tunggal saat kompilasi."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Single-File Executable (--compile)), perintah atau konsep yang berfungsi untuk mengompilasi kode ke bytecode JSC sebelumnya agar waktu startup CLI biner makin instan adalah",
            "options": [
              "Bun.spawn()",
              "--bytecode",
              "CSS Bundling Native",
              "Bun.semver"
            ],
            "a": 1,
            "explain": "--bytecode digunakan untuk mengompilasi kode ke bytecode JSC sebelumnya agar waktu startup CLI biner makin instan."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Bun berikut agar dapat mengemas aplikasi TS/JS beserta runtime Bun menjadi satu berkas biner mandiri:",
            "code": "bun build app.ts ___ --outfile myapp",
            "accept": [
              "--compile"
            ],
            "explain": "Gunakan --compile untuk mengemas aplikasi TS/JS beserta runtime Bun menjadi satu berkas biner mandiri."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `--target=bun-linux-x64` pada topik Single-File Executable (--compile) di Bun?",
            "options": [
              "memeriksa statistik jumlah objek dan penggunaan heap JavaScriptCore",
              "kebijakan keamanan Bun yang memblokir skrip postinstall otomatis paket tak tepercaya",
              "melakukan cross-compile berkas biner mandiri untuk OS dan arsitektur server target",
              "mengganti npm/yarn dengan bun install sambil tetap mempertahankan package.json yang ada"
            ],
            "a": 2,
            "explain": "--target=bun-linux-x64 berperan untuk melakukan cross-compile berkas biner mandiri untuk OS dan arsitektur server target."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Zero Runtime Dependency` pada topik Single-File Executable (--compile) di Bun?",
            "options": [
              "menghasilkan dokumentasi Swagger/Scalar otomatis dari skema validasi tipe runtime",
              "menyimpan data lokal cepat dan mengamankan kata sandi Argon2id tanpa paket luar",
              "mengeksekusi berkas TypeScript atau JSX secara langsung tanpa langkah kompilasi terpisah",
              "memungkinkan biner hasil --compile dijalankan di server/container tanpa menginstal Bun"
            ],
            "a": 3,
            "explain": "Zero Runtime Dependency berperan untuk memungkinkan biner hasil --compile dijalankan di server/container tanpa menginstal Bun."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Embedded Assets` pada topik Single-File Executable (--compile) di Bun?",
            "options": [
              "menyematkan berkas statis atau template langsung ke dalam biner tunggal saat kompilasi",
              "menggabungkan runtime, package manager, bundler, dan test runner dalam satu biner",
              "memastikan instalasi di CI gagal bila package.json tidak cocok dengan lockfile",
              "mengembalikan respons JSON lengkap dengan header Content-Type otomatis"
            ],
            "a": 0,
            "explain": "Embedded Assets berperan untuk menyematkan berkas statis atau template langsung ke dalam biner tunggal saat kompilasi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `--bytecode` pada topik Single-File Executable (--compile) di Bun?",
            "options": [
              "membuat server HTTP berkinerja sangat tinggi berbasis Web Request dan Response",
              "mengompilasi kode ke bytecode JSC sebelumnya agar waktu startup CLI biner makin instan",
              "menulis string, Buffer, Response, atau file lain dengan syscall OS tercepat",
              "membuat fungsi tiruan dan memantau panggilan metode langsung dari bun:test"
            ],
            "a": 1,
            "explain": "--bytecode berperan untuk mengompilasi kode ke bytecode JSC sebelumnya agar waktu startup CLI biner makin instan."
          }
        ]
      },
      {
        "id": "bun-13",
        "level": "Menengah",
        "title": "WebSocket Native di Bun.serve()",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Bun (WebSocket Native di Bun.serve()), perintah atau konsep yang berfungsi untuk meningkatkan permintaan HTTP masuk menjadi koneksi WebSocket native berkecepatan C++ adalah",
            "options": [
              "server.upgrade(req)",
              "perMessageDeflate",
              "workspace:*",
              "bun --preload"
            ],
            "a": 0,
            "explain": "server.upgrade(req) digunakan untuk meningkatkan permintaan HTTP masuk menjadi koneksi WebSocket native berkecepatan C++."
          },
          {
            "type": "mc",
            "q": "Pada Bun (WebSocket Native di Bun.serve()), perintah atau konsep yang berfungsi untuk mengirim pesan pub/sub super cepat ke seluruh klien yang berlangganan topik tertentu adalah",
            "options": [
              "[install] exact = true",
              "websocket.publish()",
              "loader: \"object\"",
              "development: { hmr: true }"
            ],
            "a": 1,
            "explain": "websocket.publish() digunakan untuk mengirim pesan pub/sub super cepat ke seluruh klien yang berlangganan topik tertentu."
          },
          {
            "type": "mc",
            "q": "Pada Bun (WebSocket Native di Bun.serve()), perintah atau konsep yang berfungsi untuk mendaftarkan koneksi WebSocket klien ke kanal pub/sub bawaan Bun tanpa Redis untuk single-node adalah",
            "options": [
              "Import HTML di Bun.serve()",
              "Bun.redis",
              "ws.subscribe(topic)",
              "Serializable Return"
            ],
            "a": 2,
            "explain": "ws.subscribe(topic) digunakan untuk mendaftarkan koneksi WebSocket klien ke kanal pub/sub bawaan Bun tanpa Redis untuk single-node."
          },
          {
            "type": "mc",
            "q": "Pada Bun (WebSocket Native di Bun.serve()), perintah atau konsep yang berfungsi untuk menyimpan metadata terketik (seperti userId) yang terikat langsung pada tiap koneksi WebSocket adalah",
            "options": [
              "Dead Code Elimination",
              "new Worker(\"./worker.ts\")",
              "Direct ReadableStream",
              "ws.data"
            ],
            "a": 3,
            "explain": "ws.data digunakan untuk menyimpan metadata terketik (seperti userId) yang terikat langsung pada tiap koneksi WebSocket."
          },
          {
            "type": "mc",
            "q": "Pada Bun (WebSocket Native di Bun.serve()), perintah atau konsep yang berfungsi untuk mengaktifkan kompresi otomatis frame WebSocket untuk menghemat bandwidth adalah",
            "options": [
              "perMessageDeflate",
              "Bun.readableStreamToJSON()",
              "test.each()",
              "Bun.nanoseconds()"
            ],
            "a": 0,
            "explain": "perMessageDeflate digunakan untuk mengaktifkan kompresi otomatis frame WebSocket untuk menghemat bandwidth."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Bun berikut agar dapat meningkatkan permintaan HTTP masuk menjadi koneksi WebSocket native berkecepatan C++:",
            "code": "if (server.___(req)) return;",
            "accept": [
              "upgrade"
            ],
            "explain": "Gunakan upgrade untuk meningkatkan permintaan HTTP masuk menjadi koneksi WebSocket native berkecepatan C++."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Bun berikut agar dapat mengirim pesan pub/sub super cepat ke seluruh klien yang berlangganan topik tertentu:",
            "code": "ws.___(\"chat\", pesan);",
            "accept": [
              "publish"
            ],
            "explain": "Gunakan publish untuk mengirim pesan pub/sub super cepat ke seluruh klien yang berlangganan topik tertentu."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `ws.subscribe(topic)` pada topik WebSocket Native di Bun.serve() di Bun?",
            "options": [
              "membuat referensi lazy BunFile yang efisien untuk membaca berkas lokal",
              "menjalankan ulang pengujian terkait secara otomatis setiap kali berkas disimpan",
              "mendaftarkan koneksi WebSocket klien ke kanal pub/sub bawaan Bun tanpa Redis untuk single-node",
              "mengaktifkan Write-Ahead Logging agar pembacaan dan penulisan SQLite paralel lebih lancar"
            ],
            "a": 2,
            "explain": "ws.subscribe(topic) berperan untuk mendaftarkan koneksi WebSocket klien ke kanal pub/sub bawaan Bun tanpa Redis untuk single-node."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `ws.data` pada topik WebSocket Native di Bun.serve() di Bun?",
            "options": [
              "membungkus banyak operasi INSERT/UPDATE dalam satu transaksi atomik berkecepatan tinggi",
              "menjalankan perintah shell lintas Windows, macOS, dan Linux langsung lewat tagged template",
              "menjeda eksekusi fungsi async selama sekian milidetik tanpa boilerplate setTimeout",
              "menyimpan metadata terketik (seperti userId) yang terikat langsung pada tiap koneksi WebSocket"
            ],
            "a": 3,
            "explain": "ws.data berperan untuk menyimpan metadata terketik (seperti userId) yang terikat langsung pada tiap koneksi WebSocket."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `perMessageDeflate` pada topik WebSocket Native di Bun.serve() di Bun?",
            "options": [
              "mengaktifkan kompresi otomatis frame WebSocket untuk menghemat bandwidth",
              "mengutamakan fetch, Request, Response, WebSocket, dan ReadableStream standar browser",
              "memecah kode bersama ke chunk terpisah untuk impor dinamis agar muat halaman lebih cepat",
              "meningkatkan permintaan HTTP masuk menjadi koneksi WebSocket native berkecepatan C++"
            ],
            "a": 0,
            "explain": "perMessageDeflate berperan untuk mengaktifkan kompresi otomatis frame WebSocket untuk menghemat bandwidth."
          }
        ]
      },
      {
        "id": "bun-14",
        "level": "Menengah",
        "title": "Glob, Scanning & File Watching",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Bun (Glob, Scanning & File Watching), perintah atau konsep yang berfungsi untuk mencocokkan dan memindai berkas direktori berdasarkan pola wildcard super cepat adalah",
            "options": [
              "Bun.sql (PostgreSQL)",
              "Build-Time Metadata",
              "Low-Overhead Binding",
              "new Bun.Glob()"
            ],
            "a": 3,
            "explain": "new Bun.Glob() digunakan untuk mencocokkan dan memindai berkas direktori berdasarkan pola wildcard super cepat."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Glob, Scanning & File Watching), perintah atau konsep yang berfungsi untuk menghasilkan async iterator jalur berkas yang cocok tanpa memuat seluruh daftar sekaligus adalah",
            "options": [
              "glob.scan()",
              "ptr(typedArray)",
              "sendfile / copy_file_range",
              "setSystemTime()"
            ],
            "a": 0,
            "explain": "glob.scan() digunakan untuk menghasilkan async iterator jalur berkas yang cocok tanpa memuat seluruh daftar sekaligus."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Glob, Scanning & File Watching), perintah atau konsep yang berfungsi untuk memantau perubahan berkas sumber dan me-restart proses secara penuh saat ada suntingan adalah",
            "options": [
              "mock.module()",
              "bun --watch",
              "USER bun",
              "maxRequestBodySize"
            ],
            "a": 1,
            "explain": "bun --watch digunakan untuk memantau perubahan berkas sumber dan me-restart proses secara penuh saat ada suntingan."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Glob, Scanning & File Watching), perintah atau konsep yang berfungsi untuk mengalirkan isi berkas besar sebagai Web ReadableStream hemat memori adalah",
            "options": [
              "Startup Cold-Start",
              "ElysiaJS + Bun",
              "Bun.file().stream()",
              "Migrasi Jest ke bun:test"
            ],
            "a": 2,
            "explain": "Bun.file().stream() digunakan untuk mengalirkan isi berkas besar sebagai Web ReadableStream hemat memori."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Glob, Scanning & File Watching), perintah atau konsep yang berfungsi untuk mengumpulkan potongan biner secara dinamis dengan alokasi memori minimal adalah",
            "options": [
              "Cek Native Addons",
              "JavaScriptCore (JSC)",
              "bun.lock",
              "Bun.ArrayBufferSink"
            ],
            "a": 3,
            "explain": "Bun.ArrayBufferSink digunakan untuk mengumpulkan potongan biner secara dinamis dengan alokasi memori minimal."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Bun berikut agar dapat mencocokkan dan memindai berkas direktori berdasarkan pola wildcard super cepat:",
            "code": "const g = new Bun.___(\"**/*.ts\");",
            "accept": [
              "Glob"
            ],
            "explain": "Gunakan Glob untuk mencocokkan dan memindai berkas direktori berdasarkan pola wildcard super cepat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `glob.scan()` pada topik Glob, Scanning & File Watching di Bun?",
            "options": [
              "menghasilkan async iterator jalur berkas yang cocok tanpa memuat seluruh daftar sekaligus",
              "menghasilkan hash non-kriptografis super cepat (Wyhash/xxHash) untuk checksum atau kunci cache",
              "menjalankan sebagian besar kode dan paket npm Node.js secara native tanpa modifikasi",
              "menyesuaikan format keluaran bundler dengan lingkungan eksekusi tujuan"
            ],
            "a": 0,
            "explain": "glob.scan() berperan untuk menghasilkan async iterator jalur berkas yang cocok tanpa memuat seluruh daftar sekaligus."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `bun --watch` pada topik Glob, Scanning & File Watching di Bun?",
            "options": [
              "menghapus spasi, komentar, dan mempersingkat pengenal agar ukuran bundle produksi minimal",
              "memantau perubahan berkas sumber dan me-restart proses secara penuh saat ada suntingan",
              "menyematkan berkas statis atau template langsung ke dalam biner tunggal saat kompilasi",
              "mencocokkan dan memindai berkas direktori berdasarkan pola wildcard super cepat"
            ],
            "a": 1,
            "explain": "bun --watch berperan untuk memantau perubahan berkas sumber dan me-restart proses secara penuh saat ada suntingan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Bun.file().stream()` pada topik Glob, Scanning & File Watching di Bun?",
            "options": [
              "mengaktifkan kompresi otomatis frame WebSocket untuk menghemat bandwidth",
              "menautkan paket internal monorepo secara otomatis tanpa menerbitkannya ke npm",
              "mengalirkan isi berkas besar sebagai Web ReadableStream hemat memori",
              "menyuntikkan modul persiapan dari CLI sebelum mengeksekusi berkas utama"
            ],
            "a": 2,
            "explain": "Bun.file().stream() berperan untuk mengalirkan isi berkas besar sebagai Web ReadableStream hemat memori."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Bun.ArrayBufferSink` pada topik Glob, Scanning & File Watching di Bun?",
            "options": [
              "menyimpan versi paket eksak tanpa tanda ^ setiap kali menjalankan bun add",
              "mengembalikan objek JavaScript hasil parsing langsung dari hook onLoad tanpa serialisasi ulang",
              "mengaktifkan Hot Module Replacement dan pesan galat browser interaktif saat pengembangan",
              "mengumpulkan potongan biner secara dinamis dengan alokasi memori minimal"
            ],
            "a": 3,
            "explain": "Bun.ArrayBufferSink berperan untuk mengumpulkan potongan biner secara dinamis dengan alokasi memori minimal."
          }
        ]
      },
      {
        "id": "bun-15",
        "level": "Menengah",
        "title": "Workspace & Monorepo dengan Bun",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Bun (Workspace & Monorepo dengan Bun), perintah atau konsep yang berfungsi untuk mengelola banyak paket lokal dalam satu repositori dengan resolusi dependensi bersama adalah",
            "options": [
              "oven/bun:distroless",
              "bun --smol",
              "\"workspaces\": [\"packages/*\"]",
              "Hono di Bun"
            ],
            "a": 2,
            "explain": "\"workspaces\": [\"packages/*\"] digunakan untuk mengelola banyak paket lokal dalam satu repositori dengan resolusi dependensi bersama."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Workspace & Monorepo dengan Bun), perintah atau konsep yang berfungsi untuk menautkan paket internal monorepo secara otomatis tanpa menerbitkannya ke npm adalah",
            "options": [
              "bun pm trust",
              "bun --bun",
              "bun test + bun.lock",
              "workspace:*"
            ],
            "a": 3,
            "explain": "workspace:* digunakan untuk menautkan paket internal monorepo secara otomatis tanpa menerbitkannya ke npm."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Workspace & Monorepo dengan Bun), perintah atau konsep yang berfungsi untuk menjalankan skrip hanya pada paket workspace tertentu yang cocok dengan pola filter adalah",
            "options": [
              "bun run --filter",
              "Bun.$ Shell",
              "bun install",
              "bun.env"
            ],
            "a": 0,
            "explain": "bun run --filter digunakan untuk menjalankan skrip hanya pada paket workspace tertentu yang cocok dengan pola filter."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Workspace & Monorepo dengan Bun), perintah atau konsep yang berfungsi untuk mengangkat paket bersama ke node_modules akar agar instalasi monorepo tetap ramping adalah",
            "options": [
              "bun init",
              "Hoisting Dependensi",
              "error(err) handler",
              "bun:test"
            ],
            "a": 1,
            "explain": "Hoisting Dependensi digunakan untuk mengangkat paket bersama ke node_modules akar agar instalasi monorepo tetap ramping."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Workspace & Monorepo dengan Bun), perintah atau konsep yang berfungsi untuk memeriksa daftar paket dan versi yang terpasang di ruang kerja saat ini adalah",
            "options": [
              "new Response(Bun.file(...))",
              "db.query().all()",
              "bun pm ls",
              "Bun.hash()"
            ],
            "a": 2,
            "explain": "bun pm ls digunakan untuk memeriksa daftar paket dan versi yang terpasang di ruang kerja saat ini."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `\"workspaces\": [\"packages/*\"]` pada topik Workspace & Monorepo dengan Bun di Bun?",
            "options": [
              "melakukan cross-compile berkas biner mandiri untuk OS dan arsitektur server target",
              "menyimpan metadata terketik (seperti userId) yang terikat langsung pada tiap koneksi WebSocket",
              "mengelola banyak paket lokal dalam satu repositori dengan resolusi dependensi bersama",
              "menyimpan versi paket eksak tanpa tanda ^ setiap kali menjalankan bun add"
            ],
            "a": 2,
            "explain": "\"workspaces\": [\"packages/*\"] berperan untuk mengelola banyak paket lokal dalam satu repositori dengan resolusi dependensi bersama."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `workspace:*` pada topik Workspace & Monorepo dengan Bun di Bun?",
            "options": [
              "mengumpulkan potongan biner secara dinamis dengan alokasi memori minimal",
              "mengaktifkan pelaporan cakupan pengujian secara otomatis lewat bunfig.toml",
              "memungkinkan sebagian besar plugin esbuild dipakai ulang langsung pada Bun.build()",
              "menautkan paket internal monorepo secara otomatis tanpa menerbitkannya ke npm"
            ],
            "a": 3,
            "explain": "workspace:* berperan untuk menautkan paket internal monorepo secara otomatis tanpa menerbitkannya ke npm."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Bun berikut agar dapat menjalankan skrip hanya pada paket workspace tertentu yang cocok dengan pola filter:",
            "code": "bun run ___ \"web*\" build",
            "accept": [
              "--filter"
            ],
            "explain": "Gunakan --filter untuk menjalankan skrip hanya pada paket workspace tertentu yang cocok dengan pola filter."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Hoisting Dependensi` pada topik Workspace & Monorepo dengan Bun di Bun?",
            "options": [
              "klien SQL tagged-template bawaan yang otomatis memparameterisasi query anti SQL Injection",
              "mengangkat paket bersama ke node_modules akar agar instalasi monorepo tetap ramping",
              "menyisipkan tanggal build, hash commit, atau konfigurasi statis tanpa membaca disk di produksi",
              "mengurangi biaya jembatan JS-ke-native dibanding addon N-API konvensional"
            ],
            "a": 1,
            "explain": "Hoisting Dependensi berperan untuk mengangkat paket bersama ke node_modules akar agar instalasi monorepo tetap ramping."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `bun pm ls` pada topik Workspace & Monorepo dengan Bun di Bun?",
            "options": [
              "mendapatkan alamat pointer memori dari TypedArray agar bisa diproses langsung oleh kode C/Rust",
              "syscall OS yang dimanfaatkan Bun agar transfer berkas melewati ruang memori JavaScript",
              "memeriksa daftar paket dan versi yang terpasang di ruang kerja saat ini",
              "membekukan waktu jam sistem pada bun:test agar pengujian berbasis tanggal deterministik"
            ],
            "a": 2,
            "explain": "bun pm ls berperan untuk memeriksa daftar paket dan versi yang terpasang di ruang kerja saat ini."
          }
        ]
      },
      {
        "id": "bun-16",
        "level": "Menengah",
        "title": "Konfigurasi bunfig.toml & Preload",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Bun (Konfigurasi bunfig.toml & Preload), perintah atau konsep yang berfungsi untuk menjalankan skrip inisialisasi atau plugin sebelum kode utama atau tes dieksekusi adalah",
            "options": [
              "bun run index.ts",
              "preload = [\"./setup.ts\"]",
              "Transpiler Native Bun",
              "routes: { ... }"
            ],
            "a": 1,
            "explain": "preload = [\"./setup.ts\"] digunakan untuk menjalankan skrip inisialisasi atau plugin sebelum kode utama atau tes dieksekusi."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Konfigurasi bunfig.toml & Preload), perintah atau konsep yang berfungsi untuk mengaktifkan pelaporan cakupan pengujian secara otomatis lewat bunfig.toml adalah",
            "options": [
              "Response.json()",
              "await file.exists()",
              "[test] coverage = true",
              "bun:sqlite"
            ],
            "a": 2,
            "explain": "[test] coverage = true digunakan untuk mengaktifkan pelaporan cakupan pengujian secara otomatis lewat bunfig.toml."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Konfigurasi bunfig.toml & Preload), perintah atau konsep yang berfungsi untuk menyimpan versi paket eksak tanpa tanda ^ setiap kali menjalankan bun add adalah",
            "options": [
              "mock() & spyOn()",
              "Bun.password.verify()",
              ".quiet()",
              "[install] exact = true"
            ],
            "a": 3,
            "explain": "[install] exact = true digunakan untuk menyimpan versi paket eksak tanpa tanda ^ setiap kali menjalankan bun add."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Konfigurasi bunfig.toml & Preload), perintah atau konsep yang berfungsi untuk menyuntikkan modul persiapan dari CLI sebelum mengeksekusi berkas utama adalah",
            "options": [
              "bun --preload",
              ".text() / .json()",
              "bunfig.toml",
              "--target=bun-linux-x64"
            ],
            "a": 0,
            "explain": "bun --preload digunakan untuk menyuntikkan modul persiapan dari CLI sebelum mengeksekusi berkas utama."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Konfigurasi bunfig.toml & Preload), perintah atau konsep yang berfungsi untuk mengonfigurasi autentikasi registri npm privat secara aman melalui bunfig.toml + ENV adalah",
            "options": [
              "bun build --compile",
              "Private Registry Token",
              "ws.subscribe(topic)",
              "Bun.ArrayBufferSink"
            ],
            "a": 1,
            "explain": "Private Registry Token digunakan untuk mengonfigurasi autentikasi registri npm privat secara aman melalui bunfig.toml + ENV."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `preload = [\"./setup.ts\"]` pada topik Konfigurasi bunfig.toml & Preload di Bun?",
            "options": [
              "menjalankan perintah eksternal secara sinkron untuk skrip CLI singkat",
              "menjalankan skrip inisialisasi atau plugin sebelum kode utama atau tes dieksekusi",
              "menggabungkan endpoint API dan halaman antarmuka dalam satu konfigurasi Bun.serve()",
              "menghilangkan beban kalkulasi saat runtime karena hasil macro sudah menjadi konstanta di bundle"
            ],
            "a": 1,
            "explain": "preload = [\"./setup.ts\"] berperan untuk menjalankan skrip inisialisasi atau plugin sebelum kode utama atau tes dieksekusi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `[test] coverage = true` pada topik Konfigurasi bunfig.toml & Preload di Bun?",
            "options": [
              "menjalankan fungsi pada saat bundle-time lalu menanamkan hasilnya langsung sebagai nilai statis",
              "enum pemetaan tipe data tingkat rendah seperti i32, f64, ptr, dan cstring",
              "mengaktifkan pelaporan cakupan pengujian secara otomatis lewat bunfig.toml",
              "memindahkan kepemilikan buffer besar antar thread dalam waktu O(1) tanpa menyalin byte"
            ],
            "a": 2,
            "explain": "[test] coverage = true berperan untuk mengaktifkan pelaporan cakupan pengujian secara otomatis lewat bunfig.toml."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `[install] exact = true` pada topik Konfigurasi bunfig.toml & Preload di Bun?",
            "options": [
              "mengizinkan proses utama selesai tanpa menunggu worker latar belakang yang sudah idle",
              "menyimpan dan membandingkan struktur keluaran besar secara otomatis antar perubahan kode",
              "hanya memasang dependensi produksi secara deterministik di dalam Dockerfile",
              "menyimpan versi paket eksak tanpa tanda ^ setiap kali menjalankan bun add"
            ],
            "a": 3,
            "explain": "[install] exact = true berperan untuk menyimpan versi paket eksak tanpa tanda ^ setiap kali menjalankan bun add."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Bun berikut agar dapat menyuntikkan modul persiapan dari CLI sebelum mengeksekusi berkas utama:",
            "code": "bun ___ ./env.ts index.ts",
            "accept": [
              "--preload"
            ],
            "explain": "Gunakan --preload untuk menyuntikkan modul persiapan dari CLI sebelum mengeksekusi berkas utama."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Private Registry Token` pada topik Konfigurasi bunfig.toml & Preload di Bun?",
            "options": [
              "mengizinkan skrip lifecycle hanya untuk paket tertentu yang sudah diverifikasi pengembang",
              "mengonfigurasi autentikasi registri npm privat secara aman melalui bunfig.toml + ENV",
              "memaksa skrip CLI yang punya shebang #!/usr/bin/env node agar tetap dijalankan dengan runtime Bun",
              "menulis skrip otomasi lintas OS yang aman dari celah shell injection"
            ],
            "a": 1,
            "explain": "Private Registry Token berperan untuk mengonfigurasi autentikasi registri npm privat secara aman melalui bunfig.toml + ENV."
          }
        ]
      },
      {
        "id": "bun-17",
        "level": "Menengah",
        "title": "Plugin Bundler & Runtime",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Bun (Plugin Bundler & Runtime), perintah atau konsep yang berfungsi untuk mendaftarkan loader kustom (seperti YAML, SVG, atau Markdown) langsung saat runtime adalah",
            "options": [
              "Bun.plugin()",
              "PRAGMA journal_mode = WAL",
              "Auto-Escaping $",
              "Bun.which()"
            ],
            "a": 0,
            "explain": "Bun.plugin() digunakan untuk mendaftarkan loader kustom (seperti YAML, SVG, atau Markdown) langsung saat runtime."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Plugin Bundler & Runtime), perintah atau konsep yang berfungsi untuk mencegat dan mengubah konten berkas sesuai pola filter sebelum dijalankan atau di-bundle adalah",
            "options": [
              "Bun.sleep()",
              "build.onLoad()",
              "Bun.build() API",
              "websocket.publish()"
            ],
            "a": 1,
            "explain": "build.onLoad() digunakan untuk mencegat dan mengubah konten berkas sesuai pola filter sebelum dijalankan atau di-bundle."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Plugin Bundler & Runtime), perintah atau konsep yang berfungsi untuk mengarahkan ulang jalur impor modul ke lokasi atau namespace virtual tertentu adalah",
            "options": [
              "server.upgrade(req)",
              "bun --watch",
              "build.onResolve()",
              "bun pm ls"
            ],
            "a": 2,
            "explain": "build.onResolve() digunakan untuk mengarahkan ulang jalur impor modul ke lokasi atau namespace virtual tertentu."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Plugin Bundler & Runtime), perintah atau konsep yang berfungsi untuk memungkinkan sebagian besar plugin esbuild dipakai ulang langsung pada Bun.build() adalah",
            "options": [
              "Hoisting Dependensi",
              "Bun.plugin()",
              "Bun.spawnSync()",
              "Kompatibilitas Plugin esbuild"
            ],
            "a": 3,
            "explain": "Kompatibilitas Plugin esbuild digunakan untuk memungkinkan sebagian besar plugin esbuild dipakai ulang langsung pada Bun.build()."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Plugin Bundler & Runtime), perintah atau konsep yang berfungsi untuk mengembalikan objek JavaScript hasil parsing langsung dari hook onLoad tanpa serialisasi ulang adalah",
            "options": [
              "loader: \"object\"",
              "await proc.exited",
              "Static Route Caching",
              "with { type: \"macro\" }"
            ],
            "a": 0,
            "explain": "loader: \"object\" digunakan untuk mengembalikan objek JavaScript hasil parsing langsung dari hook onLoad tanpa serialisasi ulang."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Bun berikut agar dapat mendaftarkan loader kustom (seperti YAML, SVG, atau Markdown) langsung saat runtime:",
            "code": "Bun.___({ name: \"yaml\", setup(build) {} });",
            "accept": [
              "plugin"
            ],
            "explain": "Gunakan plugin untuk mendaftarkan loader kustom (seperti YAML, SVG, atau Markdown) langsung saat runtime."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `build.onLoad()` pada topik Plugin Bundler & Runtime di Bun?",
            "options": [
              "memeriksa statistik jumlah objek dan penggunaan heap JavaScriptCore",
              "mencegat dan mengubah konten berkas sesuai pola filter sebelum dijalankan atau di-bundle",
              "kebijakan keamanan Bun yang memblokir skrip postinstall otomatis paket tak tepercaya",
              "mengganti npm/yarn dengan bun install sambil tetap mempertahankan package.json yang ada"
            ],
            "a": 1,
            "explain": "build.onLoad() berperan untuk mencegat dan mengubah konten berkas sesuai pola filter sebelum dijalankan atau di-bundle."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `build.onResolve()` pada topik Plugin Bundler & Runtime di Bun?",
            "options": [
              "menghasilkan dokumentasi Swagger/Scalar otomatis dari skema validasi tipe runtime",
              "menyimpan data lokal cepat dan mengamankan kata sandi Argon2id tanpa paket luar",
              "mengarahkan ulang jalur impor modul ke lokasi atau namespace virtual tertentu",
              "mengeksekusi berkas TypeScript atau JSX secara langsung tanpa langkah kompilasi terpisah"
            ],
            "a": 2,
            "explain": "build.onResolve() berperan untuk mengarahkan ulang jalur impor modul ke lokasi atau namespace virtual tertentu."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Kompatibilitas Plugin esbuild` pada topik Plugin Bundler & Runtime di Bun?",
            "options": [
              "menggabungkan runtime, package manager, bundler, dan test runner dalam satu biner",
              "memastikan instalasi di CI gagal bila package.json tidak cocok dengan lockfile",
              "mengembalikan respons JSON lengkap dengan header Content-Type otomatis",
              "memungkinkan sebagian besar plugin esbuild dipakai ulang langsung pada Bun.build()"
            ],
            "a": 3,
            "explain": "Kompatibilitas Plugin esbuild berperan untuk memungkinkan sebagian besar plugin esbuild dipakai ulang langsung pada Bun.build()."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `loader: \"object\"` pada topik Plugin Bundler & Runtime di Bun?",
            "options": [
              "mengembalikan objek JavaScript hasil parsing langsung dari hook onLoad tanpa serialisasi ulang",
              "membuat server HTTP berkinerja sangat tinggi berbasis Web Request dan Response",
              "menulis string, Buffer, Response, atau file lain dengan syscall OS tercepat",
              "membuat fungsi tiruan dan memantau panggilan metode langsung dari bun:test"
            ],
            "a": 0,
            "explain": "loader: \"object\" berperan untuk mengembalikan objek JavaScript hasil parsing langsung dari hook onLoad tanpa serialisasi ulang."
          }
        ]
      },
      {
        "id": "bun-18",
        "level": "Menengah",
        "title": "Subprocess dengan Bun.spawn()",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Bun (Subprocess dengan Bun.spawn()), perintah atau konsep yang berfungsi untuk meluncurkan proses eksternal secara asinkron dengan akses Web Streams untuk stdout/stderr adalah",
            "options": [
              "new Bun.Glob()",
              "bun run --filter",
              "Private Registry Token",
              "Bun.spawn()"
            ],
            "a": 3,
            "explain": "Bun.spawn() digunakan untuk meluncurkan proses eksternal secara asinkron dengan akses Web Streams untuk stdout/stderr."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Subprocess dengan Bun.spawn()), perintah atau konsep yang berfungsi untuk menunggu proses anak selesai dan mengembalikan kode keluar numeriknya adalah",
            "options": [
              "await proc.exited",
              "bun --preload",
              "Bun.spawn()",
              "CSS Bundling Native"
            ],
            "a": 0,
            "explain": "await proc.exited digunakan untuk menunggu proses anak selesai dan mengembalikan kode keluar numeriknya."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Subprocess dengan Bun.spawn()), perintah atau konsep yang berfungsi untuk menjalankan perintah eksternal secara sinkron untuk skrip CLI singkat adalah",
            "options": [
              "development: { hmr: true }",
              "Bun.spawnSync()",
              "Bun.gzipSync() / zstd",
              "bun:ffi"
            ],
            "a": 1,
            "explain": "Bun.spawnSync() digunakan untuk menjalankan perintah eksternal secara sinkron untuk skrip CLI singkat."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Subprocess dengan Bun.spawn()), perintah atau konsep yang berfungsi untuk membaca seluruh keluaran stream stdout proses anak menjadi string dengan satu baris adalah",
            "options": [
              "Serializable Return",
              "smol: true",
              "new Response(proc.stdout).text()",
              "Async Generator Response"
            ],
            "a": 2,
            "explain": "new Response(proc.stdout).text() digunakan untuk membaca seluruh keluaran stream stdout proses anak menjadi string dengan satu baris."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Subprocess dengan Bun.spawn()), perintah atau konsep yang berfungsi untuk bertukar pesan terstruktur secara cepat antara proses induk dan proses anak Bun adalah",
            "options": [
              "Direct ReadableStream",
              "--bail",
              "bun:jsc heapStats()",
              "ipc(message)"
            ],
            "a": 3,
            "explain": "ipc(message) digunakan untuk bertukar pesan terstruktur secara cepat antara proses induk dan proses anak Bun."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Bun berikut agar dapat meluncurkan proses eksternal secara asinkron dengan akses Web Streams untuk stdout/stderr:",
            "code": "const proc = Bun.___([\"ls\", \"-la\"]);",
            "accept": [
              "spawn"
            ],
            "explain": "Gunakan spawn untuk meluncurkan proses eksternal secara asinkron dengan akses Web Streams untuk stdout/stderr."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `await proc.exited` pada topik Subprocess dengan Bun.spawn() di Bun?",
            "options": [
              "menunggu proses anak selesai dan mengembalikan kode keluar numeriknya",
              "berkas lockfile teks JSONC bawaan Bun yang mudah ditinjau pada pull request Git",
              "mendukung pemetaan path seperti @/* dari tsconfig.json langsung saat runtime",
              "mengurai isi berkas JSON secara langsung dari objek BunFile"
            ],
            "a": 0,
            "explain": "await proc.exited berperan untuk menunggu proses anak selesai dan mengembalikan kode keluar numeriknya."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Bun.spawnSync()` pada topik Subprocess dengan Bun.spawn() di Bun?",
            "options": [
              "membuat referensi lazy BunFile yang efisien untuk membaca berkas lokal",
              "menjalankan perintah eksternal secara sinkron untuk skrip CLI singkat",
              "menjalankan ulang pengujian terkait secara otomatis setiap kali berkas disimpan",
              "mengaktifkan Write-Ahead Logging agar pembacaan dan penulisan SQLite paralel lebih lancar"
            ],
            "a": 1,
            "explain": "Bun.spawnSync() berperan untuk menjalankan perintah eksternal secara sinkron untuk skrip CLI singkat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `new Response(proc.stdout).text()` pada topik Subprocess dengan Bun.spawn() di Bun?",
            "options": [
              "membungkus banyak operasi INSERT/UPDATE dalam satu transaksi atomik berkecepatan tinggi",
              "menjalankan perintah shell lintas Windows, macOS, dan Linux langsung lewat tagged template",
              "membaca seluruh keluaran stream stdout proses anak menjadi string dengan satu baris",
              "menjeda eksekusi fungsi async selama sekian milidetik tanpa boilerplate setTimeout"
            ],
            "a": 2,
            "explain": "new Response(proc.stdout).text() berperan untuk membaca seluruh keluaran stream stdout proses anak menjadi string dengan satu baris."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `ipc(message)` pada topik Subprocess dengan Bun.spawn() di Bun?",
            "options": [
              "mengutamakan fetch, Request, Response, WebSocket, dan ReadableStream standar browser",
              "memecah kode bersama ke chunk terpisah untuk impor dinamis agar muat halaman lebih cepat",
              "meningkatkan permintaan HTTP masuk menjadi koneksi WebSocket native berkecepatan C++",
              "bertukar pesan terstruktur secara cepat antara proses induk dan proses anak Bun"
            ],
            "a": 3,
            "explain": "ipc(message) berperan untuk bertukar pesan terstruktur secara cepat antara proses induk dan proses anak Bun."
          }
        ]
      },
      {
        "id": "bun-19",
        "level": "Menengah",
        "title": "HTML Imports & Fullstack Dev Server",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Bun (HTML Imports & Fullstack Dev Server), perintah atau konsep yang berfungsi untuk melayani berkas HTML beserta bundle React/TS/CSS otomatis tanpa konfigurasi Vite terpisah adalah",
            "options": [
              "Bun.s3",
              "Dead Code Elimination",
              "Import HTML di Bun.serve()",
              "new Worker(\"./worker.ts\")"
            ],
            "a": 2,
            "explain": "Import HTML di Bun.serve() digunakan untuk melayani berkas HTML beserta bundle React/TS/CSS otomatis tanpa konfigurasi Vite terpisah."
          },
          {
            "type": "mc",
            "q": "Pada Bun (HTML Imports & Fullstack Dev Server), perintah atau konsep yang berfungsi untuk mengaktifkan Hot Module Replacement dan pesan galat browser interaktif saat pengembangan adalah",
            "options": [
              "Low-Overhead Binding",
              "Bun.readableStreamToJSON()",
              "test.each()",
              "development: { hmr: true }"
            ],
            "a": 3,
            "explain": "development: { hmr: true } digunakan untuk mengaktifkan Hot Module Replacement dan pesan galat browser interaktif saat pengembangan."
          },
          {
            "type": "mc",
            "q": "Pada Bun (HTML Imports & Fullstack Dev Server), perintah atau konsep yang berfungsi untuk menggabungkan, memproses nesting, dan meminifikasi CSS secara native di dalam Bun adalah",
            "options": [
              "CSS Bundling Native",
              "setSystemTime()",
              "Multi-Stage Bun Build",
              "idleTimeout"
            ],
            "a": 0,
            "explain": "CSS Bundling Native digunakan untuk menggabungkan, memproses nesting, dan meminifikasi CSS secara native di dalam Bun."
          },
          {
            "type": "mc",
            "q": "Pada Bun (HTML Imports & Fullstack Dev Server), perintah atau konsep yang berfungsi untuk menyajikan aset hasil build langsung dari memori untuk waktu respons mikrodetik adalah",
            "options": [
              "maxRequestBodySize",
              "Static Route Caching",
              "Vite + Bun Runtime",
              "Penghapusan Boilerplate"
            ],
            "a": 1,
            "explain": "Static Route Caching digunakan untuk menyajikan aset hasil build langsung dari memori untuk waktu respons mikrodetik."
          },
          {
            "type": "mc",
            "q": "Pada Bun (HTML Imports & Fullstack Dev Server), perintah atau konsep yang berfungsi untuk menggabungkan endpoint API dan halaman antarmuka dalam satu konfigurasi Bun.serve() adalah",
            "options": [
              "Migrasi Jest ke bun:test",
              "Zig",
              "API + Frontend Satu Server",
              "bunx"
            ],
            "a": 2,
            "explain": "API + Frontend Satu Server digunakan untuk menggabungkan endpoint API dan halaman antarmuka dalam satu konfigurasi Bun.serve()."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Import HTML di Bun.serve()` pada topik HTML Imports & Fullstack Dev Server di Bun?",
            "options": [
              "modul bawaan kompatibel Jest yang menyediakan test, expect, describe, dan mock",
              "membuat basis data SQLite sementara di RAM yang ideal untuk pengujian unit cepat",
              "melayani berkas HTML beserta bundle React/TS/CSS otomatis tanpa konfigurasi Vite terpisah",
              "menghitung digest SHA-256 atau HMAC secara incremental dan cepat"
            ],
            "a": 2,
            "explain": "Import HTML di Bun.serve() berperan untuk melayani berkas HTML beserta bundle React/TS/CSS otomatis tanpa konfigurasi Vite terpisah."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `development: { hmr: true }` pada topik HTML Imports & Fullstack Dev Server di Bun?",
            "options": [
              "menghasilkan hash non-kriptografis super cepat (Wyhash/xxHash) untuk checksum atau kunci cache",
              "menjalankan sebagian besar kode dan paket npm Node.js secara native tanpa modifikasi",
              "menyesuaikan format keluaran bundler dengan lingkungan eksekusi tujuan",
              "mengaktifkan Hot Module Replacement dan pesan galat browser interaktif saat pengembangan"
            ],
            "a": 3,
            "explain": "development: { hmr: true } berperan untuk mengaktifkan Hot Module Replacement dan pesan galat browser interaktif saat pengembangan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `CSS Bundling Native` pada topik HTML Imports & Fullstack Dev Server di Bun?",
            "options": [
              "menggabungkan, memproses nesting, dan meminifikasi CSS secara native di dalam Bun",
              "menghapus spasi, komentar, dan mempersingkat pengenal agar ukuran bundle produksi minimal",
              "menyematkan berkas statis atau template langsung ke dalam biner tunggal saat kompilasi",
              "mencocokkan dan memindai berkas direktori berdasarkan pola wildcard super cepat"
            ],
            "a": 0,
            "explain": "CSS Bundling Native berperan untuk menggabungkan, memproses nesting, dan meminifikasi CSS secara native di dalam Bun."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Static Route Caching` pada topik HTML Imports & Fullstack Dev Server di Bun?",
            "options": [
              "mengaktifkan kompresi otomatis frame WebSocket untuk menghemat bandwidth",
              "menyajikan aset hasil build langsung dari memori untuk waktu respons mikrodetik",
              "menautkan paket internal monorepo secara otomatis tanpa menerbitkannya ke npm",
              "menyuntikkan modul persiapan dari CLI sebelum mengeksekusi berkas utama"
            ],
            "a": 1,
            "explain": "Static Route Caching berperan untuk menyajikan aset hasil build langsung dari memori untuk waktu respons mikrodetik."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `API + Frontend Satu Server` pada topik HTML Imports & Fullstack Dev Server di Bun?",
            "options": [
              "menyimpan versi paket eksak tanpa tanda ^ setiap kali menjalankan bun add",
              "mengembalikan objek JavaScript hasil parsing langsung dari hook onLoad tanpa serialisasi ulang",
              "menggabungkan endpoint API dan halaman antarmuka dalam satu konfigurasi Bun.serve()",
              "mengaktifkan Hot Module Replacement dan pesan galat browser interaktif saat pengembangan"
            ],
            "a": 2,
            "explain": "API + Frontend Satu Server berperan untuk menggabungkan endpoint API dan halaman antarmuka dalam satu konfigurasi Bun.serve()."
          }
        ]
      },
      {
        "id": "bun-20",
        "level": "Menengah",
        "title": "Klien SQL, Redis & S3 Native di Bun",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Bun (Klien SQL, Redis & S3 Native di Bun), perintah atau konsep yang berfungsi untuk klien SQL tagged-template bawaan yang otomatis memparameterisasi query anti SQL Injection adalah",
            "options": [
              "bun install --frozen-lockfile --production",
              "Bun.sql (PostgreSQL)",
              "Startup Cold-Start",
              "ElysiaJS + Bun"
            ],
            "a": 1,
            "explain": "Bun.sql (PostgreSQL) digunakan untuk klien SQL tagged-template bawaan yang otomatis memparameterisasi query anti SQL Injection."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Klien SQL, Redis & S3 Native di Bun), perintah atau konsep yang berfungsi untuk klien penyimpanan objek kompatibel S3/R2 bawaan untuk unggah dan unduh streaming cepat adalah",
            "options": [
              "Hono di Bun",
              "Cek Native Addons",
              "Bun.s3",
              "JavaScriptCore (JSC)"
            ],
            "a": 2,
            "explain": "Bun.s3 digunakan untuk klien penyimpanan objek kompatibel S3/R2 bawaan untuk unggah dan unduh streaming cepat."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Klien SQL, Redis & S3 Native di Bun), perintah atau konsep yang berfungsi untuk klien Redis native berlatensi rendah untuk caching dan pub/sub tanpa paket tambahan adalah",
            "options": [
              "bun test + bun.lock",
              "bun add",
              "Auto .env Loading",
              "Bun.redis"
            ],
            "a": 3,
            "explain": "Bun.redis digunakan untuk klien Redis native berlatensi rendah untuk caching dan pub/sub tanpa paket tambahan."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Klien SQL, Redis & S3 Native di Bun), perintah atau konsep yang berfungsi untuk kompresi dan dekompresi data biner berkecepatan native langsung di runtime adalah",
            "options": [
              "Bun.gzipSync() / zstd",
              "bun.env",
              "server.reload()",
              "expect(x).toBe(y)"
            ],
            "a": 0,
            "explain": "Bun.gzipSync() / zstd digunakan untuk kompresi dan dekompresi data biner berkecepatan native langsung di runtime."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Klien SQL, Redis & S3 Native di Bun), perintah atau konsep yang berfungsi untuk membandingkan dan memvalidasi rentang versi semantik (SemVer) secara native adalah",
            "options": [
              "bun:test",
              "Bun.semver",
              "new Database(\":memory:\")",
              "Bun.CryptoHasher"
            ],
            "a": 1,
            "explain": "Bun.semver digunakan untuk membandingkan dan memvalidasi rentang versi semantik (SemVer) secara native."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Bun.sql (PostgreSQL)` pada topik Klien SQL, Redis & S3 Native di Bun di Bun?",
            "options": [
              "melakukan cross-compile berkas biner mandiri untuk OS dan arsitektur server target",
              "klien SQL tagged-template bawaan yang otomatis memparameterisasi query anti SQL Injection",
              "menyimpan metadata terketik (seperti userId) yang terikat langsung pada tiap koneksi WebSocket",
              "mengelola banyak paket lokal dalam satu repositori dengan resolusi dependensi bersama"
            ],
            "a": 1,
            "explain": "Bun.sql (PostgreSQL) berperan untuk klien SQL tagged-template bawaan yang otomatis memparameterisasi query anti SQL Injection."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Bun.s3` pada topik Klien SQL, Redis & S3 Native di Bun di Bun?",
            "options": [
              "mengumpulkan potongan biner secara dinamis dengan alokasi memori minimal",
              "mengaktifkan pelaporan cakupan pengujian secara otomatis lewat bunfig.toml",
              "klien penyimpanan objek kompatibel S3/R2 bawaan untuk unggah dan unduh streaming cepat",
              "memungkinkan sebagian besar plugin esbuild dipakai ulang langsung pada Bun.build()"
            ],
            "a": 2,
            "explain": "Bun.s3 berperan untuk klien penyimpanan objek kompatibel S3/R2 bawaan untuk unggah dan unduh streaming cepat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Bun.redis` pada topik Klien SQL, Redis & S3 Native di Bun di Bun?",
            "options": [
              "mengarahkan ulang jalur impor modul ke lokasi atau namespace virtual tertentu",
              "bertukar pesan terstruktur secara cepat antara proses induk dan proses anak Bun",
              "klien penyimpanan objek kompatibel S3/R2 bawaan untuk unggah dan unduh streaming cepat",
              "klien Redis native berlatensi rendah untuk caching dan pub/sub tanpa paket tambahan"
            ],
            "a": 3,
            "explain": "Bun.redis berperan untuk klien Redis native berlatensi rendah untuk caching dan pub/sub tanpa paket tambahan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Bun.gzipSync() / zstd` pada topik Klien SQL, Redis & S3 Native di Bun di Bun?",
            "options": [
              "kompresi dan dekompresi data biner berkecepatan native langsung di runtime",
              "klien SQL tagged-template bawaan yang otomatis memparameterisasi query anti SQL Injection",
              "menyisipkan tanggal build, hash commit, atau konfigurasi statis tanpa membaca disk di produksi",
              "mengurangi biaya jembatan JS-ke-native dibanding addon N-API konvensional"
            ],
            "a": 0,
            "explain": "Bun.gzipSync() / zstd berperan untuk kompresi dan dekompresi data biner berkecepatan native langsung di runtime."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Bun.semver` pada topik Klien SQL, Redis & S3 Native di Bun di Bun?",
            "options": [
              "mendapatkan alamat pointer memori dari TypedArray agar bisa diproses langsung oleh kode C/Rust",
              "membandingkan dan memvalidasi rentang versi semantik (SemVer) secara native",
              "syscall OS yang dimanfaatkan Bun agar transfer berkas melewati ruang memori JavaScript",
              "membekukan waktu jam sistem pada bun:test agar pengujian berbasis tanggal deterministik"
            ],
            "a": 1,
            "explain": "Bun.semver berperan untuk membandingkan dan memvalidasi rentang versi semantik (SemVer) secara native."
          }
        ]
      },
      {
        "id": "bun-21",
        "level": "Advance",
        "title": "Macros: Eksekusi Saat Bundle",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Bun (Macros: Eksekusi Saat Bundle), perintah atau konsep yang berfungsi untuk menjalankan fungsi pada saat bundle-time lalu menanamkan hasilnya langsung sebagai nilai statis adalah",
            "options": [
              "with { type: \"macro\" }",
              "bun --hot",
              "bun init",
              "error(err) handler"
            ],
            "a": 0,
            "explain": "with { type: \"macro\" } digunakan untuk menjalankan fungsi pada saat bundle-time lalu menanamkan hasilnya langsung sebagai nilai statis."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Macros: Eksekusi Saat Bundle), perintah atau konsep yang berfungsi untuk menghilangkan beban kalkulasi saat runtime karena hasil macro sudah menjadi konstanta di bundle adalah",
            "options": [
              "routes: { ... }",
              "Zero Runtime Cost",
              "new Response(Bun.file(...))",
              "db.query().all()"
            ],
            "a": 1,
            "explain": "Zero Runtime Cost digunakan untuk menghilangkan beban kalkulasi saat runtime karena hasil macro sudah menjadi konstanta di bundle."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Macros: Eksekusi Saat Bundle), perintah atau konsep yang berfungsi untuk menyisipkan tanggal build, hash commit, atau konfigurasi statis tanpa membaca disk di produksi adalah",
            "options": [
              "bun:sqlite",
              "Argon2id",
              "Build-Time Metadata",
              ".nothrow()"
            ],
            "a": 2,
            "explain": "Build-Time Metadata digunakan untuk menyisipkan tanggal build, hash commit, atau konfigurasi statis tanpa membaca disk di produksi."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Macros: Eksekusi Saat Bundle), perintah atau konsep yang berfungsi untuk menghapus fungsi macro dan dependensinya dari berkas bundle akhir secara otomatis adalah",
            "options": [
              ".quiet()",
              "bun build",
              "Zero Runtime Dependency",
              "Dead Code Elimination"
            ],
            "a": 3,
            "explain": "Dead Code Elimination digunakan untuk menghapus fungsi macro dan dependensinya dari berkas bundle akhir secara otomatis."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Macros: Eksekusi Saat Bundle), perintah atau konsep yang berfungsi untuk syarat nilai kembalian macro (JSON, string, angka, atau Response) agar dapat disematkan ke AST adalah",
            "options": [
              "Serializable Return",
              "--target=bun-linux-x64",
              "ws.data",
              "\"workspaces\": [\"packages/*\"]"
            ],
            "a": 0,
            "explain": "Serializable Return digunakan untuk syarat nilai kembalian macro (JSON, string, angka, atau Response) agar dapat disematkan ke AST."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Bun berikut agar dapat menjalankan fungsi pada saat bundle-time lalu menanamkan hasilnya langsung sebagai nilai statis:",
            "code": "import { getGitHash } from \"./meta.ts\" with { type: \"___\" };",
            "accept": [
              "macro"
            ],
            "explain": "Gunakan macro untuk menjalankan fungsi pada saat bundle-time lalu menanamkan hasilnya langsung sebagai nilai statis."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Zero Runtime Cost` pada topik Macros: Eksekusi Saat Bundle di Bun?",
            "options": [
              "menjalankan fungsi pada saat bundle-time lalu menanamkan hasilnya langsung sebagai nilai statis",
              "menghilangkan beban kalkulasi saat runtime karena hasil macro sudah menjadi konstanta di bundle",
              "enum pemetaan tipe data tingkat rendah seperti i32, f64, ptr, dan cstring",
              "memindahkan kepemilikan buffer besar antar thread dalam waktu O(1) tanpa menyalin byte"
            ],
            "a": 1,
            "explain": "Zero Runtime Cost berperan untuk menghilangkan beban kalkulasi saat runtime karena hasil macro sudah menjadi konstanta di bundle."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Build-Time Metadata` pada topik Macros: Eksekusi Saat Bundle di Bun?",
            "options": [
              "mengizinkan proses utama selesai tanpa menunggu worker latar belakang yang sudah idle",
              "menyimpan dan membandingkan struktur keluaran besar secara otomatis antar perubahan kode",
              "menyisipkan tanggal build, hash commit, atau konfigurasi statis tanpa membaca disk di produksi",
              "hanya memasang dependensi produksi secara deterministik di dalam Dockerfile"
            ],
            "a": 2,
            "explain": "Build-Time Metadata berperan untuk menyisipkan tanggal build, hash commit, atau konfigurasi statis tanpa membaca disk di produksi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Dead Code Elimination` pada topik Macros: Eksekusi Saat Bundle di Bun?",
            "options": [
              "image produksi ultra-minimal untuk menjalankan biner hasil bun build --compile",
              "menjalankan Bun dalam mode hemat RAM dengan GC lebih agresif untuk container bermemori kecil",
              "framework web ultra-ringan berbasis Web Standard Request/Response yang berjalan mulus di Bun",
              "menghapus fungsi macro dan dependensinya dari berkas bundle akhir secara otomatis"
            ],
            "a": 3,
            "explain": "Dead Code Elimination berperan untuk menghapus fungsi macro dan dependensinya dari berkas bundle akhir secara otomatis."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Serializable Return` pada topik Macros: Eksekusi Saat Bundle di Bun?",
            "options": [
              "syarat nilai kembalian macro (JSON, string, angka, atau Response) agar dapat disematkan ke AST",
              "mengizinkan skrip lifecycle hanya untuk paket tertentu yang sudah diverifikasi pengembang",
              "memaksa skrip CLI yang punya shebang #!/usr/bin/env node agar tetap dijalankan dengan runtime Bun",
              "menulis skrip otomasi lintas OS yang aman dari celah shell injection"
            ],
            "a": 0,
            "explain": "Serializable Return berperan untuk syarat nilai kembalian macro (JSON, string, angka, atau Response) agar dapat disematkan ke AST."
          }
        ]
      },
      {
        "id": "bun-22",
        "level": "Advance",
        "title": "FFI: Memanggil Pustaka C/Rust (bun:ffi)",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Bun (FFI: Memanggil Pustaka C/Rust (bun:ffi)), perintah atau konsep yang berfungsi untuk memanggil fungsi pustaka native (.so/.dylib/.dll) C, C++, atau Rust langsung dari JS/TS adalah",
            "options": [
              "Bun.password.hash()",
              ".text() / .json()",
              "bunfig.toml",
              "bun:ffi"
            ],
            "a": 3,
            "explain": "bun:ffi digunakan untuk memanggil fungsi pustaka native (.so/.dylib/.dll) C, C++, atau Rust langsung dari JS/TS."
          },
          {
            "type": "mc",
            "q": "Pada Bun (FFI: Memanggil Pustaka C/Rust (bun:ffi)), perintah atau konsep yang berfungsi untuk membuka shared library native dan memetakan simbol fungsi beserta tipe parameternya adalah",
            "options": [
              "dlopen()",
              "Bun.which()",
              "bun build --compile",
              "ws.subscribe(topic)"
            ],
            "a": 0,
            "explain": "dlopen() digunakan untuk membuka shared library native dan memetakan simbol fungsi beserta tipe parameternya."
          },
          {
            "type": "mc",
            "q": "Pada Bun (FFI: Memanggil Pustaka C/Rust (bun:ffi)), perintah atau konsep yang berfungsi untuk enum pemetaan tipe data tingkat rendah seperti i32, f64, ptr, dan cstring adalah",
            "options": [
              "websocket.publish()",
              "FFIType",
              "Bun.file().stream()",
              "preload = [\"./setup.ts\"]"
            ],
            "a": 1,
            "explain": "FFIType digunakan untuk enum pemetaan tipe data tingkat rendah seperti i32, f64, ptr, dan cstring."
          },
          {
            "type": "mc",
            "q": "Pada Bun (FFI: Memanggil Pustaka C/Rust (bun:ffi)), perintah atau konsep yang berfungsi untuk mendapatkan alamat pointer memori dari TypedArray agar bisa diproses langsung oleh kode C/Rust adalah",
            "options": [
              "bun pm ls",
              "build.onLoad()",
              "ptr(typedArray)",
              "new Response(proc.stdout).text()"
            ],
            "a": 2,
            "explain": "ptr(typedArray) digunakan untuk mendapatkan alamat pointer memori dari TypedArray agar bisa diproses langsung oleh kode C/Rust."
          },
          {
            "type": "mc",
            "q": "Pada Bun (FFI: Memanggil Pustaka C/Rust (bun:ffi)), perintah atau konsep yang berfungsi untuk mengurangi biaya jembatan JS-ke-native dibanding addon N-API konvensional adalah",
            "options": [
              "Bun.spawnSync()",
              "API + Frontend Satu Server",
              "Zero Runtime Cost",
              "Low-Overhead Binding"
            ],
            "a": 3,
            "explain": "Low-Overhead Binding digunakan untuk mengurangi biaya jembatan JS-ke-native dibanding addon N-API konvensional."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Bun berikut agar dapat memanggil fungsi pustaka native (.so/.dylib/.dll) C, C++, atau Rust langsung dari JS/TS:",
            "code": "import { dlopen, FFIType } from \"___:ffi\";",
            "accept": [
              "bun"
            ],
            "explain": "Gunakan bun untuk memanggil fungsi pustaka native (.so/.dylib/.dll) C, C++, atau Rust langsung dari JS/TS."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `dlopen()` pada topik FFI: Memanggil Pustaka C/Rust (bun:ffi) di Bun?",
            "options": [
              "membuka shared library native dan memetakan simbol fungsi beserta tipe parameternya",
              "memeriksa statistik jumlah objek dan penggunaan heap JavaScriptCore",
              "kebijakan keamanan Bun yang memblokir skrip postinstall otomatis paket tak tepercaya",
              "mengganti npm/yarn dengan bun install sambil tetap mempertahankan package.json yang ada"
            ],
            "a": 0,
            "explain": "dlopen() berperan untuk membuka shared library native dan memetakan simbol fungsi beserta tipe parameternya."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `FFIType` pada topik FFI: Memanggil Pustaka C/Rust (bun:ffi) di Bun?",
            "options": [
              "menghasilkan dokumentasi Swagger/Scalar otomatis dari skema validasi tipe runtime",
              "enum pemetaan tipe data tingkat rendah seperti i32, f64, ptr, dan cstring",
              "menyimpan data lokal cepat dan mengamankan kata sandi Argon2id tanpa paket luar",
              "mengeksekusi berkas TypeScript atau JSX secara langsung tanpa langkah kompilasi terpisah"
            ],
            "a": 1,
            "explain": "FFIType berperan untuk enum pemetaan tipe data tingkat rendah seperti i32, f64, ptr, dan cstring."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `ptr(typedArray)` pada topik FFI: Memanggil Pustaka C/Rust (bun:ffi) di Bun?",
            "options": [
              "menggabungkan runtime, package manager, bundler, dan test runner dalam satu biner",
              "memastikan instalasi di CI gagal bila package.json tidak cocok dengan lockfile",
              "mendapatkan alamat pointer memori dari TypedArray agar bisa diproses langsung oleh kode C/Rust",
              "mengembalikan respons JSON lengkap dengan header Content-Type otomatis"
            ],
            "a": 2,
            "explain": "ptr(typedArray) berperan untuk mendapatkan alamat pointer memori dari TypedArray agar bisa diproses langsung oleh kode C/Rust."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Low-Overhead Binding` pada topik FFI: Memanggil Pustaka C/Rust (bun:ffi) di Bun?",
            "options": [
              "membuat server HTTP berkinerja sangat tinggi berbasis Web Request dan Response",
              "menulis string, Buffer, Response, atau file lain dengan syscall OS tercepat",
              "membuat fungsi tiruan dan memantau panggilan metode langsung dari bun:test",
              "mengurangi biaya jembatan JS-ke-native dibanding addon N-API konvensional"
            ],
            "a": 3,
            "explain": "Low-Overhead Binding berperan untuk mengurangi biaya jembatan JS-ke-native dibanding addon N-API konvensional."
          }
        ]
      },
      {
        "id": "bun-23",
        "level": "Advance",
        "title": "Worker Threads di Bun",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Bun (Worker Threads di Bun), perintah atau konsep yang berfungsi untuk menjalankan kode TypeScript di thread terpisah memakai Web Worker API standar adalah",
            "options": [
              "glob.scan()",
              "Hoisting Dependensi",
              "new Worker(\"./worker.ts\")",
              "Bun.plugin()"
            ],
            "a": 2,
            "explain": "new Worker(\"./worker.ts\") digunakan untuk menjalankan kode TypeScript di thread terpisah memakai Web Worker API standar."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Worker Threads di Bun), perintah atau konsep yang berfungsi untuk opsi Worker Bun untuk memprioritaskan penggunaan memori lebih hemat dibanding kecepatan puncak adalah",
            "options": [
              "Private Registry Token",
              "await proc.exited",
              "Static Route Caching",
              "smol: true"
            ],
            "a": 3,
            "explain": "smol: true digunakan untuk opsi Worker Bun untuk memprioritaskan penggunaan memori lebih hemat dibanding kecepatan puncak."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Worker Threads di Bun), perintah atau konsep yang berfungsi untuk mengoptimalkan pengiriman string dan objek datar antar thread dengan overhead minimal adalah",
            "options": [
              "postMessage() Fast Path",
              "CSS Bundling Native",
              "Bun.semver",
              "dlopen()"
            ],
            "a": 0,
            "explain": "postMessage() Fast Path digunakan untuk mengoptimalkan pengiriman string dan objek datar antar thread dengan overhead minimal."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Worker Threads di Bun), perintah atau konsep yang berfungsi untuk mengizinkan proses utama selesai tanpa menunggu worker latar belakang yang sudah idle adalah",
            "options": [
              "bun:ffi",
              "worker.unref()",
              "postMessage() Fast Path",
              "Bun.file().slice()"
            ],
            "a": 1,
            "explain": "worker.unref() digunakan untuk mengizinkan proses utama selesai tanpa menunggu worker latar belakang yang sudah idle."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Worker Threads di Bun), perintah atau konsep yang berfungsi untuk memindahkan kepemilikan buffer besar antar thread dalam waktu O(1) tanpa menyalin byte adalah",
            "options": [
              "Async Generator Response",
              "oven/bun:1-alpine",
              "Transferable ArrayBuffer",
              "Bun.gc(true)"
            ],
            "a": 2,
            "explain": "Transferable ArrayBuffer digunakan untuk memindahkan kepemilikan buffer besar antar thread dalam waktu O(1) tanpa menyalin byte."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Bun berikut agar dapat menjalankan kode TypeScript di thread terpisah memakai Web Worker API standar:",
            "code": "const w = new ___(\"./job.ts\");",
            "accept": [
              "Worker"
            ],
            "explain": "Gunakan Worker untuk menjalankan kode TypeScript di thread terpisah memakai Web Worker API standar."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `smol: true` pada topik Worker Threads di Bun di Bun?",
            "options": [
              "berkas lockfile teks JSONC bawaan Bun yang mudah ditinjau pada pull request Git",
              "mendukung pemetaan path seperti @/* dari tsconfig.json langsung saat runtime",
              "mengurai isi berkas JSON secara langsung dari objek BunFile",
              "opsi Worker Bun untuk memprioritaskan penggunaan memori lebih hemat dibanding kecepatan puncak"
            ],
            "a": 3,
            "explain": "smol: true berperan untuk opsi Worker Bun untuk memprioritaskan penggunaan memori lebih hemat dibanding kecepatan puncak."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `postMessage() Fast Path` pada topik Worker Threads di Bun di Bun?",
            "options": [
              "mengoptimalkan pengiriman string dan objek datar antar thread dengan overhead minimal",
              "membuat referensi lazy BunFile yang efisien untuk membaca berkas lokal",
              "menjalankan ulang pengujian terkait secara otomatis setiap kali berkas disimpan",
              "mengaktifkan Write-Ahead Logging agar pembacaan dan penulisan SQLite paralel lebih lancar"
            ],
            "a": 0,
            "explain": "postMessage() Fast Path berperan untuk mengoptimalkan pengiriman string dan objek datar antar thread dengan overhead minimal."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `worker.unref()` pada topik Worker Threads di Bun di Bun?",
            "options": [
              "membungkus banyak operasi INSERT/UPDATE dalam satu transaksi atomik berkecepatan tinggi",
              "mengizinkan proses utama selesai tanpa menunggu worker latar belakang yang sudah idle",
              "menjalankan perintah shell lintas Windows, macOS, dan Linux langsung lewat tagged template",
              "menjeda eksekusi fungsi async selama sekian milidetik tanpa boilerplate setTimeout"
            ],
            "a": 1,
            "explain": "worker.unref() berperan untuk mengizinkan proses utama selesai tanpa menunggu worker latar belakang yang sudah idle."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Transferable ArrayBuffer` pada topik Worker Threads di Bun di Bun?",
            "options": [
              "mengutamakan fetch, Request, Response, WebSocket, dan ReadableStream standar browser",
              "memecah kode bersama ke chunk terpisah untuk impor dinamis agar muat halaman lebih cepat",
              "memindahkan kepemilikan buffer besar antar thread dalam waktu O(1) tanpa menyalin byte",
              "meningkatkan permintaan HTTP masuk menjadi koneksi WebSocket native berkecepatan C++"
            ],
            "a": 2,
            "explain": "Transferable ArrayBuffer berperan untuk memindahkan kepemilikan buffer besar antar thread dalam waktu O(1) tanpa menyalin byte."
          }
        ]
      },
      {
        "id": "bun-24",
        "level": "Advance",
        "title": "Streaming & Zero-Copy I/O",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Bun (Streaming & Zero-Copy I/O), perintah atau konsep yang berfungsi untuk syscall OS yang dimanfaatkan Bun agar transfer berkas melewati ruang memori JavaScript adalah",
            "options": [
              "Bun.redis",
              "sendfile / copy_file_range",
              "Serializable Return",
              "smol: true"
            ],
            "a": 1,
            "explain": "sendfile / copy_file_range digunakan untuk syscall OS yang dimanfaatkan Bun agar transfer berkas melewati ruang memori JavaScript."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Streaming & Zero-Copy I/O), perintah atau konsep yang berfungsi untuk helper cepat mengonversi Web ReadableStream langsung menjadi objek JSON adalah",
            "options": [
              "new Worker(\"./worker.ts\")",
              "Direct ReadableStream",
              "Bun.readableStreamToJSON()",
              "--bail"
            ],
            "a": 2,
            "explain": "Bun.readableStreamToJSON() digunakan untuk helper cepat mengonversi Web ReadableStream langsung menjadi objek JSON."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Streaming & Zero-Copy I/O), perintah atau konsep yang berfungsi untuk mode stream berkinerja tinggi di Bun yang menulis chunk langsung ke buffer konsumen adalah",
            "options": [
              "test.each()",
              "Bun.nanoseconds()",
              "TLS di Bun.serve()",
              "Direct ReadableStream"
            ],
            "a": 3,
            "explain": "Direct ReadableStream digunakan untuk mode stream berkinerja tinggi di Bun yang menulis chunk langsung ke buffer konsumen."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Streaming & Zero-Copy I/O), perintah atau konsep yang berfungsi untuk mengalirkan potongan data HTTP (seperti SSE atau AI token stream) memakai async function* adalah",
            "options": [
              "Async Generator Response",
              "idleTimeout",
              "Drizzle ORM + bun:sqlite",
              "Bun.serve() + WebSocket"
            ],
            "a": 0,
            "explain": "Async Generator Response digunakan untuk mengalirkan potongan data HTTP (seperti SSE atau AI token stream) memakai async function*."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Streaming & Zero-Copy I/O), perintah atau konsep yang berfungsi untuk membaca sebagian rentang byte berkas untuk mendukung HTTP Range Requests (streaming video) adalah",
            "options": [
              "Penghapusan Boilerplate",
              "Bun.file().slice()",
              "All-in-One Toolkit",
              "bun install --frozen-lockfile"
            ],
            "a": 1,
            "explain": "Bun.file().slice() digunakan untuk membaca sebagian rentang byte berkas untuk mendukung HTTP Range Requests (streaming video)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `sendfile / copy_file_range` pada topik Streaming & Zero-Copy I/O di Bun?",
            "options": [
              "modul bawaan kompatibel Jest yang menyediakan test, expect, describe, dan mock",
              "syscall OS yang dimanfaatkan Bun agar transfer berkas melewati ruang memori JavaScript",
              "membuat basis data SQLite sementara di RAM yang ideal untuk pengujian unit cepat",
              "menghitung digest SHA-256 atau HMAC secara incremental dan cepat"
            ],
            "a": 1,
            "explain": "sendfile / copy_file_range berperan untuk syscall OS yang dimanfaatkan Bun agar transfer berkas melewati ruang memori JavaScript."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Bun.readableStreamToJSON()` pada topik Streaming & Zero-Copy I/O di Bun?",
            "options": [
              "menghasilkan hash non-kriptografis super cepat (Wyhash/xxHash) untuk checksum atau kunci cache",
              "menjalankan sebagian besar kode dan paket npm Node.js secara native tanpa modifikasi",
              "helper cepat mengonversi Web ReadableStream langsung menjadi objek JSON",
              "menyesuaikan format keluaran bundler dengan lingkungan eksekusi tujuan"
            ],
            "a": 2,
            "explain": "Bun.readableStreamToJSON() berperan untuk helper cepat mengonversi Web ReadableStream langsung menjadi objek JSON."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Direct ReadableStream` pada topik Streaming & Zero-Copy I/O di Bun?",
            "options": [
              "menghapus spasi, komentar, dan mempersingkat pengenal agar ukuran bundle produksi minimal",
              "menyematkan berkas statis atau template langsung ke dalam biner tunggal saat kompilasi",
              "mencocokkan dan memindai berkas direktori berdasarkan pola wildcard super cepat",
              "mode stream berkinerja tinggi di Bun yang menulis chunk langsung ke buffer konsumen"
            ],
            "a": 3,
            "explain": "Direct ReadableStream berperan untuk mode stream berkinerja tinggi di Bun yang menulis chunk langsung ke buffer konsumen."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Async Generator Response` pada topik Streaming & Zero-Copy I/O di Bun?",
            "options": [
              "mengalirkan potongan data HTTP (seperti SSE atau AI token stream) memakai async function*",
              "mengaktifkan kompresi otomatis frame WebSocket untuk menghemat bandwidth",
              "menautkan paket internal monorepo secara otomatis tanpa menerbitkannya ke npm",
              "menyuntikkan modul persiapan dari CLI sebelum mengeksekusi berkas utama"
            ],
            "a": 0,
            "explain": "Async Generator Response berperan untuk mengalirkan potongan data HTTP (seperti SSE atau AI token stream) memakai async function*."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Bun.file().slice()` pada topik Streaming & Zero-Copy I/O di Bun?",
            "options": [
              "menyimpan versi paket eksak tanpa tanda ^ setiap kali menjalankan bun add",
              "membaca sebagian rentang byte berkas untuk mendukung HTTP Range Requests (streaming video)",
              "mengembalikan objek JavaScript hasil parsing langsung dari hook onLoad tanpa serialisasi ulang",
              "mengaktifkan Hot Module Replacement dan pesan galat browser interaktif saat pengembangan"
            ],
            "a": 1,
            "explain": "Bun.file().slice() berperan untuk membaca sebagian rentang byte berkas untuk mendukung HTTP Range Requests (streaming video)."
          }
        ]
      },
      {
        "id": "bun-25",
        "level": "Advance",
        "title": "Testing Lanjut: Mock, Snapshot & Lifecycle",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Bun (Testing Lanjut: Mock, Snapshot & Lifecycle), perintah atau konsep yang berfungsi untuk menyimpan dan membandingkan struktur keluaran besar secara otomatis antar perubahan kode adalah",
            "options": [
              "toMatchSnapshot()",
              "USER bun",
              "maxRequestBodySize",
              "Vite + Bun Runtime"
            ],
            "a": 0,
            "explain": "toMatchSnapshot() digunakan untuk menyimpan dan membandingkan struktur keluaran besar secara otomatis antar perubahan kode."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Testing Lanjut: Mock, Snapshot & Lifecycle), perintah atau konsep yang berfungsi untuk mengganti modul impor selama pengujian agar tes terisolasi dari layanan eksternal adalah",
            "options": [
              "ElysiaJS + Bun",
              "mock.module()",
              "Migrasi Jest ke bun:test",
              "Zig"
            ],
            "a": 1,
            "explain": "mock.module() digunakan untuk mengganti modul impor selama pengujian agar tes terisolasi dari layanan eksternal."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Testing Lanjut: Mock, Snapshot & Lifecycle), perintah atau konsep yang berfungsi untuk membekukan waktu jam sistem pada bun:test agar pengujian berbasis tanggal deterministik adalah",
            "options": [
              "JavaScriptCore (JSC)",
              "bun.lock",
              "setSystemTime()",
              "Path Aliases tsconfig"
            ],
            "a": 2,
            "explain": "setSystemTime() digunakan untuk membekukan waktu jam sistem pada bun:test agar pengujian berbasis tanggal deterministik."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Testing Lanjut: Mock, Snapshot & Lifecycle), perintah atau konsep yang berfungsi untuk menjalankan satu fungsi uji untuk banyak kombinasi input dan ekspektasi secara ringkas adalah",
            "options": [
              "Auto .env Loading",
              "Bun.file()",
              "bun test --watch",
              "test.each()"
            ],
            "a": 3,
            "explain": "test.each() digunakan untuk menjalankan satu fungsi uji untuk banyak kombinasi input dan ekspektasi secara ringkas."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Testing Lanjut: Mock, Snapshot & Lifecycle), perintah atau konsep yang berfungsi untuk menghentikan eksekusi bun test segera setelah menemukan kegagalan pertama di pipeline CI adalah",
            "options": [
              "--bail",
              "expect(x).toBe(y)",
              "db.transaction()",
              "import { $ } from \"bun\""
            ],
            "a": 0,
            "explain": "--bail digunakan untuk menghentikan eksekusi bun test segera setelah menemukan kegagalan pertama di pipeline CI."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `toMatchSnapshot()` pada topik Testing Lanjut: Mock, Snapshot & Lifecycle di Bun?",
            "options": [
              "menyimpan dan membandingkan struktur keluaran besar secara otomatis antar perubahan kode",
              "melakukan cross-compile berkas biner mandiri untuk OS dan arsitektur server target",
              "menyimpan metadata terketik (seperti userId) yang terikat langsung pada tiap koneksi WebSocket",
              "mengelola banyak paket lokal dalam satu repositori dengan resolusi dependensi bersama"
            ],
            "a": 0,
            "explain": "toMatchSnapshot() berperan untuk menyimpan dan membandingkan struktur keluaran besar secara otomatis antar perubahan kode."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `mock.module()` pada topik Testing Lanjut: Mock, Snapshot & Lifecycle di Bun?",
            "options": [
              "mengumpulkan potongan biner secara dinamis dengan alokasi memori minimal",
              "mengganti modul impor selama pengujian agar tes terisolasi dari layanan eksternal",
              "mengaktifkan pelaporan cakupan pengujian secara otomatis lewat bunfig.toml",
              "memungkinkan sebagian besar plugin esbuild dipakai ulang langsung pada Bun.build()"
            ],
            "a": 1,
            "explain": "mock.module() berperan untuk mengganti modul impor selama pengujian agar tes terisolasi dari layanan eksternal."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `setSystemTime()` pada topik Testing Lanjut: Mock, Snapshot & Lifecycle di Bun?",
            "options": [
              "mengarahkan ulang jalur impor modul ke lokasi atau namespace virtual tertentu",
              "bertukar pesan terstruktur secara cepat antara proses induk dan proses anak Bun",
              "membekukan waktu jam sistem pada bun:test agar pengujian berbasis tanggal deterministik",
              "klien penyimpanan objek kompatibel S3/R2 bawaan untuk unggah dan unduh streaming cepat"
            ],
            "a": 2,
            "explain": "setSystemTime() berperan untuk membekukan waktu jam sistem pada bun:test agar pengujian berbasis tanggal deterministik."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `test.each()` pada topik Testing Lanjut: Mock, Snapshot & Lifecycle di Bun?",
            "options": [
              "klien SQL tagged-template bawaan yang otomatis memparameterisasi query anti SQL Injection",
              "menyisipkan tanggal build, hash commit, atau konfigurasi statis tanpa membaca disk di produksi",
              "mengurangi biaya jembatan JS-ke-native dibanding addon N-API konvensional",
              "menjalankan satu fungsi uji untuk banyak kombinasi input dan ekspektasi secara ringkas"
            ],
            "a": 3,
            "explain": "test.each() berperan untuk menjalankan satu fungsi uji untuk banyak kombinasi input dan ekspektasi secara ringkas."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `--bail` pada topik Testing Lanjut: Mock, Snapshot & Lifecycle di Bun?",
            "options": [
              "menghentikan eksekusi bun test segera setelah menemukan kegagalan pertama di pipeline CI",
              "mendapatkan alamat pointer memori dari TypedArray agar bisa diproses langsung oleh kode C/Rust",
              "syscall OS yang dimanfaatkan Bun agar transfer berkas melewati ruang memori JavaScript",
              "membekukan waktu jam sistem pada bun:test agar pengujian berbasis tanggal deterministik"
            ],
            "a": 0,
            "explain": "--bail berperan untuk menghentikan eksekusi bun test segera setelah menemukan kegagalan pertama di pipeline CI."
          }
        ]
      },
      {
        "id": "bun-26",
        "level": "Advance",
        "title": "Dockerizing Aplikasi Bun",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Bun (Dockerizing Aplikasi Bun), perintah atau konsep yang berfungsi untuk image Docker resmi Bun berbasis Alpine yang sangat ringan untuk produksi adalah",
            "options": [
              "bun install",
              "bun.env",
              "server.reload()",
              "oven/bun:1-alpine"
            ],
            "a": 3,
            "explain": "oven/bun:1-alpine digunakan untuk image Docker resmi Bun berbasis Alpine yang sangat ringan untuk produksi."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Dockerizing Aplikasi Bun), perintah atau konsep yang berfungsi untuk image produksi ultra-minimal untuk menjalankan biner hasil bun build --compile adalah",
            "options": [
              "oven/bun:distroless",
              "error(err) handler",
              "bun:test",
              "new Database(\":memory:\")"
            ],
            "a": 0,
            "explain": "oven/bun:distroless digunakan untuk image produksi ultra-minimal untuk menjalankan biner hasil bun build --compile."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Dockerizing Aplikasi Bun), perintah atau konsep yang berfungsi untuk hanya memasang dependensi produksi secara deterministik di dalam Dockerfile adalah",
            "options": [
              "db.query().all()",
              "bun install --frozen-lockfile --production",
              "Bun.hash()",
              "node:fs / node:path di Bun"
            ],
            "a": 1,
            "explain": "bun install --frozen-lockfile --production digunakan untuk hanya memasang dependensi produksi secara deterministik di dalam Dockerfile."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Dockerizing Aplikasi Bun), perintah atau konsep yang berfungsi untuk beralih ke pengguna non-root bawaan image oven/bun demi keamanan container adalah",
            "options": [
              ".nothrow()",
              "--minify",
              "USER bun",
              "Embedded Assets"
            ],
            "a": 2,
            "explain": "USER bun digunakan untuk beralih ke pengguna non-root bawaan image oven/bun demi keamanan container."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Dockerizing Aplikasi Bun), perintah atau konsep yang berfungsi untuk memisahkan tahap instalasi/compile dari tahap runtime agar image akhir di bawah 50MB adalah",
            "options": [
              "Zero Runtime Dependency",
              "perMessageDeflate",
              "workspace:*",
              "Multi-Stage Bun Build"
            ],
            "a": 3,
            "explain": "Multi-Stage Bun Build digunakan untuk memisahkan tahap instalasi/compile dari tahap runtime agar image akhir di bawah 50MB."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Bun berikut agar dapat image Docker resmi Bun berbasis Alpine yang sangat ringan untuk produksi:",
            "code": "FROM ___/bun:1-alpine",
            "accept": [
              "oven"
            ],
            "explain": "Gunakan oven untuk image Docker resmi Bun berbasis Alpine yang sangat ringan untuk produksi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `oven/bun:distroless` pada topik Dockerizing Aplikasi Bun di Bun?",
            "options": [
              "image produksi ultra-minimal untuk menjalankan biner hasil bun build --compile",
              "menjalankan fungsi pada saat bundle-time lalu menanamkan hasilnya langsung sebagai nilai statis",
              "enum pemetaan tipe data tingkat rendah seperti i32, f64, ptr, dan cstring",
              "memindahkan kepemilikan buffer besar antar thread dalam waktu O(1) tanpa menyalin byte"
            ],
            "a": 0,
            "explain": "oven/bun:distroless berperan untuk image produksi ultra-minimal untuk menjalankan biner hasil bun build --compile."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `bun install --frozen-lockfile --production` pada topik Dockerizing Aplikasi Bun di Bun?",
            "options": [
              "mengizinkan proses utama selesai tanpa menunggu worker latar belakang yang sudah idle",
              "hanya memasang dependensi produksi secara deterministik di dalam Dockerfile",
              "menyimpan dan membandingkan struktur keluaran besar secara otomatis antar perubahan kode",
              "keunggulan utama JSC Bun pada lingkungan serverless dan CLI yang sering dimulai ulang"
            ],
            "a": 1,
            "explain": "bun install --frozen-lockfile --production berperan untuk hanya memasang dependensi produksi secara deterministik di dalam Dockerfile."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `USER bun` pada topik Dockerizing Aplikasi Bun di Bun?",
            "options": [
              "image produksi ultra-minimal untuk menjalankan biner hasil bun build --compile",
              "menjalankan Bun dalam mode hemat RAM dengan GC lebih agresif untuk container bermemori kecil",
              "beralih ke pengguna non-root bawaan image oven/bun demi keamanan container",
              "framework web ultra-ringan berbasis Web Standard Request/Response yang berjalan mulus di Bun"
            ],
            "a": 2,
            "explain": "USER bun berperan untuk beralih ke pengguna non-root bawaan image oven/bun demi keamanan container."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Multi-Stage Bun Build` pada topik Dockerizing Aplikasi Bun di Bun?",
            "options": [
              "mengizinkan skrip lifecycle hanya untuk paket tertentu yang sudah diverifikasi pengembang",
              "memaksa skrip CLI yang punya shebang #!/usr/bin/env node agar tetap dijalankan dengan runtime Bun",
              "menulis skrip otomasi lintas OS yang aman dari celah shell injection",
              "memisahkan tahap instalasi/compile dari tahap runtime agar image akhir di bawah 50MB"
            ],
            "a": 3,
            "explain": "Multi-Stage Bun Build berperan untuk memisahkan tahap instalasi/compile dari tahap runtime agar image akhir di bawah 50MB."
          }
        ]
      },
      {
        "id": "bun-27",
        "level": "Advance",
        "title": "Benchmarking & Profiling di Bun",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Bun (Benchmarking & Profiling di Bun), perintah atau konsep yang berfungsi untuk mengukur selisih waktu eksekusi berpresisi nanodetik untuk micro-benchmarking adalah",
            "options": [
              "Bun.password.verify()",
              ".quiet()",
              "Bun.nanoseconds()",
              "bun build"
            ],
            "a": 2,
            "explain": "Bun.nanoseconds() digunakan untuk mengukur selisih waktu eksekusi berpresisi nanodetik untuk micro-benchmarking."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Benchmarking & Profiling di Bun), perintah atau konsep yang berfungsi untuk memeriksa statistik jumlah objek dan penggunaan heap JavaScriptCore adalah",
            "options": [
              "bunfig.toml",
              "--target=bun-linux-x64",
              "ws.data",
              "bun:jsc heapStats()"
            ],
            "a": 3,
            "explain": "bun:jsc heapStats() digunakan untuk memeriksa statistik jumlah objek dan penggunaan heap JavaScriptCore."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Benchmarking & Profiling di Bun), perintah atau konsep yang berfungsi untuk memicu Garbage Collector secara eksplisit saat menguji stabilitas memori adalah",
            "options": [
              "Bun.gc(true)",
              "ws.subscribe(topic)",
              "Bun.ArrayBufferSink",
              "[test] coverage = true"
            ],
            "a": 0,
            "explain": "Bun.gc(true) digunakan untuk memicu Garbage Collector secara eksplisit saat menguji stabilitas memori."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Benchmarking & Profiling di Bun), perintah atau konsep yang berfungsi untuk menjalankan Bun dalam mode hemat RAM dengan GC lebih agresif untuk container bermemori kecil adalah",
            "options": [
              "preload = [\"./setup.ts\"]",
              "bun --smol",
              "build.onResolve()",
              "ipc(message)"
            ],
            "a": 1,
            "explain": "bun --smol digunakan untuk menjalankan Bun dalam mode hemat RAM dengan GC lebih agresif untuk container bermemori kecil."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Benchmarking & Profiling di Bun), perintah atau konsep yang berfungsi untuk keunggulan utama JSC Bun pada lingkungan serverless dan CLI yang sering dimulai ulang adalah",
            "options": [
              "new Response(proc.stdout).text()",
              "Bun.sql (PostgreSQL)",
              "Startup Cold-Start",
              "Build-Time Metadata"
            ],
            "a": 2,
            "explain": "Startup Cold-Start digunakan untuk keunggulan utama JSC Bun pada lingkungan serverless dan CLI yang sering dimulai ulang."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Bun berikut agar dapat mengukur selisih waktu eksekusi berpresisi nanodetik untuk micro-benchmarking:",
            "code": "const t0 = Bun.___();",
            "accept": [
              "nanoseconds"
            ],
            "explain": "Gunakan nanoseconds untuk mengukur selisih waktu eksekusi berpresisi nanodetik untuk micro-benchmarking."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `bun:jsc heapStats()` pada topik Benchmarking & Profiling di Bun di Bun?",
            "options": [
              "kebijakan keamanan Bun yang memblokir skrip postinstall otomatis paket tak tepercaya",
              "mengganti npm/yarn dengan bun install sambil tetap mempertahankan package.json yang ada",
              "mendistribusikan aplikasi TypeScript sebagai satu berkas biner mandiri",
              "memeriksa statistik jumlah objek dan penggunaan heap JavaScriptCore"
            ],
            "a": 3,
            "explain": "bun:jsc heapStats() berperan untuk memeriksa statistik jumlah objek dan penggunaan heap JavaScriptCore."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Bun.gc(true)` pada topik Benchmarking & Profiling di Bun di Bun?",
            "options": [
              "memicu Garbage Collector secara eksplisit saat menguji stabilitas memori",
              "menghasilkan dokumentasi Swagger/Scalar otomatis dari skema validasi tipe runtime",
              "menyimpan data lokal cepat dan mengamankan kata sandi Argon2id tanpa paket luar",
              "mengeksekusi berkas TypeScript atau JSX secara langsung tanpa langkah kompilasi terpisah"
            ],
            "a": 0,
            "explain": "Bun.gc(true) berperan untuk memicu Garbage Collector secara eksplisit saat menguji stabilitas memori."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `bun --smol` pada topik Benchmarking & Profiling di Bun di Bun?",
            "options": [
              "menggabungkan runtime, package manager, bundler, dan test runner dalam satu biner",
              "menjalankan Bun dalam mode hemat RAM dengan GC lebih agresif untuk container bermemori kecil",
              "memastikan instalasi di CI gagal bila package.json tidak cocok dengan lockfile",
              "mengembalikan respons JSON lengkap dengan header Content-Type otomatis"
            ],
            "a": 1,
            "explain": "bun --smol berperan untuk menjalankan Bun dalam mode hemat RAM dengan GC lebih agresif untuk container bermemori kecil."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Startup Cold-Start` pada topik Benchmarking & Profiling di Bun di Bun?",
            "options": [
              "membuat server HTTP berkinerja sangat tinggi berbasis Web Request dan Response",
              "menulis string, Buffer, Response, atau file lain dengan syscall OS tercepat",
              "keunggulan utama JSC Bun pada lingkungan serverless dan CLI yang sering dimulai ulang",
              "membuat fungsi tiruan dan memantau panggilan metode langsung dari bun:test"
            ],
            "a": 2,
            "explain": "Startup Cold-Start berperan untuk keunggulan utama JSC Bun pada lingkungan serverless dan CLI yang sering dimulai ulang."
          }
        ]
      },
      {
        "id": "bun-28",
        "level": "Advance",
        "title": "Keamanan & Hardening Layanan Bun",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Bun (Keamanan & Hardening Layanan Bun), perintah atau konsep yang berfungsi untuk opsi di Bun.serve() untuk membatasi ukuran payload masuk agar server aman dari flood memori adalah",
            "options": [
              "bun --watch",
              "maxRequestBodySize",
              "bun pm ls",
              "build.onLoad()"
            ],
            "a": 1,
            "explain": "maxRequestBodySize digunakan untuk opsi di Bun.serve() untuk membatasi ukuran payload masuk agar server aman dari flood memori."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Keamanan & Hardening Layanan Bun), perintah atau konsep yang berfungsi untuk memutus koneksi HTTP diam terlalu lama untuk mencegah serangan Slowloris adalah",
            "options": [
              "Bun.plugin()",
              "Bun.spawnSync()",
              "idleTimeout",
              "API + Frontend Satu Server"
            ],
            "a": 2,
            "explain": "idleTimeout digunakan untuk memutus koneksi HTTP diam terlalu lama untuk mencegah serangan Slowloris."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Keamanan & Hardening Layanan Bun), perintah atau konsep yang berfungsi untuk mengonfigurasi sertifikat key dan cert HTTPS langsung pada opsi tls server adalah",
            "options": [
              "Static Route Caching",
              "with { type: \"macro\" }",
              "FFIType",
              "TLS di Bun.serve()"
            ],
            "a": 3,
            "explain": "TLS di Bun.serve() digunakan untuk mengonfigurasi sertifikat key dan cert HTTPS langsung pada opsi tls server."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Keamanan & Hardening Layanan Bun), perintah atau konsep yang berfungsi untuk kebijakan keamanan Bun yang memblokir skrip postinstall otomatis paket tak tepercaya adalah",
            "options": [
              "Trusted Dependencies",
              "dlopen()",
              "worker.unref()",
              "toMatchSnapshot()"
            ],
            "a": 0,
            "explain": "Trusted Dependencies digunakan untuk kebijakan keamanan Bun yang memblokir skrip postinstall otomatis paket tak tepercaya."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Keamanan & Hardening Layanan Bun), perintah atau konsep yang berfungsi untuk mengizinkan skrip lifecycle hanya untuk paket tertentu yang sudah diverifikasi pengembang adalah",
            "options": [
              "Bun.file().slice()",
              "bun pm trust",
              "oven/bun:distroless",
              "bun --smol"
            ],
            "a": 1,
            "explain": "bun pm trust digunakan untuk mengizinkan skrip lifecycle hanya untuk paket tertentu yang sudah diverifikasi pengembang."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `maxRequestBodySize` pada topik Keamanan & Hardening Layanan Bun di Bun?",
            "options": [
              "memangkas ketergantungan dotenv, ts-node, nodemon, dan rimraf berkat fitur bawaan Bun",
              "opsi di Bun.serve() untuk membatasi ukuran payload masuk agar server aman dari flood memori",
              "bahasa pemrograman sistem tingkat rendah yang dipakai membangun inti runtime Bun",
              "menjalankan paket biner CLI secara instan tanpa perlu instalasi global"
            ],
            "a": 1,
            "explain": "maxRequestBodySize berperan untuk opsi di Bun.serve() untuk membatasi ukuran payload masuk agar server aman dari flood memori."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `idleTimeout` pada topik Keamanan & Hardening Layanan Bun di Bun?",
            "options": [
              "berkas lockfile teks JSONC bawaan Bun yang mudah ditinjau pada pull request Git",
              "mendukung pemetaan path seperti @/* dari tsconfig.json langsung saat runtime",
              "memutus koneksi HTTP diam terlalu lama untuk mencegah serangan Slowloris",
              "mengurai isi berkas JSON secara langsung dari objek BunFile"
            ],
            "a": 2,
            "explain": "idleTimeout berperan untuk memutus koneksi HTTP diam terlalu lama untuk mencegah serangan Slowloris."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `TLS di Bun.serve()` pada topik Keamanan & Hardening Layanan Bun di Bun?",
            "options": [
              "membuat referensi lazy BunFile yang efisien untuk membaca berkas lokal",
              "menjalankan ulang pengujian terkait secara otomatis setiap kali berkas disimpan",
              "mengaktifkan Write-Ahead Logging agar pembacaan dan penulisan SQLite paralel lebih lancar",
              "mengonfigurasi sertifikat key dan cert HTTPS langsung pada opsi tls server"
            ],
            "a": 3,
            "explain": "TLS di Bun.serve() berperan untuk mengonfigurasi sertifikat key dan cert HTTPS langsung pada opsi tls server."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Trusted Dependencies` pada topik Keamanan & Hardening Layanan Bun di Bun?",
            "options": [
              "kebijakan keamanan Bun yang memblokir skrip postinstall otomatis paket tak tepercaya",
              "membungkus banyak operasi INSERT/UPDATE dalam satu transaksi atomik berkecepatan tinggi",
              "menjalankan perintah shell lintas Windows, macOS, dan Linux langsung lewat tagged template",
              "menjeda eksekusi fungsi async selama sekian milidetik tanpa boilerplate setTimeout"
            ],
            "a": 0,
            "explain": "Trusted Dependencies berperan untuk kebijakan keamanan Bun yang memblokir skrip postinstall otomatis paket tak tepercaya."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `bun pm trust` pada topik Keamanan & Hardening Layanan Bun di Bun?",
            "options": [
              "mengutamakan fetch, Request, Response, WebSocket, dan ReadableStream standar browser",
              "mengizinkan skrip lifecycle hanya untuk paket tertentu yang sudah diverifikasi pengembang",
              "memecah kode bersama ke chunk terpisah untuk impor dinamis agar muat halaman lebih cepat",
              "meningkatkan permintaan HTTP masuk menjadi koneksi WebSocket native berkecepatan C++"
            ],
            "a": 1,
            "explain": "bun pm trust berperan untuk mengizinkan skrip lifecycle hanya untuk paket tertentu yang sudah diverifikasi pengembang."
          }
        ]
      },
      {
        "id": "bun-29",
        "level": "Advance",
        "title": "Integrasi Framework Modern (Elysia / Hono)",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Bun (Integrasi Framework Modern (Elysia / Hono)), perintah atau konsep yang berfungsi untuk framework web ultra-ringan berbasis Web Standard Request/Response yang berjalan mulus di Bun adalah",
            "options": [
              "Hono di Bun",
              "Bun.gzipSync() / zstd",
              "bun:ffi",
              "postMessage() Fast Path"
            ],
            "a": 0,
            "explain": "Hono di Bun digunakan untuk framework web ultra-ringan berbasis Web Standard Request/Response yang berjalan mulus di Bun."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Integrasi Framework Modern (Elysia / Hono)), perintah atau konsep yang berfungsi untuk framework TypeScript end-to-end type-safe yang dioptimalkan khusus untuk Bun.serve() adalah",
            "options": [
              "smol: true",
              "ElysiaJS + Bun",
              "Async Generator Response",
              "oven/bun:1-alpine"
            ],
            "a": 1,
            "explain": "ElysiaJS + Bun digunakan untuk framework TypeScript end-to-end type-safe yang dioptimalkan khusus untuk Bun.serve()."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Integrasi Framework Modern (Elysia / Hono)), perintah atau konsep yang berfungsi untuk mempercepat instalasi paket dan skrip dev frontend memakai bunx --bun vite adalah",
            "options": [
              "--bail",
              "bun:jsc heapStats()",
              "Vite + Bun Runtime",
              "Trusted Dependencies"
            ],
            "a": 2,
            "explain": "Vite + Bun Runtime digunakan untuk mempercepat instalasi paket dan skrip dev frontend memakai bunx --bun vite."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Integrasi Framework Modern (Elysia / Hono)), perintah atau konsep yang berfungsi untuk menggabungkan ORM TypeScript ringan dengan driver SQLite native Bun yang sinkron dan cepat adalah",
            "options": [
              "TLS di Bun.serve()",
              "OpenAPI Auto-Docs",
              "bun:sqlite + Bun.password",
              "Drizzle ORM + bun:sqlite"
            ],
            "a": 3,
            "explain": "Drizzle ORM + bun:sqlite digunakan untuk menggabungkan ORM TypeScript ringan dengan driver SQLite native Bun yang sinkron dan cepat."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Integrasi Framework Modern (Elysia / Hono)), perintah atau konsep yang berfungsi untuk menghasilkan dokumentasi Swagger/Scalar otomatis dari skema validasi tipe runtime adalah",
            "options": [
              "OpenAPI Auto-Docs",
              "Bun.serve() + WebSocket",
              "bun run index.ts",
              "Transpiler Native Bun"
            ],
            "a": 0,
            "explain": "OpenAPI Auto-Docs digunakan untuk menghasilkan dokumentasi Swagger/Scalar otomatis dari skema validasi tipe runtime."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Hono di Bun` pada topik Integrasi Framework Modern (Elysia / Hono) di Bun?",
            "options": [
              "framework web ultra-ringan berbasis Web Standard Request/Response yang berjalan mulus di Bun",
              "modul bawaan kompatibel Jest yang menyediakan test, expect, describe, dan mock",
              "membuat basis data SQLite sementara di RAM yang ideal untuk pengujian unit cepat",
              "menghitung digest SHA-256 atau HMAC secara incremental dan cepat"
            ],
            "a": 0,
            "explain": "Hono di Bun berperan untuk framework web ultra-ringan berbasis Web Standard Request/Response yang berjalan mulus di Bun."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `ElysiaJS + Bun` pada topik Integrasi Framework Modern (Elysia / Hono) di Bun?",
            "options": [
              "menghasilkan hash non-kriptografis super cepat (Wyhash/xxHash) untuk checksum atau kunci cache",
              "framework TypeScript end-to-end type-safe yang dioptimalkan khusus untuk Bun.serve()",
              "menjalankan sebagian besar kode dan paket npm Node.js secara native tanpa modifikasi",
              "menyesuaikan format keluaran bundler dengan lingkungan eksekusi tujuan"
            ],
            "a": 1,
            "explain": "ElysiaJS + Bun berperan untuk framework TypeScript end-to-end type-safe yang dioptimalkan khusus untuk Bun.serve()."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Vite + Bun Runtime` pada topik Integrasi Framework Modern (Elysia / Hono) di Bun?",
            "options": [
              "menghapus spasi, komentar, dan mempersingkat pengenal agar ukuran bundle produksi minimal",
              "menyematkan berkas statis atau template langsung ke dalam biner tunggal saat kompilasi",
              "mempercepat instalasi paket dan skrip dev frontend memakai bunx --bun vite",
              "mencocokkan dan memindai berkas direktori berdasarkan pola wildcard super cepat"
            ],
            "a": 2,
            "explain": "Vite + Bun Runtime berperan untuk mempercepat instalasi paket dan skrip dev frontend memakai bunx --bun vite."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Drizzle ORM + bun:sqlite` pada topik Integrasi Framework Modern (Elysia / Hono) di Bun?",
            "options": [
              "mengaktifkan kompresi otomatis frame WebSocket untuk menghemat bandwidth",
              "menautkan paket internal monorepo secara otomatis tanpa menerbitkannya ke npm",
              "menyuntikkan modul persiapan dari CLI sebelum mengeksekusi berkas utama",
              "menggabungkan ORM TypeScript ringan dengan driver SQLite native Bun yang sinkron dan cepat"
            ],
            "a": 3,
            "explain": "Drizzle ORM + bun:sqlite berperan untuk menggabungkan ORM TypeScript ringan dengan driver SQLite native Bun yang sinkron dan cepat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `OpenAPI Auto-Docs` pada topik Integrasi Framework Modern (Elysia / Hono) di Bun?",
            "options": [
              "menghasilkan dokumentasi Swagger/Scalar otomatis dari skema validasi tipe runtime",
              "menyimpan versi paket eksak tanpa tanda ^ setiap kali menjalankan bun add",
              "mengembalikan objek JavaScript hasil parsing langsung dari hook onLoad tanpa serialisasi ulang",
              "mengaktifkan Hot Module Replacement dan pesan galat browser interaktif saat pengembangan"
            ],
            "a": 0,
            "explain": "OpenAPI Auto-Docs berperan untuk menghasilkan dokumentasi Swagger/Scalar otomatis dari skema validasi tipe runtime."
          }
        ]
      },
      {
        "id": "bun-30",
        "level": "Advance",
        "title": "Migrasi Proyek Node.js ke Bun",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Bun (Migrasi Proyek Node.js ke Bun), perintah atau konsep yang berfungsi untuk mengganti npm/yarn dengan bun install sambil tetap mempertahankan package.json yang ada adalah",
            "options": [
              "Multi-Stage Bun Build",
              "idleTimeout",
              "Drizzle ORM + bun:sqlite",
              "Drop-in Package Replacement"
            ],
            "a": 3,
            "explain": "Drop-in Package Replacement digunakan untuk mengganti npm/yarn dengan bun install sambil tetap mempertahankan package.json yang ada."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Migrasi Proyek Node.js ke Bun), perintah atau konsep yang berfungsi untuk memaksa skrip CLI yang punya shebang #!/usr/bin/env node agar tetap dijalankan dengan runtime Bun adalah",
            "options": [
              "bun --bun",
              "Vite + Bun Runtime",
              "Penghapusan Boilerplate",
              "All-in-One Toolkit"
            ],
            "a": 0,
            "explain": "bun --bun digunakan untuk memaksa skrip CLI yang punya shebang #!/usr/bin/env node agar tetap dijalankan dengan runtime Bun."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Migrasi Proyek Node.js ke Bun), perintah atau konsep yang berfungsi untuk memverifikasi paket C++ N-API atau menggantinya dengan alternatif bawaan Bun (mis. bun:sqlite) adalah",
            "options": [
              "Zig",
              "Cek Native Addons",
              "bunx",
              "Bun.serve()"
            ],
            "a": 1,
            "explain": "Cek Native Addons digunakan untuk memverifikasi paket C++ N-API atau menggantinya dengan alternatif bawaan Bun (mis. bun:sqlite)."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Migrasi Proyek Node.js ke Bun), perintah atau konsep yang berfungsi untuk memindahkan unit test Jest secara mulus berkat API expect/describe yang hampir identik adalah",
            "options": [
              "Path Aliases tsconfig",
              "await file.json()",
              "Migrasi Jest ke bun:test",
              "bun test --coverage"
            ],
            "a": 2,
            "explain": "Migrasi Jest ke bun:test digunakan untuk memindahkan unit test Jest secara mulus berkat API expect/describe yang hampir identik."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Migrasi Proyek Node.js ke Bun), perintah atau konsep yang berfungsi untuk memangkas ketergantungan dotenv, ts-node, nodemon, dan rimraf berkat fitur bawaan Bun adalah",
            "options": [
              "bun test --watch",
              "PRAGMA journal_mode = WAL",
              "Auto-Escaping $",
              "Penghapusan Boilerplate"
            ],
            "a": 3,
            "explain": "Penghapusan Boilerplate digunakan untuk memangkas ketergantungan dotenv, ts-node, nodemon, dan rimraf berkat fitur bawaan Bun."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Drop-in Package Replacement` pada topik Migrasi Proyek Node.js ke Bun di Bun?",
            "options": [
              "melakukan cross-compile berkas biner mandiri untuk OS dan arsitektur server target",
              "menyimpan metadata terketik (seperti userId) yang terikat langsung pada tiap koneksi WebSocket",
              "mengelola banyak paket lokal dalam satu repositori dengan resolusi dependensi bersama",
              "mengganti npm/yarn dengan bun install sambil tetap mempertahankan package.json yang ada"
            ],
            "a": 3,
            "explain": "Drop-in Package Replacement berperan untuk mengganti npm/yarn dengan bun install sambil tetap mempertahankan package.json yang ada."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `bun --bun` pada topik Migrasi Proyek Node.js ke Bun di Bun?",
            "options": [
              "memaksa skrip CLI yang punya shebang #!/usr/bin/env node agar tetap dijalankan dengan runtime Bun",
              "mengumpulkan potongan biner secara dinamis dengan alokasi memori minimal",
              "mengaktifkan pelaporan cakupan pengujian secara otomatis lewat bunfig.toml",
              "memungkinkan sebagian besar plugin esbuild dipakai ulang langsung pada Bun.build()"
            ],
            "a": 0,
            "explain": "bun --bun berperan untuk memaksa skrip CLI yang punya shebang #!/usr/bin/env node agar tetap dijalankan dengan runtime Bun."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Cek Native Addons` pada topik Migrasi Proyek Node.js ke Bun di Bun?",
            "options": [
              "mengarahkan ulang jalur impor modul ke lokasi atau namespace virtual tertentu",
              "memverifikasi paket C++ N-API atau menggantinya dengan alternatif bawaan Bun (mis. bun:sqlite)",
              "bertukar pesan terstruktur secara cepat antara proses induk dan proses anak Bun",
              "klien penyimpanan objek kompatibel S3/R2 bawaan untuk unggah dan unduh streaming cepat"
            ],
            "a": 1,
            "explain": "Cek Native Addons berperan untuk memverifikasi paket C++ N-API atau menggantinya dengan alternatif bawaan Bun (mis. bun:sqlite)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Migrasi Jest ke bun:test` pada topik Migrasi Proyek Node.js ke Bun di Bun?",
            "options": [
              "klien SQL tagged-template bawaan yang otomatis memparameterisasi query anti SQL Injection",
              "menyisipkan tanggal build, hash commit, atau konfigurasi statis tanpa membaca disk di produksi",
              "memindahkan unit test Jest secara mulus berkat API expect/describe yang hampir identik",
              "mengurangi biaya jembatan JS-ke-native dibanding addon N-API konvensional"
            ],
            "a": 2,
            "explain": "Migrasi Jest ke bun:test berperan untuk memindahkan unit test Jest secara mulus berkat API expect/describe yang hampir identik."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Penghapusan Boilerplate` pada topik Migrasi Proyek Node.js ke Bun di Bun?",
            "options": [
              "mendapatkan alamat pointer memori dari TypedArray agar bisa diproses langsung oleh kode C/Rust",
              "syscall OS yang dimanfaatkan Bun agar transfer berkas melewati ruang memori JavaScript",
              "membekukan waktu jam sistem pada bun:test agar pengujian berbasis tanggal deterministik",
              "memangkas ketergantungan dotenv, ts-node, nodemon, dan rimraf berkat fitur bawaan Bun"
            ],
            "a": 3,
            "explain": "Penghapusan Boilerplate berperan untuk memangkas ketergantungan dotenv, ts-node, nodemon, dan rimraf berkat fitur bawaan Bun."
          }
        ]
      },
      {
        "id": "bun-31",
        "level": "Advance",
        "title": "Master Review Bun",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Bun (Master Review Bun), perintah atau konsep yang berfungsi untuk membangun API HTTP dan pub/sub real-time performa tinggi dalam satu runtime adalah",
            "options": [
              "bun add",
              "Auto .env Loading",
              "Bun.serve() + WebSocket",
              "Bun.file()"
            ],
            "a": 2,
            "explain": "Bun.serve() + WebSocket digunakan untuk membangun API HTTP dan pub/sub real-time performa tinggi dalam satu runtime."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Master Review Bun), perintah atau konsep yang berfungsi untuk menyimpan data lokal cepat dan mengamankan kata sandi Argon2id tanpa paket luar adalah",
            "options": [
              "server.reload()",
              "expect(x).toBe(y)",
              "db.transaction()",
              "bun:sqlite + Bun.password"
            ],
            "a": 3,
            "explain": "bun:sqlite + Bun.password digunakan untuk menyimpan data lokal cepat dan mengamankan kata sandi Argon2id tanpa paket luar."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Master Review Bun), perintah atau konsep yang berfungsi untuk mendistribusikan aplikasi TypeScript sebagai satu berkas biner mandiri adalah",
            "options": [
              "bun build --compile",
              "new Database(\":memory:\")",
              "Bun.CryptoHasher",
              "Web Standard API"
            ],
            "a": 0,
            "explain": "bun build --compile digunakan untuk mendistribusikan aplikasi TypeScript sebagai satu berkas biner mandiri."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Master Review Bun), perintah atau konsep yang berfungsi untuk menulis skrip otomasi lintas OS yang aman dari celah shell injection adalah",
            "options": [
              "node:fs / node:path di Bun",
              "Bun.$ Shell",
              "--target=bun / browser / node",
              "--bytecode"
            ],
            "a": 1,
            "explain": "Bun.$ Shell digunakan untuk menulis skrip otomasi lintas OS yang aman dari celah shell injection."
          },
          {
            "type": "mc",
            "q": "Pada Bun (Master Review Bun), perintah atau konsep yang berfungsi untuk menjaga kecepatan pengujian dan konsistensi instalasi dependensi di CI/CD adalah",
            "options": [
              "Embedded Assets",
              "new Bun.Glob()",
              "bun test + bun.lock",
              "bun run --filter"
            ],
            "a": 2,
            "explain": "bun test + bun.lock digunakan untuk menjaga kecepatan pengujian dan konsistensi instalasi dependensi di CI/CD."
          }
        ]
      }
    ]
  }
];

export { CONTENT_BUN };
