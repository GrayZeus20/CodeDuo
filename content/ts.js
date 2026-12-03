/* CodeDuo — blok konten: TypeScript · REST API.
 * 2 topik (ts, rest) × 31 pelajaran (10 Dasar, 10 Menengah, 11 Advance). Total 610 soal (305 per topik).
 * Engine di content.js (barrel) & app.js. Format tipe soal: mc | fill | code | preview | arrange.
 * ESM murni: dipakai Vite (browser) & Node (test).
 */
'use strict';

const CONTENT_TS = [
  {
    "id": "ts",
    "name": "TypeScript",
    "icon": "🔷",
    "color": "#3178c6",
    "desc": "JavaScript dengan tipe statis",
    "lessons": [
      {
        "id": "ts-1",
        "level": "Dasar",
        "title": "Tipe Dasar",
        "exercises": [
          {
            "type": "fill",
            "q": "Deklarasi variabel string yang benar:",
            "code": "let nama: ___ = \"Budi\";",
            "accept": [
              "string"
            ],
            "explain": "string (lowercase) untuk tipe, String hanya wrapper."
          },
          {
            "type": "mc",
            "q": "Anotasi tipe number:",
            "options": [
              "let n: int = 5",
              "let n: number = 5",
              "let n: Number = 5 (wajib)",
              "let n: num = 5"
            ],
            "a": 1,
            "explain": "TS memakai number untuk integer & float."
          },
          {
            "type": "fill",
            "q": "Lengkapi tipe boolean:",
            "code": "const aktif: ___ = true;",
            "accept": [
              "boolean"
            ],
            "explain": "boolean = true/false."
          },
          {
            "type": "mc",
            "q": "Keuntungan TypeScript dibanding JavaScript murni:",
            "options": [
              "Kode jalan 2x lebih cepat",
              "Error tipe tertangkap sebelum runtime",
              "Tidak butuh browser",
              "File selalu lebih kecil"
            ],
            "a": 1,
            "explain": "Static type checking → bug tertangkap saat compile/edit."
          },
          {
            "type": "fill",
            "q": "Tipe untuk apa saja (hindari kalau bisa):",
            "code": "let x: ___ = apapun;",
            "accept": [
              "any"
            ],
            "explain": "any mematikan pengecekan tipe."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Tipe Dasar), konsep atau sintaks yang berfungsi untuk kemampuan TypeScript menebak tipe variabel otomatis dari nilai awalnya tanpa anotasi berlebihan adalah",
            "options": [
              "satisfies Operator",
              "implements Interface",
              "Zero Runtime Overhead",
              "Type Inference"
            ],
            "a": 3,
            "explain": "Type Inference digunakan untuk kemampuan TypeScript menebak tipe variabel otomatis dari nilai awalnya tanpa anotasi berlebihan."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Tipe Dasar), konsep atau sintaks yang berfungsi untuk unknown lebih aman daripada any karena memaksa pengecekan tipe sebelum nilai dipakai adalah",
            "options": [
              "unknown vs any",
              "skipLibCheck",
              "in Operator Narrowing",
              "Callback Return void"
            ],
            "a": 0,
            "explain": "unknown vs any digunakan untuk unknown lebih aman daripada any karena memaksa pengecekan tipe sebelum nilai dipakai."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Tipe Dasar), konsep atau sintaks yang berfungsi untuk void untuk fungsi tanpa nilai kembali; never untuk fungsi yang selalu throw atau loop selamanya adalah",
            "options": [
              "this Parameter Annotation",
              "void & never",
              "Readonly<T>",
              "keyof T"
            ],
            "a": 1,
            "explain": "void & never digunakan untuk void untuk fungsi tanpa nilai kembali; never untuk fungsi yang selalu throw atau loop selamanya."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Tipe Dasar), konsep atau sintaks yang berfungsi untuk array dengan panjang tetap dan tipe spesifik pada masing-masing posisi indeks adalah",
            "options": [
              "<T extends { id: string }>",
              "useState<User | null>(null)",
              "Tuple ([string, number])",
              "import type"
            ],
            "a": 2,
            "explain": "Tuple ([string, number]) digunakan untuk array dengan panjang tetap dan tipe spesifik pada masing-masing posisi indeks."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Tipe Dasar), konsep atau sintaks yang berfungsi untuk membatasi nilai hanya pada beberapa konstanta spesifik alih-alih string bebas adalah",
            "options": [
              "Module Augmentation",
              "Typed ENV Validation",
              "Bottom-Up File Migration",
              "Literal Types (\"light\" | \"dark\")"
            ],
            "a": 3,
            "explain": "Literal Types (\"light\" | \"dark\") digunakan untuk membatasi nilai hanya pada beberapa konstanta spesifik alih-alih string bebas."
          }
        ]
      },
      {
        "id": "ts-2",
        "level": "Dasar",
        "title": "Interface & Object",
        "exercises": [
          {
            "type": "mc",
            "q": "interface dipakai untuk:",
            "options": [
              "Mendefinisikan bentuk struktur objek",
              "Membuat loop",
              "Query database",
              "Mengimpor gambar"
            ],
            "a": 0,
            "explain": "Interface = blueprint properti & tipenya."
          },
          {
            "type": "fill",
            "q": "Lengkapi tipe property name:",
            "code": "interface User {\n  name: ___;\n}",
            "accept": [
              "string"
            ],
            "explain": "Properti name bertipe string."
          },
          {
            "type": "fill",
            "q": "Property opsional (boleh tidak diisi) ditandai:",
            "code": "interface User {\n  email: string;\n  phone___ : string;\n}",
            "accept": [
              "?",
              "phone?"
            ],
            "explain": "Tanda ? = optional property."
          },
          {
            "type": "arrange",
            "q": "Susun interface yang valid:",
            "blocks": [
              "interface User {",
              "name: string;",
              "age: number;",
              "}"
            ],
            "answers": [
              [
                0,
                2,
                1,
                3
              ]
            ],
            "explain": "interface Nama { prop: tipe; ... }"
          },
          {
            "type": "mc",
            "q": "Membuat objek yang cocok dengan interface User:",
            "options": [
              "const u: User = { name: \"A\", age: 1 }",
              "const u: User = 5",
              "const u = User()",
              "new User"
            ],
            "a": 0,
            "explain": "Objek literal harus memenuhi semua properti wajib."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Interface & Object), konsep atau sintaks yang berfungsi untuk menandai properti objek yang boleh tidak disertakan saat instansiasi adalah",
            "options": [
              "Pick<T, K>",
              "NonNullable<T>",
              "Optional Property (?)",
              "Event Types (React.ChangeEvent)"
            ],
            "a": 2,
            "explain": "Optional Property (?) digunakan untuk menandai properti objek yang boleh tidak disertakan saat instansiasi."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Interface & Object), konsep atau sintaks yang berfungsi untuk mencegah perubahan nilai properti setelah objek pertama kali dibuat adalah",
            "options": [
              "Props Interface & ReactNode",
              "declare module \"*.svg\"",
              "Zod + z.infer<typeof Schema>",
              "readonly Property"
            ],
            "a": 3,
            "explain": "readonly Property digunakan untuk mencegah perubahan nilai properti setelah objek pertama kali dibuat."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Interface & Object), konsep atau sintaks yang berfungsi untuk mewarisi seluruh properti dari satu atau beberapa interface lain secara bersih adalah",
            "options": [
              "Interface extends",
              "asserts val is T",
              "allowJs & checkJs",
              "Const Type Parameters (<const T>)"
            ],
            "a": 0,
            "explain": "Interface extends digunakan untuk mewarisi seluruh properti dari satu atau beberapa interface lain secara bersih."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Interface & Object), konsep atau sintaks yang berfungsi untuk mendefinisikan objek kamus dengan nama kunci dinamis bertipe nilai seragam adalah",
            "options": [
              "NoInfer<T>",
              "Index Signature ([key: string]: T)",
              "Branded / Nominal Types",
              "`on${Capitalize<EventName>}`"
            ],
            "a": 1,
            "explain": "Index Signature ([key: string]: T) digunakan untuk mendefinisikan objek kamus dengan nama kunci dinamis bertipe nilai seragam."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Interface & Object), konsep atau sintaks yang berfungsi untuk kecocokan tipe berdasarkan bentuk properti yang dimiliki, bukan nama deklarasinya adalah",
            "options": [
              "DeepReadonly<T> / DeepPartial<T>",
              "package.json \"exports\" & \"types\"",
              "Structural Typing (Duck Typing)",
              "Explicit Boundary Annotations"
            ],
            "a": 2,
            "explain": "Structural Typing (Duck Typing) digunakan untuk kecocokan tipe berdasarkan bentuk properti yang dimiliki, bukan nama deklarasinya."
          }
        ]
      },
      {
        "id": "ts-3",
        "level": "Dasar",
        "title": "Type Alias & Intersection",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada TypeScript (Type Alias & Intersection), konsep atau sintaks yang berfungsi untuk memberi nama pada tipe primitif, union, tuple, atau objek agar mudah dipakai ulang adalah",
            "options": [
              "Typed Middleware Context",
              "type Alias",
              "Variance (Covariant vs Contravariant)",
              "Distributive Conditional Types"
            ],
            "a": 1,
            "explain": "type Alias digunakan untuk memberi nama pada tipe primitif, union, tuple, atau objek agar mudah dipakai ulang."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Type Alias & Intersection), konsep atau sintaks yang berfungsi untuk menggabungkan seluruh properti dari dua tipe menjadi satu tipe gabungan utuh adalah",
            "options": [
              "infer Keyword",
              "Filtering Keys with never",
              "Intersection Type (&)",
              "moduleResolution: \"Bundler\" vs \"NodeNext\""
            ],
            "a": 2,
            "explain": "Intersection Type (&) digunakan untuk menggabungkan seluruh properti dari dua tipe menjadi satu tipe gabungan utuh."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Type Alias & Intersection), konsep atau sintaks yang berfungsi untuk interface mendukung declaration merging, sedangkan type mendukung union dan mapped types adalah",
            "options": [
              "Cartesian Union Expansion",
              "Interface extends vs Intersection (&)",
              "eslint-plugin-typescript (type-checked)",
              "Interface vs Type"
            ],
            "a": 3,
            "explain": "Interface vs Type digunakan untuk interface mendukung declaration merging, sedangkan type mendukung union dan mapped types."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Type Alias & Intersection), konsep atau sintaks yang berfungsi untuk mendeteksi salah ketik nama properti saat mengirim objek literal langsung ke parameter adalah",
            "options": [
              "Excess Property Checking",
              "@ts-expect-error Negative Tests",
              "Kapan HOF vs Decorator",
              "Tipe Generik Mudah Diinferensi"
            ],
            "a": 0,
            "explain": "Excess Property Checking digunakan untuk mendeteksi salah ketik nama properti saat mengirim objek literal langsung ke parameter."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Type Alias & Intersection), konsep atau sintaks yang berfungsi untuk utility type ringkas untuk mendefinisikan objek pemetaan kunci K ke nilai V adalah",
            "options": [
              "Public API Surface Minimal",
              "Record<K, V>",
              "Generics + Utility + Mapped Types",
              "Literal Types (\"light\" | \"dark\")"
            ],
            "a": 1,
            "explain": "Record<K, V> digunakan untuk utility type ringkas untuk mendefinisikan objek pemetaan kunci K ke nilai V."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode TypeScript berikut agar dapat memberi nama pada tipe primitif, union, tuple, atau objek agar mudah dipakai ulang:",
            "code": "___ ID = string | number;",
            "accept": [
              "type"
            ],
            "explain": "Gunakan type untuk memberi nama pada tipe primitif, union, tuple, atau objek agar mudah dipakai ulang."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode TypeScript berikut agar dapat menggabungkan seluruh properti dari dua tipe menjadi satu tipe gabungan utuh:",
            "code": "type AdminUser = User ___ { role: string };",
            "accept": [
              "&"
            ],
            "explain": "Gunakan & untuk menggabungkan seluruh properti dari dua tipe menjadi satu tipe gabungan utuh."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Interface vs Type` dalam topik Type Alias & Intersection (TypeScript)?",
            "options": [
              "membedakan anggota union objek berdasarkan keberadaan nama properti tertentu",
              "mengizinkan callback yang mengembalikan nilai tetap cocok saat pemanggil mengabaikan nilainya",
              "mengekstrak otomatis tipe nilai kembali dari sebuah fungsi tanpa menulis ulang",
              "interface mendukung declaration merging, sedangkan type mendukung union dan mapped types"
            ],
            "a": 3,
            "explain": "Interface vs Type berperan untuk interface mendukung declaration merging, sedangkan type mendukung union dan mapped types."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Excess Property Checking` dalam topik Type Alias & Intersection (TypeScript)?",
            "options": [
              "mendeteksi salah ketik nama properti saat mengirim objek literal langsung ke parameter",
              "menjadikan seluruh properti tingkat atas tipe T tidak dapat diubah",
              "menghasilkan union seluruh nama kunci properti yang sah dari tipe objek T",
              "mengetik referensi elemen DOM agar akses .current aman dari null"
            ],
            "a": 0,
            "explain": "Excess Property Checking berperan untuk mendeteksi salah ketik nama properti saat mengirim objek literal langsung ke parameter."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Record<K, V>` dalam topik Type Alias & Intersection (TypeScript)?",
            "options": [
              "memberikan argumen generik eksplisit pada state React yang nilai awalnya null",
              "utility type ringkas untuk mendefinisikan objek pemetaan kunci K ke nilai V",
              "memastikan impor hanya dipakai saat pengecekan tipe dan dijamin terhapus di bundle JS",
              "memisahkan tipe input API, entitas database, dan respons publik demi keamanan data"
            ],
            "a": 1,
            "explain": "Record<K, V> berperan untuk utility type ringkas untuk mendefinisikan objek pemetaan kunci K ke nilai V."
          }
        ]
      },
      {
        "id": "ts-4",
        "level": "Dasar",
        "title": "Array, Tuple & Readonly",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada TypeScript (Array, Tuple & Readonly), konsep atau sintaks yang berfungsi untuk dua sintaks ekuivalen untuk mendeklarasikan array dengan elemen bertipe T adalah",
            "options": [
              "T[] vs Array<T>",
              "declarationMap: true",
              "Equal<A, B> Utility Check",
              "Dependency Injection Patterns"
            ],
            "a": 0,
            "explain": "T[] vs Array<T> digunakan untuk dua sintaks ekuivalen untuk mendeklarasikan array dengan elemen bertipe T."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Array, Tuple & Readonly), konsep atau sintaks yang berfungsi untuk melarang mutasi seperti push() atau pop() pada array parameter fungsi adalah",
            "options": [
              "Decorator Context Object",
              "readonly T[] / ReadonlyArray<T>",
              "Exhaustive Error Contracts",
              "Discriminated Union + Exhaustive never"
            ],
            "a": 1,
            "explain": "readonly T[] / ReadonlyArray<T> digunakan untuk melarang mutasi seperti push() atau pop() pada array parameter fungsi."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Array, Tuple & Readonly), konsep atau sintaks yang berfungsi untuk mengubah objek atau array literal menjadi tipe literal paling sempit dan sepenuhnya readonly adalah",
            "options": [
              "strict + unknown + Narrowing",
              "void & never",
              "as const Assertion",
              "Structural Typing (Duck Typing)"
            ],
            "a": 2,
            "explain": "as const Assertion digunakan untuk mengubah objek atau array literal menjadi tipe literal paling sempit dan sepenuhnya readonly."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Array, Tuple & Readonly), konsep atau sintaks yang berfungsi untuk memberi label dokumentatif pada elemen tuple seperti [x: number, y: number] adalah",
            "options": [
              "Index Signature ([key: string]: T)",
              "T[] vs Array<T>",
              "as const Object Pattern",
              "Named Tuple Elements"
            ],
            "a": 3,
            "explain": "Named Tuple Elements digunakan untuk memberi label dokumentatif pada elemen tuple seperti [x: number, y: number]."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Array, Tuple & Readonly), konsep atau sintaks yang berfungsi untuk opsi compiler ketat yang menandai akses arr[i] sebagai T | undefined demi cegah bug runtime adalah",
            "options": [
              "noUncheckedIndexedAccess",
              "Union of Literals vs Enum",
              "Non-Null Assertion (!) — Hati-hati",
              "public, private & protected"
            ],
            "a": 0,
            "explain": "noUncheckedIndexedAccess digunakan untuk opsi compiler ketat yang menandai akses arr[i] sebagai T | undefined demi cegah bug runtime."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode TypeScript berikut agar dapat dua sintaks ekuivalen untuk mendeklarasikan array dengan elemen bertipe T:",
            "code": "const skor: ___[] = [10, 20];",
            "accept": [
              "number"
            ],
            "explain": "Gunakan number untuk dua sintaks ekuivalen untuk mendeklarasikan array dengan elemen bertipe T."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `readonly T[] / ReadonlyArray<T>` dalam topik Array, Tuple & Readonly (TypeScript)?",
            "options": [
              "menghapus null dan undefined dari sebuah tipe union",
              "melarang mutasi seperti push() atau pop() pada array parameter fungsi",
              "mengetik handler input dan form sehingga e.target.value ter-autocomplete akurat",
              "memperluas tipe pustaka pihak ketiga (seperti Express Request.user) secara aman"
            ],
            "a": 1,
            "explain": "readonly T[] / ReadonlyArray<T> berperan untuk melarang mutasi seperti push() atau pop() pada array parameter fungsi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `as const Assertion` dalam topik Array, Tuple & Readonly (TypeScript)?",
            "options": [
              "memberi tahu compiler cara mengimpor aset non-JS seperti gambar atau berkas CSS",
              "menyatukan validasi data runtime dan tipe TypeScript dari satu skema tunggal",
              "mengubah objek atau array literal menjadi tipe literal paling sempit dan sepenuhnya readonly",
              "menambahkan anotasi tipe pada berkas .js memakai komentar /** @type {number} */"
            ],
            "a": 2,
            "explain": "as const Assertion berperan untuk mengubah objek atau array literal menjadi tipe literal paling sempit dan sepenuhnya readonly."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Named Tuple Elements` dalam topik Array, Tuple & Readonly (TypeScript)?",
            "options": [
              "mengizinkan berkas .js dan .ts hidup berdampingan selama proses migrasi bertahap",
              "mempertahankan nilai literal persis dari argumen objek/array tanpa pemanggil perlu menulis as const",
              "mendefinisikan struktur data bersarang tak terbatas seperti pohon menu atau dokumen JSON",
              "memberi label dokumentatif pada elemen tuple seperti [x: number, y: number]"
            ],
            "a": 3,
            "explain": "Named Tuple Elements berperan untuk memberi label dokumentatif pada elemen tuple seperti [x: number, y: number]."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `noUncheckedIndexedAccess` dalam topik Array, Tuple & Readonly (TypeScript)?",
            "options": [
              "opsi compiler ketat yang menandai akses arr[i] sebagai T | undefined demi cegah bug runtime",
              "membedakan tipe primitif yang sama secara struktur (mis. UserId vs OrderId) agar tidak tertukar",
              "membangun kombinasi tipe string terpola langsung di level sistem tipe",
              "memastikan tiap file dapat ditranspilasi mandiri dengan pemisahan eksplisit import type"
            ],
            "a": 0,
            "explain": "noUncheckedIndexedAccess berperan untuk opsi compiler ketat yang menandai akses arr[i] sebagai T | undefined demi cegah bug runtime."
          }
        ]
      },
      {
        "id": "ts-5",
        "level": "Dasar",
        "title": "Enum & Const Union",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada TypeScript (Enum & Const Union), konsep atau sintaks yang berfungsi untuk himpunan konstanta bernama berwujud string yang mudah dibaca saat debugging adalah",
            "options": [
              "Type Inference",
              "Interface extends",
              "Record<K, V>",
              "String Enum"
            ],
            "a": 3,
            "explain": "String Enum digunakan untuk himpunan konstanta bernama berwujud string yang mudah dibaca saat debugging."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Enum & Const Union), konsep atau sintaks yang berfungsi untuk alternatif modern lebih ringan (nol kode runtime) dibanding enum tradisional TypeScript adalah",
            "options": [
              "Union of Literals vs Enum",
              "Excess Property Checking",
              "String Enum",
              "Optional Chaining (?.)"
            ],
            "a": 0,
            "explain": "Union of Literals vs Enum digunakan untuk alternatif modern lebih ringan (nol kode runtime) dibanding enum tradisional TypeScript."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Enum & Const Union), konsep atau sintaks yang berfungsi untuk pola objek imutabel yang menyediakan nilai runtime sekaligus tipe union lewat typeof adalah",
            "options": [
              "Nullish Coalescing (??)",
              "as const Object Pattern",
              "Type Assertion vs Runtime Cast",
              "\"strict\": true"
            ],
            "a": 1,
            "explain": "as const Object Pattern digunakan untuk pola objek imutabel yang menyediakan nilai runtime sekaligus tipe union lewat typeof."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Enum & Const Union), konsep atau sintaks yang berfungsi untuk memastikan setiap anggota union/enum ditangani lengkap pada cabang switch adalah",
            "options": [
              "override Keyword",
              "Menghindari any",
              "Exhaustive Switch",
              "Custom Type Predicate (x is T)"
            ],
            "a": 2,
            "explain": "Exhaustive Switch digunakan untuk memastikan setiap anggota union/enum ditangani lengkap pada cabang switch."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Enum & Const Union), konsep atau sintaks yang berfungsi untuk risiko enum angka default yang menerima angka sembarang di versi lama jika tak hati-hati adalah",
            "options": [
              "Discriminated Union",
              "Async Function Return Promise<T>",
              "Parameters<typeof fn>",
              "Numeric Enum Pitfall"
            ],
            "a": 3,
            "explain": "Numeric Enum Pitfall digunakan untuk risiko enum angka default yang menerima angka sembarang di versi lama jika tak hati-hati."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `String Enum` dalam topik Enum & Const Union (TypeScript)?",
            "options": [
              "membuat kelas galat berproperti kode spesifik untuk pemilahan error yang akurat",
              "berbagi definisi tipe kontrak API antara proyek frontend dan backend di monorepo",
              "mencegah parameter tertentu memengaruhi inferensi argumen generik di TypeScript 5.4+",
              "himpunan konstanta bernama berwujud string yang mudah dibaca saat debugging"
            ],
            "a": 3,
            "explain": "String Enum berperan untuk himpunan konstanta bernama berwujud string yang mudah dibaca saat debugging."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Union of Literals vs Enum` dalam topik Enum & Const Union (TypeScript)?",
            "options": [
              "alternatif modern lebih ringan (nol kode runtime) dibanding enum tradisional TypeScript",
              "memahami arah kompatibilitas tipe pada nilai kembali fungsi vs parameter fungsi",
              "perilaku conditional type yang otomatis terdistribusi pada setiap anggota union type",
              "menerapkan transformasi mapped type secara rekursif ke seluruh properti objek bersarang"
            ],
            "a": 0,
            "explain": "Union of Literals vs Enum berperan untuk alternatif modern lebih ringan (nol kode runtime) dibanding enum tradisional TypeScript."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `as const Object Pattern` dalam topik Enum & Const Union (TypeScript)?",
            "options": [
              "membuang properti yang tidak memenuhi kriteria dengan memetakan kuncinya ke never",
              "pola objek imutabel yang menyediakan nilai runtime sekaligus tipe union lewat typeof",
              "memilih resolusi khusus bundler (Vite/esbuild) vs runtime Node.js ESM murni",
              "mencegah kombinasi template literal jutaan varian yang memicu error \"type too complex\""
            ],
            "a": 1,
            "explain": "as const Object Pattern berperan untuk pola objek imutabel yang menyediakan nilai runtime sekaligus tipe union lewat typeof."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Exhaustive Switch` dalam topik Enum & Const Union (TypeScript)?",
            "options": [
              "interface extends di-cache lebih efisien oleh compiler dibanding rantai intersection besar",
              "menangkap bug async seperti no-floating-promises dan no-misused-promises memakai info tipe",
              "memastikan setiap anggota union/enum ditangani lengkap pada cabang switch",
              "menurunkan tipe DB, validasi backend, dan klien frontend dari satu definisi skema"
            ],
            "a": 2,
            "explain": "Exhaustive Switch berperan untuk memastikan setiap anggota union/enum ditangani lengkap pada cabang switch."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Numeric Enum Pitfall` dalam topik Enum & Const Union (TypeScript)?",
            "options": [
              "memilih fungsi pembungkus biasa bila tidak memakai arsitektur berbasis kelas",
              "merancang parameter fungsi agar pengguna jarang perlu menulis argumen <T> secara manual",
              "menutup celah batas jaringan karena tipe TypeScript hanya ada pada saat kompilasi",
              "risiko enum angka default yang menerima angka sembarang di versi lama jika tak hati-hati"
            ],
            "a": 3,
            "explain": "Numeric Enum Pitfall berperan untuk risiko enum angka default yang menerima angka sembarang di versi lama jika tak hati-hati."
          }
        ]
      },
      {
        "id": "ts-6",
        "level": "Dasar",
        "title": "Null, Undefined & StrictNullChecks",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada TypeScript (Null, Undefined & StrictNullChecks), konsep atau sintaks yang berfungsi untuk opsi wajib TypeScript agar null dan undefined tidak bisa diam-diam masuk ke tipe string/number adalah",
            "options": [
              "satisfies Operator",
              "implements Interface",
              "strictNullChecks",
              "Zero Runtime Overhead"
            ],
            "a": 2,
            "explain": "strictNullChecks digunakan untuk opsi wajib TypeScript agar null dan undefined tidak bisa diam-diam masuk ke tipe string/number."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Null, Undefined & StrictNullChecks), konsep atau sintaks yang berfungsi untuk memberi nilai fallback khusus saat null/undefined tanpa menimpa angka 0 atau string kosong adalah",
            "options": [
              "skipLibCheck",
              "in Operator Narrowing",
              "Callback Return void",
              "Nullish Coalescing (??)"
            ],
            "a": 3,
            "explain": "Nullish Coalescing (??) digunakan untuk memberi nilai fallback khusus saat null/undefined tanpa menimpa angka 0 atau string kosong."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Null, Undefined & StrictNullChecks), konsep atau sintaks yang berfungsi untuk mengakses properti atau memanggil metode yang mungkin undefined secara aman adalah",
            "options": [
              "Optional Chaining (?.)",
              "this Parameter Annotation",
              "Readonly<T>",
              "keyof T"
            ],
            "a": 0,
            "explain": "Optional Chaining (?.) digunakan untuk mengakses properti atau memanggil metode yang mungkin undefined secara aman."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Null, Undefined & StrictNullChecks), konsep atau sintaks yang berfungsi untuk memberi tahu compiler nilai pasti tak null, namun berbahaya jika ternyata null saat runtime adalah",
            "options": [
              "<T extends { id: string }>",
              "Non-Null Assertion (!) — Hati-hati",
              "useState<User | null>(null)",
              "import type"
            ],
            "a": 1,
            "explain": "Non-Null Assertion (!) — Hati-hati digunakan untuk memberi tahu compiler nilai pasti tak null, namun berbahaya jika ternyata null saat runtime."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Null, Undefined & StrictNullChecks), konsep atau sintaks yang berfungsi untuk menyatakan secara eksplisit bahwa sebuah fungsi atau kolom data boleh bernilai null adalah",
            "options": [
              "Module Augmentation",
              "Typed ENV Validation",
              "Nullable Union (T | null)",
              "Bottom-Up File Migration"
            ],
            "a": 2,
            "explain": "Nullable Union (T | null) digunakan untuk menyatakan secara eksplisit bahwa sebuah fungsi atau kolom data boleh bernilai null."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `strictNullChecks` dalam topik Null, Undefined & StrictNullChecks (TypeScript)?",
            "options": [
              "membatasi string agar sesuai pola seperti `${number}px` atau `#${string}`",
              "merekam profil performa type-checker untuk menemukan tipe kompleks penyebab IDE lambat",
              "opsi wajib TypeScript agar null dan undefined tidak bisa diam-diam masuk ke tipe string/number",
              "memastikan pemanggilan API yang salah benar-benar ditolak oleh compiler TypeScript"
            ],
            "a": 2,
            "explain": "strictNullChecks berperan untuk opsi wajib TypeScript agar null dan undefined tidak bisa diam-diam masuk ke tipe string/number."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode TypeScript berikut agar dapat memberi nilai fallback khusus saat null/undefined tanpa menimpa angka 0 atau string kosong:",
            "code": "const n = val ___ 0;",
            "accept": [
              "??"
            ],
            "explain": "Gunakan ?? untuk memberi nilai fallback khusus saat null/undefined tanpa menimpa angka 0 atau string kosong."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Optional Chaining (?.)` dalam topik Null, Undefined & StrictNullChecks (TypeScript)?",
            "options": [
              "mengakses properti atau memanggil metode yang mungkin undefined secara aman",
              "mengetik kode error API sehingga UI wajib menangani seluruh kasus kegagalan",
              "memodelkan state aplikasi dan hasil error agar mustahil berada di state tak valid",
              "array dengan panjang tetap dan tipe spesifik pada masing-masing posisi indeks"
            ],
            "a": 0,
            "explain": "Optional Chaining (?.) berperan untuk mengakses properti atau memanggil metode yang mungkin undefined secara aman."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Non-Null Assertion (!) — Hati-hati` dalam topik Null, Undefined & StrictNullChecks (TypeScript)?",
            "options": [
              "void untuk fungsi tanpa nilai kembali; never untuk fungsi yang selalu throw atau loop selamanya",
              "memberi tahu compiler nilai pasti tak null, namun berbahaya jika ternyata null saat runtime",
              "kecocokan tipe berdasarkan bentuk properti yang dimiliki, bukan nama deklarasinya",
              "melarang mutasi seperti push() atau pop() pada array parameter fungsi"
            ],
            "a": 1,
            "explain": "Non-Null Assertion (!) — Hati-hati berperan untuk memberi tahu compiler nilai pasti tak null, namun berbahaya jika ternyata null saat runtime."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Nullable Union (T | null)` dalam topik Null, Undefined & StrictNullChecks (TypeScript)?",
            "options": [
              "dua sintaks ekuivalen untuk mendeklarasikan array dengan elemen bertipe T",
              "pola objek imutabel yang menyediakan nilai runtime sekaligus tipe union lewat typeof",
              "menyatakan secara eksplisit bahwa sebuah fungsi atau kolom data boleh bernilai null",
              "deklarasi sekaligus inisialisasi properti langsung di parameter constructor(private id: string)"
            ],
            "a": 2,
            "explain": "Nullable Union (T | null) berperan untuk menyatakan secara eksplisit bahwa sebuah fungsi atau kolom data boleh bernilai null."
          }
        ]
      },
      {
        "id": "ts-7",
        "level": "Dasar",
        "title": "Type Assertion & satisfies",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada TypeScript (Type Assertion & satisfies), konsep atau sintaks yang berfungsi untuk memberi petunjuk tipe lebih spesifik kepada compiler (mis. document.getElementById(...) as HTMLInputElement) adalah",
            "options": [
              "Pick<T, K>",
              "as Keyword",
              "NonNullable<T>",
              "Event Types (React.ChangeEvent)"
            ],
            "a": 1,
            "explain": "as Keyword digunakan untuk memberi petunjuk tipe lebih spesifik kepada compiler (mis. document.getElementById(...) as HTMLInputElement)."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Type Assertion & satisfies), konsep atau sintaks yang berfungsi untuk memvalidasi kesesuaian objek terhadap sebuah tipe sambil tetap mempertahankan inferensi literal aslinya adalah",
            "options": [
              "Props Interface & ReactNode",
              "declare module \"*.svg\"",
              "satisfies Operator",
              "Zod + z.infer<typeof Schema>"
            ],
            "a": 2,
            "explain": "satisfies Operator digunakan untuk memvalidasi kesesuaian objek terhadap sebuah tipe sambil tetap mempertahankan inferensi literal aslinya."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Type Assertion & satisfies), konsep atau sintaks yang berfungsi untuk jalan darurat terbatas hanya untuk kasus ekstrem — menandakan desain tipe perlu ditinjau adalah",
            "options": [
              "asserts val is T",
              "allowJs & checkJs",
              "Const Type Parameters (<const T>)",
              "Double Assertion (as unknown as T)"
            ],
            "a": 3,
            "explain": "Double Assertion (as unknown as T) digunakan untuk jalan darurat terbatas hanya untuk kasus ekstrem — menandakan desain tipe perlu ditinjau."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Type Assertion & satisfies), konsep atau sintaks yang berfungsi untuk assertion hanya ada saat kompilasi dan tidak mengubah tipe data sesungguhnya di runtime JS adalah",
            "options": [
              "Type Assertion vs Runtime Cast",
              "NoInfer<T>",
              "Branded / Nominal Types",
              "`on${Capitalize<EventName>}`"
            ],
            "a": 0,
            "explain": "Type Assertion vs Runtime Cast digunakan untuk assertion hanya ada saat kompilasi dan tidak mengubah tipe data sesungguhnya di runtime JS."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Type Assertion & satisfies), konsep atau sintaks yang berfungsi untuk cara lebih aman daripada as untuk memastikan tipe elemen DOM saat runtime adalah",
            "options": [
              "DeepReadonly<T> / DeepPartial<T>",
              "DOM Element Narrowing (instanceof)",
              "package.json \"exports\" & \"types\"",
              "Explicit Boundary Annotations"
            ],
            "a": 1,
            "explain": "DOM Element Narrowing (instanceof) digunakan untuk cara lebih aman daripada as untuk memastikan tipe elemen DOM saat runtime."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `as Keyword` dalam topik Type Assertion & satisfies (TypeScript)?",
            "options": [
              "memperlakukan pengetatan tipe parameter sebagai breaking change pada rilis mayor",
              "memberi petunjuk tipe lebih spesifik kepada compiler (mis. document.getElementById(...) as HTMLInputElement)",
              "unknown lebih aman daripada any karena memaksa pengecekan tipe sebelum nilai dipakai",
              "mendefinisikan objek kamus dengan nama kunci dinamis bertipe nilai seragam"
            ],
            "a": 1,
            "explain": "as Keyword berperan untuk memberi petunjuk tipe lebih spesifik kepada compiler (mis. document.getElementById(...) as HTMLInputElement)."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode TypeScript berikut agar dapat memvalidasi kesesuaian objek terhadap sebuah tipe sambil tetap mempertahankan inferensi literal aslinya:",
            "code": "const palet = { primary: \"#10b981\" } ___ Record<string, string>;",
            "accept": [
              "satisfies"
            ],
            "explain": "Gunakan satisfies untuk memvalidasi kesesuaian objek terhadap sebuah tipe sambil tetap mempertahankan inferensi literal aslinya."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Double Assertion (as unknown as T)` dalam topik Type Assertion & satisfies (TypeScript)?",
            "options": [
              "himpunan konstanta bernama berwujud string yang mudah dibaca saat debugging",
              "mengakses properti atau memanggil metode yang mungkin undefined secara aman",
              "cara lebih aman daripada as untuk memastikan tipe elemen DOM saat runtime",
              "jalan darurat terbatas hanya untuk kasus ekstrem — menandakan desain tipe perlu ditinjau"
            ],
            "a": 3,
            "explain": "Double Assertion (as unknown as T) berperan untuk jalan darurat terbatas hanya untuk kasus ekstrem — menandakan desain tipe perlu ditinjau."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Type Assertion vs Runtime Cast` dalam topik Type Assertion & satisfies (TypeScript)?",
            "options": [
              "assertion hanya ada saat kompilasi dan tidak mengubah tipe data sesungguhnya di runtime JS",
              "mengaktifkan seluruh pemeriksaan ketat inti TypeScript (strictNullChecks, noImplicitAny, dll.)",
              "membantu menangkap perubahan tak sengaja pada nilai kembali fungsi antar modul",
              "memastikan penambahan varian union baru langsung memicu error kompilasi bila belum ditangani"
            ],
            "a": 0,
            "explain": "Type Assertion vs Runtime Cast berperan untuk assertion hanya ada saat kompilasi dan tidak mengubah tipe data sesungguhnya di runtime JS."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `DOM Element Narrowing (instanceof)` dalam topik Type Assertion & satisfies (TypeScript)?",
            "options": [
              "memakai unknown + narrowing atau generics agar perlindungan compiler tidak lumpuh",
              "cara lebih aman daripada as untuk memastikan tipe elemen DOM saat runtime",
              "fungsi pembantu yang memberi tahu compiler tipe pasti suatu nilai ketika mengembalikan true",
              "mengubah seluruh properti tipe T menjadi opsional — ideal untuk fungsi update sebagian"
            ],
            "a": 1,
            "explain": "DOM Element Narrowing (instanceof) berperan untuk cara lebih aman daripada as untuk memastikan tipe elemen DOM saat runtime."
          }
        ]
      },
      {
        "id": "ts-8",
        "level": "Dasar",
        "title": "Class & Access Modifiers",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada TypeScript (Class & Access Modifiers), konsep atau sintaks yang berfungsi untuk mengatur visibilitas properti/metode kelas pada waktu kompilasi TypeScript adalah",
            "options": [
              "public, private & protected",
              "Typed Middleware Context",
              "Variance (Covariant vs Contravariant)",
              "Distributive Conditional Types"
            ],
            "a": 0,
            "explain": "public, private & protected digunakan untuk mengatur visibilitas properti/metode kelas pada waktu kompilasi TypeScript."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Class & Access Modifiers), konsep atau sintaks yang berfungsi untuk deklarasi sekaligus inisialisasi properti langsung di parameter constructor(private id: string) adalah",
            "options": [
              "infer Keyword",
              "Parameter Properties",
              "Filtering Keys with never",
              "moduleResolution: \"Bundler\" vs \"NodeNext\""
            ],
            "a": 1,
            "explain": "Parameter Properties digunakan untuk deklarasi sekaligus inisialisasi properti langsung di parameter constructor(private id: string)."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Class & Access Modifiers), konsep atau sintaks yang berfungsi untuk kelas dasar yang tidak bisa di-new langsung dan mewajibkan subclass mengimplementasikan metode abstrak adalah",
            "options": [
              "Cartesian Union Expansion",
              "Interface extends vs Intersection (&)",
              "abstract Class",
              "eslint-plugin-typescript (type-checked)"
            ],
            "a": 2,
            "explain": "abstract Class digunakan untuk kelas dasar yang tidak bisa di-new langsung dan mewajibkan subclass mengimplementasikan metode abstrak."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Class & Access Modifiers), konsep atau sintaks yang berfungsi untuk memastikan sebuah kelas memenuhi seluruh kontrak metode dan properti dari interface adalah",
            "options": [
              "@ts-expect-error Negative Tests",
              "Kapan HOF vs Decorator",
              "Tipe Generik Mudah Diinferensi",
              "implements Interface"
            ],
            "a": 3,
            "explain": "implements Interface digunakan untuk memastikan sebuah kelas memenuhi seluruh kontrak metode dan properti dari interface."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Class & Access Modifiers), konsep atau sintaks yang berfungsi untuk memverifikasi secara eksplisit bahwa metode turunan benar-benar menimpa metode kelas induk adalah",
            "options": [
              "override Keyword",
              "Public API Surface Minimal",
              "Generics + Utility + Mapped Types",
              "Literal Types (\"light\" | \"dark\")"
            ],
            "a": 0,
            "explain": "override Keyword digunakan untuk memverifikasi secara eksplisit bahwa metode turunan benar-benar menimpa metode kelas induk."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `public, private & protected` dalam topik Class & Access Modifiers (TypeScript)?",
            "options": [
              "mengatur visibilitas properti/metode kelas pada waktu kompilasi TypeScript",
              "opsi wajib TypeScript agar null dan undefined tidak bisa diam-diam masuk ke tipe string/number",
              "jalan darurat terbatas hanya untuk kasus ekstrem — menandakan desain tipe perlu ditinjau",
              "memverifikasi secara eksplisit bahwa metode turunan benar-benar menimpa metode kelas induk"
            ],
            "a": 0,
            "explain": "public, private & protected berperan untuk mengatur visibilitas properti/metode kelas pada waktu kompilasi TypeScript."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Parameter Properties` dalam topik Class & Access Modifiers (TypeScript)?",
            "options": [
              "memastikan sebuah kelas memenuhi seluruh kontrak metode dan properti dari interface",
              "deklarasi sekaligus inisialisasi properti langsung di parameter constructor(private id: string)",
              "seluruh anotasi tipe TypeScript dihapus saat kompilasi sehingga tidak memperlambat eksekusi JS",
              "pola union objek dengan properti tag literal bersama (mis. status: \"ok\" | \"error\") yang super aman"
            ],
            "a": 1,
            "explain": "Parameter Properties berperan untuk deklarasi sekaligus inisialisasi properti langsung di parameter constructor(private id: string)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `abstract Class` dalam topik Class & Access Modifiers (TypeScript)?",
            "options": [
              "membedakan anggota union objek berdasarkan keberadaan nama properti tertentu",
              "mengizinkan callback yang mengembalikan nilai tetap cocok saat pemanggil mengabaikan nilainya",
              "kelas dasar yang tidak bisa di-new langsung dan mewajibkan subclass mengimplementasikan metode abstrak",
              "mengekstrak otomatis tipe nilai kembali dari sebuah fungsi tanpa menulis ulang"
            ],
            "a": 2,
            "explain": "abstract Class berperan untuk kelas dasar yang tidak bisa di-new langsung dan mewajibkan subclass mengimplementasikan metode abstrak."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `implements Interface` dalam topik Class & Access Modifiers (TypeScript)?",
            "options": [
              "menjadikan seluruh properti tingkat atas tipe T tidak dapat diubah",
              "menghasilkan union seluruh nama kunci properti yang sah dari tipe objek T",
              "mengetik referensi elemen DOM agar akses .current aman dari null",
              "memastikan sebuah kelas memenuhi seluruh kontrak metode dan properti dari interface"
            ],
            "a": 3,
            "explain": "implements Interface berperan untuk memastikan sebuah kelas memenuhi seluruh kontrak metode dan properti dari interface."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `override Keyword` dalam topik Class & Access Modifiers (TypeScript)?",
            "options": [
              "memverifikasi secara eksplisit bahwa metode turunan benar-benar menimpa metode kelas induk",
              "memberikan argumen generik eksplisit pada state React yang nilai awalnya null",
              "memastikan impor hanya dipakai saat pengecekan tipe dan dijamin terhapus di bundle JS",
              "memisahkan tipe input API, entitas database, dan respons publik demi keamanan data"
            ],
            "a": 0,
            "explain": "override Keyword berperan untuk memverifikasi secara eksplisit bahwa metode turunan benar-benar menimpa metode kelas induk."
          }
        ]
      },
      {
        "id": "ts-9",
        "level": "Dasar",
        "title": "Konfigurasi tsconfig.json",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada TypeScript (Konfigurasi tsconfig.json), konsep atau sintaks yang berfungsi untuk mengaktifkan seluruh pemeriksaan ketat inti TypeScript (strictNullChecks, noImplicitAny, dll.) adalah",
            "options": [
              "declarationMap: true",
              "Equal<A, B> Utility Check",
              "Dependency Injection Patterns",
              "\"strict\": true"
            ],
            "a": 3,
            "explain": "\"strict\": true digunakan untuk mengaktifkan seluruh pemeriksaan ketat inti TypeScript (strictNullChecks, noImplicitAny, dll.)."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Konfigurasi tsconfig.json), konsep atau sintaks yang berfungsi untuk menjalankan tsc murni sebagai pemeriksa tipe saat bundler seperti Vite menangani kompilasi adalah",
            "options": [
              "noEmit: true",
              "Decorator Context Object",
              "Exhaustive Error Contracts",
              "Discriminated Union + Exhaustive never"
            ],
            "a": 0,
            "explain": "noEmit: true digunakan untuk menjalankan tsc murni sebagai pemeriksa tipe saat bundler seperti Vite menangani kompilasi."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Konfigurasi tsconfig.json), konsep atau sintaks yang berfungsi untuk mendefinisikan alias impor bersih seperti @/* menuju ./src/* adalah",
            "options": [
              "strict + unknown + Narrowing",
              "paths & baseUrl",
              "void & never",
              "Structural Typing (Duck Typing)"
            ],
            "a": 1,
            "explain": "paths & baseUrl digunakan untuk mendefinisikan alias impor bersih seperti @/* menuju ./src/*."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Konfigurasi tsconfig.json), konsep atau sintaks yang berfungsi untuk menentukan versi JS keluaran dan definisi API lingkungan (DOM, ES2022) yang tersedia adalah",
            "options": [
              "Index Signature ([key: string]: T)",
              "T[] vs Array<T>",
              "target & lib",
              "as const Object Pattern"
            ],
            "a": 2,
            "explain": "target & lib digunakan untuk menentukan versi JS keluaran dan definisi API lingkungan (DOM, ES2022) yang tersedia."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Konfigurasi tsconfig.json), konsep atau sintaks yang berfungsi untuk mempercepat proses type-checking dengan melewati pemeriksaan ulang berkas .d.ts di node_modules adalah",
            "options": [
              "Union of Literals vs Enum",
              "Non-Null Assertion (!) — Hati-hati",
              "public, private & protected",
              "skipLibCheck"
            ],
            "a": 3,
            "explain": "skipLibCheck digunakan untuk mempercepat proses type-checking dengan melewati pemeriksaan ulang berkas .d.ts di node_modules."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode TypeScript berikut agar dapat mengaktifkan seluruh pemeriksaan ketat inti TypeScript (strictNullChecks, noImplicitAny, dll.):",
            "code": "{\n  \"compilerOptions\": { \"___\": true }\n}",
            "accept": [
              "strict"
            ],
            "explain": "Gunakan strict untuk mengaktifkan seluruh pemeriksaan ketat inti TypeScript (strictNullChecks, noImplicitAny, dll.)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `noEmit: true` dalam topik Konfigurasi tsconfig.json (TypeScript)?",
            "options": [
              "menjalankan tsc murni sebagai pemeriksa tipe saat bundler seperti Vite menangani kompilasi",
              "menghapus null dan undefined dari sebuah tipe union",
              "mengetik handler input dan form sehingga e.target.value ter-autocomplete akurat",
              "memperluas tipe pustaka pihak ketiga (seperti Express Request.user) secara aman"
            ],
            "a": 0,
            "explain": "noEmit: true berperan untuk menjalankan tsc murni sebagai pemeriksa tipe saat bundler seperti Vite menangani kompilasi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `paths & baseUrl` dalam topik Konfigurasi tsconfig.json (TypeScript)?",
            "options": [
              "memberi tahu compiler cara mengimpor aset non-JS seperti gambar atau berkas CSS",
              "mendefinisikan alias impor bersih seperti @/* menuju ./src/*",
              "menyatukan validasi data runtime dan tipe TypeScript dari satu skema tunggal",
              "menambahkan anotasi tipe pada berkas .js memakai komentar /** @type {number} */"
            ],
            "a": 1,
            "explain": "paths & baseUrl berperan untuk mendefinisikan alias impor bersih seperti @/* menuju ./src/*."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `target & lib` dalam topik Konfigurasi tsconfig.json (TypeScript)?",
            "options": [
              "mengizinkan berkas .js dan .ts hidup berdampingan selama proses migrasi bertahap",
              "mempertahankan nilai literal persis dari argumen objek/array tanpa pemanggil perlu menulis as const",
              "menentukan versi JS keluaran dan definisi API lingkungan (DOM, ES2022) yang tersedia",
              "mendefinisikan struktur data bersarang tak terbatas seperti pohon menu atau dokumen JSON"
            ],
            "a": 2,
            "explain": "target & lib berperan untuk menentukan versi JS keluaran dan definisi API lingkungan (DOM, ES2022) yang tersedia."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `skipLibCheck` dalam topik Konfigurasi tsconfig.json (TypeScript)?",
            "options": [
              "membedakan tipe primitif yang sama secara struktur (mis. UserId vs OrderId) agar tidak tertukar",
              "membangun kombinasi tipe string terpola langsung di level sistem tipe",
              "memastikan tiap file dapat ditranspilasi mandiri dengan pemisahan eksplisit import type",
              "mempercepat proses type-checking dengan melewati pemeriksaan ulang berkas .d.ts di node_modules"
            ],
            "a": 3,
            "explain": "skipLibCheck berperan untuk mempercepat proses type-checking dengan melewati pemeriksaan ulang berkas .d.ts di node_modules."
          }
        ]
      },
      {
        "id": "ts-10",
        "level": "Dasar",
        "title": "Review TypeScript Dasar",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada TypeScript (Review TypeScript Dasar), konsep atau sintaks yang berfungsi untuk seluruh anotasi tipe TypeScript dihapus saat kompilasi sehingga tidak memperlambat eksekusi JS adalah",
            "options": [
              "Type Inference",
              "Interface extends",
              "Zero Runtime Overhead",
              "Record<K, V>"
            ],
            "a": 2,
            "explain": "Zero Runtime Overhead digunakan untuk seluruh anotasi tipe TypeScript dihapus saat kompilasi sehingga tidak memperlambat eksekusi JS."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Review TypeScript Dasar), konsep atau sintaks yang berfungsi untuk memakai unknown + narrowing atau generics agar perlindungan compiler tidak lumpuh adalah",
            "options": [
              "Excess Property Checking",
              "String Enum",
              "Optional Chaining (?.)",
              "Menghindari any"
            ],
            "a": 3,
            "explain": "Menghindari any digunakan untuk memakai unknown + narrowing atau generics agar perlindungan compiler tidak lumpuh."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Review TypeScript Dasar), konsep atau sintaks yang berfungsi untuk membantu menangkap perubahan tak sengaja pada nilai kembali fungsi antar modul adalah",
            "options": [
              "Explicit Return Type di API Publik",
              "Nullish Coalescing (??)",
              "Type Assertion vs Runtime Cast",
              "\"strict\": true"
            ],
            "a": 0,
            "explain": "Explicit Return Type di API Publik digunakan untuk membantu menangkap perubahan tak sengaja pada nilai kembali fungsi antar modul."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Review TypeScript Dasar), konsep atau sintaks yang berfungsi untuk mengaktifkan strict: true dari awal proyek agar utang tipe tidak menumpuk adalah",
            "options": [
              "override Keyword",
              "Strict Mode sejak Hari Pertama",
              "Menghindari any",
              "Custom Type Predicate (x is T)"
            ],
            "a": 1,
            "explain": "Strict Mode sejak Hari Pertama digunakan untuk mengaktifkan strict: true dari awal proyek agar utang tipe tidak menumpuk."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Review TypeScript Dasar), konsep atau sintaks yang berfungsi untuk mendapatkan autocomplete akurat, go-to-definition, dan refactor aman lintas ribuan file adalah",
            "options": [
              "Discriminated Union",
              "Async Function Return Promise<T>",
              "Integrasi Editor (LSP)",
              "Parameters<typeof fn>"
            ],
            "a": 2,
            "explain": "Integrasi Editor (LSP) digunakan untuk mendapatkan autocomplete akurat, go-to-definition, dan refactor aman lintas ribuan file."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Zero Runtime Overhead` dalam topik Review TypeScript Dasar (TypeScript)?",
            "options": [
              "membuat kelas galat berproperti kode spesifik untuk pemilahan error yang akurat",
              "berbagi definisi tipe kontrak API antara proyek frontend dan backend di monorepo",
              "seluruh anotasi tipe TypeScript dihapus saat kompilasi sehingga tidak memperlambat eksekusi JS",
              "mencegah parameter tertentu memengaruhi inferensi argumen generik di TypeScript 5.4+"
            ],
            "a": 2,
            "explain": "Zero Runtime Overhead berperan untuk seluruh anotasi tipe TypeScript dihapus saat kompilasi sehingga tidak memperlambat eksekusi JS."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Menghindari any` dalam topik Review TypeScript Dasar (TypeScript)?",
            "options": [
              "memahami arah kompatibilitas tipe pada nilai kembali fungsi vs parameter fungsi",
              "perilaku conditional type yang otomatis terdistribusi pada setiap anggota union type",
              "menerapkan transformasi mapped type secara rekursif ke seluruh properti objek bersarang",
              "memakai unknown + narrowing atau generics agar perlindungan compiler tidak lumpuh"
            ],
            "a": 3,
            "explain": "Menghindari any berperan untuk memakai unknown + narrowing atau generics agar perlindungan compiler tidak lumpuh."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Explicit Return Type di API Publik` dalam topik Review TypeScript Dasar (TypeScript)?",
            "options": [
              "membantu menangkap perubahan tak sengaja pada nilai kembali fungsi antar modul",
              "membuang properti yang tidak memenuhi kriteria dengan memetakan kuncinya ke never",
              "memilih resolusi khusus bundler (Vite/esbuild) vs runtime Node.js ESM murni",
              "mencegah kombinasi template literal jutaan varian yang memicu error \"type too complex\""
            ],
            "a": 0,
            "explain": "Explicit Return Type di API Publik berperan untuk membantu menangkap perubahan tak sengaja pada nilai kembali fungsi antar modul."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Strict Mode sejak Hari Pertama` dalam topik Review TypeScript Dasar (TypeScript)?",
            "options": [
              "interface extends di-cache lebih efisien oleh compiler dibanding rantai intersection besar",
              "mengaktifkan strict: true dari awal proyek agar utang tipe tidak menumpuk",
              "menangkap bug async seperti no-floating-promises dan no-misused-promises memakai info tipe",
              "menurunkan tipe DB, validasi backend, dan klien frontend dari satu definisi skema"
            ],
            "a": 1,
            "explain": "Strict Mode sejak Hari Pertama berperan untuk mengaktifkan strict: true dari awal proyek agar utang tipe tidak menumpuk."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Integrasi Editor (LSP)` dalam topik Review TypeScript Dasar (TypeScript)?",
            "options": [
              "memilih fungsi pembungkus biasa bila tidak memakai arsitektur berbasis kelas",
              "merancang parameter fungsi agar pengguna jarang perlu menulis argumen <T> secara manual",
              "mendapatkan autocomplete akurat, go-to-definition, dan refactor aman lintas ribuan file",
              "menutup celah batas jaringan karena tipe TypeScript hanya ada pada saat kompilasi"
            ],
            "a": 2,
            "explain": "Integrasi Editor (LSP) berperan untuk mendapatkan autocomplete akurat, go-to-definition, dan refactor aman lintas ribuan file."
          }
        ]
      },
      {
        "id": "ts-11",
        "level": "Menengah",
        "title": "Union & Type Narrowing",
        "exercises": [
          {
            "type": "mc",
            "q": "Tipe union artinya:",
            "options": [
              "Gabungan dua fungsi",
              "Salah satu dari beberapa tipe yang diizinkan",
              "Tipe khusus array",
              "Tipe untuk database"
            ],
            "a": 1,
            "explain": "\"a\" | \"b\" → nilai boleh \"a\" atau \"b\"."
          },
          {
            "type": "fill",
            "q": "Lengkapi union agar status hanya \"on\" atau \"off\":",
            "code": "type Status = \"on\" | ___;",
            "accept": [
              "\"off\"",
              "'off'",
              "off"
            ],
            "explain": "Union memisah dengan tanda |"
          },
          {
            "type": "fill",
            "q": "Parameter boleh string atau number:",
            "code": "function set(x: string | ___) {}",
            "accept": [
              "number"
            ],
            "explain": "string | number = union dua tipe."
          },
          {
            "type": "mc",
            "q": "typeof dipakai pada union untuk:",
            "options": [
              "Menyempitkan tipe saat runtime (narrowing)",
              "Menghapus tipe",
              "Mengubah nilai",
              "Membuat loop"
            ],
            "a": 0,
            "explain": "if (typeof x === \"string\") → TS tahu x string di dalam blok."
          },
          {
            "type": "mc",
            "q": "let n: number = \"5\" (nilai string) di TS akan:",
            "options": [
              "Otomatis jadi 5",
              "Error saat compile/checking",
              "Jadi null",
              "Diabaikan"
            ],
            "a": 1,
            "explain": "Type mismatch = error sebelum kode jalan."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Union & Type Narrowing), konsep atau sintaks yang berfungsi untuk mempersempit tipe primitif (string, number, boolean) di dalam blok if adalah",
            "options": [
              "satisfies Operator",
              "typeof Guard",
              "implements Interface",
              "Zero Runtime Overhead"
            ],
            "a": 1,
            "explain": "typeof Guard digunakan untuk mempersempit tipe primitif (string, number, boolean) di dalam blok if."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Union & Type Narrowing), konsep atau sintaks yang berfungsi untuk membedakan anggota union objek berdasarkan keberadaan nama properti tertentu adalah",
            "options": [
              "skipLibCheck",
              "Callback Return void",
              "in Operator Narrowing",
              "ReturnType<typeof fn>"
            ],
            "a": 2,
            "explain": "in Operator Narrowing digunakan untuk membedakan anggota union objek berdasarkan keberadaan nama properti tertentu."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Union & Type Narrowing), konsep atau sintaks yang berfungsi untuk pola union objek dengan properti tag literal bersama (mis. status: \"ok\" | \"error\") yang super aman adalah",
            "options": [
              "this Parameter Annotation",
              "Readonly<T>",
              "keyof T",
              "Discriminated Union"
            ],
            "a": 3,
            "explain": "Discriminated Union digunakan untuk pola union objek dengan properti tag literal bersama (mis. status: \"ok\" | \"error\") yang super aman."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Union & Type Narrowing), konsep atau sintaks yang berfungsi untuk fungsi pembantu yang memberi tahu compiler tipe pasti suatu nilai ketika mengembalikan true adalah",
            "options": [
              "Custom Type Predicate (x is T)",
              "<T extends { id: string }>",
              "useState<User | null>(null)",
              "import type"
            ],
            "a": 0,
            "explain": "Custom Type Predicate (x is T) digunakan untuk fungsi pembantu yang memberi tahu compiler tipe pasti suatu nilai ketika mengembalikan true."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Union & Type Narrowing), konsep atau sintaks yang berfungsi untuk memastikan penambahan varian union baru langsung memicu error kompilasi bila belum ditangani adalah",
            "options": [
              "Module Augmentation",
              "Exhaustiveness Check (never)",
              "Typed ENV Validation",
              "Bottom-Up File Migration"
            ],
            "a": 1,
            "explain": "Exhaustiveness Check (never) digunakan untuk memastikan penambahan varian union baru langsung memicu error kompilasi bila belum ditangani."
          }
        ]
      },
      {
        "id": "ts-12",
        "level": "Menengah",
        "title": "Function Types",
        "exercises": [
          {
            "type": "mc",
            "q": "Anotasi tipe nilai balik fungsi kuadrat:",
            "options": [
              "function k(n: number): number { return n*n }",
              "function k(n): number { }",
              "function k(n: number) -> number { }",
              "function k(n number) number { }"
            ],
            "a": 0,
            "explain": "Tipe parameter di dalam kurung, tipe balik setelah : di akhir."
          },
          {
            "type": "fill",
            "q": "Tipe balik fungsi tak mengembalikan apa pun:",
            "code": "function log(msg: string): ___ { console.log(msg); }",
            "accept": [
              "void"
            ],
            "explain": "void = tidak ada nilai balik."
          },
          {
            "type": "mc",
            "q": "Parameter opsional pada fungsi:",
            "options": [
              "function f(a?: number) {}",
              "function f(a: number?) {}",
              "function f(optional a: number) {}",
              "function f(a = optional) {}"
            ],
            "a": 0,
            "explain": "a? membuat parameter boleh dilewat."
          },
          {
            "type": "arrange",
            "q": "Susun fungsi bertipe lengkap:",
            "blocks": [
              "function tambah(",
              "a: number,",
              "b: number",
              "): number { return a + b; }"
            ],
            "explain": "Parameter bertipe + tipe balik number."
          },
          {
            "type": "fill",
            "q": "Nilai default parameter:",
            "code": "function f(x: number = ___): number { return x; }",
            "accept": [
              "0"
            ],
            "explain": "x = 0 → dipakai bila argumen absen."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Function Types), konsep atau sintaks yang berfungsi untuk mendefinisikan tipe callback seperti (a: number, b: number) => number adalah",
            "options": [
              "Function Type Signature",
              "Pick<T, K>",
              "NonNullable<T>",
              "Event Types (React.ChangeEvent)"
            ],
            "a": 0,
            "explain": "Function Type Signature digunakan untuk mendefinisikan tipe callback seperti (a: number, b: number) => number."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Function Types), konsep atau sintaks yang berfungsi untuk mendeklarasikan beberapa kombinasi signature input-output berbeda untuk satu implementasi fungsi adalah",
            "options": [
              "Props Interface & ReactNode",
              "Function Overloads",
              "declare module \"*.svg\"",
              "Zod + z.infer<typeof Schema>"
            ],
            "a": 1,
            "explain": "Function Overloads digunakan untuk mendeklarasikan beberapa kombinasi signature input-output berbeda untuk satu implementasi fungsi."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Function Types), konsep atau sintaks yang berfungsi untuk menentukan tipe konteks this sebagai parameter virtual pertama pada fungsi adalah",
            "options": [
              "asserts val is T",
              "allowJs & checkJs",
              "this Parameter Annotation",
              "Const Type Parameters (<const T>)"
            ],
            "a": 2,
            "explain": "this Parameter Annotation digunakan untuk menentukan tipe konteks this sebagai parameter virtual pertama pada fungsi."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Function Types), konsep atau sintaks yang berfungsi untuk mengizinkan callback yang mengembalikan nilai tetap cocok saat pemanggil mengabaikan nilainya adalah",
            "options": [
              "NoInfer<T>",
              "Branded / Nominal Types",
              "`on${Capitalize<EventName>}`",
              "Callback Return void"
            ],
            "a": 3,
            "explain": "Callback Return void digunakan untuk mengizinkan callback yang mengembalikan nilai tetap cocok saat pemanggil mengabaikan nilainya."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Function Types), konsep atau sintaks yang berfungsi untuk setiap fungsi async selalu mengembalikan nilai yang terbungkus dalam Promise<T> adalah",
            "options": [
              "Async Function Return Promise<T>",
              "DeepReadonly<T> / DeepPartial<T>",
              "package.json \"exports\" & \"types\"",
              "Explicit Boundary Annotations"
            ],
            "a": 0,
            "explain": "Async Function Return Promise<T> digunakan untuk setiap fungsi async selalu mengembalikan nilai yang terbungkus dalam Promise<T>."
          }
        ]
      },
      {
        "id": "ts-13",
        "level": "Menengah",
        "title": "Utility Types Bawaan (Bagian 1)",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada TypeScript (Utility Types Bawaan (Bagian 1)), konsep atau sintaks yang berfungsi untuk mengubah seluruh properti tipe T menjadi opsional — ideal untuk fungsi update sebagian adalah",
            "options": [
              "Typed Middleware Context",
              "Variance (Covariant vs Contravariant)",
              "Distributive Conditional Types",
              "Partial<T>"
            ],
            "a": 3,
            "explain": "Partial<T> digunakan untuk mengubah seluruh properti tipe T menjadi opsional — ideal untuk fungsi update sebagian."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Utility Types Bawaan (Bagian 1)), konsep atau sintaks yang berfungsi untuk kebalikan Partial: mewajibkan seluruh properti opsional pada T untuk diisi adalah",
            "options": [
              "Required<T>",
              "infer Keyword",
              "Filtering Keys with never",
              "moduleResolution: \"Bundler\" vs \"NodeNext\""
            ],
            "a": 0,
            "explain": "Required<T> digunakan untuk kebalikan Partial: mewajibkan seluruh properti opsional pada T untuk diisi."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Utility Types Bawaan (Bagian 1)), konsep atau sintaks yang berfungsi untuk memilih hanya beberapa properti spesifik dari tipe T menjadi tipe baru adalah",
            "options": [
              "Cartesian Union Expansion",
              "Pick<T, K>",
              "Interface extends vs Intersection (&)",
              "eslint-plugin-typescript (type-checked)"
            ],
            "a": 1,
            "explain": "Pick<T, K> digunakan untuk memilih hanya beberapa properti spesifik dari tipe T menjadi tipe baru."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Utility Types Bawaan (Bagian 1)), konsep atau sintaks yang berfungsi untuk membuat tipe baru dari T dengan membuang properti sensitif seperti password adalah",
            "options": [
              "@ts-expect-error Negative Tests",
              "Kapan HOF vs Decorator",
              "Omit<T, K>",
              "Tipe Generik Mudah Diinferensi"
            ],
            "a": 2,
            "explain": "Omit<T, K> digunakan untuk membuat tipe baru dari T dengan membuang properti sensitif seperti password."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Utility Types Bawaan (Bagian 1)), konsep atau sintaks yang berfungsi untuk menjadikan seluruh properti tingkat atas tipe T tidak dapat diubah adalah",
            "options": [
              "Public API Surface Minimal",
              "Generics + Utility + Mapped Types",
              "Literal Types (\"light\" | \"dark\")",
              "Readonly<T>"
            ],
            "a": 3,
            "explain": "Readonly<T> digunakan untuk menjadikan seluruh properti tingkat atas tipe T tidak dapat diubah."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode TypeScript berikut agar dapat mengubah seluruh properti tipe T menjadi opsional — ideal untuk fungsi update sebagian:",
            "code": "function update(id: number, patch: ___<User>) {}",
            "accept": [
              "Partial"
            ],
            "explain": "Gunakan Partial untuk mengubah seluruh properti tipe T menjadi opsional — ideal untuk fungsi update sebagian."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Required<T>` dalam topik Utility Types Bawaan (Bagian 1) (TypeScript)?",
            "options": [
              "kebalikan Partial: mewajibkan seluruh properti opsional pada T untuk diisi",
              "memastikan sebuah kelas memenuhi seluruh kontrak metode dan properti dari interface",
              "seluruh anotasi tipe TypeScript dihapus saat kompilasi sehingga tidak memperlambat eksekusi JS",
              "pola union objek dengan properti tag literal bersama (mis. status: \"ok\" | \"error\") yang super aman"
            ],
            "a": 0,
            "explain": "Required<T> berperan untuk kebalikan Partial: mewajibkan seluruh properti opsional pada T untuk diisi."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode TypeScript berikut agar dapat memilih hanya beberapa properti spesifik dari tipe T menjadi tipe baru:",
            "code": "type UserCard = ___<User, \"id\" | \"nama\">;",
            "accept": [
              "Pick"
            ],
            "explain": "Gunakan Pick untuk memilih hanya beberapa properti spesifik dari tipe T menjadi tipe baru."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode TypeScript berikut agar dapat membuat tipe baru dari T dengan membuang properti sensitif seperti password:",
            "code": "type PublicUser = ___<User, \"password\">;",
            "accept": [
              "Omit"
            ],
            "explain": "Gunakan Omit untuk membuat tipe baru dari T dengan membuang properti sensitif seperti password."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Readonly<T>` dalam topik Utility Types Bawaan (Bagian 1) (TypeScript)?",
            "options": [
              "memberikan argumen generik eksplisit pada state React yang nilai awalnya null",
              "memastikan impor hanya dipakai saat pengecekan tipe dan dijamin terhapus di bundle JS",
              "memisahkan tipe input API, entitas database, dan respons publik demi keamanan data",
              "menjadikan seluruh properti tingkat atas tipe T tidak dapat diubah"
            ],
            "a": 3,
            "explain": "Readonly<T> berperan untuk menjadikan seluruh properti tingkat atas tipe T tidak dapat diubah."
          }
        ]
      },
      {
        "id": "ts-14",
        "level": "Menengah",
        "title": "Utility Types Bawaan (Bagian 2)",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada TypeScript (Utility Types Bawaan (Bagian 2)), konsep atau sintaks yang berfungsi untuk mengekstrak otomatis tipe nilai kembali dari sebuah fungsi tanpa menulis ulang adalah",
            "options": [
              "declarationMap: true",
              "Equal<A, B> Utility Check",
              "ReturnType<typeof fn>",
              "Dependency Injection Patterns"
            ],
            "a": 2,
            "explain": "ReturnType<typeof fn> digunakan untuk mengekstrak otomatis tipe nilai kembali dari sebuah fungsi tanpa menulis ulang."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Utility Types Bawaan (Bagian 2)), konsep atau sintaks yang berfungsi untuk mengambil daftar tipe parameter sebuah fungsi dalam bentuk Tuple adalah",
            "options": [
              "Decorator Context Object",
              "Exhaustive Error Contracts",
              "Discriminated Union + Exhaustive never",
              "Parameters<typeof fn>"
            ],
            "a": 3,
            "explain": "Parameters<typeof fn> digunakan untuk mengambil daftar tipe parameter sebuah fungsi dalam bentuk Tuple."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Utility Types Bawaan (Bagian 2)), konsep atau sintaks yang berfungsi untuk membuka bungkus tipe Promise<T> bersarang untuk mendapatkan tipe nilai akhirnya adalah",
            "options": [
              "Awaited<T>",
              "strict + unknown + Narrowing",
              "void & never",
              "Structural Typing (Duck Typing)"
            ],
            "a": 0,
            "explain": "Awaited<T> digunakan untuk membuka bungkus tipe Promise<T> bersarang untuk mendapatkan tipe nilai akhirnya."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Utility Types Bawaan (Bagian 2)), konsep atau sintaks yang berfungsi untuk membuang atau mengambil anggota tertentu dari sebuah union type adalah",
            "options": [
              "Index Signature ([key: string]: T)",
              "Exclude<U, T> & Extract<U, T>",
              "T[] vs Array<T>",
              "as const Object Pattern"
            ],
            "a": 1,
            "explain": "Exclude<U, T> & Extract<U, T> digunakan untuk membuang atau mengambil anggota tertentu dari sebuah union type."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Utility Types Bawaan (Bagian 2)), konsep atau sintaks yang berfungsi untuk menghapus null dan undefined dari sebuah tipe union adalah",
            "options": [
              "Union of Literals vs Enum",
              "Non-Null Assertion (!) — Hati-hati",
              "NonNullable<T>",
              "public, private & protected"
            ],
            "a": 2,
            "explain": "NonNullable<T> digunakan untuk menghapus null dan undefined dari sebuah tipe union."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode TypeScript berikut agar dapat mengekstrak otomatis tipe nilai kembali dari sebuah fungsi tanpa menulis ulang:",
            "code": "type Res = ___<typeof getUser>;",
            "accept": [
              "ReturnType"
            ],
            "explain": "Gunakan ReturnType untuk mengekstrak otomatis tipe nilai kembali dari sebuah fungsi tanpa menulis ulang."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Parameters<typeof fn>` dalam topik Utility Types Bawaan (Bagian 2) (TypeScript)?",
            "options": [
              "menghapus null dan undefined dari sebuah tipe union",
              "mengetik handler input dan form sehingga e.target.value ter-autocomplete akurat",
              "memperluas tipe pustaka pihak ketiga (seperti Express Request.user) secara aman",
              "mengambil daftar tipe parameter sebuah fungsi dalam bentuk Tuple"
            ],
            "a": 3,
            "explain": "Parameters<typeof fn> berperan untuk mengambil daftar tipe parameter sebuah fungsi dalam bentuk Tuple."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Awaited<T>` dalam topik Utility Types Bawaan (Bagian 2) (TypeScript)?",
            "options": [
              "membuka bungkus tipe Promise<T> bersarang untuk mendapatkan tipe nilai akhirnya",
              "memberi tahu compiler cara mengimpor aset non-JS seperti gambar atau berkas CSS",
              "menyatukan validasi data runtime dan tipe TypeScript dari satu skema tunggal",
              "menambahkan anotasi tipe pada berkas .js memakai komentar /** @type {number} */"
            ],
            "a": 0,
            "explain": "Awaited<T> berperan untuk membuka bungkus tipe Promise<T> bersarang untuk mendapatkan tipe nilai akhirnya."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Exclude<U, T> & Extract<U, T>` dalam topik Utility Types Bawaan (Bagian 2) (TypeScript)?",
            "options": [
              "mengizinkan berkas .js dan .ts hidup berdampingan selama proses migrasi bertahap",
              "membuang atau mengambil anggota tertentu dari sebuah union type",
              "mempertahankan nilai literal persis dari argumen objek/array tanpa pemanggil perlu menulis as const",
              "mendefinisikan struktur data bersarang tak terbatas seperti pohon menu atau dokumen JSON"
            ],
            "a": 1,
            "explain": "Exclude<U, T> & Extract<U, T> berperan untuk membuang atau mengambil anggota tertentu dari sebuah union type."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `NonNullable<T>` dalam topik Utility Types Bawaan (Bagian 2) (TypeScript)?",
            "options": [
              "membedakan tipe primitif yang sama secara struktur (mis. UserId vs OrderId) agar tidak tertukar",
              "membangun kombinasi tipe string terpola langsung di level sistem tipe",
              "menghapus null dan undefined dari sebuah tipe union",
              "memastikan tiap file dapat ditranspilasi mandiri dengan pemisahan eksplisit import type"
            ],
            "a": 2,
            "explain": "NonNullable<T> berperan untuk menghapus null dan undefined dari sebuah tipe union."
          }
        ]
      },
      {
        "id": "ts-15",
        "level": "Menengah",
        "title": "Generic Constraints & Default",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada TypeScript (Generic Constraints & Default), konsep atau sintaks yang berfungsi untuk membatasi parameter generik agar hanya menerima tipe yang memiliki properti tertentu adalah",
            "options": [
              "Type Inference",
              "<T extends { id: string }>",
              "Interface extends",
              "Record<K, V>"
            ],
            "a": 1,
            "explain": "<T extends { id: string }> digunakan untuk membatasi parameter generik agar hanya menerima tipe yang memiliki properti tertentu."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Generic Constraints & Default), konsep atau sintaks yang berfungsi untuk menghasilkan union seluruh nama kunci properti yang sah dari tipe objek T adalah",
            "options": [
              "Excess Property Checking",
              "String Enum",
              "keyof T",
              "Optional Chaining (?.)"
            ],
            "a": 2,
            "explain": "keyof T digunakan untuk menghasilkan union seluruh nama kunci properti yang sah dari tipe objek T."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Generic Constraints & Default), konsep atau sintaks yang berfungsi untuk memberikan tipe bawaan ketika pemanggil tidak menyebutkan argumen generik secara eksplisit adalah",
            "options": [
              "Nullish Coalescing (??)",
              "Type Assertion vs Runtime Cast",
              "\"strict\": true",
              "Default Generic (<T = string>)"
            ],
            "a": 3,
            "explain": "Default Generic (<T = string>) digunakan untuk memberikan tipe bawaan ketika pemanggil tidak menyebutkan argumen generik secara eksplisit."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Generic Constraints & Default), konsep atau sintaks yang berfungsi untuk mengambil tipe nilai properti K dari objek bertipe T secara aman adalah",
            "options": [
              "Indexed Access Type (T[K])",
              "override Keyword",
              "Menghindari any",
              "Custom Type Predicate (x is T)"
            ],
            "a": 0,
            "explain": "Indexed Access Type (T[K]) digunakan untuk mengambil tipe nilai properti K dari objek bertipe T secara aman."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Generic Constraints & Default), konsep atau sintaks yang berfungsi untuk membungkus bentuk respons API standar yang dapat membawa berbagai tipe data payload adalah",
            "options": [
              "Discriminated Union",
              "Generic Interface (ApiResponse<T>)",
              "Async Function Return Promise<T>",
              "Parameters<typeof fn>"
            ],
            "a": 1,
            "explain": "Generic Interface (ApiResponse<T>) digunakan untuk membungkus bentuk respons API standar yang dapat membawa berbagai tipe data payload."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode TypeScript berikut agar dapat membatasi parameter generik agar hanya menerima tipe yang memiliki properti tertentu:",
            "code": "function getId<T ___ { id: string }>(x: T) { return x.id; }",
            "accept": [
              "extends"
            ],
            "explain": "Gunakan extends untuk membatasi parameter generik agar hanya menerima tipe yang memiliki properti tertentu."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode TypeScript berikut agar dapat menghasilkan union seluruh nama kunci properti yang sah dari tipe objek T:",
            "code": "function pick<T, K extends ___ T>(obj: T, key: K) { return obj[key]; }",
            "accept": [
              "keyof"
            ],
            "explain": "Gunakan keyof untuk menghasilkan union seluruh nama kunci properti yang sah dari tipe objek T."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Default Generic (<T = string>)` dalam topik Generic Constraints & Default (TypeScript)?",
            "options": [
              "membuang properti yang tidak memenuhi kriteria dengan memetakan kuncinya ke never",
              "memilih resolusi khusus bundler (Vite/esbuild) vs runtime Node.js ESM murni",
              "mencegah kombinasi template literal jutaan varian yang memicu error \"type too complex\"",
              "memberikan tipe bawaan ketika pemanggil tidak menyebutkan argumen generik secara eksplisit"
            ],
            "a": 3,
            "explain": "Default Generic (<T = string>) berperan untuk memberikan tipe bawaan ketika pemanggil tidak menyebutkan argumen generik secara eksplisit."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Indexed Access Type (T[K])` dalam topik Generic Constraints & Default (TypeScript)?",
            "options": [
              "mengambil tipe nilai properti K dari objek bertipe T secara aman",
              "interface extends di-cache lebih efisien oleh compiler dibanding rantai intersection besar",
              "menangkap bug async seperti no-floating-promises dan no-misused-promises memakai info tipe",
              "menurunkan tipe DB, validasi backend, dan klien frontend dari satu definisi skema"
            ],
            "a": 0,
            "explain": "Indexed Access Type (T[K]) berperan untuk mengambil tipe nilai properti K dari objek bertipe T secara aman."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Generic Interface (ApiResponse<T>)` dalam topik Generic Constraints & Default (TypeScript)?",
            "options": [
              "memilih fungsi pembungkus biasa bila tidak memakai arsitektur berbasis kelas",
              "membungkus bentuk respons API standar yang dapat membawa berbagai tipe data payload",
              "merancang parameter fungsi agar pengguna jarang perlu menulis argumen <T> secara manual",
              "menutup celah batas jaringan karena tipe TypeScript hanya ada pada saat kompilasi"
            ],
            "a": 1,
            "explain": "Generic Interface (ApiResponse<T>) berperan untuk membungkus bentuk respons API standar yang dapat membawa berbagai tipe data payload."
          }
        ]
      },
      {
        "id": "ts-16",
        "level": "Menengah",
        "title": "TypeScript untuk React / Frontend",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada TypeScript (TypeScript untuk React / Frontend), konsep atau sintaks yang berfungsi untuk mengetik properti komponen dan children agar salah kirim prop langsung ketahuan adalah",
            "options": [
              "Props Interface & ReactNode",
              "satisfies Operator",
              "implements Interface",
              "Zero Runtime Overhead"
            ],
            "a": 0,
            "explain": "Props Interface & ReactNode digunakan untuk mengetik properti komponen dan children agar salah kirim prop langsung ketahuan."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (TypeScript untuk React / Frontend), konsep atau sintaks yang berfungsi untuk mengetik handler input dan form sehingga e.target.value ter-autocomplete akurat adalah",
            "options": [
              "skipLibCheck",
              "Event Types (React.ChangeEvent)",
              "in Operator Narrowing",
              "Callback Return void"
            ],
            "a": 1,
            "explain": "Event Types (React.ChangeEvent) digunakan untuk mengetik handler input dan form sehingga e.target.value ter-autocomplete akurat."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (TypeScript untuk React / Frontend), konsep atau sintaks yang berfungsi untuk memberikan argumen generik eksplisit pada state React yang nilai awalnya null adalah",
            "options": [
              "this Parameter Annotation",
              "Readonly<T>",
              "useState<User | null>(null)",
              "keyof T"
            ],
            "a": 2,
            "explain": "useState<User | null>(null) digunakan untuk memberikan argumen generik eksplisit pada state React yang nilai awalnya null."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (TypeScript untuk React / Frontend), konsep atau sintaks yang berfungsi untuk mengetik referensi elemen DOM agar akses .current aman dari null adalah",
            "options": [
              "<T extends { id: string }>",
              "useState<User | null>(null)",
              "import type",
              "useRef<HTMLInputElement>(null)"
            ],
            "a": 3,
            "explain": "useRef<HTMLInputElement>(null) digunakan untuk mengetik referensi elemen DOM agar akses .current aman dari null."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (TypeScript untuk React / Frontend), konsep atau sintaks yang berfungsi untuk mewarisi seluruh atribut HTML asli tombol saat membuat komponen UI kustom adalah",
            "options": [
              "ComponentPropsWithoutRef<\"button\">",
              "Module Augmentation",
              "Typed ENV Validation",
              "Bottom-Up File Migration"
            ],
            "a": 0,
            "explain": "ComponentPropsWithoutRef<\"button\"> digunakan untuk mewarisi seluruh atribut HTML asli tombol saat membuat komponen UI kustom."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Props Interface & ReactNode` dalam topik TypeScript untuk React / Frontend (TypeScript)?",
            "options": [
              "mengetik properti komponen dan children agar salah kirim prop langsung ketahuan",
              "membatasi string agar sesuai pola seperti `${number}px` atau `#${string}`",
              "merekam profil performa type-checker untuk menemukan tipe kompleks penyebab IDE lambat",
              "memastikan pemanggilan API yang salah benar-benar ditolak oleh compiler TypeScript"
            ],
            "a": 0,
            "explain": "Props Interface & ReactNode berperan untuk mengetik properti komponen dan children agar salah kirim prop langsung ketahuan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Event Types (React.ChangeEvent)` dalam topik TypeScript untuk React / Frontend (TypeScript)?",
            "options": [
              "memeriksa kesetaraan persis dua tipe pada waktu kompilasi",
              "mengetik handler input dan form sehingga e.target.value ter-autocomplete akurat",
              "menggunakan token terketik untuk mengelola ketergantungan layanan pada framework backend",
              "hanya mengekspor tipe stabil agar perubahan internal tidak memecahkan pengguna pustaka"
            ],
            "a": 1,
            "explain": "Event Types (React.ChangeEvent) berperan untuk mengetik handler input dan form sehingga e.target.value ter-autocomplete akurat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `useState<User | null>(null)` dalam topik TypeScript untuk React / Frontend (TypeScript)?",
            "options": [
              "mengetik kode error API sehingga UI wajib menangani seluruh kasus kegagalan",
              "memodelkan state aplikasi dan hasil error agar mustahil berada di state tak valid",
              "memberikan argumen generik eksplisit pada state React yang nilai awalnya null",
              "array dengan panjang tetap dan tipe spesifik pada masing-masing posisi indeks"
            ],
            "a": 2,
            "explain": "useState<User | null>(null) berperan untuk memberikan argumen generik eksplisit pada state React yang nilai awalnya null."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `useRef<HTMLInputElement>(null)` dalam topik TypeScript untuk React / Frontend (TypeScript)?",
            "options": [
              "void untuk fungsi tanpa nilai kembali; never untuk fungsi yang selalu throw atau loop selamanya",
              "kecocokan tipe berdasarkan bentuk properti yang dimiliki, bukan nama deklarasinya",
              "melarang mutasi seperti push() atau pop() pada array parameter fungsi",
              "mengetik referensi elemen DOM agar akses .current aman dari null"
            ],
            "a": 3,
            "explain": "useRef<HTMLInputElement>(null) berperan untuk mengetik referensi elemen DOM agar akses .current aman dari null."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `ComponentPropsWithoutRef<\"button\">` dalam topik TypeScript untuk React / Frontend (TypeScript)?",
            "options": [
              "mewarisi seluruh atribut HTML asli tombol saat membuat komponen UI kustom",
              "dua sintaks ekuivalen untuk mendeklarasikan array dengan elemen bertipe T",
              "pola objek imutabel yang menyediakan nilai runtime sekaligus tipe union lewat typeof",
              "menyatakan secara eksplisit bahwa sebuah fungsi atau kolom data boleh bernilai null"
            ],
            "a": 0,
            "explain": "ComponentPropsWithoutRef<\"button\"> berperan untuk mewarisi seluruh atribut HTML asli tombol saat membuat komponen UI kustom."
          }
        ]
      },
      {
        "id": "ts-17",
        "level": "Menengah",
        "title": "Deklarasi Modul & Berkas .d.ts",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada TypeScript (Deklarasi Modul & Berkas .d.ts), konsep atau sintaks yang berfungsi untuk berkas deklarasi tipe murni tanpa kode runtime untuk mendeskripsikan pustaka JavaScript adalah",
            "options": [
              "Pick<T, K>",
              "NonNullable<T>",
              "Event Types (React.ChangeEvent)",
              "Berkas .d.ts"
            ],
            "a": 3,
            "explain": "Berkas .d.ts digunakan untuk berkas deklarasi tipe murni tanpa kode runtime untuk mendeskripsikan pustaka JavaScript."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Deklarasi Modul & Berkas .d.ts), konsep atau sintaks yang berfungsi untuk paket definisi tipe komunitas bagi pustaka JS yang belum menyertakan tipe bawaan adalah",
            "options": [
              "@types/* (DefinitelyTyped)",
              "Props Interface & ReactNode",
              "declare module \"*.svg\"",
              "Zod + z.infer<typeof Schema>"
            ],
            "a": 0,
            "explain": "@types/* (DefinitelyTyped) digunakan untuk paket definisi tipe komunitas bagi pustaka JS yang belum menyertakan tipe bawaan."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Deklarasi Modul & Berkas .d.ts), konsep atau sintaks yang berfungsi untuk memberi tahu compiler cara mengimpor aset non-JS seperti gambar atau berkas CSS adalah",
            "options": [
              "asserts val is T",
              "declare module \"*.svg\"",
              "allowJs & checkJs",
              "Const Type Parameters (<const T>)"
            ],
            "a": 1,
            "explain": "declare module \"*.svg\" digunakan untuk memberi tahu compiler cara mengimpor aset non-JS seperti gambar atau berkas CSS."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Deklarasi Modul & Berkas .d.ts), konsep atau sintaks yang berfungsi untuk memperluas tipe pustaka pihak ketiga (seperti Express Request.user) secara aman adalah",
            "options": [
              "NoInfer<T>",
              "Branded / Nominal Types",
              "Module Augmentation",
              "`on${Capitalize<EventName>}`"
            ],
            "a": 2,
            "explain": "Module Augmentation digunakan untuk memperluas tipe pustaka pihak ketiga (seperti Express Request.user) secara aman."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Deklarasi Modul & Berkas .d.ts), konsep atau sintaks yang berfungsi untuk memastikan impor hanya dipakai saat pengecekan tipe dan dijamin terhapus di bundle JS adalah",
            "options": [
              "DeepReadonly<T> / DeepPartial<T>",
              "package.json \"exports\" & \"types\"",
              "Explicit Boundary Annotations",
              "import type"
            ],
            "a": 3,
            "explain": "import type digunakan untuk memastikan impor hanya dipakai saat pengecekan tipe dan dijamin terhapus di bundle JS."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Berkas .d.ts` dalam topik Deklarasi Modul & Berkas .d.ts (TypeScript)?",
            "options": [
              "memperlakukan pengetatan tipe parameter sebagai breaking change pada rilis mayor",
              "unknown lebih aman daripada any karena memaksa pengecekan tipe sebelum nilai dipakai",
              "mendefinisikan objek kamus dengan nama kunci dinamis bertipe nilai seragam",
              "berkas deklarasi tipe murni tanpa kode runtime untuk mendeskripsikan pustaka JavaScript"
            ],
            "a": 3,
            "explain": "Berkas .d.ts berperan untuk berkas deklarasi tipe murni tanpa kode runtime untuk mendeskripsikan pustaka JavaScript."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `@types/* (DefinitelyTyped)` dalam topik Deklarasi Modul & Berkas .d.ts (TypeScript)?",
            "options": [
              "paket definisi tipe komunitas bagi pustaka JS yang belum menyertakan tipe bawaan",
              "mewarisi seluruh properti dari satu atau beberapa interface lain secara bersih",
              "utility type ringkas untuk mendefinisikan objek pemetaan kunci K ke nilai V",
              "alternatif modern lebih ringan (nol kode runtime) dibanding enum tradisional TypeScript"
            ],
            "a": 0,
            "explain": "@types/* (DefinitelyTyped) berperan untuk paket definisi tipe komunitas bagi pustaka JS yang belum menyertakan tipe bawaan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `declare module \"*.svg\"` dalam topik Deklarasi Modul & Berkas .d.ts (TypeScript)?",
            "options": [
              "himpunan konstanta bernama berwujud string yang mudah dibaca saat debugging",
              "memberi tahu compiler cara mengimpor aset non-JS seperti gambar atau berkas CSS",
              "mengakses properti atau memanggil metode yang mungkin undefined secara aman",
              "cara lebih aman daripada as untuk memastikan tipe elemen DOM saat runtime"
            ],
            "a": 1,
            "explain": "declare module \"*.svg\" berperan untuk memberi tahu compiler cara mengimpor aset non-JS seperti gambar atau berkas CSS."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Module Augmentation` dalam topik Deklarasi Modul & Berkas .d.ts (TypeScript)?",
            "options": [
              "assertion hanya ada saat kompilasi dan tidak mengubah tipe data sesungguhnya di runtime JS",
              "mengaktifkan seluruh pemeriksaan ketat inti TypeScript (strictNullChecks, noImplicitAny, dll.)",
              "memperluas tipe pustaka pihak ketiga (seperti Express Request.user) secara aman",
              "membantu menangkap perubahan tak sengaja pada nilai kembali fungsi antar modul"
            ],
            "a": 2,
            "explain": "Module Augmentation berperan untuk memperluas tipe pustaka pihak ketiga (seperti Express Request.user) secara aman."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode TypeScript berikut agar dapat memastikan impor hanya dipakai saat pengecekan tipe dan dijamin terhapus di bundle JS:",
            "code": "import ___ { User } from \"./types\";",
            "accept": [
              "type"
            ],
            "explain": "Gunakan type untuk memastikan impor hanya dipakai saat pengecekan tipe dan dijamin terhapus di bundle JS."
          }
        ]
      },
      {
        "id": "ts-18",
        "level": "Menengah",
        "title": "Error Handling Terketik & Result Pattern",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada TypeScript (Error Handling Terketik & Result Pattern), konsep atau sintaks yang berfungsi untuk menganggap nilai yang dilempar di catch sebagai unknown lalu mengeceknya via instanceof Error adalah",
            "options": [
              "Typed Middleware Context",
              "Variance (Covariant vs Contravariant)",
              "catch (err: unknown)",
              "Distributive Conditional Types"
            ],
            "a": 2,
            "explain": "catch (err: unknown) digunakan untuk menganggap nilai yang dilempar di catch sebagai unknown lalu mengeceknya via instanceof Error."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Error Handling Terketik & Result Pattern), konsep atau sintaks yang berfungsi untuk mengembalikan { ok: true, value } atau { ok: false, error } agar error bisnis wajib ditangani adalah",
            "options": [
              "infer Keyword",
              "Filtering Keys with never",
              "moduleResolution: \"Bundler\" vs \"NodeNext\"",
              "Result<T, E> Discriminated Union"
            ],
            "a": 3,
            "explain": "Result<T, E> Discriminated Union digunakan untuk mengembalikan { ok: true, value } atau { ok: false, error } agar error bisnis wajib ditangani."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Error Handling Terketik & Result Pattern), konsep atau sintaks yang berfungsi untuk membuat kelas galat berproperti kode spesifik untuk pemilahan error yang akurat adalah",
            "options": [
              "Custom Typed Error Subclass",
              "Cartesian Union Expansion",
              "Interface extends vs Intersection (&)",
              "eslint-plugin-typescript (type-checked)"
            ],
            "a": 0,
            "explain": "Custom Typed Error Subclass digunakan untuk membuat kelas galat berproperti kode spesifik untuk pemilahan error yang akurat."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Error Handling Terketik & Result Pattern), konsep atau sintaks yang berfungsi untuk assertion function yang melempar error jika kondisi gagal dan mempersempit tipe di baris berikutnya adalah",
            "options": [
              "@ts-expect-error Negative Tests",
              "asserts val is T",
              "Kapan HOF vs Decorator",
              "Tipe Generik Mudah Diinferensi"
            ],
            "a": 1,
            "explain": "asserts val is T digunakan untuk assertion function yang melempar error jika kondisi gagal dan mempersempit tipe di baris berikutnya."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Error Handling Terketik & Result Pattern), konsep atau sintaks yang berfungsi untuk menyatukan validasi data runtime dan tipe TypeScript dari satu skema tunggal adalah",
            "options": [
              "Public API Surface Minimal",
              "Generics + Utility + Mapped Types",
              "Zod + z.infer<typeof Schema>",
              "Literal Types (\"light\" | \"dark\")"
            ],
            "a": 2,
            "explain": "Zod + z.infer<typeof Schema> digunakan untuk menyatukan validasi data runtime dan tipe TypeScript dari satu skema tunggal."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `catch (err: unknown)` dalam topik Error Handling Terketik & Result Pattern (TypeScript)?",
            "options": [
              "opsi wajib TypeScript agar null dan undefined tidak bisa diam-diam masuk ke tipe string/number",
              "jalan darurat terbatas hanya untuk kasus ekstrem — menandakan desain tipe perlu ditinjau",
              "menganggap nilai yang dilempar di catch sebagai unknown lalu mengeceknya via instanceof Error",
              "memverifikasi secara eksplisit bahwa metode turunan benar-benar menimpa metode kelas induk"
            ],
            "a": 2,
            "explain": "catch (err: unknown) berperan untuk menganggap nilai yang dilempar di catch sebagai unknown lalu mengeceknya via instanceof Error."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Result<T, E> Discriminated Union` dalam topik Error Handling Terketik & Result Pattern (TypeScript)?",
            "options": [
              "memastikan sebuah kelas memenuhi seluruh kontrak metode dan properti dari interface",
              "seluruh anotasi tipe TypeScript dihapus saat kompilasi sehingga tidak memperlambat eksekusi JS",
              "pola union objek dengan properti tag literal bersama (mis. status: \"ok\" | \"error\") yang super aman",
              "mengembalikan { ok: true, value } atau { ok: false, error } agar error bisnis wajib ditangani"
            ],
            "a": 3,
            "explain": "Result<T, E> Discriminated Union berperan untuk mengembalikan { ok: true, value } atau { ok: false, error } agar error bisnis wajib ditangani."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Custom Typed Error Subclass` dalam topik Error Handling Terketik & Result Pattern (TypeScript)?",
            "options": [
              "membuat kelas galat berproperti kode spesifik untuk pemilahan error yang akurat",
              "membedakan anggota union objek berdasarkan keberadaan nama properti tertentu",
              "mengizinkan callback yang mengembalikan nilai tetap cocok saat pemanggil mengabaikan nilainya",
              "mengekstrak otomatis tipe nilai kembali dari sebuah fungsi tanpa menulis ulang"
            ],
            "a": 0,
            "explain": "Custom Typed Error Subclass berperan untuk membuat kelas galat berproperti kode spesifik untuk pemilahan error yang akurat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `asserts val is T` dalam topik Error Handling Terketik & Result Pattern (TypeScript)?",
            "options": [
              "menjadikan seluruh properti tingkat atas tipe T tidak dapat diubah",
              "assertion function yang melempar error jika kondisi gagal dan mempersempit tipe di baris berikutnya",
              "menghasilkan union seluruh nama kunci properti yang sah dari tipe objek T",
              "mengetik referensi elemen DOM agar akses .current aman dari null"
            ],
            "a": 1,
            "explain": "asserts val is T berperan untuk assertion function yang melempar error jika kondisi gagal dan mempersempit tipe di baris berikutnya."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Zod + z.infer<typeof Schema>` dalam topik Error Handling Terketik & Result Pattern (TypeScript)?",
            "options": [
              "memberikan argumen generik eksplisit pada state React yang nilai awalnya null",
              "memastikan impor hanya dipakai saat pengecekan tipe dan dijamin terhapus di bundle JS",
              "menyatukan validasi data runtime dan tipe TypeScript dari satu skema tunggal",
              "memisahkan tipe input API, entitas database, dan respons publik demi keamanan data"
            ],
            "a": 2,
            "explain": "Zod + z.infer<typeof Schema> berperan untuk menyatukan validasi data runtime dan tipe TypeScript dari satu skema tunggal."
          }
        ]
      },
      {
        "id": "ts-19",
        "level": "Menengah",
        "title": "TypeScript di Backend & API",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada TypeScript (TypeScript di Backend & API), konsep atau sintaks yang berfungsi untuk memvalidasi process.env saat startup agar server langsung gagal cepat jika variabel wajib kosong adalah",
            "options": [
              "declarationMap: true",
              "Typed ENV Validation",
              "Equal<A, B> Utility Check",
              "Dependency Injection Patterns"
            ],
            "a": 1,
            "explain": "Typed ENV Validation digunakan untuk memvalidasi process.env saat startup agar server langsung gagal cepat jika variabel wajib kosong."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (TypeScript di Backend & API), konsep atau sintaks yang berfungsi untuk memisahkan tipe input API, entitas database, dan respons publik demi keamanan data adalah",
            "options": [
              "Decorator Context Object",
              "Exhaustive Error Contracts",
              "DTO (Data Transfer Object) Types",
              "Discriminated Union + Exhaustive never"
            ],
            "a": 2,
            "explain": "DTO (Data Transfer Object) Types digunakan untuk memisahkan tipe input API, entitas database, dan respons publik demi keamanan data."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (TypeScript di Backend & API), konsep atau sintaks yang berfungsi untuk memperoleh tipe query database otomatis selaras dengan skema tabel SQL adalah",
            "options": [
              "strict + unknown + Narrowing",
              "void & never",
              "Structural Typing (Duck Typing)",
              "Prisma / Drizzle Generated Types"
            ],
            "a": 3,
            "explain": "Prisma / Drizzle Generated Types digunakan untuk memperoleh tipe query database otomatis selaras dengan skema tabel SQL."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (TypeScript di Backend & API), konsep atau sintaks yang berfungsi untuk menambahkan properti user terautentikasi ke objek request secara aman tanpa any adalah",
            "options": [
              "Typed Middleware Context",
              "Index Signature ([key: string]: T)",
              "T[] vs Array<T>",
              "as const Object Pattern"
            ],
            "a": 0,
            "explain": "Typed Middleware Context digunakan untuk menambahkan properti user terautentikasi ke objek request secara aman tanpa any."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (TypeScript di Backend & API), konsep atau sintaks yang berfungsi untuk berbagi definisi tipe kontrak API antara proyek frontend dan backend di monorepo adalah",
            "options": [
              "Union of Literals vs Enum",
              "Shared Types Package",
              "Non-Null Assertion (!) — Hati-hati",
              "public, private & protected"
            ],
            "a": 1,
            "explain": "Shared Types Package digunakan untuk berbagi definisi tipe kontrak API antara proyek frontend dan backend di monorepo."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Typed ENV Validation` dalam topik TypeScript di Backend & API (TypeScript)?",
            "options": [
              "mendeklarasikan beberapa kombinasi signature input-output berbeda untuk satu implementasi fungsi",
              "memvalidasi process.env saat startup agar server langsung gagal cepat jika variabel wajib kosong",
              "membuat tipe baru dari T dengan membuang properti sensitif seperti password",
              "membatasi parameter generik agar hanya menerima tipe yang memiliki properti tertentu"
            ],
            "a": 1,
            "explain": "Typed ENV Validation berperan untuk memvalidasi process.env saat startup agar server langsung gagal cepat jika variabel wajib kosong."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `DTO (Data Transfer Object) Types` dalam topik TypeScript di Backend & API (TypeScript)?",
            "options": [
              "menghapus null dan undefined dari sebuah tipe union",
              "mengetik handler input dan form sehingga e.target.value ter-autocomplete akurat",
              "memisahkan tipe input API, entitas database, dan respons publik demi keamanan data",
              "memperluas tipe pustaka pihak ketiga (seperti Express Request.user) secara aman"
            ],
            "a": 2,
            "explain": "DTO (Data Transfer Object) Types berperan untuk memisahkan tipe input API, entitas database, dan respons publik demi keamanan data."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Prisma / Drizzle Generated Types` dalam topik TypeScript di Backend & API (TypeScript)?",
            "options": [
              "memberi tahu compiler cara mengimpor aset non-JS seperti gambar atau berkas CSS",
              "menyatukan validasi data runtime dan tipe TypeScript dari satu skema tunggal",
              "menambahkan anotasi tipe pada berkas .js memakai komentar /** @type {number} */",
              "memperoleh tipe query database otomatis selaras dengan skema tabel SQL"
            ],
            "a": 3,
            "explain": "Prisma / Drizzle Generated Types berperan untuk memperoleh tipe query database otomatis selaras dengan skema tabel SQL."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Typed Middleware Context` dalam topik TypeScript di Backend & API (TypeScript)?",
            "options": [
              "menambahkan properti user terautentikasi ke objek request secara aman tanpa any",
              "mengizinkan berkas .js dan .ts hidup berdampingan selama proses migrasi bertahap",
              "mempertahankan nilai literal persis dari argumen objek/array tanpa pemanggil perlu menulis as const",
              "mendefinisikan struktur data bersarang tak terbatas seperti pohon menu atau dokumen JSON"
            ],
            "a": 0,
            "explain": "Typed Middleware Context berperan untuk menambahkan properti user terautentikasi ke objek request secara aman tanpa any."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Shared Types Package` dalam topik TypeScript di Backend & API (TypeScript)?",
            "options": [
              "membedakan tipe primitif yang sama secara struktur (mis. UserId vs OrderId) agar tidak tertukar",
              "berbagi definisi tipe kontrak API antara proyek frontend dan backend di monorepo",
              "membangun kombinasi tipe string terpola langsung di level sistem tipe",
              "memastikan tiap file dapat ditranspilasi mandiri dengan pemisahan eksplisit import type"
            ],
            "a": 1,
            "explain": "Shared Types Package berperan untuk berbagi definisi tipe kontrak API antara proyek frontend dan backend di monorepo."
          }
        ]
      },
      {
        "id": "ts-20",
        "level": "Menengah",
        "title": "Migrasi Bertahap JS ke TS",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada TypeScript (Migrasi Bertahap JS ke TS), konsep atau sintaks yang berfungsi untuk mengizinkan berkas .js dan .ts hidup berdampingan selama proses migrasi bertahap adalah",
            "options": [
              "allowJs & checkJs",
              "Type Inference",
              "Interface extends",
              "Record<K, V>"
            ],
            "a": 0,
            "explain": "allowJs & checkJs digunakan untuk mengizinkan berkas .js dan .ts hidup berdampingan selama proses migrasi bertahap."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Migrasi Bertahap JS ke TS), konsep atau sintaks yang berfungsi untuk menambahkan anotasi tipe pada berkas .js memakai komentar /** @type {number} */ adalah",
            "options": [
              "Excess Property Checking",
              "JSDoc Type Annotations",
              "String Enum",
              "Optional Chaining (?.)"
            ],
            "a": 1,
            "explain": "JSDoc Type Annotations digunakan untuk menambahkan anotasi tipe pada berkas .js memakai komentar /** @type {number} */."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Migrasi Bertahap JS ke TS), konsep atau sintaks yang berfungsi untuk memulai konversi dari modul utilitas daun yang paling sedikit memiliki dependensi adalah",
            "options": [
              "Nullish Coalescing (??)",
              "Type Assertion vs Runtime Cast",
              "Bottom-Up File Migration",
              "\"strict\": true"
            ],
            "a": 2,
            "explain": "Bottom-Up File Migration digunakan untuk memulai konversi dari modul utilitas daun yang paling sedikit memiliki dependensi."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Migrasi Bertahap JS ke TS), konsep atau sintaks yang berfungsi untuk memakai @ts-expect-error karena otomatis memberi tahu bila error sudah teratasi adalah",
            "options": [
              "override Keyword",
              "Menghindari any",
              "Custom Type Predicate (x is T)",
              "@ts-expect-error vs @ts-ignore"
            ],
            "a": 3,
            "explain": "@ts-expect-error vs @ts-ignore digunakan untuk memakai @ts-expect-error karena otomatis memberi tahu bila error sudah teratasi."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Migrasi Bertahap JS ke TS), konsep atau sintaks yang berfungsi untuk menyalakan noImplicitAny dan strictNullChecks bertahap per folder pada basis kode besar adalah",
            "options": [
              "Incremental Strictness",
              "Discriminated Union",
              "Async Function Return Promise<T>",
              "Parameters<typeof fn>"
            ],
            "a": 0,
            "explain": "Incremental Strictness digunakan untuk menyalakan noImplicitAny dan strictNullChecks bertahap per folder pada basis kode besar."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `allowJs & checkJs` dalam topik Migrasi Bertahap JS ke TS (TypeScript)?",
            "options": [
              "mengizinkan berkas .js dan .ts hidup berdampingan selama proses migrasi bertahap",
              "membuat kelas galat berproperti kode spesifik untuk pemilahan error yang akurat",
              "berbagi definisi tipe kontrak API antara proyek frontend dan backend di monorepo",
              "mencegah parameter tertentu memengaruhi inferensi argumen generik di TypeScript 5.4+"
            ],
            "a": 0,
            "explain": "allowJs & checkJs berperan untuk mengizinkan berkas .js dan .ts hidup berdampingan selama proses migrasi bertahap."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `JSDoc Type Annotations` dalam topik Migrasi Bertahap JS ke TS (TypeScript)?",
            "options": [
              "memahami arah kompatibilitas tipe pada nilai kembali fungsi vs parameter fungsi",
              "menambahkan anotasi tipe pada berkas .js memakai komentar /** @type {number} */",
              "perilaku conditional type yang otomatis terdistribusi pada setiap anggota union type",
              "menerapkan transformasi mapped type secara rekursif ke seluruh properti objek bersarang"
            ],
            "a": 1,
            "explain": "JSDoc Type Annotations berperan untuk menambahkan anotasi tipe pada berkas .js memakai komentar /** @type {number} */."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Bottom-Up File Migration` dalam topik Migrasi Bertahap JS ke TS (TypeScript)?",
            "options": [
              "membuang properti yang tidak memenuhi kriteria dengan memetakan kuncinya ke never",
              "memilih resolusi khusus bundler (Vite/esbuild) vs runtime Node.js ESM murni",
              "memulai konversi dari modul utilitas daun yang paling sedikit memiliki dependensi",
              "mencegah kombinasi template literal jutaan varian yang memicu error \"type too complex\""
            ],
            "a": 2,
            "explain": "Bottom-Up File Migration berperan untuk memulai konversi dari modul utilitas daun yang paling sedikit memiliki dependensi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `@ts-expect-error vs @ts-ignore` dalam topik Migrasi Bertahap JS ke TS (TypeScript)?",
            "options": [
              "interface extends di-cache lebih efisien oleh compiler dibanding rantai intersection besar",
              "menangkap bug async seperti no-floating-promises dan no-misused-promises memakai info tipe",
              "menurunkan tipe DB, validasi backend, dan klien frontend dari satu definisi skema",
              "memakai @ts-expect-error karena otomatis memberi tahu bila error sudah teratasi"
            ],
            "a": 3,
            "explain": "@ts-expect-error vs @ts-ignore berperan untuk memakai @ts-expect-error karena otomatis memberi tahu bila error sudah teratasi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Incremental Strictness` dalam topik Migrasi Bertahap JS ke TS (TypeScript)?",
            "options": [
              "menyalakan noImplicitAny dan strictNullChecks bertahap per folder pada basis kode besar",
              "memilih fungsi pembungkus biasa bila tidak memakai arsitektur berbasis kelas",
              "merancang parameter fungsi agar pengguna jarang perlu menulis argumen <T> secara manual",
              "menutup celah batas jaringan karena tipe TypeScript hanya ada pada saat kompilasi"
            ],
            "a": 0,
            "explain": "Incremental Strictness berperan untuk menyalakan noImplicitAny dan strictNullChecks bertahap per folder pada basis kode besar."
          }
        ]
      },
      {
        "id": "ts-21",
        "level": "Advance",
        "title": "Generics",
        "exercises": [
          {
            "type": "mc",
            "q": "Generics berguna untuk:",
            "options": [
              "Membuat kode yang bekerja untuk banyak tipe tanpa kehilangan tipe",
              "Menghapus tipe",
              "Mempercepat runtime",
              "Mengubah JS jadi Python"
            ],
            "a": 0,
            "explain": "Type parameter <T> menjaga hubunga input↔output."
          },
          {
            "type": "fill",
            "q": "Lengkapi tipe kembalian fungsi generik (elemen yang disimpan array bertipe T):",
            "code": "function first<T>(arr: T[]): ___ { return arr[0]; }",
            "accept": [
              "t",
              "T"
            ],
            "explain": "Tipe balik T = tipe elemen array."
          },
          {
            "type": "mc",
            "q": "const arr = [1, 2, 3] bertipe:",
            "options": [
              "any[]",
              "number[]",
              "string[]",
              "N[]"
            ],
            "a": 1,
            "explain": "TS menyimpulkan array of number."
          },
          {
            "type": "mc",
            "q": "Partial<User> menghasilkan:",
            "options": [
              "Semua properti User jadi wajib",
              "Semua properti User jadi opsional",
              "Menghapus User",
              "Array User"
            ],
            "a": 1,
            "explain": "Utility type bawaan membuat tiap field opsional."
          },
          {
            "type": "arrange",
            "q": "Susun fungsi generik identitas:",
            "blocks": [
              "function identitas<T>(",
              "x: T",
              "): T {",
              "return x; }"
            ],
            "explain": "Terima T, kembalikan T."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Generics), konsep atau sintaks yang berfungsi untuk memahami arah kompatibilitas tipe pada nilai kembali fungsi vs parameter fungsi adalah",
            "options": [
              "satisfies Operator",
              "implements Interface",
              "Zero Runtime Overhead",
              "Variance (Covariant vs Contravariant)"
            ],
            "a": 3,
            "explain": "Variance (Covariant vs Contravariant) digunakan untuk memahami arah kompatibilitas tipe pada nilai kembali fungsi vs parameter fungsi."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Generics), konsep atau sintaks yang berfungsi untuk mencegah parameter tertentu memengaruhi inferensi argumen generik di TypeScript 5.4+ adalah",
            "options": [
              "NoInfer<T>",
              "skipLibCheck",
              "in Operator Narrowing",
              "Callback Return void"
            ],
            "a": 0,
            "explain": "NoInfer<T> digunakan untuk mencegah parameter tertentu memengaruhi inferensi argumen generik di TypeScript 5.4+."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Generics), konsep atau sintaks yang berfungsi untuk mempertahankan nilai literal persis dari argumen objek/array tanpa pemanggil perlu menulis as const adalah",
            "options": [
              "this Parameter Annotation",
              "Const Type Parameters (<const T>)",
              "Readonly<T>",
              "keyof T"
            ],
            "a": 1,
            "explain": "Const Type Parameters (<const T>) digunakan untuk mempertahankan nilai literal persis dari argumen objek/array tanpa pemanggil perlu menulis as const."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Generics), konsep atau sintaks yang berfungsi untuk mengetik fungsi pembungkus (memoize/debounce) sambil mempertahankan seluruh tipe parameter aslinya adalah",
            "options": [
              "<T extends { id: string }>",
              "useState<User | null>(null)",
              "Higher-Order Generic Functions",
              "import type"
            ],
            "a": 2,
            "explain": "Higher-Order Generic Functions digunakan untuk mengetik fungsi pembungkus (memoize/debounce) sambil mempertahankan seluruh tipe parameter aslinya."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Generics), konsep atau sintaks yang berfungsi untuk membangun kelas penyimpanan data generik yang dapat dipakai ulang untuk berbagai entitas adalah",
            "options": [
              "Module Augmentation",
              "Typed ENV Validation",
              "Bottom-Up File Migration",
              "Generic Classes (Repository<T>)"
            ],
            "a": 3,
            "explain": "Generic Classes (Repository<T>) digunakan untuk membangun kelas penyimpanan data generik yang dapat dipakai ulang untuk berbagai entitas."
          }
        ]
      },
      {
        "id": "ts-22",
        "level": "Advance",
        "title": "Type Lanjutan",
        "exercises": [
          {
            "type": "mc",
            "q": "Menandai tipe yang pasti ada tanpa pengecekan null:",
            "options": [
              "let el: HTMLElement = document.getElementById(\"x\")!",
              "let el: HTMLElement = document.getElementById(\"x\")?",
              "let el!: HTMLElement",
              "let el = getElementById"
            ],
            "a": 0,
            "explain": "Non-null assertion (!) menyatakan nilai tidak null."
          },
          {
            "type": "fill",
            "q": "Lengkapi tipe yang hanya boleh nilai tertentu:",
            "code": "type Arah = \"atas\" | \"bawah\" | \"___\";",
            "accept": [
              "kiri",
              "kanan",
              "depan",
              "belakang"
            ],
            "explain": "Literal union = himpunan nilai terbatas."
          },
          {
            "type": "mc",
            "q": "readonly pada properti berarti:",
            "options": [
              "Tidak boleh diubah setelah dibuat",
              "Wajib diisi",
              "Bertipe any",
              "Private"
            ],
            "a": 0,
            "explain": "readonly mencegah penugasan ulang."
          },
          {
            "type": "mc",
            "q": "as const dipakai untuk:",
            "options": [
              "Mengunci literal jadi tipe paling sempit",
              "Cast ke number",
              "Membuat const baru",
              "Menghapus tipe"
            ],
            "a": 0,
            "explain": "const a = [1, 2] as const → tuple readonly literal."
          },
          {
            "type": "fill",
            "q": "Alias tipe baru dari tipe yang ada:",
            "code": "___ UserId = string;",
            "accept": [
              "type"
            ],
            "explain": "type Alias = ... memberi nama tipe."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Type Lanjutan), konsep atau sintaks yang berfungsi untuk memilih tipe keluaran secara dinamis berdasarkan relasi tipe masukan adalah",
            "options": [
              "Pick<T, K>",
              "NonNullable<T>",
              "Conditional Types (T extends U ? X : Y)",
              "Event Types (React.ChangeEvent)"
            ],
            "a": 2,
            "explain": "Conditional Types (T extends U ? X : Y) digunakan untuk memilih tipe keluaran secara dinamis berdasarkan relasi tipe masukan."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Type Lanjutan), konsep atau sintaks yang berfungsi untuk menangkap sub-tipe dari dalam tipe kompleks (seperti elemen array atau argumen fungsi) adalah",
            "options": [
              "Props Interface & ReactNode",
              "declare module \"*.svg\"",
              "Zod + z.infer<typeof Schema>",
              "infer Keyword"
            ],
            "a": 3,
            "explain": "infer Keyword digunakan untuk menangkap sub-tipe dari dalam tipe kompleks (seperti elemen array atau argumen fungsi)."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Type Lanjutan), konsep atau sintaks yang berfungsi untuk perilaku conditional type yang otomatis terdistribusi pada setiap anggota union type adalah",
            "options": [
              "Distributive Conditional Types",
              "asserts val is T",
              "allowJs & checkJs",
              "Const Type Parameters (<const T>)"
            ],
            "a": 0,
            "explain": "Distributive Conditional Types digunakan untuk perilaku conditional type yang otomatis terdistribusi pada setiap anggota union type."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Type Lanjutan), konsep atau sintaks yang berfungsi untuk membedakan tipe primitif yang sama secara struktur (mis. UserId vs OrderId) agar tidak tertukar adalah",
            "options": [
              "NoInfer<T>",
              "Branded / Nominal Types",
              "`on${Capitalize<EventName>}`",
              "isolatedModules & verbatimModuleSyntax"
            ],
            "a": 1,
            "explain": "Branded / Nominal Types digunakan untuk membedakan tipe primitif yang sama secara struktur (mis. UserId vs OrderId) agar tidak tertukar."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Type Lanjutan), konsep atau sintaks yang berfungsi untuk mendefinisikan struktur data bersarang tak terbatas seperti pohon menu atau dokumen JSON adalah",
            "options": [
              "DeepReadonly<T> / DeepPartial<T>",
              "package.json \"exports\" & \"types\"",
              "Recursive Types (JSONValue)",
              "Explicit Boundary Annotations"
            ],
            "a": 2,
            "explain": "Recursive Types (JSONValue) digunakan untuk mendefinisikan struktur data bersarang tak terbatas seperti pohon menu atau dokumen JSON."
          }
        ]
      },
      {
        "id": "ts-23",
        "level": "Advance",
        "title": "Mapped Types & Key Remapping",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada TypeScript (Mapped Types & Key Remapping), konsep atau sintaks yang berfungsi untuk mengiterasi setiap properti tipe T untuk mentransformasi tipe nilainya secara otomatis adalah",
            "options": [
              "Typed Middleware Context",
              "[K in keyof T]",
              "Variance (Covariant vs Contravariant)",
              "Distributive Conditional Types"
            ],
            "a": 1,
            "explain": "[K in keyof T] digunakan untuk mengiterasi setiap properti tipe T untuk mentransformasi tipe nilainya secara otomatis."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Mapped Types & Key Remapping), konsep atau sintaks yang berfungsi untuk menambahkan atau menghapus sifat opsional/readonly pada seluruh properti hasil mapped type adalah",
            "options": [
              "infer Keyword",
              "Filtering Keys with never",
              "Modifier +/- (? dan readonly)",
              "moduleResolution: \"Bundler\" vs \"NodeNext\""
            ],
            "a": 2,
            "explain": "Modifier +/- (? dan readonly) digunakan untuk menambahkan atau menghapus sifat opsional/readonly pada seluruh properti hasil mapped type."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Mapped Types & Key Remapping), konsep atau sintaks yang berfungsi untuk mengubah atau menyaring nama properti baru di dalam mapped type adalah",
            "options": [
              "Cartesian Union Expansion",
              "Interface extends vs Intersection (&)",
              "eslint-plugin-typescript (type-checked)",
              "Key Remapping (as `get${Capitalize<K>}`)"
            ],
            "a": 3,
            "explain": "Key Remapping (as `get${Capitalize<K>}`) digunakan untuk mengubah atau menyaring nama properti baru di dalam mapped type."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Mapped Types & Key Remapping), konsep atau sintaks yang berfungsi untuk membuang properti yang tidak memenuhi kriteria dengan memetakan kuncinya ke never adalah",
            "options": [
              "Filtering Keys with never",
              "@ts-expect-error Negative Tests",
              "Kapan HOF vs Decorator",
              "Tipe Generik Mudah Diinferensi"
            ],
            "a": 0,
            "explain": "Filtering Keys with never digunakan untuk membuang properti yang tidak memenuhi kriteria dengan memetakan kuncinya ke never."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Mapped Types & Key Remapping), konsep atau sintaks yang berfungsi untuk menerapkan transformasi mapped type secara rekursif ke seluruh properti objek bersarang adalah",
            "options": [
              "Public API Surface Minimal",
              "DeepReadonly<T> / DeepPartial<T>",
              "Generics + Utility + Mapped Types",
              "Literal Types (\"light\" | \"dark\")"
            ],
            "a": 1,
            "explain": "DeepReadonly<T> / DeepPartial<T> digunakan untuk menerapkan transformasi mapped type secara rekursif ke seluruh properti objek bersarang."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `[K in keyof T]` dalam topik Mapped Types & Key Remapping (TypeScript)?",
            "options": [
              "opsi wajib TypeScript agar null dan undefined tidak bisa diam-diam masuk ke tipe string/number",
              "mengiterasi setiap properti tipe T untuk mentransformasi tipe nilainya secara otomatis",
              "jalan darurat terbatas hanya untuk kasus ekstrem — menandakan desain tipe perlu ditinjau",
              "memverifikasi secara eksplisit bahwa metode turunan benar-benar menimpa metode kelas induk"
            ],
            "a": 1,
            "explain": "[K in keyof T] berperan untuk mengiterasi setiap properti tipe T untuk mentransformasi tipe nilainya secara otomatis."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Modifier +/- (? dan readonly)` dalam topik Mapped Types & Key Remapping (TypeScript)?",
            "options": [
              "memastikan sebuah kelas memenuhi seluruh kontrak metode dan properti dari interface",
              "seluruh anotasi tipe TypeScript dihapus saat kompilasi sehingga tidak memperlambat eksekusi JS",
              "menambahkan atau menghapus sifat opsional/readonly pada seluruh properti hasil mapped type",
              "pola union objek dengan properti tag literal bersama (mis. status: \"ok\" | \"error\") yang super aman"
            ],
            "a": 2,
            "explain": "Modifier +/- (? dan readonly) berperan untuk menambahkan atau menghapus sifat opsional/readonly pada seluruh properti hasil mapped type."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Key Remapping (as `get${Capitalize<K>}`)` dalam topik Mapped Types & Key Remapping (TypeScript)?",
            "options": [
              "membedakan anggota union objek berdasarkan keberadaan nama properti tertentu",
              "mengizinkan callback yang mengembalikan nilai tetap cocok saat pemanggil mengabaikan nilainya",
              "mengekstrak otomatis tipe nilai kembali dari sebuah fungsi tanpa menulis ulang",
              "mengubah atau menyaring nama properti baru di dalam mapped type"
            ],
            "a": 3,
            "explain": "Key Remapping (as `get${Capitalize<K>}`) berperan untuk mengubah atau menyaring nama properti baru di dalam mapped type."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Filtering Keys with never` dalam topik Mapped Types & Key Remapping (TypeScript)?",
            "options": [
              "membuang properti yang tidak memenuhi kriteria dengan memetakan kuncinya ke never",
              "menjadikan seluruh properti tingkat atas tipe T tidak dapat diubah",
              "menghasilkan union seluruh nama kunci properti yang sah dari tipe objek T",
              "mengetik referensi elemen DOM agar akses .current aman dari null"
            ],
            "a": 0,
            "explain": "Filtering Keys with never berperan untuk membuang properti yang tidak memenuhi kriteria dengan memetakan kuncinya ke never."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `DeepReadonly<T> / DeepPartial<T>` dalam topik Mapped Types & Key Remapping (TypeScript)?",
            "options": [
              "memberikan argumen generik eksplisit pada state React yang nilai awalnya null",
              "menerapkan transformasi mapped type secara rekursif ke seluruh properti objek bersarang",
              "memastikan impor hanya dipakai saat pengecekan tipe dan dijamin terhapus di bundle JS",
              "memisahkan tipe input API, entitas database, dan respons publik demi keamanan data"
            ],
            "a": 1,
            "explain": "DeepReadonly<T> / DeepPartial<T> berperan untuk menerapkan transformasi mapped type secara rekursif ke seluruh properti objek bersarang."
          }
        ]
      },
      {
        "id": "ts-24",
        "level": "Advance",
        "title": "Template Literal Types",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada TypeScript (Template Literal Types), konsep atau sintaks yang berfungsi untuk membangun kombinasi tipe string terpola langsung di level sistem tipe adalah",
            "options": [
              "`on${Capitalize<EventName>}`",
              "declarationMap: true",
              "Equal<A, B> Utility Check",
              "Dependency Injection Patterns"
            ],
            "a": 0,
            "explain": "`on${Capitalize<EventName>}` digunakan untuk membangun kombinasi tipe string terpola langsung di level sistem tipe."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Template Literal Types), konsep atau sintaks yang berfungsi untuk memakai Uppercase, Lowercase, Capitalize, dan Uncapitalize bawaan compiler adalah",
            "options": [
              "Decorator Context Object",
              "Intrinsic String Types",
              "Exhaustive Error Contracts",
              "Discriminated Union + Exhaustive never"
            ],
            "a": 1,
            "explain": "Intrinsic String Types digunakan untuk memakai Uppercase, Lowercase, Capitalize, dan Uncapitalize bawaan compiler."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Template Literal Types), konsep atau sintaks yang berfungsi untuk mengekstrak nama parameter URL secara otomatis menjadi tipe objek { id: string } adalah",
            "options": [
              "strict + unknown + Narrowing",
              "void & never",
              "Typed Route Params (\"/users/:id\")",
              "Structural Typing (Duck Typing)"
            ],
            "a": 2,
            "explain": "Typed Route Params (\"/users/:id\") digunakan untuk mengekstrak nama parameter URL secara otomatis menjadi tipe objek { id: string }."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Template Literal Types), konsep atau sintaks yang berfungsi untuk membatasi string agar sesuai pola seperti `${number}px` atau `#${string}` adalah",
            "options": [
              "Index Signature ([key: string]: T)",
              "T[] vs Array<T>",
              "as const Object Pattern",
              "CSS Unit / Color Validation"
            ],
            "a": 3,
            "explain": "CSS Unit / Color Validation digunakan untuk membatasi string agar sesuai pola seperti `${number}px` atau `#${string}`."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Template Literal Types), konsep atau sintaks yang berfungsi untuk menggabungkan dua union literal dalam satu template untuk menghasilkan seluruh kombinasi sah adalah",
            "options": [
              "Cartesian Union Expansion",
              "Union of Literals vs Enum",
              "Non-Null Assertion (!) — Hati-hati",
              "public, private & protected"
            ],
            "a": 0,
            "explain": "Cartesian Union Expansion digunakan untuk menggabungkan dua union literal dalam satu template untuk menghasilkan seluruh kombinasi sah."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari ``on${Capitalize<EventName>}`` dalam topik Template Literal Types (TypeScript)?",
            "options": [
              "membangun kombinasi tipe string terpola langsung di level sistem tipe",
              "mendeklarasikan beberapa kombinasi signature input-output berbeda untuk satu implementasi fungsi",
              "membuat tipe baru dari T dengan membuang properti sensitif seperti password",
              "membatasi parameter generik agar hanya menerima tipe yang memiliki properti tertentu"
            ],
            "a": 0,
            "explain": "`on${Capitalize<EventName>}` berperan untuk membangun kombinasi tipe string terpola langsung di level sistem tipe."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Intrinsic String Types` dalam topik Template Literal Types (TypeScript)?",
            "options": [
              "menghapus null dan undefined dari sebuah tipe union",
              "memakai Uppercase, Lowercase, Capitalize, dan Uncapitalize bawaan compiler",
              "mengetik handler input dan form sehingga e.target.value ter-autocomplete akurat",
              "memperluas tipe pustaka pihak ketiga (seperti Express Request.user) secara aman"
            ],
            "a": 1,
            "explain": "Intrinsic String Types berperan untuk memakai Uppercase, Lowercase, Capitalize, dan Uncapitalize bawaan compiler."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Typed Route Params (\"/users/:id\")` dalam topik Template Literal Types (TypeScript)?",
            "options": [
              "memberi tahu compiler cara mengimpor aset non-JS seperti gambar atau berkas CSS",
              "menyatukan validasi data runtime dan tipe TypeScript dari satu skema tunggal",
              "mengekstrak nama parameter URL secara otomatis menjadi tipe objek { id: string }",
              "menambahkan anotasi tipe pada berkas .js memakai komentar /** @type {number} */"
            ],
            "a": 2,
            "explain": "Typed Route Params (\"/users/:id\") berperan untuk mengekstrak nama parameter URL secara otomatis menjadi tipe objek { id: string }."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `CSS Unit / Color Validation` dalam topik Template Literal Types (TypeScript)?",
            "options": [
              "mengizinkan berkas .js dan .ts hidup berdampingan selama proses migrasi bertahap",
              "mempertahankan nilai literal persis dari argumen objek/array tanpa pemanggil perlu menulis as const",
              "mendefinisikan struktur data bersarang tak terbatas seperti pohon menu atau dokumen JSON",
              "membatasi string agar sesuai pola seperti `${number}px` atau `#${string}`"
            ],
            "a": 3,
            "explain": "CSS Unit / Color Validation berperan untuk membatasi string agar sesuai pola seperti `${number}px` atau `#${string}`."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Cartesian Union Expansion` dalam topik Template Literal Types (TypeScript)?",
            "options": [
              "menggabungkan dua union literal dalam satu template untuk menghasilkan seluruh kombinasi sah",
              "membedakan tipe primitif yang sama secara struktur (mis. UserId vs OrderId) agar tidak tertukar",
              "membangun kombinasi tipe string terpola langsung di level sistem tipe",
              "memastikan tiap file dapat ditranspilasi mandiri dengan pemisahan eksplisit import type"
            ],
            "a": 0,
            "explain": "Cartesian Union Expansion berperan untuk menggabungkan dua union literal dalam satu template untuk menghasilkan seluruh kombinasi sah."
          }
        ]
      },
      {
        "id": "ts-25",
        "level": "Advance",
        "title": "Module Resolution & Package Exports",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada TypeScript (Module Resolution & Package Exports), konsep atau sintaks yang berfungsi untuk memilih resolusi khusus bundler (Vite/esbuild) vs runtime Node.js ESM murni adalah",
            "options": [
              "Type Inference",
              "Interface extends",
              "Record<K, V>",
              "moduleResolution: \"Bundler\" vs \"NodeNext\""
            ],
            "a": 3,
            "explain": "moduleResolution: \"Bundler\" vs \"NodeNext\" digunakan untuk memilih resolusi khusus bundler (Vite/esbuild) vs runtime Node.js ESM murni."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Module Resolution & Package Exports), konsep atau sintaks yang berfungsi untuk menentukan titik masuk deklarasi tipe terpisah untuk ESM dan CommonJS pada pustaka adalah",
            "options": [
              "package.json \"exports\" & \"types\"",
              "Excess Property Checking",
              "String Enum",
              "Optional Chaining (?.)"
            ],
            "a": 0,
            "explain": "package.json \"exports\" & \"types\" digunakan untuk menentukan titik masuk deklarasi tipe terpisah untuk ESM dan CommonJS pada pustaka."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Module Resolution & Package Exports), konsep atau sintaks yang berfungsi untuk memastikan tiap file dapat ditranspilasi mandiri dengan pemisahan eksplisit import type adalah",
            "options": [
              "Nullish Coalescing (??)",
              "isolatedModules & verbatimModuleSyntax",
              "Type Assertion vs Runtime Cast",
              "\"strict\": true"
            ],
            "a": 1,
            "explain": "isolatedModules & verbatimModuleSyntax digunakan untuk memastikan tiap file dapat ditranspilasi mandiri dengan pemisahan eksplisit import type."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Module Resolution & Package Exports), konsep atau sintaks yang berfungsi untuk memecah monorepo besar menjadi proyek TS inkremental agar waktu type-check sangat cepat adalah",
            "options": [
              "override Keyword",
              "Menghindari any",
              "Project References (composite: true)",
              "Custom Type Predicate (x is T)"
            ],
            "a": 2,
            "explain": "Project References (composite: true) digunakan untuk memecah monorepo besar menjadi proyek TS inkremental agar waktu type-check sangat cepat."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Module Resolution & Package Exports), konsep atau sintaks yang berfungsi untuk membuat Go-to-Definition di monorepo langsung melompat ke file .ts asli, bukan .d.ts adalah",
            "options": [
              "Discriminated Union",
              "Async Function Return Promise<T>",
              "Parameters<typeof fn>",
              "declarationMap: true"
            ],
            "a": 3,
            "explain": "declarationMap: true digunakan untuk membuat Go-to-Definition di monorepo langsung melompat ke file .ts asli, bukan .d.ts."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `moduleResolution: \"Bundler\" vs \"NodeNext\"` dalam topik Module Resolution & Package Exports (TypeScript)?",
            "options": [
              "membuat kelas galat berproperti kode spesifik untuk pemilahan error yang akurat",
              "berbagi definisi tipe kontrak API antara proyek frontend dan backend di monorepo",
              "mencegah parameter tertentu memengaruhi inferensi argumen generik di TypeScript 5.4+",
              "memilih resolusi khusus bundler (Vite/esbuild) vs runtime Node.js ESM murni"
            ],
            "a": 3,
            "explain": "moduleResolution: \"Bundler\" vs \"NodeNext\" berperan untuk memilih resolusi khusus bundler (Vite/esbuild) vs runtime Node.js ESM murni."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `package.json \"exports\" & \"types\"` dalam topik Module Resolution & Package Exports (TypeScript)?",
            "options": [
              "menentukan titik masuk deklarasi tipe terpisah untuk ESM dan CommonJS pada pustaka",
              "memahami arah kompatibilitas tipe pada nilai kembali fungsi vs parameter fungsi",
              "perilaku conditional type yang otomatis terdistribusi pada setiap anggota union type",
              "menerapkan transformasi mapped type secara rekursif ke seluruh properti objek bersarang"
            ],
            "a": 0,
            "explain": "package.json \"exports\" & \"types\" berperan untuk menentukan titik masuk deklarasi tipe terpisah untuk ESM dan CommonJS pada pustaka."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `isolatedModules & verbatimModuleSyntax` dalam topik Module Resolution & Package Exports (TypeScript)?",
            "options": [
              "membuang properti yang tidak memenuhi kriteria dengan memetakan kuncinya ke never",
              "memastikan tiap file dapat ditranspilasi mandiri dengan pemisahan eksplisit import type",
              "memilih resolusi khusus bundler (Vite/esbuild) vs runtime Node.js ESM murni",
              "mencegah kombinasi template literal jutaan varian yang memicu error \"type too complex\""
            ],
            "a": 1,
            "explain": "isolatedModules & verbatimModuleSyntax berperan untuk memastikan tiap file dapat ditranspilasi mandiri dengan pemisahan eksplisit import type."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Project References (composite: true)` dalam topik Module Resolution & Package Exports (TypeScript)?",
            "options": [
              "interface extends di-cache lebih efisien oleh compiler dibanding rantai intersection besar",
              "menangkap bug async seperti no-floating-promises dan no-misused-promises memakai info tipe",
              "memecah monorepo besar menjadi proyek TS inkremental agar waktu type-check sangat cepat",
              "menurunkan tipe DB, validasi backend, dan klien frontend dari satu definisi skema"
            ],
            "a": 2,
            "explain": "Project References (composite: true) berperan untuk memecah monorepo besar menjadi proyek TS inkremental agar waktu type-check sangat cepat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `declarationMap: true` dalam topik Module Resolution & Package Exports (TypeScript)?",
            "options": [
              "memilih fungsi pembungkus biasa bila tidak memakai arsitektur berbasis kelas",
              "merancang parameter fungsi agar pengguna jarang perlu menulis argumen <T> secara manual",
              "menutup celah batas jaringan karena tipe TypeScript hanya ada pada saat kompilasi",
              "membuat Go-to-Definition di monorepo langsung melompat ke file .ts asli, bukan .d.ts"
            ],
            "a": 3,
            "explain": "declarationMap: true berperan untuk membuat Go-to-Definition di monorepo langsung melompat ke file .ts asli, bukan .d.ts."
          }
        ]
      },
      {
        "id": "ts-26",
        "level": "Advance",
        "title": "Performa Type-Checking Compiler",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada TypeScript (Performa Type-Checking Compiler), konsep atau sintaks yang berfungsi untuk merekam profil performa type-checker untuk menemukan tipe kompleks penyebab IDE lambat adalah",
            "options": [
              "satisfies Operator",
              "implements Interface",
              "tsc --generateTrace",
              "Zero Runtime Overhead"
            ],
            "a": 2,
            "explain": "tsc --generateTrace digunakan untuk merekam profil performa type-checker untuk menemukan tipe kompleks penyebab IDE lambat."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Performa Type-Checking Compiler), konsep atau sintaks yang berfungsi untuk interface extends di-cache lebih efisien oleh compiler dibanding rantai intersection besar adalah",
            "options": [
              "skipLibCheck",
              "in Operator Narrowing",
              "Callback Return void",
              "Interface extends vs Intersection (&)"
            ],
            "a": 3,
            "explain": "Interface extends vs Intersection (&) digunakan untuk interface extends di-cache lebih efisien oleh compiler dibanding rantai intersection besar."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Performa Type-Checking Compiler), konsep atau sintaks yang berfungsi untuk mencegah kombinasi template literal jutaan varian yang memicu error \"type too complex\" adalah",
            "options": [
              "Menghindari Union Raksasa",
              "this Parameter Annotation",
              "Readonly<T>",
              "keyof T"
            ],
            "a": 0,
            "explain": "Menghindari Union Raksasa digunakan untuk mencegah kombinasi template literal jutaan varian yang memicu error \"type too complex\"."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Performa Type-Checking Compiler), konsep atau sintaks yang berfungsi untuk menulis tipe kembalian fungsi ekspor agar compiler tidak menghitung ulang inferensi dalam adalah",
            "options": [
              "<T extends { id: string }>",
              "Explicit Boundary Annotations",
              "useState<User | null>(null)",
              "import type"
            ],
            "a": 1,
            "explain": "Explicit Boundary Annotations digunakan untuk menulis tipe kembalian fungsi ekspor agar compiler tidak menghitung ulang inferensi dalam."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Performa Type-Checking Compiler), konsep atau sintaks yang berfungsi untuk menyimpan cache graf tipe antar eksekusi tsc untuk memangkas waktu CI adalah",
            "options": [
              "Module Augmentation",
              "Typed ENV Validation",
              "Incremental Build (.tsbuildinfo)",
              "Bottom-Up File Migration"
            ],
            "a": 2,
            "explain": "Incremental Build (.tsbuildinfo) digunakan untuk menyimpan cache graf tipe antar eksekusi tsc untuk memangkas waktu CI."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `tsc --generateTrace` dalam topik Performa Type-Checking Compiler (TypeScript)?",
            "options": [
              "membatasi string agar sesuai pola seperti `${number}px` atau `#${string}`",
              "memastikan pemanggilan API yang salah benar-benar ditolak oleh compiler TypeScript",
              "merekam profil performa type-checker untuk menemukan tipe kompleks penyebab IDE lambat",
              "memilih fungsi pembungkus biasa bila tidak memakai arsitektur berbasis kelas"
            ],
            "a": 2,
            "explain": "tsc --generateTrace berperan untuk merekam profil performa type-checker untuk menemukan tipe kompleks penyebab IDE lambat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Interface extends vs Intersection (&)` dalam topik Performa Type-Checking Compiler (TypeScript)?",
            "options": [
              "memeriksa kesetaraan persis dua tipe pada waktu kompilasi",
              "menggunakan token terketik untuk mengelola ketergantungan layanan pada framework backend",
              "hanya mengekspor tipe stabil agar perubahan internal tidak memecahkan pengguna pustaka",
              "interface extends di-cache lebih efisien oleh compiler dibanding rantai intersection besar"
            ],
            "a": 3,
            "explain": "Interface extends vs Intersection (&) berperan untuk interface extends di-cache lebih efisien oleh compiler dibanding rantai intersection besar."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Menghindari Union Raksasa` dalam topik Performa Type-Checking Compiler (TypeScript)?",
            "options": [
              "mencegah kombinasi template literal jutaan varian yang memicu error \"type too complex\"",
              "mengetik kode error API sehingga UI wajib menangani seluruh kasus kegagalan",
              "memodelkan state aplikasi dan hasil error agar mustahil berada di state tak valid",
              "array dengan panjang tetap dan tipe spesifik pada masing-masing posisi indeks"
            ],
            "a": 0,
            "explain": "Menghindari Union Raksasa berperan untuk mencegah kombinasi template literal jutaan varian yang memicu error \"type too complex\"."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Explicit Boundary Annotations` dalam topik Performa Type-Checking Compiler (TypeScript)?",
            "options": [
              "void untuk fungsi tanpa nilai kembali; never untuk fungsi yang selalu throw atau loop selamanya",
              "menulis tipe kembalian fungsi ekspor agar compiler tidak menghitung ulang inferensi dalam",
              "kecocokan tipe berdasarkan bentuk properti yang dimiliki, bukan nama deklarasinya",
              "melarang mutasi seperti push() atau pop() pada array parameter fungsi"
            ],
            "a": 1,
            "explain": "Explicit Boundary Annotations berperan untuk menulis tipe kembalian fungsi ekspor agar compiler tidak menghitung ulang inferensi dalam."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Incremental Build (.tsbuildinfo)` dalam topik Performa Type-Checking Compiler (TypeScript)?",
            "options": [
              "dua sintaks ekuivalen untuk mendeklarasikan array dengan elemen bertipe T",
              "pola objek imutabel yang menyediakan nilai runtime sekaligus tipe union lewat typeof",
              "menyimpan cache graf tipe antar eksekusi tsc untuk memangkas waktu CI",
              "menyatakan secara eksplisit bahwa sebuah fungsi atau kolom data boleh bernilai null"
            ],
            "a": 2,
            "explain": "Incremental Build (.tsbuildinfo) berperan untuk menyimpan cache graf tipe antar eksekusi tsc untuk memangkas waktu CI."
          }
        ]
      },
      {
        "id": "ts-27",
        "level": "Advance",
        "title": "Type-Level Testing & Kualitas Tipe",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada TypeScript (Type-Level Testing & Kualitas Tipe), konsep atau sintaks yang berfungsi untuk menulis unit test khusus untuk memverifikasi tipe generik kompleks tidak mengalami regresi adalah",
            "options": [
              "Pick<T, K>",
              "expectTypeOf (Vitest)",
              "NonNullable<T>",
              "Event Types (React.ChangeEvent)"
            ],
            "a": 1,
            "explain": "expectTypeOf (Vitest) digunakan untuk menulis unit test khusus untuk memverifikasi tipe generik kompleks tidak mengalami regresi."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Type-Level Testing & Kualitas Tipe), konsep atau sintaks yang berfungsi untuk memeriksa kesetaraan persis dua tipe pada waktu kompilasi adalah",
            "options": [
              "Props Interface & ReactNode",
              "declare module \"*.svg\"",
              "Equal<A, B> Utility Check",
              "Zod + z.infer<typeof Schema>"
            ],
            "a": 2,
            "explain": "Equal<A, B> Utility Check digunakan untuk memeriksa kesetaraan persis dua tipe pada waktu kompilasi."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Type-Level Testing & Kualitas Tipe), konsep atau sintaks yang berfungsi untuk memastikan pemanggilan API yang salah benar-benar ditolak oleh compiler TypeScript adalah",
            "options": [
              "asserts val is T",
              "allowJs & checkJs",
              "Const Type Parameters (<const T>)",
              "@ts-expect-error Negative Tests"
            ],
            "a": 3,
            "explain": "@ts-expect-error Negative Tests digunakan untuk memastikan pemanggilan API yang salah benar-benar ditolak oleh compiler TypeScript."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Type-Level Testing & Kualitas Tipe), konsep atau sintaks yang berfungsi untuk menangkap bug async seperti no-floating-promises dan no-misused-promises memakai info tipe adalah",
            "options": [
              "eslint-plugin-typescript (type-checked)",
              "NoInfer<T>",
              "Branded / Nominal Types",
              "`on${Capitalize<EventName>}`"
            ],
            "a": 0,
            "explain": "eslint-plugin-typescript (type-checked) digunakan untuk menangkap bug async seperti no-floating-promises dan no-misused-promises memakai info tipe."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Type-Level Testing & Kualitas Tipe), konsep atau sintaks yang berfungsi untuk mencegah penambahan tipe any baru di PR lewat aturan lint terotomatisasi adalah",
            "options": [
              "DeepReadonly<T> / DeepPartial<T>",
              "Zero-Any CI Policy",
              "package.json \"exports\" & \"types\"",
              "Explicit Boundary Annotations"
            ],
            "a": 1,
            "explain": "Zero-Any CI Policy digunakan untuk mencegah penambahan tipe any baru di PR lewat aturan lint terotomatisasi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `expectTypeOf (Vitest)` dalam topik Type-Level Testing & Kualitas Tipe (TypeScript)?",
            "options": [
              "memperlakukan pengetatan tipe parameter sebagai breaking change pada rilis mayor",
              "menulis unit test khusus untuk memverifikasi tipe generik kompleks tidak mengalami regresi",
              "unknown lebih aman daripada any karena memaksa pengecekan tipe sebelum nilai dipakai",
              "mendefinisikan objek kamus dengan nama kunci dinamis bertipe nilai seragam"
            ],
            "a": 1,
            "explain": "expectTypeOf (Vitest) berperan untuk menulis unit test khusus untuk memverifikasi tipe generik kompleks tidak mengalami regresi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Equal<A, B> Utility Check` dalam topik Type-Level Testing & Kualitas Tipe (TypeScript)?",
            "options": [
              "mewarisi seluruh properti dari satu atau beberapa interface lain secara bersih",
              "utility type ringkas untuk mendefinisikan objek pemetaan kunci K ke nilai V",
              "memeriksa kesetaraan persis dua tipe pada waktu kompilasi",
              "alternatif modern lebih ringan (nol kode runtime) dibanding enum tradisional TypeScript"
            ],
            "a": 2,
            "explain": "Equal<A, B> Utility Check berperan untuk memeriksa kesetaraan persis dua tipe pada waktu kompilasi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `@ts-expect-error Negative Tests` dalam topik Type-Level Testing & Kualitas Tipe (TypeScript)?",
            "options": [
              "himpunan konstanta bernama berwujud string yang mudah dibaca saat debugging",
              "mengakses properti atau memanggil metode yang mungkin undefined secara aman",
              "cara lebih aman daripada as untuk memastikan tipe elemen DOM saat runtime",
              "memastikan pemanggilan API yang salah benar-benar ditolak oleh compiler TypeScript"
            ],
            "a": 3,
            "explain": "@ts-expect-error Negative Tests berperan untuk memastikan pemanggilan API yang salah benar-benar ditolak oleh compiler TypeScript."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `eslint-plugin-typescript (type-checked)` dalam topik Type-Level Testing & Kualitas Tipe (TypeScript)?",
            "options": [
              "menangkap bug async seperti no-floating-promises dan no-misused-promises memakai info tipe",
              "assertion hanya ada saat kompilasi dan tidak mengubah tipe data sesungguhnya di runtime JS",
              "mengaktifkan seluruh pemeriksaan ketat inti TypeScript (strictNullChecks, noImplicitAny, dll.)",
              "membantu menangkap perubahan tak sengaja pada nilai kembali fungsi antar modul"
            ],
            "a": 0,
            "explain": "eslint-plugin-typescript (type-checked) berperan untuk menangkap bug async seperti no-floating-promises dan no-misused-promises memakai info tipe."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Zero-Any CI Policy` dalam topik Type-Level Testing & Kualitas Tipe (TypeScript)?",
            "options": [
              "memakai unknown + narrowing atau generics agar perlindungan compiler tidak lumpuh",
              "mencegah penambahan tipe any baru di PR lewat aturan lint terotomatisasi",
              "fungsi pembantu yang memberi tahu compiler tipe pasti suatu nilai ketika mengembalikan true",
              "mengubah seluruh properti tipe T menjadi opsional — ideal untuk fungsi update sebagian"
            ],
            "a": 1,
            "explain": "Zero-Any CI Policy berperan untuk mencegah penambahan tipe any baru di PR lewat aturan lint terotomatisasi."
          }
        ]
      },
      {
        "id": "ts-28",
        "level": "Advance",
        "title": "Decorators & Metadata Modern",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada TypeScript (Decorators & Metadata Modern), konsep atau sintaks yang berfungsi untuk standar decorator modern TypeScript 5+ tanpa perlu flag experimentalDecorators lama adalah",
            "options": [
              "ECMAScript Stage 3 Decorators",
              "Typed Middleware Context",
              "Variance (Covariant vs Contravariant)",
              "Distributive Conditional Types"
            ],
            "a": 0,
            "explain": "ECMAScript Stage 3 Decorators digunakan untuk standar decorator modern TypeScript 5+ tanpa perlu flag experimentalDecorators lama."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Decorators & Metadata Modern), konsep atau sintaks yang berfungsi untuk membungkus kelas atau metode untuk logging, caching, atau validasi secara deklaratif adalah",
            "options": [
              "infer Keyword",
              "Class & Method Decorator",
              "Filtering Keys with never",
              "moduleResolution: \"Bundler\" vs \"NodeNext\""
            ],
            "a": 1,
            "explain": "Class & Method Decorator digunakan untuk membungkus kelas atau metode untuk logging, caching, atau validasi secara deklaratif."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Decorators & Metadata Modern), konsep atau sintaks yang berfungsi untuk menyediakan metadata nama, kind, dan addInitializer pada implementasi decorator standar adalah",
            "options": [
              "Cartesian Union Expansion",
              "Interface extends vs Intersection (&)",
              "Decorator Context Object",
              "eslint-plugin-typescript (type-checked)"
            ],
            "a": 2,
            "explain": "Decorator Context Object digunakan untuk menyediakan metadata nama, kind, dan addInitializer pada implementasi decorator standar."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Decorators & Metadata Modern), konsep atau sintaks yang berfungsi untuk menggunakan token terketik untuk mengelola ketergantungan layanan pada framework backend adalah",
            "options": [
              "@ts-expect-error Negative Tests",
              "Kapan HOF vs Decorator",
              "Tipe Generik Mudah Diinferensi",
              "Dependency Injection Patterns"
            ],
            "a": 3,
            "explain": "Dependency Injection Patterns digunakan untuk menggunakan token terketik untuk mengelola ketergantungan layanan pada framework backend."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Decorators & Metadata Modern), konsep atau sintaks yang berfungsi untuk memilih fungsi pembungkus biasa bila tidak memakai arsitektur berbasis kelas adalah",
            "options": [
              "Kapan HOF vs Decorator",
              "Public API Surface Minimal",
              "Generics + Utility + Mapped Types",
              "Literal Types (\"light\" | \"dark\")"
            ],
            "a": 0,
            "explain": "Kapan HOF vs Decorator digunakan untuk memilih fungsi pembungkus biasa bila tidak memakai arsitektur berbasis kelas."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `ECMAScript Stage 3 Decorators` dalam topik Decorators & Metadata Modern (TypeScript)?",
            "options": [
              "standar decorator modern TypeScript 5+ tanpa perlu flag experimentalDecorators lama",
              "opsi wajib TypeScript agar null dan undefined tidak bisa diam-diam masuk ke tipe string/number",
              "jalan darurat terbatas hanya untuk kasus ekstrem — menandakan desain tipe perlu ditinjau",
              "memverifikasi secara eksplisit bahwa metode turunan benar-benar menimpa metode kelas induk"
            ],
            "a": 0,
            "explain": "ECMAScript Stage 3 Decorators berperan untuk standar decorator modern TypeScript 5+ tanpa perlu flag experimentalDecorators lama."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Class & Method Decorator` dalam topik Decorators & Metadata Modern (TypeScript)?",
            "options": [
              "memastikan sebuah kelas memenuhi seluruh kontrak metode dan properti dari interface",
              "membungkus kelas atau metode untuk logging, caching, atau validasi secara deklaratif",
              "seluruh anotasi tipe TypeScript dihapus saat kompilasi sehingga tidak memperlambat eksekusi JS",
              "pola union objek dengan properti tag literal bersama (mis. status: \"ok\" | \"error\") yang super aman"
            ],
            "a": 1,
            "explain": "Class & Method Decorator berperan untuk membungkus kelas atau metode untuk logging, caching, atau validasi secara deklaratif."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Decorator Context Object` dalam topik Decorators & Metadata Modern (TypeScript)?",
            "options": [
              "membedakan anggota union objek berdasarkan keberadaan nama properti tertentu",
              "mengizinkan callback yang mengembalikan nilai tetap cocok saat pemanggil mengabaikan nilainya",
              "menyediakan metadata nama, kind, dan addInitializer pada implementasi decorator standar",
              "mengekstrak otomatis tipe nilai kembali dari sebuah fungsi tanpa menulis ulang"
            ],
            "a": 2,
            "explain": "Decorator Context Object berperan untuk menyediakan metadata nama, kind, dan addInitializer pada implementasi decorator standar."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Dependency Injection Patterns` dalam topik Decorators & Metadata Modern (TypeScript)?",
            "options": [
              "menjadikan seluruh properti tingkat atas tipe T tidak dapat diubah",
              "menghasilkan union seluruh nama kunci properti yang sah dari tipe objek T",
              "mengetik referensi elemen DOM agar akses .current aman dari null",
              "menggunakan token terketik untuk mengelola ketergantungan layanan pada framework backend"
            ],
            "a": 3,
            "explain": "Dependency Injection Patterns berperan untuk menggunakan token terketik untuk mengelola ketergantungan layanan pada framework backend."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Kapan HOF vs Decorator` dalam topik Decorators & Metadata Modern (TypeScript)?",
            "options": [
              "memilih fungsi pembungkus biasa bila tidak memakai arsitektur berbasis kelas",
              "memberikan argumen generik eksplisit pada state React yang nilai awalnya null",
              "memastikan impor hanya dipakai saat pengecekan tipe dan dijamin terhapus di bundle JS",
              "memisahkan tipe input API, entitas database, dan respons publik demi keamanan data"
            ],
            "a": 0,
            "explain": "Kapan HOF vs Decorator berperan untuk memilih fungsi pembungkus biasa bila tidak memakai arsitektur berbasis kelas."
          }
        ]
      },
      {
        "id": "ts-29",
        "level": "Advance",
        "title": "End-to-End Type Safety Architecture",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada TypeScript (End-to-End Type Safety Architecture), konsep atau sintaks yang berfungsi untuk menurunkan tipe DB, validasi backend, dan klien frontend dari satu definisi skema adalah",
            "options": [
              "declarationMap: true",
              "Equal<A, B> Utility Check",
              "Dependency Injection Patterns",
              "Single Source of Truth Schema"
            ],
            "a": 3,
            "explain": "Single Source of Truth Schema digunakan untuk menurunkan tipe DB, validasi backend, dan klien frontend dari satu definisi skema."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (End-to-End Type Safety Architecture), konsep atau sintaks yang berfungsi untuk menghilangkan manual fetch string dengan autocomplete endpoint dan payload end-to-end adalah",
            "options": [
              "Typed RPC (tRPC / Hono RPC)",
              "Decorator Context Object",
              "Exhaustive Error Contracts",
              "Discriminated Union + Exhaustive never"
            ],
            "a": 0,
            "explain": "Typed RPC (tRPC / Hono RPC) digunakan untuk menghilangkan manual fetch string dengan autocomplete endpoint dan payload end-to-end."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (End-to-End Type Safety Architecture), konsep atau sintaks yang berfungsi untuk menjaga frontend tetap 100% sinkron meski backend ditulis dalam Go, Rust, atau Laravel adalah",
            "options": [
              "strict + unknown + Narrowing",
              "OpenAPI Typegen (openapi-typescript)",
              "void & never",
              "Structural Typing (Duck Typing)"
            ],
            "a": 1,
            "explain": "OpenAPI Typegen (openapi-typescript) digunakan untuk menjaga frontend tetap 100% sinkron meski backend ditulis dalam Go, Rust, atau Laravel."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (End-to-End Type Safety Architecture), konsep atau sintaks yang berfungsi untuk menyadari perbedaan tipe Date di server yang berubah menjadi string ISO saat melewati JSON adalah",
            "options": [
              "Index Signature ([key: string]: T)",
              "T[] vs Array<T>",
              "Serialization Boundary Awareness",
              "as const Object Pattern"
            ],
            "a": 2,
            "explain": "Serialization Boundary Awareness digunakan untuk menyadari perbedaan tipe Date di server yang berubah menjadi string ISO saat melewati JSON."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (End-to-End Type Safety Architecture), konsep atau sintaks yang berfungsi untuk mengetik kode error API sehingga UI wajib menangani seluruh kasus kegagalan adalah",
            "options": [
              "Union of Literals vs Enum",
              "Non-Null Assertion (!) — Hati-hati",
              "public, private & protected",
              "Exhaustive Error Contracts"
            ],
            "a": 3,
            "explain": "Exhaustive Error Contracts digunakan untuk mengetik kode error API sehingga UI wajib menangani seluruh kasus kegagalan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Single Source of Truth Schema` dalam topik End-to-End Type Safety Architecture (TypeScript)?",
            "options": [
              "mendeklarasikan beberapa kombinasi signature input-output berbeda untuk satu implementasi fungsi",
              "membuat tipe baru dari T dengan membuang properti sensitif seperti password",
              "membatasi parameter generik agar hanya menerima tipe yang memiliki properti tertentu",
              "menurunkan tipe DB, validasi backend, dan klien frontend dari satu definisi skema"
            ],
            "a": 3,
            "explain": "Single Source of Truth Schema berperan untuk menurunkan tipe DB, validasi backend, dan klien frontend dari satu definisi skema."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Typed RPC (tRPC / Hono RPC)` dalam topik End-to-End Type Safety Architecture (TypeScript)?",
            "options": [
              "menghilangkan manual fetch string dengan autocomplete endpoint dan payload end-to-end",
              "menghapus null dan undefined dari sebuah tipe union",
              "mengetik handler input dan form sehingga e.target.value ter-autocomplete akurat",
              "memperluas tipe pustaka pihak ketiga (seperti Express Request.user) secara aman"
            ],
            "a": 0,
            "explain": "Typed RPC (tRPC / Hono RPC) berperan untuk menghilangkan manual fetch string dengan autocomplete endpoint dan payload end-to-end."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `OpenAPI Typegen (openapi-typescript)` dalam topik End-to-End Type Safety Architecture (TypeScript)?",
            "options": [
              "memberi tahu compiler cara mengimpor aset non-JS seperti gambar atau berkas CSS",
              "menjaga frontend tetap 100% sinkron meski backend ditulis dalam Go, Rust, atau Laravel",
              "menyatukan validasi data runtime dan tipe TypeScript dari satu skema tunggal",
              "menambahkan anotasi tipe pada berkas .js memakai komentar /** @type {number} */"
            ],
            "a": 1,
            "explain": "OpenAPI Typegen (openapi-typescript) berperan untuk menjaga frontend tetap 100% sinkron meski backend ditulis dalam Go, Rust, atau Laravel."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Serialization Boundary Awareness` dalam topik End-to-End Type Safety Architecture (TypeScript)?",
            "options": [
              "mengizinkan berkas .js dan .ts hidup berdampingan selama proses migrasi bertahap",
              "mempertahankan nilai literal persis dari argumen objek/array tanpa pemanggil perlu menulis as const",
              "menyadari perbedaan tipe Date di server yang berubah menjadi string ISO saat melewati JSON",
              "mendefinisikan struktur data bersarang tak terbatas seperti pohon menu atau dokumen JSON"
            ],
            "a": 2,
            "explain": "Serialization Boundary Awareness berperan untuk menyadari perbedaan tipe Date di server yang berubah menjadi string ISO saat melewati JSON."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Exhaustive Error Contracts` dalam topik End-to-End Type Safety Architecture (TypeScript)?",
            "options": [
              "membedakan tipe primitif yang sama secara struktur (mis. UserId vs OrderId) agar tidak tertukar",
              "membangun kombinasi tipe string terpola langsung di level sistem tipe",
              "memastikan tiap file dapat ditranspilasi mandiri dengan pemisahan eksplisit import type",
              "mengetik kode error API sehingga UI wajib menangani seluruh kasus kegagalan"
            ],
            "a": 3,
            "explain": "Exhaustive Error Contracts berperan untuk mengetik kode error API sehingga UI wajib menangani seluruh kasus kegagalan."
          }
        ]
      },
      {
        "id": "ts-30",
        "level": "Advance",
        "title": "Desain Pustaka TypeScript Profesional",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada TypeScript (Desain Pustaka TypeScript Profesional), konsep atau sintaks yang berfungsi untuk hanya mengekspor tipe stabil agar perubahan internal tidak memecahkan pengguna pustaka adalah",
            "options": [
              "Type Inference",
              "Interface extends",
              "Public API Surface Minimal",
              "Record<K, V>"
            ],
            "a": 2,
            "explain": "Public API Surface Minimal digunakan untuk hanya mengekspor tipe stabil agar perubahan internal tidak memecahkan pengguna pustaka."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Desain Pustaka TypeScript Profesional), konsep atau sintaks yang berfungsi untuk merancang parameter fungsi agar pengguna jarang perlu menulis argumen <T> secara manual adalah",
            "options": [
              "Excess Property Checking",
              "String Enum",
              "Optional Chaining (?.)",
              "Tipe Generik Mudah Diinferensi"
            ],
            "a": 3,
            "explain": "Tipe Generik Mudah Diinferensi digunakan untuk merancang parameter fungsi agar pengguna jarang perlu menulis argumen <T> secara manual."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Desain Pustaka TypeScript Profesional), konsep atau sintaks yang berfungsi untuk menulis dokumentasi hover langsung di atas tipe dan fungsi agar muncul di editor pengguna adalah",
            "options": [
              "TSDoc / JSDoc Comments",
              "Nullish Coalescing (??)",
              "Type Assertion vs Runtime Cast",
              "\"strict\": true"
            ],
            "a": 0,
            "explain": "TSDoc / JSDoc Comments digunakan untuk menulis dokumentasi hover langsung di atas tipe dan fungsi agar muncul di editor pengguna."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Desain Pustaka TypeScript Profesional), konsep atau sintaks yang berfungsi untuk memverifikasi kompatibilitas ekspor tipe ESM/CJS sebelum menerbitkan paket ke npm adalah",
            "options": [
              "override Keyword",
              "Publint & AreTheTypesWrong",
              "Menghindari any",
              "Custom Type Predicate (x is T)"
            ],
            "a": 1,
            "explain": "Publint & AreTheTypesWrong digunakan untuk memverifikasi kompatibilitas ekspor tipe ESM/CJS sebelum menerbitkan paket ke npm."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Desain Pustaka TypeScript Profesional), konsep atau sintaks yang berfungsi untuk memperlakukan pengetatan tipe parameter sebagai breaking change pada rilis mayor adalah",
            "options": [
              "Discriminated Union",
              "Async Function Return Promise<T>",
              "SemVer untuk Perubahan Tipe",
              "Parameters<typeof fn>"
            ],
            "a": 2,
            "explain": "SemVer untuk Perubahan Tipe digunakan untuk memperlakukan pengetatan tipe parameter sebagai breaking change pada rilis mayor."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Public API Surface Minimal` dalam topik Desain Pustaka TypeScript Profesional (TypeScript)?",
            "options": [
              "membuat kelas galat berproperti kode spesifik untuk pemilahan error yang akurat",
              "berbagi definisi tipe kontrak API antara proyek frontend dan backend di monorepo",
              "hanya mengekspor tipe stabil agar perubahan internal tidak memecahkan pengguna pustaka",
              "mencegah parameter tertentu memengaruhi inferensi argumen generik di TypeScript 5.4+"
            ],
            "a": 2,
            "explain": "Public API Surface Minimal berperan untuk hanya mengekspor tipe stabil agar perubahan internal tidak memecahkan pengguna pustaka."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Tipe Generik Mudah Diinferensi` dalam topik Desain Pustaka TypeScript Profesional (TypeScript)?",
            "options": [
              "memahami arah kompatibilitas tipe pada nilai kembali fungsi vs parameter fungsi",
              "perilaku conditional type yang otomatis terdistribusi pada setiap anggota union type",
              "menerapkan transformasi mapped type secara rekursif ke seluruh properti objek bersarang",
              "merancang parameter fungsi agar pengguna jarang perlu menulis argumen <T> secara manual"
            ],
            "a": 3,
            "explain": "Tipe Generik Mudah Diinferensi berperan untuk merancang parameter fungsi agar pengguna jarang perlu menulis argumen <T> secara manual."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `TSDoc / JSDoc Comments` dalam topik Desain Pustaka TypeScript Profesional (TypeScript)?",
            "options": [
              "menulis dokumentasi hover langsung di atas tipe dan fungsi agar muncul di editor pengguna",
              "membuang properti yang tidak memenuhi kriteria dengan memetakan kuncinya ke never",
              "memilih resolusi khusus bundler (Vite/esbuild) vs runtime Node.js ESM murni",
              "mencegah kombinasi template literal jutaan varian yang memicu error \"type too complex\""
            ],
            "a": 0,
            "explain": "TSDoc / JSDoc Comments berperan untuk menulis dokumentasi hover langsung di atas tipe dan fungsi agar muncul di editor pengguna."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Publint & AreTheTypesWrong` dalam topik Desain Pustaka TypeScript Profesional (TypeScript)?",
            "options": [
              "interface extends di-cache lebih efisien oleh compiler dibanding rantai intersection besar",
              "memverifikasi kompatibilitas ekspor tipe ESM/CJS sebelum menerbitkan paket ke npm",
              "menangkap bug async seperti no-floating-promises dan no-misused-promises memakai info tipe",
              "menurunkan tipe DB, validasi backend, dan klien frontend dari satu definisi skema"
            ],
            "a": 1,
            "explain": "Publint & AreTheTypesWrong berperan untuk memverifikasi kompatibilitas ekspor tipe ESM/CJS sebelum menerbitkan paket ke npm."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `SemVer untuk Perubahan Tipe` dalam topik Desain Pustaka TypeScript Profesional (TypeScript)?",
            "options": [
              "memilih fungsi pembungkus biasa bila tidak memakai arsitektur berbasis kelas",
              "merancang parameter fungsi agar pengguna jarang perlu menulis argumen <T> secara manual",
              "memperlakukan pengetatan tipe parameter sebagai breaking change pada rilis mayor",
              "menutup celah batas jaringan karena tipe TypeScript hanya ada pada saat kompilasi"
            ],
            "a": 2,
            "explain": "SemVer untuk Perubahan Tipe berperan untuk memperlakukan pengetatan tipe parameter sebagai breaking change pada rilis mayor."
          }
        ]
      },
      {
        "id": "ts-31",
        "level": "Advance",
        "title": "Master Review TypeScript",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada TypeScript (Master Review TypeScript), konsep atau sintaks yang berfungsi untuk fondasi kode bebas bug null/undefined tanpa melumpuhkan pemeriksaan dengan any adalah",
            "options": [
              "satisfies Operator",
              "strict + unknown + Narrowing",
              "implements Interface",
              "Zero Runtime Overhead"
            ],
            "a": 1,
            "explain": "strict + unknown + Narrowing digunakan untuk fondasi kode bebas bug null/undefined tanpa melumpuhkan pemeriksaan dengan any."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Master Review TypeScript), konsep atau sintaks yang berfungsi untuk memodelkan state aplikasi dan hasil error agar mustahil berada di state tak valid adalah",
            "options": [
              "skipLibCheck",
              "in Operator Narrowing",
              "Discriminated Union + Exhaustive never",
              "Callback Return void"
            ],
            "a": 2,
            "explain": "Discriminated Union + Exhaustive never digunakan untuk memodelkan state aplikasi dan hasil error agar mustahil berada di state tak valid."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Master Review TypeScript), konsep atau sintaks yang berfungsi untuk membangun abstraksi terketik tanpa duplikasi definisi tipe manual adalah",
            "options": [
              "this Parameter Annotation",
              "Readonly<T>",
              "keyof T",
              "Generics + Utility + Mapped Types"
            ],
            "a": 3,
            "explain": "Generics + Utility + Mapped Types digunakan untuk membangun abstraksi terketik tanpa duplikasi definisi tipe manual."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Master Review TypeScript), konsep atau sintaks yang berfungsi untuk menutup celah batas jaringan karena tipe TypeScript hanya ada pada saat kompilasi adalah",
            "options": [
              "Runtime Validation (Zod) + Static Types",
              "<T extends { id: string }>",
              "useState<User | null>(null)",
              "import type"
            ],
            "a": 0,
            "explain": "Runtime Validation (Zod) + Static Types digunakan untuk menutup celah batas jaringan karena tipe TypeScript hanya ada pada saat kompilasi."
          },
          {
            "type": "mc",
            "q": "Pada TypeScript (Master Review TypeScript), konsep atau sintaks yang berfungsi untuk menghubungkan skema database, API, dan UI agar refactor besar berjalan aman adalah",
            "options": [
              "Module Augmentation",
              "End-to-End Type Safety",
              "Typed ENV Validation",
              "Bottom-Up File Migration"
            ],
            "a": 1,
            "explain": "End-to-End Type Safety digunakan untuk menghubungkan skema database, API, dan UI agar refactor besar berjalan aman."
          }
        ]
      }
    ]
  },
  {
    "id": "rest",
    "name": "REST API",
    "icon": "🚦",
    "color": "#009688",
    "desc": "Konvensi desain API modern",
    "lessons": [
      {
        "id": "rest-1",
        "level": "Dasar",
        "title": "Prinsip REST",
        "exercises": [
          {
            "type": "mc",
            "q": "REST berarti:",
            "options": [
              "Representational State Transfer — arsitektur berbasis resource di HTTP",
              "Bahasa query",
              "Framework JavaScript",
              "Tipe database"
            ],
            "a": 0,
            "explain": "Resource diidentifikasi URL, dioperasi lewat HTTP method."
          },
          {
            "type": "mc",
            "q": "Stateless artinya:",
            "options": [
              "Server menyimpan session di cookie saja",
              "Tiap request membawa info yang dibutuhkan sendiri, server tanpa memori antar request",
              "Client tidak pernah menyimpan data",
              "API tidak boleh punya status"
            ],
            "a": 1,
            "explain": "Tiap request mandiri — auth via token di tiap request."
          },
          {
            "type": "mc",
            "q": "URL resource-based yang benar:",
            "options": [
              "/getUserData?id=42",
              "/api/users/42",
              "/api/selectUser",
              "/api/users/show"
            ],
            "a": 1,
            "explain": "URL = noun (resource), method = verb."
          },
          {
            "type": "fill",
            "q": "Method standar REST untuk MEMBUAT resource:",
            "code": "___ /api/articles",
            "accept": [
              "post"
            ],
            "explain": "POST ke koleksi = create."
          },
          {
            "type": "mc",
            "q": "Resource pada REST didefinisikan oleh:",
            "options": [
              "Nama fungsi",
              "Nama (noun) yang diakses lewat URL",
              "Nomor baris",
              "Warna tombol"
            ],
            "a": 1,
            "explain": "Resource = kata benda; aksi = HTTP method."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Prinsip REST), konsep atau sintaks yang berfungsi untuk antarmuka seragam berbasis URI resource, metode HTTP standar, dan representasi JSON adalah",
            "options": [
              "PUT & DELETE Idempoten",
              "Self Link",
              "OpenAPI 3.1 Spec",
              "Uniform Interface"
            ],
            "a": 3,
            "explain": "Uniform Interface digunakan untuk antarmuka seragam berbasis URI resource, metode HTTP standar, dan representasi JSON."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Prinsip REST), konsep atau sintaks yang berfungsi untuk server tidak menyimpan sesi klien di memori sehingga mudah diskalakan horizontal adalah",
            "options": [
              "Stateless Server",
              "Webhook Callback Completion",
              "Strict Input Validation",
              "Resource Referensi via ID"
            ],
            "a": 0,
            "explain": "Stateless Server digunakan untuk server tidak menyimpan sesi klien di memori sehingga mudah diskalakan horizontal."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Prinsip REST), konsep atau sintaks yang berfungsi untuk setiap respons secara eksplisit menandai apakah boleh disimpan di cache klien/CDN adalah",
            "options": [
              "Hindari Over-Nesting",
              "Cacheable Responses",
              "ETag per Representation",
              "Stabil terhadap Insert Baru"
            ],
            "a": 1,
            "explain": "Cacheable Responses digunakan untuk setiap respons secara eksplisit menandai apakah boleh disimpan di cache klien/CDN."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Prinsip REST), konsep atau sintaks yang berfungsi untuk klien tidak perlu tahu apakah berbicara langsung ke origin atau melalui proxy/CDN/gateway adalah",
            "options": [
              "Opaque Base64 Cursor",
              "Key Rotation Tanpa Downtime",
              "Layered System",
              "Automatic Disable on Failure"
            ],
            "a": 2,
            "explain": "Layered System digunakan untuk klien tidak perlu tahu apakah berbicara langsung ke origin atau melalui proxy/CDN/gateway."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Prinsip REST), konsep atau sintaks yang berfungsi untuk memisahkan entitas data internal database dari format JSON yang disajikan ke klien adalah",
            "options": [
              "Webhook Delivery Logs UI",
              "TanStack Query / SWR",
              "Keep-Alive Connections",
              "Resource Representation"
            ],
            "a": 3,
            "explain": "Resource Representation digunakan untuk memisahkan entitas data internal database dari format JSON yang disajikan ke klien."
          }
        ]
      },
      {
        "id": "rest-2",
        "level": "Dasar",
        "title": "Desain Endpoint",
        "exercises": [
          {
            "type": "mc",
            "q": "GET /api/users/12/posts mengambil:",
            "options": [
              "Semua posts semua user",
              "Posts milik user 12",
              "User ke-12 dari tiap post",
              "Endpoint tidak valid"
            ],
            "a": 1,
            "explain": "Nesting resource: /users/{id}/posts."
          },
          {
            "type": "fill",
            "q": "Koleksi pakai nama jamak — lengkapi:",
            "code": "GET /api/___   // daftar artikel",
            "accept": [
              "articles",
              "artikel",
              "artikels"
            ],
            "explain": "Plural noun = koleksi (articles, users)."
          },
          {
            "type": "mc",
            "q": "Mengapa endpoint sebaiknya TIDAK nested terlalu dalam (mis. /a/1/b/2/c/3/d/4)?",
            "options": [
              "Karena tidak bisa di-cache",
              "Sulit dipahami, diubah, dan di-cache",
              "Melanggar HTTP",
              "Memori server penuh"
            ],
            "a": 1,
            "explain": "Dua level biasanya cukup; sisanya pakai query param."
          },
          {
            "type": "arrange",
            "q": "Pasangkan urutan CRUD ke method REST:",
            "blocks": [
              "Create → POST",
              "Read → GET",
              "Update → PUT/PATCH",
              "Delete → DELETE"
            ],
            "explain": "CRUD dipetakan langsung ke empat method HTTP."
          },
          {
            "type": "fill",
            "q": "Ambil satu resource spesifik dengan id di path:",
            "code": "GET /api/users/___",
            "accept": [
              "42",
              "1",
              "123",
              "{id}",
              ":id",
              "id"
            ],
            "explain": "Identifier ditaruh di segmen path."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Desain Endpoint), konsep atau sintaks yang berfungsi untuk memakai kata benda jamak konsisten alih-alih kata kerja seperti /getArticles adalah",
            "options": [
              "Charset UTF-8 Eksplisit",
              "ETag Strong vs Weak (W/)",
              "Kata Benda Jamak (/articles)",
              "JWT Claims Minimal"
            ],
            "a": 2,
            "explain": "Kata Benda Jamak (/articles) digunakan untuk memakai kata benda jamak konsisten alih-alih kata kerja seperti /getArticles."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Desain Endpoint), konsep atau sintaks yang berfungsi untuk memakai /users/12/orders untuk relasi kepemilikan yang jelas (maksimal 2–3 tingkat) adalah",
            "options": [
              "Scoped API Keys",
              "Timestamp Replay Protection",
              "CI Smoke Test Staging",
              "Hierarki Sub-Resource"
            ],
            "a": 3,
            "explain": "Hierarki Sub-Resource digunakan untuk memakai /users/12/orders untuk relasi kepemilikan yang jelas (maksimal 2–3 tingkat)."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Desain Endpoint), konsep atau sintaks yang berfungsi untuk memakai huruf kecil dipisah tanda hubung agar ramah URL dan konsisten adalah",
            "options": [
              "Kebab-Case URL (/order-items)",
              "Fuzzing Input API",
              "Menghindari Chatty API",
              "Cursor + Sort Tie-Breaker"
            ],
            "a": 0,
            "explain": "Kebab-Case URL (/order-items) digunakan untuk memakai huruf kecil dipisah tanda hubung agar ramah URL dan konsisten."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Desain Endpoint), konsep atau sintaks yang berfungsi untuk menjaga satu format kanonik URL tanpa campuran /users dan /users/ adalah",
            "options": [
              "Surrogate-Control / CDN-Cache-Control",
              "Hindari Trailing Slash Ganda",
              "Telemetry Pemakaian Versi Lama",
              "Saga Pattern (Orchestration/Choreography)"
            ],
            "a": 1,
            "explain": "Hindari Trailing Slash Ganda digunakan untuk menjaga satu format kanonik URL tanpa campuran /users dan /users/."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Desain Endpoint), konsep atau sintaks yang berfungsi untuk memakai POST /orders/12/cancel untuk aksi transisi state yang bukan CRUD biasa adalah",
            "options": [
              "Per-Plan Quota Tiers",
              "Canary Release + Error Budget",
              "Action Endpoint Terkendali",
              "Distributed Trace Sampling"
            ],
            "a": 2,
            "explain": "Action Endpoint Terkendali digunakan untuk memakai POST /orders/12/cancel untuk aksi transisi state yang bukan CRUD biasa."
          }
        ]
      },
      {
        "id": "rest-3",
        "level": "Dasar",
        "title": "CRUD Lengkap dengan HTTP",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada REST API (CRUD Lengkap dengan HTTP), konsep atau sintaks yang berfungsi untuk mengambil daftar koleksi item dan mengambil detail satu item spesifik adalah",
            "options": [
              "Abort on Unmount",
              "GET /items & GET /items/:id",
              "CDN Edge Caching Public GET",
              "Version Compatibility Layer"
            ],
            "a": 1,
            "explain": "GET /items & GET /items/:id digunakan untuk mengambil daftar koleksi item dan mengambil detail satu item spesifik."
          },
          {
            "type": "mc",
            "q": "Pada REST API (CRUD Lengkap dengan HTTP), konsep atau sintaks yang berfungsi untuk membuat sumber daya baru dan menyertakan header Location menuju URL item baru adalah",
            "options": [
              "Header Versioning (Accept)",
              "Traffic Shadowing",
              "POST /items → 201 Created",
              "Blue-Green Switch"
            ],
            "a": 2,
            "explain": "POST /items → 201 Created digunakan untuk membuat sumber daya baru dan menyertakan header Location menuju URL item baru."
          },
          {
            "type": "mc",
            "q": "Pada REST API (CRUD Lengkap dengan HTTP), konsep atau sintaks yang berfungsi untuk mengganti seluruh representasi sumber daya secara idempoten adalah",
            "options": [
              "Correlation ID Lintas Layanan",
              "SLI, SLO & Error Budget",
              "Immutable Audit Trail",
              "PUT /items/:id"
            ],
            "a": 3,
            "explain": "PUT /items/:id digunakan untuk mengganti seluruh representasi sumber daya secara idempoten."
          },
          {
            "type": "mc",
            "q": "Pada REST API (CRUD Lengkap dengan HTTP), konsep atau sintaks yang berfungsi untuk memperbarui hanya sebagian field tertentu tanpa mengirim ulang seluruh objek adalah",
            "options": [
              "PATCH /items/:id",
              "Field-Level Encryption",
              "Global Rate Limiting Sync",
              "Stateless + Cache + Pooling"
            ],
            "a": 0,
            "explain": "PATCH /items/:id digunakan untuk memperbarui hanya sebagian field tertentu tanpa mengirim ulang seluruh objek."
          },
          {
            "type": "mc",
            "q": "Pada REST API (CRUD Lengkap dengan HTTP), konsep atau sintaks yang berfungsi untuk menghapus sumber daya secara idempoten dan membalas 204 No Content adalah",
            "options": [
              "Design-First OpenAPI Workflow",
              "DELETE /items/:id → 204",
              "Security OWASP API + Least Privilege",
              "Resource Representation"
            ],
            "a": 1,
            "explain": "DELETE /items/:id → 204 digunakan untuk menghapus sumber daya secara idempoten dan membalas 204 No Content."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `GET /items & GET /items/:id` dalam topik CRUD Lengkap dengan HTTP (REST API)?",
            "options": [
              "400 untuk JSON rusak/sintaks salah, 422 untuk JSON valid tetapi melanggar aturan validasi bisnis",
              "mengambil daftar koleksi item dan mengambil detail satu item spesifik",
              "memakai ETag pada header If-Match agar update gagal dengan 412 bila data sudah diubah orang lain",
              "tingkat REST paling umum di industri: resource URI + metode HTTP + status code tepat"
            ],
            "a": 1,
            "explain": "GET /items & GET /items/:id berperan untuk mengambil daftar koleksi item dan mengambil detail satu item spesifik."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `POST /items → 201 Created` dalam topik CRUD Lengkap dengan HTTP (REST API)?",
            "options": [
              "menyertakan URL kanonik sumber daya pada setiap item koleksi",
              "dokumen kontrak utama yang menjadi acuan desain, mock server, dan pengujian otomatis",
              "membuat sumber daya baru dan menyertakan header Location menuju URL item baru",
              "memastikan setiap GET/PATCH/DELETE memverifikasi user berhak atas ID resource tersebut"
            ],
            "a": 2,
            "explain": "POST /items → 201 Created berperan untuk membuat sumber daya baru dan menyertakan header Location menuju URL item baru."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `PUT /items/:id` dalam topik CRUD Lengkap dengan HTTP (REST API)?",
            "options": [
              "menolak field tak dikenal (whitelist) untuk mencegah Mass Assignment",
              "menyimpan referensi ringkas { authorId } di respons default agar payload tetap ringan",
              "memisahkan durasi cache di browser klien dari durasi cache di CDN bersama",
              "mengganti seluruh representasi sumber daya secara idempoten"
            ],
            "a": 3,
            "explain": "PUT /items/:id berperan untuk mengganti seluruh representasi sumber daya secara idempoten."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `PATCH /items/:id` dalam topik CRUD Lengkap dengan HTTP (REST API)?",
            "options": [
              "memperbarui hanya sebagian field tertentu tanpa mengirim ulang seluruh objek",
              "membuat nilai ETag berbeda antara versi terkompresi dan versi format lain",
              "keunggulan cursor pagination agar item tidak muncul ganda saat data baru masuk",
              "mencatat setiap aksi administratif (DELETE/export) lengkap dengan aktor dan IP"
            ],
            "a": 0,
            "explain": "PATCH /items/:id berperan untuk memperbarui hanya sebagian field tertentu tanpa mengirim ulang seluruh objek."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `DELETE /items/:id → 204` dalam topik CRUD Lengkap dengan HTTP (REST API)?",
            "options": [
              "mendukung dua kunci aktif bersamaan (lama & baru) selama masa transisi rotasi",
              "menghapus sumber daya secara idempoten dan membalas 204 No Content",
              "menonaktifkan endpoint webhook yang terus gagal berhari-hari disertai notifikasi email",
              "memperbarui tampilan seketika sebelum respons PATCH tiba dan rollback otomatis bila gagal"
            ],
            "a": 1,
            "explain": "DELETE /items/:id → 204 berperan untuk menghapus sumber daya secara idempoten dan membalas 204 No Content."
          }
        ]
      },
      {
        "id": "rest-4",
        "level": "Dasar",
        "title": "Filtering, Searching & Field Selection",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada REST API (Filtering, Searching & Field Selection), konsep atau sintaks yang berfungsi untuk menyaring koleksi berdasarkan satu atau beberapa atribut sumber daya adalah",
            "options": [
              "Query Filter (?status=aktif)",
              "Contract Compatibility Check",
              "GDPR Right to Erasure API",
              "Regional Circuit Isolation"
            ],
            "a": 0,
            "explain": "Query Filter (?status=aktif) digunakan untuk menyaring koleksi berdasarkan satu atau beberapa atribut sumber daya."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Filtering, Searching & Field Selection), konsep atau sintaks yang berfungsi untuk menyaring angka atau rentang tanggal memakai parameter eksplisit adalah",
            "options": [
              "Conflict Resolution Strategy",
              "Range Filter (?min_price=10000)",
              "Deprecation Communication",
              "Idempotency + ETag Concurrency"
            ],
            "a": 1,
            "explain": "Range Filter (?min_price=10000) digunakan untuk menyaring angka atau rentang tanggal memakai parameter eksplisit."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Filtering, Searching & Field Selection), konsep atau sintaks yang berfungsi untuk mencari kata kunci lintas beberapa kolom pada koleksi endpoint adalah",
            "options": [
              "Resource URI + Metode + Status Tepat",
              "Cacheable Responses",
              "Full-Text Search (?q=laravel)",
              "Action Endpoint Terkendali"
            ],
            "a": 2,
            "explain": "Full-Text Search (?q=laravel) digunakan untuk mencari kata kunci lintas beberapa kolom pada koleksi endpoint."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Filtering, Searching & Field Selection), konsep atau sintaks yang berfungsi untuk mengizinkan klien meminta hanya kolom tertentu demi menghemat ukuran respons adalah",
            "options": [
              "Hindari Trailing Slash Ganda",
              "Query Filter (?status=aktif)",
              "Konsistensi Kasus Nama",
              "Sparse Fieldsets (?fields=id,nama)"
            ],
            "a": 3,
            "explain": "Sparse Fieldsets (?fields=id,nama) digunakan untuk mengizinkan klien meminta hanya kolom tertentu demi menghemat ukuran respons."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Filtering, Searching & Field Selection), konsep atau sintaks yang berfungsi untuk mengurutkan koleksi dengan tanda minus (-) untuk arah menurun (DESC) adalah",
            "options": [
              "Multi-Field Sort (?sort=-created_at,nama)",
              "ISO-8601 & Satuan Eksplisit",
              "415 Unsupported Media Type",
              "HATEOAS"
            ],
            "a": 0,
            "explain": "Multi-Field Sort (?sort=-created_at,nama) digunakan untuk mengurutkan koleksi dengan tanda minus (-) untuk arah menurun (DESC)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Query Filter (?status=aktif)` dalam topik Filtering, Searching & Field Selection (REST API)?",
            "options": [
              "menyaring koleksi berdasarkan satu atau beberapa atribut sumber daya",
              "memuat relasi terkait dalam satu respons untuk mengurangi jumlah round-trip HTTP",
              "menetapkan nama berkas unduhan yang aman saat endpoint mengembalikan dokumen",
              "mengodekan penanda posisi paginasi agar klien tidak bergantung pada struktur internal ID/tanggal"
            ],
            "a": 0,
            "explain": "Query Filter (?status=aktif) berperan untuk menyaring koleksi berdasarkan satu atau beberapa atribut sumber daya."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Range Filter (?min_price=10000)` dalam topik Filtering, Searching & Field Selection (REST API)?",
            "options": [
              "ETag kuat menuntut kesamaan byte persis, sedangkan weak ETag cukup setara secara semantik",
              "menyaring angka atau rentang tanggal memakai parameter eksplisit",
              "hanya menyimpan sub, exp, dan role ringkas di payload JWT tanpa data pribadi sensitif",
              "menampilkan riwayat kode status dan tombol kirim ulang manual bagi developer"
            ],
            "a": 1,
            "explain": "Range Filter (?min_price=10000) berperan untuk menyaring angka atau rentang tanggal memakai parameter eksplisit."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Full-Text Search (?q=laravel)` dalam topik Filtering, Searching & Field Selection (REST API)?",
            "options": [
              "menolak webhook yang timestamp-nya lebih tua dari 5 menit untuk mencegah replay attack",
              "memverifikasi seluruh alur CRUD inti segera setelah rilis ke lingkungan staging",
              "mencari kata kunci lintas beberapa kolom pada koleksi endpoint",
              "mengirim banyak request paralel di atas satu koneksi TCP tanpa head-of-line blocking HTTP/1.1"
            ],
            "a": 2,
            "explain": "Full-Text Search (?q=laravel) berperan untuk mencari kata kunci lintas beberapa kolom pada koleksi endpoint."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Sparse Fieldsets (?fields=id,nama)` dalam topik Filtering, Searching & Field Selection (REST API)?",
            "options": [
              "merancang endpoint agregasi ringkas agar satu halaman tidak butuh 20 panggilan terpisah",
              "menambahkan id sebagai kolom urutan kedua agar cursor tetap deterministik saat timestamp sama",
              "mengedukasi klien agar menangani nilai enum baru yang belum dikenal secara aman",
              "mengizinkan klien meminta hanya kolom tertentu demi menghemat ukuran respons"
            ],
            "a": 3,
            "explain": "Sparse Fieldsets (?fields=id,nama) berperan untuk mengizinkan klien meminta hanya kolom tertentu demi menghemat ukuran respons."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Multi-Field Sort (?sort=-created_at,nama)` dalam topik Filtering, Searching & Field Selection (REST API)?",
            "options": [
              "mengurutkan koleksi dengan tanda minus (-) untuk arah menurun (DESC)",
              "melacak klien mana yang masih memanggil /v1 sebelum jadwal Sunset dijalankan",
              "mengelola transaksi lintas beberapa layanan REST lewat rangkaian langkah lokal dan kompensasi",
              "menyelesaikan request HTTP aktif sebelum mematikan instance server lama"
            ],
            "a": 0,
            "explain": "Multi-Field Sort (?sort=-created_at,nama) berperan untuk mengurutkan koleksi dengan tanda minus (-) untuk arah menurun (DESC)."
          }
        ]
      },
      {
        "id": "rest-5",
        "level": "Dasar",
        "title": "Desain Response & Envelope JSON",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada REST API (Desain Response & Envelope JSON), konsep atau sintaks yang berfungsi untuk mengembalikan objek { data: [...], pagination: {...} } agar mudah diperluas adalah",
            "options": [
              "Uniform Interface",
              "Kebab-Case URL (/order-items)",
              "DELETE /items/:id → 204",
              "Konsistensi Struktur Koleksi"
            ],
            "a": 3,
            "explain": "Konsistensi Struktur Koleksi digunakan untuk mengembalikan objek { data: [...], pagination: {...} } agar mudah diperluas."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Desain Response & Envelope JSON), konsep atau sintaks yang berfungsi untuk menamai field jelas seperti duration_ms atau price_cents untuk menghindari salah tafsir adalah",
            "options": [
              "ISO-8601 & Satuan Eksplisit",
              "PATCH /items/:id",
              "Konsistensi Struktur Koleksi",
              "405 Method Not Allowed"
            ],
            "a": 0,
            "explain": "ISO-8601 & Satuan Eksplisit digunakan untuk menamai field jelas seperti duration_ms atau price_cents untuk menghindari salah tafsir."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Desain Response & Envelope JSON), konsep atau sintaks yang berfungsi untuk memilih satu gaya (camelCase atau snake_case) di seluruh endpoint aplikasi adalah",
            "options": [
              "404 Not Found vs 410 Gone",
              "Konsistensi Kasus Nama",
              "Atomic Batch Operations",
              "202 Accepted + Status URL"
            ],
            "a": 1,
            "explain": "Konsistensi Kasus Nama digunakan untuk memilih satu gaya (camelCase atau snake_case) di seluruh endpoint aplikasi."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Desain Response & Envelope JSON), konsep atau sintaks yang berfungsi untuk menggunakan serializer/DTO agar kolom internal seperti deleted_flag tidak ikut terkirim adalah",
            "options": [
              "Pragmatic REST (Richardson Level 2)",
              "API Style Guide (Spectral)",
              "Hindari Bocorkan Model Internal",
              "Rate Limit Headers"
            ],
            "a": 2,
            "explain": "Hindari Bocorkan Model Internal digunakan untuk menggunakan serializer/DTO agar kolom internal seperti deleted_flag tidak ikut terkirim."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Desain Response & Envelope JSON), konsep atau sintaks yang berfungsi untuk mengembalikan tipe JSON asli (true, 42), bukan string \"true\" atau \"42\" adalah",
            "options": [
              "Object Ownership Check",
              "Consistent Relation Naming",
              "Conditional GET (If-Modified-Since)",
              "Boolean & Angka Asli"
            ],
            "a": 3,
            "explain": "Boolean & Angka Asli digunakan untuk mengembalikan tipe JSON asli (true, 42), bukan string \"true\" atau \"42\"."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Konsistensi Struktur Koleksi` dalam topik Desain Response & Envelope JSON (REST API)?",
            "options": [
              "memverifikasi akses Guest, User biasa, dan Admin pada setiap endpoint kritis",
              "menerjemahkan kode status 401/403/429/500 menjadi pesan ramah tindakan bagi pengguna",
              "mengatur TTL CDN lebih lama daripada max-age browser",
              "mengembalikan objek { data: [...], pagination: {...} } agar mudah diperluas"
            ],
            "a": 3,
            "explain": "Konsistensi Struktur Koleksi berperan untuk mengembalikan objek { data: [...], pagination: {...} } agar mudah diperluas."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `ISO-8601 & Satuan Eksplisit` dalam topik Desain Response & Envelope JSON (REST API)?",
            "options": [
              "menamai field jelas seperti duration_ms atau price_cents untuk menghindari salah tafsir",
              "melayani katalog publik dari edge terdekat dengan Cache-Tag untuk purge selektif",
              "menerjemahkan respons internal terbaru ke format versi lama secara terpusat",
              "menerapkan batas kuota berbeda antara paket Free, Pro, dan Enterprise di gateway"
            ],
            "a": 0,
            "explain": "ISO-8601 & Satuan Eksplisit berperan untuk menamai field jelas seperti duration_ms atau price_cents untuk menghindari salah tafsir."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Konsistensi Kasus Nama` dalam topik Desain Response & Envelope JSON (REST API)?",
            "options": [
              "mengirim salinan trafik produksi ke implementasi REST baru tanpa memengaruhi respons user",
              "memilih satu gaya (camelCase atau snake_case) di seluruh endpoint aplikasi",
              "memindahkan trafik gateway ke versi baru setelah lolos smoke test dengan rollback instan",
              "menjalankan pengecekan endpoint kritis setiap menit dari berbagai wilayah geografis"
            ],
            "a": 1,
            "explain": "Konsistensi Kasus Nama berperan untuk memilih satu gaya (camelCase atau snake_case) di seluruh endpoint aplikasi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Hindari Bocorkan Model Internal` dalam topik Desain Response & Envelope JSON (REST API)?",
            "options": [
              "menetapkan target ketersediaan terukur (mis. 99.9% request < 300ms) sebagai panduan rilis",
              "menyimpan log catatan akses dan modifikasi data penting secara anti-ubah",
              "menggunakan serializer/DTO agar kolom internal seperti deleted_flag tidak ikut terkirim",
              "menghitung jumlah panggilan endpoint sah secara akurat untuk penagihan berbasis pemakaian"
            ],
            "a": 2,
            "explain": "Hindari Bocorkan Model Internal berperan untuk menggunakan serializer/DTO agar kolom internal seperti deleted_flag tidak ikut terkirim."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Boolean & Angka Asli` dalam topik Desain Response & Envelope JSON (REST API)?",
            "options": [
              "menyelaraskan kuota pengguna lintas wilayah memakai replikasi counter berlatensi rendah",
              "tiga pilar skalabilitas horizontal layanan REST di bawah trafik tinggi",
              "memberikan latensi rendah dan hasil stabil pada koleksi data berukuran besar",
              "mengembalikan tipe JSON asli (true, 42), bukan string \"true\" atau \"42\""
            ],
            "a": 3,
            "explain": "Boolean & Angka Asli berperan untuk mengembalikan tipe JSON asli (true, 42), bukan string \"true\" atau \"42\"."
          }
        ]
      },
      {
        "id": "rest-6",
        "level": "Dasar",
        "title": "Status Code & Penanganan Error REST",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada REST API (Status Code & Penanganan Error REST), konsep atau sintaks yang berfungsi untuk 400 untuk JSON rusak/sintaks salah, 422 untuk JSON valid tetapi melanggar aturan validasi bisnis adalah",
            "options": [
              "PUT & DELETE Idempoten",
              "Self Link",
              "400 vs 422 Validation Error",
              "OpenAPI 3.1 Spec"
            ],
            "a": 2,
            "explain": "400 vs 422 Validation Error digunakan untuk 400 untuk JSON rusak/sintaks salah, 422 untuk JSON valid tetapi melanggar aturan validasi bisnis."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Status Code & Penanganan Error REST), konsep atau sintaks yang berfungsi untuk 404 saat resource tak ditemukan; 410 bila resource memang sengaja telah dihapus permanen adalah",
            "options": [
              "Webhook Callback Completion",
              "Strict Input Validation",
              "Resource Referensi via ID",
              "404 Not Found vs 410 Gone"
            ],
            "a": 3,
            "explain": "404 Not Found vs 410 Gone digunakan untuk 404 saat resource tak ditemukan; 410 bila resource memang sengaja telah dihapus permanen."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Status Code & Penanganan Error REST), konsep atau sintaks yang berfungsi untuk menolak metode HTTP yang tidak didukung pada endpoint disertai header Allow adalah",
            "options": [
              "405 Method Not Allowed",
              "Hindari Over-Nesting",
              "ETag per Representation",
              "Stabil terhadap Insert Baru"
            ],
            "a": 0,
            "explain": "405 Method Not Allowed digunakan untuk menolak metode HTTP yang tidak didukung pada endpoint disertai header Allow."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Status Code & Penanganan Error REST), konsep atau sintaks yang berfungsi untuk menolak permintaan yang mengirim Content-Type bukan application/json yang diharapkan adalah",
            "options": [
              "Opaque Base64 Cursor",
              "415 Unsupported Media Type",
              "Key Rotation Tanpa Downtime",
              "Automatic Disable on Failure"
            ],
            "a": 1,
            "explain": "415 Unsupported Media Type digunakan untuk menolak permintaan yang mengirim Content-Type bukan application/json yang diharapkan."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Status Code & Penanganan Error REST), konsep atau sintaks yang berfungsi untuk mengembalikan struktur error konsisten { type, title, status, detail, errors } adalah",
            "options": [
              "Webhook Delivery Logs UI",
              "TanStack Query / SWR",
              "RFC 9457 Error Body",
              "Keep-Alive Connections"
            ],
            "a": 2,
            "explain": "RFC 9457 Error Body digunakan untuk mengembalikan struktur error konsisten { type, title, status, detail, errors }."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `400 vs 422 Validation Error` dalam topik Status Code & Penanganan Error REST (REST API)?",
            "options": [
              "menampilkan status \"Sedang diproses\" sembari menyinkronkan pembaruan akhir ke pengguna",
              "mengukur pengalaman pengguna paling lambat karena rata-rata sering menyembunyikan masalah",
              "400 untuk JSON rusak/sintaks salah, 422 untuk JSON valid tetapi melanggar aturan validasi bisnis",
              "mengenkripsi kolom super sensitif (seperti NIK/token) di lapisan aplikasi sebelum disimpan"
            ],
            "a": 2,
            "explain": "400 vs 422 Validation Error berperan untuk 400 untuk JSON rusak/sintaks salah, 422 untuk JSON valid tetapi melanggar aturan validasi bisnis."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `404 Not Found vs 410 Gone` dalam topik Status Code & Penanganan Error REST (REST API)?",
            "options": [
              "menyediakan mekanisme penghapusan atau anonimisasi data pengguna secara konsisten lintas layanan",
              "mencegah gangguan di satu wilayah cloud menjalar ke wilayah global lainnya",
              "menyelaraskan desain endpoint bersama lintas tim sebelum satu baris kode ditulis",
              "404 saat resource tak ditemukan; 410 bila resource memang sengaja telah dihapus permanen"
            ],
            "a": 3,
            "explain": "404 Not Found vs 410 Gone berperan untuk 404 saat resource tak ditemukan; 410 bila resource memang sengaja telah dihapus permanen."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `405 Method Not Allowed` dalam topik Status Code & Penanganan Error REST (REST API)?",
            "options": [
              "menolak metode HTTP yang tidak didukung pada endpoint disertai header Allow",
              "mengirim pemberitahuan proaktif dan header Sunset jauh hari sebelum perubahan mayor",
              "menjamin keandalan mutasi data dan mencegah timpaan edit tak sengaja",
              "klien tidak perlu tahu apakah berbicara langsung ke origin atau melalui proxy/CDN/gateway"
            ],
            "a": 0,
            "explain": "405 Method Not Allowed berperan untuk menolak metode HTTP yang tidak didukung pada endpoint disertai header Allow."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `415 Unsupported Media Type` dalam topik Status Code & Penanganan Error REST (REST API)?",
            "options": [
              "setiap respons secara eksplisit menandai apakah boleh disimpan di cache klien/CDN",
              "menolak permintaan yang mengirim Content-Type bukan application/json yang diharapkan",
              "memakai POST /orders/12/cancel untuk aksi transisi state yang bukan CRUD biasa",
              "menyaring angka atau rentang tanggal memakai parameter eksplisit"
            ],
            "a": 1,
            "explain": "415 Unsupported Media Type berperan untuk menolak permintaan yang mengirim Content-Type bukan application/json yang diharapkan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `RFC 9457 Error Body` dalam topik Status Code & Penanganan Error REST (REST API)?",
            "options": [
              "menyaring koleksi berdasarkan satu atau beberapa atribut sumber daya",
              "memilih satu gaya (camelCase atau snake_case) di seluruh endpoint aplikasi",
              "mengembalikan struktur error konsisten { type, title, status, detail, errors }",
              "menyediakan URL halaman berikutnya langsung di respons atau header Link"
            ],
            "a": 2,
            "explain": "RFC 9457 Error Body berperan untuk mengembalikan struktur error konsisten { type, title, status, detail, errors }."
          }
        ]
      },
      {
        "id": "rest-7",
        "level": "Dasar",
        "title": "Idempotensi & Reliabilitas Mutasi",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada REST API (Idempotensi & Reliabilitas Mutasi), konsep atau sintaks yang berfungsi untuk menjamin pengulangan POST pembayaran akibat jaringan putus tidak menggandakan transaksi adalah",
            "options": [
              "Charset UTF-8 Eksplisit",
              "Idempotency-Key Header",
              "ETag Strong vs Weak (W/)",
              "JWT Claims Minimal"
            ],
            "a": 1,
            "explain": "Idempotency-Key Header digunakan untuk menjamin pengulangan POST pembayaran akibat jaringan putus tidak menggandakan transaksi."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Idempotensi & Reliabilitas Mutasi), konsep atau sintaks yang berfungsi untuk memastikan pemanggilan ulang tidak merusak state meski koneksi klien mengulang request adalah",
            "options": [
              "Scoped API Keys",
              "Timestamp Replay Protection",
              "PUT & DELETE Idempoten",
              "CI Smoke Test Staging"
            ],
            "a": 2,
            "explain": "PUT & DELETE Idempoten digunakan untuk memastikan pemanggilan ulang tidak merusak state meski koneksi klien mengulang request."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Idempotensi & Reliabilitas Mutasi), konsep atau sintaks yang berfungsi untuk memakai ETag pada header If-Match agar update gagal dengan 412 bila data sudah diubah orang lain adalah",
            "options": [
              "Fuzzing Input API",
              "Menghindari Chatty API",
              "Cursor + Sort Tie-Breaker",
              "Concurrency Control (If-Match)"
            ],
            "a": 3,
            "explain": "Concurrency Control (If-Match) digunakan untuk memakai ETag pada header If-Match agar update gagal dengan 412 bila data sudah diubah orang lain."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Idempotensi & Reliabilitas Mutasi), konsep atau sintaks yang berfungsi untuk menangani operasi bulk secara transaksional atau melaporkan status per item (207 Multi-Status) adalah",
            "options": [
              "Atomic Batch Operations",
              "Surrogate-Control / CDN-Cache-Control",
              "Telemetry Pemakaian Versi Lama",
              "Saga Pattern (Orchestration/Choreography)"
            ],
            "a": 0,
            "explain": "Atomic Batch Operations digunakan untuk menangani operasi bulk secara transaksional atau melaporkan status per item (207 Multi-Status)."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Idempotensi & Reliabilitas Mutasi), konsep atau sintaks yang berfungsi untuk hanya mengulang otomatis metode idempoten atau POST yang dilengkapi Idempotency-Key adalah",
            "options": [
              "Per-Plan Quota Tiers",
              "Safe Retry Policy",
              "Canary Release + Error Budget",
              "Distributed Trace Sampling"
            ],
            "a": 1,
            "explain": "Safe Retry Policy digunakan untuk hanya mengulang otomatis metode idempoten atau POST yang dilengkapi Idempotency-Key."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Idempotency-Key Header` dalam topik Idempotensi & Reliabilitas Mutasi (REST API)?",
            "options": [
              "mengutamakan perubahan aditif, deprecation sopan, dan kontrak teruji otomatis",
              "menjamin pengulangan POST pembayaran akibat jaringan putus tidak menggandakan transaksi",
              "server tidak menyimpan sesi klien di memori sehingga mudah diskalakan horizontal",
              "menjaga satu format kanonik URL tanpa campuran /users dan /users/"
            ],
            "a": 1,
            "explain": "Idempotency-Key Header berperan untuk menjamin pengulangan POST pembayaran akibat jaringan putus tidak menggandakan transaksi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `PUT & DELETE Idempoten` dalam topik Idempotensi & Reliabilitas Mutasi (REST API)?",
            "options": [
              "memakai huruf kecil dipisah tanda hubung agar ramah URL dan konsisten",
              "menghapus sumber daya secara idempoten dan membalas 204 No Content",
              "memastikan pemanggilan ulang tidak merusak state meski koneksi klien mengulang request",
              "menamai field jelas seperti duration_ms atau price_cents untuk menghindari salah tafsir"
            ],
            "a": 2,
            "explain": "PUT & DELETE Idempoten berperan untuk memastikan pemanggilan ulang tidak merusak state meski koneksi klien mengulang request."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Concurrency Control (If-Match)` dalam topik Idempotensi & Reliabilitas Mutasi (REST API)?",
            "options": [
              "mengembalikan objek { data: [...], pagination: {...} } agar mudah diperluas",
              "menolak metode HTTP yang tidak didukung pada endpoint disertai header Allow",
              "hanya mengulang otomatis metode idempoten atau POST yang dilengkapi Idempotency-Key",
              "memakai ETag pada header If-Match agar update gagal dengan 412 bila data sudah diubah orang lain"
            ],
            "a": 3,
            "explain": "Concurrency Control (If-Match) berperan untuk memakai ETag pada header If-Match agar update gagal dengan 412 bila data sudah diubah orang lain."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Atomic Batch Operations` dalam topik Idempotensi & Reliabilitas Mutasi (REST API)?",
            "options": [
              "menangani operasi bulk secara transaksional atau melaporkan status per item (207 Multi-Status)",
              "pola standar operasi panjang (ekspor/import) yang mengembalikan tautan pemantauan progres",
              "memungkinkan tim frontend mulai bekerja paralel sebelum implementasi backend tuntas",
              "hanya mengizinkan domain frontend terpercaya mengakses endpoint API"
            ],
            "a": 0,
            "explain": "Atomic Batch Operations berperan untuk menangani operasi bulk secara transaksional atau melaporkan status per item (207 Multi-Status)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Safe Retry Policy` dalam topik Idempotensi & Reliabilitas Mutasi (REST API)?",
            "options": [
              "linter otomatis untuk menegakkan konvensi penamaan, pagination, dan format error tim",
              "hanya mengulang otomatis metode idempoten atau POST yang dilengkapi Idempotency-Key",
              "mengirim X-RateLimit-Limit dan X-RateLimit-Remaining agar klien bisa mengatur laju panggilan",
              "melayani format JSON, CSV, atau PDF dari endpoint yang sama sesuai header Accept klien"
            ],
            "a": 1,
            "explain": "Safe Retry Policy berperan untuk hanya mengulang otomatis metode idempoten atau POST yang dilengkapi Idempotency-Key."
          }
        ]
      },
      {
        "id": "rest-8",
        "level": "Dasar",
        "title": "HATEOAS & Hypermedia Links",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada REST API (HATEOAS & Hypermedia Links), konsep atau sintaks yang berfungsi untuk menyertakan tautan navigasi (_links) di dalam respons agar klien mengetahui aksi lanjutan yang sah adalah",
            "options": [
              "HATEOAS",
              "Abort on Unmount",
              "CDN Edge Caching Public GET",
              "Version Compatibility Layer"
            ],
            "a": 0,
            "explain": "HATEOAS digunakan untuk menyertakan tautan navigasi (_links) di dalam respons agar klien mengetahui aksi lanjutan yang sah."
          },
          {
            "type": "mc",
            "q": "Pada REST API (HATEOAS & Hypermedia Links), konsep atau sintaks yang berfungsi untuk menyediakan URL halaman berikutnya langsung di respons atau header Link adalah",
            "options": [
              "Header Versioning (Accept)",
              "Pagination Links (next/prev)",
              "Traffic Shadowing",
              "Blue-Green Switch"
            ],
            "a": 1,
            "explain": "Pagination Links (next/prev) digunakan untuk menyediakan URL halaman berikutnya langsung di respons atau header Link."
          },
          {
            "type": "mc",
            "q": "Pada REST API (HATEOAS & Hypermedia Links), konsep atau sintaks yang berfungsi untuk hanya menampilkan tautan /cancel bila status pesanan masih memungkinkan dibatalkan adalah",
            "options": [
              "Correlation ID Lintas Layanan",
              "SLI, SLO & Error Budget",
              "State-Driven Links",
              "Immutable Audit Trail"
            ],
            "a": 2,
            "explain": "State-Driven Links digunakan untuk hanya menampilkan tautan /cancel bila status pesanan masih memungkinkan dibatalkan."
          },
          {
            "type": "mc",
            "q": "Pada REST API (HATEOAS & Hypermedia Links), konsep atau sintaks yang berfungsi untuk menyertakan URL kanonik sumber daya pada setiap item koleksi adalah",
            "options": [
              "Field-Level Encryption",
              "Global Rate Limiting Sync",
              "Stateless + Cache + Pooling",
              "Self Link"
            ],
            "a": 3,
            "explain": "Self Link digunakan untuk menyertakan URL kanonik sumber daya pada setiap item koleksi."
          },
          {
            "type": "mc",
            "q": "Pada REST API (HATEOAS & Hypermedia Links), konsep atau sintaks yang berfungsi untuk tingkat REST paling umum di industri: resource URI + metode HTTP + status code tepat adalah",
            "options": [
              "Pragmatic REST (Richardson Level 2)",
              "Design-First OpenAPI Workflow",
              "Security OWASP API + Least Privilege",
              "Resource Representation"
            ],
            "a": 0,
            "explain": "Pragmatic REST (Richardson Level 2) digunakan untuk tingkat REST paling umum di industri: resource URI + metode HTTP + status code tepat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `HATEOAS` dalam topik HATEOAS & Hypermedia Links (REST API)?",
            "options": [
              "menyertakan tautan navigasi (_links) di dalam respons agar klien mengetahui aksi lanjutan yang sah",
              "400 untuk JSON rusak/sintaks salah, 422 untuk JSON valid tetapi melanggar aturan validasi bisnis",
              "memakai ETag pada header If-Match agar update gagal dengan 412 bila data sudah diubah orang lain",
              "tingkat REST paling umum di industri: resource URI + metode HTTP + status code tepat"
            ],
            "a": 0,
            "explain": "HATEOAS berperan untuk menyertakan tautan navigasi (_links) di dalam respons agar klien mengetahui aksi lanjutan yang sah."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Pagination Links (next/prev)` dalam topik HATEOAS & Hypermedia Links (REST API)?",
            "options": [
              "menyertakan URL kanonik sumber daya pada setiap item koleksi",
              "menyediakan URL halaman berikutnya langsung di respons atau header Link",
              "dokumen kontrak utama yang menjadi acuan desain, mock server, dan pengujian otomatis",
              "memastikan setiap GET/PATCH/DELETE memverifikasi user berhak atas ID resource tersebut"
            ],
            "a": 1,
            "explain": "Pagination Links (next/prev) berperan untuk menyediakan URL halaman berikutnya langsung di respons atau header Link."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `State-Driven Links` dalam topik HATEOAS & Hypermedia Links (REST API)?",
            "options": [
              "menolak field tak dikenal (whitelist) untuk mencegah Mass Assignment",
              "menyimpan referensi ringkas { authorId } di respons default agar payload tetap ringan",
              "hanya menampilkan tautan /cancel bila status pesanan masih memungkinkan dibatalkan",
              "memisahkan durasi cache di browser klien dari durasi cache di CDN bersama"
            ],
            "a": 2,
            "explain": "State-Driven Links berperan untuk hanya menampilkan tautan /cancel bila status pesanan masih memungkinkan dibatalkan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Self Link` dalam topik HATEOAS & Hypermedia Links (REST API)?",
            "options": [
              "membuat nilai ETag berbeda antara versi terkompresi dan versi format lain",
              "keunggulan cursor pagination agar item tidak muncul ganda saat data baru masuk",
              "mencatat setiap aksi administratif (DELETE/export) lengkap dengan aktor dan IP",
              "menyertakan URL kanonik sumber daya pada setiap item koleksi"
            ],
            "a": 3,
            "explain": "Self Link berperan untuk menyertakan URL kanonik sumber daya pada setiap item koleksi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Pragmatic REST (Richardson Level 2)` dalam topik HATEOAS & Hypermedia Links (REST API)?",
            "options": [
              "tingkat REST paling umum di industri: resource URI + metode HTTP + status code tepat",
              "mendukung dua kunci aktif bersamaan (lama & baru) selama masa transisi rotasi",
              "menonaktifkan endpoint webhook yang terus gagal berhari-hari disertai notifikasi email",
              "memperbarui tampilan seketika sebelum respons PATCH tiba dan rollback otomatis bila gagal"
            ],
            "a": 0,
            "explain": "Pragmatic REST (Richardson Level 2) berperan untuk tingkat REST paling umum di industri: resource URI + metode HTTP + status code tepat."
          }
        ]
      },
      {
        "id": "rest-9",
        "level": "Dasar",
        "title": "Bulk Operations & Async Jobs",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada REST API (Bulk Operations & Async Jobs), konsep atau sintaks yang berfungsi untuk pola standar operasi panjang (ekspor/import) yang mengembalikan tautan pemantauan progres adalah",
            "options": [
              "Contract Compatibility Check",
              "GDPR Right to Erasure API",
              "Regional Circuit Isolation",
              "202 Accepted + Status URL"
            ],
            "a": 3,
            "explain": "202 Accepted + Status URL digunakan untuk pola standar operasi panjang (ekspor/import) yang mengembalikan tautan pemantauan progres."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Bulk Operations & Async Jobs), konsep atau sintaks yang berfungsi untuk memungkinkan klien memeriksa status queued, running, completed, atau failed adalah",
            "options": [
              "Polling Job Endpoint (/jobs/:id)",
              "Conflict Resolution Strategy",
              "Deprecation Communication",
              "Idempotency + ETag Concurrency"
            ],
            "a": 0,
            "explain": "Polling Job Endpoint (/jobs/:id) digunakan untuk memungkinkan klien memeriksa status queued, running, completed, atau failed."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Bulk Operations & Async Jobs), konsep atau sintaks yang berfungsi untuk membatasi maksimum item per batch (mis. 100) agar transaksi tetap cepat dan aman adalah",
            "options": [
              "Resource URI + Metode + Status Tepat",
              "Bulk Create / Update Limits",
              "Cacheable Responses",
              "Action Endpoint Terkendali"
            ],
            "a": 1,
            "explain": "Bulk Create / Update Limits digunakan untuk membatasi maksimum item per batch (mis. 100) agar transaksi tetap cepat dan aman."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Bulk Operations & Async Jobs), konsep atau sintaks yang berfungsi untuk melaporkan daftar item berhasil dan item gagal lengkap dengan alasannya pada operasi massal adalah",
            "options": [
              "Hindari Trailing Slash Ganda",
              "Query Filter (?status=aktif)",
              "Partial Failure Reporting",
              "Konsistensi Kasus Nama"
            ],
            "a": 2,
            "explain": "Partial Failure Reporting digunakan untuk melaporkan daftar item berhasil dan item gagal lengkap dengan alasannya pada operasi massal."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Bulk Operations & Async Jobs), konsep atau sintaks yang berfungsi untuk memberi tahu sistem klien otomatis saat proses asinkron panjang selesai adalah",
            "options": [
              "ISO-8601 & Satuan Eksplisit",
              "415 Unsupported Media Type",
              "HATEOAS",
              "Webhook Callback Completion"
            ],
            "a": 3,
            "explain": "Webhook Callback Completion digunakan untuk memberi tahu sistem klien otomatis saat proses asinkron panjang selesai."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `202 Accepted + Status URL` dalam topik Bulk Operations & Async Jobs (REST API)?",
            "options": [
              "memuat relasi terkait dalam satu respons untuk mengurangi jumlah round-trip HTTP",
              "menetapkan nama berkas unduhan yang aman saat endpoint mengembalikan dokumen",
              "mengodekan penanda posisi paginasi agar klien tidak bergantung pada struktur internal ID/tanggal",
              "pola standar operasi panjang (ekspor/import) yang mengembalikan tautan pemantauan progres"
            ],
            "a": 3,
            "explain": "202 Accepted + Status URL berperan untuk pola standar operasi panjang (ekspor/import) yang mengembalikan tautan pemantauan progres."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Polling Job Endpoint (/jobs/:id)` dalam topik Bulk Operations & Async Jobs (REST API)?",
            "options": [
              "memungkinkan klien memeriksa status queued, running, completed, atau failed",
              "ETag kuat menuntut kesamaan byte persis, sedangkan weak ETag cukup setara secara semantik",
              "hanya menyimpan sub, exp, dan role ringkas di payload JWT tanpa data pribadi sensitif",
              "menampilkan riwayat kode status dan tombol kirim ulang manual bagi developer"
            ],
            "a": 0,
            "explain": "Polling Job Endpoint (/jobs/:id) berperan untuk memungkinkan klien memeriksa status queued, running, completed, atau failed."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Bulk Create / Update Limits` dalam topik Bulk Operations & Async Jobs (REST API)?",
            "options": [
              "menolak webhook yang timestamp-nya lebih tua dari 5 menit untuk mencegah replay attack",
              "membatasi maksimum item per batch (mis. 100) agar transaksi tetap cepat dan aman",
              "memverifikasi seluruh alur CRUD inti segera setelah rilis ke lingkungan staging",
              "mengirim banyak request paralel di atas satu koneksi TCP tanpa head-of-line blocking HTTP/1.1"
            ],
            "a": 1,
            "explain": "Bulk Create / Update Limits berperan untuk membatasi maksimum item per batch (mis. 100) agar transaksi tetap cepat dan aman."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Partial Failure Reporting` dalam topik Bulk Operations & Async Jobs (REST API)?",
            "options": [
              "merancang endpoint agregasi ringkas agar satu halaman tidak butuh 20 panggilan terpisah",
              "menambahkan id sebagai kolom urutan kedua agar cursor tetap deterministik saat timestamp sama",
              "melaporkan daftar item berhasil dan item gagal lengkap dengan alasannya pada operasi massal",
              "mengedukasi klien agar menangani nilai enum baru yang belum dikenal secara aman"
            ],
            "a": 2,
            "explain": "Partial Failure Reporting berperan untuk melaporkan daftar item berhasil dan item gagal lengkap dengan alasannya pada operasi massal."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Webhook Callback Completion` dalam topik Bulk Operations & Async Jobs (REST API)?",
            "options": [
              "melacak klien mana yang masih memanggil /v1 sebelum jadwal Sunset dijalankan",
              "mengelola transaksi lintas beberapa layanan REST lewat rangkaian langkah lokal dan kompensasi",
              "menyelesaikan request HTTP aktif sebelum mematikan instance server lama",
              "memberi tahu sistem klien otomatis saat proses asinkron panjang selesai"
            ],
            "a": 3,
            "explain": "Webhook Callback Completion berperan untuk memberi tahu sistem klien otomatis saat proses asinkron panjang selesai."
          }
        ]
      },
      {
        "id": "rest-10",
        "level": "Dasar",
        "title": "Dokumentasi & Governance REST",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada REST API (Dokumentasi & Governance REST), konsep atau sintaks yang berfungsi untuk dokumen kontrak utama yang menjadi acuan desain, mock server, dan pengujian otomatis adalah",
            "options": [
              "Uniform Interface",
              "Kebab-Case URL (/order-items)",
              "OpenAPI 3.1 Spec",
              "DELETE /items/:id → 204"
            ],
            "a": 2,
            "explain": "OpenAPI 3.1 Spec digunakan untuk dokumen kontrak utama yang menjadi acuan desain, mock server, dan pengujian otomatis."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Dokumentasi & Governance REST), konsep atau sintaks yang berfungsi untuk linter otomatis untuk menegakkan konvensi penamaan, pagination, dan format error tim adalah",
            "options": [
              "PATCH /items/:id",
              "Konsistensi Struktur Koleksi",
              "405 Method Not Allowed",
              "API Style Guide (Spectral)"
            ],
            "a": 3,
            "explain": "API Style Guide (Spectral) digunakan untuk linter otomatis untuk menegakkan konvensi penamaan, pagination, dan format error tim."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Dokumentasi & Governance REST), konsep atau sintaks yang berfungsi untuk memungkinkan tim frontend mulai bekerja paralel sebelum implementasi backend tuntas adalah",
            "options": [
              "Mock Server dari OpenAPI",
              "404 Not Found vs 410 Gone",
              "Atomic Batch Operations",
              "202 Accepted + Status URL"
            ],
            "a": 0,
            "explain": "Mock Server dari OpenAPI digunakan untuk memungkinkan tim frontend mulai bekerja paralel sebelum implementasi backend tuntas."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Dokumentasi & Governance REST), konsep atau sintaks yang berfungsi untuk kumpulan skenario uji endpoint yang tersimpan di Git bersama repositori proyek adalah",
            "options": [
              "Pragmatic REST (Richardson Level 2)",
              "Postman / Bruno Collection",
              "API Style Guide (Spectral)",
              "Rate Limit Headers"
            ],
            "a": 1,
            "explain": "Postman / Bruno Collection digunakan untuk kumpulan skenario uji endpoint yang tersimpan di Git bersama repositori proyek."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Dokumentasi & Governance REST), konsep atau sintaks yang berfungsi untuk mencatat penambahan field dan jadwal deprecation secara transparan bagi integrator adalah",
            "options": [
              "Object Ownership Check",
              "Consistent Relation Naming",
              "Changelog API Publik",
              "Conditional GET (If-Modified-Since)"
            ],
            "a": 2,
            "explain": "Changelog API Publik digunakan untuk mencatat penambahan field dan jadwal deprecation secara transparan bagi integrator."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `OpenAPI 3.1 Spec` dalam topik Dokumentasi & Governance REST (REST API)?",
            "options": [
              "memverifikasi akses Guest, User biasa, dan Admin pada setiap endpoint kritis",
              "menerjemahkan kode status 401/403/429/500 menjadi pesan ramah tindakan bagi pengguna",
              "dokumen kontrak utama yang menjadi acuan desain, mock server, dan pengujian otomatis",
              "mengatur TTL CDN lebih lama daripada max-age browser"
            ],
            "a": 2,
            "explain": "OpenAPI 3.1 Spec berperan untuk dokumen kontrak utama yang menjadi acuan desain, mock server, dan pengujian otomatis."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `API Style Guide (Spectral)` dalam topik Dokumentasi & Governance REST (REST API)?",
            "options": [
              "melayani katalog publik dari edge terdekat dengan Cache-Tag untuk purge selektif",
              "menerjemahkan respons internal terbaru ke format versi lama secara terpusat",
              "menerapkan batas kuota berbeda antara paket Free, Pro, dan Enterprise di gateway",
              "linter otomatis untuk menegakkan konvensi penamaan, pagination, dan format error tim"
            ],
            "a": 3,
            "explain": "API Style Guide (Spectral) berperan untuk linter otomatis untuk menegakkan konvensi penamaan, pagination, dan format error tim."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Mock Server dari OpenAPI` dalam topik Dokumentasi & Governance REST (REST API)?",
            "options": [
              "memungkinkan tim frontend mulai bekerja paralel sebelum implementasi backend tuntas",
              "mengirim salinan trafik produksi ke implementasi REST baru tanpa memengaruhi respons user",
              "memindahkan trafik gateway ke versi baru setelah lolos smoke test dengan rollback instan",
              "menjalankan pengecekan endpoint kritis setiap menit dari berbagai wilayah geografis"
            ],
            "a": 0,
            "explain": "Mock Server dari OpenAPI berperan untuk memungkinkan tim frontend mulai bekerja paralel sebelum implementasi backend tuntas."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Postman / Bruno Collection` dalam topik Dokumentasi & Governance REST (REST API)?",
            "options": [
              "menetapkan target ketersediaan terukur (mis. 99.9% request < 300ms) sebagai panduan rilis",
              "kumpulan skenario uji endpoint yang tersimpan di Git bersama repositori proyek",
              "menyimpan log catatan akses dan modifikasi data penting secara anti-ubah",
              "menghitung jumlah panggilan endpoint sah secara akurat untuk penagihan berbasis pemakaian"
            ],
            "a": 1,
            "explain": "Postman / Bruno Collection berperan untuk kumpulan skenario uji endpoint yang tersimpan di Git bersama repositori proyek."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Changelog API Publik` dalam topik Dokumentasi & Governance REST (REST API)?",
            "options": [
              "menyelaraskan kuota pengguna lintas wilayah memakai replikasi counter berlatensi rendah",
              "tiga pilar skalabilitas horizontal layanan REST di bawah trafik tinggi",
              "mencatat penambahan field dan jadwal deprecation secara transparan bagi integrator",
              "memberikan latensi rendah dan hasil stabil pada koleksi data berukuran besar"
            ],
            "a": 2,
            "explain": "Changelog API Publik berperan untuk mencatat penambahan field dan jadwal deprecation secara transparan bagi integrator."
          }
        ]
      },
      {
        "id": "rest-11",
        "level": "Menengah",
        "title": "Keamanan",
        "exercises": [
          {
            "type": "mc",
            "q": "Token autentikasi dikirim di:",
            "options": [
              "URL query ?token=xxx",
              "Header Authorization: Bearer <token>",
              "Body GET request",
              "Cookie otomatis selalu"
            ],
            "a": 1,
            "explain": "Authorization: Bearer <token> — tidak bocor di log URL."
          },
          {
            "type": "mc",
            "q": "Untuk API publik, transport WAJIB memakai:",
            "options": [
              "HTTP biasa",
              "HTTPS (TLS)",
              "FTP",
              "WebSocket saja"
            ],
            "a": 1,
            "explain": "Tanpa TLS, token/password bisa disadap di jaringan."
          },
          {
            "type": "fill",
            "q": "Simpan password user sebagai (jangan plain text):",
            "code": "password disimpan sebagai ___ (bcrypt dst.)",
            "accept": [
              "hash",
              "hashed",
              "password hash",
              "hashing"
            ],
            "explain": "Hash + salt → password asli tidak tersimpan."
          },
          {
            "type": "mc",
            "q": "Rate limiting pada API berfungsi untuk:",
            "options": [
              "Mempercantik response",
              "Membatasi request per periode → cegah abuse & brute force",
              "Kompressi gambar",
              "Menyimpan cache permanen"
            ],
            "a": 1,
            "explain": "Mis. 100 request/menit per IP/token."
          },
          {
            "type": "mc",
            "q": "CORS diatur oleh:",
            "options": [
              "Browser + header respons dari server",
              "Database",
              "Hardware router",
              "User"
            ],
            "a": 0,
            "explain": "Server mengizinkan origin lewat Access-Control-Allow-Origin."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Keamanan), konsep atau sintaks yang berfungsi untuk mengenkripsi seluruh komunikasi REST agar header Authorization tidak dapat disadap adalah",
            "options": [
              "PUT & DELETE Idempoten",
              "TLS 1.3 Wajib",
              "Self Link",
              "OpenAPI 3.1 Spec"
            ],
            "a": 1,
            "explain": "TLS 1.3 Wajib digunakan untuk mengenkripsi seluruh komunikasi REST agar header Authorization tidak dapat disadap."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Keamanan), konsep atau sintaks yang berfungsi untuk menolak field tak dikenal (whitelist) untuk mencegah Mass Assignment adalah",
            "options": [
              "Webhook Callback Completion",
              "Resource Referensi via ID",
              "Strict Input Validation",
              "Cache-Control: max-age & s-maxage"
            ],
            "a": 2,
            "explain": "Strict Input Validation digunakan untuk menolak field tak dikenal (whitelist) untuk mencegah Mass Assignment."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Keamanan), konsep atau sintaks yang berfungsi untuk memastikan setiap GET/PATCH/DELETE memverifikasi user berhak atas ID resource tersebut adalah",
            "options": [
              "Hindari Over-Nesting",
              "ETag per Representation",
              "Stabil terhadap Insert Baru",
              "Object Ownership Check"
            ],
            "a": 3,
            "explain": "Object Ownership Check digunakan untuk memastikan setiap GET/PATCH/DELETE memverifikasi user berhak atas ID resource tersebut."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Keamanan), konsep atau sintaks yang berfungsi untuk mengirim X-RateLimit-Limit dan X-RateLimit-Remaining agar klien bisa mengatur laju panggilan adalah",
            "options": [
              "Rate Limit Headers",
              "Opaque Base64 Cursor",
              "Key Rotation Tanpa Downtime",
              "Automatic Disable on Failure"
            ],
            "a": 0,
            "explain": "Rate Limit Headers digunakan untuk mengirim X-RateLimit-Limit dan X-RateLimit-Remaining agar klien bisa mengatur laju panggilan."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Keamanan), konsep atau sintaks yang berfungsi untuk hanya mengizinkan domain frontend terpercaya mengakses endpoint API adalah",
            "options": [
              "Webhook Delivery Logs UI",
              "CORS Allowlist Eksplisit",
              "TanStack Query / SWR",
              "Keep-Alive Connections"
            ],
            "a": 1,
            "explain": "CORS Allowlist Eksplisit digunakan untuk hanya mengizinkan domain frontend terpercaya mengakses endpoint API."
          }
        ]
      },
      {
        "id": "rest-12",
        "level": "Menengah",
        "title": "Resource & Relations",
        "exercises": [
          {
            "type": "mc",
            "q": "Untuk menautkan dua resource pada REST:",
            "options": [
              "Sertakan URL resource terkait di respons (_links/embedded)",
              "Duplikasi semua data",
              "Hapus relasi",
              "Pakai nomor acak"
            ],
            "a": 0,
            "explain": "HATEOAS/gaya hypermedia menyertakan tautan relasi."
          },
          {
            "type": "fill",
            "q": "Filter resource lewat query param:",
            "code": "GET /articles?status=___",
            "accept": [
              "published",
              "draft"
            ],
            "explain": "Query param menyaring koleksi."
          },
          {
            "type": "mc",
            "q": "Mengurutkan koleksi lewat REST umumnya memakai:",
            "options": [
              "?sort=-created_at",
              "?orderby",
              "POST /sort",
              "DELETE /order"
            ],
            "a": 0,
            "explain": "Konvensi: ?sort=field atau -field untuk menurun."
          },
          {
            "type": "mc",
            "q": "Respons yang baik untuk POST yang membuat resource berisi:",
            "options": [
              "201 Created + Location header ke resource baru",
              "200 tanpa apa pun",
              "204 selamanya",
              "404"
            ],
            "a": 0,
            "explain": "Beri tahu client di mana resource baru berada."
          },
          {
            "type": "arrange",
            "q": "Susun interaksi nested resource:",
            "blocks": [
              "GET /users/12",
              "GET /users/12/posts",
              "POST /users/12/posts"
            ],
            "explain": "Ambil user, lihat posts-nya, lalu tambah post baru."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Resource & Relations), konsep atau sintaks yang berfungsi untuk memakai /orders?user_id=5 bila resource juga sering diakses mandiri tanpa induk adalah",
            "options": [
              "Sub-Resource vs Top-Level",
              "Charset UTF-8 Eksplisit",
              "ETag Strong vs Weak (W/)",
              "JWT Claims Minimal"
            ],
            "a": 0,
            "explain": "Sub-Resource vs Top-Level digunakan untuk memakai /orders?user_id=5 bila resource juga sering diakses mandiri tanpa induk."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Resource & Relations), konsep atau sintaks yang berfungsi untuk memuat relasi terkait dalam satu respons untuk mengurangi jumlah round-trip HTTP adalah",
            "options": [
              "Scoped API Keys",
              "Include / Expand (?include=author)",
              "Timestamp Replay Protection",
              "CI Smoke Test Staging"
            ],
            "a": 1,
            "explain": "Include / Expand (?include=author) digunakan untuk memuat relasi terkait dalam satu respons untuk mengurangi jumlah round-trip HTTP."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Resource & Relations), konsep atau sintaks yang berfungsi untuk menghindari URL terlalu dalam seperti /org/1/team/2/proj/3/task/4/comment/5 adalah",
            "options": [
              "Fuzzing Input API",
              "Menghindari Chatty API",
              "Hindari Over-Nesting",
              "Cursor + Sort Tie-Breaker"
            ],
            "a": 2,
            "explain": "Hindari Over-Nesting digunakan untuk menghindari URL terlalu dalam seperti /org/1/team/2/proj/3/task/4/comment/5."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Resource & Relations), konsep atau sintaks yang berfungsi untuk menyimpan referensi ringkas { authorId } di respons default agar payload tetap ringan adalah",
            "options": [
              "Surrogate-Control / CDN-Cache-Control",
              "Telemetry Pemakaian Versi Lama",
              "Saga Pattern (Orchestration/Choreography)",
              "Resource Referensi via ID"
            ],
            "a": 3,
            "explain": "Resource Referensi via ID digunakan untuk menyimpan referensi ringkas { authorId } di respons default agar payload tetap ringan."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Resource & Relations), konsep atau sintaks yang berfungsi untuk menyamakan nama relasi pada query include dan properti objek JSON yang dikembalikan adalah",
            "options": [
              "Consistent Relation Naming",
              "Per-Plan Quota Tiers",
              "Canary Release + Error Budget",
              "Distributed Trace Sampling"
            ],
            "a": 0,
            "explain": "Consistent Relation Naming digunakan untuk menyamakan nama relasi pada query include dan properti objek JSON yang dikembalikan."
          }
        ]
      },
      {
        "id": "rest-13",
        "level": "Menengah",
        "title": "Content Negotiation & Kompresi",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada REST API (Content Negotiation & Kompresi), konsep atau sintaks yang berfungsi untuk melayani format JSON, CSV, atau PDF dari endpoint yang sama sesuai header Accept klien adalah",
            "options": [
              "Abort on Unmount",
              "CDN Edge Caching Public GET",
              "Version Compatibility Layer",
              "Accept Header Negotiation"
            ],
            "a": 3,
            "explain": "Accept Header Negotiation digunakan untuk melayani format JSON, CSV, atau PDF dari endpoint yang sama sesuai header Accept klien."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Content Negotiation & Kompresi), konsep atau sintaks yang berfungsi untuk memperkecil ukuran payload JSON besar hingga 70–85% di jaringan adalah",
            "options": [
              "Brotli / Gzip Encoding",
              "Header Versioning (Accept)",
              "Traffic Shadowing",
              "Blue-Green Switch"
            ],
            "a": 0,
            "explain": "Brotli / Gzip Encoding digunakan untuk memperkecil ukuran payload JSON besar hingga 70–85% di jaringan."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Content Negotiation & Kompresi), konsep atau sintaks yang berfungsi untuk menjaga karakter internasional dan emoji tetap utuh pada setiap respons teks/JSON adalah",
            "options": [
              "Correlation ID Lintas Layanan",
              "Charset UTF-8 Eksplisit",
              "SLI, SLO & Error Budget",
              "Immutable Audit Trail"
            ],
            "a": 1,
            "explain": "Charset UTF-8 Eksplisit digunakan untuk menjaga karakter internasional dan emoji tetap utuh pada setiap respons teks/JSON."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Content Negotiation & Kompresi), konsep atau sintaks yang berfungsi untuk menetapkan nama berkas unduhan yang aman saat endpoint mengembalikan dokumen adalah",
            "options": [
              "Field-Level Encryption",
              "Global Rate Limiting Sync",
              "Binary Download (Content-Disposition)",
              "Stateless + Cache + Pooling"
            ],
            "a": 2,
            "explain": "Binary Download (Content-Disposition) digunakan untuk menetapkan nama berkas unduhan yang aman saat endpoint mengembalikan dokumen."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Content Negotiation & Kompresi), konsep atau sintaks yang berfungsi untuk membuat nilai ETag berbeda antara versi terkompresi dan versi format lain adalah",
            "options": [
              "Design-First OpenAPI Workflow",
              "Security OWASP API + Least Privilege",
              "Resource Representation",
              "ETag per Representation"
            ],
            "a": 3,
            "explain": "ETag per Representation digunakan untuk membuat nilai ETag berbeda antara versi terkompresi dan versi format lain."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Accept Header Negotiation` dalam topik Content Negotiation & Kompresi (REST API)?",
            "options": [
              "400 untuk JSON rusak/sintaks salah, 422 untuk JSON valid tetapi melanggar aturan validasi bisnis",
              "memakai ETag pada header If-Match agar update gagal dengan 412 bila data sudah diubah orang lain",
              "tingkat REST paling umum di industri: resource URI + metode HTTP + status code tepat",
              "melayani format JSON, CSV, atau PDF dari endpoint yang sama sesuai header Accept klien"
            ],
            "a": 3,
            "explain": "Accept Header Negotiation berperan untuk melayani format JSON, CSV, atau PDF dari endpoint yang sama sesuai header Accept klien."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Brotli / Gzip Encoding` dalam topik Content Negotiation & Kompresi (REST API)?",
            "options": [
              "memperkecil ukuran payload JSON besar hingga 70–85% di jaringan",
              "menyertakan URL kanonik sumber daya pada setiap item koleksi",
              "dokumen kontrak utama yang menjadi acuan desain, mock server, dan pengujian otomatis",
              "memastikan setiap GET/PATCH/DELETE memverifikasi user berhak atas ID resource tersebut"
            ],
            "a": 0,
            "explain": "Brotli / Gzip Encoding berperan untuk memperkecil ukuran payload JSON besar hingga 70–85% di jaringan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Charset UTF-8 Eksplisit` dalam topik Content Negotiation & Kompresi (REST API)?",
            "options": [
              "menolak field tak dikenal (whitelist) untuk mencegah Mass Assignment",
              "menjaga karakter internasional dan emoji tetap utuh pada setiap respons teks/JSON",
              "menyimpan referensi ringkas { authorId } di respons default agar payload tetap ringan",
              "memisahkan durasi cache di browser klien dari durasi cache di CDN bersama"
            ],
            "a": 1,
            "explain": "Charset UTF-8 Eksplisit berperan untuk menjaga karakter internasional dan emoji tetap utuh pada setiap respons teks/JSON."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Binary Download (Content-Disposition)` dalam topik Content Negotiation & Kompresi (REST API)?",
            "options": [
              "membuat nilai ETag berbeda antara versi terkompresi dan versi format lain",
              "keunggulan cursor pagination agar item tidak muncul ganda saat data baru masuk",
              "menetapkan nama berkas unduhan yang aman saat endpoint mengembalikan dokumen",
              "mencatat setiap aksi administratif (DELETE/export) lengkap dengan aktor dan IP"
            ],
            "a": 2,
            "explain": "Binary Download (Content-Disposition) berperan untuk menetapkan nama berkas unduhan yang aman saat endpoint mengembalikan dokumen."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `ETag per Representation` dalam topik Content Negotiation & Kompresi (REST API)?",
            "options": [
              "mendukung dua kunci aktif bersamaan (lama & baru) selama masa transisi rotasi",
              "menonaktifkan endpoint webhook yang terus gagal berhari-hari disertai notifikasi email",
              "memperbarui tampilan seketika sebelum respons PATCH tiba dan rollback otomatis bila gagal",
              "membuat nilai ETag berbeda antara versi terkompresi dan versi format lain"
            ],
            "a": 3,
            "explain": "ETag per Representation berperan untuk membuat nilai ETag berbeda antara versi terkompresi dan versi format lain."
          }
        ]
      },
      {
        "id": "rest-14",
        "level": "Menengah",
        "title": "Caching REST di Klien & CDN",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada REST API (Caching REST di Klien & CDN), konsep atau sintaks yang berfungsi untuk memisahkan durasi cache di browser klien dari durasi cache di CDN bersama adalah",
            "options": [
              "Contract Compatibility Check",
              "GDPR Right to Erasure API",
              "Cache-Control: max-age & s-maxage",
              "Regional Circuit Isolation"
            ],
            "a": 2,
            "explain": "Cache-Control: max-age & s-maxage digunakan untuk memisahkan durasi cache di browser klien dari durasi cache di CDN bersama."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Caching REST di Klien & CDN), konsep atau sintaks yang berfungsi untuk menghemat bandwidth pada resource yang jarang berubah lewat validasi timestamp adalah",
            "options": [
              "Conflict Resolution Strategy",
              "Deprecation Communication",
              "Idempotency + ETag Concurrency",
              "Conditional GET (If-Modified-Since)"
            ],
            "a": 3,
            "explain": "Conditional GET (If-Modified-Since) digunakan untuk menghemat bandwidth pada resource yang jarang berubah lewat validasi timestamp."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Caching REST di Klien & CDN), konsep atau sintaks yang berfungsi untuk membersihkan cache CDN segera setelah PUT/PATCH/DELETE berhasil adalah",
            "options": [
              "Cache Busting & Invalidation",
              "Resource URI + Metode + Status Tepat",
              "Cacheable Responses",
              "Action Endpoint Terkendali"
            ],
            "a": 0,
            "explain": "Cache Busting & Invalidation digunakan untuk membersihkan cache CDN segera setelah PUT/PATCH/DELETE berhasil."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Caching REST di Klien & CDN), konsep atau sintaks yang berfungsi untuk memasang Cache-Control: no-store pada endpoint profil privat, token, dan pembayaran adalah",
            "options": [
              "Hindari Trailing Slash Ganda",
              "No-Cache pada Data Sensitif",
              "Query Filter (?status=aktif)",
              "Konsistensi Kasus Nama"
            ],
            "a": 1,
            "explain": "No-Cache pada Data Sensitif digunakan untuk memasang Cache-Control: no-store pada endpoint profil privat, token, dan pembayaran."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Caching REST di Klien & CDN), konsep atau sintaks yang berfungsi untuk ETag kuat menuntut kesamaan byte persis, sedangkan weak ETag cukup setara secara semantik adalah",
            "options": [
              "ISO-8601 & Satuan Eksplisit",
              "415 Unsupported Media Type",
              "ETag Strong vs Weak (W/)",
              "HATEOAS"
            ],
            "a": 2,
            "explain": "ETag Strong vs Weak (W/) digunakan untuk ETag kuat menuntut kesamaan byte persis, sedangkan weak ETag cukup setara secara semantik."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Cache-Control: max-age & s-maxage` dalam topik Caching REST di Klien & CDN (REST API)?",
            "options": [
              "memuat relasi terkait dalam satu respons untuk mengurangi jumlah round-trip HTTP",
              "menetapkan nama berkas unduhan yang aman saat endpoint mengembalikan dokumen",
              "memisahkan durasi cache di browser klien dari durasi cache di CDN bersama",
              "mengodekan penanda posisi paginasi agar klien tidak bergantung pada struktur internal ID/tanggal"
            ],
            "a": 2,
            "explain": "Cache-Control: max-age & s-maxage berperan untuk memisahkan durasi cache di browser klien dari durasi cache di CDN bersama."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Conditional GET (If-Modified-Since)` dalam topik Caching REST di Klien & CDN (REST API)?",
            "options": [
              "ETag kuat menuntut kesamaan byte persis, sedangkan weak ETag cukup setara secara semantik",
              "hanya menyimpan sub, exp, dan role ringkas di payload JWT tanpa data pribadi sensitif",
              "menampilkan riwayat kode status dan tombol kirim ulang manual bagi developer",
              "menghemat bandwidth pada resource yang jarang berubah lewat validasi timestamp"
            ],
            "a": 3,
            "explain": "Conditional GET (If-Modified-Since) berperan untuk menghemat bandwidth pada resource yang jarang berubah lewat validasi timestamp."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Cache Busting & Invalidation` dalam topik Caching REST di Klien & CDN (REST API)?",
            "options": [
              "membersihkan cache CDN segera setelah PUT/PATCH/DELETE berhasil",
              "menolak webhook yang timestamp-nya lebih tua dari 5 menit untuk mencegah replay attack",
              "memverifikasi seluruh alur CRUD inti segera setelah rilis ke lingkungan staging",
              "mengirim banyak request paralel di atas satu koneksi TCP tanpa head-of-line blocking HTTP/1.1"
            ],
            "a": 0,
            "explain": "Cache Busting & Invalidation berperan untuk membersihkan cache CDN segera setelah PUT/PATCH/DELETE berhasil."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `No-Cache pada Data Sensitif` dalam topik Caching REST di Klien & CDN (REST API)?",
            "options": [
              "merancang endpoint agregasi ringkas agar satu halaman tidak butuh 20 panggilan terpisah",
              "memasang Cache-Control: no-store pada endpoint profil privat, token, dan pembayaran",
              "menambahkan id sebagai kolom urutan kedua agar cursor tetap deterministik saat timestamp sama",
              "mengedukasi klien agar menangani nilai enum baru yang belum dikenal secara aman"
            ],
            "a": 1,
            "explain": "No-Cache pada Data Sensitif berperan untuk memasang Cache-Control: no-store pada endpoint profil privat, token, dan pembayaran."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `ETag Strong vs Weak (W/)` dalam topik Caching REST di Klien & CDN (REST API)?",
            "options": [
              "melacak klien mana yang masih memanggil /v1 sebelum jadwal Sunset dijalankan",
              "mengelola transaksi lintas beberapa layanan REST lewat rangkaian langkah lokal dan kompensasi",
              "ETag kuat menuntut kesamaan byte persis, sedangkan weak ETag cukup setara secara semantik",
              "menyelesaikan request HTTP aktif sebelum mematikan instance server lama"
            ],
            "a": 2,
            "explain": "ETag Strong vs Weak (W/) berperan untuk ETag kuat menuntut kesamaan byte persis, sedangkan weak ETag cukup setara secara semantik."
          }
        ]
      },
      {
        "id": "rest-15",
        "level": "Menengah",
        "title": "Pagination Skala Besar",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada REST API (Pagination Skala Besar), konsep atau sintaks yang berfungsi untuk mengodekan penanda posisi paginasi agar klien tidak bergantung pada struktur internal ID/tanggal adalah",
            "options": [
              "Uniform Interface",
              "Opaque Base64 Cursor",
              "Kebab-Case URL (/order-items)",
              "DELETE /items/:id → 204"
            ],
            "a": 1,
            "explain": "Opaque Base64 Cursor digunakan untuk mengodekan penanda posisi paginasi agar klien tidak bergantung pada struktur internal ID/tanggal."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Pagination Skala Besar), konsep atau sintaks yang berfungsi untuk keunggulan cursor pagination agar item tidak muncul ganda saat data baru masuk adalah",
            "options": [
              "PATCH /items/:id",
              "Konsistensi Struktur Koleksi",
              "Stabil terhadap Insert Baru",
              "405 Method Not Allowed"
            ],
            "a": 2,
            "explain": "Stabil terhadap Insert Baru digunakan untuk keunggulan cursor pagination agar item tidak muncul ganda saat data baru masuk."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Pagination Skala Besar), konsep atau sintaks yang berfungsi untuk menghindari COUNT(*) mahal di tabel jutaan baris kecuali benar-benar diminta adalah",
            "options": [
              "404 Not Found vs 410 Gone",
              "Atomic Batch Operations",
              "202 Accepted + Status URL",
              "Estimasi Total Count"
            ],
            "a": 3,
            "explain": "Estimasi Total Count digunakan untuk menghindari COUNT(*) mahal di tabel jutaan baris kecuali benar-benar diminta."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Pagination Skala Besar), konsep atau sintaks yang berfungsi untuk mendukung tombol navigasi Sebelumnya dan Berikutnya secara konsisten adalah",
            "options": [
              "Bi-Directional Cursor (before/after)",
              "Pragmatic REST (Richardson Level 2)",
              "API Style Guide (Spectral)",
              "Rate Limit Headers"
            ],
            "a": 0,
            "explain": "Bi-Directional Cursor (before/after) digunakan untuk mendukung tombol navigasi Sebelumnya dan Berikutnya secara konsisten."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Pagination Skala Besar), konsep atau sintaks yang berfungsi untuk memberikan default wajar (20) dan menolak permintaan berlebihan agar memori aman adalah",
            "options": [
              "Object Ownership Check",
              "Default & Max Page Size",
              "Consistent Relation Naming",
              "Conditional GET (If-Modified-Since)"
            ],
            "a": 1,
            "explain": "Default & Max Page Size digunakan untuk memberikan default wajar (20) dan menolak permintaan berlebihan agar memori aman."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Opaque Base64 Cursor` dalam topik Pagination Skala Besar (REST API)?",
            "options": [
              "memverifikasi akses Guest, User biasa, dan Admin pada setiap endpoint kritis",
              "mengodekan penanda posisi paginasi agar klien tidak bergantung pada struktur internal ID/tanggal",
              "menerjemahkan kode status 401/403/429/500 menjadi pesan ramah tindakan bagi pengguna",
              "mengatur TTL CDN lebih lama daripada max-age browser"
            ],
            "a": 1,
            "explain": "Opaque Base64 Cursor berperan untuk mengodekan penanda posisi paginasi agar klien tidak bergantung pada struktur internal ID/tanggal."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Stabil terhadap Insert Baru` dalam topik Pagination Skala Besar (REST API)?",
            "options": [
              "melayani katalog publik dari edge terdekat dengan Cache-Tag untuk purge selektif",
              "menerjemahkan respons internal terbaru ke format versi lama secara terpusat",
              "keunggulan cursor pagination agar item tidak muncul ganda saat data baru masuk",
              "menerapkan batas kuota berbeda antara paket Free, Pro, dan Enterprise di gateway"
            ],
            "a": 2,
            "explain": "Stabil terhadap Insert Baru berperan untuk keunggulan cursor pagination agar item tidak muncul ganda saat data baru masuk."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Estimasi Total Count` dalam topik Pagination Skala Besar (REST API)?",
            "options": [
              "mengirim salinan trafik produksi ke implementasi REST baru tanpa memengaruhi respons user",
              "memindahkan trafik gateway ke versi baru setelah lolos smoke test dengan rollback instan",
              "menjalankan pengecekan endpoint kritis setiap menit dari berbagai wilayah geografis",
              "menghindari COUNT(*) mahal di tabel jutaan baris kecuali benar-benar diminta"
            ],
            "a": 3,
            "explain": "Estimasi Total Count berperan untuk menghindari COUNT(*) mahal di tabel jutaan baris kecuali benar-benar diminta."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Bi-Directional Cursor (before/after)` dalam topik Pagination Skala Besar (REST API)?",
            "options": [
              "mendukung tombol navigasi Sebelumnya dan Berikutnya secara konsisten",
              "menetapkan target ketersediaan terukur (mis. 99.9% request < 300ms) sebagai panduan rilis",
              "menyimpan log catatan akses dan modifikasi data penting secara anti-ubah",
              "menghitung jumlah panggilan endpoint sah secara akurat untuk penagihan berbasis pemakaian"
            ],
            "a": 0,
            "explain": "Bi-Directional Cursor (before/after) berperan untuk mendukung tombol navigasi Sebelumnya dan Berikutnya secara konsisten."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Default & Max Page Size` dalam topik Pagination Skala Besar (REST API)?",
            "options": [
              "menyelaraskan kuota pengguna lintas wilayah memakai replikasi counter berlatensi rendah",
              "memberikan default wajar (20) dan menolak permintaan berlebihan agar memori aman",
              "tiga pilar skalabilitas horizontal layanan REST di bawah trafik tinggi",
              "memberikan latensi rendah dan hasil stabil pada koleksi data berukuran besar"
            ],
            "a": 1,
            "explain": "Default & Max Page Size berperan untuk memberikan default wajar (20) dan menolak permintaan berlebihan agar memori aman."
          }
        ]
      },
      {
        "id": "rest-16",
        "level": "Menengah",
        "title": "Autentikasi & Otorisasi REST Lanjut",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada REST API (Autentikasi & Otorisasi REST Lanjut), konsep atau sintaks yang berfungsi untuk membuat kunci API berizin spesifik (read:orders saja) agar risiko kebocoran minimal adalah",
            "options": [
              "Scoped API Keys",
              "PUT & DELETE Idempoten",
              "Self Link",
              "OpenAPI 3.1 Spec"
            ],
            "a": 0,
            "explain": "Scoped API Keys digunakan untuk membuat kunci API berizin spesifik (read:orders saja) agar risiko kebocoran minimal."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Autentikasi & Otorisasi REST Lanjut), konsep atau sintaks yang berfungsi untuk hanya menyimpan sub, exp, dan role ringkas di payload JWT tanpa data pribadi sensitif adalah",
            "options": [
              "Webhook Callback Completion",
              "JWT Claims Minimal",
              "Strict Input Validation",
              "Resource Referensi via ID"
            ],
            "a": 1,
            "explain": "JWT Claims Minimal digunakan untuk hanya menyimpan sub, exp, dan role ringkas di payload JWT tanpa data pribadi sensitif."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Autentikasi & Otorisasi REST Lanjut), konsep atau sintaks yang berfungsi untuk mendukung dua kunci aktif bersamaan (lama & baru) selama masa transisi rotasi adalah",
            "options": [
              "Hindari Over-Nesting",
              "ETag per Representation",
              "Key Rotation Tanpa Downtime",
              "Stabil terhadap Insert Baru"
            ],
            "a": 2,
            "explain": "Key Rotation Tanpa Downtime digunakan untuk mendukung dua kunci aktif bersamaan (lama & baru) selama masa transisi rotasi."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Autentikasi & Otorisasi REST Lanjut), konsep atau sintaks yang berfungsi untuk mencatat setiap aksi administratif (DELETE/export) lengkap dengan aktor dan IP adalah",
            "options": [
              "Opaque Base64 Cursor",
              "Key Rotation Tanpa Downtime",
              "Automatic Disable on Failure",
              "Audit Log Akses Sensitif"
            ],
            "a": 3,
            "explain": "Audit Log Akses Sensitif digunakan untuk mencatat setiap aksi administratif (DELETE/export) lengkap dengan aktor dan IP."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Autentikasi & Otorisasi REST Lanjut), konsep atau sintaks yang berfungsi untuk memberi toleransi selisih jam beberapa detik saat memvalidasi klaim exp dan nbf adalah",
            "options": [
              "Token Expiry & Clock Skew",
              "Webhook Delivery Logs UI",
              "TanStack Query / SWR",
              "Keep-Alive Connections"
            ],
            "a": 0,
            "explain": "Token Expiry & Clock Skew digunakan untuk memberi toleransi selisih jam beberapa detik saat memvalidasi klaim exp dan nbf."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Scoped API Keys` dalam topik Autentikasi & Otorisasi REST Lanjut (REST API)?",
            "options": [
              "membuat kunci API berizin spesifik (read:orders saja) agar risiko kebocoran minimal",
              "menampilkan status \"Sedang diproses\" sembari menyinkronkan pembaruan akhir ke pengguna",
              "mengukur pengalaman pengguna paling lambat karena rata-rata sering menyembunyikan masalah",
              "mengenkripsi kolom super sensitif (seperti NIK/token) di lapisan aplikasi sebelum disimpan"
            ],
            "a": 0,
            "explain": "Scoped API Keys berperan untuk membuat kunci API berizin spesifik (read:orders saja) agar risiko kebocoran minimal."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `JWT Claims Minimal` dalam topik Autentikasi & Otorisasi REST Lanjut (REST API)?",
            "options": [
              "menyediakan mekanisme penghapusan atau anonimisasi data pengguna secara konsisten lintas layanan",
              "hanya menyimpan sub, exp, dan role ringkas di payload JWT tanpa data pribadi sensitif",
              "mencegah gangguan di satu wilayah cloud menjalar ke wilayah global lainnya",
              "menyelaraskan desain endpoint bersama lintas tim sebelum satu baris kode ditulis"
            ],
            "a": 1,
            "explain": "JWT Claims Minimal berperan untuk hanya menyimpan sub, exp, dan role ringkas di payload JWT tanpa data pribadi sensitif."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Key Rotation Tanpa Downtime` dalam topik Autentikasi & Otorisasi REST Lanjut (REST API)?",
            "options": [
              "mengirim pemberitahuan proaktif dan header Sunset jauh hari sebelum perubahan mayor",
              "menjamin keandalan mutasi data dan mencegah timpaan edit tak sengaja",
              "mendukung dua kunci aktif bersamaan (lama & baru) selama masa transisi rotasi",
              "klien tidak perlu tahu apakah berbicara langsung ke origin atau melalui proxy/CDN/gateway"
            ],
            "a": 2,
            "explain": "Key Rotation Tanpa Downtime berperan untuk mendukung dua kunci aktif bersamaan (lama & baru) selama masa transisi rotasi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Audit Log Akses Sensitif` dalam topik Autentikasi & Otorisasi REST Lanjut (REST API)?",
            "options": [
              "setiap respons secara eksplisit menandai apakah boleh disimpan di cache klien/CDN",
              "memakai POST /orders/12/cancel untuk aksi transisi state yang bukan CRUD biasa",
              "menyaring angka atau rentang tanggal memakai parameter eksplisit",
              "mencatat setiap aksi administratif (DELETE/export) lengkap dengan aktor dan IP"
            ],
            "a": 3,
            "explain": "Audit Log Akses Sensitif berperan untuk mencatat setiap aksi administratif (DELETE/export) lengkap dengan aktor dan IP."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Token Expiry & Clock Skew` dalam topik Autentikasi & Otorisasi REST Lanjut (REST API)?",
            "options": [
              "memberi toleransi selisih jam beberapa detik saat memvalidasi klaim exp dan nbf",
              "menyaring koleksi berdasarkan satu atau beberapa atribut sumber daya",
              "memilih satu gaya (camelCase atau snake_case) di seluruh endpoint aplikasi",
              "mengembalikan struktur error konsisten { type, title, status, detail, errors }"
            ],
            "a": 0,
            "explain": "Token Expiry & Clock Skew berperan untuk memberi toleransi selisih jam beberapa detik saat memvalidasi klaim exp dan nbf."
          }
        ]
      },
      {
        "id": "rest-17",
        "level": "Menengah",
        "title": "Webhooks & Eventing pada REST",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada REST API (Webhooks & Eventing pada REST), konsep atau sintaks yang berfungsi untuk konvensi penamaan event jelas seperti invoice.paid dan user.updated adalah",
            "options": [
              "Charset UTF-8 Eksplisit",
              "ETag Strong vs Weak (W/)",
              "JWT Claims Minimal",
              "Event Naming (resource.action)"
            ],
            "a": 3,
            "explain": "Event Naming (resource.action) digunakan untuk konvensi penamaan event jelas seperti invoice.paid dan user.updated."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Webhooks & Eventing pada REST), konsep atau sintaks yang berfungsi untuk mengirim ID saja (aman & segar saat di-fetch ulang) vs mengirim seluruh objek event adalah",
            "options": [
              "Thin vs Fat Webhook Payload",
              "Scoped API Keys",
              "Timestamp Replay Protection",
              "CI Smoke Test Staging"
            ],
            "a": 0,
            "explain": "Thin vs Fat Webhook Payload digunakan untuk mengirim ID saja (aman & segar saat di-fetch ulang) vs mengirim seluruh objek event."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Webhooks & Eventing pada REST), konsep atau sintaks yang berfungsi untuk menolak webhook yang timestamp-nya lebih tua dari 5 menit untuk mencegah replay attack adalah",
            "options": [
              "Fuzzing Input API",
              "Timestamp Replay Protection",
              "Menghindari Chatty API",
              "Cursor + Sort Tie-Breaker"
            ],
            "a": 1,
            "explain": "Timestamp Replay Protection digunakan untuk menolak webhook yang timestamp-nya lebih tua dari 5 menit untuk mencegah replay attack."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Webhooks & Eventing pada REST), konsep atau sintaks yang berfungsi untuk menampilkan riwayat kode status dan tombol kirim ulang manual bagi developer adalah",
            "options": [
              "Surrogate-Control / CDN-Cache-Control",
              "Telemetry Pemakaian Versi Lama",
              "Webhook Delivery Logs UI",
              "Saga Pattern (Orchestration/Choreography)"
            ],
            "a": 2,
            "explain": "Webhook Delivery Logs UI digunakan untuk menampilkan riwayat kode status dan tombol kirim ulang manual bagi developer."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Webhooks & Eventing pada REST), konsep atau sintaks yang berfungsi untuk menonaktifkan endpoint webhook yang terus gagal berhari-hari disertai notifikasi email adalah",
            "options": [
              "Per-Plan Quota Tiers",
              "Canary Release + Error Budget",
              "Distributed Trace Sampling",
              "Automatic Disable on Failure"
            ],
            "a": 3,
            "explain": "Automatic Disable on Failure digunakan untuk menonaktifkan endpoint webhook yang terus gagal berhari-hari disertai notifikasi email."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Event Naming (resource.action)` dalam topik Webhooks & Eventing pada REST (REST API)?",
            "options": [
              "mengutamakan perubahan aditif, deprecation sopan, dan kontrak teruji otomatis",
              "server tidak menyimpan sesi klien di memori sehingga mudah diskalakan horizontal",
              "menjaga satu format kanonik URL tanpa campuran /users dan /users/",
              "konvensi penamaan event jelas seperti invoice.paid dan user.updated"
            ],
            "a": 3,
            "explain": "Event Naming (resource.action) berperan untuk konvensi penamaan event jelas seperti invoice.paid dan user.updated."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Thin vs Fat Webhook Payload` dalam topik Webhooks & Eventing pada REST (REST API)?",
            "options": [
              "mengirim ID saja (aman & segar saat di-fetch ulang) vs mengirim seluruh objek event",
              "memakai huruf kecil dipisah tanda hubung agar ramah URL dan konsisten",
              "menghapus sumber daya secara idempoten dan membalas 204 No Content",
              "menamai field jelas seperti duration_ms atau price_cents untuk menghindari salah tafsir"
            ],
            "a": 0,
            "explain": "Thin vs Fat Webhook Payload berperan untuk mengirim ID saja (aman & segar saat di-fetch ulang) vs mengirim seluruh objek event."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Timestamp Replay Protection` dalam topik Webhooks & Eventing pada REST (REST API)?",
            "options": [
              "mengembalikan objek { data: [...], pagination: {...} } agar mudah diperluas",
              "menolak webhook yang timestamp-nya lebih tua dari 5 menit untuk mencegah replay attack",
              "menolak metode HTTP yang tidak didukung pada endpoint disertai header Allow",
              "hanya mengulang otomatis metode idempoten atau POST yang dilengkapi Idempotency-Key"
            ],
            "a": 1,
            "explain": "Timestamp Replay Protection berperan untuk menolak webhook yang timestamp-nya lebih tua dari 5 menit untuk mencegah replay attack."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Webhook Delivery Logs UI` dalam topik Webhooks & Eventing pada REST (REST API)?",
            "options": [
              "menangani operasi bulk secara transaksional atau melaporkan status per item (207 Multi-Status)",
              "pola standar operasi panjang (ekspor/import) yang mengembalikan tautan pemantauan progres",
              "menampilkan riwayat kode status dan tombol kirim ulang manual bagi developer",
              "memungkinkan tim frontend mulai bekerja paralel sebelum implementasi backend tuntas"
            ],
            "a": 2,
            "explain": "Webhook Delivery Logs UI berperan untuk menampilkan riwayat kode status dan tombol kirim ulang manual bagi developer."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Automatic Disable on Failure` dalam topik Webhooks & Eventing pada REST (REST API)?",
            "options": [
              "linter otomatis untuk menegakkan konvensi penamaan, pagination, dan format error tim",
              "mengirim X-RateLimit-Limit dan X-RateLimit-Remaining agar klien bisa mengatur laju panggilan",
              "melayani format JSON, CSV, atau PDF dari endpoint yang sama sesuai header Accept klien",
              "menonaktifkan endpoint webhook yang terus gagal berhari-hari disertai notifikasi email"
            ],
            "a": 3,
            "explain": "Automatic Disable on Failure berperan untuk menonaktifkan endpoint webhook yang terus gagal berhari-hari disertai notifikasi email."
          }
        ]
      },
      {
        "id": "rest-18",
        "level": "Menengah",
        "title": "Testing & Quality Gate REST",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada REST API (Testing & Quality Gate REST), konsep atau sintaks yang berfungsi untuk memastikan setiap respons tes cocok 100% dengan skema OpenAPI adalah",
            "options": [
              "Abort on Unmount",
              "CDN Edge Caching Public GET",
              "Schema Response Validation",
              "Version Compatibility Layer"
            ],
            "a": 2,
            "explain": "Schema Response Validation digunakan untuk memastikan setiap respons tes cocok 100% dengan skema OpenAPI."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Testing & Quality Gate REST), konsep atau sintaks yang berfungsi untuk mengirim dua request paralel identik untuk menguji perlindungan race condition adalah",
            "options": [
              "Header Versioning (Accept)",
              "Traffic Shadowing",
              "Blue-Green Switch",
              "Idempotency & Concurrency Test"
            ],
            "a": 3,
            "explain": "Idempotency & Concurrency Test digunakan untuk mengirim dua request paralel identik untuk menguji perlindungan race condition."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Testing & Quality Gate REST), konsep atau sintaks yang berfungsi untuk memverifikasi akses Guest, User biasa, dan Admin pada setiap endpoint kritis adalah",
            "options": [
              "Authorization Matrix Test",
              "Correlation ID Lintas Layanan",
              "SLI, SLO & Error Budget",
              "Immutable Audit Trail"
            ],
            "a": 0,
            "explain": "Authorization Matrix Test digunakan untuk memverifikasi akses Guest, User biasa, dan Admin pada setiap endpoint kritis."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Testing & Quality Gate REST), konsep atau sintaks yang berfungsi untuk mengirim payload acak, string sangat panjang, dan karakter unik guna menemukan celah crash adalah",
            "options": [
              "Field-Level Encryption",
              "Fuzzing Input API",
              "Global Rate Limiting Sync",
              "Stateless + Cache + Pooling"
            ],
            "a": 1,
            "explain": "Fuzzing Input API digunakan untuk mengirim payload acak, string sangat panjang, dan karakter unik guna menemukan celah crash."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Testing & Quality Gate REST), konsep atau sintaks yang berfungsi untuk memverifikasi seluruh alur CRUD inti segera setelah rilis ke lingkungan staging adalah",
            "options": [
              "Design-First OpenAPI Workflow",
              "Security OWASP API + Least Privilege",
              "CI Smoke Test Staging",
              "Resource Representation"
            ],
            "a": 2,
            "explain": "CI Smoke Test Staging digunakan untuk memverifikasi seluruh alur CRUD inti segera setelah rilis ke lingkungan staging."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Schema Response Validation` dalam topik Testing & Quality Gate REST (REST API)?",
            "options": [
              "400 untuk JSON rusak/sintaks salah, 422 untuk JSON valid tetapi melanggar aturan validasi bisnis",
              "memakai ETag pada header If-Match agar update gagal dengan 412 bila data sudah diubah orang lain",
              "memastikan setiap respons tes cocok 100% dengan skema OpenAPI",
              "tingkat REST paling umum di industri: resource URI + metode HTTP + status code tepat"
            ],
            "a": 2,
            "explain": "Schema Response Validation berperan untuk memastikan setiap respons tes cocok 100% dengan skema OpenAPI."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Idempotency & Concurrency Test` dalam topik Testing & Quality Gate REST (REST API)?",
            "options": [
              "menyertakan URL kanonik sumber daya pada setiap item koleksi",
              "dokumen kontrak utama yang menjadi acuan desain, mock server, dan pengujian otomatis",
              "memastikan setiap GET/PATCH/DELETE memverifikasi user berhak atas ID resource tersebut",
              "mengirim dua request paralel identik untuk menguji perlindungan race condition"
            ],
            "a": 3,
            "explain": "Idempotency & Concurrency Test berperan untuk mengirim dua request paralel identik untuk menguji perlindungan race condition."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Authorization Matrix Test` dalam topik Testing & Quality Gate REST (REST API)?",
            "options": [
              "memverifikasi akses Guest, User biasa, dan Admin pada setiap endpoint kritis",
              "menolak field tak dikenal (whitelist) untuk mencegah Mass Assignment",
              "menyimpan referensi ringkas { authorId } di respons default agar payload tetap ringan",
              "memisahkan durasi cache di browser klien dari durasi cache di CDN bersama"
            ],
            "a": 0,
            "explain": "Authorization Matrix Test berperan untuk memverifikasi akses Guest, User biasa, dan Admin pada setiap endpoint kritis."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Fuzzing Input API` dalam topik Testing & Quality Gate REST (REST API)?",
            "options": [
              "membuat nilai ETag berbeda antara versi terkompresi dan versi format lain",
              "mengirim payload acak, string sangat panjang, dan karakter unik guna menemukan celah crash",
              "keunggulan cursor pagination agar item tidak muncul ganda saat data baru masuk",
              "mencatat setiap aksi administratif (DELETE/export) lengkap dengan aktor dan IP"
            ],
            "a": 1,
            "explain": "Fuzzing Input API berperan untuk mengirim payload acak, string sangat panjang, dan karakter unik guna menemukan celah crash."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `CI Smoke Test Staging` dalam topik Testing & Quality Gate REST (REST API)?",
            "options": [
              "mendukung dua kunci aktif bersamaan (lama & baru) selama masa transisi rotasi",
              "menonaktifkan endpoint webhook yang terus gagal berhari-hari disertai notifikasi email",
              "memverifikasi seluruh alur CRUD inti segera setelah rilis ke lingkungan staging",
              "memperbarui tampilan seketika sebelum respons PATCH tiba dan rollback otomatis bila gagal"
            ],
            "a": 2,
            "explain": "CI Smoke Test Staging berperan untuk memverifikasi seluruh alur CRUD inti segera setelah rilis ke lingkungan staging."
          }
        ]
      },
      {
        "id": "rest-19",
        "level": "Menengah",
        "title": "Integrasi Frontend & State Server",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada REST API (Integrasi Frontend & State Server), konsep atau sintaks yang berfungsi untuk mengelola caching, deduplikasi request, background refetch, dan retry REST di frontend adalah",
            "options": [
              "Contract Compatibility Check",
              "TanStack Query / SWR",
              "GDPR Right to Erasure API",
              "Regional Circuit Isolation"
            ],
            "a": 1,
            "explain": "TanStack Query / SWR digunakan untuk mengelola caching, deduplikasi request, background refetch, dan retry REST di frontend."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Integrasi Frontend & State Server), konsep atau sintaks yang berfungsi untuk memperbarui tampilan seketika sebelum respons PATCH tiba dan rollback otomatis bila gagal adalah",
            "options": [
              "Conflict Resolution Strategy",
              "Deprecation Communication",
              "Optimistic UI Updates",
              "Idempotency + ETag Concurrency"
            ],
            "a": 2,
            "explain": "Optimistic UI Updates digunakan untuk memperbarui tampilan seketika sebelum respons PATCH tiba dan rollback otomatis bila gagal."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Integrasi Frontend & State Server), konsep atau sintaks yang berfungsi untuk menggabungkan beberapa komponen yang memanggil GET identik bersamaan menjadi 1 request adalah",
            "options": [
              "Resource URI + Metode + Status Tepat",
              "Cacheable Responses",
              "Action Endpoint Terkendali",
              "Request Deduplication"
            ],
            "a": 3,
            "explain": "Request Deduplication digunakan untuk menggabungkan beberapa komponen yang memanggil GET identik bersamaan menjadi 1 request."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Integrasi Frontend & State Server), konsep atau sintaks yang berfungsi untuk membatalkan fetch lama saat pengguna mengetik ulang di kotak pencarian cepat adalah",
            "options": [
              "Abort on Unmount",
              "Hindari Trailing Slash Ganda",
              "Query Filter (?status=aktif)",
              "Konsistensi Kasus Nama"
            ],
            "a": 0,
            "explain": "Abort on Unmount digunakan untuk membatalkan fetch lama saat pengguna mengetik ulang di kotak pencarian cepat."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Integrasi Frontend & State Server), konsep atau sintaks yang berfungsi untuk menerjemahkan kode status 401/403/429/500 menjadi pesan ramah tindakan bagi pengguna adalah",
            "options": [
              "ISO-8601 & Satuan Eksplisit",
              "Structured Error Boundary UI",
              "415 Unsupported Media Type",
              "HATEOAS"
            ],
            "a": 1,
            "explain": "Structured Error Boundary UI digunakan untuk menerjemahkan kode status 401/403/429/500 menjadi pesan ramah tindakan bagi pengguna."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `TanStack Query / SWR` dalam topik Integrasi Frontend & State Server (REST API)?",
            "options": [
              "memuat relasi terkait dalam satu respons untuk mengurangi jumlah round-trip HTTP",
              "mengelola caching, deduplikasi request, background refetch, dan retry REST di frontend",
              "menetapkan nama berkas unduhan yang aman saat endpoint mengembalikan dokumen",
              "mengodekan penanda posisi paginasi agar klien tidak bergantung pada struktur internal ID/tanggal"
            ],
            "a": 1,
            "explain": "TanStack Query / SWR berperan untuk mengelola caching, deduplikasi request, background refetch, dan retry REST di frontend."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Optimistic UI Updates` dalam topik Integrasi Frontend & State Server (REST API)?",
            "options": [
              "ETag kuat menuntut kesamaan byte persis, sedangkan weak ETag cukup setara secara semantik",
              "hanya menyimpan sub, exp, dan role ringkas di payload JWT tanpa data pribadi sensitif",
              "memperbarui tampilan seketika sebelum respons PATCH tiba dan rollback otomatis bila gagal",
              "menampilkan riwayat kode status dan tombol kirim ulang manual bagi developer"
            ],
            "a": 2,
            "explain": "Optimistic UI Updates berperan untuk memperbarui tampilan seketika sebelum respons PATCH tiba dan rollback otomatis bila gagal."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Request Deduplication` dalam topik Integrasi Frontend & State Server (REST API)?",
            "options": [
              "menolak webhook yang timestamp-nya lebih tua dari 5 menit untuk mencegah replay attack",
              "memverifikasi seluruh alur CRUD inti segera setelah rilis ke lingkungan staging",
              "mengirim banyak request paralel di atas satu koneksi TCP tanpa head-of-line blocking HTTP/1.1",
              "menggabungkan beberapa komponen yang memanggil GET identik bersamaan menjadi 1 request"
            ],
            "a": 3,
            "explain": "Request Deduplication berperan untuk menggabungkan beberapa komponen yang memanggil GET identik bersamaan menjadi 1 request."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Abort on Unmount` dalam topik Integrasi Frontend & State Server (REST API)?",
            "options": [
              "membatalkan fetch lama saat pengguna mengetik ulang di kotak pencarian cepat",
              "merancang endpoint agregasi ringkas agar satu halaman tidak butuh 20 panggilan terpisah",
              "menambahkan id sebagai kolom urutan kedua agar cursor tetap deterministik saat timestamp sama",
              "mengedukasi klien agar menangani nilai enum baru yang belum dikenal secara aman"
            ],
            "a": 0,
            "explain": "Abort on Unmount berperan untuk membatalkan fetch lama saat pengguna mengetik ulang di kotak pencarian cepat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Structured Error Boundary UI` dalam topik Integrasi Frontend & State Server (REST API)?",
            "options": [
              "melacak klien mana yang masih memanggil /v1 sebelum jadwal Sunset dijalankan",
              "menerjemahkan kode status 401/403/429/500 menjadi pesan ramah tindakan bagi pengguna",
              "mengelola transaksi lintas beberapa layanan REST lewat rangkaian langkah lokal dan kompensasi",
              "menyelesaikan request HTTP aktif sebelum mematikan instance server lama"
            ],
            "a": 1,
            "explain": "Structured Error Boundary UI berperan untuk menerjemahkan kode status 401/403/429/500 menjadi pesan ramah tindakan bagi pengguna."
          }
        ]
      },
      {
        "id": "rest-20",
        "level": "Menengah",
        "title": "Performa & Optimasi Payload REST",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada REST API (Performa & Optimasi Payload REST), konsep atau sintaks yang berfungsi untuk merancang endpoint agregasi ringkas agar satu halaman tidak butuh 20 panggilan terpisah adalah",
            "options": [
              "Menghindari Chatty API",
              "Uniform Interface",
              "Kebab-Case URL (/order-items)",
              "DELETE /items/:id → 204"
            ],
            "a": 0,
            "explain": "Menghindari Chatty API digunakan untuk merancang endpoint agregasi ringkas agar satu halaman tidak butuh 20 panggilan terpisah."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Performa & Optimasi Payload REST), konsep atau sintaks yang berfungsi untuk mengirim banyak request paralel di atas satu koneksi TCP tanpa head-of-line blocking HTTP/1.1 adalah",
            "options": [
              "PATCH /items/:id",
              "HTTP/2 Multiplexing",
              "Konsistensi Struktur Koleksi",
              "405 Method Not Allowed"
            ],
            "a": 1,
            "explain": "HTTP/2 Multiplexing digunakan untuk mengirim banyak request paralel di atas satu koneksi TCP tanpa head-of-line blocking HTTP/1.1."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Performa & Optimasi Payload REST), konsep atau sintaks yang berfungsi untuk menggunakan ulang koneksi TLS antar panggilan backend untuk memangkas latensi adalah",
            "options": [
              "404 Not Found vs 410 Gone",
              "Atomic Batch Operations",
              "Keep-Alive Connections",
              "202 Accepted + Status URL"
            ],
            "a": 2,
            "explain": "Keep-Alive Connections digunakan untuk menggunakan ulang koneksi TLS antar panggilan backend untuk memangkas latensi."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Performa & Optimasi Payload REST), konsep atau sintaks yang berfungsi untuk hanya memilih kolom yang benar-benar dibutuhkan serializer respons REST adalah",
            "options": [
              "Pragmatic REST (Richardson Level 2)",
              "API Style Guide (Spectral)",
              "Rate Limit Headers",
              "Database Query Projection"
            ],
            "a": 3,
            "explain": "Database Query Projection digunakan untuk hanya memilih kolom yang benar-benar dibutuhkan serializer respons REST."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Performa & Optimasi Payload REST), konsep atau sintaks yang berfungsi untuk memindahkan pengiriman email atau analitik keluar dari jalur respons HTTP utama adalah",
            "options": [
              "Async Side-Effects",
              "Object Ownership Check",
              "Consistent Relation Naming",
              "Conditional GET (If-Modified-Since)"
            ],
            "a": 0,
            "explain": "Async Side-Effects digunakan untuk memindahkan pengiriman email atau analitik keluar dari jalur respons HTTP utama."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Menghindari Chatty API` dalam topik Performa & Optimasi Payload REST (REST API)?",
            "options": [
              "merancang endpoint agregasi ringkas agar satu halaman tidak butuh 20 panggilan terpisah",
              "memverifikasi akses Guest, User biasa, dan Admin pada setiap endpoint kritis",
              "menerjemahkan kode status 401/403/429/500 menjadi pesan ramah tindakan bagi pengguna",
              "mengatur TTL CDN lebih lama daripada max-age browser"
            ],
            "a": 0,
            "explain": "Menghindari Chatty API berperan untuk merancang endpoint agregasi ringkas agar satu halaman tidak butuh 20 panggilan terpisah."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `HTTP/2 Multiplexing` dalam topik Performa & Optimasi Payload REST (REST API)?",
            "options": [
              "melayani katalog publik dari edge terdekat dengan Cache-Tag untuk purge selektif",
              "mengirim banyak request paralel di atas satu koneksi TCP tanpa head-of-line blocking HTTP/1.1",
              "menerjemahkan respons internal terbaru ke format versi lama secara terpusat",
              "menerapkan batas kuota berbeda antara paket Free, Pro, dan Enterprise di gateway"
            ],
            "a": 1,
            "explain": "HTTP/2 Multiplexing berperan untuk mengirim banyak request paralel di atas satu koneksi TCP tanpa head-of-line blocking HTTP/1.1."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Keep-Alive Connections` dalam topik Performa & Optimasi Payload REST (REST API)?",
            "options": [
              "mengirim salinan trafik produksi ke implementasi REST baru tanpa memengaruhi respons user",
              "memindahkan trafik gateway ke versi baru setelah lolos smoke test dengan rollback instan",
              "menggunakan ulang koneksi TLS antar panggilan backend untuk memangkas latensi",
              "menjalankan pengecekan endpoint kritis setiap menit dari berbagai wilayah geografis"
            ],
            "a": 2,
            "explain": "Keep-Alive Connections berperan untuk menggunakan ulang koneksi TLS antar panggilan backend untuk memangkas latensi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Database Query Projection` dalam topik Performa & Optimasi Payload REST (REST API)?",
            "options": [
              "menetapkan target ketersediaan terukur (mis. 99.9% request < 300ms) sebagai panduan rilis",
              "menyimpan log catatan akses dan modifikasi data penting secara anti-ubah",
              "menghitung jumlah panggilan endpoint sah secara akurat untuk penagihan berbasis pemakaian",
              "hanya memilih kolom yang benar-benar dibutuhkan serializer respons REST"
            ],
            "a": 3,
            "explain": "Database Query Projection berperan untuk hanya memilih kolom yang benar-benar dibutuhkan serializer respons REST."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Async Side-Effects` dalam topik Performa & Optimasi Payload REST (REST API)?",
            "options": [
              "memindahkan pengiriman email atau analitik keluar dari jalur respons HTTP utama",
              "menyelaraskan kuota pengguna lintas wilayah memakai replikasi counter berlatensi rendah",
              "tiga pilar skalabilitas horizontal layanan REST di bawah trafik tinggi",
              "memberikan latensi rendah dan hasil stabil pada koleksi data berukuran besar"
            ],
            "a": 0,
            "explain": "Async Side-Effects berperan untuk memindahkan pengiriman email atau analitik keluar dari jalur respons HTTP utama."
          }
        ]
      },
      {
        "id": "rest-21",
        "level": "Advance",
        "title": "Caching & Pagination",
        "exercises": [
          {
            "type": "mc",
            "q": "ETag dipakai untuk:",
            "options": [
              "Validasi cache lewat versi resource",
              "Menghapus data",
              "Menambah user",
              "Mengurutkan"
            ],
            "a": 0,
            "explain": "Client kirim If-None-Match → 304 bila tak berubah."
          },
          {
            "type": "fill",
            "q": "Respons \"tidak berubah, pakai cache\" punya status:",
            "code": "HTTP/1.1 ___ Not Modified",
            "accept": [
              "304"
            ],
            "explain": "304 = cache masih valid."
          },
          {
            "type": "mc",
            "q": "Pagination berbasis cursor lebih baik dari offset untuk:",
            "options": [
              "Data yang sering berubah",
              "Tabel statis kecil",
              "Gambar",
              "Login"
            ],
            "a": 0,
            "explain": "Cursor stabil walau ada penambahan/penghapusan di antara halaman."
          },
          {
            "type": "mc",
            "q": "Header Link pada pagination dipakai untuk:",
            "options": [
              "Menunjukkan URL next/prev/last",
              "Menghapus resource",
              "Auth",
              "Format body"
            ],
            "a": 0,
            "explain": "Membantu client menavigasi antar halaman."
          },
          {
            "type": "fill",
            "q": "Cegah hasil basi dengan mengirim versi di header:",
            "code": "If-None-Match: \"___\"",
            "accept": [
              "etag",
              "versi"
            ],
            "explain": "Nilai ETag yang diharapkan cocok."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Caching & Pagination), konsep atau sintaks yang berfungsi untuk melayani katalog publik dari edge terdekat dengan Cache-Tag untuk purge selektif adalah",
            "options": [
              "PUT & DELETE Idempoten",
              "Self Link",
              "OpenAPI 3.1 Spec",
              "CDN Edge Caching Public GET"
            ],
            "a": 3,
            "explain": "CDN Edge Caching Public GET digunakan untuk melayani katalog publik dari edge terdekat dengan Cache-Tag untuk purge selektif."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Caching & Pagination), konsep atau sintaks yang berfungsi untuk mengatur TTL CDN lebih lama daripada max-age browser adalah",
            "options": [
              "Surrogate-Control / CDN-Cache-Control",
              "Webhook Callback Completion",
              "Strict Input Validation",
              "Resource Referensi via ID"
            ],
            "a": 0,
            "explain": "Surrogate-Control / CDN-Cache-Control digunakan untuk mengatur TTL CDN lebih lama daripada max-age browser."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Caching & Pagination), konsep atau sintaks yang berfungsi untuk menambahkan id sebagai kolom urutan kedua agar cursor tetap deterministik saat timestamp sama adalah",
            "options": [
              "Hindari Over-Nesting",
              "Cursor + Sort Tie-Breaker",
              "ETag per Representation",
              "Stabil terhadap Insert Baru"
            ],
            "a": 1,
            "explain": "Cursor + Sort Tie-Breaker digunakan untuk menambahkan id sebagai kolom urutan kedua agar cursor tetap deterministik saat timestamp sama."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Caching & Pagination), konsep atau sintaks yang berfungsi untuk mencegah lost update pada formulir kolaboratif menggunakan header If-Match adalah",
            "options": [
              "Opaque Base64 Cursor",
              "Key Rotation Tanpa Downtime",
              "Conditional Write (ETag)",
              "Automatic Disable on Failure"
            ],
            "a": 2,
            "explain": "Conditional Write (ETag) digunakan untuk mencegah lost update pada formulir kolaboratif menggunakan header If-Match."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Caching & Pagination), konsep atau sintaks yang berfungsi untuk mengisi cache endpoint populer lebih awal sebelum kampanye trafik besar dimulai adalah",
            "options": [
              "Webhook Delivery Logs UI",
              "TanStack Query / SWR",
              "Keep-Alive Connections",
              "Cache Warming"
            ],
            "a": 3,
            "explain": "Cache Warming digunakan untuk mengisi cache endpoint populer lebih awal sebelum kampanye trafik besar dimulai."
          }
        ]
      },
      {
        "id": "rest-22",
        "level": "Advance",
        "title": "Versi & Evolusi",
        "exercises": [
          {
            "type": "mc",
            "q": "Cara umum memberi versi API pada URL:",
            "options": [
              "/api/v1/users",
              "/api/users?ver",
              "POST /version",
              "/v/users/1"
            ],
            "a": 0,
            "explain": "Prefix /v1/ memisahkan versi secara eksplisit."
          },
          {
            "type": "fill",
            "q": "Deprecation diberitahukan lewat header:",
            "code": "___: true",
            "accept": [
              "deprecation"
            ],
            "explain": "Header Deprecation menandai endpoint usang."
          },
          {
            "type": "mc",
            "q": "Perubahan yang WAJIB menaikkan major version:",
            "options": [
              "Menambah field opsional",
              "Menghapus/mengubah arti field yang sudah ada",
              "Memperbaiki typo dokumentasi",
              "Menambah query param opsional"
            ],
            "a": 1,
            "explain": "Breaking change → versi baru agar client lama tak rusak."
          },
          {
            "type": "mc",
            "q": "Sunset header memberi tahu:",
            "options": [
              "Kapan endpoint akan dimatikan",
              "Warna tema",
              "Waktu server",
              "Jumlah user"
            ],
            "a": 0,
            "explain": "Sunset: <tanggal> — tenggat migrasi bagi client."
          },
          {
            "type": "arrange",
            "q": "Susun strategi evolusi API yang aman:",
            "blocks": [
              "Rilis /v2 paralel",
              "Umumkan deprecation",
              "Beri masa migrasi",
              "Matikan /v1"
            ],
            "explain": "Versi baru dulu, migrasi, baru pensiunkan yang lama."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Versi & Evolusi), konsep atau sintaks yang berfungsi untuk menetapkan versi perilaku API berdasarkan tanggal rilis (mis. 2026-10-01) per akun adalah",
            "options": [
              "Charset UTF-8 Eksplisit",
              "ETag Strong vs Weak (W/)",
              "Date-Based Versioning (Stripe Style)",
              "JWT Claims Minimal"
            ],
            "a": 2,
            "explain": "Date-Based Versioning (Stripe Style) digunakan untuk menetapkan versi perilaku API berdasarkan tanggal rilis (mis. 2026-10-01) per akun."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Versi & Evolusi), konsep atau sintaks yang berfungsi untuk memilih versi representasi melalui media type kustom tanpa mengubah struktur URL adalah",
            "options": [
              "Scoped API Keys",
              "Timestamp Replay Protection",
              "CI Smoke Test Staging",
              "Header Versioning (Accept)"
            ],
            "a": 3,
            "explain": "Header Versioning (Accept) digunakan untuk memilih versi representasi melalui media type kustom tanpa mengubah struktur URL."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Versi & Evolusi), konsep atau sintaks yang berfungsi untuk menerjemahkan respons internal terbaru ke format versi lama secara terpusat adalah",
            "options": [
              "Version Compatibility Layer",
              "Fuzzing Input API",
              "Menghindari Chatty API",
              "Cursor + Sort Tie-Breaker"
            ],
            "a": 0,
            "explain": "Version Compatibility Layer digunakan untuk menerjemahkan respons internal terbaru ke format versi lama secara terpusat."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Versi & Evolusi), konsep atau sintaks yang berfungsi untuk melacak klien mana yang masih memanggil /v1 sebelum jadwal Sunset dijalankan adalah",
            "options": [
              "Surrogate-Control / CDN-Cache-Control",
              "Telemetry Pemakaian Versi Lama",
              "Saga Pattern (Orchestration/Choreography)",
              "Graceful Connection Draining"
            ],
            "a": 1,
            "explain": "Telemetry Pemakaian Versi Lama digunakan untuk melacak klien mana yang masih memanggil /v1 sebelum jadwal Sunset dijalankan."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Versi & Evolusi), konsep atau sintaks yang berfungsi untuk mengedukasi klien agar menangani nilai enum baru yang belum dikenal secara aman adalah",
            "options": [
              "Per-Plan Quota Tiers",
              "Canary Release + Error Budget",
              "Zero-Breaking Enum Evolution",
              "Distributed Trace Sampling"
            ],
            "a": 2,
            "explain": "Zero-Breaking Enum Evolution digunakan untuk mengedukasi klien agar menangani nilai enum baru yang belum dikenal secara aman."
          }
        ]
      },
      {
        "id": "rest-23",
        "level": "Advance",
        "title": "API Gateway & Service Composition",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada REST API (API Gateway & Service Composition), konsep atau sintaks yang berfungsi untuk menyusun respons REST khusus kebutuhan layar Web vs Mobile dari beberapa microservice adalah",
            "options": [
              "Abort on Unmount",
              "BFF (Backend for Frontend)",
              "CDN Edge Caching Public GET",
              "Version Compatibility Layer"
            ],
            "a": 1,
            "explain": "BFF (Backend for Frontend) digunakan untuk menyusun respons REST khusus kebutuhan layar Web vs Mobile dari beberapa microservice."
          },
          {
            "type": "mc",
            "q": "Pada REST API (API Gateway & Service Composition), konsep atau sintaks yang berfungsi untuk menggabungkan data paralel dari layanan profil, keranjang, dan promo dengan batas timeout ketat adalah",
            "options": [
              "Header Versioning (Accept)",
              "Traffic Shadowing",
              "Request Aggregation",
              "Blue-Green Switch"
            ],
            "a": 2,
            "explain": "Request Aggregation digunakan untuk menggabungkan data paralel dari layanan profil, keranjang, dan promo dengan batas timeout ketat."
          },
          {
            "type": "mc",
            "q": "Pada REST API (API Gateway & Service Composition), konsep atau sintaks yang berfungsi untuk memverifikasi JWT di gateway lalu meneruskan klaim identitas terpercaya ke layanan internal adalah",
            "options": [
              "Correlation ID Lintas Layanan",
              "SLI, SLO & Error Budget",
              "Immutable Audit Trail",
              "Centralized Auth Offloading"
            ],
            "a": 3,
            "explain": "Centralized Auth Offloading digunakan untuk memverifikasi JWT di gateway lalu meneruskan klaim identitas terpercaya ke layanan internal."
          },
          {
            "type": "mc",
            "q": "Pada REST API (API Gateway & Service Composition), konsep atau sintaks yang berfungsi untuk mengirim salinan trafik produksi ke implementasi REST baru tanpa memengaruhi respons user adalah",
            "options": [
              "Traffic Shadowing",
              "Field-Level Encryption",
              "Global Rate Limiting Sync",
              "Stateless + Cache + Pooling"
            ],
            "a": 0,
            "explain": "Traffic Shadowing digunakan untuk mengirim salinan trafik produksi ke implementasi REST baru tanpa memengaruhi respons user."
          },
          {
            "type": "mc",
            "q": "Pada REST API (API Gateway & Service Composition), konsep atau sintaks yang berfungsi untuk menerapkan batas kuota berbeda antara paket Free, Pro, dan Enterprise di gateway adalah",
            "options": [
              "Design-First OpenAPI Workflow",
              "Per-Plan Quota Tiers",
              "Security OWASP API + Least Privilege",
              "Resource Representation"
            ],
            "a": 1,
            "explain": "Per-Plan Quota Tiers digunakan untuk menerapkan batas kuota berbeda antara paket Free, Pro, dan Enterprise di gateway."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `BFF (Backend for Frontend)` dalam topik API Gateway & Service Composition (REST API)?",
            "options": [
              "400 untuk JSON rusak/sintaks salah, 422 untuk JSON valid tetapi melanggar aturan validasi bisnis",
              "menyusun respons REST khusus kebutuhan layar Web vs Mobile dari beberapa microservice",
              "memakai ETag pada header If-Match agar update gagal dengan 412 bila data sudah diubah orang lain",
              "tingkat REST paling umum di industri: resource URI + metode HTTP + status code tepat"
            ],
            "a": 1,
            "explain": "BFF (Backend for Frontend) berperan untuk menyusun respons REST khusus kebutuhan layar Web vs Mobile dari beberapa microservice."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Request Aggregation` dalam topik API Gateway & Service Composition (REST API)?",
            "options": [
              "menyertakan URL kanonik sumber daya pada setiap item koleksi",
              "dokumen kontrak utama yang menjadi acuan desain, mock server, dan pengujian otomatis",
              "menggabungkan data paralel dari layanan profil, keranjang, dan promo dengan batas timeout ketat",
              "memastikan setiap GET/PATCH/DELETE memverifikasi user berhak atas ID resource tersebut"
            ],
            "a": 2,
            "explain": "Request Aggregation berperan untuk menggabungkan data paralel dari layanan profil, keranjang, dan promo dengan batas timeout ketat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Centralized Auth Offloading` dalam topik API Gateway & Service Composition (REST API)?",
            "options": [
              "menolak field tak dikenal (whitelist) untuk mencegah Mass Assignment",
              "menyimpan referensi ringkas { authorId } di respons default agar payload tetap ringan",
              "memisahkan durasi cache di browser klien dari durasi cache di CDN bersama",
              "memverifikasi JWT di gateway lalu meneruskan klaim identitas terpercaya ke layanan internal"
            ],
            "a": 3,
            "explain": "Centralized Auth Offloading berperan untuk memverifikasi JWT di gateway lalu meneruskan klaim identitas terpercaya ke layanan internal."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Traffic Shadowing` dalam topik API Gateway & Service Composition (REST API)?",
            "options": [
              "mengirim salinan trafik produksi ke implementasi REST baru tanpa memengaruhi respons user",
              "membuat nilai ETag berbeda antara versi terkompresi dan versi format lain",
              "keunggulan cursor pagination agar item tidak muncul ganda saat data baru masuk",
              "mencatat setiap aksi administratif (DELETE/export) lengkap dengan aktor dan IP"
            ],
            "a": 0,
            "explain": "Traffic Shadowing berperan untuk mengirim salinan trafik produksi ke implementasi REST baru tanpa memengaruhi respons user."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Per-Plan Quota Tiers` dalam topik API Gateway & Service Composition (REST API)?",
            "options": [
              "mendukung dua kunci aktif bersamaan (lama & baru) selama masa transisi rotasi",
              "menerapkan batas kuota berbeda antara paket Free, Pro, dan Enterprise di gateway",
              "menonaktifkan endpoint webhook yang terus gagal berhari-hari disertai notifikasi email",
              "memperbarui tampilan seketika sebelum respons PATCH tiba dan rollback otomatis bila gagal"
            ],
            "a": 1,
            "explain": "Per-Plan Quota Tiers berperan untuk menerapkan batas kuota berbeda antara paket Free, Pro, dan Enterprise di gateway."
          }
        ]
      },
      {
        "id": "rest-24",
        "level": "Advance",
        "title": "Distributed Transactions & Saga di REST",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada REST API (Distributed Transactions & Saga di REST), konsep atau sintaks yang berfungsi untuk mengelola transaksi lintas beberapa layanan REST lewat rangkaian langkah lokal dan kompensasi adalah",
            "options": [
              "Saga Pattern (Orchestration/Choreography)",
              "Contract Compatibility Check",
              "GDPR Right to Erasure API",
              "Regional Circuit Isolation"
            ],
            "a": 0,
            "explain": "Saga Pattern (Orchestration/Choreography) digunakan untuk mengelola transaksi lintas beberapa layanan REST lewat rangkaian langkah lokal dan kompensasi."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Distributed Transactions & Saga di REST), konsep atau sintaks yang berfungsi untuk endpoint pembatalan (mis. refund/rilis stok) bila langkah lanjutan dalam saga gagal adalah",
            "options": [
              "Conflict Resolution Strategy",
              "Compensating Action",
              "Deprecation Communication",
              "Idempotency + ETag Concurrency"
            ],
            "a": 1,
            "explain": "Compensating Action digunakan untuk endpoint pembatalan (mis. refund/rilis stok) bila langkah lanjutan dalam saga gagal."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Distributed Transactions & Saga di REST), konsep atau sintaks yang berfungsi untuk menulis data dan event ke database yang sama secara atomik sebelum dikirim ke broker pesan adalah",
            "options": [
              "Resource URI + Metode + Status Tepat",
              "Cacheable Responses",
              "Transactional Outbox Pattern",
              "Action Endpoint Terkendali"
            ],
            "a": 2,
            "explain": "Transactional Outbox Pattern digunakan untuk menulis data dan event ke database yang sama secara atomik sebelum dikirim ke broker pesan."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Distributed Transactions & Saga di REST), konsep atau sintaks yang berfungsi untuk menampilkan status \"Sedang diproses\" sembari menyinkronkan pembaruan akhir ke pengguna adalah",
            "options": [
              "Hindari Trailing Slash Ganda",
              "Query Filter (?status=aktif)",
              "Konsistensi Kasus Nama",
              "Eventual Consistency UX"
            ],
            "a": 3,
            "explain": "Eventual Consistency UX digunakan untuk menampilkan status \"Sedang diproses\" sembari menyinkronkan pembaruan akhir ke pengguna."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Distributed Transactions & Saga di REST), konsep atau sintaks yang berfungsi untuk melacak satu alur saga end-to-end melintasi seluruh log microservice adalah",
            "options": [
              "Correlation ID Lintas Layanan",
              "ISO-8601 & Satuan Eksplisit",
              "415 Unsupported Media Type",
              "HATEOAS"
            ],
            "a": 0,
            "explain": "Correlation ID Lintas Layanan digunakan untuk melacak satu alur saga end-to-end melintasi seluruh log microservice."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Saga Pattern (Orchestration/Choreography)` dalam topik Distributed Transactions & Saga di REST (REST API)?",
            "options": [
              "mengelola transaksi lintas beberapa layanan REST lewat rangkaian langkah lokal dan kompensasi",
              "memuat relasi terkait dalam satu respons untuk mengurangi jumlah round-trip HTTP",
              "menetapkan nama berkas unduhan yang aman saat endpoint mengembalikan dokumen",
              "mengodekan penanda posisi paginasi agar klien tidak bergantung pada struktur internal ID/tanggal"
            ],
            "a": 0,
            "explain": "Saga Pattern (Orchestration/Choreography) berperan untuk mengelola transaksi lintas beberapa layanan REST lewat rangkaian langkah lokal dan kompensasi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Compensating Action` dalam topik Distributed Transactions & Saga di REST (REST API)?",
            "options": [
              "ETag kuat menuntut kesamaan byte persis, sedangkan weak ETag cukup setara secara semantik",
              "endpoint pembatalan (mis. refund/rilis stok) bila langkah lanjutan dalam saga gagal",
              "hanya menyimpan sub, exp, dan role ringkas di payload JWT tanpa data pribadi sensitif",
              "menampilkan riwayat kode status dan tombol kirim ulang manual bagi developer"
            ],
            "a": 1,
            "explain": "Compensating Action berperan untuk endpoint pembatalan (mis. refund/rilis stok) bila langkah lanjutan dalam saga gagal."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Transactional Outbox Pattern` dalam topik Distributed Transactions & Saga di REST (REST API)?",
            "options": [
              "menolak webhook yang timestamp-nya lebih tua dari 5 menit untuk mencegah replay attack",
              "memverifikasi seluruh alur CRUD inti segera setelah rilis ke lingkungan staging",
              "menulis data dan event ke database yang sama secara atomik sebelum dikirim ke broker pesan",
              "mengirim banyak request paralel di atas satu koneksi TCP tanpa head-of-line blocking HTTP/1.1"
            ],
            "a": 2,
            "explain": "Transactional Outbox Pattern berperan untuk menulis data dan event ke database yang sama secara atomik sebelum dikirim ke broker pesan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Eventual Consistency UX` dalam topik Distributed Transactions & Saga di REST (REST API)?",
            "options": [
              "merancang endpoint agregasi ringkas agar satu halaman tidak butuh 20 panggilan terpisah",
              "menambahkan id sebagai kolom urutan kedua agar cursor tetap deterministik saat timestamp sama",
              "mengedukasi klien agar menangani nilai enum baru yang belum dikenal secara aman",
              "menampilkan status \"Sedang diproses\" sembari menyinkronkan pembaruan akhir ke pengguna"
            ],
            "a": 3,
            "explain": "Eventual Consistency UX berperan untuk menampilkan status \"Sedang diproses\" sembari menyinkronkan pembaruan akhir ke pengguna."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Correlation ID Lintas Layanan` dalam topik Distributed Transactions & Saga di REST (REST API)?",
            "options": [
              "melacak satu alur saga end-to-end melintasi seluruh log microservice",
              "melacak klien mana yang masih memanggil /v1 sebelum jadwal Sunset dijalankan",
              "mengelola transaksi lintas beberapa layanan REST lewat rangkaian langkah lokal dan kompensasi",
              "menyelesaikan request HTTP aktif sebelum mematikan instance server lama"
            ],
            "a": 0,
            "explain": "Correlation ID Lintas Layanan berperan untuk melacak satu alur saga end-to-end melintasi seluruh log microservice."
          }
        ]
      },
      {
        "id": "rest-25",
        "level": "Advance",
        "title": "Zero-Downtime REST Deployment",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada REST API (Zero-Downtime REST Deployment), konsep atau sintaks yang berfungsi untuk memindahkan trafik gateway ke versi baru setelah lolos smoke test dengan rollback instan adalah",
            "options": [
              "Uniform Interface",
              "Kebab-Case URL (/order-items)",
              "DELETE /items/:id → 204",
              "Blue-Green Switch"
            ],
            "a": 3,
            "explain": "Blue-Green Switch digunakan untuk memindahkan trafik gateway ke versi baru setelah lolos smoke test dengan rollback instan."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Zero-Downtime REST Deployment), konsep atau sintaks yang berfungsi untuk membuka 5% lalu 25% trafik ke versi baru sembari memantau rasio 5xx dan latensi p99 adalah",
            "options": [
              "Canary Release + Error Budget",
              "PATCH /items/:id",
              "Konsistensi Struktur Koleksi",
              "405 Method Not Allowed"
            ],
            "a": 0,
            "explain": "Canary Release + Error Budget digunakan untuk membuka 5% lalu 25% trafik ke versi baru sembari memantau rasio 5xx dan latensi p99."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Zero-Downtime REST Deployment), konsep atau sintaks yang berfungsi untuk menyelesaikan request HTTP aktif sebelum mematikan instance server lama adalah",
            "options": [
              "404 Not Found vs 410 Gone",
              "Graceful Connection Draining",
              "Atomic Batch Operations",
              "202 Accepted + Status URL"
            ],
            "a": 1,
            "explain": "Graceful Connection Draining digunakan untuk menyelesaikan request HTTP aktif sebelum mematikan instance server lama."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Zero-Downtime REST Deployment), konsep atau sintaks yang berfungsi untuk merilis kode endpoint baru dalam keadaan nonaktif lalu menyalakannya bertahap adalah",
            "options": [
              "Pragmatic REST (Richardson Level 2)",
              "API Style Guide (Spectral)",
              "Feature Flagged Endpoints",
              "Rate Limit Headers"
            ],
            "a": 2,
            "explain": "Feature Flagged Endpoints digunakan untuk merilis kode endpoint baru dalam keadaan nonaktif lalu menyalakannya bertahap."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Zero-Downtime REST Deployment), konsep atau sintaks yang berfungsi untuk memastikan versi lama dan baru dapat berbicara dengan skema database yang sama adalah",
            "options": [
              "Object Ownership Check",
              "Consistent Relation Naming",
              "Conditional GET (If-Modified-Since)",
              "Contract Compatibility Check"
            ],
            "a": 3,
            "explain": "Contract Compatibility Check digunakan untuk memastikan versi lama dan baru dapat berbicara dengan skema database yang sama."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Blue-Green Switch` dalam topik Zero-Downtime REST Deployment (REST API)?",
            "options": [
              "memverifikasi akses Guest, User biasa, dan Admin pada setiap endpoint kritis",
              "menerjemahkan kode status 401/403/429/500 menjadi pesan ramah tindakan bagi pengguna",
              "mengatur TTL CDN lebih lama daripada max-age browser",
              "memindahkan trafik gateway ke versi baru setelah lolos smoke test dengan rollback instan"
            ],
            "a": 3,
            "explain": "Blue-Green Switch berperan untuk memindahkan trafik gateway ke versi baru setelah lolos smoke test dengan rollback instan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Canary Release + Error Budget` dalam topik Zero-Downtime REST Deployment (REST API)?",
            "options": [
              "membuka 5% lalu 25% trafik ke versi baru sembari memantau rasio 5xx dan latensi p99",
              "melayani katalog publik dari edge terdekat dengan Cache-Tag untuk purge selektif",
              "menerjemahkan respons internal terbaru ke format versi lama secara terpusat",
              "menerapkan batas kuota berbeda antara paket Free, Pro, dan Enterprise di gateway"
            ],
            "a": 0,
            "explain": "Canary Release + Error Budget berperan untuk membuka 5% lalu 25% trafik ke versi baru sembari memantau rasio 5xx dan latensi p99."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Graceful Connection Draining` dalam topik Zero-Downtime REST Deployment (REST API)?",
            "options": [
              "mengirim salinan trafik produksi ke implementasi REST baru tanpa memengaruhi respons user",
              "menyelesaikan request HTTP aktif sebelum mematikan instance server lama",
              "memindahkan trafik gateway ke versi baru setelah lolos smoke test dengan rollback instan",
              "menjalankan pengecekan endpoint kritis setiap menit dari berbagai wilayah geografis"
            ],
            "a": 1,
            "explain": "Graceful Connection Draining berperan untuk menyelesaikan request HTTP aktif sebelum mematikan instance server lama."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Feature Flagged Endpoints` dalam topik Zero-Downtime REST Deployment (REST API)?",
            "options": [
              "menetapkan target ketersediaan terukur (mis. 99.9% request < 300ms) sebagai panduan rilis",
              "menyimpan log catatan akses dan modifikasi data penting secara anti-ubah",
              "merilis kode endpoint baru dalam keadaan nonaktif lalu menyalakannya bertahap",
              "menghitung jumlah panggilan endpoint sah secara akurat untuk penagihan berbasis pemakaian"
            ],
            "a": 2,
            "explain": "Feature Flagged Endpoints berperan untuk merilis kode endpoint baru dalam keadaan nonaktif lalu menyalakannya bertahap."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Contract Compatibility Check` dalam topik Zero-Downtime REST Deployment (REST API)?",
            "options": [
              "menyelaraskan kuota pengguna lintas wilayah memakai replikasi counter berlatensi rendah",
              "tiga pilar skalabilitas horizontal layanan REST di bawah trafik tinggi",
              "memberikan latensi rendah dan hasil stabil pada koleksi data berukuran besar",
              "memastikan versi lama dan baru dapat berbicara dengan skema database yang sama"
            ],
            "a": 3,
            "explain": "Contract Compatibility Check berperan untuk memastikan versi lama dan baru dapat berbicara dengan skema database yang sama."
          }
        ]
      },
      {
        "id": "rest-26",
        "level": "Advance",
        "title": "Observabilitas & SLA REST Produksi",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada REST API (Observabilitas & SLA REST Produksi), konsep atau sintaks yang berfungsi untuk mengukur pengalaman pengguna paling lambat karena rata-rata sering menyembunyikan masalah adalah",
            "options": [
              "PUT & DELETE Idempoten",
              "Self Link",
              "p95 & p99 Latency Tracking",
              "OpenAPI 3.1 Spec"
            ],
            "a": 2,
            "explain": "p95 & p99 Latency Tracking digunakan untuk mengukur pengalaman pengguna paling lambat karena rata-rata sering menyembunyikan masalah."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Observabilitas & SLA REST Produksi), konsep atau sintaks yang berfungsi untuk menetapkan target ketersediaan terukur (mis. 99.9% request < 300ms) sebagai panduan rilis adalah",
            "options": [
              "Webhook Callback Completion",
              "Strict Input Validation",
              "Resource Referensi via ID",
              "SLI, SLO & Error Budget"
            ],
            "a": 3,
            "explain": "SLI, SLO & Error Budget digunakan untuk menetapkan target ketersediaan terukur (mis. 99.9% request < 300ms) sebagai panduan rilis."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Observabilitas & SLA REST Produksi), konsep atau sintaks yang berfungsi untuk menjalankan pengecekan endpoint kritis setiap menit dari berbagai wilayah geografis adalah",
            "options": [
              "Synthetic API Monitoring",
              "Hindari Over-Nesting",
              "ETag per Representation",
              "Stabil terhadap Insert Baru"
            ],
            "a": 0,
            "explain": "Synthetic API Monitoring digunakan untuk menjalankan pengecekan endpoint kritis setiap menit dari berbagai wilayah geografis."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Observabilitas & SLA REST Produksi), konsep atau sintaks yang berfungsi untuk merekam 100% trace error 5xx dan sampel persentase kecil untuk trafik sukses tinggi adalah",
            "options": [
              "Opaque Base64 Cursor",
              "Distributed Trace Sampling",
              "Key Rotation Tanpa Downtime",
              "Automatic Disable on Failure"
            ],
            "a": 1,
            "explain": "Distributed Trace Sampling digunakan untuk merekam 100% trace error 5xx dan sampel persentase kecil untuk trafik sukses tinggi."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Observabilitas & SLA REST Produksi), konsep atau sintaks yang berfungsi untuk menghubungkan setiap alarm gangguan dengan langkah diagnosa dan mitigasi yang jelas adalah",
            "options": [
              "Webhook Delivery Logs UI",
              "TanStack Query / SWR",
              "Actionable Runbook Alerts",
              "Keep-Alive Connections"
            ],
            "a": 2,
            "explain": "Actionable Runbook Alerts digunakan untuk menghubungkan setiap alarm gangguan dengan langkah diagnosa dan mitigasi yang jelas."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `p95 & p99 Latency Tracking` dalam topik Observabilitas & SLA REST Produksi (REST API)?",
            "options": [
              "menampilkan status \"Sedang diproses\" sembari menyinkronkan pembaruan akhir ke pengguna",
              "mengenkripsi kolom super sensitif (seperti NIK/token) di lapisan aplikasi sebelum disimpan",
              "mengukur pengalaman pengguna paling lambat karena rata-rata sering menyembunyikan masalah",
              "menyelaraskan kuota pengguna lintas wilayah memakai replikasi counter berlatensi rendah"
            ],
            "a": 2,
            "explain": "p95 & p99 Latency Tracking berperan untuk mengukur pengalaman pengguna paling lambat karena rata-rata sering menyembunyikan masalah."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `SLI, SLO & Error Budget` dalam topik Observabilitas & SLA REST Produksi (REST API)?",
            "options": [
              "menyediakan mekanisme penghapusan atau anonimisasi data pengguna secara konsisten lintas layanan",
              "mencegah gangguan di satu wilayah cloud menjalar ke wilayah global lainnya",
              "menyelaraskan desain endpoint bersama lintas tim sebelum satu baris kode ditulis",
              "menetapkan target ketersediaan terukur (mis. 99.9% request < 300ms) sebagai panduan rilis"
            ],
            "a": 3,
            "explain": "SLI, SLO & Error Budget berperan untuk menetapkan target ketersediaan terukur (mis. 99.9% request < 300ms) sebagai panduan rilis."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Synthetic API Monitoring` dalam topik Observabilitas & SLA REST Produksi (REST API)?",
            "options": [
              "menjalankan pengecekan endpoint kritis setiap menit dari berbagai wilayah geografis",
              "mengirim pemberitahuan proaktif dan header Sunset jauh hari sebelum perubahan mayor",
              "menjamin keandalan mutasi data dan mencegah timpaan edit tak sengaja",
              "klien tidak perlu tahu apakah berbicara langsung ke origin atau melalui proxy/CDN/gateway"
            ],
            "a": 0,
            "explain": "Synthetic API Monitoring berperan untuk menjalankan pengecekan endpoint kritis setiap menit dari berbagai wilayah geografis."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Distributed Trace Sampling` dalam topik Observabilitas & SLA REST Produksi (REST API)?",
            "options": [
              "setiap respons secara eksplisit menandai apakah boleh disimpan di cache klien/CDN",
              "merekam 100% trace error 5xx dan sampel persentase kecil untuk trafik sukses tinggi",
              "memakai POST /orders/12/cancel untuk aksi transisi state yang bukan CRUD biasa",
              "menyaring angka atau rentang tanggal memakai parameter eksplisit"
            ],
            "a": 1,
            "explain": "Distributed Trace Sampling berperan untuk merekam 100% trace error 5xx dan sampel persentase kecil untuk trafik sukses tinggi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Actionable Runbook Alerts` dalam topik Observabilitas & SLA REST Produksi (REST API)?",
            "options": [
              "menyaring koleksi berdasarkan satu atau beberapa atribut sumber daya",
              "memilih satu gaya (camelCase atau snake_case) di seluruh endpoint aplikasi",
              "menghubungkan setiap alarm gangguan dengan langkah diagnosa dan mitigasi yang jelas",
              "mengembalikan struktur error konsisten { type, title, status, detail, errors }"
            ],
            "a": 2,
            "explain": "Actionable Runbook Alerts berperan untuk menghubungkan setiap alarm gangguan dengan langkah diagnosa dan mitigasi yang jelas."
          }
        ]
      },
      {
        "id": "rest-27",
        "level": "Advance",
        "title": "Compliance, Privasi & Audit REST",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada REST API (Compliance, Privasi & Audit REST), konsep atau sintaks yang berfungsi untuk hanya mengembalikan data pribadi yang benar-benar diperlukan oleh layar atau peran peminta adalah",
            "options": [
              "Charset UTF-8 Eksplisit",
              "Data Minimization",
              "ETag Strong vs Weak (W/)",
              "JWT Claims Minimal"
            ],
            "a": 1,
            "explain": "Data Minimization digunakan untuk hanya mengembalikan data pribadi yang benar-benar diperlukan oleh layar atau peran peminta."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Compliance, Privasi & Audit REST), konsep atau sintaks yang berfungsi untuk menyediakan mekanisme penghapusan atau anonimisasi data pengguna secara konsisten lintas layanan adalah",
            "options": [
              "Scoped API Keys",
              "Timestamp Replay Protection",
              "GDPR Right to Erasure API",
              "CI Smoke Test Staging"
            ],
            "a": 2,
            "explain": "GDPR Right to Erasure API digunakan untuk menyediakan mekanisme penghapusan atau anonimisasi data pengguna secara konsisten lintas layanan."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Compliance, Privasi & Audit REST), konsep atau sintaks yang berfungsi untuk mengenkripsi kolom super sensitif (seperti NIK/token) di lapisan aplikasi sebelum disimpan adalah",
            "options": [
              "Fuzzing Input API",
              "Menghindari Chatty API",
              "Cursor + Sort Tie-Breaker",
              "Field-Level Encryption"
            ],
            "a": 3,
            "explain": "Field-Level Encryption digunakan untuk mengenkripsi kolom super sensitif (seperti NIK/token) di lapisan aplikasi sebelum disimpan."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Compliance, Privasi & Audit REST), konsep atau sintaks yang berfungsi untuk menyimpan log catatan akses dan modifikasi data penting secara anti-ubah adalah",
            "options": [
              "Immutable Audit Trail",
              "Surrogate-Control / CDN-Cache-Control",
              "Telemetry Pemakaian Versi Lama",
              "Saga Pattern (Orchestration/Choreography)"
            ],
            "a": 0,
            "explain": "Immutable Audit Trail digunakan untuk menyimpan log catatan akses dan modifikasi data penting secara anti-ubah."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Compliance, Privasi & Audit REST), konsep atau sintaks yang berfungsi untuk mencegah penyerang menebak daftar email/ID pengguna melalui respons seragam dan batas laju adalah",
            "options": [
              "Per-Plan Quota Tiers",
              "Rate Limit Anti-Enumeration",
              "Canary Release + Error Budget",
              "Distributed Trace Sampling"
            ],
            "a": 1,
            "explain": "Rate Limit Anti-Enumeration digunakan untuk mencegah penyerang menebak daftar email/ID pengguna melalui respons seragam dan batas laju."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Data Minimization` dalam topik Compliance, Privasi & Audit REST (REST API)?",
            "options": [
              "mengutamakan perubahan aditif, deprecation sopan, dan kontrak teruji otomatis",
              "hanya mengembalikan data pribadi yang benar-benar diperlukan oleh layar atau peran peminta",
              "server tidak menyimpan sesi klien di memori sehingga mudah diskalakan horizontal",
              "menjaga satu format kanonik URL tanpa campuran /users dan /users/"
            ],
            "a": 1,
            "explain": "Data Minimization berperan untuk hanya mengembalikan data pribadi yang benar-benar diperlukan oleh layar atau peran peminta."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `GDPR Right to Erasure API` dalam topik Compliance, Privasi & Audit REST (REST API)?",
            "options": [
              "memakai huruf kecil dipisah tanda hubung agar ramah URL dan konsisten",
              "menghapus sumber daya secara idempoten dan membalas 204 No Content",
              "menyediakan mekanisme penghapusan atau anonimisasi data pengguna secara konsisten lintas layanan",
              "menamai field jelas seperti duration_ms atau price_cents untuk menghindari salah tafsir"
            ],
            "a": 2,
            "explain": "GDPR Right to Erasure API berperan untuk menyediakan mekanisme penghapusan atau anonimisasi data pengguna secara konsisten lintas layanan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Field-Level Encryption` dalam topik Compliance, Privasi & Audit REST (REST API)?",
            "options": [
              "mengembalikan objek { data: [...], pagination: {...} } agar mudah diperluas",
              "menolak metode HTTP yang tidak didukung pada endpoint disertai header Allow",
              "hanya mengulang otomatis metode idempoten atau POST yang dilengkapi Idempotency-Key",
              "mengenkripsi kolom super sensitif (seperti NIK/token) di lapisan aplikasi sebelum disimpan"
            ],
            "a": 3,
            "explain": "Field-Level Encryption berperan untuk mengenkripsi kolom super sensitif (seperti NIK/token) di lapisan aplikasi sebelum disimpan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Immutable Audit Trail` dalam topik Compliance, Privasi & Audit REST (REST API)?",
            "options": [
              "menyimpan log catatan akses dan modifikasi data penting secara anti-ubah",
              "menangani operasi bulk secara transaksional atau melaporkan status per item (207 Multi-Status)",
              "pola standar operasi panjang (ekspor/import) yang mengembalikan tautan pemantauan progres",
              "memungkinkan tim frontend mulai bekerja paralel sebelum implementasi backend tuntas"
            ],
            "a": 0,
            "explain": "Immutable Audit Trail berperan untuk menyimpan log catatan akses dan modifikasi data penting secara anti-ubah."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Rate Limit Anti-Enumeration` dalam topik Compliance, Privasi & Audit REST (REST API)?",
            "options": [
              "linter otomatis untuk menegakkan konvensi penamaan, pagination, dan format error tim",
              "mencegah penyerang menebak daftar email/ID pengguna melalui respons seragam dan batas laju",
              "mengirim X-RateLimit-Limit dan X-RateLimit-Remaining agar klien bisa mengatur laju panggilan",
              "melayani format JSON, CSV, atau PDF dari endpoint yang sama sesuai header Accept klien"
            ],
            "a": 1,
            "explain": "Rate Limit Anti-Enumeration berperan untuk mencegah penyerang menebak daftar email/ID pengguna melalui respons seragam dan batas laju."
          }
        ]
      },
      {
        "id": "rest-28",
        "level": "Advance",
        "title": "Multi-Region Active-Active REST",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada REST API (Multi-Region Active-Active REST), konsep atau sintaks yang berfungsi untuk mengarahkan klien otomatis ke cluster REST regional terdekat demi latensi minimal adalah",
            "options": [
              "Geo-DNS / Anycast Routing",
              "Abort on Unmount",
              "CDN Edge Caching Public GET",
              "Version Compatibility Layer"
            ],
            "a": 0,
            "explain": "Geo-DNS / Anycast Routing digunakan untuk mengarahkan klien otomatis ke cluster REST regional terdekat demi latensi minimal."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Multi-Region Active-Active REST), konsep atau sintaks yang berfungsi untuk melayani pembacaan dari replika lokal dan merutekan tulis ke region pemilik data adalah",
            "options": [
              "Header Versioning (Accept)",
              "Local Read + Regional Write",
              "Traffic Shadowing",
              "Blue-Green Switch"
            ],
            "a": 1,
            "explain": "Local Read + Regional Write digunakan untuk melayani pembacaan dari replika lokal dan merutekan tulis ke region pemilik data."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Multi-Region Active-Active REST), konsep atau sintaks yang berfungsi untuk menetapkan aturan penentuan pemenang bila dua region menerima update bersamaan adalah",
            "options": [
              "Correlation ID Lintas Layanan",
              "SLI, SLO & Error Budget",
              "Conflict Resolution Strategy",
              "Immutable Audit Trail"
            ],
            "a": 2,
            "explain": "Conflict Resolution Strategy digunakan untuk menetapkan aturan penentuan pemenang bila dua region menerima update bersamaan."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Multi-Region Active-Active REST), konsep atau sintaks yang berfungsi untuk mencegah gangguan di satu wilayah cloud menjalar ke wilayah global lainnya adalah",
            "options": [
              "Field-Level Encryption",
              "Global Rate Limiting Sync",
              "Stateless + Cache + Pooling",
              "Regional Circuit Isolation"
            ],
            "a": 3,
            "explain": "Regional Circuit Isolation digunakan untuk mencegah gangguan di satu wilayah cloud menjalar ke wilayah global lainnya."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Multi-Region Active-Active REST), konsep atau sintaks yang berfungsi untuk menyelaraskan kuota pengguna lintas wilayah memakai replikasi counter berlatensi rendah adalah",
            "options": [
              "Global Rate Limiting Sync",
              "Design-First OpenAPI Workflow",
              "Security OWASP API + Least Privilege",
              "Resource Representation"
            ],
            "a": 0,
            "explain": "Global Rate Limiting Sync digunakan untuk menyelaraskan kuota pengguna lintas wilayah memakai replikasi counter berlatensi rendah."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Geo-DNS / Anycast Routing` dalam topik Multi-Region Active-Active REST (REST API)?",
            "options": [
              "mengarahkan klien otomatis ke cluster REST regional terdekat demi latensi minimal",
              "400 untuk JSON rusak/sintaks salah, 422 untuk JSON valid tetapi melanggar aturan validasi bisnis",
              "memakai ETag pada header If-Match agar update gagal dengan 412 bila data sudah diubah orang lain",
              "tingkat REST paling umum di industri: resource URI + metode HTTP + status code tepat"
            ],
            "a": 0,
            "explain": "Geo-DNS / Anycast Routing berperan untuk mengarahkan klien otomatis ke cluster REST regional terdekat demi latensi minimal."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Local Read + Regional Write` dalam topik Multi-Region Active-Active REST (REST API)?",
            "options": [
              "menyertakan URL kanonik sumber daya pada setiap item koleksi",
              "melayani pembacaan dari replika lokal dan merutekan tulis ke region pemilik data",
              "dokumen kontrak utama yang menjadi acuan desain, mock server, dan pengujian otomatis",
              "memastikan setiap GET/PATCH/DELETE memverifikasi user berhak atas ID resource tersebut"
            ],
            "a": 1,
            "explain": "Local Read + Regional Write berperan untuk melayani pembacaan dari replika lokal dan merutekan tulis ke region pemilik data."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Conflict Resolution Strategy` dalam topik Multi-Region Active-Active REST (REST API)?",
            "options": [
              "menolak field tak dikenal (whitelist) untuk mencegah Mass Assignment",
              "menyimpan referensi ringkas { authorId } di respons default agar payload tetap ringan",
              "menetapkan aturan penentuan pemenang bila dua region menerima update bersamaan",
              "memisahkan durasi cache di browser klien dari durasi cache di CDN bersama"
            ],
            "a": 2,
            "explain": "Conflict Resolution Strategy berperan untuk menetapkan aturan penentuan pemenang bila dua region menerima update bersamaan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Regional Circuit Isolation` dalam topik Multi-Region Active-Active REST (REST API)?",
            "options": [
              "membuat nilai ETag berbeda antara versi terkompresi dan versi format lain",
              "keunggulan cursor pagination agar item tidak muncul ganda saat data baru masuk",
              "mencatat setiap aksi administratif (DELETE/export) lengkap dengan aktor dan IP",
              "mencegah gangguan di satu wilayah cloud menjalar ke wilayah global lainnya"
            ],
            "a": 3,
            "explain": "Regional Circuit Isolation berperan untuk mencegah gangguan di satu wilayah cloud menjalar ke wilayah global lainnya."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Global Rate Limiting Sync` dalam topik Multi-Region Active-Active REST (REST API)?",
            "options": [
              "menyelaraskan kuota pengguna lintas wilayah memakai replikasi counter berlatensi rendah",
              "mendukung dua kunci aktif bersamaan (lama & baru) selama masa transisi rotasi",
              "menonaktifkan endpoint webhook yang terus gagal berhari-hari disertai notifikasi email",
              "memperbarui tampilan seketika sebelum respons PATCH tiba dan rollback otomatis bila gagal"
            ],
            "a": 0,
            "explain": "Global Rate Limiting Sync berperan untuk menyelaraskan kuota pengguna lintas wilayah memakai replikasi counter berlatensi rendah."
          }
        ]
      },
      {
        "id": "rest-29",
        "level": "Advance",
        "title": "API Monetization & Partner Ecosystem",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada REST API (API Monetization & Partner Ecosystem), konsep atau sintaks yang berfungsi untuk menghitung jumlah panggilan endpoint sah secara akurat untuk penagihan berbasis pemakaian adalah",
            "options": [
              "Contract Compatibility Check",
              "GDPR Right to Erasure API",
              "Regional Circuit Isolation",
              "Metered Usage Billing"
            ],
            "a": 3,
            "explain": "Metered Usage Billing digunakan untuk menghitung jumlah panggilan endpoint sah secara akurat untuk penagihan berbasis pemakaian."
          },
          {
            "type": "mc",
            "q": "Pada REST API (API Monetization & Partner Ecosystem), konsep atau sintaks yang berfungsi untuk memungkinkan mitra mendaftar, membuat sandbox key, dan menguji API secara mandiri adalah",
            "options": [
              "Developer Portal & Interactive Keys",
              "Conflict Resolution Strategy",
              "Deprecation Communication",
              "Idempotency + ETag Concurrency"
            ],
            "a": 0,
            "explain": "Developer Portal & Interactive Keys digunakan untuk memungkinkan mitra mendaftar, membuat sandbox key, dan menguji API secara mandiri."
          },
          {
            "type": "mc",
            "q": "Pada REST API (API Monetization & Partner Ecosystem), konsep atau sintaks yang berfungsi untuk mendukung rotasi rahasia webhook tanpa memutus integrasi mitra yang sedang berjalan adalah",
            "options": [
              "Resource URI + Metode + Status Tepat",
              "Webhook Signing Secret Rotation",
              "Cacheable Responses",
              "Action Endpoint Terkendali"
            ],
            "a": 1,
            "explain": "Webhook Signing Secret Rotation digunakan untuk mendukung rotasi rahasia webhook tanpa memutus integrasi mitra yang sedang berjalan."
          },
          {
            "type": "mc",
            "q": "Pada REST API (API Monetization & Partner Ecosystem), konsep atau sintaks yang berfungsi untuk menyediakan halaman status publik real-time untuk transparansi insiden dan jadwal perawatan adalah",
            "options": [
              "Hindari Trailing Slash Ganda",
              "Query Filter (?status=aktif)",
              "Partner SLA & Status Page",
              "Konsistensi Kasus Nama"
            ],
            "a": 2,
            "explain": "Partner SLA & Status Page digunakan untuk menyediakan halaman status publik real-time untuk transparansi insiden dan jadwal perawatan."
          },
          {
            "type": "mc",
            "q": "Pada REST API (API Monetization & Partner Ecosystem), konsep atau sintaks yang berfungsi untuk mengirim pemberitahuan proaktif dan header Sunset jauh hari sebelum perubahan mayor adalah",
            "options": [
              "ISO-8601 & Satuan Eksplisit",
              "415 Unsupported Media Type",
              "HATEOAS",
              "Deprecation Communication"
            ],
            "a": 3,
            "explain": "Deprecation Communication digunakan untuk mengirim pemberitahuan proaktif dan header Sunset jauh hari sebelum perubahan mayor."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Metered Usage Billing` dalam topik API Monetization & Partner Ecosystem (REST API)?",
            "options": [
              "memuat relasi terkait dalam satu respons untuk mengurangi jumlah round-trip HTTP",
              "menetapkan nama berkas unduhan yang aman saat endpoint mengembalikan dokumen",
              "mengodekan penanda posisi paginasi agar klien tidak bergantung pada struktur internal ID/tanggal",
              "menghitung jumlah panggilan endpoint sah secara akurat untuk penagihan berbasis pemakaian"
            ],
            "a": 3,
            "explain": "Metered Usage Billing berperan untuk menghitung jumlah panggilan endpoint sah secara akurat untuk penagihan berbasis pemakaian."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Developer Portal & Interactive Keys` dalam topik API Monetization & Partner Ecosystem (REST API)?",
            "options": [
              "memungkinkan mitra mendaftar, membuat sandbox key, dan menguji API secara mandiri",
              "ETag kuat menuntut kesamaan byte persis, sedangkan weak ETag cukup setara secara semantik",
              "hanya menyimpan sub, exp, dan role ringkas di payload JWT tanpa data pribadi sensitif",
              "menampilkan riwayat kode status dan tombol kirim ulang manual bagi developer"
            ],
            "a": 0,
            "explain": "Developer Portal & Interactive Keys berperan untuk memungkinkan mitra mendaftar, membuat sandbox key, dan menguji API secara mandiri."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Webhook Signing Secret Rotation` dalam topik API Monetization & Partner Ecosystem (REST API)?",
            "options": [
              "menolak webhook yang timestamp-nya lebih tua dari 5 menit untuk mencegah replay attack",
              "mendukung rotasi rahasia webhook tanpa memutus integrasi mitra yang sedang berjalan",
              "memverifikasi seluruh alur CRUD inti segera setelah rilis ke lingkungan staging",
              "mengirim banyak request paralel di atas satu koneksi TCP tanpa head-of-line blocking HTTP/1.1"
            ],
            "a": 1,
            "explain": "Webhook Signing Secret Rotation berperan untuk mendukung rotasi rahasia webhook tanpa memutus integrasi mitra yang sedang berjalan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Partner SLA & Status Page` dalam topik API Monetization & Partner Ecosystem (REST API)?",
            "options": [
              "merancang endpoint agregasi ringkas agar satu halaman tidak butuh 20 panggilan terpisah",
              "menambahkan id sebagai kolom urutan kedua agar cursor tetap deterministik saat timestamp sama",
              "menyediakan halaman status publik real-time untuk transparansi insiden dan jadwal perawatan",
              "mengedukasi klien agar menangani nilai enum baru yang belum dikenal secara aman"
            ],
            "a": 2,
            "explain": "Partner SLA & Status Page berperan untuk menyediakan halaman status publik real-time untuk transparansi insiden dan jadwal perawatan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Deprecation Communication` dalam topik API Monetization & Partner Ecosystem (REST API)?",
            "options": [
              "melacak klien mana yang masih memanggil /v1 sebelum jadwal Sunset dijalankan",
              "mengelola transaksi lintas beberapa layanan REST lewat rangkaian langkah lokal dan kompensasi",
              "menyelesaikan request HTTP aktif sebelum mematikan instance server lama",
              "mengirim pemberitahuan proaktif dan header Sunset jauh hari sebelum perubahan mayor"
            ],
            "a": 3,
            "explain": "Deprecation Communication berperan untuk mengirim pemberitahuan proaktif dan header Sunset jauh hari sebelum perubahan mayor."
          }
        ]
      },
      {
        "id": "rest-30",
        "level": "Advance",
        "title": "Review Arsitektur REST Skala Besar",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada REST API (Review Arsitektur REST Skala Besar), konsep atau sintaks yang berfungsi untuk menyelaraskan desain endpoint bersama lintas tim sebelum satu baris kode ditulis adalah",
            "options": [
              "Uniform Interface",
              "Kebab-Case URL (/order-items)",
              "Design-First OpenAPI Workflow",
              "DELETE /items/:id → 204"
            ],
            "a": 2,
            "explain": "Design-First OpenAPI Workflow digunakan untuk menyelaraskan desain endpoint bersama lintas tim sebelum satu baris kode ditulis."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Review Arsitektur REST Skala Besar), konsep atau sintaks yang berfungsi untuk tiga pilar skalabilitas horizontal layanan REST di bawah trafik tinggi adalah",
            "options": [
              "PATCH /items/:id",
              "Konsistensi Struktur Koleksi",
              "405 Method Not Allowed",
              "Stateless + Cache + Pooling"
            ],
            "a": 3,
            "explain": "Stateless + Cache + Pooling digunakan untuk tiga pilar skalabilitas horizontal layanan REST di bawah trafik tinggi."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Review Arsitektur REST Skala Besar), konsep atau sintaks yang berfungsi untuk menggabungkan WAF, rate limit, validasi skema, auth, dan otorisasi tingkat objek adalah",
            "options": [
              "Defense in Depth API",
              "404 Not Found vs 410 Gone",
              "Atomic Batch Operations",
              "202 Accepted + Status URL"
            ],
            "a": 0,
            "explain": "Defense in Depth API digunakan untuk menggabungkan WAF, rate limit, validasi skema, auth, dan otorisasi tingkat objek."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Review Arsitektur REST Skala Besar), konsep atau sintaks yang berfungsi untuk selalu memasang timeout, circuit breaker, dan retry ber-jitter pada panggilan eksternal adalah",
            "options": [
              "Pragmatic REST (Richardson Level 2)",
              "Resilient Downstream Calls",
              "API Style Guide (Spectral)",
              "Rate Limit Headers"
            ],
            "a": 1,
            "explain": "Resilient Downstream Calls digunakan untuk selalu memasang timeout, circuit breaker, dan retry ber-jitter pada panggilan eksternal."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Review Arsitektur REST Skala Besar), konsep atau sintaks yang berfungsi untuk mengutamakan perubahan aditif, deprecation sopan, dan kontrak teruji otomatis adalah",
            "options": [
              "Object Ownership Check",
              "Consistent Relation Naming",
              "Clean Evolution Without Breaking",
              "Conditional GET (If-Modified-Since)"
            ],
            "a": 2,
            "explain": "Clean Evolution Without Breaking digunakan untuk mengutamakan perubahan aditif, deprecation sopan, dan kontrak teruji otomatis."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Design-First OpenAPI Workflow` dalam topik Review Arsitektur REST Skala Besar (REST API)?",
            "options": [
              "memverifikasi akses Guest, User biasa, dan Admin pada setiap endpoint kritis",
              "menerjemahkan kode status 401/403/429/500 menjadi pesan ramah tindakan bagi pengguna",
              "menyelaraskan desain endpoint bersama lintas tim sebelum satu baris kode ditulis",
              "mengatur TTL CDN lebih lama daripada max-age browser"
            ],
            "a": 2,
            "explain": "Design-First OpenAPI Workflow berperan untuk menyelaraskan desain endpoint bersama lintas tim sebelum satu baris kode ditulis."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Stateless + Cache + Pooling` dalam topik Review Arsitektur REST Skala Besar (REST API)?",
            "options": [
              "melayani katalog publik dari edge terdekat dengan Cache-Tag untuk purge selektif",
              "menerjemahkan respons internal terbaru ke format versi lama secara terpusat",
              "menerapkan batas kuota berbeda antara paket Free, Pro, dan Enterprise di gateway",
              "tiga pilar skalabilitas horizontal layanan REST di bawah trafik tinggi"
            ],
            "a": 3,
            "explain": "Stateless + Cache + Pooling berperan untuk tiga pilar skalabilitas horizontal layanan REST di bawah trafik tinggi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Defense in Depth API` dalam topik Review Arsitektur REST Skala Besar (REST API)?",
            "options": [
              "menggabungkan WAF, rate limit, validasi skema, auth, dan otorisasi tingkat objek",
              "mengirim salinan trafik produksi ke implementasi REST baru tanpa memengaruhi respons user",
              "memindahkan trafik gateway ke versi baru setelah lolos smoke test dengan rollback instan",
              "menjalankan pengecekan endpoint kritis setiap menit dari berbagai wilayah geografis"
            ],
            "a": 0,
            "explain": "Defense in Depth API berperan untuk menggabungkan WAF, rate limit, validasi skema, auth, dan otorisasi tingkat objek."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Resilient Downstream Calls` dalam topik Review Arsitektur REST Skala Besar (REST API)?",
            "options": [
              "menetapkan target ketersediaan terukur (mis. 99.9% request < 300ms) sebagai panduan rilis",
              "selalu memasang timeout, circuit breaker, dan retry ber-jitter pada panggilan eksternal",
              "menyimpan log catatan akses dan modifikasi data penting secara anti-ubah",
              "menghitung jumlah panggilan endpoint sah secara akurat untuk penagihan berbasis pemakaian"
            ],
            "a": 1,
            "explain": "Resilient Downstream Calls berperan untuk selalu memasang timeout, circuit breaker, dan retry ber-jitter pada panggilan eksternal."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Clean Evolution Without Breaking` dalam topik Review Arsitektur REST Skala Besar (REST API)?",
            "options": [
              "menyelaraskan kuota pengguna lintas wilayah memakai replikasi counter berlatensi rendah",
              "tiga pilar skalabilitas horizontal layanan REST di bawah trafik tinggi",
              "mengutamakan perubahan aditif, deprecation sopan, dan kontrak teruji otomatis",
              "memberikan latensi rendah dan hasil stabil pada koleksi data berukuran besar"
            ],
            "a": 2,
            "explain": "Clean Evolution Without Breaking berperan untuk mengutamakan perubahan aditif, deprecation sopan, dan kontrak teruji otomatis."
          }
        ]
      },
      {
        "id": "rest-31",
        "level": "Advance",
        "title": "Master Review REST API",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada REST API (Master Review REST API), konsep atau sintaks yang berfungsi untuk inti arsitektur REST yang konsisten, mudah ditebak, dan ramah cache HTTP adalah",
            "options": [
              "PUT & DELETE Idempoten",
              "Resource URI + Metode + Status Tepat",
              "Self Link",
              "OpenAPI 3.1 Spec"
            ],
            "a": 1,
            "explain": "Resource URI + Metode + Status Tepat digunakan untuk inti arsitektur REST yang konsisten, mudah ditebak, dan ramah cache HTTP."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Master Review REST API), konsep atau sintaks yang berfungsi untuk menjamin keandalan mutasi data dan mencegah timpaan edit tak sengaja adalah",
            "options": [
              "Webhook Callback Completion",
              "Strict Input Validation",
              "Idempotency + ETag Concurrency",
              "Resource Referensi via ID"
            ],
            "a": 2,
            "explain": "Idempotency + ETag Concurrency digunakan untuk menjamin keandalan mutasi data dan mencegah timpaan edit tak sengaja."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Master Review REST API), konsep atau sintaks yang berfungsi untuk melindungi setiap endpoint dari BOLA, Mass Assignment, dan penyalahgunaan kuota adalah",
            "options": [
              "Hindari Over-Nesting",
              "ETag per Representation",
              "Stabil terhadap Insert Baru",
              "Security OWASP API + Least Privilege"
            ],
            "a": 3,
            "explain": "Security OWASP API + Least Privilege digunakan untuk melindungi setiap endpoint dari BOLA, Mass Assignment, dan penyalahgunaan kuota."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Master Review REST API), konsep atau sintaks yang berfungsi untuk memberikan latensi rendah dan hasil stabil pada koleksi data berukuran besar adalah",
            "options": [
              "Cursor Pagination + Edge Cache",
              "Opaque Base64 Cursor",
              "Key Rotation Tanpa Downtime",
              "Automatic Disable on Failure"
            ],
            "a": 0,
            "explain": "Cursor Pagination + Edge Cache digunakan untuk memberikan latensi rendah dan hasil stabil pada koleksi data berukuran besar."
          },
          {
            "type": "mc",
            "q": "Pada REST API (Master Review REST API), konsep atau sintaks yang berfungsi untuk menjaga kualitas kontrak, dokumentasi, dan keandalan layanan di produksi adalah",
            "options": [
              "Webhook Delivery Logs UI",
              "OpenAPI + Observabilitas RED",
              "TanStack Query / SWR",
              "Keep-Alive Connections"
            ],
            "a": 1,
            "explain": "OpenAPI + Observabilitas RED digunakan untuk menjaga kualitas kontrak, dokumentasi, dan keandalan layanan di produksi."
          }
        ]
      }
    ]
  }
];

export { CONTENT_TS };
