/* CodeDuo — blok konten: JavaScript · Struktur Data.
 * 2 topik (js, ds) × 31 pelajaran (10 Dasar, 10 Menengah, 11 Advance). Total 610 soal (305 per topik).
 * Engine di content.js (barrel) & app.js. Format tipe soal: mc | fill | code | preview | arrange.
 * ESM murni: dipakai Vite (browser) & Node (test).
 */
'use strict';

const CONTENT_JS = [
  {
    "id": "js",
    "name": "JavaScript",
    "icon": "⚙️",
    "color": "#f7df1e",
    "desc": "Logika dan interaktivitas",
    "lessons": [
      {
        "id": "js-1",
        "level": "Dasar",
        "title": "Variabel",
        "exercises": [
          {
            "type": "mc",
            "q": "Mana yang TIDAK bisa di-assign ulang setelah dibuat?",
            "options": [
              "let",
              "const",
              "var",
              "function"
            ],
            "a": 1,
            "explain": "const bersifat read-only untuk binding-nya."
          },
          {
            "type": "fill",
            "q": "Lengkapi deklarasi variabel berisi 5:",
            "code": "let x ___ 5;",
            "accept": [
              "="
            ],
            "explain": "Tanda = untuk assignment/initialisasi."
          },
          {
            "type": "mc",
            "q": "Template literal memakai tanda:",
            "options": [
              "\"double quote\"",
              "`backtick`",
              "'single quote'",
              "/slash/"
            ],
            "a": 1,
            "explain": "Backtick memungkinkan ekspresi ${...} di dalam string."
          },
          {
            "type": "fill",
            "q": "Deklarasi konstan pi:",
            "code": "___ pi = 3.14;",
            "accept": [
              "const"
            ],
            "explain": "const = nilai tidak berubah."
          },
          {
            "type": "code",
            "q": "Buat fungsi sapa(nama) yang mengembalikan \"Halo, {nama}!\" — pakai template literal:",
            "fn": "sapa",
            "starter": "function sapa(nama) {\n  // tulis di sini\n}",
            "solution": "function sapa(nama) { return `Halo, ${nama}!`; }",
            "tests": [
              {
                "args": [
                  "Budi"
                ],
                "expected": "Halo, Budi!"
              },
              {
                "args": [
                  "Ayu"
                ],
                "expected": "Halo, Ayu!"
              }
            ],
            "explain": "return `Halo, ${nama}!`"
          },
          {
            "type": "mc",
            "q": "Kata kunci deklarasi variabel yang nilainya TIDAK dapat di-reassign:",
            "options": [
              "const",
              "let",
              "var",
              "static"
            ],
            "a": 0,
            "explain": "const membuat variabel konstan yang tidak bisa diubah referensinya."
          },
          {
            "type": "fill",
            "q": "Deklarasikan variabel nilai awal 10:\n___ skor = 10;",
            "code": "___ skor = 10;",
            "accept": [
              "let",
              "const",
              "var"
            ],
            "explain": "let atau const digunakan untuk deklarasi variabel modern."
          },
          {
            "type": "arrange",
            "q": "Susun deklarasi fungsi cetak halo:",
            "blocks": [
              "function halo() {",
              "  console.log(\"Halo Dunia\");",
              "}"
            ],
            "explain": "Urutan deklarasi fungsi JavaScript standar."
          },
          {
            "type": "mc",
            "q": "Tipe data dari nilai true atau false:",
            "options": [
              "boolean",
              "string",
              "number",
              "symbol"
            ],
            "a": 0,
            "explain": "boolean hanya memiliki dua nilai: true atau false."
          },
          {
            "type": "code",
            "q": "Buat fungsi kaliDua(n) yang mengembalikan n dikali 2:",
            "fn": "kaliDua",
            "solution": "function kaliDua(n) { return n * 2; }",
            "tests": [
              {
                "args": [
                  3
                ],
                "expected": 6
              },
              {
                "args": [
                  5
                ],
                "expected": 10
              }
            ],
            "explain": "return n * 2 mengalikan angka dengan dua."
          }
        ]
      },
      {
        "id": "js-2",
        "level": "Dasar",
        "title": "Fungsi",
        "exercises": [
          {
            "type": "fill",
            "q": "Lengkapi agar fungsi mengembalikan nilai:",
            "code": "function sapa(nama) {\n  ___ \"Halo \" + nama;\n}",
            "accept": [
              "return"
            ],
            "explain": "return mengirim nilai keluar dari fungsi."
          },
          {
            "type": "mc",
            "q": "Arrow function yang menghitung kuadrat:",
            "options": [
              "const k = (n) => n * n",
              "const k = (n) -> n * n",
              "function k = (n) { n * n }",
              "const k := n ** n"
            ],
            "a": 0,
            "explain": "Arrow: (params) => expression — tanpa kata kunci function/return."
          },
          {
            "type": "code",
            "q": "Buat fungsi tambah(a, b) yang mengembalikan jumlahnya:",
            "fn": "tambah",
            "starter": "function tambah(a, b) {\n  \n}",
            "solution": "function tambah(a, b) { return a + b; }",
            "tests": [
              {
                "args": [
                  1,
                  2
                ],
                "expected": 3
              },
              {
                "args": [
                  -5,
                  5
                ],
                "expected": 0
              },
              {
                "args": [
                  10,
                  20
                ],
                "expected": 30
              }
            ],
            "explain": "return a + b;"
          },
          {
            "type": "mc",
            "q": "Nilai default parameter dibuat dengan:",
            "options": [
              "function f(x = 10) {}",
              "function f(x: 10) {}",
              "function f(x || 10) {}",
              "function f(x as 10) {}"
            ],
            "a": 0,
            "explain": "x = 10 → dipakai bila argumen tidak diberikan."
          },
          {
            "type": "fill",
            "q": "Panjang argumen yang dikirim ke fungsi dibaca dari:",
            "code": "function f() { return arguments.___; }",
            "accept": [
              "length"
            ],
            "explain": "arguments.length = jumlah argumen aktual."
          },
          {
            "type": "mc",
            "q": "Hasil dari typeof \"123\":",
            "options": [
              "\"string\"",
              "\"number\"",
              "\"boolean\"",
              "\"object\""
            ],
            "a": 0,
            "explain": "Teks diapit tanda kutip adalah string."
          },
          {
            "type": "fill",
            "q": "Ubah string menjadi angka integer:\nconst angka = ___.parseInt(\"42\");",
            "code": "const angka = ___.parseInt(\"42\");",
            "accept": [
              "Number",
              "number",
              "window",
              "globalThis",
              "global"
            ],
            "explain": "Number.parseInt() mengonversi teks jadi bilangan bulat."
          },
          {
            "type": "arrange",
            "q": "Susun percabangan cek kelulusan:",
            "blocks": [
              "if (nilai >= 75) {",
              "  status = \"Lulus\";",
              "} else {",
              "  status = \"Remidi\";",
              "}"
            ],
            "explain": "if (kondisi) { ... } else { ... }."
          },
          {
            "type": "mc",
            "q": "Operator kesetaraan ketat tanpa konversi tipe otomatis:",
            "options": [
              "===",
              "==",
              "=",
              "!="
            ],
            "a": 0,
            "explain": "=== (strict equality) memeriksa nilai dan tipe data sekaligus."
          },
          {
            "type": "code",
            "q": "Buat fungsi sapa(nama) yang mengembalikan string \"Halo \" + nama:",
            "fn": "sapa",
            "solution": "function sapa(nama) { return \"Halo \" + nama; }",
            "tests": [
              {
                "args": [
                  "Budi"
                ],
                "expected": "Halo Budi"
              },
              {
                "args": [
                  "Ani"
                ],
                "expected": "Halo Ani"
              }
            ],
            "explain": "Gabungkan \"Halo \" dengan parameter nama."
          }
        ]
      },
      {
        "id": "js-3",
        "level": "Dasar",
        "title": "Variabel & Tipe Primitif",
        "exercises": [
          {
            "type": "mc",
            "q": "Tipe data dari 10 di JavaScript:",
            "options": [
              "number",
              "string",
              "boolean",
              "bigint"
            ],
            "a": 0,
            "explain": "Semua angka numerik standar bertipe number."
          },
          {
            "type": "mc",
            "q": "Tipe data dari 20 di JavaScript:",
            "options": [
              "number",
              "string",
              "boolean",
              "bigint"
            ],
            "a": 0,
            "explain": "Semua angka numerik standar bertipe number."
          },
          {
            "type": "mc",
            "q": "Tipe data dari 30 di JavaScript:",
            "options": [
              "number",
              "string",
              "boolean",
              "bigint"
            ],
            "a": 0,
            "explain": "Semua angka numerik standar bertipe number."
          },
          {
            "type": "mc",
            "q": "Tipe data dari 40 di JavaScript:",
            "options": [
              "number",
              "string",
              "boolean",
              "bigint"
            ],
            "a": 0,
            "explain": "Semua angka numerik standar bertipe number."
          },
          {
            "type": "mc",
            "q": "Tipe data dari 50 di JavaScript:",
            "options": [
              "number",
              "string",
              "boolean",
              "bigint"
            ],
            "a": 0,
            "explain": "Semua angka numerik standar bertipe number."
          },
          {
            "type": "fill",
            "q": "Cek tipe data sebuah nilai:\n___ \"halo\"",
            "code": "___ \"halo\"",
            "accept": [
              "typeof"
            ],
            "explain": "Operator typeof mengembalikan string jenis tipe data."
          },
          {
            "type": "mc",
            "q": "Nilai dari variabel yang belum diinisialisasi:",
            "options": [
              "undefined",
              "null",
              "NaN",
              "false"
            ],
            "a": 0,
            "explain": "Variabel tanpa nilai awal bernilai undefined."
          },
          {
            "type": "fill",
            "q": "Beri nilai null secara eksplisit:\nlet data = ___;",
            "code": "let data = ___;",
            "accept": [
              "null"
            ],
            "explain": "null menunjukkan ketiadaan nilai secara sengaja."
          },
          {
            "type": "arrange",
            "q": "Susun tipe data primitif JS:",
            "blocks": [
              "const teks = \"Halo\";",
              "const angka = 100;",
              "const aktif = true;"
            ],
            "explain": "Deklarasi variabel string, number, dan boolean."
          },
          {
            "type": "mc",
            "q": "Hasil dari 5 == \"5\" vs 5 === \"5\":",
            "options": [
              "true dan false",
              "true dan true",
              "false dan false",
              "false dan true"
            ],
            "a": 0,
            "explain": "== mengonversi tipe (true), === mengecek tipe (false)."
          }
        ]
      },
      {
        "id": "js-4",
        "level": "Dasar",
        "title": "Operator Aritmatika & Logika",
        "exercises": [
          {
            "type": "mc",
            "q": "Operator sisa bagi (modulus):",
            "options": [
              "%",
              "/",
              "//",
              "**"
            ],
            "a": 0,
            "explain": "% mengembalikan sisa hasil bagi numerik."
          },
          {
            "type": "fill",
            "q": "Hitung sisa bagi 10 dibagi 3:\nconst sisa = 10 ___ 3;",
            "code": "const sisa = 10 ___ 3;",
            "accept": [
              "%"
            ],
            "explain": "10 % 3 = 1."
          },
          {
            "type": "mc",
            "q": "Operator logika AND (keduanya harus true):",
            "options": [
              "&&",
              "||",
              "!",
              "??"
            ],
            "a": 0,
            "explain": "&& menghasilkan true hanya jika kedua operan true."
          },
          {
            "type": "mc",
            "q": "Operator logika OR (salah satu cukup true):",
            "options": [
              "||",
              "&&",
              "!",
              "=="
            ],
            "a": 0,
            "explain": "|| menghasilkan true jika minimal salah satu operan bernilai truthy."
          },
          {
            "type": "fill",
            "q": "Balik nilai boolean menjadi lawannya:\nconst kebalikan = ___true;",
            "code": "const kebalikan = ___true;",
            "accept": [
              "!",
              "!true"
            ],
            "explain": "! membalik nilai kebenaran logika."
          },
          {
            "type": "arrange",
            "q": "Susun operasi logika aman:",
            "blocks": [
              "if (isUser && isActive) {",
              "  grantAccess();",
              "}"
            ],
            "explain": "if dengan kondisi &&."
          },
          {
            "type": "mc",
            "q": "Hasil 2 ** 3 dalam JavaScript:",
            "options": [
              "8",
              "6",
              "5",
              "9"
            ],
            "a": 0,
            "explain": "** adalah operator perpangkatan (2 pangkat 3 = 8)."
          },
          {
            "type": "fill",
            "q": "Operator perpangkatan 3 pangkat 2:\nconst hasil = 3 ___ 2;",
            "code": "const hasil = 3 ___ 2;",
            "accept": [
              "**"
            ],
            "explain": "** adalah operator eksponen."
          },
          {
            "type": "mc",
            "q": "Operator ternary ?: berfungsi sebagai:",
            "options": [
              "Singkatan if-else satu baris",
              "Looping cepat",
              "Pembuat fungsi",
              "Pengganti switch"
            ],
            "a": 0,
            "explain": "kondisi ? benar : salah."
          },
          {
            "type": "fill",
            "q": "Ternary cek umur:\nconst izin = umur >= 17 ? \"Boleh\" ___ \"Tidak\";",
            "code": "const izin = umur >= 17 ? \"Boleh\" ___ \"Tidak\";",
            "accept": [
              ":"
            ],
            "explain": "Tanda titik dua (:) memisahkan nilai true dan false pada ternary."
          }
        ]
      },
      {
        "id": "js-5",
        "level": "Dasar",
        "title": "Percabangan If-Else",
        "exercises": [
          {
            "type": "mc",
            "q": "Struktur untuk memeriksa banyak kondisi nilai setara secara terstruktur:",
            "options": [
              "switch-case",
              "while-loop",
              "try-catch",
              "for-in"
            ],
            "a": 0,
            "explain": "switch mengevaluasi ekspresi terhadap beberapa klausa case."
          },
          {
            "type": "fill",
            "q": "Klausa penutup switch jika tidak ada case cocok:\n___:\n  console.log(\"Lainnya\");",
            "code": "___:\n  console.log(\"Lainnya\");",
            "accept": [
              "default"
            ],
            "explain": "default dijalankan jika semua case sebelumnya tidak cocok."
          },
          {
            "type": "arrange",
            "q": "Susun blok switch case:",
            "blocks": [
              "switch (hari) {",
              "  case 1: nama = \"Senin\"; break;",
              "  default: nama = \"Hari lain\";",
              "}"
            ],
            "explain": "Urutan blok switch case."
          },
          {
            "type": "mc",
            "q": "Kata kunci untuk menghentikan evaluasi case selanjutnya dalam switch:",
            "options": [
              "break",
              "return",
              "stop",
              "exit"
            ],
            "a": 0,
            "explain": "break mencegah fallthrough ke case berikutnya."
          },
          {
            "type": "fill",
            "q": "Hentikan case agar tidak fallthrough:\ncase \"A\":\n  poin = 4;\n  ___;",
            "code": "case \"A\":\n  poin = 4;\n  ___;",
            "accept": [
              "break"
            ],
            "explain": "break menghentikan blok switch."
          },
          {
            "type": "mc",
            "q": "Nilai falsy di JS adalah: 0, \"\", null, undefined, NaN, dan...",
            "options": [
              "false",
              "[]",
              "{}",
              "\"0\""
            ],
            "a": 0,
            "explain": "false adalah nilai boolean falsy utama."
          },
          {
            "type": "mc",
            "q": "Nilai falsy di JS adalah: 0, \"\", null, undefined, NaN, dan...",
            "options": [
              "false",
              "[]",
              "{}",
              "\"0\""
            ],
            "a": 0,
            "explain": "false adalah nilai boolean falsy utama."
          },
          {
            "type": "mc",
            "q": "Nilai falsy di JS adalah: 0, \"\", null, undefined, NaN, dan...",
            "options": [
              "false",
              "[]",
              "{}",
              "\"0\""
            ],
            "a": 0,
            "explain": "false adalah nilai boolean falsy utama."
          },
          {
            "type": "mc",
            "q": "Nilai falsy di JS adalah: 0, \"\", null, undefined, NaN, dan...",
            "options": [
              "false",
              "[]",
              "{}",
              "\"0\""
            ],
            "a": 0,
            "explain": "false adalah nilai boolean falsy utama."
          },
          {
            "type": "mc",
            "q": "Nilai falsy di JS adalah: 0, \"\", null, undefined, NaN, dan...",
            "options": [
              "false",
              "[]",
              "{}",
              "\"0\""
            ],
            "a": 0,
            "explain": "false adalah nilai boolean falsy utama."
          }
        ]
      },
      {
        "id": "js-6",
        "level": "Dasar",
        "title": "Fungsi Dasar & Return",
        "exercises": [
          {
            "type": "mc",
            "q": "Kata kunci untuk mengembalikan nilai dari fungsi:",
            "options": [
              "return",
              "send",
              "output",
              "give"
            ],
            "a": 0,
            "explain": "return mengembalikan hasil eksekusi fungsi ke pemanggil."
          },
          {
            "type": "fill",
            "q": "Kembalikan nilai penjumlahan:\nfunction tambah(a, b) {\n  ___ a + b;\n}",
            "code": "function tambah(a, b) {\n  ___ a + b;\n}",
            "accept": [
              "return"
            ],
            "explain": "return a + b."
          },
          {
            "type": "code",
            "q": "Buat fungsi luasPersegi(s) yang mengembalikan luas s * s:",
            "fn": "luasPersegi",
            "solution": "function luasPersegi(s) { return s * s; }",
            "tests": [
              {
                "args": [
                  4
                ],
                "expected": 16
              },
              {
                "args": [
                  5
                ],
                "expected": 25
              }
            ],
            "explain": "s * s menghasilkan luas persegi."
          },
          {
            "type": "arrange",
            "q": "Susun fungsi kuadrat angka:",
            "blocks": [
              "function kuadrat(x) {",
              "  return x * x;",
              "}"
            ],
            "explain": "Fungsi menghitung kuadrat."
          },
          {
            "type": "mc",
            "q": "Nilai bawaan parameter (default parameter) di JS ditulis:",
            "options": [
              "function tes(x = 10)",
              "function tes(x : 10)",
              "function tes(default x 10)",
              "function tes(x || 10)"
            ],
            "a": 0,
            "explain": "ES6 mendukung nilai bawaan langsung di deklarasi parameter."
          },
          {
            "type": "fill",
            "q": "Beri nilai default nama = \"Tamu\":\nfunction sapa(nama = ___) {}",
            "code": "function sapa(nama = ___) {}",
            "accept": [
              "\"Tamu\"",
              "'Tamu'"
            ],
            "explain": "Default parameter."
          },
          {
            "type": "code",
            "q": "Buat fungsi genap(n) yang mengembalikan true jika genap, false jika ganjil:",
            "fn": "genap",
            "solution": "function genap(n) { return n % 2 === 0; }",
            "tests": [
              {
                "args": [
                  4
                ],
                "expected": true
              },
              {
                "args": [
                  7
                ],
                "expected": false
              }
            ],
            "explain": "n % 2 === 0 menguji bilangan genap."
          },
          {
            "type": "mc",
            "q": "Fungsi yang dipanggil tanpa parameter mengembalikan nilai parameter sebagai:",
            "options": [
              "undefined",
              "null",
              "0",
              "NaN"
            ],
            "a": 0,
            "explain": "Parameter tanpa argumen bernilai undefined."
          },
          {
            "type": "fill",
            "q": "Panggil fungsi cetak:\n___();",
            "code": "___();",
            "accept": [
              "cetak"
            ],
            "explain": "Memanggil fungsi dengan nama()"
          },
          {
            "type": "mc",
            "q": "Fungsi yang tidak memiliki pernyataan return akan mengembalikan:",
            "options": [
              "undefined",
              "null",
              "0",
              "false"
            ],
            "a": 0,
            "explain": "Fungsi tanpa return mengembalikan undefined secara implisit."
          }
        ]
      },
      {
        "id": "js-7",
        "level": "Dasar",
        "title": "Array Dasar & Indeks",
        "exercises": [
          {
            "type": "mc",
            "q": "Indeks elemen pertama dalam array JavaScript:",
            "options": [
              "0",
              "1",
              "-1",
              "none"
            ],
            "a": 0,
            "explain": "Array di JavaScript berbasis 0 (zero-indexed)."
          },
          {
            "type": "fill",
            "q": "Akses elemen pertama array buah:\nconst awal = buah[___];",
            "code": "const awal = buah[___];",
            "accept": [
              "0"
            ],
            "explain": "Indeks 0 adalah elemen pertama."
          },
          {
            "type": "mc",
            "q": "Properti untuk mengetahui jumlah elemen dalam array:",
            "options": [
              ".length",
              ".size",
              ".count",
              ".total"
            ],
            "a": 0,
            "explain": "array.length mengembalikan panjang array."
          },
          {
            "type": "fill",
            "q": "Cek panjang array angka:\nconst total = angka.___;",
            "code": "const total = angka.___;",
            "accept": [
              "length"
            ],
            "explain": "array.length."
          },
          {
            "type": "arrange",
            "q": "Susun array nama hari kerja:",
            "blocks": [
              "const hari = [",
              "  \"Senin\", \"Selasa\",",
              "  \"Rabu\", \"Kamis\", \"Jumat\"",
              "];"
            ],
            "explain": "Array literal dibungkus tanda kurung siku []."
          },
          {
            "type": "mc",
            "q": "Metode untuk menambah elemen ke akhir array:",
            "options": [
              ".push()",
              ".pop()",
              ".shift()",
              ".unshift()"
            ],
            "a": 0,
            "explain": "push() menyisipkan elemen ke bagian belakang array."
          },
          {
            "type": "fill",
            "q": "Tambahkan elemen baru ke akhir array:\nitems.___(newItem);",
            "code": "items.___(newItem);",
            "accept": [
              "push"
            ],
            "explain": "array.push()."
          },
          {
            "type": "mc",
            "q": "Metode untuk mengambil dan menghapus elemen terakhir array:",
            "options": [
              ".pop()",
              ".push()",
              ".shift()",
              ".unshift()"
            ],
            "a": 0,
            "explain": "pop() mengeluarkan elemen terakhir."
          },
          {
            "type": "fill",
            "q": "Hapus elemen terakhir:\nconst last = items.___();",
            "code": "const last = items.___();",
            "accept": [
              "pop"
            ],
            "explain": "array.pop()."
          },
          {
            "type": "code",
            "q": "Buat fungsi hitungPanjang(arr) yang mengembalikan arr.length:",
            "fn": "hitungPanjang",
            "solution": "function hitungPanjang(arr) { return arr.length; }",
            "tests": [
              {
                "args": [
                  [
                    1,
                    2,
                    3
                  ]
                ],
                "expected": 3
              },
              {
                "args": [
                  []
                ],
                "expected": 0
              }
            ],
            "explain": "arr.length."
          }
        ]
      },
      {
        "id": "js-8",
        "level": "Dasar",
        "title": "Objek Literal & Properti",
        "exercises": [
          {
            "type": "mc",
            "q": "Sintaks membuat objek literal di JavaScript:",
            "options": [
              "{ nama: \"Budi\", umur: 20 }",
              "[ \"nama\", \"Budi\" ]",
              "( nama = \"Budi\" )",
              "< nama: \"Budi\" >"
            ],
            "a": 0,
            "explain": "Objek literal menggunakan kurung kurawal {}."
          },
          {
            "type": "fill",
            "q": "Ambil properti nama dari objek user dengan dot notation:",
            "code": "const lengkap = user.___;",
            "accept": [
              "nama",
              "name"
            ],
            "explain": "Akses dot notation user.nama."
          },
          {
            "type": "mc",
            "q": "Cara mengakses properti objek menggunakan nama dinamis dari variabel:",
            "options": [
              "user[kunci]",
              "user.kunci",
              "user->kunci",
              "user:kunci"
            ],
            "a": 0,
            "explain": "Bracket notation obj[variabel] membaca properti dinamis."
          },
          {
            "type": "fill",
            "q": "Akses properti dinamis via bracket notation:\nconst val = data[___];",
            "code": "const val = data[___];",
            "accept": [
              "key",
              "kunci",
              "prop"
            ],
            "explain": "Bracket notation."
          },
          {
            "type": "arrange",
            "q": "Susun objek user lengkap:",
            "blocks": [
              "const user = {",
              "  id: 1,",
              "  name: \"Budi\",",
              "  active: true",
              "};"
            ],
            "explain": "Objek pasangan key: value."
          },
          {
            "type": "mc",
            "q": "Kata kunci untuk menghapus properti dari objek:",
            "options": [
              "delete",
              "remove",
              "drop",
              "clear"
            ],
            "a": 0,
            "explain": "delete obj.prop menghapus properti."
          },
          {
            "type": "fill",
            "q": "Hapus properti rahasia:\n___ user.rahasia;",
            "code": "___ user.rahasia;",
            "accept": [
              "delete"
            ],
            "explain": "delete operator."
          },
          {
            "type": "mc",
            "q": "Metode Object.keys(obj) menghasilkan:",
            "options": [
              "Array berisi seluruh nama properti (key) objek",
              "Array seluruh nilai",
              "Jumlah properti",
              "String JSON"
            ],
            "a": 0,
            "explain": "Object.keys() mengembalikan array string key."
          },
          {
            "type": "fill",
            "q": "Lengkapi method Object untuk mengambil daftar kunci milik objek:",
            "code": "const daftar = Object.___(data);",
            "accept": [
              "keys"
            ],
            "explain": "Object.keys(obj)."
          },
          {
            "type": "code",
            "q": "Buat fungsi getUsia(obj) yang mengembalikan obj.usia:",
            "fn": "getUsia",
            "solution": "function getUsia(obj) { return obj.usia; }",
            "tests": [
              {
                "args": [
                  {
                    "usia": 25
                  }
                ],
                "expected": 25
              },
              {
                "args": [
                  {
                    "usia": 17
                  }
                ],
                "expected": 17
              }
            ],
            "explain": "Jawaban yang tepat adalah obj.usia sesuai konsep Objek Literal & Properti di JavaScript."
          }
        ]
      },
      {
        "id": "js-9",
        "level": "Dasar",
        "title": "Perulangan For & While",
        "exercises": [
          {
            "type": "mc",
            "q": "Loop standar untuk mengulang sejumlah iterasi tertentu:",
            "options": [
              "for (let i = 0; i < n; i++)",
              "repeat (n)",
              "loop (i to n)",
              "each (n)"
            ],
            "a": 0,
            "explain": "for loop 3 bagian: inisialisasi, kondisi, increment."
          },
          {
            "type": "fill",
            "q": "Lengkapi for loop:\nfor (let i = 0; i < 5; i___) {}",
            "code": "for (let i = 0; i < 5; i___) {}",
            "accept": [
              "++",
              "i++",
              "+= 1",
              "+=1"
            ],
            "explain": "i++ menambah nilai 1 tiap iterasi."
          },
          {
            "type": "arrange",
            "q": "Susun for loop mencetak 0 sampai 2:",
            "blocks": [
              "for (let i = 0; i < 3; i++) {",
              "  console.log(i);",
              "}"
            ],
            "explain": "for loop standar."
          },
          {
            "type": "mc",
            "q": "Loop yang berjalan selama suatu kondisi bernilai true:",
            "options": [
              "while (kondisi)",
              "when (kondisi)",
              "loopIf (kondisi)",
              "until (kondisi)"
            ],
            "a": 0,
            "explain": "while (kondisi) mengevaluasi kondisi sebelum tiap iterasi."
          },
          {
            "type": "fill",
            "q": "Lengkapi while loop:\n___ (antrean.length > 0) {\n  proses();\n}",
            "code": "___ (antrean.length > 0) {\n  proses();\n}",
            "accept": [
              "while"
            ],
            "explain": "while loop."
          },
          {
            "type": "mc",
            "q": "Perbedaan do-while dibanding while biasa:",
            "options": [
              "do-while pasti dieksekusi minimal 1 kali",
              "do-while lebih lambat",
              "do-while tidak bisa berhenti",
              "Tidak ada perbedaan"
            ],
            "a": 0,
            "explain": "do-while mengevaluasi kondisi di akhir putaran iterasi."
          },
          {
            "type": "mc",
            "q": "Kata kunci untuk melompat langsung ke iterasi berikutnya dalam loop:",
            "options": [
              "continue",
              "break",
              "skip",
              "pass"
            ],
            "a": 0,
            "explain": "continue menghentikan iterasi saat ini dan lanjut ke berikutnya."
          },
          {
            "type": "fill",
            "q": "Lewati iterasi saat ini:\nif (skip) ___;",
            "code": "if (skip) ___;",
            "accept": [
              "continue"
            ],
            "explain": "Jawaban yang tepat adalah continue sesuai konsep Perulangan For & While di JavaScript."
          },
          {
            "type": "mc",
            "q": "Loop for...of digunakan untuk iterasi:",
            "options": [
              "Nilai dari iterable seperti Array dan String",
              "Key dari objek saja",
              "Hanya angka",
              "File lokal"
            ],
            "a": 0,
            "explain": "for (const item of array) mengiterasi nilai elemen."
          },
          {
            "type": "fill",
            "q": "Loop tiap item array:\nfor (const item ___ daftar) {}",
            "code": "for (const item ___ daftar) {}",
            "accept": [
              "of"
            ],
            "explain": "for...of mengiterasi elemen koleksi."
          }
        ]
      },
      {
        "id": "js-10",
        "level": "Dasar",
        "title": "Review Fondasi JS Dasar",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada JavaScript (Review Fondasi JS Dasar), konsep atau sintaks yang berfungsi untuk memilih deklarasi variabel imutabel vs yang boleh di-reassign adalah",
            "options": [
              "new Promise((resolve, reject))",
              "event.preventDefault()",
              "const vs let",
              "Getter & Setter (get/set)"
            ],
            "a": 2,
            "explain": "const vs let digunakan untuk memilih deklarasi variabel imutabel vs yang boleh di-reassign."
          },
          {
            "type": "mc",
            "q": "Pada JavaScript (Review Fondasi JS Dasar), konsep atau sintaks yang berfungsi untuk membandingkan nilai sekaligus tipe data tanpa konversi implisit adalah",
            "options": [
              "static Method",
              "fetch() + res.ok",
              "IndexedDB",
              "=== (Strict Equality)"
            ],
            "a": 3,
            "explain": "=== (Strict Equality) digunakan untuk membandingkan nilai sekaligus tipe data tanpa konversi implisit."
          },
          {
            "type": "mc",
            "q": "Pada JavaScript (Review Fondasi JS Dasar), konsep atau sintaks yang berfungsi untuk menyisipkan ekspresi variabel ke dalam string secara ringkas adalah",
            "options": [
              "Template Literal (`${x}`)",
              "sessionStorage",
              "Barrel File (index.js)",
              "new Proxy(target, handler)"
            ],
            "a": 0,
            "explain": "Template Literal (`${x}`) digunakan untuk menyisipkan ekspresi variabel ke dalam string secara ringkas."
          },
          {
            "type": "mc",
            "q": "Pada JavaScript (Review Fondasi JS Dasar), konsep atau sintaks yang berfungsi untuk memberi nilai cadangan hanya jika sisi kiri null atau undefined adalah",
            "options": [
              "yield*",
              "Short-Circuit (??)",
              "postMessage() & onmessage",
              "new Promise((resolve, reject))"
            ],
            "a": 1,
            "explain": "Short-Circuit (??) digunakan untuk memberi nilai cadangan hanya jika sisi kiri null atau undefined."
          },
          {
            "type": "mc",
            "q": "Pada JavaScript (Review Fondasi JS Dasar), konsep atau sintaks yang berfungsi untuk mengakses properti objek bersarang secara aman tanpa TypeError adalah",
            "options": [
              "Template Literal (`${x}`)",
              "Rest Parameter (...args)",
              "Optional Chaining (?.)",
              "addEventListener()"
            ],
            "a": 2,
            "explain": "Optional Chaining (?.) digunakan untuk mengakses properti objek bersarang secara aman tanpa TypeError."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode JavaScript berikut agar dapat memilih deklarasi variabel imutabel vs yang boleh di-reassign:",
            "code": "___ PI = 3.14159;",
            "accept": [
              "const"
            ],
            "explain": "Gunakan const untuk memilih deklarasi variabel imutabel vs yang boleh di-reassign."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode JavaScript berikut agar dapat membandingkan nilai sekaligus tipe data tanpa konversi implisit:",
            "code": "if (a ___ b) { return true; }",
            "accept": [
              "==="
            ],
            "explain": "Gunakan === untuk membandingkan nilai sekaligus tipe data tanpa konversi implisit."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode JavaScript berikut agar dapat menyisipkan ekspresi variabel ke dalam string secara ringkas:",
            "code": "const msg = `Halo ${___}`;",
            "accept": [
              "nama"
            ],
            "explain": "Gunakan nama untuk menyisipkan ekspresi variabel ke dalam string secara ringkas."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode JavaScript berikut agar dapat memberi nilai cadangan hanya jika sisi kiri null atau undefined:",
            "code": "const nama = input ___ \"Tamu\";",
            "accept": [
              "??"
            ],
            "explain": "Gunakan ?? untuk memberi nilai cadangan hanya jika sisi kiri null atau undefined."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Optional Chaining (?.)` dalam topik Review Fondasi JS Dasar (JavaScript)?",
            "options": [
              "menyelaraskan pembaruan animasi visual tepat sebelum browser menggambar frame berikutnya",
              "penyimpanan key-value sementara yang otomatis terhapus saat tab browser ditutup",
              "mengakses properti objek bersarang secara aman tanpa TypeError",
              "menggabungkan ekspor dari beberapa modul dalam satu folder ke satu titik masuk"
            ],
            "a": 2,
            "explain": "Optional Chaining (?.) berperan untuk mengakses properti objek bersarang secara aman tanpa TypeError."
          }
        ]
      },
      {
        "id": "js-11",
        "level": "Menengah",
        "title": "Array & Object",
        "exercises": [
          {
            "type": "mc",
            "q": "Cara mengakses property name dari objek user:",
            "options": [
              "user->name",
              "user.name",
              "user:name",
              "user#name"
            ],
            "a": 1,
            "explain": "Notasi titik (atau bracket user[\"name\"])."
          },
          {
            "type": "code",
            "q": "Buat gandakanSemua(arr) → setiap elemen dikali 2 (pakai map):",
            "fn": "gandakanSemua",
            "starter": "function gandakanSemua(arr) {\n  \n}",
            "solution": "function gandakanSemua(arr) { return arr.map(x => x * 2); }",
            "tests": [
              {
                "args": [
                  [
                    1,
                    2,
                    3
                  ]
                ],
                "expected": [
                  2,
                  4,
                  6
                ]
              },
              {
                "args": [
                  [
                    0,
                    -1
                  ]
                ],
                "expected": [
                  0,
                  -2
                ]
              },
              {
                "args": [
                  []
                ],
                "expected": []
              }
            ],
            "explain": "return arr.map(x => x * 2);"
          },
          {
            "type": "fill",
            "q": "Hitung jumlah elemen array fruits:",
            "code": "const fruits = ['apel', 'mangga'];\nconst jumlah = fruits.___;",
            "accept": [
              "length"
            ],
            "explain": ".length = jumlah elemen array."
          },
          {
            "type": "code",
            "q": "Buat saringPanjang(arr) → hanya nama dengan panjang > 3 (pakai filter):",
            "fn": "saringPanjang",
            "starter": "function saringPanjang(arr) {\n  \n}",
            "solution": "function saringPanjang(arr) { return arr.filter(n => n.length > 3); }",
            "tests": [
              {
                "args": [
                  [
                    "bi",
                    "budi",
                    "ayu",
                    "cis"
                  ]
                ],
                "expected": [
                  "budi"
                ]
              },
              {
                "args": [
                  [
                    "ab",
                    "cd"
                  ]
                ],
                "expected": []
              }
            ],
            "explain": "return arr.filter(n => n.length > 3);"
          },
          {
            "type": "mc",
            "q": "Menambah elemen di AKHIR array:",
            "options": [
              "arr.push(x)",
              "arr.shift(x)",
              "arr.unshift(x)",
              "arr.first(x)"
            ],
            "a": 0,
            "explain": "push menambah di ujung; unshift di depan."
          },
          {
            "type": "mc",
            "q": "Metode array untuk mengubah tiap elemen jadi elemen baru (transformasi):",
            "options": [
              ".map()",
              ".filter()",
              ".reduce()",
              ".find()"
            ],
            "a": 0,
            "explain": "map() menghasilkan array baru hasil pemetaan fungsi."
          },
          {
            "type": "fill",
            "q": "Kalikan tiap elemen array dengan 2:\nconst ganda = angka.map((n) => n ___ 2);",
            "code": "const ganda = angka.map((n) => n ___ 2);",
            "accept": [
              "*"
            ],
            "explain": "n * 2 di dalam callback map."
          },
          {
            "type": "arrange",
            "q": "Susun pemetaan array dengan map:",
            "blocks": [
              "const hasil = [1, 2, 3].map((x) => {",
              "  return x * 10;",
              "});"
            ],
            "explain": "map callback."
          },
          {
            "type": "mc",
            "q": "Metode array untuk menyaring elemen berdasarkan kondisi true/false:",
            "options": [
              ".filter()",
              ".map()",
              ".reduce()",
              ".slice()"
            ],
            "a": 0,
            "explain": "filter() mengembalikan array berisi elemen yang lolos kondisi."
          },
          {
            "type": "code",
            "q": "Buat fungsi cariPositif(arr) yang memfilter angka > 0:",
            "fn": "cariPositif",
            "solution": "function cariPositif(arr) { return arr.filter((x) => x > 0); }",
            "tests": [
              {
                "args": [
                  [
                    -1,
                    2,
                    -3,
                    4
                  ]
                ],
                "expected": [
                  2,
                  4
                ]
              }
            ],
            "explain": "filter(x => x > 0)."
          }
        ]
      },
      {
        "id": "js-12",
        "level": "Menengah",
        "title": "Kondisi & Loop",
        "exercises": [
          {
            "type": "mc",
            "q": "Pernyataan untuk memeriksa kesetaraan nilai DAN tipe:",
            "options": [
              "==",
              "===",
              "=",
              "=>"
            ],
            "a": 1,
            "explain": "=== strict: tidak melakukan konversi tipe."
          },
          {
            "type": "fill",
            "q": "Lengkapi perulangan 1 sampai 5:",
            "code": "for (let i = 1; i ___ 5; i++) {}",
            "accept": [
              "<=",
              "=<"
            ],
            "explain": "i <= 5 mencakup 5."
          },
          {
            "type": "mc",
            "q": "Keluaran dari if (0) { ... } else { ... }:",
            "options": [
              "if dijalankan",
              "else dijalankan (0 falsy)",
              "error",
              "dua-duanya"
            ],
            "a": 1,
            "explain": "0 adalah falsy → blok else yang jalan."
          },
          {
            "type": "code",
            "q": "Buat hitungMundur(n) → array [n, n-1, ..., 1] (pakai for):",
            "fn": "hitungMundur",
            "starter": "function hitungMundur(n) {\n  \n}",
            "solution": "function hitungMundur(n) { const out = []; for (let i = n; i >= 1; i--) out.push(i); return out; }",
            "tests": [
              {
                "args": [
                  3
                ],
                "expected": [
                  3,
                  2,
                  1
                ]
              },
              {
                "args": [
                  1
                ],
                "expected": [
                  1
                ]
              }
            ],
            "explain": "Loop mundur dari n ke 1, dorong ke array."
          },
          {
            "type": "fill",
            "q": "Hentikan loop lebih awal memakai:",
            "code": "for (...) { if (stop) ___; }",
            "accept": [
              "break"
            ],
            "explain": "break menghentikan loop; continue lewati iterasi."
          },
          {
            "type": "mc",
            "q": "Metode array untuk mereduksi seluruh elemen jadi satu nilai akumulasi tunggal:",
            "options": [
              ".reduce()",
              ".map()",
              ".filter()",
              ".concat()"
            ],
            "a": 0,
            "explain": "reduce((acc, curr) => acc + curr, init) menghasilkan nilai tunggal."
          },
          {
            "type": "fill",
            "q": "Hitung total penjumlahan array dengan reduce:\nconst sum = arr.reduce((acc, n) => acc + n, ___);",
            "code": "const sum = arr.reduce((acc, n) => acc + n, ___);",
            "accept": [
              "0"
            ],
            "explain": "Nilai awal accumulator adalah 0."
          },
          {
            "type": "arrange",
            "q": "Susun reduce akumulasi total:",
            "blocks": [
              "const total = [10, 20].reduce((acc, val) => {",
              "  return acc + val;",
              "}, 0);"
            ],
            "explain": "Jawaban yang tepat adalah reduce sesuai konsep Kondisi & Loop di JavaScript."
          },
          {
            "type": "mc",
            "q": "Destructuring objek const { nama, umur } = user bertujuan untuk:",
            "options": [
              "Mengekstrak properti objek ke variabel lokal secara ringkas",
              "Menghapus properti objek",
              "Menggandakan objek",
              "Mengunci objek"
            ],
            "a": 0,
            "explain": "Destructuring menyederhanakan ekstraksi properti."
          },
          {
            "type": "fill",
            "q": "Destruktur properti id dari objek user:\nconst { ___ } = user;",
            "code": "const { ___ } = user;",
            "accept": [
              "id"
            ],
            "explain": "Destructuring { id }."
          }
        ]
      },
      {
        "id": "js-13",
        "level": "Menengah",
        "title": "Array Methods Modern",
        "exercises": [
          {
            "type": "mc",
            "q": "Metode array .find() di JavaScript berfungsi untuk:",
            "options": [
              "Operasi manipulasi data .find() pada array",
              "Menghapus database",
              "Membuat file baru",
              "Menutup browser"
            ],
            "a": 0,
            "explain": ".find() adalah metode bawaan Array prototype."
          },
          {
            "type": "mc",
            "q": "Metode array .some() di JavaScript berfungsi untuk:",
            "options": [
              "Operasi manipulasi data .some() pada array",
              "Menghapus database",
              "Membuat file baru",
              "Menutup browser"
            ],
            "a": 0,
            "explain": ".some() adalah metode bawaan Array prototype."
          },
          {
            "type": "mc",
            "q": "Metode array .every() di JavaScript berfungsi untuk:",
            "options": [
              "Operasi manipulasi data .every() pada array",
              "Menghapus database",
              "Membuat file baru",
              "Menutup browser"
            ],
            "a": 0,
            "explain": ".every() adalah metode bawaan Array prototype."
          },
          {
            "type": "mc",
            "q": "Metode array .includes() di JavaScript berfungsi untuk:",
            "options": [
              "Operasi manipulasi data .includes() pada array",
              "Menghapus database",
              "Membuat file baru",
              "Menutup browser"
            ],
            "a": 0,
            "explain": ".includes() adalah metode bawaan Array prototype."
          },
          {
            "type": "mc",
            "q": "Metode array .indexOf() di JavaScript berfungsi untuk:",
            "options": [
              "Operasi manipulasi data .indexOf() pada array",
              "Menghapus database",
              "Membuat file baru",
              "Menutup browser"
            ],
            "a": 0,
            "explain": ".indexOf() adalah metode bawaan Array prototype."
          },
          {
            "type": "mc",
            "q": "Metode array .flat() di JavaScript berfungsi untuk:",
            "options": [
              "Operasi manipulasi data .flat() pada array",
              "Menghapus database",
              "Membuat file baru",
              "Menutup browser"
            ],
            "a": 0,
            "explain": ".flat() adalah metode bawaan Array prototype."
          },
          {
            "type": "mc",
            "q": "Metode array .slice() di JavaScript berfungsi untuk:",
            "options": [
              "Operasi manipulasi data .slice() pada array",
              "Menghapus database",
              "Membuat file baru",
              "Menutup browser"
            ],
            "a": 0,
            "explain": ".slice() adalah metode bawaan Array prototype."
          },
          {
            "type": "mc",
            "q": "Metode array .splice() di JavaScript berfungsi untuk:",
            "options": [
              "Operasi manipulasi data .splice() pada array",
              "Menghapus database",
              "Membuat file baru",
              "Menutup browser"
            ],
            "a": 0,
            "explain": ".splice() adalah metode bawaan Array prototype."
          },
          {
            "type": "mc",
            "q": "Metode array .sort() di JavaScript berfungsi untuk:",
            "options": [
              "Operasi manipulasi data .sort() pada array",
              "Menghapus database",
              "Membuat file baru",
              "Menutup browser"
            ],
            "a": 0,
            "explain": ".sort() adalah metode bawaan Array prototype."
          },
          {
            "type": "mc",
            "q": "Metode array .reverse() di JavaScript berfungsi untuk:",
            "options": [
              "Operasi manipulasi data .reverse() pada array",
              "Menghapus database",
              "Membuat file baru",
              "Menutup browser"
            ],
            "a": 0,
            "explain": ".reverse() adalah metode bawaan Array prototype."
          }
        ]
      },
      {
        "id": "js-14",
        "level": "Menengah",
        "title": "Spread & Rest Operator",
        "exercises": [
          {
            "type": "mc",
            "q": "Operator tiga titik (...) di JavaScript dapat berfungsi sebagai:",
            "options": [
              "Spread operator (menyebar) atau Rest parameter (mengumpulkan)",
              "Operator komentar",
              "Operator pointer memori",
              "Operator pembagi"
            ],
            "a": 0,
            "explain": "... berfungsi sebagai spread atau rest tergantung konteksnya."
          },
          {
            "type": "mc",
            "q": "Operator tiga titik (...) di JavaScript dapat berfungsi sebagai:",
            "options": [
              "Spread operator (menyebar) atau Rest parameter (mengumpulkan)",
              "Operator komentar",
              "Operator pointer memori",
              "Operator pembagi"
            ],
            "a": 0,
            "explain": "... berfungsi sebagai spread atau rest tergantung konteksnya."
          },
          {
            "type": "mc",
            "q": "Operator tiga titik (...) di JavaScript dapat berfungsi sebagai:",
            "options": [
              "Spread operator (menyebar) atau Rest parameter (mengumpulkan)",
              "Operator komentar",
              "Operator pointer memori",
              "Operator pembagi"
            ],
            "a": 0,
            "explain": "... berfungsi sebagai spread atau rest tergantung konteksnya."
          },
          {
            "type": "mc",
            "q": "Operator tiga titik (...) di JavaScript dapat berfungsi sebagai:",
            "options": [
              "Spread operator (menyebar) atau Rest parameter (mengumpulkan)",
              "Operator komentar",
              "Operator pointer memori",
              "Operator pembagi"
            ],
            "a": 0,
            "explain": "... berfungsi sebagai spread atau rest tergantung konteksnya."
          },
          {
            "type": "mc",
            "q": "Operator tiga titik (...) di JavaScript dapat berfungsi sebagai:",
            "options": [
              "Spread operator (menyebar) atau Rest parameter (mengumpulkan)",
              "Operator komentar",
              "Operator pointer memori",
              "Operator pembagi"
            ],
            "a": 0,
            "explain": "... berfungsi sebagai spread atau rest tergantung konteksnya."
          },
          {
            "type": "mc",
            "q": "Operator tiga titik (...) di JavaScript dapat berfungsi sebagai:",
            "options": [
              "Spread operator (menyebar) atau Rest parameter (mengumpulkan)",
              "Operator komentar",
              "Operator pointer memori",
              "Operator pembagi"
            ],
            "a": 0,
            "explain": "... berfungsi sebagai spread atau rest tergantung konteksnya."
          },
          {
            "type": "mc",
            "q": "Operator tiga titik (...) di JavaScript dapat berfungsi sebagai:",
            "options": [
              "Spread operator (menyebar) atau Rest parameter (mengumpulkan)",
              "Operator komentar",
              "Operator pointer memori",
              "Operator pembagi"
            ],
            "a": 0,
            "explain": "... berfungsi sebagai spread atau rest tergantung konteksnya."
          },
          {
            "type": "mc",
            "q": "Operator tiga titik (...) di JavaScript dapat berfungsi sebagai:",
            "options": [
              "Spread operator (menyebar) atau Rest parameter (mengumpulkan)",
              "Operator komentar",
              "Operator pointer memori",
              "Operator pembagi"
            ],
            "a": 0,
            "explain": "... berfungsi sebagai spread atau rest tergantung konteksnya."
          },
          {
            "type": "mc",
            "q": "Operator tiga titik (...) di JavaScript dapat berfungsi sebagai:",
            "options": [
              "Spread operator (menyebar) atau Rest parameter (mengumpulkan)",
              "Operator komentar",
              "Operator pointer memori",
              "Operator pembagi"
            ],
            "a": 0,
            "explain": "... berfungsi sebagai spread atau rest tergantung konteksnya."
          },
          {
            "type": "mc",
            "q": "Operator tiga titik (...) di JavaScript dapat berfungsi sebagai:",
            "options": [
              "Spread operator (menyebar) atau Rest parameter (mengumpulkan)",
              "Operator komentar",
              "Operator pointer memori",
              "Operator pembagi"
            ],
            "a": 0,
            "explain": "... berfungsi sebagai spread atau rest tergantung konteksnya."
          }
        ]
      },
      {
        "id": "js-15",
        "level": "Menengah",
        "title": "Arrow Functions",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada JavaScript (Arrow Functions), konsep atau sintaks yang berfungsi untuk mengembalikan nilai langsung pada arrow function satu baris tanpa kata kunci return adalah",
            "options": [
              "function* & yield",
              "Implicit Return",
              "get / set Trap",
              "Isolasi DOM Worker"
            ],
            "a": 1,
            "explain": "Implicit Return digunakan untuk mengembalikan nilai langsung pada arrow function satu baris tanpa kata kunci return."
          },
          {
            "type": "mc",
            "q": "Pada JavaScript (Arrow Functions), konsep atau sintaks yang berfungsi untuk mewarisi konteks this dari lingkup luar di mana arrow function didefinisikan adalah",
            "options": [
              "worker.terminate()",
              "Implicit Return",
              "Lexical this",
              "Promise.all()"
            ],
            "a": 2,
            "explain": "Lexical this digunakan untuk mewarisi konteks this dari lingkup luar di mana arrow function didefinisikan."
          },
          {
            "type": "mc",
            "q": "Pada JavaScript (Arrow Functions), konsep atau sintaks yang berfungsi untuk membungkus objek dengan tanda kurung agar tidak dianggap blok fungsi adalah",
            "options": [
              "async / await",
              "Event Delegation",
              "Call Stack",
              "Objek Literal Return ({})"
            ],
            "a": 3,
            "explain": "Objek Literal Return ({}) digunakan untuk membungkus objek dengan tanda kurung agar tidak dianggap blok fungsi."
          },
          {
            "type": "mc",
            "q": "Pada JavaScript (Arrow Functions), konsep atau sintaks yang berfungsi untuk menetapkan nilai bawaan parameter fungsi saat argumen tidak dikirim adalah",
            "options": [
              "Default Parameter",
              "Getter & Setter (get/set)",
              "AbortController",
              "Cache Storage API"
            ],
            "a": 0,
            "explain": "Default Parameter digunakan untuk menetapkan nilai bawaan parameter fungsi saat argumen tidak dikirim."
          },
          {
            "type": "mc",
            "q": "Pada JavaScript (Arrow Functions), konsep atau sintaks yang berfungsi untuk mengumpulkan jumlah argumen tak terbatas menjadi sebuah array adalah",
            "options": [
              "IndexedDB",
              "Rest Parameter (...args)",
              "import.meta.url",
              "Reflect API"
            ],
            "a": 1,
            "explain": "Rest Parameter (...args) digunakan untuk mengumpulkan jumlah argumen tak terbatas menjadi sebuah array."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode JavaScript berikut agar dapat mengembalikan nilai langsung pada arrow function satu baris tanpa kata kunci return:",
            "code": "const kali = (a, b) ___ a * b;",
            "accept": [
              "=>"
            ],
            "explain": "Gunakan => untuk mengembalikan nilai langsung pada arrow function satu baris tanpa kata kunci return."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Lexical this` dalam topik Arrow Functions (JavaScript)?",
            "options": [
              "struktur LIFO tempat frame fungsi JavaScript sinkron dieksekusi satu per satu",
              "membaca respons HTTP besar secara bertahap per potongan byte (ReadableStream)",
              "mewarisi konteks this dari lingkup luar di mana arrow function didefinisikan",
              "meminta browser melindungi data lokal dari penghapusan otomatis saat memori penuh"
            ],
            "a": 2,
            "explain": "Lexical this berperan untuk mewarisi konteks this dari lingkup luar di mana arrow function didefinisikan."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode JavaScript berikut agar dapat membungkus objek dengan tanda kurung agar tidak dianggap blok fungsi:",
            "code": "const buat = (id) => ___({ id });",
            "accept": [
              ""
            ],
            "explain": "Gunakan  untuk membungkus objek dengan tanda kurung agar tidak dianggap blok fungsi."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode JavaScript berikut agar dapat menetapkan nilai bawaan parameter fungsi saat argumen tidak dikirim:",
            "code": "const sapa = (nama ___ \"Teman\") => nama;",
            "accept": [
              "="
            ],
            "explain": "Gunakan = untuk menetapkan nilai bawaan parameter fungsi saat argumen tidak dikirim."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode JavaScript berikut agar dapat mengumpulkan jumlah argumen tak terbatas menjadi sebuah array:",
            "code": "const jumlah = (___nums) => nums.length;",
            "accept": [
              "..."
            ],
            "explain": "Gunakan ... untuk mengumpulkan jumlah argumen tak terbatas menjadi sebuah array."
          }
        ]
      },
      {
        "id": "js-16",
        "level": "Menengah",
        "title": "Template Literals & String Modern",
        "exercises": [
          {
            "type": "mc",
            "q": "Karakter backtick (`) pada Template Literal JS #1 memungkinkan:",
            "options": [
              "Interpolasi ekspresi ${{nilai}} dan string multi-baris",
              "Komentar kode",
              "Mengubah string jadi number",
              "Mengunci variabel"
            ],
            "a": 0,
            "explain": "Template literal mendukung multi-line dan string interpolation ${}."
          },
          {
            "type": "mc",
            "q": "Karakter backtick (`) pada Template Literal JS #2 memungkinkan:",
            "options": [
              "Interpolasi ekspresi ${{nilai}} dan string multi-baris",
              "Komentar kode",
              "Mengubah string jadi number",
              "Mengunci variabel"
            ],
            "a": 0,
            "explain": "Template literal mendukung multi-line dan string interpolation ${}."
          },
          {
            "type": "mc",
            "q": "Karakter backtick (`) pada Template Literal JS #3 memungkinkan:",
            "options": [
              "Interpolasi ekspresi ${{nilai}} dan string multi-baris",
              "Komentar kode",
              "Mengubah string jadi number",
              "Mengunci variabel"
            ],
            "a": 0,
            "explain": "Template literal mendukung multi-line dan string interpolation ${}."
          },
          {
            "type": "mc",
            "q": "Karakter backtick (`) pada Template Literal JS #4 memungkinkan:",
            "options": [
              "Interpolasi ekspresi ${{nilai}} dan string multi-baris",
              "Komentar kode",
              "Mengubah string jadi number",
              "Mengunci variabel"
            ],
            "a": 0,
            "explain": "Template literal mendukung multi-line dan string interpolation ${}."
          },
          {
            "type": "mc",
            "q": "Karakter backtick (`) pada Template Literal JS #5 memungkinkan:",
            "options": [
              "Interpolasi ekspresi ${{nilai}} dan string multi-baris",
              "Komentar kode",
              "Mengubah string jadi number",
              "Mengunci variabel"
            ],
            "a": 0,
            "explain": "Template literal mendukung multi-line dan string interpolation ${}."
          },
          {
            "type": "mc",
            "q": "Karakter backtick (`) pada Template Literal JS #6 memungkinkan:",
            "options": [
              "Interpolasi ekspresi ${{nilai}} dan string multi-baris",
              "Komentar kode",
              "Mengubah string jadi number",
              "Mengunci variabel"
            ],
            "a": 0,
            "explain": "Template literal mendukung multi-line dan string interpolation ${}."
          },
          {
            "type": "mc",
            "q": "Karakter backtick (`) pada Template Literal JS #7 memungkinkan:",
            "options": [
              "Interpolasi ekspresi ${{nilai}} dan string multi-baris",
              "Komentar kode",
              "Mengubah string jadi number",
              "Mengunci variabel"
            ],
            "a": 0,
            "explain": "Template literal mendukung multi-line dan string interpolation ${}."
          },
          {
            "type": "mc",
            "q": "Karakter backtick (`) pada Template Literal JS #8 memungkinkan:",
            "options": [
              "Interpolasi ekspresi ${{nilai}} dan string multi-baris",
              "Komentar kode",
              "Mengubah string jadi number",
              "Mengunci variabel"
            ],
            "a": 0,
            "explain": "Template literal mendukung multi-line dan string interpolation ${}."
          },
          {
            "type": "mc",
            "q": "Karakter backtick (`) pada Template Literal JS #9 memungkinkan:",
            "options": [
              "Interpolasi ekspresi ${{nilai}} dan string multi-baris",
              "Komentar kode",
              "Mengubah string jadi number",
              "Mengunci variabel"
            ],
            "a": 0,
            "explain": "Template literal mendukung multi-line dan string interpolation ${}."
          },
          {
            "type": "mc",
            "q": "Karakter backtick (`) pada Template Literal JS #10 memungkinkan:",
            "options": [
              "Interpolasi ekspresi ${{nilai}} dan string multi-baris",
              "Komentar kode",
              "Mengubah string jadi number",
              "Mengunci variabel"
            ],
            "a": 0,
            "explain": "Template literal mendukung multi-line dan string interpolation ${}."
          }
        ]
      },
      {
        "id": "js-17",
        "level": "Menengah",
        "title": "Scope & Closures",
        "exercises": [
          {
            "type": "mc",
            "q": "Konsep Closure di JavaScript #1 adalah:",
            "options": [
              "Fungsi yang mengingat dan mempertahankan akses ke variabel lexical scope-nya bahkan saat dieksekusi di luar",
              "Error saat variabel tidak ada",
              "Fungsi tanpa return",
              "Loop tanpa henti"
            ],
            "a": 0,
            "explain": "Closure mempertahankan akses ke lingkungan leksikal tempat ia diciptakan."
          },
          {
            "type": "mc",
            "q": "Konsep Closure di JavaScript #2 adalah:",
            "options": [
              "Fungsi yang mengingat dan mempertahankan akses ke variabel lexical scope-nya bahkan saat dieksekusi di luar",
              "Error saat variabel tidak ada",
              "Fungsi tanpa return",
              "Loop tanpa henti"
            ],
            "a": 0,
            "explain": "Closure mempertahankan akses ke lingkungan leksikal tempat ia diciptakan."
          },
          {
            "type": "mc",
            "q": "Konsep Closure di JavaScript #3 adalah:",
            "options": [
              "Fungsi yang mengingat dan mempertahankan akses ke variabel lexical scope-nya bahkan saat dieksekusi di luar",
              "Error saat variabel tidak ada",
              "Fungsi tanpa return",
              "Loop tanpa henti"
            ],
            "a": 0,
            "explain": "Closure mempertahankan akses ke lingkungan leksikal tempat ia diciptakan."
          },
          {
            "type": "mc",
            "q": "Konsep Closure di JavaScript #4 adalah:",
            "options": [
              "Fungsi yang mengingat dan mempertahankan akses ke variabel lexical scope-nya bahkan saat dieksekusi di luar",
              "Error saat variabel tidak ada",
              "Fungsi tanpa return",
              "Loop tanpa henti"
            ],
            "a": 0,
            "explain": "Closure mempertahankan akses ke lingkungan leksikal tempat ia diciptakan."
          },
          {
            "type": "mc",
            "q": "Konsep Closure di JavaScript #5 adalah:",
            "options": [
              "Fungsi yang mengingat dan mempertahankan akses ke variabel lexical scope-nya bahkan saat dieksekusi di luar",
              "Error saat variabel tidak ada",
              "Fungsi tanpa return",
              "Loop tanpa henti"
            ],
            "a": 0,
            "explain": "Closure mempertahankan akses ke lingkungan leksikal tempat ia diciptakan."
          },
          {
            "type": "mc",
            "q": "Konsep Closure di JavaScript #6 adalah:",
            "options": [
              "Fungsi yang mengingat dan mempertahankan akses ke variabel lexical scope-nya bahkan saat dieksekusi di luar",
              "Error saat variabel tidak ada",
              "Fungsi tanpa return",
              "Loop tanpa henti"
            ],
            "a": 0,
            "explain": "Closure mempertahankan akses ke lingkungan leksikal tempat ia diciptakan."
          },
          {
            "type": "mc",
            "q": "Konsep Closure di JavaScript #7 adalah:",
            "options": [
              "Fungsi yang mengingat dan mempertahankan akses ke variabel lexical scope-nya bahkan saat dieksekusi di luar",
              "Error saat variabel tidak ada",
              "Fungsi tanpa return",
              "Loop tanpa henti"
            ],
            "a": 0,
            "explain": "Closure mempertahankan akses ke lingkungan leksikal tempat ia diciptakan."
          },
          {
            "type": "mc",
            "q": "Konsep Closure di JavaScript #8 adalah:",
            "options": [
              "Fungsi yang mengingat dan mempertahankan akses ke variabel lexical scope-nya bahkan saat dieksekusi di luar",
              "Error saat variabel tidak ada",
              "Fungsi tanpa return",
              "Loop tanpa henti"
            ],
            "a": 0,
            "explain": "Closure mempertahankan akses ke lingkungan leksikal tempat ia diciptakan."
          },
          {
            "type": "mc",
            "q": "Konsep Closure di JavaScript #9 adalah:",
            "options": [
              "Fungsi yang mengingat dan mempertahankan akses ke variabel lexical scope-nya bahkan saat dieksekusi di luar",
              "Error saat variabel tidak ada",
              "Fungsi tanpa return",
              "Loop tanpa henti"
            ],
            "a": 0,
            "explain": "Closure mempertahankan akses ke lingkungan leksikal tempat ia diciptakan."
          },
          {
            "type": "mc",
            "q": "Konsep Closure di JavaScript #10 adalah:",
            "options": [
              "Fungsi yang mengingat dan mempertahankan akses ke variabel lexical scope-nya bahkan saat dieksekusi di luar",
              "Error saat variabel tidak ada",
              "Fungsi tanpa return",
              "Loop tanpa henti"
            ],
            "a": 0,
            "explain": "Closure mempertahankan akses ke lingkungan leksikal tempat ia diciptakan."
          }
        ]
      },
      {
        "id": "js-18",
        "level": "Menengah",
        "title": "Promise & Asynchronous",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada JavaScript (Promise & Asynchronous), konsep atau sintaks yang berfungsi untuk membungkus operasi asinkron agar menghasilkan nilai sukses atau galat di masa depan adalah",
            "options": [
              "Event Delegation",
              "Call Stack",
              "new Promise((resolve, reject))",
              "res.body.getReader()"
            ],
            "a": 2,
            "explain": "new Promise((resolve, reject)) digunakan untuk membungkus operasi asinkron agar menghasilkan nilai sukses atau galat di masa depan."
          },
          {
            "type": "mc",
            "q": "Pada JavaScript (Promise & Asynchronous), konsep atau sintaks yang berfungsi untuk menulis kode asinkron berbasis Promise dengan alur baca linear seperti sinkron adalah",
            "options": [
              "AbortController",
              "Cache Storage API",
              "function* & yield",
              "async / await"
            ],
            "a": 3,
            "explain": "async / await digunakan untuk menulis kode asinkron berbasis Promise dengan alur baca linear seperti sinkron."
          },
          {
            "type": "mc",
            "q": "Pada JavaScript (Promise & Asynchronous), konsep atau sintaks yang berfungsi untuk menjalankan beberapa Promise secara paralel dan gagal cepat bila satu saja ditolak adalah",
            "options": [
              "Promise.all()",
              "import.meta.url",
              "Reflect API",
              "worker.terminate()"
            ],
            "a": 0,
            "explain": "Promise.all() digunakan untuk menjalankan beberapa Promise secara paralel dan gagal cepat bila satu saja ditolak."
          },
          {
            "type": "mc",
            "q": "Pada JavaScript (Promise & Asynchronous), konsep atau sintaks yang berfungsi untuk menunggu seluruh Promise selesai dan melaporkan status fulfilled maupun rejected tiap item adalah",
            "options": [
              "Transferable Objects",
              "Promise.allSettled()",
              "Optional Chaining (?.)",
              "async / await"
            ],
            "a": 1,
            "explain": "Promise.allSettled() digunakan untuk menunggu seluruh Promise selesai dan melaporkan status fulfilled maupun rejected tiap item."
          },
          {
            "type": "mc",
            "q": "Pada JavaScript (Promise & Asynchronous), konsep atau sintaks yang berfungsi untuk menjalankan logika pembersihan (seperti matikan spinner) baik Promise sukses maupun gagal adalah",
            "options": [
              "new Promise((resolve, reject))",
              "event.preventDefault()",
              ".finally()",
              "Getter & Setter (get/set)"
            ],
            "a": 2,
            "explain": ".finally() digunakan untuk menjalankan logika pembersihan (seperti matikan spinner) baik Promise sukses maupun gagal."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `new Promise((resolve, reject))` dalam topik Promise & Asynchronous (JavaScript)?",
            "options": [
              "mendefinisikan fungsi generator yang bisa dijeda dan dilanjutkan sembari menghasilkan nilai bertahap",
              "menerapkan validasi otomatis atau sistem reaktivitas (seperti Vue 3) saat properti diubah",
              "membungkus operasi asinkron agar menghasilkan nilai sukses atau galat di masa depan",
              "keterbatasan Web Worker yang tidak memiliki akses langsung ke document atau window"
            ],
            "a": 2,
            "explain": "new Promise((resolve, reject)) berperan untuk membungkus operasi asinkron agar menghasilkan nilai sukses atau galat di masa depan."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode JavaScript berikut agar dapat menulis kode asinkron berbasis Promise dengan alur baca linear seperti sinkron:",
            "code": "___ function ambil() { return await fetch(\"/api\"); }",
            "accept": [
              "async"
            ],
            "explain": "Gunakan async untuk menulis kode asinkron berbasis Promise dengan alur baca linear seperti sinkron."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode JavaScript berikut agar dapat menjalankan beberapa Promise secara paralel dan gagal cepat bila satu saja ditolak:",
            "code": "const hasil = await Promise.___([p1, p2]);",
            "accept": [
              "all"
            ],
            "explain": "Gunakan all untuk menjalankan beberapa Promise secara paralel dan gagal cepat bila satu saja ditolak."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Promise.allSettled()` dalam topik Promise & Asynchronous (JavaScript)?",
            "options": [
              "mengontrol pembacaan dan validasi penulisan properti objek secara transparan",
              "menunggu seluruh Promise selesai dan melaporkan status fulfilled maupun rejected tiap item",
              "membatalkan permintaan fetch yang sedang berjalan saat user berpindah halaman atau timeout",
              "menyimpan pasangan Request dan Response HTTP untuk mendukung aplikasi PWA offline"
            ],
            "a": 1,
            "explain": "Promise.allSettled() berperan untuk menunggu seluruh Promise selesai dan melaporkan status fulfilled maupun rejected tiap item."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `.finally()` dalam topik Promise & Asynchronous (JavaScript)?",
            "options": [
              "basis data objek asinkron berkapasitas besar di browser untuk menyimpan Blob, audio, dan data offline",
              "menyediakan URL lokasi berkas modul ES aktif untuk menyelesaikan jalur aset relatif",
              "menjalankan logika pembersihan (seperti matikan spinner) baik Promise sukses maupun gagal",
              "menyediakan metode standar untuk meneruskan perilaku default operasi di dalam trap Proxy"
            ],
            "a": 2,
            "explain": ".finally() berperan untuk menjalankan logika pembersihan (seperti matikan spinner) baik Promise sukses maupun gagal."
          }
        ]
      },
      {
        "id": "js-19",
        "level": "Menengah",
        "title": "Async / Await Modern",
        "exercises": [
          {
            "type": "mc",
            "q": "Kata kunci `await` hanya boleh digunakan di dalam:",
            "options": [
              "Fungsi yang dideklarasikan dengan `async` (atau top-level module)",
              "Semua fungsi biasa",
              "Blok if saja",
              "Hanya di dalam loop for"
            ],
            "a": 0,
            "explain": "await menunggu penyelesaian Promise dalam konteks async."
          },
          {
            "type": "mc",
            "q": "Kata kunci `await` hanya boleh digunakan di dalam:",
            "options": [
              "Fungsi yang dideklarasikan dengan `async` (atau top-level module)",
              "Semua fungsi biasa",
              "Blok if saja",
              "Hanya di dalam loop for"
            ],
            "a": 0,
            "explain": "await menunggu penyelesaian Promise dalam konteks async."
          },
          {
            "type": "mc",
            "q": "Kata kunci `await` hanya boleh digunakan di dalam:",
            "options": [
              "Fungsi yang dideklarasikan dengan `async` (atau top-level module)",
              "Semua fungsi biasa",
              "Blok if saja",
              "Hanya di dalam loop for"
            ],
            "a": 0,
            "explain": "await menunggu penyelesaian Promise dalam konteks async."
          },
          {
            "type": "mc",
            "q": "Kata kunci `await` hanya boleh digunakan di dalam:",
            "options": [
              "Fungsi yang dideklarasikan dengan `async` (atau top-level module)",
              "Semua fungsi biasa",
              "Blok if saja",
              "Hanya di dalam loop for"
            ],
            "a": 0,
            "explain": "await menunggu penyelesaian Promise dalam konteks async."
          },
          {
            "type": "mc",
            "q": "Kata kunci `await` hanya boleh digunakan di dalam:",
            "options": [
              "Fungsi yang dideklarasikan dengan `async` (atau top-level module)",
              "Semua fungsi biasa",
              "Blok if saja",
              "Hanya di dalam loop for"
            ],
            "a": 0,
            "explain": "await menunggu penyelesaian Promise dalam konteks async."
          },
          {
            "type": "mc",
            "q": "Kata kunci `await` hanya boleh digunakan di dalam:",
            "options": [
              "Fungsi yang dideklarasikan dengan `async` (atau top-level module)",
              "Semua fungsi biasa",
              "Blok if saja",
              "Hanya di dalam loop for"
            ],
            "a": 0,
            "explain": "await menunggu penyelesaian Promise dalam konteks async."
          },
          {
            "type": "mc",
            "q": "Kata kunci `await` hanya boleh digunakan di dalam:",
            "options": [
              "Fungsi yang dideklarasikan dengan `async` (atau top-level module)",
              "Semua fungsi biasa",
              "Blok if saja",
              "Hanya di dalam loop for"
            ],
            "a": 0,
            "explain": "await menunggu penyelesaian Promise dalam konteks async."
          },
          {
            "type": "mc",
            "q": "Kata kunci `await` hanya boleh digunakan di dalam:",
            "options": [
              "Fungsi yang dideklarasikan dengan `async` (atau top-level module)",
              "Semua fungsi biasa",
              "Blok if saja",
              "Hanya di dalam loop for"
            ],
            "a": 0,
            "explain": "await menunggu penyelesaian Promise dalam konteks async."
          },
          {
            "type": "mc",
            "q": "Kata kunci `await` hanya boleh digunakan di dalam:",
            "options": [
              "Fungsi yang dideklarasikan dengan `async` (atau top-level module)",
              "Semua fungsi biasa",
              "Blok if saja",
              "Hanya di dalam loop for"
            ],
            "a": 0,
            "explain": "await menunggu penyelesaian Promise dalam konteks async."
          },
          {
            "type": "mc",
            "q": "Kata kunci `await` hanya boleh digunakan di dalam:",
            "options": [
              "Fungsi yang dideklarasikan dengan `async` (atau top-level module)",
              "Semua fungsi biasa",
              "Blok if saja",
              "Hanya di dalam loop for"
            ],
            "a": 0,
            "explain": "await menunggu penyelesaian Promise dalam konteks async."
          }
        ]
      },
      {
        "id": "js-20",
        "level": "Menengah",
        "title": "DOM & Event Handling",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada JavaScript (DOM & Event Handling), konsep atau sintaks yang berfungsi untuk memilih elemen DOM pertama yang cocok dengan CSS selector tertentu adalah",
            "options": [
              "document.querySelector()",
              "constructor()",
              "Macrotask Queue",
              "CORS Preflight (OPTIONS)"
            ],
            "a": 0,
            "explain": "document.querySelector() digunakan untuk memilih elemen DOM pertama yang cocok dengan CSS selector tertentu."
          },
          {
            "type": "mc",
            "q": "Pada JavaScript (DOM & Event Handling), konsep atau sintaks yang berfungsi untuk mendaftarkan fungsi penangan event seperti click atau submit pada elemen DOM adalah",
            "options": [
              "JSON.stringify() Header",
              "addEventListener()",
              "Named Export & Import",
              "Lazy Evaluation"
            ],
            "a": 1,
            "explain": "addEventListener() digunakan untuk mendaftarkan fungsi penangan event seperti click atau submit pada elemen DOM."
          },
          {
            "type": "mc",
            "q": "Pada JavaScript (DOM & Event Handling), konsep atau sintaks yang berfungsi untuk mencegah aksi bawaan browser seperti reload halaman saat submit form adalah",
            "options": [
              "Symbol.iterator",
              "Object.freeze()",
              "event.preventDefault()",
              "const vs let"
            ],
            "a": 2,
            "explain": "event.preventDefault() digunakan untuk mencegah aksi bawaan browser seperti reload halaman saat submit form."
          },
          {
            "type": "mc",
            "q": "Pada JavaScript (DOM & Event Handling), konsep atau sintaks yang berfungsi untuk memasang satu listener di elemen induk untuk menangani klik pada banyak elemen anak dinamis adalah",
            "options": [
              "Isolasi DOM Worker",
              "Lexical this",
              "Promise.allSettled()",
              "Event Delegation"
            ],
            "a": 3,
            "explain": "Event Delegation digunakan untuk memasang satu listener di elemen induk untuk menangani klik pada banyak elemen anak dinamis."
          },
          {
            "type": "mc",
            "q": "Pada JavaScript (DOM & Event Handling), konsep atau sintaks yang berfungsi untuk menulis teks aman anti-XSS memakai textContent alih-alih menyuntikkan HTML mentah adalah",
            "options": [
              "textContent vs innerHTML",
              "Promise.all()",
              "Microtask Queue",
              "JSON.stringify() Header"
            ],
            "a": 0,
            "explain": "textContent vs innerHTML digunakan untuk menulis teks aman anti-XSS memakai textContent alih-alih menyuntikkan HTML mentah."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode JavaScript berikut agar dapat memilih elemen DOM pertama yang cocok dengan CSS selector tertentu:",
            "code": "const btn = document.___(\"#simpan\");",
            "accept": [
              "querySelector"
            ],
            "explain": "Gunakan querySelector untuk memilih elemen DOM pertama yang cocok dengan CSS selector tertentu."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode JavaScript berikut agar dapat mendaftarkan fungsi penangan event seperti click atau submit pada elemen DOM:",
            "code": "btn.___(\"click\", onSave);",
            "accept": [
              "addEventListener"
            ],
            "explain": "Gunakan addEventListener untuk mendaftarkan fungsi penangan event seperti click atau submit pada elemen DOM."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode JavaScript berikut agar dapat mencegah aksi bawaan browser seperti reload halaman saat submit form:",
            "code": "form.onsubmit = (e) => { e.___(); };",
            "accept": [
              "preventDefault"
            ],
            "explain": "Gunakan preventDefault untuk mencegah aksi bawaan browser seperti reload halaman saat submit form."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Event Delegation` dalam topik DOM & Event Handling (JavaScript)?",
            "options": [
              "antrean prioritas tinggi (Promise.then, queueMicrotask) yang dikuras sebelum macrotask berikutnya",
              "mengirim payload JSON dengan header Content-Type: application/json",
              "mengekspor dan mengimpor simbol spesifik agar bundler dapat melakukan tree-shaking",
              "memasang satu listener di elemen induk untuk menangani klik pada banyak elemen anak dinamis"
            ],
            "a": 3,
            "explain": "Event Delegation berperan untuk memasang satu listener di elemen induk untuk menangani klik pada banyak elemen anak dinamis."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `textContent vs innerHTML` dalam topik DOM & Event Handling (JavaScript)?",
            "options": [
              "menulis teks aman anti-XSS memakai textContent alih-alih menyuntikkan HTML mentah",
              "meminta browser melindungi data lokal dari penghapusan otomatis saat memori penuh",
              "protokol standar yang membuat objek kustom dapat diulang menggunakan loop for...of",
              "mengunci objek agar propertinya tidak dapat ditambah, dihapus, atau diubah nilainya"
            ],
            "a": 0,
            "explain": "textContent vs innerHTML berperan untuk menulis teks aman anti-XSS memakai textContent alih-alih menyuntikkan HTML mentah."
          }
        ]
      },
      {
        "id": "js-21",
        "level": "Advance",
        "title": "Array Lanjutan",
        "exercises": [
          {
            "type": "mc",
            "q": "Mengubah array menjadi satu nilai tunggal (mis. jumlah):",
            "options": [
              "map",
              "filter",
              "reduce",
              "forEach"
            ],
            "a": 2,
            "explain": "reduce menelusuri & mengakumulasi menjadi satu nilai."
          },
          {
            "type": "fill",
            "q": "Lengkapi reduce untuk menjumlahkan:",
            "code": "arr.reduce((a, b) => a + b, ___);",
            "accept": [
              "0"
            ],
            "explain": "Argumen kedua = nilai awal akumulator."
          },
          {
            "type": "arrange",
            "q": "Susun chain: ambil angka, kalikan 2, ambil yang > 5:",
            "blocks": [
              "arr",
              ".filter(n => n > 3)",
              ".map(n => n * 2)"
            ],
            "explain": "filter dulu (kecilkan data), baru map (ubah)."
          },
          {
            "type": "mc",
            "q": "find() mengembalikan:",
            "options": [
              "Semua elemen cocok (array)",
              "Elemen pertama yang cocok (atau undefined)",
              "Index elemen",
              "Jumlah elemen"
            ],
            "a": 1,
            "explain": "find → objek nilai; findIndex → index."
          },
          {
            "type": "fill",
            "q": "Menggabungkan dua array tanpa mengubah aslinya:",
            "code": "const gabung = [...a, ___];",
            "accept": [
              "...b",
              "... b",
              "b"
            ],
            "explain": "Spread ...b menyisipkan seluruh elemen b."
          },
          {
            "type": "mc",
            "q": "Kata kunci class di JavaScript adalah syntactic sugar di atas:",
            "options": [
              "Prototypes / prototypical inheritance",
              "Class berbasis Java murni",
              "C struct",
              "Function pointer"
            ],
            "a": 0,
            "explain": "Sistem pewarisan JavaScript berlandaskan Prototypal Inheritance."
          },
          {
            "type": "fill",
            "q": "Turunkan class Anak dari class Induk:\nclass Anak ___ Induk {}",
            "code": "class Anak ___ Induk {}",
            "accept": [
              "extends"
            ],
            "explain": "class Child extends Parent."
          },
          {
            "type": "arrange",
            "q": "Susun deklarasi class sederhana:",
            "blocks": [
              "class Mobil {",
              "  constructor(merk) { this.merk = merk; }",
              "}"
            ],
            "explain": "Class dengan constructor."
          },
          {
            "type": "mc",
            "q": "Fungsi super() di dalam constructor class turunan bertugas:",
            "options": [
              "Memanggil constructor dari class induk (parent)",
              "Menghapus instance",
              "Membuat method baru",
              "Menghentikan inheritance"
            ],
            "a": 0,
            "explain": "super() memanggil konstruktor induk."
          },
          {
            "type": "fill",
            "q": "Panggil constructor induk:\nconstructor(nama) {\n  ___(nama);\n}",
            "code": "constructor(nama) {\n  ___(nama);\n}",
            "accept": [
              "super"
            ],
            "explain": "Jawaban yang tepat adalah super() sesuai konsep Array Lanjutan di JavaScript."
          }
        ]
      },
      {
        "id": "js-22",
        "level": "Advance",
        "title": "ES6+ Modern",
        "exercises": [
          {
            "type": "mc",
            "q": "Destructuring array: const [a, b] = [1, 2] menghasilkan:",
            "options": [
              "a=1, b=2",
              "a=[1,2]",
              "error",
              "a=undefined"
            ],
            "a": 0,
            "explain": "Angka diambil sesuai posisi."
          },
          {
            "type": "fill",
            "q": "Lengkapi destructure untuk mengambil properti nama dari objek profil:",
            "code": "const { ___ } = profil;",
            "accept": [
              "name",
              "nama"
            ],
            "explain": "const { name } = profil; atau const { nama } = profil; mengekstrak properti menjadi variabel lokal."
          },
          {
            "type": "mc",
            "q": "Optional chaining mencegah error saat:",
            "options": [
              "Nilai null/undefined diakses",
              "Array kosong",
              "Fungsi belum didefinisikan",
              "Loop tak berhenti"
            ],
            "a": 0,
            "explain": "user?.name → undefined, bukan crash, bila user null."
          },
          {
            "type": "arrange",
            "q": "Susun arrow function async yang menunggu fetch:",
            "blocks": [
              "const ambil = async () => {",
              "const res = await fetch(url);",
              "return res.json();",
              "};"
            ],
            "explain": "async + await menyusun alur asinkron tetap terbaca."
          },
          {
            "type": "fill",
            "q": "Operator nullish untuk nilai default saat null/undefined:",
            "code": "const nama = input ___ \"Anon\";",
            "accept": [
              "??"
            ],
            "explain": "?? hanya fallback untuk null/undefined (beda dari ||)."
          },
          {
            "type": "mc",
            "q": "Microtask queue di Event Loop memproses:",
            "options": [
              "Promise callback (.then/catch) dan queueMicrotask",
              "setTimeout dan setInterval",
              "I/O disk",
              "DOM render"
            ],
            "a": 0,
            "explain": "Microtask memiliki prioritas lebih tinggi sebelum macrotask/task berikutnya."
          },
          {
            "type": "fill",
            "q": "Jadwalkan microtask eksplisit:\n___(() => console.log(\"micro\"));",
            "code": "___(() => console.log(\"micro\"));",
            "accept": [
              "queueMicrotask"
            ],
            "explain": "queueMicrotask()."
          },
          {
            "type": "arrange",
            "q": "Susun urutan eksekusi synchronous vs asynchronous:",
            "blocks": [
              "console.log(\"1\");",
              "Promise.resolve().then(() => console.log(\"2\"));",
              "console.log(\"3\");"
            ],
            "explain": "Sync (1, 3) mendahului microtask (2)."
          },
          {
            "type": "mc",
            "q": "AbortController pada Fetch API berguna untuk:",
            "options": [
              "Membatalkan permintaan HTTP yang sedang berjalan (cancel request)",
              "Mempercepat download",
              "Enkripsi data",
              "Menyimpan cache"
            ],
            "a": 0,
            "explain": "AbortController mengirim sinyal pembatalan fetch."
          },
          {
            "type": "fill",
            "q": "Lengkapi pengambilan properti signal dari objek controller:",
            "code": "const sinyal = kendali.___;",
            "accept": [
              "signal"
            ],
            "explain": "controller.signal."
          }
        ]
      },
      {
        "id": "js-23",
        "level": "Advance",
        "title": "Class & OOP Modern",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada JavaScript (Class & OOP Modern), konsep atau sintaks yang berfungsi untuk metode khusus yang otomatis dipanggil untuk menginisialisasi properti saat new Class() dibuat adalah",
            "options": [
              "Object.freeze()",
              "constructor()",
              "const vs let",
              "Objek Literal Return ({})"
            ],
            "a": 1,
            "explain": "constructor() digunakan untuk metode khusus yang otomatis dipanggil untuk menginisialisasi properti saat new Class() dibuat."
          },
          {
            "type": "mc",
            "q": "Pada JavaScript (Class & OOP Modern), konsep atau sintaks yang berfungsi untuk mewarisi metode dari kelas induk dan memanggil konstruktor kelas induk adalah",
            "options": [
              "Lexical this",
              "Promise.allSettled()",
              "extends & super()",
              "constructor()"
            ],
            "a": 2,
            "explain": "extends & super() digunakan untuk mewarisi metode dari kelas induk dan memanggil konstruktor kelas induk."
          },
          {
            "type": "mc",
            "q": "Pada JavaScript (Class & OOP Modern), konsep atau sintaks yang berfungsi untuk menyembunyikan properti internal kelas agar tidak bisa diakses langsung dari luar adalah",
            "options": [
              "textContent vs innerHTML",
              "Microtask Queue",
              "JSON.stringify() Header",
              "Private Field (#saldo)"
            ],
            "a": 3,
            "explain": "Private Field (#saldo) digunakan untuk menyembunyikan properti internal kelas agar tidak bisa diakses langsung dari luar."
          },
          {
            "type": "mc",
            "q": "Pada JavaScript (Class & OOP Modern), konsep atau sintaks yang berfungsi untuk metode utilitas yang dipanggil langsung pada nama kelas tanpa membuat instance objek adalah",
            "options": [
              "static Method",
              "res.body.getReader()",
              "navigator.storage.persist()",
              "Symbol.iterator"
            ],
            "a": 0,
            "explain": "static Method digunakan untuk metode utilitas yang dipanggil langsung pada nama kelas tanpa membuat instance objek."
          },
          {
            "type": "mc",
            "q": "Pada JavaScript (Class & OOP Modern), konsep atau sintaks yang berfungsi untuk mengontrol pembacaan dan validasi penulisan properti objek secara transparan adalah",
            "options": [
              "function* & yield",
              "Getter & Setter (get/set)",
              "get / set Trap",
              "Isolasi DOM Worker"
            ],
            "a": 1,
            "explain": "Getter & Setter (get/set) digunakan untuk mengontrol pembacaan dan validasi penulisan properti objek secara transparan."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode JavaScript berikut agar dapat metode khusus yang otomatis dipanggil untuk menginisialisasi properti saat new Class() dibuat:",
            "code": "class User {\n  ___(nama) { this.nama = nama; }\n}",
            "accept": [
              "constructor"
            ],
            "explain": "Gunakan constructor untuk metode khusus yang otomatis dipanggil untuk menginisialisasi properti saat new Class() dibuat."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode JavaScript berikut agar dapat mewarisi metode dari kelas induk dan memanggil konstruktor kelas induk:",
            "code": "class Admin ___ User {}",
            "accept": [
              "extends"
            ],
            "explain": "Gunakan extends untuk mewarisi metode dari kelas induk dan memanggil konstruktor kelas induk."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Private Field (#saldo)` dalam topik Class & OOP Modern (JavaScript)?",
            "options": [
              "protokol standar yang membuat objek kustom dapat diulang menggunakan loop for...of",
              "mengunci objek agar propertinya tidak dapat ditambah, dihapus, atau diubah nilainya",
              "memilih deklarasi variabel imutabel vs yang boleh di-reassign",
              "menyembunyikan properti internal kelas agar tidak bisa diakses langsung dari luar"
            ],
            "a": 3,
            "explain": "Private Field (#saldo) berperan untuk menyembunyikan properti internal kelas agar tidak bisa diakses langsung dari luar."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `static Method` dalam topik Class & OOP Modern (JavaScript)?",
            "options": [
              "metode utilitas yang dipanggil langsung pada nama kelas tanpa membuat instance objek",
              "keterbatasan Web Worker yang tidak memiliki akses langsung ke document atau window",
              "mewarisi konteks this dari lingkup luar di mana arrow function didefinisikan",
              "menunggu seluruh Promise selesai dan melaporkan status fulfilled maupun rejected tiap item"
            ],
            "a": 0,
            "explain": "static Method berperan untuk metode utilitas yang dipanggil langsung pada nama kelas tanpa membuat instance objek."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Getter & Setter (get/set)` dalam topik Class & OOP Modern (JavaScript)?",
            "options": [
              "menjalankan beberapa Promise secara paralel dan gagal cepat bila satu saja ditolak",
              "mengontrol pembacaan dan validasi penulisan properti objek secara transparan",
              "menulis teks aman anti-XSS memakai textContent alih-alih menyuntikkan HTML mentah",
              "antrean prioritas tinggi (Promise.then, queueMicrotask) yang dikuras sebelum macrotask berikutnya"
            ],
            "a": 1,
            "explain": "Getter & Setter (get/set) berperan untuk mengontrol pembacaan dan validasi penulisan properti objek secara transparan."
          }
        ]
      },
      {
        "id": "js-24",
        "level": "Advance",
        "title": "Event Loop & Task Queue",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada JavaScript (Event Loop & Task Queue), konsep atau sintaks yang berfungsi untuk struktur LIFO tempat frame fungsi JavaScript sinkron dieksekusi satu per satu adalah",
            "options": [
              "Call Stack",
              "Getter & Setter (get/set)",
              "AbortController",
              "Cache Storage API"
            ],
            "a": 0,
            "explain": "Call Stack digunakan untuk struktur LIFO tempat frame fungsi JavaScript sinkron dieksekusi satu per satu."
          },
          {
            "type": "mc",
            "q": "Pada JavaScript (Event Loop & Task Queue), konsep atau sintaks yang berfungsi untuk antrean prioritas tinggi (Promise.then, queueMicrotask) yang dikuras sebelum macrotask berikutnya adalah",
            "options": [
              "IndexedDB",
              "Microtask Queue",
              "import.meta.url",
              "Reflect API"
            ],
            "a": 1,
            "explain": "Microtask Queue digunakan untuk antrean prioritas tinggi (Promise.then, queueMicrotask) yang dikuras sebelum macrotask berikutnya."
          },
          {
            "type": "mc",
            "q": "Pada JavaScript (Event Loop & Task Queue), konsep atau sintaks yang berfungsi untuk antrean tugas seperti setTimeout, setInterval, dan event I/O browser adalah",
            "options": [
              "new Proxy(target, handler)",
              "Transferable Objects",
              "Macrotask Queue",
              "Optional Chaining (?.)"
            ],
            "a": 2,
            "explain": "Macrotask Queue digunakan untuk antrean tugas seperti setTimeout, setInterval, dan event I/O browser."
          },
          {
            "type": "mc",
            "q": "Pada JavaScript (Event Loop & Task Queue), konsep atau sintaks yang berfungsi untuk menjadwalkan fungsi berjalan tepat setelah stack sinkron kosong sebelum render browser adalah",
            "options": [
              "Short-Circuit (??)",
              "new Promise((resolve, reject))",
              "event.preventDefault()",
              "queueMicrotask()"
            ],
            "a": 3,
            "explain": "queueMicrotask() digunakan untuk menjadwalkan fungsi berjalan tepat setelah stack sinkron kosong sebelum render browser."
          },
          {
            "type": "mc",
            "q": "Pada JavaScript (Event Loop & Task Queue), konsep atau sintaks yang berfungsi untuk menyelaraskan pembaruan animasi visual tepat sebelum browser menggambar frame berikutnya adalah",
            "options": [
              "requestAnimationFrame()",
              "addEventListener()",
              "static Method",
              "fetch() + res.ok"
            ],
            "a": 0,
            "explain": "requestAnimationFrame() digunakan untuk menyelaraskan pembaruan animasi visual tepat sebelum browser menggambar frame berikutnya."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Call Stack` dalam topik Event Loop & Task Queue (JavaScript)?",
            "options": [
              "struktur LIFO tempat frame fungsi JavaScript sinkron dieksekusi satu per satu",
              "menyediakan metode standar untuk meneruskan perilaku default operasi di dalam trap Proxy",
              "menghentikan eksekusi Worker seketika bila komputasi melebihi batas timeout",
              "mengembalikan nilai langsung pada arrow function satu baris tanpa kata kunci return"
            ],
            "a": 0,
            "explain": "Call Stack berperan untuk struktur LIFO tempat frame fungsi JavaScript sinkron dieksekusi satu per satu."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Microtask Queue` dalam topik Event Loop & Task Queue (JavaScript)?",
            "options": [
              "mengakses properti objek bersarang secara aman tanpa TypeError",
              "antrean prioritas tinggi (Promise.then, queueMicrotask) yang dikuras sebelum macrotask berikutnya",
              "menulis kode asinkron berbasis Promise dengan alur baca linear seperti sinkron",
              "memasang satu listener di elemen induk untuk menangani klik pada banyak elemen anak dinamis"
            ],
            "a": 1,
            "explain": "Microtask Queue berperan untuk antrean prioritas tinggi (Promise.then, queueMicrotask) yang dikuras sebelum macrotask berikutnya."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Macrotask Queue` dalam topik Event Loop & Task Queue (JavaScript)?",
            "options": [
              "mencegah aksi bawaan browser seperti reload halaman saat submit form",
              "mengontrol pembacaan dan validasi penulisan properti objek secara transparan",
              "antrean tugas seperti setTimeout, setInterval, dan event I/O browser",
              "membatalkan permintaan fetch yang sedang berjalan saat user berpindah halaman atau timeout"
            ],
            "a": 2,
            "explain": "Macrotask Queue berperan untuk antrean tugas seperti setTimeout, setInterval, dan event I/O browser."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode JavaScript berikut agar dapat menjadwalkan fungsi berjalan tepat setelah stack sinkron kosong sebelum render browser:",
            "code": "___(() => updateState());",
            "accept": [
              "queueMicrotask"
            ],
            "explain": "Gunakan queueMicrotask untuk menjadwalkan fungsi berjalan tepat setelah stack sinkron kosong sebelum render browser."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `requestAnimationFrame()` dalam topik Event Loop & Task Queue (JavaScript)?",
            "options": [
              "menyelaraskan pembaruan animasi visual tepat sebelum browser menggambar frame berikutnya",
              "menggabungkan ekspor dari beberapa modul dalam satu folder ke satu titik masuk",
              "mencegat dan menyesuaikan operasi dasar objek seperti baca, tulis, dan hapus properti",
              "memindahkan kepemilikan ArrayBuffer ke Worker tanpa menyalin memori (zero-copy)"
            ],
            "a": 0,
            "explain": "requestAnimationFrame() berperan untuk menyelaraskan pembaruan animasi visual tepat sebelum browser menggambar frame berikutnya."
          }
        ]
      },
      {
        "id": "js-25",
        "level": "Advance",
        "title": "Fetch & Streaming API",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada JavaScript (Fetch & Streaming API), konsep atau sintaks yang berfungsi untuk memeriksa status HTTP 200–299 karena fetch hanya reject saat kegagalan jaringan adalah",
            "options": [
              "new Worker()",
              "Template Literal (`${x}`)",
              "Rest Parameter (...args)",
              "fetch() + res.ok"
            ],
            "a": 3,
            "explain": "fetch() + res.ok digunakan untuk memeriksa status HTTP 200–299 karena fetch hanya reject saat kegagalan jaringan."
          },
          {
            "type": "mc",
            "q": "Pada JavaScript (Fetch & Streaming API), konsep atau sintaks yang berfungsi untuk membatalkan permintaan fetch yang sedang berjalan saat user berpindah halaman atau timeout adalah",
            "options": [
              "AbortController",
              "Default Parameter",
              "document.querySelector()",
              "Private Field (#saldo)"
            ],
            "a": 0,
            "explain": "AbortController digunakan untuk membatalkan permintaan fetch yang sedang berjalan saat user berpindah halaman atau timeout."
          },
          {
            "type": "mc",
            "q": "Pada JavaScript (Fetch & Streaming API), konsep atau sintaks yang berfungsi untuk membaca respons HTTP besar secara bertahap per potongan byte (ReadableStream) adalah",
            "options": [
              "extends & super()",
              "res.body.getReader()",
              "queueMicrotask()",
              "localStorage"
            ],
            "a": 1,
            "explain": "res.body.getReader() digunakan untuk membaca respons HTTP besar secara bertahap per potongan byte (ReadableStream)."
          },
          {
            "type": "mc",
            "q": "Pada JavaScript (Fetch & Streaming API), konsep atau sintaks yang berfungsi untuk mengirim payload JSON dengan header Content-Type: application/json adalah",
            "options": [
              "CORS Preflight (OPTIONS)",
              "Dynamic import()",
              "JSON.stringify() Header",
              "Async Generator (async function*)"
            ],
            "a": 2,
            "explain": "JSON.stringify() Header digunakan untuk mengirim payload JSON dengan header Content-Type: application/json."
          },
          {
            "type": "mc",
            "q": "Pada JavaScript (Fetch & Streaming API), konsep atau sintaks yang berfungsi untuk permintaan pemeriksaan otomatis browser sebelum mengirim request lintas origin dengan header kustom adalah",
            "options": [
              "Lazy Evaluation",
              "Symbol()",
              "=== (Strict Equality)",
              "CORS Preflight (OPTIONS)"
            ],
            "a": 3,
            "explain": "CORS Preflight (OPTIONS) digunakan untuk permintaan pemeriksaan otomatis browser sebelum mengirim request lintas origin dengan header kustom."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode JavaScript berikut agar dapat memeriksa status HTTP 200–299 karena fetch hanya reject saat kegagalan jaringan:",
            "code": "if (!res.___) throw new Error(res.status);",
            "accept": [
              "ok"
            ],
            "explain": "Gunakan ok untuk memeriksa status HTTP 200–299 karena fetch hanya reject saat kegagalan jaringan."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode JavaScript berikut agar dapat membatalkan permintaan fetch yang sedang berjalan saat user berpindah halaman atau timeout:",
            "code": "const ctrl = new ___();",
            "accept": [
              "AbortController"
            ],
            "explain": "Gunakan AbortController untuk membatalkan permintaan fetch yang sedang berjalan saat user berpindah halaman atau timeout."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `res.body.getReader()` dalam topik Fetch & Streaming API (JavaScript)?",
            "options": [
              "menghasilkan aliran data asinkron yang dikonsumsi memakai for await...of",
              "membaca respons HTTP besar secara bertahap per potongan byte (ReadableStream)",
              "menjalankan skrip JavaScript berat di thread latar belakang agar UI tetap 60fps",
              "menyisipkan ekspresi variabel ke dalam string secara ringkas"
            ],
            "a": 1,
            "explain": "res.body.getReader() berperan untuk membaca respons HTTP besar secara bertahap per potongan byte (ReadableStream)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `JSON.stringify() Header` dalam topik Fetch & Streaming API (JavaScript)?",
            "options": [
              "membandingkan nilai sekaligus tipe data tanpa konversi implisit",
              "menetapkan nilai bawaan parameter fungsi saat argumen tidak dikirim",
              "mengirim payload JSON dengan header Content-Type: application/json",
              "memilih elemen DOM pertama yang cocok dengan CSS selector tertentu"
            ],
            "a": 2,
            "explain": "JSON.stringify() Header berperan untuk mengirim payload JSON dengan header Content-Type: application/json."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `CORS Preflight (OPTIONS)` dalam topik Fetch & Streaming API (JavaScript)?",
            "options": [
              "menjalankan logika pembersihan (seperti matikan spinner) baik Promise sukses maupun gagal",
              "mewarisi metode dari kelas induk dan memanggil konstruktor kelas induk",
              "menjadwalkan fungsi berjalan tepat setelah stack sinkron kosong sebelum render browser",
              "permintaan pemeriksaan otomatis browser sebelum mengirim request lintas origin dengan header kustom"
            ],
            "a": 3,
            "explain": "CORS Preflight (OPTIONS) berperan untuk permintaan pemeriksaan otomatis browser sebelum mengirim request lintas origin dengan header kustom."
          }
        ]
      },
      {
        "id": "js-26",
        "level": "Advance",
        "title": "Storage Modern & IndexedDB",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada JavaScript (Storage Modern & IndexedDB), konsep atau sintaks yang berfungsi untuk penyimpanan key-value string sinkron per origin yang bertahan meski browser ditutup adalah",
            "options": [
              "Microtask Queue",
              "JSON.stringify() Header",
              "localStorage",
              "Named Export & Import"
            ],
            "a": 2,
            "explain": "localStorage digunakan untuk penyimpanan key-value string sinkron per origin yang bertahan meski browser ditutup."
          },
          {
            "type": "mc",
            "q": "Pada JavaScript (Storage Modern & IndexedDB), konsep atau sintaks yang berfungsi untuk penyimpanan key-value sementara yang otomatis terhapus saat tab browser ditutup adalah",
            "options": [
              "navigator.storage.persist()",
              "Symbol.iterator",
              "Object.freeze()",
              "sessionStorage"
            ],
            "a": 3,
            "explain": "sessionStorage digunakan untuk penyimpanan key-value sementara yang otomatis terhapus saat tab browser ditutup."
          },
          {
            "type": "mc",
            "q": "Pada JavaScript (Storage Modern & IndexedDB), konsep atau sintaks yang berfungsi untuk basis data objek asinkron berkapasitas besar di browser untuk menyimpan Blob, audio, dan data offline adalah",
            "options": [
              "IndexedDB",
              "get / set Trap",
              "Isolasi DOM Worker",
              "Lexical this"
            ],
            "a": 0,
            "explain": "IndexedDB digunakan untuk basis data objek asinkron berkapasitas besar di browser untuk menyimpan Blob, audio, dan data offline."
          },
          {
            "type": "mc",
            "q": "Pada JavaScript (Storage Modern & IndexedDB), konsep atau sintaks yang berfungsi untuk menyimpan pasangan Request dan Response HTTP untuk mendukung aplikasi PWA offline adalah",
            "options": [
              "Implicit Return",
              "Cache Storage API",
              "Promise.all()",
              "textContent vs innerHTML"
            ],
            "a": 1,
            "explain": "Cache Storage API digunakan untuk menyimpan pasangan Request dan Response HTTP untuk mendukung aplikasi PWA offline."
          },
          {
            "type": "mc",
            "q": "Pada JavaScript (Storage Modern & IndexedDB), konsep atau sintaks yang berfungsi untuk meminta browser melindungi data lokal dari penghapusan otomatis saat memori penuh adalah",
            "options": [
              "Event Delegation",
              "Call Stack",
              "navigator.storage.persist()",
              "res.body.getReader()"
            ],
            "a": 2,
            "explain": "navigator.storage.persist() digunakan untuk meminta browser melindungi data lokal dari penghapusan otomatis saat memori penuh."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode JavaScript berikut agar dapat penyimpanan key-value string sinkron per origin yang bertahan meski browser ditutup:",
            "code": "localStorage.___(\"tema\", \"dark\");",
            "accept": [
              "setItem"
            ],
            "explain": "Gunakan setItem untuk penyimpanan key-value string sinkron per origin yang bertahan meski browser ditutup."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `sessionStorage` dalam topik Storage Modern & IndexedDB (JavaScript)?",
            "options": [
              "mewarisi konteks this dari lingkup luar di mana arrow function didefinisikan",
              "menunggu seluruh Promise selesai dan melaporkan status fulfilled maupun rejected tiap item",
              "metode khusus yang otomatis dipanggil untuk menginisialisasi properti saat new Class() dibuat",
              "penyimpanan key-value sementara yang otomatis terhapus saat tab browser ditutup"
            ],
            "a": 3,
            "explain": "sessionStorage berperan untuk penyimpanan key-value sementara yang otomatis terhapus saat tab browser ditutup."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `IndexedDB` dalam topik Storage Modern & IndexedDB (JavaScript)?",
            "options": [
              "basis data objek asinkron berkapasitas besar di browser untuk menyimpan Blob, audio, dan data offline",
              "menulis teks aman anti-XSS memakai textContent alih-alih menyuntikkan HTML mentah",
              "antrean prioritas tinggi (Promise.then, queueMicrotask) yang dikuras sebelum macrotask berikutnya",
              "mengirim payload JSON dengan header Content-Type: application/json"
            ],
            "a": 0,
            "explain": "IndexedDB berperan untuk basis data objek asinkron berkapasitas besar di browser untuk menyimpan Blob, audio, dan data offline."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Cache Storage API` dalam topik Storage Modern & IndexedDB (JavaScript)?",
            "options": [
              "membaca respons HTTP besar secara bertahap per potongan byte (ReadableStream)",
              "menyimpan pasangan Request dan Response HTTP untuk mendukung aplikasi PWA offline",
              "meminta browser melindungi data lokal dari penghapusan otomatis saat memori penuh",
              "protokol standar yang membuat objek kustom dapat diulang menggunakan loop for...of"
            ],
            "a": 1,
            "explain": "Cache Storage API berperan untuk menyimpan pasangan Request dan Response HTTP untuk mendukung aplikasi PWA offline."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `navigator.storage.persist()` dalam topik Storage Modern & IndexedDB (JavaScript)?",
            "options": [
              "mendefinisikan fungsi generator yang bisa dijeda dan dilanjutkan sembari menghasilkan nilai bertahap",
              "menerapkan validasi otomatis atau sistem reaktivitas (seperti Vue 3) saat properti diubah",
              "meminta browser melindungi data lokal dari penghapusan otomatis saat memori penuh",
              "keterbatasan Web Worker yang tidak memiliki akses langsung ke document atau window"
            ],
            "a": 2,
            "explain": "navigator.storage.persist() berperan untuk meminta browser melindungi data lokal dari penghapusan otomatis saat memori penuh."
          }
        ]
      },
      {
        "id": "js-27",
        "level": "Advance",
        "title": "ES Modules & Tooling",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada JavaScript (ES Modules & Tooling), konsep atau sintaks yang berfungsi untuk mengekspor dan mengimpor simbol spesifik agar bundler dapat melakukan tree-shaking adalah",
            "options": [
              "Transferable Objects",
              "Named Export & Import",
              "Optional Chaining (?.)",
              "async / await"
            ],
            "a": 1,
            "explain": "Named Export & Import digunakan untuk mengekspor dan mengimpor simbol spesifik agar bundler dapat melakukan tree-shaking."
          },
          {
            "type": "mc",
            "q": "Pada JavaScript (ES Modules & Tooling), konsep atau sintaks yang berfungsi untuk memuat modul secara malas (lazy load) saat dibutuhkan untuk memperkecil bundle awal adalah",
            "options": [
              "new Promise((resolve, reject))",
              "event.preventDefault()",
              "Dynamic import()",
              "Getter & Setter (get/set)"
            ],
            "a": 2,
            "explain": "Dynamic import() digunakan untuk memuat modul secara malas (lazy load) saat dibutuhkan untuk memperkecil bundle awal."
          },
          {
            "type": "mc",
            "q": "Pada JavaScript (ES Modules & Tooling), konsep atau sintaks yang berfungsi untuk menghapus fungsi ekspor yang tidak pernah dipakai dari berkas bundle produksi adalah",
            "options": [
              "static Method",
              "fetch() + res.ok",
              "IndexedDB",
              "Tree Shaking"
            ],
            "a": 3,
            "explain": "Tree Shaking digunakan untuk menghapus fungsi ekspor yang tidak pernah dipakai dari berkas bundle produksi."
          },
          {
            "type": "mc",
            "q": "Pada JavaScript (ES Modules & Tooling), konsep atau sintaks yang berfungsi untuk menggabungkan ekspor dari beberapa modul dalam satu folder ke satu titik masuk adalah",
            "options": [
              "Barrel File (index.js)",
              "sessionStorage",
              "new Proxy(target, handler)",
              "Transferable Objects"
            ],
            "a": 0,
            "explain": "Barrel File (index.js) digunakan untuk menggabungkan ekspor dari beberapa modul dalam satu folder ke satu titik masuk."
          },
          {
            "type": "mc",
            "q": "Pada JavaScript (ES Modules & Tooling), konsep atau sintaks yang berfungsi untuk menyediakan URL lokasi berkas modul ES aktif untuk menyelesaikan jalur aset relatif adalah",
            "options": [
              "yield*",
              "import.meta.url",
              "postMessage() & onmessage",
              "Short-Circuit (??)"
            ],
            "a": 1,
            "explain": "import.meta.url digunakan untuk menyediakan URL lokasi berkas modul ES aktif untuk menyelesaikan jalur aset relatif."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode JavaScript berikut agar dapat mengekspor dan mengimpor simbol spesifik agar bundler dapat melakukan tree-shaking:",
            "code": "___ { hitung } from \"./math.js\";",
            "accept": [
              "import"
            ],
            "explain": "Gunakan import untuk mengekspor dan mengimpor simbol spesifik agar bundler dapat melakukan tree-shaking."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode JavaScript berikut agar dapat memuat modul secara malas (lazy load) saat dibutuhkan untuk memperkecil bundle awal:",
            "code": "const mod = await ___(\"./chart.js\");",
            "accept": [
              "import"
            ],
            "explain": "Gunakan import untuk memuat modul secara malas (lazy load) saat dibutuhkan untuk memperkecil bundle awal."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Tree Shaking` dalam topik ES Modules & Tooling (JavaScript)?",
            "options": [
              "mencegat dan menyesuaikan operasi dasar objek seperti baca, tulis, dan hapus properti",
              "memindahkan kepemilikan ArrayBuffer ke Worker tanpa menyalin memori (zero-copy)",
              "mengakses properti objek bersarang secara aman tanpa TypeError",
              "menghapus fungsi ekspor yang tidak pernah dipakai dari berkas bundle produksi"
            ],
            "a": 3,
            "explain": "Tree Shaking berperan untuk menghapus fungsi ekspor yang tidak pernah dipakai dari berkas bundle produksi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Barrel File (index.js)` dalam topik ES Modules & Tooling (JavaScript)?",
            "options": [
              "menggabungkan ekspor dari beberapa modul dalam satu folder ke satu titik masuk",
              "memberi nilai cadangan hanya jika sisi kiri null atau undefined",
              "membungkus operasi asinkron agar menghasilkan nilai sukses atau galat di masa depan",
              "mencegah aksi bawaan browser seperti reload halaman saat submit form"
            ],
            "a": 0,
            "explain": "Barrel File (index.js) berperan untuk menggabungkan ekspor dari beberapa modul dalam satu folder ke satu titik masuk."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `import.meta.url` dalam topik ES Modules & Tooling (JavaScript)?",
            "options": [
              "mendaftarkan fungsi penangan event seperti click atau submit pada elemen DOM",
              "menyediakan URL lokasi berkas modul ES aktif untuk menyelesaikan jalur aset relatif",
              "metode utilitas yang dipanggil langsung pada nama kelas tanpa membuat instance objek",
              "memeriksa status HTTP 200–299 karena fetch hanya reject saat kegagalan jaringan"
            ],
            "a": 1,
            "explain": "import.meta.url berperan untuk menyediakan URL lokasi berkas modul ES aktif untuk menyelesaikan jalur aset relatif."
          }
        ]
      },
      {
        "id": "js-28",
        "level": "Advance",
        "title": "Generators & Iterators",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada JavaScript (Generators & Iterators), konsep atau sintaks yang berfungsi untuk mendefinisikan fungsi generator yang bisa dijeda dan dilanjutkan sembari menghasilkan nilai bertahap adalah",
            "options": [
              "function* & yield",
              "queueMicrotask()",
              "localStorage",
              "Tree Shaking"
            ],
            "a": 0,
            "explain": "function* & yield digunakan untuk mendefinisikan fungsi generator yang bisa dijeda dan dilanjutkan sembari menghasilkan nilai bertahap."
          },
          {
            "type": "mc",
            "q": "Pada JavaScript (Generators & Iterators), konsep atau sintaks yang berfungsi untuk protokol standar yang membuat objek kustom dapat diulang menggunakan loop for...of adalah",
            "options": [
              "Dynamic import()",
              "Symbol.iterator",
              "Async Generator (async function*)",
              "new Worker()"
            ],
            "a": 1,
            "explain": "Symbol.iterator digunakan untuk protokol standar yang membuat objek kustom dapat diulang menggunakan loop for...of."
          },
          {
            "type": "mc",
            "q": "Pada JavaScript (Generators & Iterators), konsep atau sintaks yang berfungsi untuk menghitung elemen deret hanya saat diminta sehingga hemat memori pada data sangat besar adalah",
            "options": [
              "Symbol()",
              "=== (Strict Equality)",
              "Lazy Evaluation",
              "Default Parameter"
            ],
            "a": 2,
            "explain": "Lazy Evaluation digunakan untuk menghitung elemen deret hanya saat diminta sehingga hemat memori pada data sangat besar."
          },
          {
            "type": "mc",
            "q": "Pada JavaScript (Generators & Iterators), konsep atau sintaks yang berfungsi untuk menghasilkan aliran data asinkron yang dikonsumsi memakai for await...of adalah",
            "options": [
              "Objek Literal Return ({})",
              ".finally()",
              "extends & super()",
              "Async Generator (async function*)"
            ],
            "a": 3,
            "explain": "Async Generator (async function*) digunakan untuk menghasilkan aliran data asinkron yang dikonsumsi memakai for await...of."
          },
          {
            "type": "mc",
            "q": "Pada JavaScript (Generators & Iterators), konsep atau sintaks yang berfungsi untuk mendelegasikan iterasi generator ke iterable atau generator lain secara ringkas adalah",
            "options": [
              "yield*",
              "constructor()",
              "Macrotask Queue",
              "CORS Preflight (OPTIONS)"
            ],
            "a": 0,
            "explain": "yield* digunakan untuk mendelegasikan iterasi generator ke iterable atau generator lain secara ringkas."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode JavaScript berikut agar dapat mendefinisikan fungsi generator yang bisa dijeda dan dilanjutkan sembari menghasilkan nilai bertahap:",
            "code": "function* hitung() { ___ 1; }",
            "accept": [
              "yield"
            ],
            "explain": "Gunakan yield untuk mendefinisikan fungsi generator yang bisa dijeda dan dilanjutkan sembari menghasilkan nilai bertahap."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Symbol.iterator` dalam topik Generators & Iterators (JavaScript)?",
            "options": [
              "menetapkan nilai bawaan parameter fungsi saat argumen tidak dikirim",
              "protokol standar yang membuat objek kustom dapat diulang menggunakan loop for...of",
              "memilih elemen DOM pertama yang cocok dengan CSS selector tertentu",
              "menyembunyikan properti internal kelas agar tidak bisa diakses langsung dari luar"
            ],
            "a": 1,
            "explain": "Symbol.iterator berperan untuk protokol standar yang membuat objek kustom dapat diulang menggunakan loop for...of."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Lazy Evaluation` dalam topik Generators & Iterators (JavaScript)?",
            "options": [
              "mewarisi metode dari kelas induk dan memanggil konstruktor kelas induk",
              "menjadwalkan fungsi berjalan tepat setelah stack sinkron kosong sebelum render browser",
              "menghitung elemen deret hanya saat diminta sehingga hemat memori pada data sangat besar",
              "penyimpanan key-value string sinkron per origin yang bertahan meski browser ditutup"
            ],
            "a": 2,
            "explain": "Lazy Evaluation berperan untuk menghitung elemen deret hanya saat diminta sehingga hemat memori pada data sangat besar."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Async Generator (async function*)` dalam topik Generators & Iterators (JavaScript)?",
            "options": [
              "permintaan pemeriksaan otomatis browser sebelum mengirim request lintas origin dengan header kustom",
              "memuat modul secara malas (lazy load) saat dibutuhkan untuk memperkecil bundle awal",
              "menjalankan skrip JavaScript berat di thread latar belakang agar UI tetap 60fps",
              "menghasilkan aliran data asinkron yang dikonsumsi memakai for await...of"
            ],
            "a": 3,
            "explain": "Async Generator (async function*) berperan untuk menghasilkan aliran data asinkron yang dikonsumsi memakai for await...of."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `yield*` dalam topik Generators & Iterators (JavaScript)?",
            "options": [
              "mendelegasikan iterasi generator ke iterable atau generator lain secara ringkas",
              "menghitung elemen deret hanya saat diminta sehingga hemat memori pada data sangat besar",
              "membuat kunci properti unik yang tidak bentrok dengan nama properti string lain",
              "membandingkan nilai sekaligus tipe data tanpa konversi implisit"
            ],
            "a": 0,
            "explain": "yield* berperan untuk mendelegasikan iterasi generator ke iterable atau generator lain secara ringkas."
          }
        ]
      },
      {
        "id": "js-29",
        "level": "Advance",
        "title": "Proxy & Metaprogramming",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada JavaScript (Proxy & Metaprogramming), konsep atau sintaks yang berfungsi untuk mencegat dan menyesuaikan operasi dasar objek seperti baca, tulis, dan hapus properti adalah",
            "options": [
              "Isolasi DOM Worker",
              "Lexical this",
              "Promise.allSettled()",
              "new Proxy(target, handler)"
            ],
            "a": 3,
            "explain": "new Proxy(target, handler) digunakan untuk mencegat dan menyesuaikan operasi dasar objek seperti baca, tulis, dan hapus properti."
          },
          {
            "type": "mc",
            "q": "Pada JavaScript (Proxy & Metaprogramming), konsep atau sintaks yang berfungsi untuk menyediakan metode standar untuk meneruskan perilaku default operasi di dalam trap Proxy adalah",
            "options": [
              "Reflect API",
              "Promise.all()",
              "textContent vs innerHTML",
              "Microtask Queue"
            ],
            "a": 0,
            "explain": "Reflect API digunakan untuk menyediakan metode standar untuk meneruskan perilaku default operasi di dalam trap Proxy."
          },
          {
            "type": "mc",
            "q": "Pada JavaScript (Proxy & Metaprogramming), konsep atau sintaks yang berfungsi untuk menerapkan validasi otomatis atau sistem reaktivitas (seperti Vue 3) saat properti diubah adalah",
            "options": [
              "Call Stack",
              "get / set Trap",
              "res.body.getReader()",
              "navigator.storage.persist()"
            ],
            "a": 1,
            "explain": "get / set Trap digunakan untuk menerapkan validasi otomatis atau sistem reaktivitas (seperti Vue 3) saat properti diubah."
          },
          {
            "type": "mc",
            "q": "Pada JavaScript (Proxy & Metaprogramming), konsep atau sintaks yang berfungsi untuk mengunci objek agar propertinya tidak dapat ditambah, dihapus, atau diubah nilainya adalah",
            "options": [
              "Cache Storage API",
              "function* & yield",
              "Object.freeze()",
              "get / set Trap"
            ],
            "a": 2,
            "explain": "Object.freeze() digunakan untuk mengunci objek agar propertinya tidak dapat ditambah, dihapus, atau diubah nilainya."
          },
          {
            "type": "mc",
            "q": "Pada JavaScript (Proxy & Metaprogramming), konsep atau sintaks yang berfungsi untuk membuat kunci properti unik yang tidak bentrok dengan nama properti string lain adalah",
            "options": [
              "Reflect API",
              "worker.terminate()",
              "Implicit Return",
              "Symbol()"
            ],
            "a": 3,
            "explain": "Symbol() digunakan untuk membuat kunci properti unik yang tidak bentrok dengan nama properti string lain."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode JavaScript berikut agar dapat mencegat dan menyesuaikan operasi dasar objek seperti baca, tulis, dan hapus properti:",
            "code": "const p = new ___(obj, handler);",
            "accept": [
              "Proxy"
            ],
            "explain": "Gunakan Proxy untuk mencegat dan menyesuaikan operasi dasar objek seperti baca, tulis, dan hapus properti."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Reflect API` dalam topik Proxy & Metaprogramming (JavaScript)?",
            "options": [
              "menyediakan metode standar untuk meneruskan perilaku default operasi di dalam trap Proxy",
              "meminta browser melindungi data lokal dari penghapusan otomatis saat memori penuh",
              "protokol standar yang membuat objek kustom dapat diulang menggunakan loop for...of",
              "mengunci objek agar propertinya tidak dapat ditambah, dihapus, atau diubah nilainya"
            ],
            "a": 0,
            "explain": "Reflect API berperan untuk menyediakan metode standar untuk meneruskan perilaku default operasi di dalam trap Proxy."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `get / set Trap` dalam topik Proxy & Metaprogramming (JavaScript)?",
            "options": [
              "keterbatasan Web Worker yang tidak memiliki akses langsung ke document atau window",
              "menerapkan validasi otomatis atau sistem reaktivitas (seperti Vue 3) saat properti diubah",
              "mewarisi konteks this dari lingkup luar di mana arrow function didefinisikan",
              "menunggu seluruh Promise selesai dan melaporkan status fulfilled maupun rejected tiap item"
            ],
            "a": 1,
            "explain": "get / set Trap berperan untuk menerapkan validasi otomatis atau sistem reaktivitas (seperti Vue 3) saat properti diubah."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Object.freeze()` dalam topik Proxy & Metaprogramming (JavaScript)?",
            "options": [
              "mengembalikan nilai langsung pada arrow function satu baris tanpa kata kunci return",
              "menjalankan beberapa Promise secara paralel dan gagal cepat bila satu saja ditolak",
              "mengunci objek agar propertinya tidak dapat ditambah, dihapus, atau diubah nilainya",
              "menulis teks aman anti-XSS memakai textContent alih-alih menyuntikkan HTML mentah"
            ],
            "a": 2,
            "explain": "Object.freeze() berperan untuk mengunci objek agar propertinya tidak dapat ditambah, dihapus, atau diubah nilainya."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Symbol()` dalam topik Proxy & Metaprogramming (JavaScript)?",
            "options": [
              "memasang satu listener di elemen induk untuk menangani klik pada banyak elemen anak dinamis",
              "struktur LIFO tempat frame fungsi JavaScript sinkron dieksekusi satu per satu",
              "membaca respons HTTP besar secara bertahap per potongan byte (ReadableStream)",
              "membuat kunci properti unik yang tidak bentrok dengan nama properti string lain"
            ],
            "a": 3,
            "explain": "Symbol() berperan untuk membuat kunci properti unik yang tidak bentrok dengan nama properti string lain."
          }
        ]
      },
      {
        "id": "js-30",
        "level": "Advance",
        "title": "Web Workers & Threads",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada JavaScript (Web Workers & Threads), konsep atau sintaks yang berfungsi untuk menjalankan skrip JavaScript berat di thread latar belakang agar UI tetap 60fps adalah",
            "options": [
              "fetch() + res.ok",
              "IndexedDB",
              "new Worker()",
              "import.meta.url"
            ],
            "a": 2,
            "explain": "new Worker() digunakan untuk menjalankan skrip JavaScript berat di thread latar belakang agar UI tetap 60fps."
          },
          {
            "type": "mc",
            "q": "Pada JavaScript (Web Workers & Threads), konsep atau sintaks yang berfungsi untuk kanal pertukaran pesan terstruktur antara thread utama dan Web Worker adalah",
            "options": [
              "Barrel File (index.js)",
              "new Proxy(target, handler)",
              "Transferable Objects",
              "postMessage() & onmessage"
            ],
            "a": 3,
            "explain": "postMessage() & onmessage digunakan untuk kanal pertukaran pesan terstruktur antara thread utama dan Web Worker."
          },
          {
            "type": "mc",
            "q": "Pada JavaScript (Web Workers & Threads), konsep atau sintaks yang berfungsi untuk memindahkan kepemilikan ArrayBuffer ke Worker tanpa menyalin memori (zero-copy) adalah",
            "options": [
              "Transferable Objects",
              "postMessage() & onmessage",
              "Short-Circuit (??)",
              "new Promise((resolve, reject))"
            ],
            "a": 0,
            "explain": "Transferable Objects digunakan untuk memindahkan kepemilikan ArrayBuffer ke Worker tanpa menyalin memori (zero-copy)."
          },
          {
            "type": "mc",
            "q": "Pada JavaScript (Web Workers & Threads), konsep atau sintaks yang berfungsi untuk menghentikan eksekusi Worker seketika bila komputasi melebihi batas timeout adalah",
            "options": [
              "Rest Parameter (...args)",
              "worker.terminate()",
              "addEventListener()",
              "static Method"
            ],
            "a": 1,
            "explain": "worker.terminate() digunakan untuk menghentikan eksekusi Worker seketika bila komputasi melebihi batas timeout."
          },
          {
            "type": "mc",
            "q": "Pada JavaScript (Web Workers & Threads), konsep atau sintaks yang berfungsi untuk keterbatasan Web Worker yang tidak memiliki akses langsung ke document atau window adalah",
            "options": [
              "Private Field (#saldo)",
              "requestAnimationFrame()",
              "Isolasi DOM Worker",
              "sessionStorage"
            ],
            "a": 2,
            "explain": "Isolasi DOM Worker digunakan untuk keterbatasan Web Worker yang tidak memiliki akses langsung ke document atau window."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode JavaScript berikut agar dapat menjalankan skrip JavaScript berat di thread latar belakang agar UI tetap 60fps:",
            "code": "const w = new ___(\"./worker.js\");",
            "accept": [
              "Worker"
            ],
            "explain": "Gunakan Worker untuk menjalankan skrip JavaScript berat di thread latar belakang agar UI tetap 60fps."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode JavaScript berikut agar dapat kanal pertukaran pesan terstruktur antara thread utama dan Web Worker:",
            "code": "w.___({ task: \"sort\", data });",
            "accept": [
              "postMessage"
            ],
            "explain": "Gunakan postMessage untuk kanal pertukaran pesan terstruktur antara thread utama dan Web Worker."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Transferable Objects` dalam topik Web Workers & Threads (JavaScript)?",
            "options": [
              "memindahkan kepemilikan ArrayBuffer ke Worker tanpa menyalin memori (zero-copy)",
              "metode utilitas yang dipanggil langsung pada nama kelas tanpa membuat instance objek",
              "memeriksa status HTTP 200–299 karena fetch hanya reject saat kegagalan jaringan",
              "basis data objek asinkron berkapasitas besar di browser untuk menyimpan Blob, audio, dan data offline"
            ],
            "a": 0,
            "explain": "Transferable Objects berperan untuk memindahkan kepemilikan ArrayBuffer ke Worker tanpa menyalin memori (zero-copy)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `worker.terminate()` dalam topik Web Workers & Threads (JavaScript)?",
            "options": [
              "penyimpanan key-value sementara yang otomatis terhapus saat tab browser ditutup",
              "menghentikan eksekusi Worker seketika bila komputasi melebihi batas timeout",
              "menggabungkan ekspor dari beberapa modul dalam satu folder ke satu titik masuk",
              "mencegat dan menyesuaikan operasi dasar objek seperti baca, tulis, dan hapus properti"
            ],
            "a": 1,
            "explain": "worker.terminate() berperan untuk menghentikan eksekusi Worker seketika bila komputasi melebihi batas timeout."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Isolasi DOM Worker` dalam topik Web Workers & Threads (JavaScript)?",
            "options": [
              "mendelegasikan iterasi generator ke iterable atau generator lain secara ringkas",
              "kanal pertukaran pesan terstruktur antara thread utama dan Web Worker",
              "keterbatasan Web Worker yang tidak memiliki akses langsung ke document atau window",
              "memberi nilai cadangan hanya jika sisi kiri null atau undefined"
            ],
            "a": 2,
            "explain": "Isolasi DOM Worker berperan untuk keterbatasan Web Worker yang tidak memiliki akses langsung ke document atau window."
          }
        ]
      },
      {
        "id": "js-31",
        "level": "Advance",
        "title": "Master JavaScript Modern",
        "exercises": [
          {
            "type": "mc",
            "q": "Fitur Optional Chaining (?.) berguna untuk:",
            "options": [
              "Mengakses properti bertingkat dengan aman tanpa error saat null/undefined (user?.profile?.name)",
              "Melakukan pembagian",
              "Membuat komentar",
              "Looping array"
            ],
            "a": 0,
            "explain": "Optional chaining menghentikan evaluasi dan menghasilkan undefined jika target nullish."
          },
          {
            "type": "fill",
            "q": "Lengkapi optional chaining untuk mengambil properti terakhir:",
            "code": "const lengkap = user?.profil?.___;",
            "accept": [
              "nama",
              "name"
            ],
            "explain": "Optional chaining ?."
          },
          {
            "type": "mc",
            "q": "Operator Nullish Coalescing (??) berbeda dari OR (||) karena:",
            "options": [
              "Hanya menganggap null dan undefined sebagai fallback, sedangkan 0 dan \"\" tetap dipertahankan",
              "Sama persis",
              "Hanya mengecek angka",
              "Membuat error"
            ],
            "a": 0,
            "explain": "?? memeriksa nullish (null/undefined) bukan falsy umum."
          },
          {
            "type": "fill",
            "q": "Beri fallback jika nullish:\nconst jumlah = input ___ 10;",
            "code": "const jumlah = input ___ 10;",
            "accept": [
              "??"
            ],
            "explain": "Nullish coalescing ??."
          },
          {
            "type": "arrange",
            "q": "Susun kode JS modern bebas error:",
            "blocks": [
              "const port = process.env.PORT ?? 3000;",
              "const host = config?.server?.host ?? \"localhost\";",
              "startServer(port, host);"
            ],
            "explain": "Pattern nullish coalescing dan optional chaining."
          }
        ]
      }
    ]
  },
  {
    "id": "ds",
    "name": "Struktur Data",
    "icon": "🧱",
    "color": "#8b5cf6",
    "desc": "Array, stack, queue, kompleksitas",
    "lessons": [
      {
        "id": "ds-1",
        "level": "Dasar",
        "title": "Array & List",
        "exercises": [
          {
            "type": "mc",
            "q": "Index elemen pertama pada array:",
            "options": [
              "1",
              "0",
              "-1",
              "tergantung bahasa"
            ],
            "a": 1,
            "explain": "Di hampir semua bahasa (JS, Python, C) array 0-based."
          },
          {
            "type": "mc",
            "q": "Kompleksitas akses elemen array berdasarkan index (random access):",
            "options": [
              "O(1)",
              "O(n)",
              "O(log n)",
              "O(n²)"
            ],
            "a": 0,
            "explain": "Array kontigu → alamat dihitung langsung → konstan."
          },
          {
            "type": "code",
            "q": "Buat elemenAkhir(arr) → kembalikan elemen terakhir (tanpa method .pop):",
            "fn": "elemenAkhir",
            "starter": "function elemenAkhir(arr) {\n  \n}",
            "solution": "function elemenAkhir(arr) { return arr[arr.length - 1]; }",
            "tests": [
              {
                "args": [
                  [
                    10,
                    20,
                    30
                  ]
                ],
                "expected": 30
              },
              {
                "args": [
                  [
                    7
                  ]
                ],
                "expected": 7
              },
              {
                "args": [
                  []
                ]
              }
            ],
            "explain": "arr[arr.length - 1]"
          },
          {
            "type": "mc",
            "q": "Method menambah elemen di AKHIR array:",
            "options": [
              "push() dan pop()",
              "shift() dan unshift()",
              "splice()",
              "concat()"
            ],
            "a": 0,
            "explain": "push/tambah ke ujung akhir, pop/hapus dari ujung akhir."
          },
          {
            "type": "fill",
            "q": "Hapus elemen terakhir array arr:",
            "code": "arr.___();",
            "accept": [
              "pop"
            ],
            "explain": "pop() mengeluarkan & mengembalikan elemen terakhir."
          },
          {
            "type": "mc",
            "q": "Struktur data tumpukan (Stack) menerapkan prinsip:",
            "options": [
              "LIFO (Last In First Out)",
              "FIFO (First In First Out)",
              "Random Access",
              "Linear Ring"
            ],
            "a": 0,
            "explain": "Elemen yang terakhir masuk akan menjadi yang pertama keluar (LIFO)."
          },
          {
            "type": "fill",
            "q": "Tambah elemen ke puncak Stack:\nstack.___(data);",
            "code": "stack.___(data);",
            "accept": [
              "push"
            ],
            "explain": "push menyisipkan elemen baru ke Stack."
          },
          {
            "type": "arrange",
            "q": "Susun operasi Stack LIFO:",
            "blocks": [
              "stack.push(\"Piring 1\");",
              "stack.push(\"Piring 2\");",
              "const atas = stack.pop();"
            ],
            "explain": "Piring 2 yang terakhir masuk akan di-pop duluan."
          },
          {
            "type": "mc",
            "q": "Struktur data antrean (Queue) menerapkan prinsip:",
            "options": [
              "FIFO (First In First Out)",
              "LIFO (Last In First Out)",
              "Priority Tree",
              "Graph"
            ],
            "a": 0,
            "explain": "Elemen pertama yang masuk akan dilayani pertama keluar (FIFO)."
          },
          {
            "type": "code",
            "q": "Buat fungsi peek(arr) yang mengembalikan elemen terakhir tanpa menghapusnya:",
            "fn": "peek",
            "solution": "function peek(arr) { return arr[arr.length - 1]; }",
            "tests": [
              {
                "args": [
                  [
                    10,
                    20,
                    30
                  ]
                ],
                "expected": 30
              }
            ],
            "explain": "arr[arr.length - 1]."
          }
        ]
      },
      {
        "id": "ds-2",
        "level": "Dasar",
        "title": "String & Iterasi",
        "exercises": [
          {
            "type": "mc",
            "q": "Membalik string \"abc\" di JS:",
            "options": [
              "'abc'.split('').reverse().join('')",
              "'abc'.reverse()",
              "'abc'.flip()",
              "reverse('abc')"
            ],
            "a": 0,
            "explain": "String tak punya reverse; pecah ke array, balik, gabung."
          },
          {
            "type": "fill",
            "q": "Panjang string s:",
            "code": "const n = s.___;",
            "accept": [
              "length"
            ],
            "explain": "string.length = jumlah karakter."
          },
          {
            "type": "mc",
            "q": "Menelusuri setiap karakter string \"abc\":",
            "options": [
              "for...in",
              "for...of",
              "while(true)",
              "forEach string"
            ],
            "a": 1,
            "explain": "for...of memberi tiap karakter/nilai (iterable)."
          },
          {
            "type": "code",
            "q": "Buat hitungVokal(s) → jumlah huruf vokal (a,i,u,e,o):",
            "fn": "hitungVokal",
            "starter": "function hitungVokal(s) {\n  \n}",
            "solution": "function hitungVokal(s) { let n = 0; for (const ch of s.toLowerCase()) if ('aiueo'.includes(ch)) n++; return n; }",
            "tests": [
              {
                "args": [
                  "halo"
                ],
                "expected": 2
              },
              {
                "args": [
                  "xyz"
                ],
                "expected": 0
              }
            ],
            "explain": "Iterasi karakter, cek apakah termasuk vokal."
          },
          {
            "type": "fill",
            "q": "Sambungkan semua elemen array menjadi satu string dengan pemisah spasi:",
            "code": "['a','b'].join(___);",
            "accept": [
              "' '",
              "\" \""
            ],
            "explain": "join(' ') menyatukan dengan spasi."
          },
          {
            "type": "mc",
            "q": "Metode array untuk mengambil elemen pertama dalam antrean Queue:",
            "options": [
              ".shift()",
              ".unshift()",
              ".pop()",
              ".push()"
            ],
            "a": 0,
            "explain": "shift() mengeluarkan elemen terdepan dari array (indeks 0)."
          },
          {
            "type": "fill",
            "q": "Keluarkan elemen terdepan antrean:\nconst depan = antrean.___();",
            "code": "const depan = antrean.___();",
            "accept": [
              "shift"
            ],
            "explain": "array.shift()."
          },
          {
            "type": "arrange",
            "q": "Susun proses antrean kasir FIFO:",
            "blocks": [
              "queue.push(\"Nasabah 1\");",
              "queue.push(\"Nasabah 2\");",
              "const layani = queue.shift();"
            ],
            "explain": "Nasabah 1 dilayani pertama."
          },
          {
            "type": "mc",
            "q": "Koleksi Set dalam JavaScript bertugas untuk:",
            "options": [
              "Menyimpan kumpulan nilai yang selalu unik (tanpa duplikat)",
              "Menyimpan key-value",
              "Mengurutkan angka",
              "Membuat tabel"
            ],
            "a": 0,
            "explain": "Set secara otomatis mengabaikan penambahan nilai duplikat."
          },
          {
            "type": "fill",
            "q": "Buat Set dari array untuk hilangkan duplikat:\nconst unik = new ___(arr);",
            "code": "const unik = new ___(arr);",
            "accept": [
              "Set"
            ],
            "explain": "new Set(arr)."
          }
        ]
      },
      {
        "id": "ds-3",
        "level": "Dasar",
        "title": "Operasi Array & Mutasi",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Struktur Data (Operasi Array & Mutasi), konsep atau sintaks yang berfungsi untuk menambah dan menghapus elemen di akhir array dalam waktu konstan O(1) adalah",
            "options": [
              "Topological Sort (Kahn/DFS)",
              "push() & pop()",
              "Overlapping Subproblems",
              "Space Optimization O(1)"
            ],
            "a": 1,
            "explain": "push() & pop() digunakan untuk menambah dan menghapus elemen di akhir array dalam waktu konstan O(1)."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Operasi Array & Mutasi), konsep atau sintaks yang berfungsi untuk menghapus dan menambah elemen di awal array dengan biaya geser indeks O(n) adalah",
            "options": [
              "Recurrence Relation (Transition)",
              "Kompleksitas O(L)",
              "shift() & unshift()",
              "push() & pop()"
            ],
            "a": 2,
            "explain": "shift() & unshift() digunakan untuk menghapus dan menambah elemen di awal array dengan biaya geser indeks O(n)."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Operasi Array & Mutasi), konsep atau sintaks yang berfungsi untuk slice() menyalin sebagian array tanpa mutasi, sedangkan splice() mengubah array asli adalah",
            "options": [
              "Time vs Space Trade-off",
              "Operasi push & pop Stack",
              "Deque (Double-Ended Queue)",
              "slice() vs splice()"
            ],
            "a": 3,
            "explain": "slice() vs splice() digunakan untuk slice() menyalin sebagian array tanpa mutasi, sedangkan splice() mengubah array asli."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Operasi Array & Mutasi), konsep atau sintaks yang berfungsi untuk mengonversi objek iterable (seperti Set atau NodeList) menjadi array sejati adalah",
            "options": [
              "Array.from()",
              "Circular Queue",
              "Anagram Frequency Map",
              "set.has(val)"
            ],
            "a": 0,
            "explain": "Array.from() digunakan untuk mengonversi objek iterable (seperti Set atau NodeList) menjadi array sejati."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Operasi Array & Mutasi), konsep atau sintaks yang berfungsi untuk membuat salinan dangkal (shallow copy) array secara deklaratif dan ringkas adalah",
            "options": [
              "new Set(arr)",
              "Spread [...arr]",
              "Urutan Insersi Map",
              "In-Place Mutation"
            ],
            "a": 1,
            "explain": "Spread [...arr] digunakan untuk membuat salinan dangkal (shallow copy) array secara deklaratif dan ringkas."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode Struktur Data berikut agar dapat menambah dan menghapus elemen di akhir array dalam waktu konstan O(1):",
            "code": "arr.___(nilaiBaru);",
            "accept": [
              "push"
            ],
            "explain": "Gunakan push untuk menambah dan menghapus elemen di akhir array dalam waktu konstan O(1)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `shift() & unshift()` dalam topik Operasi Array & Mutasi (Struktur Data)?",
            "options": [
              "menemukan pasangan angka berjumlah target dalam O(n) waktu dan O(1) memori",
              "pohon biner lengkap di mana nilai akar selalu merupakan elemen terkecil atau terbesar",
              "menghapus dan menambah elemen di awal array dengan biaya geser indeks O(n)",
              "matriks V×V dengan cek sisi O(1) namun boros memori O(V²) pada graf besar"
            ],
            "a": 2,
            "explain": "shift() & unshift() berperan untuk menghapus dan menambah elemen di awal array dengan biaya geser indeks O(n)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `slice() vs splice()` dalam topik Operasi Array & Mutasi (Struktur Data)?",
            "options": [
              "representasi graf hemat memori O(V+E) yang paling ideal untuk graf jarang (sparse graph)",
              "mengurutkan simpul DAG agar setiap dependensi diproses sebelum modul yang membutuhkannya",
              "ciri masalah di mana sub-masalah identik dihitung berulang kali pada rekursi naif",
              "slice() menyalin sebagian array tanpa mutasi, sedangkan splice() mengubah array asli"
            ],
            "a": 3,
            "explain": "slice() vs splice() berperan untuk slice() menyalin sebagian array tanpa mutasi, sedangkan splice() mengubah array asli."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Array.from()` dalam topik Operasi Array & Mutasi (Struktur Data)?",
            "options": [
              "mengonversi objek iterable (seperti Set atau NodeList) menjadi array sejati",
              "pengembangan Dijkstra dengan fungsi heuristik jarak agar pencarian rute peta jauh lebih cepat",
              "rumus matematis yang menghubungkan dp[i] dengan nilai-nilai state sebelumnya",
              "waktu cari/tambah hanya bergantung pada panjang kata L, bukan jumlah total kata N"
            ],
            "a": 0,
            "explain": "Array.from() berperan untuk mengonversi objek iterable (seperti Set atau NodeList) menjadi array sejati."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Spread [...arr]` dalam topik Operasi Array & Mutasi (Struktur Data)?",
            "options": [
              "penanda pada simpul Trie bahwa jalur dari akar hingga simpul tersebut membentuk kata utuh",
              "membuat salinan dangkal (shallow copy) array secara deklaratif dan ringkas",
              "menukar tambahan memori hash map O(n) demi memangkas waktu eksekusi dari O(n²) menjadi O(n)",
              "menyisipkan data ke puncak tumpukan dan mengambil data dari puncak dalam O(1)"
            ],
            "a": 1,
            "explain": "Spread [...arr] berperan untuk membuat salinan dangkal (shallow copy) array secara deklaratif dan ringkas."
          }
        ]
      },
      {
        "id": "ds-4",
        "level": "Dasar",
        "title": "Stack (Tumpukan LIFO)",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Struktur Data (Stack (Tumpukan LIFO)), konsep atau sintaks yang berfungsi untuk elemen terakhir yang masuk (Last In) adalah elemen pertama yang keluar (First Out) adalah",
            "options": [
              "Prinsip LIFO",
              "Spread [...arr]",
              "Enqueue & Dequeue",
              "Palindrome Check"
            ],
            "a": 0,
            "explain": "Prinsip LIFO digunakan untuk elemen terakhir yang masuk (Last In) adalah elemen pertama yang keluar (First Out)."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Stack (Tumpukan LIFO)), konsep atau sintaks yang berfungsi untuk menyisipkan data ke puncak tumpukan dan mengambil data dari puncak dalam O(1) adalah",
            "options": [
              "charCodeAt()",
              "Operasi push & pop Stack",
              "Frequency Counter Pattern",
              "map.set() & map.get()"
            ],
            "a": 1,
            "explain": "Operasi push & pop Stack digunakan untuk menyisipkan data ke puncak tumpukan dan mengambil data dari puncak dalam O(1)."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Stack (Tumpukan LIFO)), konsep atau sintaks yang berfungsi untuk melihat elemen paling atas pada Stack tanpa menghapusnya dari tumpukan adalah",
            "options": [
              "new Map()",
              "Lookup O(1) vs Linear O(n)",
              "Operasi peek()",
              "Reverse Linked List"
            ],
            "a": 2,
            "explain": "Operasi peek() digunakan untuk melihat elemen paling atas pada Stack tanpa menghapusnya dari tumpukan."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Stack (Tumpukan LIFO)), konsep atau sintaks yang berfungsi untuk penerapan nyata Stack untuk melacak pemanggilan fungsi dan riwayat batal editor adalah",
            "options": [
              "Sequential Access O(n)",
              "Invarian BST",
              "Post-Order (Kiri-Kanan-Akar)",
              "Call Stack & Undo/Redo"
            ],
            "a": 3,
            "explain": "Call Stack & Undo/Redo digunakan untuk penerapan nyata Stack untuk melacak pemanggilan fungsi dan riwayat batal editor."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Stack (Tumpukan LIFO)), konsep atau sintaks yang berfungsi untuk masalah klasik yang diselesaikan optimal dalam O(n) menggunakan struktur Stack adalah",
            "options": [
              "Validasi Kurung Seimbang",
              "Pre-Order (Akar-Kiri-Kanan)",
              "Lower Bound / First Occurrence",
              "Opposite Direction Pointers"
            ],
            "a": 0,
            "explain": "Validasi Kurung Seimbang digunakan untuk masalah klasik yang diselesaikan optimal dalam O(n) menggunakan struktur Stack."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Prinsip LIFO` dalam topik Stack (Tumpukan LIFO) (Struktur Data)?",
            "options": [
              "elemen terakhir yang masuk (Last In) adalah elemen pertama yang keluar (First Out)",
              "menelusuri cabang sedalam mungkin via Stack/rekursi — cocok untuk deteksi siklus dan komponen",
              "alasan Dijkstra gagal pada bobot negatif sehingga perlu Bellman-Ford untuk kasus tersebut",
              "mengisi tabel array DP secara iteratif dari kasus dasar menuju target tanpa risiko stack overflow"
            ],
            "a": 0,
            "explain": "Prinsip LIFO berperan untuk elemen terakhir yang masuk (Last In) adalah elemen pertama yang keluar (First Out)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Operasi push & pop Stack` dalam topik Stack (Tumpukan LIFO) (Struktur Data)?",
            "options": [
              "menentukan parameter minimal yang secara unik membedakan setiap sub-masalah di cache",
              "menyisipkan data ke puncak tumpukan dan mengambil data dari puncak dalam O(1)",
              "penerapan utama Trie untuk menemukan seluruh kata berawalan prefiks tertentu",
              "loop bersarang dua tingkat yang mulai melambat drastis saat N mencapai puluhan ribu"
            ],
            "a": 1,
            "explain": "Operasi push & pop Stack berperan untuk menyisipkan data ke puncak tumpukan dan mengambil data dari puncak dalam O(1)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Operasi peek()` dalam topik Stack (Tumpukan LIFO) (Struktur Data)?",
            "options": [
              "penelusuran sekali jalan (linear) vs pengurutan optimal (Merge/Quick Sort)",
              "membuat salinan dangkal (shallow copy) array secara deklaratif dan ringkas",
              "melihat elemen paling atas pada Stack tanpa menghapusnya dari tumpukan",
              "menambah elemen di belakang antrean dan mengeluarkan elemen dari depan antrean"
            ],
            "a": 2,
            "explain": "Operasi peek() berperan untuk melihat elemen paling atas pada Stack tanpa menghapusnya dari tumpukan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Call Stack & Undo/Redo` dalam topik Stack (Tumpukan LIFO) (Struktur Data)?",
            "options": [
              "elemen pertama yang masuk (First In) diproses pertama kali (First Out)",
              "mengambil kode numerik UTF-16 karakter untuk perhitungan frekuensi huruf atau sandi",
              "mengganti loop bersarang O(n²) menjadi O(n) dengan menyimpan hitungan di objek hash",
              "penerapan nyata Stack untuk melacak pemanggilan fungsi dan riwayat batal editor"
            ],
            "a": 3,
            "explain": "Call Stack & Undo/Redo berperan untuk penerapan nyata Stack untuk melacak pemanggilan fungsi dan riwayat batal editor."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Validasi Kurung Seimbang` dalam topik Stack (Tumpukan LIFO) (Struktur Data)?",
            "options": [
              "masalah klasik yang diselesaikan optimal dalam O(n) menggunakan struktur Stack",
              "mengubah pasangan kunci-nilai objek menjadi array tuple [key, value]",
              "koleksi pasangan key-value terurut yang menerima tipe kunci apa pun termasuk objek dan angka",
              "mengganti Array.includes() di dalam loop dengan Set.has() agar waktu turun dari O(n²) ke O(n)"
            ],
            "a": 0,
            "explain": "Validasi Kurung Seimbang berperan untuk masalah klasik yang diselesaikan optimal dalam O(n) menggunakan struktur Stack."
          }
        ]
      },
      {
        "id": "ds-5",
        "level": "Dasar",
        "title": "Queue (Antrean FIFO)",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Struktur Data (Queue (Antrean FIFO)), konsep atau sintaks yang berfungsi untuk elemen pertama yang masuk (First In) diproses pertama kali (First Out) adalah",
            "options": [
              "Pemilihan Array vs Set",
              "Insert di Head O(1)",
              "Sentinel Dummy Head/Tail",
              "Prinsip FIFO"
            ],
            "a": 3,
            "explain": "Prinsip FIFO digunakan untuk elemen pertama yang masuk (First In) diproses pertama kali (First Out)."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Queue (Antrean FIFO)), konsep atau sintaks yang berfungsi untuk menambah elemen di belakang antrean dan mengeluarkan elemen dari depan antrean adalah",
            "options": [
              "Enqueue & Dequeue",
              "Overhead Memori prev",
              "In-Order (Kiri-Akar-Kanan)",
              "Kompleksitas O(log n)"
            ],
            "a": 0,
            "explain": "Enqueue & Dequeue digunakan untuk menambah elemen di belakang antrean dan mengeluarkan elemen dari depan antrean."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Queue (Antrean FIFO)), konsep atau sintaks yang berfungsi untuk antrean berbasis array melingkar agar operasi dequeue tetap O(1) tanpa menggeser elemen adalah",
            "options": [
              "mid = low + Math.floor((high - low) / 2)",
              "Circular Queue",
              "Comparator (a, b) => a - b",
              "Fixed-Size Window"
            ],
            "a": 1,
            "explain": "Circular Queue digunakan untuk antrean berbasis array melingkar agar operasi dequeue tetap O(1) tanpa menggeser elemen."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Queue (Antrean FIFO)), konsep atau sintaks yang berfungsi untuk struktur antrean yang mengizinkan penambahan dan penghapusan dari kedua ujung adalah",
            "options": [
              "Container With Most Water",
              "Representasi Array Heap",
              "Deque (Double-Ended Queue)",
              "Directed vs Undirected Graph"
            ],
            "a": 2,
            "explain": "Deque (Double-Ended Queue) digunakan untuk struktur antrean yang mengizinkan penambahan dan penghapusan dari kedua ujung."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Queue (Antrean FIFO)), konsep atau sintaks yang berfungsi untuk penerapan Queue untuk penjadwalan job print, message broker, dan penelusuran level graf adalah",
            "options": [
              "Adjacency Matrix",
              "Connected Components",
              "Optimal Substructure",
              "Antrean Tugas & BFS"
            ],
            "a": 3,
            "explain": "Antrean Tugas & BFS digunakan untuk penerapan Queue untuk penjadwalan job print, message broker, dan penelusuran level graf."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Prinsip FIFO` dalam topik Queue (Antrean FIFO) (Struktur Data)?",
            "options": [
              "slice() menyalin sebagian array tanpa mutasi, sedangkan splice() mengubah array asli",
              "masalah klasik yang diselesaikan optimal dalam O(n) menggunakan struktur Stack",
              "memecah string menjadi array substring lalu menggabungkannya kembali",
              "elemen pertama yang masuk (First In) diproses pertama kali (First Out)"
            ],
            "a": 3,
            "explain": "Prinsip FIFO berperan untuk elemen pertama yang masuk (First In) diproses pertama kali (First Out)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Enqueue & Dequeue` dalam topik Queue (Antrean FIFO) (Struktur Data)?",
            "options": [
              "menambah elemen di belakang antrean dan mengeluarkan elemen dari depan antrean",
              "sifat string di JavaScript di mana setiap modifikasi menghasilkan string baru di memori",
              "menangani kolisi hash dengan menyimpan daftar elemen pada bucket indeks yang sama",
              "menggabungkan atau mencari irisan dua koleksi data unik secara bersih"
            ],
            "a": 0,
            "explain": "Enqueue & Dequeue berperan untuk menambah elemen di belakang antrean dan mengeluarkan elemen dari depan antrean."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Circular Queue` dalam topik Queue (Antrean FIFO) (Struktur Data)?",
            "options": [
              "properti jumlah elemen unik di dalam Set (berbeda dengan .length pada Array)",
              "antrean berbasis array melingkar agar operasi dequeue tetap O(1) tanpa menggeser elemen",
              "memakai Array bila butuh akses indeks/duplikat dan Set bila butuh keanggotaan unik O(1)",
              "menyisipkan elemen di depan daftar jauh lebih cepat dibanding unshift() pada Array"
            ],
            "a": 1,
            "explain": "Circular Queue berperan untuk antrean berbasis array melingkar agar operasi dequeue tetap O(1) tanpa menggeser elemen."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Deque (Double-Ended Queue)` dalam topik Queue (Antrean FIFO) (Struktur Data)?",
            "options": [
              "penunjuk node pertama dan terakhir agar operasi tambah di awal/akhir tetap O(1)",
              "biaya tambahan satu pointer ekstra per node dibanding Singly Linked List",
              "struktur antrean yang mengizinkan penambahan dan penghapusan dari kedua ujung",
              "menghasilkan seluruh nilai Binary Search Tree dalam urutan menaik (sorted)"
            ],
            "a": 2,
            "explain": "Deque (Double-Ended Queue) berperan untuk struktur antrean yang mengizinkan penambahan dan penghapusan dari kedua ujung."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Antrean Tugas & BFS` dalam topik Queue (Antrean FIFO) (Struktur Data)?",
            "options": [
              "istilah akar puncak pohon, simpul daun tanpa anak, dan kedalaman maksimum pohon",
              "menghitung indeks tengah secara aman dari overflow batas integer",
              "fungsi pembanding wajib saat mengurutkan angka di JS agar 10 tidak ditaruh sebelum 2",
              "penerapan Queue untuk penjadwalan job print, message broker, dan penelusuran level graf"
            ],
            "a": 3,
            "explain": "Antrean Tugas & BFS berperan untuk penerapan Queue untuk penjadwalan job print, message broker, dan penelusuran level graf."
          }
        ]
      },
      {
        "id": "ds-6",
        "level": "Dasar",
        "title": "String & Karakter",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Struktur Data (String & Karakter), konsep atau sintaks yang berfungsi untuk sifat string di JavaScript di mana setiap modifikasi menghasilkan string baru di memori adalah",
            "options": [
              "Quick Sort",
              "Two Sum pada Array Terurut",
              "Imutabilitas String",
              "Min-Heap & Max-Heap"
            ],
            "a": 2,
            "explain": "Imutabilitas String digunakan untuk sifat string di JavaScript di mana setiap modifikasi menghasilkan string baru di memori."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (String & Karakter), konsep atau sintaks yang berfungsi untuk memecah string menjadi array substring lalu menggabungkannya kembali adalah",
            "options": [
              "Minimum Window Substring",
              "Adjacency List",
              "Topological Sort (Kahn/DFS)",
              "split() & join()"
            ],
            "a": 3,
            "explain": "split() & join() digunakan untuk memecah string menjadi array substring lalu menggabungkannya kembali."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (String & Karakter), konsep atau sintaks yang berfungsi untuk mengambil kode numerik UTF-16 karakter untuk perhitungan frekuensi huruf atau sandi adalah",
            "options": [
              "charCodeAt()",
              "Visited Set Wajib",
              "A* Search Heuristic",
              "Recurrence Relation (Transition)"
            ],
            "a": 0,
            "explain": "charCodeAt() digunakan untuk mengambil kode numerik UTF-16 karakter untuk perhitungan frekuensi huruf atau sandi."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (String & Karakter), konsep atau sintaks yang berfungsi untuk memeriksa kesamaan string dari depan dan belakang secara efisien memakai dua pointer O(n) adalah",
            "options": [
              "Bottom-Up Tabulation",
              "Palindrome Check",
              "Flag isEndOfWord",
              "Time vs Space Trade-off"
            ],
            "a": 1,
            "explain": "Palindrome Check digunakan untuk memeriksa kesamaan string dari depan dan belakang secara efisien memakai dua pointer O(n)."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (String & Karakter), konsep atau sintaks yang berfungsi untuk menghitung kemunculan tiap karakter guna memastikan dua kata tersusun dari huruf identik adalah",
            "options": [
              "O(n²) Quadratic",
              "Prinsip LIFO",
              "Anagram Frequency Map",
              "Circular Queue"
            ],
            "a": 2,
            "explain": "Anagram Frequency Map digunakan untuk menghitung kemunculan tiap karakter guna memastikan dua kata tersusun dari huruf identik."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Imutabilitas String` dalam topik String & Karakter (Struktur Data)?",
            "options": [
              "peta berkunci objek yang tidak menghalangi Garbage Collector membersihkan kunci tak terpakai",
              "elemen dasar Linked List yang menyimpan data dan pointer menuju node berikutnya",
              "sifat string di JavaScript di mana setiap modifikasi menghasilkan string baru di memori",
              "kombinasi klasik Map untuk akses O(1) dan Doubly Linked List untuk eviksi item terlama O(1)"
            ],
            "a": 2,
            "explain": "Imutabilitas String berperan untuk sifat string di JavaScript di mana setiap modifikasi menghasilkan string baru di memori."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode Struktur Data berikut agar dapat memecah string menjadi array substring lalu menggabungkannya kembali:",
            "code": "teks.___(\" \").join(\"-\");",
            "accept": [
              "split"
            ],
            "explain": "Gunakan split untuk memecah string menjadi array substring lalu menggabungkannya kembali."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `charCodeAt()` dalam topik String & Karakter (Struktur Data)?",
            "options": [
              "mengambil kode numerik UTF-16 karakter untuk perhitungan frekuensi huruf atau sandi",
              "implementasi DFS memakai call stack rekursi atau stack eksplisit untuk menghindari stack overflow",
              "algoritma in-place sangat cepat secara rata-rata O(n log n) memakai partisi pivot",
              "menemukan pasangan angka berjumlah target dalam O(n) waktu dan O(1) memori"
            ],
            "a": 0,
            "explain": "charCodeAt() berperan untuk mengambil kode numerik UTF-16 karakter untuk perhitungan frekuensi huruf atau sandi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Palindrome Check` dalam topik String & Karakter (Struktur Data)?",
            "options": [
              "menghapus elemen duplikat pada array terurut memakai pointer baca dan pointer tulis",
              "memeriksa kesamaan string dari depan dan belakang secara efisien memakai dua pointer O(n)",
              "mencari rentang terpendek yang memuat seluruh karakter target memakai hitungan frekuensi",
              "representasi graf hemat memori O(V+E) yang paling ideal untuk graf jarang (sparse graph)"
            ],
            "a": 1,
            "explain": "Palindrome Check berperan untuk memeriksa kesamaan string dari depan dan belakang secara efisien memakai dua pointer O(n)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Anagram Frequency Map` dalam topik String & Karakter (Struktur Data)?",
            "options": [
              "komponen pembentuk graf untuk memodelkan jejaring sosial, peta jalan, dan dependensi",
              "mencegah loop tak berujung saat menjelajahi graf yang mengandung siklus",
              "menghitung kemunculan tiap karakter guna memastikan dua kata tersusun dari huruf identik",
              "pengembangan Dijkstra dengan fungsi heuristik jarak agar pencarian rute peta jauh lebih cepat"
            ],
            "a": 2,
            "explain": "Anagram Frequency Map berperan untuk menghitung kemunculan tiap karakter guna memastikan dua kata tersusun dari huruf identik."
          }
        ]
      },
      {
        "id": "ds-7",
        "level": "Dasar",
        "title": "Objek & Hash Sederhana",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Struktur Data (Objek & Hash Sederhana), konsep atau sintaks yang berfungsi untuk mengakses nilai berdasarkan kunci secara langsung dalam waktu rata-rata konstan adalah",
            "options": [
              "Kompleksitas O((V+E) log V)",
              "Hash Table Lookup O(1)",
              "State Key Definition",
              "Autocomplete & Search Suggest"
            ],
            "a": 1,
            "explain": "Hash Table Lookup O(1) digunakan untuk mengakses nilai berdasarkan kunci secara langsung dalam waktu rata-rata konstan."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Objek & Hash Sederhana), konsep atau sintaks yang berfungsi untuk kondisi ketika dua kunci berbeda menghasilkan indeks hash yang sama di tabel adalah",
            "options": [
              "Struktur Trie",
              "O(n) vs O(n log n)",
              "Hash Collision",
              "Spread [...arr]"
            ],
            "a": 2,
            "explain": "Hash Collision digunakan untuk kondisi ketika dua kunci berbeda menghasilkan indeks hash yang sama di tabel."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Objek & Hash Sederhana), konsep atau sintaks yang berfungsi untuk menangani kolisi hash dengan menyimpan daftar elemen pada bucket indeks yang sama adalah",
            "options": [
              "Array.from()",
              "Prinsip FIFO",
              "charCodeAt()",
              "Separate Chaining"
            ],
            "a": 3,
            "explain": "Separate Chaining digunakan untuk menangani kolisi hash dengan menyimpan daftar elemen pada bucket indeks yang sama."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Objek & Hash Sederhana), konsep atau sintaks yang berfungsi untuk mengubah pasangan kunci-nilai objek menjadi array tuple [key, value] adalah",
            "options": [
              "Object.entries()",
              "split() & join()",
              "new Map()",
              "Lookup O(1) vs Linear O(n)"
            ],
            "a": 0,
            "explain": "Object.entries() digunakan untuk mengubah pasangan kunci-nilai objek menjadi array tuple [key, value]."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Objek & Hash Sederhana), konsep atau sintaks yang berfungsi untuk mengganti loop bersarang O(n²) menjadi O(n) dengan menyimpan hitungan di objek hash adalah",
            "options": [
              "Operasi Himpunan (Union/Intersection)",
              "Frequency Counter Pattern",
              "LIFO vs FIFO",
              "Sequential Access O(n)"
            ],
            "a": 1,
            "explain": "Frequency Counter Pattern digunakan untuk mengganti loop bersarang O(n²) menjadi O(n) dengan menyimpan hitungan di objek hash."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Hash Table Lookup O(1)` dalam topik Objek & Hash Sederhana (Struktur Data)?",
            "options": [
              "menerapkan pencarian biner pada rentang nilai hasil yang bersifat monotonik",
              "mengakses nilai berdasarkan kunci secara langsung dalam waktu rata-rata konstan",
              "mendeteksi siklus (cycle) atau mencari titik tengah Linked List dalam ruang O(1)",
              "menggunakan ulang total jendela sebelumnya alih-alih menjumlahkan ulang seluruh isi jendela"
            ],
            "a": 1,
            "explain": "Hash Table Lookup O(1) berperan untuk mengakses nilai berdasarkan kunci secara langsung dalam waktu rata-rata konstan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Hash Collision` dalam topik Objek & Hash Sederhana (Struktur Data)?",
            "options": [
              "masalah klasik yang diselesaikan O(n) memadukan Sliding Window dengan Map/Set",
              "antrean yang selalu memproses tugas berprioritas tertinggi lebih dulu, dipakai di Dijkstra",
              "kondisi ketika dua kunci berbeda menghasilkan indeks hash yang sama di tabel",
              "menelusuri cabang sedalam mungkin via Stack/rekursi — cocok untuk deteksi siklus dan komponen"
            ],
            "a": 2,
            "explain": "Hash Collision berperan untuk kondisi ketika dua kunci berbeda menghasilkan indeks hash yang sama di tabel."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Separate Chaining` dalam topik Objek & Hash Sederhana (Struktur Data)?",
            "options": [
              "menemukan jalur terpendek pada graf tak berbobot dengan menjelajah lapis demi lapis via Queue",
              "efisiensi Dijkstra saat dipadukan dengan Min-Heap / Priority Queue",
              "menentukan parameter minimal yang secara unik membedakan setiap sub-masalah di cache",
              "menangani kolisi hash dengan menyimpan daftar elemen pada bucket indeks yang sama"
            ],
            "a": 3,
            "explain": "Separate Chaining berperan untuk menangani kolisi hash dengan menyimpan daftar elemen pada bucket indeks yang sama."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode Struktur Data berikut agar dapat mengubah pasangan kunci-nilai objek menjadi array tuple [key, value]:",
            "code": "for (const [k, v] of Object.___(obj)) {}",
            "accept": [
              "entries"
            ],
            "explain": "Gunakan entries untuk mengubah pasangan kunci-nilai objek menjadi array tuple [key, value]."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Frequency Counter Pattern` dalam topik Objek & Hash Sederhana (Struktur Data)?",
            "options": [
              "input terpotong separuh di tiap langkah (Binary Search, operasi BST seimbang)",
              "mengganti loop bersarang O(n²) menjadi O(n) dengan menyimpan hitungan di objek hash",
              "mengonversi objek iterable (seperti Set atau NodeList) menjadi array sejati",
              "elemen pertama yang masuk (First In) diproses pertama kali (First Out)"
            ],
            "a": 1,
            "explain": "Frequency Counter Pattern berperan untuk mengganti loop bersarang O(n²) menjadi O(n) dengan menyimpan hitungan di objek hash."
          }
        ]
      },
      {
        "id": "ds-8",
        "level": "Dasar",
        "title": "Set & Nilai Unik",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Struktur Data (Set & Nilai Unik), konsep atau sintaks yang berfungsi untuk menghapus seluruh elemen duplikat dari array secara otomatis adalah",
            "options": [
              "new Set(arr)",
              "Call Stack & Undo/Redo",
              "Imutabilitas String",
              "Separate Chaining"
            ],
            "a": 0,
            "explain": "new Set(arr) digunakan untuk menghapus seluruh elemen duplikat dari array secara otomatis."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Set & Nilai Unik), konsep atau sintaks yang berfungsi untuk memeriksa keberadaan anggota di dalam Set dalam waktu rata-rata O(1) adalah",
            "options": [
              "Hash Collision",
              "set.has(val)",
              "set.size",
              "Pemilihan Array vs Set"
            ],
            "a": 1,
            "explain": "set.has(val) digunakan untuk memeriksa keberadaan anggota di dalam Set dalam waktu rata-rata O(1)."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Set & Nilai Unik), konsep atau sintaks yang berfungsi untuk menambah elemen baru jika belum ada dan menghapus anggota tertentu dari Set adalah",
            "options": [
              "Kapan Map vs Object",
              "Head & Tail Pointer",
              "set.add() & set.delete()",
              "Overhead Memori prev"
            ],
            "a": 2,
            "explain": "set.add() & set.delete() digunakan untuk menambah elemen baru jika belum ada dan menghapus anggota tertentu dari Set."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Set & Nilai Unik), konsep atau sintaks yang berfungsi untuk properti jumlah elemen unik di dalam Set (berbeda dengan .length pada Array) adalah",
            "options": [
              "LRU Cache (Map + DLL)",
              "Root, Leaf & Height",
              "mid = low + Math.floor((high - low) / 2)",
              "set.size"
            ],
            "a": 3,
            "explain": "set.size digunakan untuk properti jumlah elemen unik di dalam Set (berbeda dengan .length pada Array)."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Set & Nilai Unik), konsep atau sintaks yang berfungsi untuk menggabungkan atau mencari irisan dua koleksi data unik secara bersih adalah",
            "options": [
              "Operasi Himpunan (Union/Intersection)",
              "Syarat Array Terurut",
              "Timsort (Array.prototype.sort)",
              "Container With Most Water"
            ],
            "a": 0,
            "explain": "Operasi Himpunan (Union/Intersection) digunakan untuk menggabungkan atau mencari irisan dua koleksi data unik secara bersih."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode Struktur Data berikut agar dapat menghapus seluruh elemen duplikat dari array secara otomatis:",
            "code": "const unik = [...new ___(arr)];",
            "accept": [
              "Set"
            ],
            "explain": "Gunakan Set untuk menghapus seluruh elemen duplikat dari array secara otomatis."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode Struktur Data berikut agar dapat memeriksa keberadaan anggota di dalam Set dalam waktu rata-rata O(1):",
            "code": "if (visited.___(node)) return;",
            "accept": [
              "has"
            ],
            "explain": "Gunakan has untuk memeriksa keberadaan anggota di dalam Set dalam waktu rata-rata O(1)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `set.add() & set.delete()` dalam topik Set & Nilai Unik (Struktur Data)?",
            "options": [
              "menghapus dan menambah elemen di awal array dengan biaya geser indeks O(n)",
              "penerapan nyata Stack untuk melacak pemanggilan fungsi dan riwayat batal editor",
              "menambah elemen baru jika belum ada dan menghapus anggota tertentu dari Set",
              "sifat string di JavaScript di mana setiap modifikasi menghasilkan string baru di memori"
            ],
            "a": 2,
            "explain": "set.add() & set.delete() berperan untuk menambah elemen baru jika belum ada dan menghapus anggota tertentu dari Set."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `set.size` dalam topik Set & Nilai Unik (Struktur Data)?",
            "options": [
              "penerapan Queue untuk penjadwalan job print, message broker, dan penelusuran level graf",
              "kondisi ketika dua kunci berbeda menghasilkan indeks hash yang sama di tabel",
              "memakai Array bila butuh akses indeks/duplikat dan Set bila butuh keanggotaan unik O(1)",
              "properti jumlah elemen unik di dalam Set (berbeda dengan .length pada Array)"
            ],
            "a": 3,
            "explain": "set.size berperan untuk properti jumlah elemen unik di dalam Set (berbeda dengan .length pada Array)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Operasi Himpunan (Union/Intersection)` dalam topik Set & Nilai Unik (Struktur Data)?",
            "options": [
              "menggabungkan atau mencari irisan dua koleksi data unik secara bersih",
              "menambah elemen baru jika belum ada dan menghapus anggota tertentu dari Set",
              "memilih Map saat kunci dinamis/sering ditambah-hapus, dan Object untuk struktur JSON statis",
              "penunjuk node pertama dan terakhir agar operasi tambah di awal/akhir tetap O(1)"
            ],
            "a": 0,
            "explain": "Operasi Himpunan (Union/Intersection) berperan untuk menggabungkan atau mencari irisan dua koleksi data unik secara bersih."
          }
        ]
      },
      {
        "id": "ds-9",
        "level": "Dasar",
        "title": "Map & Key-Value Dinamis",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Struktur Data (Map & Key-Value Dinamis), konsep atau sintaks yang berfungsi untuk koleksi pasangan key-value terurut yang menerima tipe kunci apa pun termasuk objek dan angka adalah",
            "options": [
              "In-Place Mutation",
              "Hapus Node O(1)",
              "Self-Balancing Tree (AVL/Red-Black)",
              "new Map()"
            ],
            "a": 3,
            "explain": "new Map() digunakan untuk koleksi pasangan key-value terurut yang menerima tipe kunci apa pun termasuk objek dan angka."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Map & Key-Value Dinamis), konsep atau sintaks yang berfungsi untuk menyimpan dan mengambil nilai berpasangan secara aman tanpa bentrok properti prototype adalah",
            "options": [
              "map.set() & map.get()",
              "Skewed Tree O(n)",
              "Rekursi vs Iteratif Stack",
              "Quick Sort"
            ],
            "a": 0,
            "explain": "map.set() & map.get() digunakan untuk menyimpan dan mengambil nilai berpasangan secara aman tanpa bentrok properti prototype."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Map & Key-Value Dinamis), konsep atau sintaks yang berfungsi untuk menjamin iterasi Map selalu mengikuti urutan penambahan entri (ideal untuk LRU Cache) adalah",
            "options": [
              "Merge Sort O(n log n)",
              "Urutan Insersi Map",
              "Deduplikasi In-Place",
              "Minimum Window Substring"
            ],
            "a": 1,
            "explain": "Urutan Insersi Map digunakan untuk menjamin iterasi Map selalu mengikuti urutan penambahan entri (ideal untuk LRU Cache)."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Map & Key-Value Dinamis), konsep atau sintaks yang berfungsi untuk peta berkunci objek yang tidak menghalangi Garbage Collector membersihkan kunci tak terpakai adalah",
            "options": [
              "Menghindari Rekomputasi O(n·k)",
              "Vertex (Simpul) & Edge (Sisi)",
              "WeakMap",
              "Visited Set Wajib"
            ],
            "a": 2,
            "explain": "WeakMap digunakan untuk peta berkunci objek yang tidak menghalangi Garbage Collector membersihkan kunci tak terpakai."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Map & Key-Value Dinamis), konsep atau sintaks yang berfungsi untuk memilih Map saat kunci dinamis/sering ditambah-hapus, dan Object untuk struktur JSON statis adalah",
            "options": [
              "DFS (Depth-First Search)",
              "Batasan Bobot Negatif",
              "Bottom-Up Tabulation",
              "Kapan Map vs Object"
            ],
            "a": 3,
            "explain": "Kapan Map vs Object digunakan untuk memilih Map saat kunci dinamis/sering ditambah-hapus, dan Object untuk struktur JSON statis."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode Struktur Data berikut agar dapat koleksi pasangan key-value terurut yang menerima tipe kunci apa pun termasuk objek dan angka:",
            "code": "const cache = new ___();",
            "accept": [
              "Map"
            ],
            "explain": "Gunakan Map untuk koleksi pasangan key-value terurut yang menerima tipe kunci apa pun termasuk objek dan angka."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode Struktur Data berikut agar dapat menyimpan dan mengambil nilai berpasangan secara aman tanpa bentrok properti prototype:",
            "code": "cache.___(\"kunci\", 42);",
            "accept": [
              "set"
            ],
            "explain": "Gunakan set untuk menyimpan dan mengambil nilai berpasangan secara aman tanpa bentrok properti prototype."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Urutan Insersi Map` dalam topik Map & Key-Value Dinamis (Struktur Data)?",
            "options": [
              "menghemat ruang memori O(1) dengan memodifikasi array langsung tanpa membuat array salinan",
              "menjamin iterasi Map selalu mengikuti urutan penambahan entri (ideal untuk LRU Cache)",
              "menghapus node yang referensinya sudah diketahui tanpa perlu mencari node pendahulunya",
              "menjaga tinggi pohon tetap logaritmik melalui rotasi otomatis saat insert/delete"
            ],
            "a": 1,
            "explain": "Urutan Insersi Map berperan untuk menjamin iterasi Map selalu mengikuti urutan penambahan entri (ideal untuk LRU Cache)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `WeakMap` dalam topik Map & Key-Value Dinamis (Struktur Data)?",
            "options": [
              "memungkinkan penelusuran dua arah maju dan mundur pada setiap node",
              "kondisi terburuk BST ketika data terurut dimasukkan tanpa penyeimbangan (menjadi seperti Linked List)",
              "peta berkunci objek yang tidak menghalangi Garbage Collector membersihkan kunci tak terpakai",
              "implementasi DFS memakai call stack rekursi atau stack eksplisit untuk menghindari stack overflow"
            ],
            "a": 2,
            "explain": "WeakMap berperan untuk peta berkunci objek yang tidak menghalangi Garbage Collector membersihkan kunci tak terpakai."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Kapan Map vs Object` dalam topik Map & Key-Value Dinamis (Struktur Data)?",
            "options": [
              "menjelajahi pohon lapis demi lapis dari atas ke bawah menggunakan Queue",
              "algoritma divide-and-conquer stabil yang membagi array lalu menggabungkannya terurut",
              "menghapus elemen duplikat pada array terurut memakai pointer baca dan pointer tulis",
              "memilih Map saat kunci dinamis/sering ditambah-hapus, dan Object untuk struktur JSON statis"
            ],
            "a": 3,
            "explain": "Kapan Map vs Object berperan untuk memilih Map saat kunci dinamis/sering ditambah-hapus, dan Object untuk struktur JSON statis."
          }
        ]
      },
      {
        "id": "ds-10",
        "level": "Dasar",
        "title": "Review Struktur Data Dasar",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Struktur Data (Review Struktur Data Dasar), konsep atau sintaks yang berfungsi untuk memakai Array bila butuh akses indeks/duplikat dan Set bila butuh keanggotaan unik O(1) adalah",
            "options": [
              "Opposite Direction Pointers",
              "Longest Substring Without Repeating",
              "Pemilihan Array vs Set",
              "Priority Queue"
            ],
            "a": 2,
            "explain": "Pemilihan Array vs Set digunakan untuk memakai Array bila butuh akses indeks/duplikat dan Set bila butuh keanggotaan unik O(1)."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Review Struktur Data Dasar), konsep atau sintaks yang berfungsi untuk membedakan Stack (tumpukan terakhir masuk) dari Queue (antrean pertama masuk) adalah",
            "options": [
              "Top-K Elements",
              "BFS (Breadth-First Search)",
              "Kompleksitas O((V+E) log V)",
              "LIFO vs FIFO"
            ],
            "a": 3,
            "explain": "LIFO vs FIFO digunakan untuk membedakan Stack (tumpukan terakhir masuk) dari Queue (antrean pertama masuk)."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Review Struktur Data Dasar), konsep atau sintaks yang berfungsi untuk mengganti Array.includes() di dalam loop dengan Set.has() agar waktu turun dari O(n²) ke O(n) adalah",
            "options": [
              "Lookup O(1) vs Linear O(n)",
              "Edge Relaxation",
              "Fibonacci O(2ⁿ) → O(n)",
              "Struktur Trie"
            ],
            "a": 0,
            "explain": "Lookup O(1) vs Linear O(n) digunakan untuk mengganti Array.includes() di dalam loop dengan Set.has() agar waktu turun dari O(n²) ke O(n)."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Review Struktur Data Dasar), konsep atau sintaks yang berfungsi untuk memahami bahwa spread hanya menyalin satu tingkat, sedangkan structuredClone() menyalin bersarang adalah",
            "options": [
              "Coin Change Minimum",
              "Shallow vs Deep Copy",
              "O(log n) Logarithmic",
              "Array.from()"
            ],
            "a": 1,
            "explain": "Shallow vs Deep Copy digunakan untuk memahami bahwa spread hanya menyalin satu tingkat, sedangkan structuredClone() menyalin bersarang."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Review Struktur Data Dasar), konsep atau sintaks yang berfungsi untuk menghemat ruang memori O(1) dengan memodifikasi array langsung tanpa membuat array salinan adalah",
            "options": [
              "slice() vs splice()",
              "Validasi Kurung Seimbang",
              "In-Place Mutation",
              "split() & join()"
            ],
            "a": 2,
            "explain": "In-Place Mutation digunakan untuk menghemat ruang memori O(1) dengan memodifikasi array langsung tanpa membuat array salinan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Pemilihan Array vs Set` dalam topik Review Struktur Data Dasar (Struktur Data)?",
            "options": [
              "mengganti Array.includes() di dalam loop dengan Set.has() agar waktu turun dari O(n²) ke O(n)",
              "membalik arah seluruh pointer next secara in-place memakai tiga pointer prev, curr, next",
              "memakai Array bila butuh akses indeks/duplikat dan Set bila butuh keanggotaan unik O(1)",
              "memangkas separuh ruang pencarian di setiap langkah perbandingan nilai node"
            ],
            "a": 2,
            "explain": "Pemilihan Array vs Set berperan untuk memakai Array bila butuh akses indeks/duplikat dan Set bila butuh keanggotaan unik O(1)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `LIFO vs FIFO` dalam topik Review Struktur Data Dasar (Struktur Data)?",
            "options": [
              "nilai seluruh subtree kiri lebih kecil dari node induk, dan subtree kanan lebih besar",
              "mengunjungi anak sebelum induk — cocok untuk menghapus pohon atau evaluasi ekspresi",
              "menerapkan pencarian biner pada rentang nilai hasil yang bersifat monotonik",
              "membedakan Stack (tumpukan terakhir masuk) dari Queue (antrean pertama masuk)"
            ],
            "a": 3,
            "explain": "LIFO vs FIFO berperan untuk membedakan Stack (tumpukan terakhir masuk) dari Queue (antrean pertama masuk)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Lookup O(1) vs Linear O(n)` dalam topik Review Struktur Data Dasar (Struktur Data)?",
            "options": [
              "mengganti Array.includes() di dalam loop dengan Set.has() agar waktu turun dari O(n²) ke O(n)",
              "menemukan posisi paling kiri elemen target pada array terurut yang memiliki duplikat",
              "menempatkan pointer kiri dan kanan di kedua ujung array terurut lalu bergerak mendekat",
              "masalah klasik yang diselesaikan O(n) memadukan Sliding Window dengan Map/Set"
            ],
            "a": 0,
            "explain": "Lookup O(1) vs Linear O(n) berperan untuk mengganti Array.includes() di dalam loop dengan Set.has() agar waktu turun dari O(n²) ke O(n)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Shallow vs Deep Copy` dalam topik Review Struktur Data Dasar (Struktur Data)?",
            "options": [
              "memperlebar sisi kanan dan menyusutkan sisi kiri saat syarat jendela terpenuhi atau dilanggar",
              "memahami bahwa spread hanya menyalin satu tingkat, sedangkan structuredClone() menyalin bersarang",
              "menemukan K item terbesar/tersering dalam O(n log k) menggunakan Min-Heap berukuran K",
              "menemukan jalur terpendek pada graf tak berbobot dengan menjelajah lapis demi lapis via Queue"
            ],
            "a": 1,
            "explain": "Shallow vs Deep Copy berperan untuk memahami bahwa spread hanya menyalin satu tingkat, sedangkan structuredClone() menyalin bersarang."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `In-Place Mutation` dalam topik Review Struktur Data Dasar (Struktur Data)?",
            "options": [
              "graf di mana tiap sisi memiliki bobot jarak, biaya, atau latensi",
              "memperbarui jarak terpendek tetangga bila jalur melalui simpul saat ini lebih murah",
              "menghemat ruang memori O(1) dengan memodifikasi array langsung tanpa membuat array salinan",
              "penurunan drastis waktu eksekusi berkat caching hasil sub-masalah sebelumnya"
            ],
            "a": 2,
            "explain": "In-Place Mutation berperan untuk menghemat ruang memori O(1) dengan memodifikasi array langsung tanpa membuat array salinan."
          }
        ]
      },
      {
        "id": "ds-11",
        "level": "Menengah",
        "title": "Stack & Queue",
        "exercises": [
          {
            "type": "mc",
            "q": "Stack bekerja dengan prinsip:",
            "options": [
              "FIFO (first in first out)",
              "LIFO (last in first out)",
              "Acak",
              "Prioritas"
            ],
            "a": 1,
            "explain": "Elemen terakhir masuk = elemen pertama keluar (tumpukan piring)."
          },
          {
            "type": "mc",
            "q": "Queue (antrian) bekerja dengan prinsip:",
            "options": [
              "LIFO",
              "FIFO",
              "LIFO dan FIFO",
              "Stack"
            ],
            "a": 1,
            "explain": "Pertama masuk = pertama keluar (antrian ATM)."
          },
          {
            "type": "fill",
            "q": "Operasi MENAMBAH elemen ke stack disebut:",
            "code": "stack.___(5);",
            "accept": [
              "push"
            ],
            "explain": "push = menambah ke puncak stack."
          },
          {
            "type": "arrange",
            "q": "Stack: push(1), push(2), pop(). Susun jejak operasi yang benar:",
            "blocks": [
              "push(1) → [1]",
              "push(2) → [1,2]",
              "pop() → keluar 2, sisa [1]"
            ],
            "explain": "Pop selalu mengambil dari puncak (LIFO)."
          },
          {
            "type": "mc",
            "q": "Memeriksa keseimbangan tanda kurung \"( [ ] )\" paling natural dengan:",
            "options": [
              "Queue",
              "Stack",
              "Array biasa",
              "Object"
            ],
            "a": 1,
            "explain": "Buka terakhir harus tutup pertama → LIFO = stack."
          },
          {
            "type": "mc",
            "q": "Karakteristik Singly Linked List:",
            "options": [
              "Tiap node menyimpan nilai data dan pointer referensi ke node berikutnya (next)",
              "Hanya array",
              "Pohon bercabang",
              "Tabel hash"
            ],
            "a": 0,
            "explain": "Linked list terdiri dari simpul yang saling terhubung pointer next."
          },
          {
            "type": "fill",
            "q": "Lengkapi properti penunjuk ke node berikutnya pada linked list:",
            "code": "const lanjut = sekarang.___;",
            "accept": [
              "next"
            ],
            "explain": "node.next."
          },
          {
            "type": "arrange",
            "q": "Susun node linked list manual:",
            "blocks": [
              "const nodeB = { val: 2, next: null };",
              "const nodeA = { val: 1, next: nodeB };"
            ],
            "explain": "nodeA -> nodeB."
          },
          {
            "type": "mc",
            "q": "Keunggulan Linked List dibanding Array saat penyisipan di awal (prepend):",
            "options": [
              "O(1) tanpa perlu menggeser seluruh elemen lain di memori",
              "Lebih hemat memori",
              "Akses indeks lebih cepat",
              "O(log n)"
            ],
            "a": 0,
            "explain": "Menyisipkan di kepala linked list hanya mengubah pointer head (O(1))."
          },
          {
            "type": "code",
            "q": "Buat fungsi cariMaks(arr) yang mengembalikan nilai terbesar:",
            "fn": "cariMaks",
            "solution": "function cariMaks(arr) { return Math.max(...arr); }",
            "tests": [
              {
                "args": [
                  [
                    3,
                    9,
                    2
                  ]
                ],
                "expected": 9
              }
            ],
            "explain": "Math.max(...arr)."
          }
        ]
      },
      {
        "id": "ds-12",
        "level": "Menengah",
        "title": "Searching",
        "exercises": [
          {
            "type": "mc",
            "q": "Syarat binary search bisa dipakai:",
            "options": [
              "Data acak",
              "Data sudah terurut",
              "Data bertipe string",
              "Data unik semua"
            ],
            "a": 1,
            "explain": "Binary search membuang separuh ruang dengan membandingkan tengah."
          },
          {
            "type": "code",
            "q": "Buat cariLinear(arr, x) → index x atau -1:",
            "fn": "cariLinear",
            "starter": "function cariLinear(arr, x) {\n  \n}",
            "solution": "function cariLinear(arr, x) { for (let i = 0; i < arr.length; i++) if (arr[i] === x) return i; return -1; }",
            "tests": [
              {
                "args": [
                  [
                    4,
                    8,
                    15
                  ],
                  15
                ],
                "expected": 2
              },
              {
                "args": [
                  [
                    1,
                    2
                  ],
                  9
                ],
                "expected": -1
              }
            ],
            "explain": "Telusuri dari depan; kembalikan index atau -1."
          },
          {
            "type": "fill",
            "q": "Lengkapi kompleksitas waktu binary search (logaritmik terhadap banyak data):",
            "code": "binary search: O(log ___)",
            "accept": [
              "n"
            ],
            "explain": "O(log n) — tiap langkah membuang separuh."
          },
          {
            "type": "mc",
            "q": "Kenapa linear search tetap berguna meski lebih lambat?",
            "options": [
              "Selalu lebih cepat",
              "Tidak butuh data terurut",
              "Lebih hemat memori",
              "Hanya bekerja di JS"
            ],
            "a": 1,
            "explain": "Data apa pun (tak harus terurut) langsung bisa dicari."
          },
          {
            "type": "arrange",
            "q": "Urutkan langkah binary search mencari x pada data terurut:",
            "blocks": [
              "Cek elemen tengah",
              "Tengah == x? berhenti",
              "Tengah < x? geser batas kiri ke kanan tengah",
              "Tengah > x? geser batas kanan ke kiri tengah",
              "Ulangi selama batas kiri ≤ kanan"
            ],
            "explain": "Tiap langkah membuang separuh kandidat lewat perbandingan dengan nilai tengah."
          },
          {
            "type": "mc",
            "q": "Karakteristik Binary Search Tree (BST):",
            "options": [
              "Nilai anak kiri selalu lebih kecil, dan anak kanan selalu lebih besar dari root",
              "Semua anak sama nilainya",
              "Hanya punya 1 anak",
              "Tidak ada aturan"
            ],
            "a": 0,
            "explain": "Kiri < Parent < Kanan menjamin pencarian efisien."
          },
          {
            "type": "fill",
            "q": "Cek anak kiri BST:\nconst kiri = root.___;",
            "code": "const kiri = root.___;",
            "accept": [
              "left"
            ],
            "explain": "root.left."
          },
          {
            "type": "arrange",
            "q": "Susun pohon biner sederhana:",
            "blocks": [
              "const left = { val: 5, left: null, right: null };",
              "const right = { val: 15, left: null, right: null };",
              "const root = { val: 10, left, right };"
            ],
            "explain": "BST root 10 dengan anak 5 dan 15."
          },
          {
            "type": "mc",
            "q": "Kompleksitas pencarian Binary Search pada array yang sudah terurut:",
            "options": [
              "O(log n)",
              "O(n)",
              "O(1)",
              "O(n^2)"
            ],
            "a": 0,
            "explain": "Binary search membagi ruang pencarian menjadi setengah tiap langkah (O(log n))."
          },
          {
            "type": "fill",
            "q": "Bagi rentang binary search menjadi dua:\nconst mid = Math.floor((low + high) / ___);",
            "code": "const mid = Math.floor((low + high) / ___);",
            "accept": [
              "2"
            ],
            "explain": "Membagi rentang dengan 2."
          }
        ]
      },
      {
        "id": "ds-13",
        "level": "Menengah",
        "title": "Singly Linked List",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Struktur Data (Singly Linked List), konsep atau sintaks yang berfungsi untuk elemen dasar Linked List yang menyimpan data dan pointer menuju node berikutnya adalah",
            "options": [
              "Sequential Access O(n)",
              "Invarian BST",
              "Post-Order (Kiri-Kanan-Akar)",
              "Node (value + next)"
            ],
            "a": 3,
            "explain": "Node (value + next) digunakan untuk elemen dasar Linked List yang menyimpan data dan pointer menuju node berikutnya."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Singly Linked List), konsep atau sintaks yang berfungsi untuk penunjuk node pertama dan terakhir agar operasi tambah di awal/akhir tetap O(1) adalah",
            "options": [
              "Head & Tail Pointer",
              "Pre-Order (Akar-Kiri-Kanan)",
              "Lower Bound / First Occurrence",
              "Opposite Direction Pointers"
            ],
            "a": 0,
            "explain": "Head & Tail Pointer digunakan untuk penunjuk node pertama dan terakhir agar operasi tambah di awal/akhir tetap O(1)."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Singly Linked List), konsep atau sintaks yang berfungsi untuk menyisipkan elemen di depan daftar jauh lebih cepat dibanding unshift() pada Array adalah",
            "options": [
              "Bubble / Insertion Sort O(n²)",
              "Insert di Head O(1)",
              "Dynamic-Size Window",
              "Top-K Elements"
            ],
            "a": 1,
            "explain": "Insert di Head O(1) digunakan untuk menyisipkan elemen di depan daftar jauh lebih cepat dibanding unshift() pada Array."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Singly Linked List), konsep atau sintaks yang berfungsi untuk kelemahan Linked List karena tidak mendukung lompat langsung via indeks seperti array[i] adalah",
            "options": [
              "Insert & Extract-Min O(log n)",
              "Weighted Graph",
              "Sequential Access O(n)",
              "Edge Relaxation"
            ],
            "a": 2,
            "explain": "Sequential Access O(n) digunakan untuk kelemahan Linked List karena tidak mendukung lompat langsung via indeks seperti array[i]."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Singly Linked List), konsep atau sintaks yang berfungsi untuk membalik arah seluruh pointer next secara in-place memakai tiga pointer prev, curr, next adalah",
            "options": [
              "Algoritma Dijkstra",
              "Top-Down Memoization",
              "Coin Change Minimum",
              "Reverse Linked List"
            ],
            "a": 3,
            "explain": "Reverse Linked List digunakan untuk membalik arah seluruh pointer next secara in-place memakai tiga pointer prev, curr, next."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Node (value + next)` dalam topik Singly Linked List (Struktur Data)?",
            "options": [
              "elemen pertama yang masuk (First In) diproses pertama kali (First Out)",
              "mengambil kode numerik UTF-16 karakter untuk perhitungan frekuensi huruf atau sandi",
              "mengganti loop bersarang O(n²) menjadi O(n) dengan menyimpan hitungan di objek hash",
              "elemen dasar Linked List yang menyimpan data dan pointer menuju node berikutnya"
            ],
            "a": 3,
            "explain": "Node (value + next) berperan untuk elemen dasar Linked List yang menyimpan data dan pointer menuju node berikutnya."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Head & Tail Pointer` dalam topik Singly Linked List (Struktur Data)?",
            "options": [
              "penunjuk node pertama dan terakhir agar operasi tambah di awal/akhir tetap O(1)",
              "mengubah pasangan kunci-nilai objek menjadi array tuple [key, value]",
              "koleksi pasangan key-value terurut yang menerima tipe kunci apa pun termasuk objek dan angka",
              "mengganti Array.includes() di dalam loop dengan Set.has() agar waktu turun dari O(n²) ke O(n)"
            ],
            "a": 0,
            "explain": "Head & Tail Pointer berperan untuk penunjuk node pertama dan terakhir agar operasi tambah di awal/akhir tetap O(1)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Insert di Head O(1)` dalam topik Singly Linked List (Struktur Data)?",
            "options": [
              "membedakan Stack (tumpukan terakhir masuk) dari Queue (antrean pertama masuk)",
              "menyisipkan elemen di depan daftar jauh lebih cepat dibanding unshift() pada Array",
              "kelemahan Linked List karena tidak mendukung lompat langsung via indeks seperti array[i]",
              "nilai seluruh subtree kiri lebih kecil dari node induk, dan subtree kanan lebih besar"
            ],
            "a": 1,
            "explain": "Insert di Head O(1) berperan untuk menyisipkan elemen di depan daftar jauh lebih cepat dibanding unshift() pada Array."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Sequential Access O(n)` dalam topik Singly Linked List (Struktur Data)?",
            "options": [
              "node bantu di kedua ujung agar kode insert/delete bebas dari percabangan null rumit",
              "mengunjungi induk sebelum anak — cocok untuk menyalin atau menserialisasi struktur pohon",
              "kelemahan Linked List karena tidak mendukung lompat langsung via indeks seperti array[i]",
              "menemukan posisi paling kiri elemen target pada array terurut yang memiliki duplikat"
            ],
            "a": 2,
            "explain": "Sequential Access O(n) berperan untuk kelemahan Linked List karena tidak mendukung lompat langsung via indeks seperti array[i]."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Reverse Linked List` dalam topik Singly Linked List (Struktur Data)?",
            "options": [
              "hanya butuh paling banyak ~20 langkah perbandingan untuk mencari di antara 1 juta elemen",
              "algoritma sederhana yang hanya efisien pada koleksi sangat kecil atau hampir terurut",
              "memperlebar sisi kanan dan menyusutkan sisi kiri saat syarat jendela terpenuhi atau dilanggar",
              "membalik arah seluruh pointer next secara in-place memakai tiga pointer prev, curr, next"
            ],
            "a": 3,
            "explain": "Reverse Linked List berperan untuk membalik arah seluruh pointer next secara in-place memakai tiga pointer prev, curr, next."
          }
        ]
      },
      {
        "id": "ds-14",
        "level": "Menengah",
        "title": "Doubly Linked List",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Struktur Data (Doubly Linked List), konsep atau sintaks yang berfungsi untuk memungkinkan penelusuran dua arah maju dan mundur pada setiap node adalah",
            "options": [
              "Container With Most Water",
              "Representasi Array Heap",
              "Pointer prev & next",
              "Directed vs Undirected Graph"
            ],
            "a": 2,
            "explain": "Pointer prev & next digunakan untuk memungkinkan penelusuran dua arah maju dan mundur pada setiap node."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Doubly Linked List), konsep atau sintaks yang berfungsi untuk menghapus node yang referensinya sudah diketahui tanpa perlu mencari node pendahulunya adalah",
            "options": [
              "Adjacency Matrix",
              "Connected Components",
              "Optimal Substructure",
              "Hapus Node O(1)"
            ],
            "a": 3,
            "explain": "Hapus Node O(1) digunakan untuk menghapus node yang referensinya sudah diketahui tanpa perlu mencari node pendahulunya."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Doubly Linked List), konsep atau sintaks yang berfungsi untuk kombinasi klasik Map untuk akses O(1) dan Doubly Linked List untuk eviksi item terlama O(1) adalah",
            "options": [
              "LRU Cache (Map + DLL)",
              "Overlapping Subproblems",
              "Space Optimization O(1)",
              "Compressed Trie (Radix Tree)"
            ],
            "a": 0,
            "explain": "LRU Cache (Map + DLL) digunakan untuk kombinasi klasik Map untuk akses O(1) dan Doubly Linked List untuk eviksi item terlama O(1)."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Doubly Linked List), konsep atau sintaks yang berfungsi untuk biaya tambahan satu pointer ekstra per node dibanding Singly Linked List adalah",
            "options": [
              "Kompleksitas O(L)",
              "Overhead Memori prev",
              "push() & pop()",
              "Operasi peek()"
            ],
            "a": 1,
            "explain": "Overhead Memori prev digunakan untuk biaya tambahan satu pointer ekstra per node dibanding Singly Linked List."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Doubly Linked List), konsep atau sintaks yang berfungsi untuk node bantu di kedua ujung agar kode insert/delete bebas dari percabangan null rumit adalah",
            "options": [
              "Operasi push & pop Stack",
              "Deque (Double-Ended Queue)",
              "Sentinel Dummy Head/Tail",
              "Hash Table Lookup O(1)"
            ],
            "a": 2,
            "explain": "Sentinel Dummy Head/Tail digunakan untuk node bantu di kedua ujung agar kode insert/delete bebas dari percabangan null rumit."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Pointer prev & next` dalam topik Doubly Linked List (Struktur Data)?",
            "options": [
              "penunjuk node pertama dan terakhir agar operasi tambah di awal/akhir tetap O(1)",
              "biaya tambahan satu pointer ekstra per node dibanding Singly Linked List",
              "memungkinkan penelusuran dua arah maju dan mundur pada setiap node",
              "menghasilkan seluruh nilai Binary Search Tree dalam urutan menaik (sorted)"
            ],
            "a": 2,
            "explain": "Pointer prev & next berperan untuk memungkinkan penelusuran dua arah maju dan mundur pada setiap node."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Hapus Node O(1)` dalam topik Doubly Linked List (Struktur Data)?",
            "options": [
              "istilah akar puncak pohon, simpul daun tanpa anak, dan kedalaman maksimum pohon",
              "menghitung indeks tengah secara aman dari overflow batas integer",
              "fungsi pembanding wajib saat mengurutkan angka di JS agar 10 tidak ditaruh sebelum 2",
              "menghapus node yang referensinya sudah diketahui tanpa perlu mencari node pendahulunya"
            ],
            "a": 3,
            "explain": "Hapus Node O(1) berperan untuk menghapus node yang referensinya sudah diketahui tanpa perlu mencari node pendahulunya."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `LRU Cache (Map + DLL)` dalam topik Doubly Linked List (Struktur Data)?",
            "options": [
              "kombinasi klasik Map untuk akses O(1) dan Doubly Linked List untuk eviksi item terlama O(1)",
              "algoritma hibrida stabil yang digunakan mesin JS modern untuk mengurutkan array",
              "menggeser pointer sisi terpendek secara greedy untuk memaksimalkan luas wadah",
              "anak kiri di 2i+1, anak kanan di 2i+2, dan induk di Math.floor((i-1)/2) tanpa pointer"
            ],
            "a": 0,
            "explain": "LRU Cache (Map + DLL) berperan untuk kombinasi klasik Map untuk akses O(1) dan Doubly Linked List untuk eviksi item terlama O(1)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Overhead Memori prev` dalam topik Doubly Linked List (Struktur Data)?",
            "options": [
              "pohon biner lengkap di mana nilai akar selalu merupakan elemen terkecil atau terbesar",
              "biaya tambahan satu pointer ekstra per node dibanding Singly Linked List",
              "matriks V×V dengan cek sisi O(1) namun boros memori O(V²) pada graf besar",
              "menghitung jumlah pulau atau klaster simpul yang saling terhubung pada graf"
            ],
            "a": 1,
            "explain": "Overhead Memori prev berperan untuk biaya tambahan satu pointer ekstra per node dibanding Singly Linked List."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Sentinel Dummy Head/Tail` dalam topik Doubly Linked List (Struktur Data)?",
            "options": [
              "mengurutkan simpul DAG agar setiap dependensi diproses sebelum modul yang membutuhkannya",
              "ciri masalah di mana sub-masalah identik dihitung berulang kali pada rekursi naif",
              "node bantu di kedua ujung agar kode insert/delete bebas dari percabangan null rumit",
              "menyimpan hanya 1–2 variabel terakhir bila dp[i] hanya bergantung pada dp[i-1] dan dp[i-2]"
            ],
            "a": 2,
            "explain": "Sentinel Dummy Head/Tail berperan untuk node bantu di kedua ujung agar kode insert/delete bebas dari percabangan null rumit."
          }
        ]
      },
      {
        "id": "ds-15",
        "level": "Menengah",
        "title": "Binary Search Tree Dasar",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Struktur Data (Binary Search Tree Dasar), konsep atau sintaks yang berfungsi untuk nilai seluruh subtree kiri lebih kecil dari node induk, dan subtree kanan lebih besar adalah",
            "options": [
              "Bottom-Up Tabulation",
              "Invarian BST",
              "Flag isEndOfWord",
              "Time vs Space Trade-off"
            ],
            "a": 1,
            "explain": "Invarian BST digunakan untuk nilai seluruh subtree kiri lebih kecil dari node induk, dan subtree kanan lebih besar."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Binary Search Tree Dasar), konsep atau sintaks yang berfungsi untuk memangkas separuh ruang pencarian di setiap langkah perbandingan nilai node adalah",
            "options": [
              "O(n²) Quadratic",
              "Prinsip LIFO",
              "Pencarian BST Seimbang O(log n)",
              "Circular Queue"
            ],
            "a": 2,
            "explain": "Pencarian BST Seimbang O(log n) digunakan untuk memangkas separuh ruang pencarian di setiap langkah perbandingan nilai node."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Binary Search Tree Dasar), konsep atau sintaks yang berfungsi untuk kondisi terburuk BST ketika data terurut dimasukkan tanpa penyeimbangan (menjadi seperti Linked List) adalah",
            "options": [
              "Enqueue & Dequeue",
              "Palindrome Check",
              "new Set(arr)",
              "Skewed Tree O(n)"
            ],
            "a": 3,
            "explain": "Skewed Tree O(n) digunakan untuk kondisi terburuk BST ketika data terurut dimasukkan tanpa penyeimbangan (menjadi seperti Linked List)."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Binary Search Tree Dasar), konsep atau sintaks yang berfungsi untuk menjaga tinggi pohon tetap logaritmik melalui rotasi otomatis saat insert/delete adalah",
            "options": [
              "Self-Balancing Tree (AVL/Red-Black)",
              "Frequency Counter Pattern",
              "map.set() & map.get()",
              "Shallow vs Deep Copy"
            ],
            "a": 0,
            "explain": "Self-Balancing Tree (AVL/Red-Black) digunakan untuk menjaga tinggi pohon tetap logaritmik melalui rotasi otomatis saat insert/delete."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Binary Search Tree Dasar), konsep atau sintaks yang berfungsi untuk istilah akar puncak pohon, simpul daun tanpa anak, dan kedalaman maksimum pohon adalah",
            "options": [
              "Lookup O(1) vs Linear O(n)",
              "Root, Leaf & Height",
              "Reverse Linked List",
              "Pencarian BST Seimbang O(log n)"
            ],
            "a": 1,
            "explain": "Root, Leaf & Height digunakan untuk istilah akar puncak pohon, simpul daun tanpa anak, dan kedalaman maksimum pohon."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Invarian BST` dalam topik Binary Search Tree Dasar (Struktur Data)?",
            "options": [
              "menghapus elemen duplikat pada array terurut memakai pointer baca dan pointer tulis",
              "nilai seluruh subtree kiri lebih kecil dari node induk, dan subtree kanan lebih besar",
              "mencari rentang terpendek yang memuat seluruh karakter target memakai hitungan frekuensi",
              "representasi graf hemat memori O(V+E) yang paling ideal untuk graf jarang (sparse graph)"
            ],
            "a": 1,
            "explain": "Invarian BST berperan untuk nilai seluruh subtree kiri lebih kecil dari node induk, dan subtree kanan lebih besar."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Pencarian BST Seimbang O(log n)` dalam topik Binary Search Tree Dasar (Struktur Data)?",
            "options": [
              "komponen pembentuk graf untuk memodelkan jejaring sosial, peta jalan, dan dependensi",
              "mencegah loop tak berujung saat menjelajahi graf yang mengandung siklus",
              "memangkas separuh ruang pencarian di setiap langkah perbandingan nilai node",
              "pengembangan Dijkstra dengan fungsi heuristik jarak agar pencarian rute peta jauh lebih cepat"
            ],
            "a": 2,
            "explain": "Pencarian BST Seimbang O(log n) berperan untuk memangkas separuh ruang pencarian di setiap langkah perbandingan nilai node."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Skewed Tree O(n)` dalam topik Binary Search Tree Dasar (Struktur Data)?",
            "options": [
              "alasan Dijkstra gagal pada bobot negatif sehingga perlu Bellman-Ford untuk kasus tersebut",
              "mengisi tabel array DP secara iteratif dari kasus dasar menuju target tanpa risiko stack overflow",
              "penanda pada simpul Trie bahwa jalur dari akar hingga simpul tersebut membentuk kata utuh",
              "kondisi terburuk BST ketika data terurut dimasukkan tanpa penyeimbangan (menjadi seperti Linked List)"
            ],
            "a": 3,
            "explain": "Skewed Tree O(n) berperan untuk kondisi terburuk BST ketika data terurut dimasukkan tanpa penyeimbangan (menjadi seperti Linked List)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Self-Balancing Tree (AVL/Red-Black)` dalam topik Binary Search Tree Dasar (Struktur Data)?",
            "options": [
              "menjaga tinggi pohon tetap logaritmik melalui rotasi otomatis saat insert/delete",
              "penerapan utama Trie untuk menemukan seluruh kata berawalan prefiks tertentu",
              "loop bersarang dua tingkat yang mulai melambat drastis saat N mencapai puluhan ribu",
              "elemen terakhir yang masuk (Last In) adalah elemen pertama yang keluar (First Out)"
            ],
            "a": 0,
            "explain": "Self-Balancing Tree (AVL/Red-Black) berperan untuk menjaga tinggi pohon tetap logaritmik melalui rotasi otomatis saat insert/delete."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Root, Leaf & Height` dalam topik Binary Search Tree Dasar (Struktur Data)?",
            "options": [
              "membuat salinan dangkal (shallow copy) array secara deklaratif dan ringkas",
              "istilah akar puncak pohon, simpul daun tanpa anak, dan kedalaman maksimum pohon",
              "menambah elemen di belakang antrean dan mengeluarkan elemen dari depan antrean",
              "memeriksa kesamaan string dari depan dan belakang secara efisien memakai dua pointer O(n)"
            ],
            "a": 1,
            "explain": "Root, Leaf & Height berperan untuk istilah akar puncak pohon, simpul daun tanpa anak, dan kedalaman maksimum pohon."
          }
        ]
      },
      {
        "id": "ds-16",
        "level": "Menengah",
        "title": "Tree Traversal",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Struktur Data (Tree Traversal), konsep atau sintaks yang berfungsi untuk menghasilkan seluruh nilai Binary Search Tree dalam urutan menaik (sorted) adalah",
            "options": [
              "In-Order (Kiri-Akar-Kanan)",
              "split() & join()",
              "Object.entries()",
              "new Map()"
            ],
            "a": 0,
            "explain": "In-Order (Kiri-Akar-Kanan) digunakan untuk menghasilkan seluruh nilai Binary Search Tree dalam urutan menaik (sorted)."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Tree Traversal), konsep atau sintaks yang berfungsi untuk mengunjungi induk sebelum anak — cocok untuk menyalin atau menserialisasi struktur pohon adalah",
            "options": [
              "Operasi Himpunan (Union/Intersection)",
              "Pre-Order (Akar-Kiri-Kanan)",
              "LIFO vs FIFO",
              "Sequential Access O(n)"
            ],
            "a": 1,
            "explain": "Pre-Order (Akar-Kiri-Kanan) digunakan untuk mengunjungi induk sebelum anak — cocok untuk menyalin atau menserialisasi struktur pohon."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Tree Traversal), konsep atau sintaks yang berfungsi untuk mengunjungi anak sebelum induk — cocok untuk menghapus pohon atau evaluasi ekspresi adalah",
            "options": [
              "Insert di Head O(1)",
              "Sentinel Dummy Head/Tail",
              "Post-Order (Kiri-Kanan-Akar)",
              "Pre-Order (Akar-Kiri-Kanan)"
            ],
            "a": 2,
            "explain": "Post-Order (Kiri-Kanan-Akar) digunakan untuk mengunjungi anak sebelum induk — cocok untuk menghapus pohon atau evaluasi ekspresi."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Tree Traversal), konsep atau sintaks yang berfungsi untuk menjelajahi pohon lapis demi lapis dari atas ke bawah menggunakan Queue adalah",
            "options": [
              "In-Order (Kiri-Akar-Kanan)",
              "Kompleksitas O(log n)",
              "Bubble / Insertion Sort O(n²)",
              "Level-Order (BFS)"
            ],
            "a": 3,
            "explain": "Level-Order (BFS) digunakan untuk menjelajahi pohon lapis demi lapis dari atas ke bawah menggunakan Queue."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Tree Traversal), konsep atau sintaks yang berfungsi untuk implementasi DFS memakai call stack rekursi atau stack eksplisit untuk menghindari stack overflow adalah",
            "options": [
              "Rekursi vs Iteratif Stack",
              "Comparator (a, b) => a - b",
              "Fixed-Size Window",
              "Insert & Extract-Min O(log n)"
            ],
            "a": 0,
            "explain": "Rekursi vs Iteratif Stack digunakan untuk implementasi DFS memakai call stack rekursi atau stack eksplisit untuk menghindari stack overflow."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `In-Order (Kiri-Akar-Kanan)` dalam topik Tree Traversal (Struktur Data)?",
            "options": [
              "menghasilkan seluruh nilai Binary Search Tree dalam urutan menaik (sorted)",
              "penurunan drastis waktu eksekusi berkat caching hasil sub-masalah sebelumnya",
              "pohon karakter di mana simpul berbagi prefiks awal kata untuk pencarian cepat O(L)",
              "penelusuran sekali jalan (linear) vs pengurutan optimal (Merge/Quick Sort)"
            ],
            "a": 0,
            "explain": "In-Order (Kiri-Akar-Kanan) berperan untuk menghasilkan seluruh nilai Binary Search Tree dalam urutan menaik (sorted)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Pre-Order (Akar-Kiri-Kanan)` dalam topik Tree Traversal (Struktur Data)?",
            "options": [
              "input terpotong separuh di tiap langkah (Binary Search, operasi BST seimbang)",
              "mengunjungi induk sebelum anak — cocok untuk menyalin atau menserialisasi struktur pohon",
              "mengonversi objek iterable (seperti Set atau NodeList) menjadi array sejati",
              "elemen pertama yang masuk (First In) diproses pertama kali (First Out)"
            ],
            "a": 1,
            "explain": "Pre-Order (Akar-Kiri-Kanan) berperan untuk mengunjungi induk sebelum anak — cocok untuk menyalin atau menserialisasi struktur pohon."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Post-Order (Kiri-Kanan-Akar)` dalam topik Tree Traversal (Struktur Data)?",
            "options": [
              "masalah klasik yang diselesaikan optimal dalam O(n) menggunakan struktur Stack",
              "memecah string menjadi array substring lalu menggabungkannya kembali",
              "mengunjungi anak sebelum induk — cocok untuk menghapus pohon atau evaluasi ekspresi",
              "mengubah pasangan kunci-nilai objek menjadi array tuple [key, value]"
            ],
            "a": 2,
            "explain": "Post-Order (Kiri-Kanan-Akar) berperan untuk mengunjungi anak sebelum induk — cocok untuk menghapus pohon atau evaluasi ekspresi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Level-Order (BFS)` dalam topik Tree Traversal (Struktur Data)?",
            "options": [
              "menangani kolisi hash dengan menyimpan daftar elemen pada bucket indeks yang sama",
              "menggabungkan atau mencari irisan dua koleksi data unik secara bersih",
              "membedakan Stack (tumpukan terakhir masuk) dari Queue (antrean pertama masuk)",
              "menjelajahi pohon lapis demi lapis dari atas ke bawah menggunakan Queue"
            ],
            "a": 3,
            "explain": "Level-Order (BFS) berperan untuk menjelajahi pohon lapis demi lapis dari atas ke bawah menggunakan Queue."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Rekursi vs Iteratif Stack` dalam topik Tree Traversal (Struktur Data)?",
            "options": [
              "implementasi DFS memakai call stack rekursi atau stack eksplisit untuk menghindari stack overflow",
              "memakai Array bila butuh akses indeks/duplikat dan Set bila butuh keanggotaan unik O(1)",
              "menyisipkan elemen di depan daftar jauh lebih cepat dibanding unshift() pada Array",
              "node bantu di kedua ujung agar kode insert/delete bebas dari percabangan null rumit"
            ],
            "a": 0,
            "explain": "Rekursi vs Iteratif Stack berperan untuk implementasi DFS memakai call stack rekursi atau stack eksplisit untuk menghindari stack overflow."
          }
        ]
      },
      {
        "id": "ds-17",
        "level": "Menengah",
        "title": "Binary Search Algorithm",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Struktur Data (Binary Search Algorithm), konsep atau sintaks yang berfungsi untuk prasyarat mutlak agar pencarian biner dapat membuang setengah rentang pencarian adalah",
            "options": [
              "LRU Cache (Map + DLL)",
              "Root, Leaf & Height",
              "mid = low + Math.floor((high - low) / 2)",
              "Syarat Array Terurut"
            ],
            "a": 3,
            "explain": "Syarat Array Terurut digunakan untuk prasyarat mutlak agar pencarian biner dapat membuang setengah rentang pencarian."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Binary Search Algorithm), konsep atau sintaks yang berfungsi untuk menghitung indeks tengah secara aman dari overflow batas integer adalah",
            "options": [
              "mid = low + Math.floor((high - low) / 2)",
              "Syarat Array Terurut",
              "Timsort (Array.prototype.sort)",
              "Container With Most Water"
            ],
            "a": 0,
            "explain": "mid = low + Math.floor((high - low) / 2) digunakan untuk menghitung indeks tengah secara aman dari overflow batas integer."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Binary Search Algorithm), konsep atau sintaks yang berfungsi untuk hanya butuh paling banyak ~20 langkah perbandingan untuk mencari di antara 1 juta elemen adalah",
            "options": [
              "Two Sum pada Array Terurut",
              "Kompleksitas O(log n)",
              "Min-Heap & Max-Heap",
              "Adjacency Matrix"
            ],
            "a": 1,
            "explain": "Kompleksitas O(log n) digunakan untuk hanya butuh paling banyak ~20 langkah perbandingan untuk mencari di antara 1 juta elemen."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Binary Search Algorithm), konsep atau sintaks yang berfungsi untuk menemukan posisi paling kiri elemen target pada array terurut yang memiliki duplikat adalah",
            "options": [
              "Adjacency List",
              "Topological Sort (Kahn/DFS)",
              "Lower Bound / First Occurrence",
              "Overlapping Subproblems"
            ],
            "a": 2,
            "explain": "Lower Bound / First Occurrence digunakan untuk menemukan posisi paling kiri elemen target pada array terurut yang memiliki duplikat."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Binary Search Algorithm), konsep atau sintaks yang berfungsi untuk menerapkan pencarian biner pada rentang nilai hasil yang bersifat monotonik adalah",
            "options": [
              "A* Search Heuristic",
              "Recurrence Relation (Transition)",
              "Kompleksitas O(L)",
              "Binary Search on Answer"
            ],
            "a": 3,
            "explain": "Binary Search on Answer digunakan untuk menerapkan pencarian biner pada rentang nilai hasil yang bersifat monotonik."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Syarat Array Terurut` dalam topik Binary Search Algorithm (Struktur Data)?",
            "options": [
              "penerapan Queue untuk penjadwalan job print, message broker, dan penelusuran level graf",
              "kondisi ketika dua kunci berbeda menghasilkan indeks hash yang sama di tabel",
              "properti jumlah elemen unik di dalam Set (berbeda dengan .length pada Array)",
              "prasyarat mutlak agar pencarian biner dapat membuang setengah rentang pencarian"
            ],
            "a": 3,
            "explain": "Syarat Array Terurut berperan untuk prasyarat mutlak agar pencarian biner dapat membuang setengah rentang pencarian."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `mid = low + Math.floor((high - low) / 2)` dalam topik Binary Search Algorithm (Struktur Data)?",
            "options": [
              "menghitung indeks tengah secara aman dari overflow batas integer",
              "menambah elemen baru jika belum ada dan menghapus anggota tertentu dari Set",
              "memilih Map saat kunci dinamis/sering ditambah-hapus, dan Object untuk struktur JSON statis",
              "penunjuk node pertama dan terakhir agar operasi tambah di awal/akhir tetap O(1)"
            ],
            "a": 0,
            "explain": "mid = low + Math.floor((high - low) / 2) berperan untuk menghitung indeks tengah secara aman dari overflow batas integer."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Kompleksitas O(log n)` dalam topik Binary Search Algorithm (Struktur Data)?",
            "options": [
              "elemen dasar Linked List yang menyimpan data dan pointer menuju node berikutnya",
              "hanya butuh paling banyak ~20 langkah perbandingan untuk mencari di antara 1 juta elemen",
              "kombinasi klasik Map untuk akses O(1) dan Doubly Linked List untuk eviksi item terlama O(1)",
              "istilah akar puncak pohon, simpul daun tanpa anak, dan kedalaman maksimum pohon"
            ],
            "a": 1,
            "explain": "Kompleksitas O(log n) berperan untuk hanya butuh paling banyak ~20 langkah perbandingan untuk mencari di antara 1 juta elemen."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Lower Bound / First Occurrence` dalam topik Binary Search Algorithm (Struktur Data)?",
            "options": [
              "menjaga tinggi pohon tetap logaritmik melalui rotasi otomatis saat insert/delete",
              "prasyarat mutlak agar pencarian biner dapat membuang setengah rentang pencarian",
              "menemukan posisi paling kiri elemen target pada array terurut yang memiliki duplikat",
              "algoritma hibrida stabil yang digunakan mesin JS modern untuk mengurutkan array"
            ],
            "a": 2,
            "explain": "Lower Bound / First Occurrence berperan untuk menemukan posisi paling kiri elemen target pada array terurut yang memiliki duplikat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Binary Search on Answer` dalam topik Binary Search Algorithm (Struktur Data)?",
            "options": [
              "algoritma in-place sangat cepat secara rata-rata O(n log n) memakai partisi pivot",
              "menemukan pasangan angka berjumlah target dalam O(n) waktu dan O(1) memori",
              "pohon biner lengkap di mana nilai akar selalu merupakan elemen terkecil atau terbesar",
              "menerapkan pencarian biner pada rentang nilai hasil yang bersifat monotonik"
            ],
            "a": 3,
            "explain": "Binary Search on Answer berperan untuk menerapkan pencarian biner pada rentang nilai hasil yang bersifat monotonik."
          }
        ]
      },
      {
        "id": "ds-18",
        "level": "Menengah",
        "title": "Sorting Dasar & Efisiensi",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Struktur Data (Sorting Dasar & Efisiensi), konsep atau sintaks yang berfungsi untuk algoritma divide-and-conquer stabil yang membagi array lalu menggabungkannya terurut adalah",
            "options": [
              "Menghindari Rekomputasi O(n·k)",
              "Vertex (Simpul) & Edge (Sisi)",
              "Merge Sort O(n log n)",
              "Visited Set Wajib"
            ],
            "a": 2,
            "explain": "Merge Sort O(n log n) digunakan untuk algoritma divide-and-conquer stabil yang membagi array lalu menggabungkannya terurut."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Sorting Dasar & Efisiensi), konsep atau sintaks yang berfungsi untuk algoritma in-place sangat cepat secara rata-rata O(n log n) memakai partisi pivot adalah",
            "options": [
              "DFS (Depth-First Search)",
              "Batasan Bobot Negatif",
              "Bottom-Up Tabulation",
              "Quick Sort"
            ],
            "a": 3,
            "explain": "Quick Sort digunakan untuk algoritma in-place sangat cepat secara rata-rata O(n log n) memakai partisi pivot."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Sorting Dasar & Efisiensi), konsep atau sintaks yang berfungsi untuk algoritma hibrida stabil yang digunakan mesin JS modern untuk mengurutkan array adalah",
            "options": [
              "Timsort (Array.prototype.sort)",
              "State Key Definition",
              "Autocomplete & Search Suggest",
              "O(n²) Quadratic"
            ],
            "a": 0,
            "explain": "Timsort (Array.prototype.sort) digunakan untuk algoritma hibrida stabil yang digunakan mesin JS modern untuk mengurutkan array."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Sorting Dasar & Efisiensi), konsep atau sintaks yang berfungsi untuk fungsi pembanding wajib saat mengurutkan angka di JS agar 10 tidak ditaruh sebelum 2 adalah",
            "options": [
              "O(n) vs O(n log n)",
              "Comparator (a, b) => a - b",
              "Spread [...arr]",
              "Enqueue & Dequeue"
            ],
            "a": 1,
            "explain": "Comparator (a, b) => a - b digunakan untuk fungsi pembanding wajib saat mengurutkan angka di JS agar 10 tidak ditaruh sebelum 2."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Sorting Dasar & Efisiensi), konsep atau sintaks yang berfungsi untuk algoritma sederhana yang hanya efisien pada koleksi sangat kecil atau hampir terurut adalah",
            "options": [
              "Prinsip FIFO",
              "charCodeAt()",
              "Bubble / Insertion Sort O(n²)",
              "Frequency Counter Pattern"
            ],
            "a": 2,
            "explain": "Bubble / Insertion Sort O(n²) digunakan untuk algoritma sederhana yang hanya efisien pada koleksi sangat kecil atau hampir terurut."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Merge Sort O(n log n)` dalam topik Sorting Dasar & Efisiensi (Struktur Data)?",
            "options": [
              "memungkinkan penelusuran dua arah maju dan mundur pada setiap node",
              "kondisi terburuk BST ketika data terurut dimasukkan tanpa penyeimbangan (menjadi seperti Linked List)",
              "algoritma divide-and-conquer stabil yang membagi array lalu menggabungkannya terurut",
              "implementasi DFS memakai call stack rekursi atau stack eksplisit untuk menghindari stack overflow"
            ],
            "a": 2,
            "explain": "Merge Sort O(n log n) berperan untuk algoritma divide-and-conquer stabil yang membagi array lalu menggabungkannya terurut."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Quick Sort` dalam topik Sorting Dasar & Efisiensi (Struktur Data)?",
            "options": [
              "menjelajahi pohon lapis demi lapis dari atas ke bawah menggunakan Queue",
              "algoritma divide-and-conquer stabil yang membagi array lalu menggabungkannya terurut",
              "menghapus elemen duplikat pada array terurut memakai pointer baca dan pointer tulis",
              "algoritma in-place sangat cepat secara rata-rata O(n log n) memakai partisi pivot"
            ],
            "a": 3,
            "explain": "Quick Sort berperan untuk algoritma in-place sangat cepat secara rata-rata O(n log n) memakai partisi pivot."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Timsort (Array.prototype.sort)` dalam topik Sorting Dasar & Efisiensi (Struktur Data)?",
            "options": [
              "algoritma hibrida stabil yang digunakan mesin JS modern untuk mengurutkan array",
              "mendeteksi siklus (cycle) atau mencari titik tengah Linked List dalam ruang O(1)",
              "menggunakan ulang total jendela sebelumnya alih-alih menjumlahkan ulang seluruh isi jendela",
              "komponen pembentuk graf untuk memodelkan jejaring sosial, peta jalan, dan dependensi"
            ],
            "a": 0,
            "explain": "Timsort (Array.prototype.sort) berperan untuk algoritma hibrida stabil yang digunakan mesin JS modern untuk mengurutkan array."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode Struktur Data berikut agar dapat fungsi pembanding wajib saat mengurutkan angka di JS agar 10 tidak ditaruh sebelum 2:",
            "code": "nums.sort((a, b) => ___);",
            "accept": [
              "a - b"
            ],
            "explain": "Gunakan a - b untuk fungsi pembanding wajib saat mengurutkan angka di JS agar 10 tidak ditaruh sebelum 2."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Bubble / Insertion Sort O(n²)` dalam topik Sorting Dasar & Efisiensi (Struktur Data)?",
            "options": [
              "efisiensi Dijkstra saat dipadukan dengan Min-Heap / Priority Queue",
              "menentukan parameter minimal yang secara unik membedakan setiap sub-masalah di cache",
              "algoritma sederhana yang hanya efisien pada koleksi sangat kecil atau hampir terurut",
              "penerapan utama Trie untuk menemukan seluruh kata berawalan prefiks tertentu"
            ],
            "a": 2,
            "explain": "Bubble / Insertion Sort O(n²) berperan untuk algoritma sederhana yang hanya efisien pada koleksi sangat kecil atau hampir terurut."
          }
        ]
      },
      {
        "id": "ds-19",
        "level": "Menengah",
        "title": "Two Pointers Technique",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Struktur Data (Two Pointers Technique), konsep atau sintaks yang berfungsi untuk menempatkan pointer kiri dan kanan di kedua ujung array terurut lalu bergerak mendekat adalah",
            "options": [
              "Coin Change Minimum",
              "Opposite Direction Pointers",
              "O(log n) Logarithmic",
              "Array.from()"
            ],
            "a": 1,
            "explain": "Opposite Direction Pointers digunakan untuk menempatkan pointer kiri dan kanan di kedua ujung array terurut lalu bergerak mendekat."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Two Pointers Technique), konsep atau sintaks yang berfungsi untuk mendeteksi siklus (cycle) atau mencari titik tengah Linked List dalam ruang O(1) adalah",
            "options": [
              "slice() vs splice()",
              "Validasi Kurung Seimbang",
              "Fast & Slow Pointers (Floyd)",
              "split() & join()"
            ],
            "a": 2,
            "explain": "Fast & Slow Pointers (Floyd) digunakan untuk mendeteksi siklus (cycle) atau mencari titik tengah Linked List dalam ruang O(1)."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Two Pointers Technique), konsep atau sintaks yang berfungsi untuk menghapus elemen duplikat pada array terurut memakai pointer baca dan pointer tulis adalah",
            "options": [
              "Imutabilitas String",
              "Separate Chaining",
              "Operasi Himpunan (Union/Intersection)",
              "Deduplikasi In-Place"
            ],
            "a": 3,
            "explain": "Deduplikasi In-Place digunakan untuk menghapus elemen duplikat pada array terurut memakai pointer baca dan pointer tulis."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Two Pointers Technique), konsep atau sintaks yang berfungsi untuk menemukan pasangan angka berjumlah target dalam O(n) waktu dan O(1) memori adalah",
            "options": [
              "Two Sum pada Array Terurut",
              "set.size",
              "Pemilihan Array vs Set",
              "Insert di Head O(1)"
            ],
            "a": 0,
            "explain": "Two Sum pada Array Terurut digunakan untuk menemukan pasangan angka berjumlah target dalam O(n) waktu dan O(1) memori."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Two Pointers Technique), konsep atau sintaks yang berfungsi untuk menggeser pointer sisi terpendek secara greedy untuk memaksimalkan luas wadah adalah",
            "options": [
              "Head & Tail Pointer",
              "Container With Most Water",
              "Overhead Memori prev",
              "In-Order (Kiri-Akar-Kanan)"
            ],
            "a": 1,
            "explain": "Container With Most Water digunakan untuk menggeser pointer sisi terpendek secara greedy untuk memaksimalkan luas wadah."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Opposite Direction Pointers` dalam topik Two Pointers Technique (Struktur Data)?",
            "options": [
              "memperlebar sisi kanan dan menyusutkan sisi kiri saat syarat jendela terpenuhi atau dilanggar",
              "menempatkan pointer kiri dan kanan di kedua ujung array terurut lalu bergerak mendekat",
              "menemukan K item terbesar/tersering dalam O(n log k) menggunakan Min-Heap berukuran K",
              "menemukan jalur terpendek pada graf tak berbobot dengan menjelajah lapis demi lapis via Queue"
            ],
            "a": 1,
            "explain": "Opposite Direction Pointers berperan untuk menempatkan pointer kiri dan kanan di kedua ujung array terurut lalu bergerak mendekat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Fast & Slow Pointers (Floyd)` dalam topik Two Pointers Technique (Struktur Data)?",
            "options": [
              "graf di mana tiap sisi memiliki bobot jarak, biaya, atau latensi",
              "memperbarui jarak terpendek tetangga bila jalur melalui simpul saat ini lebih murah",
              "mendeteksi siklus (cycle) atau mencari titik tengah Linked List dalam ruang O(1)",
              "penurunan drastis waktu eksekusi berkat caching hasil sub-masalah sebelumnya"
            ],
            "a": 2,
            "explain": "Fast & Slow Pointers (Floyd) berperan untuk mendeteksi siklus (cycle) atau mencari titik tengah Linked List dalam ruang O(1)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Deduplikasi In-Place` dalam topik Two Pointers Technique (Struktur Data)?",
            "options": [
              "menyimpan hasil pemanggilan rekursif ke Map/cache agar tiap state hanya dihitung sekali",
              "menghitung jumlah koin tersedikit untuk mencapai nilai target memakai tabel 1D DP",
              "input terpotong separuh di tiap langkah (Binary Search, operasi BST seimbang)",
              "menghapus elemen duplikat pada array terurut memakai pointer baca dan pointer tulis"
            ],
            "a": 3,
            "explain": "Deduplikasi In-Place berperan untuk menghapus elemen duplikat pada array terurut memakai pointer baca dan pointer tulis."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Two Sum pada Array Terurut` dalam topik Two Pointers Technique (Struktur Data)?",
            "options": [
              "menemukan pasangan angka berjumlah target dalam O(n) waktu dan O(1) memori",
              "waktu eksekusi tetap sama tidak peduli seberapa besar ukuran input N (mis. akses indeks array)",
              "slice() menyalin sebagian array tanpa mutasi, sedangkan splice() mengubah array asli",
              "masalah klasik yang diselesaikan optimal dalam O(n) menggunakan struktur Stack"
            ],
            "a": 0,
            "explain": "Two Sum pada Array Terurut berperan untuk menemukan pasangan angka berjumlah target dalam O(n) waktu dan O(1) memori."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Container With Most Water` dalam topik Two Pointers Technique (Struktur Data)?",
            "options": [
              "penerapan nyata Stack untuk melacak pemanggilan fungsi dan riwayat batal editor",
              "menggeser pointer sisi terpendek secara greedy untuk memaksimalkan luas wadah",
              "sifat string di JavaScript di mana setiap modifikasi menghasilkan string baru di memori",
              "menangani kolisi hash dengan menyimpan daftar elemen pada bucket indeks yang sama"
            ],
            "a": 1,
            "explain": "Container With Most Water berperan untuk menggeser pointer sisi terpendek secara greedy untuk memaksimalkan luas wadah."
          }
        ]
      },
      {
        "id": "ds-20",
        "level": "Menengah",
        "title": "Sliding Window Technique",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Struktur Data (Sliding Window Technique), konsep atau sintaks yang berfungsi untuk menggeser jendela berukuran k dengan menambah elemen baru dan mengurangi elemen terlama O(n) adalah",
            "options": [
              "Fixed-Size Window",
              "Hash Table Lookup O(1)",
              "set.add() & set.delete()",
              "Kapan Map vs Object"
            ],
            "a": 0,
            "explain": "Fixed-Size Window digunakan untuk menggeser jendela berukuran k dengan menambah elemen baru dan mengurangi elemen terlama O(n)."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Sliding Window Technique), konsep atau sintaks yang berfungsi untuk memperlebar sisi kanan dan menyusutkan sisi kiri saat syarat jendela terpenuhi atau dilanggar adalah",
            "options": [
              "WeakMap",
              "Dynamic-Size Window",
              "Node (value + next)",
              "LRU Cache (Map + DLL)"
            ],
            "a": 1,
            "explain": "Dynamic-Size Window digunakan untuk memperlebar sisi kanan dan menyusutkan sisi kiri saat syarat jendela terpenuhi atau dilanggar."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Sliding Window Technique), konsep atau sintaks yang berfungsi untuk masalah klasik yang diselesaikan O(n) memadukan Sliding Window dengan Map/Set adalah",
            "options": [
              "Hapus Node O(1)",
              "Self-Balancing Tree (AVL/Red-Black)",
              "Longest Substring Without Repeating",
              "Syarat Array Terurut"
            ],
            "a": 2,
            "explain": "Longest Substring Without Repeating digunakan untuk masalah klasik yang diselesaikan O(n) memadukan Sliding Window dengan Map/Set."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Sliding Window Technique), konsep atau sintaks yang berfungsi untuk menggunakan ulang total jendela sebelumnya alih-alih menjumlahkan ulang seluruh isi jendela adalah",
            "options": [
              "Rekursi vs Iteratif Stack",
              "Quick Sort",
              "Two Sum pada Array Terurut",
              "Menghindari Rekomputasi O(n·k)"
            ],
            "a": 3,
            "explain": "Menghindari Rekomputasi O(n·k) digunakan untuk menggunakan ulang total jendela sebelumnya alih-alih menjumlahkan ulang seluruh isi jendela."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Sliding Window Technique), konsep atau sintaks yang berfungsi untuk mencari rentang terpendek yang memuat seluruh karakter target memakai hitungan frekuensi adalah",
            "options": [
              "Minimum Window Substring",
              "Deduplikasi In-Place",
              "Adjacency List",
              "Topological Sort (Kahn/DFS)"
            ],
            "a": 0,
            "explain": "Minimum Window Substring digunakan untuk mencari rentang terpendek yang memuat seluruh karakter target memakai hitungan frekuensi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Fixed-Size Window` dalam topik Sliding Window Technique (Struktur Data)?",
            "options": [
              "menggeser jendela berukuran k dengan menambah elemen baru dan mengurangi elemen terlama O(n)",
              "menyimpan hanya 1–2 variabel terakhir bila dp[i] hanya bergantung pada dp[i-1] dan dp[i-2]",
              "menggabungkan simpul beranak tunggal untuk menghemat memori — dipakai di router HTTP cepat",
              "menghapus dan menambah elemen di awal array dengan biaya geser indeks O(n)"
            ],
            "a": 0,
            "explain": "Fixed-Size Window berperan untuk menggeser jendela berukuran k dengan menambah elemen baru dan mengurangi elemen terlama O(n)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Dynamic-Size Window` dalam topik Sliding Window Technique (Struktur Data)?",
            "options": [
              "menambah dan menghapus elemen di akhir array dalam waktu konstan O(1)",
              "memperlebar sisi kanan dan menyusutkan sisi kiri saat syarat jendela terpenuhi atau dilanggar",
              "melihat elemen paling atas pada Stack tanpa menghapusnya dari tumpukan",
              "penerapan Queue untuk penjadwalan job print, message broker, dan penelusuran level graf"
            ],
            "a": 1,
            "explain": "Dynamic-Size Window berperan untuk memperlebar sisi kanan dan menyusutkan sisi kiri saat syarat jendela terpenuhi atau dilanggar."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Longest Substring Without Repeating` dalam topik Sliding Window Technique (Struktur Data)?",
            "options": [
              "struktur antrean yang mengizinkan penambahan dan penghapusan dari kedua ujung",
              "mengakses nilai berdasarkan kunci secara langsung dalam waktu rata-rata konstan",
              "masalah klasik yang diselesaikan O(n) memadukan Sliding Window dengan Map/Set",
              "menambah elemen baru jika belum ada dan menghapus anggota tertentu dari Set"
            ],
            "a": 2,
            "explain": "Longest Substring Without Repeating berperan untuk masalah klasik yang diselesaikan O(n) memadukan Sliding Window dengan Map/Set."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Menghindari Rekomputasi O(n·k)` dalam topik Sliding Window Technique (Struktur Data)?",
            "options": [
              "memeriksa keberadaan anggota di dalam Set dalam waktu rata-rata O(1)",
              "peta berkunci objek yang tidak menghalangi Garbage Collector membersihkan kunci tak terpakai",
              "elemen dasar Linked List yang menyimpan data dan pointer menuju node berikutnya",
              "menggunakan ulang total jendela sebelumnya alih-alih menjumlahkan ulang seluruh isi jendela"
            ],
            "a": 3,
            "explain": "Menghindari Rekomputasi O(n·k) berperan untuk menggunakan ulang total jendela sebelumnya alih-alih menjumlahkan ulang seluruh isi jendela."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Minimum Window Substring` dalam topik Sliding Window Technique (Struktur Data)?",
            "options": [
              "mencari rentang terpendek yang memuat seluruh karakter target memakai hitungan frekuensi",
              "menghemat ruang memori O(1) dengan memodifikasi array langsung tanpa membuat array salinan",
              "menghapus node yang referensinya sudah diketahui tanpa perlu mencari node pendahulunya",
              "menjaga tinggi pohon tetap logaritmik melalui rotasi otomatis saat insert/delete"
            ],
            "a": 0,
            "explain": "Minimum Window Substring berperan untuk mencari rentang terpendek yang memuat seluruh karakter target memakai hitungan frekuensi."
          }
        ]
      },
      {
        "id": "ds-21",
        "level": "Advance",
        "title": "Big-O Dasar",
        "exercises": [
          {
            "type": "mc",
            "q": "Kompleksitas binary search pada data terurut:",
            "options": [
              "O(1)",
              "O(n)",
              "O(log n)",
              "O(n log n)"
            ],
            "a": 2,
            "explain": "Tiap langkah membuang separuh kandidat → logaritmik."
          },
          {
            "type": "mc",
            "q": "Mencari nama di list TANPA urutan (linear search) rata-rata:",
            "options": [
              "O(1)",
              "O(n)",
              "O(log n)",
              "O(n²)"
            ],
            "a": 1,
            "explain": "Kadang ketemu di awal, tapi worst-case menelusuri semua → O(n)."
          },
          {
            "type": "fill",
            "q": "Notasi kompleksitas konstan (waktu tetap, tidak tergantung n):",
            "code": "Akses array = ___",
            "accept": [
              "o(1)",
              "o (1)",
              "big-o(1)",
              "constant"
            ],
            "explain": "O(1) = konstan."
          },
          {
            "type": "mc",
            "q": "Dua loop bersarang, masing-masing n iterasi → kompleksitas:",
            "options": [
              "O(2n)",
              "O(n²)",
              "O(n)",
              "O(log n)"
            ],
            "a": 1,
            "explain": "n × n = n² (kuadratik)."
          },
          {
            "type": "arrange",
            "q": "Urutkan kompleksitas dari TERCEPAT ke TERLAMBAT:",
            "blocks": [
              "O(1)",
              "O(log n)",
              "O(n)",
              "O(n²)"
            ],
            "explain": "Konstan → logaritmik → linear → kuadratik."
          },
          {
            "type": "mc",
            "q": "Struktur data Heap sering dipakai untuk implementasi:",
            "options": [
              "Priority Queue (Antrean Berprioritas)",
              "Stack LIFO",
              "Array statis",
              "String"
            ],
            "a": 0,
            "explain": "Min/Max Heap mengembalikan elemen prioritas tertinggi/terendah dalam O(log n)."
          },
          {
            "type": "fill",
            "q": "Pada Max-Heap, nilai node akar dibandingkan dengan anak-anaknya:",
            "code": "Max-Heap: root >= anak (paling ___)",
            "accept": [
              "besar",
              "tinggi",
              "maksimal"
            ],
            "explain": "Max-Heap root = maksimum."
          },
          {
            "type": "arrange",
            "q": "Susun algoritma rekursif Fibonacci dasar:",
            "blocks": [
              "function fib(n) {",
              "  if (n <= 1) return n;",
              "  return fib(n - 1) + fib(n - 2);",
              "}"
            ],
            "explain": "Base case lalu recursive call."
          },
          {
            "type": "mc",
            "q": "Teknik Memoization dalam Dynamic Programming bertujuan untuk:",
            "options": [
              "Menyimpan hasil sub-masalah yang sudah dihitung agar tidak diulang (caching)",
              "Menghapus data lama",
              "Memperbesar rekursi",
              "Mengurutkan memori"
            ],
            "a": 0,
            "explain": "Memoization mengubah rekursi eksponensial menjadi linier O(n)."
          },
          {
            "type": "fill",
            "q": "Gunakan cache memoization:\nif (memo[n] !== ___) return memo[n];",
            "code": "if (memo[n] !== ___) return memo[n];",
            "accept": [
              "undefined"
            ],
            "explain": "Cek apakah hasil sudah ada di cache."
          }
        ]
      },
      {
        "id": "ds-22",
        "level": "Advance",
        "title": "Map & Set",
        "exercises": [
          {
            "type": "mc",
            "q": "Keunggulan Map dibanding Object biasa untuk key:",
            "options": [
              "Key boleh tipe apa saja (termasuk objek)",
              "Lebih hemat memori",
              "Otomatis terurut",
              "Bisa dipakai di HTML"
            ],
            "a": 0,
            "explain": "Map mengizinkan key non-string; urutan penyisipan terjaga."
          },
          {
            "type": "fill",
            "q": "Simpan nilai ke Map m dengan key \"a\":",
            "code": "m.___(\"a\", 1);",
            "accept": [
              "set"
            ],
            "explain": "Map.set(key, value); Map.get(key)."
          },
          {
            "type": "mc",
            "q": "Set berguna ketika ingin:",
            "options": [
              "Nilai berurutan",
              "Nilai unik tanpa duplikat",
              "Pasangan key-value",
              "Menyimpan fungsi"
            ],
            "a": 1,
            "explain": "Set otomatis membuang duplikat."
          },
          {
            "type": "code",
            "q": "Buat hitungUnik(arr) → jumlah nilai unik:",
            "fn": "hitungUnik",
            "starter": "function hitungUnik(arr) {\n  \n}",
            "solution": "function hitungUnik(arr) { return new Set(arr).size; }",
            "tests": [
              {
                "args": [
                  [
                    1,
                    2,
                    2,
                    3
                  ]
                ],
                "expected": 3
              },
              {
                "args": [
                  []
                ],
                "expected": 0
              }
            ],
            "explain": "new Set(arr).size = banyak nilai unik."
          },
          {
            "type": "fill",
            "q": "Periksa keanggotaan Set s:",
            "code": "s.___(x);",
            "accept": [
              "has"
            ],
            "explain": "Set.has(x) mengembalikan boolean."
          },
          {
            "type": "mc",
            "q": "Struktur data Graph terdiri dari kumpulan:",
            "options": [
              "Vertices (Simpul) dan Edges (Sisi/Garis Penghubung)",
              "Hanya angka",
              "File dan folder",
              "Baris dan kolom"
            ],
            "a": 0,
            "explain": "Graph = V (Vertices) dan E (Edges)."
          },
          {
            "type": "fill",
            "q": "Representasi graph paling populer berbasis objek/array:\nAdjacency ___",
            "code": "Adjacency ___",
            "accept": [
              "List"
            ],
            "explain": "Adjacency List."
          },
          {
            "type": "arrange",
            "q": "Susun Adjacency List graph sederhana:",
            "blocks": [
              "const graph = {",
              "  A: [\"B\", \"C\"],",
              "  B: [\"A\"],",
              "  C: [\"A\"]",
              "};"
            ],
            "explain": "Representasi simpul dan tetangga."
          },
          {
            "type": "mc",
            "q": "Algoritma Breadth-First Search (BFS) menjelajahi graf menggunakan struktur bantu:",
            "options": [
              "Queue (Antrean)",
              "Stack",
              "Heap",
              "Map"
            ],
            "a": 0,
            "explain": "BFS menjelajah level demi level dengan bantuan Queue."
          },
          {
            "type": "mc",
            "q": "Algoritma Depth-First Search (DFS) menjelajahi graf secara mendalam menggunakan:",
            "options": [
              "Stack atau Rekursi Call Stack",
              "Queue",
              "Array 2D",
              "Heap"
            ],
            "a": 0,
            "explain": "DFS masuk ke cabang terdalam memakai Stack/rekursi."
          }
        ]
      },
      {
        "id": "ds-23",
        "level": "Advance",
        "title": "Heap & Priority Queue",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Struktur Data (Heap & Priority Queue), konsep atau sintaks yang berfungsi untuk pohon biner lengkap di mana nilai akar selalu merupakan elemen terkecil atau terbesar adalah",
            "options": [
              "Kompleksitas O(L)",
              "Min-Heap & Max-Heap",
              "push() & pop()",
              "Operasi peek()"
            ],
            "a": 1,
            "explain": "Min-Heap & Max-Heap digunakan untuk pohon biner lengkap di mana nilai akar selalu merupakan elemen terkecil atau terbesar."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Heap & Priority Queue), konsep atau sintaks yang berfungsi untuk anak kiri di 2i+1, anak kanan di 2i+2, dan induk di Math.floor((i-1)/2) tanpa pointer adalah",
            "options": [
              "Operasi push & pop Stack",
              "Deque (Double-Ended Queue)",
              "Representasi Array Heap",
              "Hash Table Lookup O(1)"
            ],
            "a": 2,
            "explain": "Representasi Array Heap digunakan untuk anak kiri di 2i+1, anak kanan di 2i+2, dan induk di Math.floor((i-1)/2) tanpa pointer."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Heap & Priority Queue), konsep atau sintaks yang berfungsi untuk menjaga properti heap lewat operasi bubble-up (siftUp) dan bubble-down (siftDown) adalah",
            "options": [
              "Anagram Frequency Map",
              "set.has(val)",
              "WeakMap",
              "Insert & Extract-Min O(log n)"
            ],
            "a": 3,
            "explain": "Insert & Extract-Min O(log n) digunakan untuk menjaga properti heap lewat operasi bubble-up (siftUp) dan bubble-down (siftDown)."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Heap & Priority Queue), konsep atau sintaks yang berfungsi untuk menemukan K item terbesar/tersering dalam O(n log k) menggunakan Min-Heap berukuran K adalah",
            "options": [
              "Top-K Elements",
              "Urutan Insersi Map",
              "In-Place Mutation",
              "Hapus Node O(1)"
            ],
            "a": 0,
            "explain": "Top-K Elements digunakan untuk menemukan K item terbesar/tersering dalam O(n log k) menggunakan Min-Heap berukuran K."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Heap & Priority Queue), konsep atau sintaks yang berfungsi untuk antrean yang selalu memproses tugas berprioritas tertinggi lebih dulu, dipakai di Dijkstra adalah",
            "options": [
              "Pointer prev & next",
              "Priority Queue",
              "Skewed Tree O(n)",
              "Rekursi vs Iteratif Stack"
            ],
            "a": 1,
            "explain": "Priority Queue digunakan untuk antrean yang selalu memproses tugas berprioritas tertinggi lebih dulu, dipakai di Dijkstra."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Min-Heap & Max-Heap` dalam topik Heap & Priority Queue (Struktur Data)?",
            "options": [
              "matriks V×V dengan cek sisi O(1) namun boros memori O(V²) pada graf besar",
              "pohon biner lengkap di mana nilai akar selalu merupakan elemen terkecil atau terbesar",
              "menghitung jumlah pulau atau klaster simpul yang saling terhubung pada graf",
              "solusi optimal masalah besar dapat dibangun dari solusi optimal sub-masalahnya"
            ],
            "a": 1,
            "explain": "Min-Heap & Max-Heap berperan untuk pohon biner lengkap di mana nilai akar selalu merupakan elemen terkecil atau terbesar."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Representasi Array Heap` dalam topik Heap & Priority Queue (Struktur Data)?",
            "options": [
              "mengurutkan simpul DAG agar setiap dependensi diproses sebelum modul yang membutuhkannya",
              "ciri masalah di mana sub-masalah identik dihitung berulang kali pada rekursi naif",
              "anak kiri di 2i+1, anak kanan di 2i+2, dan induk di Math.floor((i-1)/2) tanpa pointer",
              "menyimpan hanya 1–2 variabel terakhir bila dp[i] hanya bergantung pada dp[i-1] dan dp[i-2]"
            ],
            "a": 2,
            "explain": "Representasi Array Heap berperan untuk anak kiri di 2i+1, anak kanan di 2i+2, dan induk di Math.floor((i-1)/2) tanpa pointer."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Insert & Extract-Min O(log n)` dalam topik Heap & Priority Queue (Struktur Data)?",
            "options": [
              "rumus matematis yang menghubungkan dp[i] dengan nilai-nilai state sebelumnya",
              "waktu cari/tambah hanya bergantung pada panjang kata L, bukan jumlah total kata N",
              "menambah dan menghapus elemen di akhir array dalam waktu konstan O(1)",
              "menjaga properti heap lewat operasi bubble-up (siftUp) dan bubble-down (siftDown)"
            ],
            "a": 3,
            "explain": "Insert & Extract-Min O(log n) berperan untuk menjaga properti heap lewat operasi bubble-up (siftUp) dan bubble-down (siftDown)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Top-K Elements` dalam topik Heap & Priority Queue (Struktur Data)?",
            "options": [
              "menemukan K item terbesar/tersering dalam O(n log k) menggunakan Min-Heap berukuran K",
              "menukar tambahan memori hash map O(n) demi memangkas waktu eksekusi dari O(n²) menjadi O(n)",
              "menyisipkan data ke puncak tumpukan dan mengambil data dari puncak dalam O(1)",
              "struktur antrean yang mengizinkan penambahan dan penghapusan dari kedua ujung"
            ],
            "a": 0,
            "explain": "Top-K Elements berperan untuk menemukan K item terbesar/tersering dalam O(n log k) menggunakan Min-Heap berukuran K."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Priority Queue` dalam topik Heap & Priority Queue (Struktur Data)?",
            "options": [
              "antrean berbasis array melingkar agar operasi dequeue tetap O(1) tanpa menggeser elemen",
              "antrean yang selalu memproses tugas berprioritas tertinggi lebih dulu, dipakai di Dijkstra",
              "menghitung kemunculan tiap karakter guna memastikan dua kata tersusun dari huruf identik",
              "memeriksa keberadaan anggota di dalam Set dalam waktu rata-rata O(1)"
            ],
            "a": 1,
            "explain": "Priority Queue berperan untuk antrean yang selalu memproses tugas berprioritas tertinggi lebih dulu, dipakai di Dijkstra."
          }
        ]
      },
      {
        "id": "ds-24",
        "level": "Advance",
        "title": "Graph Adjacency",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Struktur Data (Graph Adjacency), konsep atau sintaks yang berfungsi untuk komponen pembentuk graf untuk memodelkan jejaring sosial, peta jalan, dan dependensi adalah",
            "options": [
              "Vertex (Simpul) & Edge (Sisi)",
              "Frequency Counter Pattern",
              "map.set() & map.get()",
              "Shallow vs Deep Copy"
            ],
            "a": 0,
            "explain": "Vertex (Simpul) & Edge (Sisi) digunakan untuk komponen pembentuk graf untuk memodelkan jejaring sosial, peta jalan, dan dependensi."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Graph Adjacency), konsep atau sintaks yang berfungsi untuk representasi graf hemat memori O(V+E) yang paling ideal untuk graf jarang (sparse graph) adalah",
            "options": [
              "Lookup O(1) vs Linear O(n)",
              "Adjacency List",
              "Reverse Linked List",
              "Pencarian BST Seimbang O(log n)"
            ],
            "a": 1,
            "explain": "Adjacency List digunakan untuk representasi graf hemat memori O(V+E) yang paling ideal untuk graf jarang (sparse graph)."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Graph Adjacency), konsep atau sintaks yang berfungsi untuk matriks V×V dengan cek sisi O(1) namun boros memori O(V²) pada graf besar adalah",
            "options": [
              "Invarian BST",
              "Post-Order (Kiri-Kanan-Akar)",
              "Adjacency Matrix",
              "Binary Search on Answer"
            ],
            "a": 2,
            "explain": "Adjacency Matrix digunakan untuk matriks V×V dengan cek sisi O(1) namun boros memori O(V²) pada graf besar."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Graph Adjacency), konsep atau sintaks yang berfungsi untuk membedakan hubungan satu arah (mis. follow/dependensi) dari hubungan dua arah simetris adalah",
            "options": [
              "Lower Bound / First Occurrence",
              "Opposite Direction Pointers",
              "Longest Substring Without Repeating",
              "Directed vs Undirected Graph"
            ],
            "a": 3,
            "explain": "Directed vs Undirected Graph digunakan untuk membedakan hubungan satu arah (mis. follow/dependensi) dari hubungan dua arah simetris."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Graph Adjacency), konsep atau sintaks yang berfungsi untuk graf di mana tiap sisi memiliki bobot jarak, biaya, atau latensi adalah",
            "options": [
              "Weighted Graph",
              "Dynamic-Size Window",
              "Top-K Elements",
              "BFS (Breadth-First Search)"
            ],
            "a": 0,
            "explain": "Weighted Graph digunakan untuk graf di mana tiap sisi memiliki bobot jarak, biaya, atau latensi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Vertex (Simpul) & Edge (Sisi)` dalam topik Graph Adjacency (Struktur Data)?",
            "options": [
              "komponen pembentuk graf untuk memodelkan jejaring sosial, peta jalan, dan dependensi",
              "penerapan utama Trie untuk menemukan seluruh kata berawalan prefiks tertentu",
              "loop bersarang dua tingkat yang mulai melambat drastis saat N mencapai puluhan ribu",
              "elemen terakhir yang masuk (Last In) adalah elemen pertama yang keluar (First Out)"
            ],
            "a": 0,
            "explain": "Vertex (Simpul) & Edge (Sisi) berperan untuk komponen pembentuk graf untuk memodelkan jejaring sosial, peta jalan, dan dependensi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Adjacency List` dalam topik Graph Adjacency (Struktur Data)?",
            "options": [
              "membuat salinan dangkal (shallow copy) array secara deklaratif dan ringkas",
              "representasi graf hemat memori O(V+E) yang paling ideal untuk graf jarang (sparse graph)",
              "menambah elemen di belakang antrean dan mengeluarkan elemen dari depan antrean",
              "memeriksa kesamaan string dari depan dan belakang secara efisien memakai dua pointer O(n)"
            ],
            "a": 1,
            "explain": "Adjacency List berperan untuk representasi graf hemat memori O(V+E) yang paling ideal untuk graf jarang (sparse graph)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Adjacency Matrix` dalam topik Graph Adjacency (Struktur Data)?",
            "options": [
              "mengambil kode numerik UTF-16 karakter untuk perhitungan frekuensi huruf atau sandi",
              "mengganti loop bersarang O(n²) menjadi O(n) dengan menyimpan hitungan di objek hash",
              "matriks V×V dengan cek sisi O(1) namun boros memori O(V²) pada graf besar",
              "menyimpan dan mengambil nilai berpasangan secara aman tanpa bentrok properti prototype"
            ],
            "a": 2,
            "explain": "Adjacency Matrix berperan untuk matriks V×V dengan cek sisi O(1) namun boros memori O(V²) pada graf besar."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Directed vs Undirected Graph` dalam topik Graph Adjacency (Struktur Data)?",
            "options": [
              "koleksi pasangan key-value terurut yang menerima tipe kunci apa pun termasuk objek dan angka",
              "mengganti Array.includes() di dalam loop dengan Set.has() agar waktu turun dari O(n²) ke O(n)",
              "membalik arah seluruh pointer next secara in-place memakai tiga pointer prev, curr, next",
              "membedakan hubungan satu arah (mis. follow/dependensi) dari hubungan dua arah simetris"
            ],
            "a": 3,
            "explain": "Directed vs Undirected Graph berperan untuk membedakan hubungan satu arah (mis. follow/dependensi) dari hubungan dua arah simetris."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Weighted Graph` dalam topik Graph Adjacency (Struktur Data)?",
            "options": [
              "graf di mana tiap sisi memiliki bobot jarak, biaya, atau latensi",
              "kelemahan Linked List karena tidak mendukung lompat langsung via indeks seperti array[i]",
              "nilai seluruh subtree kiri lebih kecil dari node induk, dan subtree kanan lebih besar",
              "mengunjungi anak sebelum induk — cocok untuk menghapus pohon atau evaluasi ekspresi"
            ],
            "a": 0,
            "explain": "Weighted Graph berperan untuk graf di mana tiap sisi memiliki bobot jarak, biaya, atau latensi."
          }
        ]
      },
      {
        "id": "ds-25",
        "level": "Advance",
        "title": "Graph Traversal BFS DFS",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Struktur Data (Graph Traversal BFS DFS), konsep atau sintaks yang berfungsi untuk menemukan jalur terpendek pada graf tak berbobot dengan menjelajah lapis demi lapis via Queue adalah",
            "options": [
              "In-Order (Kiri-Akar-Kanan)",
              "Kompleksitas O(log n)",
              "Bubble / Insertion Sort O(n²)",
              "BFS (Breadth-First Search)"
            ],
            "a": 3,
            "explain": "BFS (Breadth-First Search) digunakan untuk menemukan jalur terpendek pada graf tak berbobot dengan menjelajah lapis demi lapis via Queue."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Graph Traversal BFS DFS), konsep atau sintaks yang berfungsi untuk menelusuri cabang sedalam mungkin via Stack/rekursi — cocok untuk deteksi siklus dan komponen adalah",
            "options": [
              "DFS (Depth-First Search)",
              "Comparator (a, b) => a - b",
              "Fixed-Size Window",
              "Insert & Extract-Min O(log n)"
            ],
            "a": 0,
            "explain": "DFS (Depth-First Search) digunakan untuk menelusuri cabang sedalam mungkin via Stack/rekursi — cocok untuk deteksi siklus dan komponen."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Graph Traversal BFS DFS), konsep atau sintaks yang berfungsi untuk mencegah loop tak berujung saat menjelajahi graf yang mengandung siklus adalah",
            "options": [
              "Representasi Array Heap",
              "Visited Set Wajib",
              "Directed vs Undirected Graph",
              "Algoritma Dijkstra"
            ],
            "a": 1,
            "explain": "Visited Set Wajib digunakan untuk mencegah loop tak berujung saat menjelajahi graf yang mengandung siklus."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Graph Traversal BFS DFS), konsep atau sintaks yang berfungsi untuk mengurutkan simpul DAG agar setiap dependensi diproses sebelum modul yang membutuhkannya adalah",
            "options": [
              "Connected Components",
              "Optimal Substructure",
              "Topological Sort (Kahn/DFS)",
              "0/1 Knapsack"
            ],
            "a": 2,
            "explain": "Topological Sort (Kahn/DFS) digunakan untuk mengurutkan simpul DAG agar setiap dependensi diproses sebelum modul yang membutuhkannya."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Graph Traversal BFS DFS), konsep atau sintaks yang berfungsi untuk menghitung jumlah pulau atau klaster simpul yang saling terhubung pada graf adalah",
            "options": [
              "Space Optimization O(1)",
              "Compressed Trie (Radix Tree)",
              "shift() & unshift()",
              "Connected Components"
            ],
            "a": 3,
            "explain": "Connected Components digunakan untuk menghitung jumlah pulau atau klaster simpul yang saling terhubung pada graf."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `BFS (Breadth-First Search)` dalam topik Graph Traversal BFS DFS (Struktur Data)?",
            "options": [
              "menangani kolisi hash dengan menyimpan daftar elemen pada bucket indeks yang sama",
              "menggabungkan atau mencari irisan dua koleksi data unik secara bersih",
              "membedakan Stack (tumpukan terakhir masuk) dari Queue (antrean pertama masuk)",
              "menemukan jalur terpendek pada graf tak berbobot dengan menjelajah lapis demi lapis via Queue"
            ],
            "a": 3,
            "explain": "BFS (Breadth-First Search) berperan untuk menemukan jalur terpendek pada graf tak berbobot dengan menjelajah lapis demi lapis via Queue."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `DFS (Depth-First Search)` dalam topik Graph Traversal BFS DFS (Struktur Data)?",
            "options": [
              "menelusuri cabang sedalam mungkin via Stack/rekursi — cocok untuk deteksi siklus dan komponen",
              "memakai Array bila butuh akses indeks/duplikat dan Set bila butuh keanggotaan unik O(1)",
              "menyisipkan elemen di depan daftar jauh lebih cepat dibanding unshift() pada Array",
              "node bantu di kedua ujung agar kode insert/delete bebas dari percabangan null rumit"
            ],
            "a": 0,
            "explain": "DFS (Depth-First Search) berperan untuk menelusuri cabang sedalam mungkin via Stack/rekursi — cocok untuk deteksi siklus dan komponen."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Visited Set Wajib` dalam topik Graph Traversal BFS DFS (Struktur Data)?",
            "options": [
              "biaya tambahan satu pointer ekstra per node dibanding Singly Linked List",
              "mencegah loop tak berujung saat menjelajahi graf yang mengandung siklus",
              "menghasilkan seluruh nilai Binary Search Tree dalam urutan menaik (sorted)",
              "hanya butuh paling banyak ~20 langkah perbandingan untuk mencari di antara 1 juta elemen"
            ],
            "a": 1,
            "explain": "Visited Set Wajib berperan untuk mencegah loop tak berujung saat menjelajahi graf yang mengandung siklus."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Topological Sort (Kahn/DFS)` dalam topik Graph Traversal BFS DFS (Struktur Data)?",
            "options": [
              "menghitung indeks tengah secara aman dari overflow batas integer",
              "fungsi pembanding wajib saat mengurutkan angka di JS agar 10 tidak ditaruh sebelum 2",
              "mengurutkan simpul DAG agar setiap dependensi diproses sebelum modul yang membutuhkannya",
              "menggeser jendela berukuran k dengan menambah elemen baru dan mengurangi elemen terlama O(n)"
            ],
            "a": 2,
            "explain": "Topological Sort (Kahn/DFS) berperan untuk mengurutkan simpul DAG agar setiap dependensi diproses sebelum modul yang membutuhkannya."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Connected Components` dalam topik Graph Traversal BFS DFS (Struktur Data)?",
            "options": [
              "menggeser pointer sisi terpendek secara greedy untuk memaksimalkan luas wadah",
              "anak kiri di 2i+1, anak kanan di 2i+2, dan induk di Math.floor((i-1)/2) tanpa pointer",
              "membedakan hubungan satu arah (mis. follow/dependensi) dari hubungan dua arah simetris",
              "menghitung jumlah pulau atau klaster simpul yang saling terhubung pada graf"
            ],
            "a": 3,
            "explain": "Connected Components berperan untuk menghitung jumlah pulau atau klaster simpul yang saling terhubung pada graf."
          }
        ]
      },
      {
        "id": "ds-26",
        "level": "Advance",
        "title": "Dijkstra Shortest Path",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Struktur Data (Dijkstra Shortest Path), konsep atau sintaks yang berfungsi untuk mencari jalur terpendek dari satu sumber ke semua simpul pada graf berbobot non-negatif adalah",
            "options": [
              "Adjacency List",
              "Topological Sort (Kahn/DFS)",
              "Algoritma Dijkstra",
              "Overlapping Subproblems"
            ],
            "a": 2,
            "explain": "Algoritma Dijkstra digunakan untuk mencari jalur terpendek dari satu sumber ke semua simpul pada graf berbobot non-negatif."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Dijkstra Shortest Path), konsep atau sintaks yang berfungsi untuk memperbarui jarak terpendek tetangga bila jalur melalui simpul saat ini lebih murah adalah",
            "options": [
              "A* Search Heuristic",
              "Recurrence Relation (Transition)",
              "Kompleksitas O(L)",
              "Edge Relaxation"
            ],
            "a": 3,
            "explain": "Edge Relaxation digunakan untuk memperbarui jarak terpendek tetangga bila jalur melalui simpul saat ini lebih murah."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Dijkstra Shortest Path), konsep atau sintaks yang berfungsi untuk efisiensi Dijkstra saat dipadukan dengan Min-Heap / Priority Queue adalah",
            "options": [
              "Kompleksitas O((V+E) log V)",
              "Flag isEndOfWord",
              "Time vs Space Trade-off",
              "Operasi push & pop Stack"
            ],
            "a": 0,
            "explain": "Kompleksitas O((V+E) log V) digunakan untuk efisiensi Dijkstra saat dipadukan dengan Min-Heap / Priority Queue."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Dijkstra Shortest Path), konsep atau sintaks yang berfungsi untuk alasan Dijkstra gagal pada bobot negatif sehingga perlu Bellman-Ford untuk kasus tersebut adalah",
            "options": [
              "Prinsip LIFO",
              "Batasan Bobot Negatif",
              "Circular Queue",
              "Anagram Frequency Map"
            ],
            "a": 1,
            "explain": "Batasan Bobot Negatif digunakan untuk alasan Dijkstra gagal pada bobot negatif sehingga perlu Bellman-Ford untuk kasus tersebut."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Dijkstra Shortest Path), konsep atau sintaks yang berfungsi untuk pengembangan Dijkstra dengan fungsi heuristik jarak agar pencarian rute peta jauh lebih cepat adalah",
            "options": [
              "Palindrome Check",
              "new Set(arr)",
              "A* Search Heuristic",
              "Urutan Insersi Map"
            ],
            "a": 2,
            "explain": "A* Search Heuristic digunakan untuk pengembangan Dijkstra dengan fungsi heuristik jarak agar pencarian rute peta jauh lebih cepat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Algoritma Dijkstra` dalam topik Dijkstra Shortest Path (Struktur Data)?",
            "options": [
              "menjaga tinggi pohon tetap logaritmik melalui rotasi otomatis saat insert/delete",
              "prasyarat mutlak agar pencarian biner dapat membuang setengah rentang pencarian",
              "mencari jalur terpendek dari satu sumber ke semua simpul pada graf berbobot non-negatif",
              "algoritma hibrida stabil yang digunakan mesin JS modern untuk mengurutkan array"
            ],
            "a": 2,
            "explain": "Algoritma Dijkstra berperan untuk mencari jalur terpendek dari satu sumber ke semua simpul pada graf berbobot non-negatif."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Edge Relaxation` dalam topik Dijkstra Shortest Path (Struktur Data)?",
            "options": [
              "algoritma in-place sangat cepat secara rata-rata O(n log n) memakai partisi pivot",
              "menemukan pasangan angka berjumlah target dalam O(n) waktu dan O(1) memori",
              "pohon biner lengkap di mana nilai akar selalu merupakan elemen terkecil atau terbesar",
              "memperbarui jarak terpendek tetangga bila jalur melalui simpul saat ini lebih murah"
            ],
            "a": 3,
            "explain": "Edge Relaxation berperan untuk memperbarui jarak terpendek tetangga bila jalur melalui simpul saat ini lebih murah."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Kompleksitas O((V+E) log V)` dalam topik Dijkstra Shortest Path (Struktur Data)?",
            "options": [
              "efisiensi Dijkstra saat dipadukan dengan Min-Heap / Priority Queue",
              "mencari rentang terpendek yang memuat seluruh karakter target memakai hitungan frekuensi",
              "representasi graf hemat memori O(V+E) yang paling ideal untuk graf jarang (sparse graph)",
              "mengurutkan simpul DAG agar setiap dependensi diproses sebelum modul yang membutuhkannya"
            ],
            "a": 0,
            "explain": "Kompleksitas O((V+E) log V) berperan untuk efisiensi Dijkstra saat dipadukan dengan Min-Heap / Priority Queue."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Batasan Bobot Negatif` dalam topik Dijkstra Shortest Path (Struktur Data)?",
            "options": [
              "mencegah loop tak berujung saat menjelajahi graf yang mengandung siklus",
              "alasan Dijkstra gagal pada bobot negatif sehingga perlu Bellman-Ford untuk kasus tersebut",
              "pengembangan Dijkstra dengan fungsi heuristik jarak agar pencarian rute peta jauh lebih cepat",
              "rumus matematis yang menghubungkan dp[i] dengan nilai-nilai state sebelumnya"
            ],
            "a": 1,
            "explain": "Batasan Bobot Negatif berperan untuk alasan Dijkstra gagal pada bobot negatif sehingga perlu Bellman-Ford untuk kasus tersebut."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `A* Search Heuristic` dalam topik Dijkstra Shortest Path (Struktur Data)?",
            "options": [
              "mengisi tabel array DP secara iteratif dari kasus dasar menuju target tanpa risiko stack overflow",
              "penanda pada simpul Trie bahwa jalur dari akar hingga simpul tersebut membentuk kata utuh",
              "pengembangan Dijkstra dengan fungsi heuristik jarak agar pencarian rute peta jauh lebih cepat",
              "menukar tambahan memori hash map O(n) demi memangkas waktu eksekusi dari O(n²) menjadi O(n)"
            ],
            "a": 2,
            "explain": "A* Search Heuristic berperan untuk pengembangan Dijkstra dengan fungsi heuristik jarak agar pencarian rute peta jauh lebih cepat."
          }
        ]
      },
      {
        "id": "ds-27",
        "level": "Advance",
        "title": "Dynamic Programming Memoization",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Struktur Data (Dynamic Programming Memoization), konsep atau sintaks yang berfungsi untuk ciri masalah di mana sub-masalah identik dihitung berulang kali pada rekursi naif adalah",
            "options": [
              "O(n) vs O(n log n)",
              "Overlapping Subproblems",
              "Spread [...arr]",
              "Enqueue & Dequeue"
            ],
            "a": 1,
            "explain": "Overlapping Subproblems digunakan untuk ciri masalah di mana sub-masalah identik dihitung berulang kali pada rekursi naif."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Dynamic Programming Memoization), konsep atau sintaks yang berfungsi untuk solusi optimal masalah besar dapat dibangun dari solusi optimal sub-masalahnya adalah",
            "options": [
              "Prinsip FIFO",
              "charCodeAt()",
              "Optimal Substructure",
              "Frequency Counter Pattern"
            ],
            "a": 2,
            "explain": "Optimal Substructure digunakan untuk solusi optimal masalah besar dapat dibangun dari solusi optimal sub-masalahnya."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Dynamic Programming Memoization), konsep atau sintaks yang berfungsi untuk menyimpan hasil pemanggilan rekursif ke Map/cache agar tiap state hanya dihitung sekali adalah",
            "options": [
              "Object.entries()",
              "new Map()",
              "Lookup O(1) vs Linear O(n)",
              "Top-Down Memoization"
            ],
            "a": 3,
            "explain": "Top-Down Memoization digunakan untuk menyimpan hasil pemanggilan rekursif ke Map/cache agar tiap state hanya dihitung sekali."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Dynamic Programming Memoization), konsep atau sintaks yang berfungsi untuk penurunan drastis waktu eksekusi berkat caching hasil sub-masalah sebelumnya adalah",
            "options": [
              "Fibonacci O(2ⁿ) → O(n)",
              "LIFO vs FIFO",
              "Sequential Access O(n)",
              "Invarian BST"
            ],
            "a": 0,
            "explain": "Fibonacci O(2ⁿ) → O(n) digunakan untuk penurunan drastis waktu eksekusi berkat caching hasil sub-masalah sebelumnya."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Dynamic Programming Memoization), konsep atau sintaks yang berfungsi untuk menentukan parameter minimal yang secara unik membedakan setiap sub-masalah di cache adalah",
            "options": [
              "Sentinel Dummy Head/Tail",
              "State Key Definition",
              "Pre-Order (Akar-Kiri-Kanan)",
              "Lower Bound / First Occurrence"
            ],
            "a": 1,
            "explain": "State Key Definition digunakan untuk menentukan parameter minimal yang secara unik membedakan setiap sub-masalah di cache."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Overlapping Subproblems` dalam topik Dynamic Programming Memoization (Struktur Data)?",
            "options": [
              "antrean yang selalu memproses tugas berprioritas tertinggi lebih dulu, dipakai di Dijkstra",
              "ciri masalah di mana sub-masalah identik dihitung berulang kali pada rekursi naif",
              "menelusuri cabang sedalam mungkin via Stack/rekursi — cocok untuk deteksi siklus dan komponen",
              "alasan Dijkstra gagal pada bobot negatif sehingga perlu Bellman-Ford untuk kasus tersebut"
            ],
            "a": 1,
            "explain": "Overlapping Subproblems berperan untuk ciri masalah di mana sub-masalah identik dihitung berulang kali pada rekursi naif."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Optimal Substructure` dalam topik Dynamic Programming Memoization (Struktur Data)?",
            "options": [
              "efisiensi Dijkstra saat dipadukan dengan Min-Heap / Priority Queue",
              "menentukan parameter minimal yang secara unik membedakan setiap sub-masalah di cache",
              "solusi optimal masalah besar dapat dibangun dari solusi optimal sub-masalahnya",
              "penerapan utama Trie untuk menemukan seluruh kata berawalan prefiks tertentu"
            ],
            "a": 2,
            "explain": "Optimal Substructure berperan untuk solusi optimal masalah besar dapat dibangun dari solusi optimal sub-masalahnya."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Top-Down Memoization` dalam topik Dynamic Programming Memoization (Struktur Data)?",
            "options": [
              "pohon karakter di mana simpul berbagi prefiks awal kata untuk pencarian cepat O(L)",
              "penelusuran sekali jalan (linear) vs pengurutan optimal (Merge/Quick Sort)",
              "membuat salinan dangkal (shallow copy) array secara deklaratif dan ringkas",
              "menyimpan hasil pemanggilan rekursif ke Map/cache agar tiap state hanya dihitung sekali"
            ],
            "a": 3,
            "explain": "Top-Down Memoization berperan untuk menyimpan hasil pemanggilan rekursif ke Map/cache agar tiap state hanya dihitung sekali."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Fibonacci O(2ⁿ) → O(n)` dalam topik Dynamic Programming Memoization (Struktur Data)?",
            "options": [
              "penurunan drastis waktu eksekusi berkat caching hasil sub-masalah sebelumnya",
              "mengonversi objek iterable (seperti Set atau NodeList) menjadi array sejati",
              "elemen pertama yang masuk (First In) diproses pertama kali (First Out)",
              "mengambil kode numerik UTF-16 karakter untuk perhitungan frekuensi huruf atau sandi"
            ],
            "a": 0,
            "explain": "Fibonacci O(2ⁿ) → O(n) berperan untuk penurunan drastis waktu eksekusi berkat caching hasil sub-masalah sebelumnya."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `State Key Definition` dalam topik Dynamic Programming Memoization (Struktur Data)?",
            "options": [
              "memecah string menjadi array substring lalu menggabungkannya kembali",
              "menentukan parameter minimal yang secara unik membedakan setiap sub-masalah di cache",
              "mengubah pasangan kunci-nilai objek menjadi array tuple [key, value]",
              "koleksi pasangan key-value terurut yang menerima tipe kunci apa pun termasuk objek dan angka"
            ],
            "a": 1,
            "explain": "State Key Definition berperan untuk menentukan parameter minimal yang secara unik membedakan setiap sub-masalah di cache."
          }
        ]
      },
      {
        "id": "ds-28",
        "level": "Advance",
        "title": "Dynamic Programming Tabulation",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Struktur Data (Dynamic Programming Tabulation), konsep atau sintaks yang berfungsi untuk mengisi tabel array DP secara iteratif dari kasus dasar menuju target tanpa risiko stack overflow adalah",
            "options": [
              "Bottom-Up Tabulation",
              "set.size",
              "Pemilihan Array vs Set",
              "Insert di Head O(1)"
            ],
            "a": 0,
            "explain": "Bottom-Up Tabulation digunakan untuk mengisi tabel array DP secara iteratif dari kasus dasar menuju target tanpa risiko stack overflow."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Dynamic Programming Tabulation), konsep atau sintaks yang berfungsi untuk rumus matematis yang menghubungkan dp[i] dengan nilai-nilai state sebelumnya adalah",
            "options": [
              "Head & Tail Pointer",
              "Recurrence Relation (Transition)",
              "Overhead Memori prev",
              "In-Order (Kiri-Akar-Kanan)"
            ],
            "a": 1,
            "explain": "Recurrence Relation (Transition) digunakan untuk rumus matematis yang menghubungkan dp[i] dengan nilai-nilai state sebelumnya."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Dynamic Programming Tabulation), konsep atau sintaks yang berfungsi untuk menyimpan hanya 1–2 variabel terakhir bila dp[i] hanya bergantung pada dp[i-1] dan dp[i-2] adalah",
            "options": [
              "Root, Leaf & Height",
              "mid = low + Math.floor((high - low) / 2)",
              "Space Optimization O(1)",
              "Comparator (a, b) => a - b"
            ],
            "a": 2,
            "explain": "Space Optimization O(1) digunakan untuk menyimpan hanya 1–2 variabel terakhir bila dp[i] hanya bergantung pada dp[i-1] dan dp[i-2]."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Dynamic Programming Tabulation), konsep atau sintaks yang berfungsi untuk masalah klasik memilih item bernilai maksimum di bawah batas kapasitas bobot adalah",
            "options": [
              "Timsort (Array.prototype.sort)",
              "Container With Most Water",
              "Representasi Array Heap",
              "0/1 Knapsack"
            ],
            "a": 3,
            "explain": "0/1 Knapsack digunakan untuk masalah klasik memilih item bernilai maksimum di bawah batas kapasitas bobot."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Dynamic Programming Tabulation), konsep atau sintaks yang berfungsi untuk menghitung jumlah koin tersedikit untuk mencapai nilai target memakai tabel 1D DP adalah",
            "options": [
              "Coin Change Minimum",
              "Min-Heap & Max-Heap",
              "Adjacency Matrix",
              "Connected Components"
            ],
            "a": 0,
            "explain": "Coin Change Minimum digunakan untuk menghitung jumlah koin tersedikit untuk mencapai nilai target memakai tabel 1D DP."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Bottom-Up Tabulation` dalam topik Dynamic Programming Tabulation (Struktur Data)?",
            "options": [
              "mengisi tabel array DP secara iteratif dari kasus dasar menuju target tanpa risiko stack overflow",
              "waktu eksekusi tetap sama tidak peduli seberapa besar ukuran input N (mis. akses indeks array)",
              "slice() menyalin sebagian array tanpa mutasi, sedangkan splice() mengubah array asli",
              "masalah klasik yang diselesaikan optimal dalam O(n) menggunakan struktur Stack"
            ],
            "a": 0,
            "explain": "Bottom-Up Tabulation berperan untuk mengisi tabel array DP secara iteratif dari kasus dasar menuju target tanpa risiko stack overflow."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Recurrence Relation (Transition)` dalam topik Dynamic Programming Tabulation (Struktur Data)?",
            "options": [
              "penerapan nyata Stack untuk melacak pemanggilan fungsi dan riwayat batal editor",
              "rumus matematis yang menghubungkan dp[i] dengan nilai-nilai state sebelumnya",
              "sifat string di JavaScript di mana setiap modifikasi menghasilkan string baru di memori",
              "menangani kolisi hash dengan menyimpan daftar elemen pada bucket indeks yang sama"
            ],
            "a": 1,
            "explain": "Recurrence Relation (Transition) berperan untuk rumus matematis yang menghubungkan dp[i] dengan nilai-nilai state sebelumnya."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Space Optimization O(1)` dalam topik Dynamic Programming Tabulation (Struktur Data)?",
            "options": [
              "kondisi ketika dua kunci berbeda menghasilkan indeks hash yang sama di tabel",
              "properti jumlah elemen unik di dalam Set (berbeda dengan .length pada Array)",
              "menyimpan hanya 1–2 variabel terakhir bila dp[i] hanya bergantung pada dp[i-1] dan dp[i-2]",
              "memakai Array bila butuh akses indeks/duplikat dan Set bila butuh keanggotaan unik O(1)"
            ],
            "a": 2,
            "explain": "Space Optimization O(1) berperan untuk menyimpan hanya 1–2 variabel terakhir bila dp[i] hanya bergantung pada dp[i-1] dan dp[i-2]."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `0/1 Knapsack` dalam topik Dynamic Programming Tabulation (Struktur Data)?",
            "options": [
              "memilih Map saat kunci dinamis/sering ditambah-hapus, dan Object untuk struktur JSON statis",
              "penunjuk node pertama dan terakhir agar operasi tambah di awal/akhir tetap O(1)",
              "biaya tambahan satu pointer ekstra per node dibanding Singly Linked List",
              "masalah klasik memilih item bernilai maksimum di bawah batas kapasitas bobot"
            ],
            "a": 3,
            "explain": "0/1 Knapsack berperan untuk masalah klasik memilih item bernilai maksimum di bawah batas kapasitas bobot."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Coin Change Minimum` dalam topik Dynamic Programming Tabulation (Struktur Data)?",
            "options": [
              "menghitung jumlah koin tersedikit untuk mencapai nilai target memakai tabel 1D DP",
              "kombinasi klasik Map untuk akses O(1) dan Doubly Linked List untuk eviksi item terlama O(1)",
              "istilah akar puncak pohon, simpul daun tanpa anak, dan kedalaman maksimum pohon",
              "menghitung indeks tengah secara aman dari overflow batas integer"
            ],
            "a": 0,
            "explain": "Coin Change Minimum berperan untuk menghitung jumlah koin tersedikit untuk mencapai nilai target memakai tabel 1D DP."
          }
        ]
      },
      {
        "id": "ds-29",
        "level": "Advance",
        "title": "Trie Prefix Tree",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Struktur Data (Trie Prefix Tree), konsep atau sintaks yang berfungsi untuk pohon karakter di mana simpul berbagi prefiks awal kata untuk pencarian cepat O(L) adalah",
            "options": [
              "Rekursi vs Iteratif Stack",
              "Quick Sort",
              "Two Sum pada Array Terurut",
              "Struktur Trie"
            ],
            "a": 3,
            "explain": "Struktur Trie digunakan untuk pohon karakter di mana simpul berbagi prefiks awal kata untuk pencarian cepat O(L)."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Trie Prefix Tree), konsep atau sintaks yang berfungsi untuk penerapan utama Trie untuk menemukan seluruh kata berawalan prefiks tertentu adalah",
            "options": [
              "Autocomplete & Search Suggest",
              "Deduplikasi In-Place",
              "Minimum Window Substring",
              "Adjacency List"
            ],
            "a": 0,
            "explain": "Autocomplete & Search Suggest digunakan untuk penerapan utama Trie untuk menemukan seluruh kata berawalan prefiks tertentu."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Trie Prefix Tree), konsep atau sintaks yang berfungsi untuk penanda pada simpul Trie bahwa jalur dari akar hingga simpul tersebut membentuk kata utuh adalah",
            "options": [
              "Vertex (Simpul) & Edge (Sisi)",
              "Flag isEndOfWord",
              "Visited Set Wajib",
              "A* Search Heuristic"
            ],
            "a": 1,
            "explain": "Flag isEndOfWord digunakan untuk penanda pada simpul Trie bahwa jalur dari akar hingga simpul tersebut membentuk kata utuh."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Trie Prefix Tree), konsep atau sintaks yang berfungsi untuk waktu cari/tambah hanya bergantung pada panjang kata L, bukan jumlah total kata N adalah",
            "options": [
              "Batasan Bobot Negatif",
              "Bottom-Up Tabulation",
              "Kompleksitas O(L)",
              "Flag isEndOfWord"
            ],
            "a": 2,
            "explain": "Kompleksitas O(L) digunakan untuk waktu cari/tambah hanya bergantung pada panjang kata L, bukan jumlah total kata N."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Trie Prefix Tree), konsep atau sintaks yang berfungsi untuk menggabungkan simpul beranak tunggal untuk menghemat memori — dipakai di router HTTP cepat adalah",
            "options": [
              "Autocomplete & Search Suggest",
              "O(n²) Quadratic",
              "Prinsip LIFO",
              "Compressed Trie (Radix Tree)"
            ],
            "a": 3,
            "explain": "Compressed Trie (Radix Tree) digunakan untuk menggabungkan simpul beranak tunggal untuk menghemat memori — dipakai di router HTTP cepat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Struktur Trie` dalam topik Trie Prefix Tree (Struktur Data)?",
            "options": [
              "memeriksa keberadaan anggota di dalam Set dalam waktu rata-rata O(1)",
              "peta berkunci objek yang tidak menghalangi Garbage Collector membersihkan kunci tak terpakai",
              "elemen dasar Linked List yang menyimpan data dan pointer menuju node berikutnya",
              "pohon karakter di mana simpul berbagi prefiks awal kata untuk pencarian cepat O(L)"
            ],
            "a": 3,
            "explain": "Struktur Trie berperan untuk pohon karakter di mana simpul berbagi prefiks awal kata untuk pencarian cepat O(L)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Autocomplete & Search Suggest` dalam topik Trie Prefix Tree (Struktur Data)?",
            "options": [
              "penerapan utama Trie untuk menemukan seluruh kata berawalan prefiks tertentu",
              "menghemat ruang memori O(1) dengan memodifikasi array langsung tanpa membuat array salinan",
              "menghapus node yang referensinya sudah diketahui tanpa perlu mencari node pendahulunya",
              "menjaga tinggi pohon tetap logaritmik melalui rotasi otomatis saat insert/delete"
            ],
            "a": 0,
            "explain": "Autocomplete & Search Suggest berperan untuk penerapan utama Trie untuk menemukan seluruh kata berawalan prefiks tertentu."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Flag isEndOfWord` dalam topik Trie Prefix Tree (Struktur Data)?",
            "options": [
              "kondisi terburuk BST ketika data terurut dimasukkan tanpa penyeimbangan (menjadi seperti Linked List)",
              "penanda pada simpul Trie bahwa jalur dari akar hingga simpul tersebut membentuk kata utuh",
              "implementasi DFS memakai call stack rekursi atau stack eksplisit untuk menghindari stack overflow",
              "algoritma in-place sangat cepat secara rata-rata O(n log n) memakai partisi pivot"
            ],
            "a": 1,
            "explain": "Flag isEndOfWord berperan untuk penanda pada simpul Trie bahwa jalur dari akar hingga simpul tersebut membentuk kata utuh."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Kompleksitas O(L)` dalam topik Trie Prefix Tree (Struktur Data)?",
            "options": [
              "algoritma divide-and-conquer stabil yang membagi array lalu menggabungkannya terurut",
              "menghapus elemen duplikat pada array terurut memakai pointer baca dan pointer tulis",
              "waktu cari/tambah hanya bergantung pada panjang kata L, bukan jumlah total kata N",
              "mencari rentang terpendek yang memuat seluruh karakter target memakai hitungan frekuensi"
            ],
            "a": 2,
            "explain": "Kompleksitas O(L) berperan untuk waktu cari/tambah hanya bergantung pada panjang kata L, bukan jumlah total kata N."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Compressed Trie (Radix Tree)` dalam topik Trie Prefix Tree (Struktur Data)?",
            "options": [
              "menggunakan ulang total jendela sebelumnya alih-alih menjumlahkan ulang seluruh isi jendela",
              "komponen pembentuk graf untuk memodelkan jejaring sosial, peta jalan, dan dependensi",
              "mencegah loop tak berujung saat menjelajahi graf yang mengandung siklus",
              "menggabungkan simpul beranak tunggal untuk menghemat memori — dipakai di router HTTP cepat"
            ],
            "a": 3,
            "explain": "Compressed Trie (Radix Tree) berperan untuk menggabungkan simpul beranak tunggal untuk menghemat memori — dipakai di router HTTP cepat."
          }
        ]
      },
      {
        "id": "ds-30",
        "level": "Advance",
        "title": "Big O Complexity Analysis",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Struktur Data (Big O Complexity Analysis), konsep atau sintaks yang berfungsi untuk waktu eksekusi tetap sama tidak peduli seberapa besar ukuran input N (mis. akses indeks array) adalah",
            "options": [
              "BFS (Breadth-First Search)",
              "Kompleksitas O((V+E) log V)",
              "O(1) Constant Time",
              "State Key Definition"
            ],
            "a": 2,
            "explain": "O(1) Constant Time digunakan untuk waktu eksekusi tetap sama tidak peduli seberapa besar ukuran input N (mis. akses indeks array)."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Big O Complexity Analysis), konsep atau sintaks yang berfungsi untuk input terpotong separuh di tiap langkah (Binary Search, operasi BST seimbang) adalah",
            "options": [
              "Fibonacci O(2ⁿ) → O(n)",
              "Struktur Trie",
              "O(n) vs O(n log n)",
              "O(log n) Logarithmic"
            ],
            "a": 3,
            "explain": "O(log n) Logarithmic digunakan untuk input terpotong separuh di tiap langkah (Binary Search, operasi BST seimbang)."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Big O Complexity Analysis), konsep atau sintaks yang berfungsi untuk penelusuran sekali jalan (linear) vs pengurutan optimal (Merge/Quick Sort) adalah",
            "options": [
              "O(n) vs O(n log n)",
              "O(log n) Logarithmic",
              "Array.from()",
              "Prinsip FIFO"
            ],
            "a": 0,
            "explain": "O(n) vs O(n log n) digunakan untuk penelusuran sekali jalan (linear) vs pengurutan optimal (Merge/Quick Sort)."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Big O Complexity Analysis), konsep atau sintaks yang berfungsi untuk loop bersarang dua tingkat yang mulai melambat drastis saat N mencapai puluhan ribu adalah",
            "options": [
              "Validasi Kurung Seimbang",
              "O(n²) Quadratic",
              "split() & join()",
              "Object.entries()"
            ],
            "a": 1,
            "explain": "O(n²) Quadratic digunakan untuk loop bersarang dua tingkat yang mulai melambat drastis saat N mencapai puluhan ribu."
          },
          {
            "type": "mc",
            "q": "Pada Struktur Data (Big O Complexity Analysis), konsep atau sintaks yang berfungsi untuk menukar tambahan memori hash map O(n) demi memangkas waktu eksekusi dari O(n²) menjadi O(n) adalah",
            "options": [
              "Separate Chaining",
              "Operasi Himpunan (Union/Intersection)",
              "Time vs Space Trade-off",
              "LIFO vs FIFO"
            ],
            "a": 2,
            "explain": "Time vs Space Trade-off digunakan untuk menukar tambahan memori hash map O(n) demi memangkas waktu eksekusi dari O(n²) menjadi O(n)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `O(1) Constant Time` dalam topik Big O Complexity Analysis (Struktur Data)?",
            "options": [
              "mengunjungi anak sebelum induk — cocok untuk menghapus pohon atau evaluasi ekspresi",
              "menerapkan pencarian biner pada rentang nilai hasil yang bersifat monotonik",
              "waktu eksekusi tetap sama tidak peduli seberapa besar ukuran input N (mis. akses indeks array)",
              "mendeteksi siklus (cycle) atau mencari titik tengah Linked List dalam ruang O(1)"
            ],
            "a": 2,
            "explain": "O(1) Constant Time berperan untuk waktu eksekusi tetap sama tidak peduli seberapa besar ukuran input N (mis. akses indeks array)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `O(log n) Logarithmic` dalam topik Big O Complexity Analysis (Struktur Data)?",
            "options": [
              "menempatkan pointer kiri dan kanan di kedua ujung array terurut lalu bergerak mendekat",
              "masalah klasik yang diselesaikan O(n) memadukan Sliding Window dengan Map/Set",
              "antrean yang selalu memproses tugas berprioritas tertinggi lebih dulu, dipakai di Dijkstra",
              "input terpotong separuh di tiap langkah (Binary Search, operasi BST seimbang)"
            ],
            "a": 3,
            "explain": "O(log n) Logarithmic berperan untuk input terpotong separuh di tiap langkah (Binary Search, operasi BST seimbang)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `O(n) vs O(n log n)` dalam topik Big O Complexity Analysis (Struktur Data)?",
            "options": [
              "penelusuran sekali jalan (linear) vs pengurutan optimal (Merge/Quick Sort)",
              "menemukan K item terbesar/tersering dalam O(n log k) menggunakan Min-Heap berukuran K",
              "menemukan jalur terpendek pada graf tak berbobot dengan menjelajah lapis demi lapis via Queue",
              "efisiensi Dijkstra saat dipadukan dengan Min-Heap / Priority Queue"
            ],
            "a": 0,
            "explain": "O(n) vs O(n log n) berperan untuk penelusuran sekali jalan (linear) vs pengurutan optimal (Merge/Quick Sort)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `O(n²) Quadratic` dalam topik Big O Complexity Analysis (Struktur Data)?",
            "options": [
              "memperbarui jarak terpendek tetangga bila jalur melalui simpul saat ini lebih murah",
              "loop bersarang dua tingkat yang mulai melambat drastis saat N mencapai puluhan ribu",
              "penurunan drastis waktu eksekusi berkat caching hasil sub-masalah sebelumnya",
              "pohon karakter di mana simpul berbagi prefiks awal kata untuk pencarian cepat O(L)"
            ],
            "a": 1,
            "explain": "O(n²) Quadratic berperan untuk loop bersarang dua tingkat yang mulai melambat drastis saat N mencapai puluhan ribu."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Time vs Space Trade-off` dalam topik Big O Complexity Analysis (Struktur Data)?",
            "options": [
              "menghitung jumlah koin tersedikit untuk mencapai nilai target memakai tabel 1D DP",
              "input terpotong separuh di tiap langkah (Binary Search, operasi BST seimbang)",
              "menukar tambahan memori hash map O(n) demi memangkas waktu eksekusi dari O(n²) menjadi O(n)",
              "mengonversi objek iterable (seperti Set atau NodeList) menjadi array sejati"
            ],
            "a": 2,
            "explain": "Time vs Space Trade-off berperan untuk menukar tambahan memori hash map O(n) demi memangkas waktu eksekusi dari O(n²) menjadi O(n)."
          }
        ]
      },
      {
        "id": "ds-31",
        "level": "Advance",
        "title": "Master Struktur Data & Algoritma",
        "exercises": [
          {
            "type": "mc",
            "q": "Notasi Big-O mengukur efisiensi algoritma dalam hal:",
            "options": [
              "Pertumbuhan kebutuhan waktu dan ruang memori terhadap ukuran input n (skalabilitas)",
              "Berapa megabyte file program",
              "Kecepatan ketik programmer",
              "Jumlah baris komentar"
            ],
            "a": 0,
            "explain": "Big O menganalisis laju pertumbuhan waktu/ruang (asymptotic complexity)."
          },
          {
            "type": "fill",
            "q": "Kompleksitas pencarian linear pada array berukuran n:\nO(___)",
            "code": "O(___)",
            "accept": [
              "n"
            ],
            "explain": "O(n) linear time."
          },
          {
            "type": "mc",
            "q": "Urutan kompleksitas dari yang paling efisien ke yang paling lambat:",
            "options": [
              "O(1) < O(log n) < O(n) < O(n log n) < O(n^2) < O(2^n)",
              "O(n^2) < O(n) < O(1)",
              "O(2^n) < O(n) < O(log n)",
              "Semua sama"
            ],
            "a": 0,
            "explain": "O(1) adalah yang terbaik, disusul O(log n) dan O(n)."
          },
          {
            "type": "fill",
            "q": "Lengkapi kompleksitas waktu merge sort (linearitmik terhadap banyak data):",
            "code": "merge sort: O(n log ___)",
            "accept": [
              "n"
            ],
            "explain": "O(n log n)."
          },
          {
            "type": "arrange",
            "q": "Susun hierarki efisiensi kompleksitas waktu:",
            "blocks": [
              "O(1) // Konstan terbaik",
              "O(log n) // Logaritmik sangat cepat",
              "O(n) // Linier standar",
              "O(n^2) // Kuadratik lambat"
            ],
            "explain": "Urutan efisiensi algoritma."
          }
        ]
      }
    ]
  }
];

export { CONTENT_JS };
