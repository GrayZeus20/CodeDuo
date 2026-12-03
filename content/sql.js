/* CodeDuo — blok konten: SQL · Database · API.
 * 3 topik (sql, db, api) × 31 pelajaran (10 Dasar, 10 Menengah, 11 Advance). Total 915 soal (305 per topik).
 * Engine di content.js (barrel) & app.js. Format tipe soal: mc | fill | code | preview | arrange.
 * ESM murni: dipakai Vite (browser) & Node (test).
 */
'use strict';

const CONTENT_SQL = [
  {
    "id": "sql",
    "name": "SQL",
    "icon": "🗄️",
    "color": "#336791",
    "desc": "Bahasa query database",
    "lessons": [
      {
        "id": "sql-1",
        "level": "Dasar",
        "title": "SELECT",
        "exercises": [
          {
            "type": "fill",
            "q": "Ambil semua kolom dari tabel users:",
            "code": "SELECT ___ FROM users;",
            "accept": [
              "*"
            ],
            "explain": "Asterisk = semua kolom."
          },
          {
            "type": "mc",
            "q": "SELECT * FROM products artinya:",
            "options": [
              "Ambil semua kolom semua baris products",
              "Ambil semua tabel",
              "Hapus data products",
              "Hitung jumlah products"
            ],
            "a": 0,
            "explain": "* = kolom, tanpa WHERE = semua baris."
          },
          {
            "type": "fill",
            "q": "Ambil hanya kolom name dan email:",
            "code": "SELECT name, email ___ users;",
            "accept": [
              "from"
            ],
            "explain": "FROM menentukan sumber tabel."
          },
          {
            "type": "arrange",
            "q": "Susun query SELECT sederhana:",
            "blocks": [
              "SELECT name",
              "FROM users"
            ],
            "explain": "SELECT dulu kolomnya, baru FROM tabelnya."
          },
          {
            "type": "mc",
            "q": "Kata kunci untuk memberi alias pada kolom di hasil query:",
            "options": [
              "AS",
              "NAME",
              "RENAME",
              "LABEL"
            ],
            "a": 0,
            "explain": "SELECT name AS nama FROM users;"
          },
          {
            "type": "mc",
            "q": "Perintah SQL untuk mengambil data dari tabel:",
            "options": [
              "SELECT",
              "GET",
              "FETCH",
              "PULL"
            ],
            "a": 0,
            "explain": "SELECT adalah perintah dasar DQL untuk mengambil data."
          },
          {
            "type": "fill",
            "q": "Ambil semua kolom dari tabel users:\nSELECT * ___ users;",
            "code": "SELECT * ___ users;",
            "accept": [
              "FROM",
              "from"
            ],
            "explain": "FROM menentukan tabel sumber data."
          },
          {
            "type": "arrange",
            "q": "Susun query ambil semua data produk:",
            "blocks": [
              "SELECT *",
              "FROM produk;"
            ],
            "explain": "SELECT * FROM produk;."
          },
          {
            "type": "mc",
            "q": "Simbol bintang (*) pada klausa SELECT * melambangkan:",
            "options": [
              "Semua kolom pada tabel",
              "Hanya kolom pertama",
              "Semua baris",
              "Tabel kosong"
            ],
            "a": 0,
            "explain": "* mewakili seluruh kolom yang ada pada tabel."
          },
          {
            "type": "fill",
            "q": "Filter baris dengan kondisi nilai:\nSELECT * FROM user ___ umur > 18;",
            "code": "SELECT * FROM user ___ umur > 18;",
            "accept": [
              "WHERE",
              "where"
            ],
            "explain": "WHERE menyaring baris berdasarkan kondisi."
          }
        ]
      },
      {
        "id": "sql-2",
        "level": "Dasar",
        "title": "WHERE & ORDER BY",
        "exercises": [
          {
            "type": "fill",
            "q": "Ambil user dengan umur > 18:",
            "code": "SELECT * FROM users ___ age > 18;",
            "accept": [
              "where"
            ],
            "explain": "WHERE = filter baris."
          },
          {
            "type": "mc",
            "q": "Urutkan hasil berdasarkan nama A→Z:",
            "options": [
              "ORDER BY name DESC",
              "ORDER BY name ASC",
              "SORT name",
              "WHERE name"
            ],
            "a": 1,
            "explain": "ASC = menaik (A→Z), DESC = menurun (Z→A)."
          },
          {
            "type": "fill",
            "q": "Ambil 5 produk termurah:",
            "code": "SELECT * FROM products ORDER BY price ___ LIMIT 5;",
            "accept": [
              "asc"
            ],
            "explain": "Urut price ASC (termurah dulu) lalu batasi."
          },
          {
            "type": "arrange",
            "q": "Susun query: nama user dewasa, urut nama:",
            "blocks": [
              "SELECT name",
              "FROM users",
              "WHERE age >= 18",
              "ORDER BY name"
            ],
            "explain": "WHERE memfilter dulu, ORDER BY mengurutkan hasil."
          },
          {
            "type": "mc",
            "q": "WHERE vs HAVING:",
            "options": [
              "Sama saja",
              "WHERE filter sebelum agregasi, HAVING setelah GROUP BY",
              "WHERE hanya untuk teks",
              "HAVING lebih cepat selalu"
            ],
            "a": 1,
            "explain": "HAVING menyaring hasil agregat (COUNT, SUM, dst.)."
          },
          {
            "type": "mc",
            "q": "Klausa SQL untuk mengurutkan hasil query:",
            "options": [
              "ORDER BY",
              "SORT BY",
              "GROUP BY",
              "ARRANGE BY"
            ],
            "a": 0,
            "explain": "ORDER BY mengurutkan baris secara ascending atau descending."
          },
          {
            "type": "fill",
            "q": "Urutkan hasil dari nilai terbesar ke terkecil:\nORDER BY harga ___;",
            "code": "ORDER BY harga ___;",
            "accept": [
              "DESC",
              "desc"
            ],
            "explain": "DESC (Descending) mengurutkan menurun."
          },
          {
            "type": "arrange",
            "q": "Susun query filter dan limit hasil:",
            "blocks": [
              "SELECT nama, harga",
              "FROM produk",
              "WHERE stok > 0",
              "LIMIT 5;"
            ],
            "explain": "SELECT ... FROM ... WHERE ... LIMIT."
          },
          {
            "type": "mc",
            "q": "Klausa untuk membatasi jumlah baris yang dikembalikan:",
            "options": [
              "LIMIT",
              "TOP",
              "RESTRICT",
              "MAX"
            ],
            "a": 0,
            "explain": "LIMIT membatasi jumlah record output pada PostgreSQL/MySQL/SQLite."
          },
          {
            "type": "fill",
            "q": "Batasi output hanya 10 baris teratas:\n___ 10;",
            "code": "___ 10;",
            "accept": [
              "LIMIT",
              "limit"
            ],
            "explain": "Jawaban yang tepat adalah LIMIT 10 sesuai konsep WHERE & ORDER BY di SQL."
          }
        ]
      },
      {
        "id": "sql-3",
        "level": "Dasar",
        "title": "Operator Perbandingan & Logika",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada SQL (Operator Perbandingan & Logika), konsep atau sintaks yang berfungsi untuk menggabungkan beberapa syarat filter baris di dalam klausa WHERE adalah",
            "options": [
              "Hash Join vs Nested Loop",
              "AND, OR, NOT",
              "BEGIN, COMMIT & ROLLBACK",
              "GIN Index pada JSONB"
            ],
            "a": 1,
            "explain": "AND, OR, NOT digunakan untuk menggabungkan beberapa syarat filter baris di dalam klausa WHERE."
          },
          {
            "type": "mc",
            "q": "Pada SQL (Operator Perbandingan & Logika), konsep atau sintaks yang berfungsi untuk menyaring nilai dalam rentang inklusif angka atau tanggal secara ringkas adalah",
            "options": [
              "Operator -> dan ->>",
              "Row-Level Security (RLS)",
              "BETWEEN ... AND ...",
              "AND, OR, NOT"
            ],
            "a": 2,
            "explain": "BETWEEN ... AND ... digunakan untuk menyaring nilai dalam rentang inklusif angka atau tanggal secara ringkas."
          },
          {
            "type": "mc",
            "q": "Pada SQL (Operator Perbandingan & Logika), konsep atau sintaks yang berfungsi untuk mencocokkan nilai kolom terhadap daftar beberapa kandidat sekaligus adalah",
            "options": [
              "Backup Sebelum Migrasi Destruktif",
              "LIMIT & OFFSET",
              "COUNT(DISTINCT kolom)",
              "IN (...)"
            ],
            "a": 3,
            "explain": "IN (...) digunakan untuk mencocokkan nilai kolom terhadap daftar beberapa kandidat sekaligus."
          },
          {
            "type": "mc",
            "q": "Pada SQL (Operator Perbandingan & Logika), konsep atau sintaks yang berfungsi untuk mencari pola substring pada teks dengan % (banyak karakter) dan _ (satu karakter) adalah",
            "options": [
              "LIKE & Wildcard (%)",
              "MIN() & MAX()",
              "Aturan Kolom SELECT",
              "DELETE FROM ... WHERE"
            ],
            "a": 0,
            "explain": "LIKE & Wildcard (%) digunakan untuk mencari pola substring pada teks dengan % (banyak karakter) dan _ (satu karakter)."
          },
          {
            "type": "mc",
            "q": "Pada SQL (Operator Perbandingan & Logika), konsep atau sintaks yang berfungsi untuk memeriksa kolom kosong karena perbandingan = NULL selalu bernilai UNKNOWN adalah",
            "options": [
              "UPDATE ... SET ... WHERE",
              "IS NULL / IS NOT NULL",
              "COALESCE(a, b)",
              "Urutan Evaluasi CASE"
            ],
            "a": 1,
            "explain": "IS NULL / IS NOT NULL digunakan untuk memeriksa kolom kosong karena perbandingan = NULL selalu bernilai UNKNOWN."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode SQL berikut agar dapat menggabungkan beberapa syarat filter baris di dalam klausa WHERE:",
            "code": "SELECT * FROM users WHERE aktif = 1 ___ umur >= 18;",
            "accept": [
              "AND"
            ],
            "explain": "Gunakan AND untuk menggabungkan beberapa syarat filter baris di dalam klausa WHERE."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode SQL berikut agar dapat menyaring nilai dalam rentang inklusif angka atau tanggal secara ringkas:",
            "code": "WHERE harga ___ 10000 AND 50000;",
            "accept": [
              "BETWEEN"
            ],
            "explain": "Gunakan BETWEEN untuk menyaring nilai dalam rentang inklusif angka atau tanggal secara ringkas."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode SQL berikut agar dapat mencocokkan nilai kolom terhadap daftar beberapa kandidat sekaligus:",
            "code": "WHERE kota ___ ('Jakarta', 'Bandung');",
            "accept": [
              "IN"
            ],
            "explain": "Gunakan IN untuk mencocokkan nilai kolom terhadap daftar beberapa kandidat sekaligus."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode SQL berikut agar dapat mencari pola substring pada teks dengan % (banyak karakter) dan _ (satu karakter):",
            "code": "WHERE nama ___ 'Budi%';",
            "accept": [
              "LIKE"
            ],
            "explain": "Gunakan LIKE untuk mencari pola substring pada teks dengan % (banyak karakter) dan _ (satu karakter)."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode SQL berikut agar dapat memeriksa kolom kosong karena perbandingan = NULL selalu bernilai UNKNOWN:",
            "code": "WHERE deleted_at ___ NULL;",
            "accept": [
              "IS"
            ],
            "explain": "Gunakan IS untuk memeriksa kolom kosong karena perbandingan = NULL selalu bernilai UNKNOWN."
          }
        ]
      },
      {
        "id": "sql-4",
        "level": "Dasar",
        "title": "Pengurutan & Pembatasan Baris",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada SQL (Pengurutan & Pembatasan Baris), konsep atau sintaks yang berfungsi untuk mengurutkan hasil query dari nilai terbesar atau terbaru ke terkecil adalah",
            "options": [
              "ORDER BY ... DESC",
              "IS NULL / IS NOT NULL",
              "SUM() & AVG()",
              "Multi-Column GROUP BY"
            ],
            "a": 0,
            "explain": "ORDER BY ... DESC digunakan untuk mengurutkan hasil query dari nilai terbesar atau terbaru ke terkecil."
          },
          {
            "type": "mc",
            "q": "Pada SQL (Pengurutan & Pembatasan Baris), konsep atau sintaks yang berfungsi untuk mengambil potongan halaman data (pagination) dalam jumlah baris tertentu adalah",
            "options": [
              "WHERE vs HAVING",
              "LIMIT & OFFSET",
              "ON CONFLICT / UPSERT",
              "CONCAT() / ||"
            ],
            "a": 1,
            "explain": "LIMIT & OFFSET digunakan untuk mengambil potongan halaman data (pagination) dalam jumlah baris tertentu."
          },
          {
            "type": "mc",
            "q": "Pada SQL (Pengurutan & Pembatasan Baris), konsep atau sintaks yang berfungsi untuk menghilangkan baris duplikat pada kombinasi kolom hasil query adalah",
            "options": [
              "LOWER() & UPPER()",
              "NULLIF(a, b)",
              "SELECT DISTINCT",
              "Join Condition ON vs WHERE"
            ],
            "a": 2,
            "explain": "SELECT DISTINCT digunakan untuk menghilangkan baris duplikat pada kombinasi kolom hasil query."
          },
          {
            "type": "mc",
            "q": "Pada SQL (Pengurutan & Pembatasan Baris), konsep atau sintaks yang berfungsi untuk mengurutkan berdasarkan kolom utama lalu kolom kedua sebagai pemecah seri adalah",
            "options": [
              "Qualified Column (u.id)",
              "SELF JOIN",
              "EXISTS / NOT EXISTS",
              "Multi-Column ORDER BY"
            ],
            "a": 3,
            "explain": "Multi-Column ORDER BY digunakan untuk mengurutkan berdasarkan kolom utama lalu kolom kedua sebagai pemecah seri."
          },
          {
            "type": "mc",
            "q": "Pada SQL (Pengurutan & Pembatasan Baris), konsep atau sintaks yang berfungsi untuk mengatur posisi nilai kosong agar tampil di awal atau akhir urutan hasil adalah",
            "options": [
              "NULLS LAST / FIRST",
              "WHERE id IN (SELECT ...)",
              "WITH RECURSIVE",
              "CREATE TABLE"
            ],
            "a": 0,
            "explain": "NULLS LAST / FIRST digunakan untuk mengatur posisi nilai kosong agar tampil di awal atau akhir urutan hasil."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode SQL berikut agar dapat mengurutkan hasil query dari nilai terbesar atau terbaru ke terkecil:",
            "code": "SELECT * FROM produk ORDER BY harga ___;",
            "accept": [
              "DESC"
            ],
            "explain": "Gunakan DESC untuk mengurutkan hasil query dari nilai terbesar atau terbaru ke terkecil."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode SQL berikut agar dapat mengambil potongan halaman data (pagination) dalam jumlah baris tertentu:",
            "code": "SELECT * FROM produk ___ 10 OFFSET 20;",
            "accept": [
              "LIMIT"
            ],
            "explain": "Gunakan LIMIT untuk mengambil potongan halaman data (pagination) dalam jumlah baris tertentu."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode SQL berikut agar dapat menghilangkan baris duplikat pada kombinasi kolom hasil query:",
            "code": "SELECT ___ kategori FROM produk;",
            "accept": [
              "DISTINCT"
            ],
            "explain": "Gunakan DISTINCT untuk menghilangkan baris duplikat pada kombinasi kolom hasil query."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Multi-Column ORDER BY` dalam topik Pengurutan & Pembatasan Baris (SQL)?",
            "options": [
              "menghitung jumlah total baris hasil query termasuk baris yang memiliki kolom NULL",
              "WHERE menyaring baris mentah sebelum pengelompokan; HAVING menyaring agregat kelompok",
              "memperbarui baris bila kunci unik sudah ada alih-alih gagal dengan duplicate key error",
              "mengurutkan berdasarkan kolom utama lalu kolom kedua sebagai pemecah seri"
            ],
            "a": 3,
            "explain": "Multi-Column ORDER BY berperan untuk mengurutkan berdasarkan kolom utama lalu kolom kedua sebagai pemecah seri."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `NULLS LAST / FIRST` dalam topik Pengurutan & Pembatasan Baris (SQL)?",
            "options": [
              "mengatur posisi nilai kosong agar tampil di awal atau akhir urutan hasil",
              "mengembalikan kolom baris yang baru disisipkan (seperti ID auto-increment) di PostgreSQL/SQLite",
              "menyeragamkan kapitalisasi teks untuk pencarian atau tampilan konsisten",
              "mengembalikan NULL bila kedua nilai sama — berguna mencegah error pembagian dengan nol"
            ],
            "a": 0,
            "explain": "NULLS LAST / FIRST berperan untuk mengatur posisi nilai kosong agar tampil di awal atau akhir urutan hasil."
          }
        ]
      },
      {
        "id": "sql-5",
        "level": "Dasar",
        "title": "Fungsi Agregasi Dasar",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada SQL (Fungsi Agregasi Dasar), konsep atau sintaks yang berfungsi untuk menghitung jumlah total baris hasil query termasuk baris yang memiliki kolom NULL adalah",
            "options": [
              "CASE WHEN ... THEN ... ELSE ... END",
              "Multi-Table JOIN",
              "CROSS JOIN",
              "COUNT(*)"
            ],
            "a": 3,
            "explain": "COUNT(*) digunakan untuk menghitung jumlah total baris hasil query termasuk baris yang memiliki kolom NULL."
          },
          {
            "type": "mc",
            "q": "Pada SQL (Fungsi Agregasi Dasar), konsep atau sintaks yang berfungsi untuk menjumlahkan total nilai dan menghitung rata-rata kolom numerik adalah",
            "options": [
              "SUM() & AVG()",
              "FULL OUTER JOIN",
              "Scalar Subquery",
              "CTE vs Subquery"
            ],
            "a": 0,
            "explain": "SUM() & AVG() digunakan untuk menjumlahkan total nilai dan menghitung rata-rata kolom numerik."
          },
          {
            "type": "mc",
            "q": "Pada SQL (Fungsi Agregasi Dasar), konsep atau sintaks yang berfungsi untuk menemukan nilai terkecil dan terbesar dari sebuah kolom angka atau tanggal adalah",
            "options": [
              "Multiple CTEs",
              "MIN() & MAX()",
              "EXCEPT / MINUS",
              "CREATE VIEW"
            ],
            "a": 1,
            "explain": "MIN() & MAX() digunakan untuk menemukan nilai terkecil dan terbesar dari sebuah kolom angka atau tanggal."
          },
          {
            "type": "mc",
            "q": "Pada SQL (Fungsi Agregasi Dasar), konsep atau sintaks yang berfungsi untuk menghitung banyaknya nilai unik tak berulang di dalam suatu kolom adalah",
            "options": [
              "CHECK & DEFAULT Constraint",
              "ROW_NUMBER()",
              "COUNT(DISTINCT kolom)",
              "ROWS BETWEEN 6 PRECEDING AND CURRENT ROW"
            ],
            "a": 2,
            "explain": "COUNT(DISTINCT kolom) digunakan untuk menghitung banyaknya nilai unik tak berulang di dalam suatu kolom."
          },
          {
            "type": "mc",
            "q": "Pada SQL (Fungsi Agregasi Dasar), konsep atau sintaks yang berfungsi untuk memberi nama kolom hasil perhitungan yang mudah dibaca aplikasi adalah",
            "options": [
              "FIRST_VALUE() & LAST_VALUE()",
              "Estimasi Rows vs Actual Rows",
              "SELECT ... FOR UPDATE",
              "Alias Agregasi (AS)"
            ],
            "a": 3,
            "explain": "Alias Agregasi (AS) digunakan untuk memberi nama kolom hasil perhitungan yang mudah dibaca aplikasi."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode SQL berikut agar dapat menghitung jumlah total baris hasil query termasuk baris yang memiliki kolom NULL:",
            "code": "SELECT ___(*) FROM pesanan;",
            "accept": [
              "COUNT"
            ],
            "explain": "Gunakan COUNT untuk menghitung jumlah total baris hasil query termasuk baris yang memiliki kolom NULL."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode SQL berikut agar dapat menjumlahkan total nilai dan menghitung rata-rata kolom numerik:",
            "code": "SELECT ___(total) FROM transaksi;",
            "accept": [
              "SUM"
            ],
            "explain": "Gunakan SUM untuk menjumlahkan total nilai dan menghitung rata-rata kolom numerik."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `MIN() & MAX()` dalam topik Fungsi Agregasi Dasar (SQL)?",
            "options": [
              "menandai baris terhapus dengan timestamp agar data masih bisa dipulihkan dan diaudit",
              "menemukan nilai terkecil dan terbesar dari sebuah kolom angka atau tanggal",
              "membuat percabangan nilai kondisional langsung di dalam query SELECT",
              "merangkai tiga tabel atau lebih (mis. orders → order_items → products) dalam satu query"
            ],
            "a": 1,
            "explain": "MIN() & MAX() berperan untuk menemukan nilai terkecil dan terbesar dari sebuah kolom angka atau tanggal."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `COUNT(DISTINCT kolom)` dalam topik Fungsi Agregasi Dasar (SQL)?",
            "options": [
              "menyingkat nama tabel pada query JOIN agar lebih ringkas dan menghindari ambiguitas kolom",
              "menggabungkan seluruh baris dari kedua tabel baik yang berpasangan maupun tidak",
              "menghitung banyaknya nilai unik tak berulang di dalam suatu kolom",
              "subquery yang mengembalikan tepat satu baris dan satu kolom untuk dibandingkan dengan = atau >"
            ],
            "a": 2,
            "explain": "COUNT(DISTINCT kolom) berperan untuk menghitung banyaknya nilai unik tak berulang di dalam suatu kolom."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode SQL berikut agar dapat memberi nama kolom hasil perhitungan yang mudah dibaca aplikasi:",
            "code": "SELECT AVG(nilai) ___ rata_rata FROM ujian;",
            "accept": [
              "AS"
            ],
            "explain": "Gunakan AS untuk memberi nama kolom hasil perhitungan yang mudah dibaca aplikasi."
          }
        ]
      },
      {
        "id": "sql-6",
        "level": "Dasar",
        "title": "GROUP BY & HAVING",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada SQL (GROUP BY & HAVING), konsep atau sintaks yang berfungsi untuk mengelompokkan baris bernilai sama agar fungsi agregasi dihitung per kelompok adalah",
            "options": [
              "UNION",
              "PRIMARY KEY & FOREIGN KEY",
              "GROUP BY",
              "OVER (PARTITION BY ...)"
            ],
            "a": 2,
            "explain": "GROUP BY digunakan untuk mengelompokkan baris bernilai sama agar fungsi agregasi dihitung per kelompok."
          },
          {
            "type": "mc",
            "q": "Pada SQL (GROUP BY & HAVING), konsep atau sintaks yang berfungsi untuk menyaring hasil kelompok setelah agregasi GROUP BY (berbeda dengan WHERE sebelum grup) adalah",
            "options": [
              "Updatable View",
              "LEAD(kolom, 1)",
              "Hash Join vs Nested Loop",
              "HAVING"
            ],
            "a": 3,
            "explain": "HAVING digunakan untuk menyaring hasil kelompok setelah agregasi GROUP BY (berbeda dengan WHERE sebelum grup)."
          },
          {
            "type": "mc",
            "q": "Pada SQL (GROUP BY & HAVING), konsep atau sintaks yang berfungsi untuk WHERE menyaring baris mentah sebelum pengelompokan; HAVING menyaring agregat kelompok adalah",
            "options": [
              "WHERE vs HAVING",
              "Index Scan & Index Only Scan",
              "Keyset Pagination (Seek Method)",
              "Operator -> dan ->>"
            ],
            "a": 0,
            "explain": "WHERE vs HAVING digunakan untuk WHERE menyaring baris mentah sebelum pengelompokan; HAVING menyaring agregat kelompok."
          },
          {
            "type": "mc",
            "q": "Pada SQL (GROUP BY & HAVING), konsep atau sintaks yang berfungsi untuk membuat agregasi berdasarkan kombinasi dua dimensi seperti tahun dan kategori adalah",
            "options": [
              "JSONB (PostgreSQL)",
              "Multi-Column GROUP BY",
              "Principle of Least Privilege DB",
              "Backup Sebelum Migrasi Destruktif"
            ],
            "a": 1,
            "explain": "Multi-Column GROUP BY digunakan untuk membuat agregasi berdasarkan kombinasi dua dimensi seperti tahun dan kategori."
          },
          {
            "type": "mc",
            "q": "Pada SQL (GROUP BY & HAVING), konsep atau sintaks yang berfungsi untuk setiap kolom non-agregat di SELECT wajib tercantum pada klausa GROUP BY adalah",
            "options": [
              "Idempotent Migration",
              "ORDER BY ... DESC",
              "Aturan Kolom SELECT",
              "MIN() & MAX()"
            ],
            "a": 2,
            "explain": "Aturan Kolom SELECT digunakan untuk setiap kolom non-agregat di SELECT wajib tercantum pada klausa GROUP BY."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode SQL berikut agar dapat mengelompokkan baris bernilai sama agar fungsi agregasi dihitung per kelompok:",
            "code": "SELECT kota, COUNT(*) FROM users ___ BY kota;",
            "accept": [
              "GROUP"
            ],
            "explain": "Gunakan GROUP untuk mengelompokkan baris bernilai sama agar fungsi agregasi dihitung per kelompok."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode SQL berikut agar dapat menyaring hasil kelompok setelah agregasi GROUP BY (berbeda dengan WHERE sebelum grup):",
            "code": "GROUP BY kota ___ COUNT(*) > 5;",
            "accept": [
              "HAVING"
            ],
            "explain": "Gunakan HAVING untuk menyaring hasil kelompok setelah agregasi GROUP BY (berbeda dengan WHERE sebelum grup)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `WHERE vs HAVING` dalam topik GROUP BY & HAVING (SQL)?",
            "options": [
              "WHERE menyaring baris mentah sebelum pengelompokan; HAVING menyaring agregat kelompok",
              "memakai hasil subquery sebagai tabel sementara untuk diolah pada query luar",
              "menggabungkan hasil dua query sekaligus menghapus baris duplikat secara otomatis",
              "menjamin identitas unik tiap baris dan integritas rujukan antar tabel relasional"
            ],
            "a": 0,
            "explain": "WHERE vs HAVING berperan untuk WHERE menyaring baris mentah sebelum pengelompokan; HAVING menyaring agregat kelompok."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Multi-Column GROUP BY` dalam topik GROUP BY & HAVING (SQL)?",
            "options": [
              "menghapus tabel beserta seluruh isinya secara aman tanpa error bila tabel belum ada",
              "membuat agregasi berdasarkan kombinasi dua dimensi seperti tahun dan kategori",
              "view sederhana dari satu tabel tanpa agregasi yang masih dapat menerima operasi UPDATE",
              "mengintip nilai dari baris berikutnya dalam urutan partisi tanpa perlu SELF JOIN"
            ],
            "a": 1,
            "explain": "Multi-Column GROUP BY berperan untuk membuat agregasi berdasarkan kombinasi dua dimensi seperti tahun dan kategori."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Aturan Kolom SELECT` dalam topik GROUP BY & HAVING (SQL)?",
            "options": [
              "mengambil nilai dari baris sebelumnya dalam partisi — ideal untuk menghitung pertumbuhan harian",
              "menggunakan struktur B-Tree indeks untuk melompat langsung ke baris target jauh lebih cepat",
              "setiap kolom non-agregat di SELECT wajib tercantum pada klausa GROUP BY",
              "mengganti OFFSET besar yang lambat dengan WHERE id > last_id LIMIT 20"
            ],
            "a": 2,
            "explain": "Aturan Kolom SELECT berperan untuk setiap kolom non-agregat di SELECT wajib tercantum pada klausa GROUP BY."
          }
        ]
      },
      {
        "id": "sql-7",
        "level": "Dasar",
        "title": "Memasukkan Data (INSERT)",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada SQL (Memasukkan Data (INSERT)), konsep atau sintaks yang berfungsi untuk menambahkan satu atau beberapa baris data baru ke dalam tabel adalah",
            "options": [
              "SARGable Query",
              "INSERT INTO ... VALUES",
              "MVCC (Multi-Version Concurrency Control)",
              "Bahaya String Concatenation"
            ],
            "a": 1,
            "explain": "INSERT INTO ... VALUES digunakan untuk menambahkan satu atau beberapa baris data baru ke dalam tabel."
          },
          {
            "type": "mc",
            "q": "Pada SQL (Memasukkan Data (INSERT)), konsep atau sintaks yang berfungsi untuk memasukkan banyak baris sekaligus dalam satu pernyataan agar hemat round-trip database adalah",
            "options": [
              "Parameterized Query ($1 / ?)",
              "CREATE INDEX CONCURRENTLY",
              "Multi-Row INSERT",
              "IS NULL / IS NOT NULL"
            ],
            "a": 2,
            "explain": "Multi-Row INSERT digunakan untuk memasukkan banyak baris sekaligus dalam satu pernyataan agar hemat round-trip database."
          },
          {
            "type": "mc",
            "q": "Pada SQL (Memasukkan Data (INSERT)), konsep atau sintaks yang berfungsi untuk menyalin baris hasil query dari satu tabel langsung ke tabel tujuan adalah",
            "options": [
              "LIKE & Wildcard (%)",
              "COUNT(*)",
              "WHERE vs HAVING",
              "INSERT INTO ... SELECT"
            ],
            "a": 3,
            "explain": "INSERT INTO ... SELECT digunakan untuk menyalin baris hasil query dari satu tabel langsung ke tabel tujuan."
          },
          {
            "type": "mc",
            "q": "Pada SQL (Memasukkan Data (INSERT)), konsep atau sintaks yang berfungsi untuk mengembalikan kolom baris yang baru disisipkan (seperti ID auto-increment) di PostgreSQL/SQLite adalah",
            "options": [
              "RETURNING id",
              "HAVING",
              "LOWER() & UPPER()",
              "NULLIF(a, b)"
            ],
            "a": 0,
            "explain": "RETURNING id digunakan untuk mengembalikan kolom baris yang baru disisipkan (seperti ID auto-increment) di PostgreSQL/SQLite."
          },
          {
            "type": "mc",
            "q": "Pada SQL (Memasukkan Data (INSERT)), konsep atau sintaks yang berfungsi untuk memperbarui baris bila kunci unik sudah ada alih-alih gagal dengan duplicate key error adalah",
            "options": [
              "TRUNCATE TABLE",
              "ON CONFLICT / UPSERT",
              "Conditional Aggregation",
              "Qualified Column (u.id)"
            ],
            "a": 1,
            "explain": "ON CONFLICT / UPSERT digunakan untuk memperbarui baris bila kunci unik sudah ada alih-alih gagal dengan duplicate key error."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode SQL berikut agar dapat menambahkan satu atau beberapa baris data baru ke dalam tabel:",
            "code": "___ INTO users (nama, email) VALUES ('Ana', 'a@mail.com');",
            "accept": [
              "INSERT"
            ],
            "explain": "Gunakan INSERT untuk menambahkan satu atau beberapa baris data baru ke dalam tabel."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Multi-Row INSERT` dalam topik Memasukkan Data (INSERT) (SQL)?",
            "options": [
              "membatasi akses kolom sensitif (seperti password_hash) dengan memberi izin hanya ke View",
              "menggabungkan ROW_NUMBER() di CTE lalu WHERE rn <= 3 untuk mengambil 3 item teratas per kategori",
              "memasukkan banyak baris sekaligus dalam satu pernyataan agar hemat round-trip database",
              "membaca seluruh baris tabel satu per satu — lambat pada tabel jutaan baris bila kurang indeks"
            ],
            "a": 2,
            "explain": "Multi-Row INSERT berperan untuk memasukkan banyak baris sekaligus dalam satu pernyataan agar hemat round-trip database."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `INSERT INTO ... SELECT` dalam topik Memasukkan Data (INSERT) (SQL)?",
            "options": [
              "menjalankan query dan menampilkan rencana eksekusi aktual beserta waktu nyata tiap node",
              "menulis filter seperti tgl >= '2026-01-01' alih-alih YEAR(tgl) = 2026 agar indeks tetap terpakai",
              "memungkinkan pembacaan tidak memblokir penulisan dengan menyimpan versi snapshot baris",
              "menyalin baris hasil query dari satu tabel langsung ke tabel tujuan"
            ],
            "a": 3,
            "explain": "INSERT INTO ... SELECT berperan untuk menyalin baris hasil query dari satu tabel langsung ke tabel tujuan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `RETURNING id` dalam topik Memasukkan Data (INSERT) (SQL)?",
            "options": [
              "mengembalikan kolom baris yang baru disisipkan (seperti ID auto-increment) di PostgreSQL/SQLite",
              "mengatur keseimbangan antara konsistensi baca dan tingkat paralelisme transaksi",
              "memisahkan template SQL dari data input user agar karakter kutip tidak dieksekusi sebagai kode",
              "membangun indeks pada tabel produksi besar tanpa mengunci operasi tulis aplikasi"
            ],
            "a": 0,
            "explain": "RETURNING id berperan untuk mengembalikan kolom baris yang baru disisipkan (seperti ID auto-increment) di PostgreSQL/SQLite."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `ON CONFLICT / UPSERT` dalam topik Memasukkan Data (INSERT) (SQL)?",
            "options": [
              "menambah kolom baru dulu, migrasi data bertahap, baru menghapus kolom lama tanpa downtime",
              "memperbarui baris bila kunci unik sudah ada alih-alih gagal dengan duplicate key error",
              "mencari pola substring pada teks dengan % (banyak karakter) dan _ (satu karakter)",
              "menghitung jumlah total baris hasil query termasuk baris yang memiliki kolom NULL"
            ],
            "a": 1,
            "explain": "ON CONFLICT / UPSERT berperan untuk memperbarui baris bila kunci unik sudah ada alih-alih gagal dengan duplicate key error."
          }
        ]
      },
      {
        "id": "sql-8",
        "level": "Dasar",
        "title": "Mengubah & Menghapus (UPDATE & DELETE)",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada SQL (Mengubah & Menghapus (UPDATE & DELETE)), konsep atau sintaks yang berfungsi untuk memperbarui nilai kolom pada baris spesifik yang memenuhi kondisi WHERE adalah",
            "options": [
              "UPDATE ... SET ... WHERE",
              "Multi-Column ORDER BY",
              "GROUP BY",
              "INSERT INTO ... SELECT"
            ],
            "a": 0,
            "explain": "UPDATE ... SET ... WHERE digunakan untuk memperbarui nilai kolom pada baris spesifik yang memenuhi kondisi WHERE."
          },
          {
            "type": "mc",
            "q": "Pada SQL (Mengubah & Menghapus (UPDATE & DELETE)), konsep atau sintaks yang berfungsi untuk menghapus baris tertentu dari tabel tanpa merusak struktur tabelnya adalah",
            "options": [
              "Multi-Row INSERT",
              "DELETE FROM ... WHERE",
              "Soft Delete (deleted_at)",
              "CASE WHEN ... THEN ... ELSE ... END"
            ],
            "a": 1,
            "explain": "DELETE FROM ... WHERE digunakan untuk menghapus baris tertentu dari tabel tanpa merusak struktur tabelnya."
          },
          {
            "type": "mc",
            "q": "Pada SQL (Mengubah & Menghapus (UPDATE & DELETE)), konsep atau sintaks yang berfungsi untuk menjalankan UPDATE atau DELETE tanpa WHERE akan mengubah atau menghapus seluruh isi tabel adalah",
            "options": [
              "DATE_TRUNC / EXTRACT",
              "Table Alias (p / u)",
              "Bahaya Lupa WHERE",
              "FULL OUTER JOIN"
            ],
            "a": 2,
            "explain": "Bahaya Lupa WHERE digunakan untuk menjalankan UPDATE atau DELETE tanpa WHERE akan mengubah atau menghapus seluruh isi tabel."
          },
          {
            "type": "mc",
            "q": "Pada SQL (Mengubah & Menghapus (UPDATE & DELETE)), konsep atau sintaks yang berfungsi untuk menandai baris terhapus dengan timestamp agar data masih bisa dipulihkan dan diaudit adalah",
            "options": [
              "RIGHT JOIN",
              "Recursive CTE (WITH RECURSIVE)",
              "Multiple CTEs",
              "Soft Delete (deleted_at)"
            ],
            "a": 3,
            "explain": "Soft Delete (deleted_at) digunakan untuk menandai baris terhapus dengan timestamp agar data masih bisa dipulihkan dan diaudit."
          },
          {
            "type": "mc",
            "q": "Pada SQL (Mengubah & Menghapus (UPDATE & DELETE)), konsep atau sintaks yang berfungsi untuk mengosongkan seluruh isi tabel jauh lebih cepat dari DELETE dan mereset counter auto-increment adalah",
            "options": [
              "TRUNCATE TABLE",
              "WITH cte_name AS (...)",
              "INTERSECT",
              "CHECK & DEFAULT Constraint"
            ],
            "a": 0,
            "explain": "TRUNCATE TABLE digunakan untuk mengosongkan seluruh isi tabel jauh lebih cepat dari DELETE dan mereset counter auto-increment."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode SQL berikut agar dapat memperbarui nilai kolom pada baris spesifik yang memenuhi kondisi WHERE:",
            "code": "___ users SET aktif = 0 WHERE id = 5;",
            "accept": [
              "UPDATE"
            ],
            "explain": "Gunakan UPDATE untuk memperbarui nilai kolom pada baris spesifik yang memenuhi kondisi WHERE."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode SQL berikut agar dapat menghapus baris tertentu dari tabel tanpa merusak struktur tabelnya:",
            "code": "___ FROM sesi WHERE kadaluarsa < NOW();",
            "accept": [
              "DELETE"
            ],
            "explain": "Gunakan DELETE untuk menghapus baris tertentu dari tabel tanpa merusak struktur tabelnya."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Bahaya Lupa WHERE` dalam topik Mengubah & Menghapus (UPDATE & DELETE) (SQL)?",
            "options": [
              "menyaring nilai dalam rentang inklusif angka atau tanggal secara ringkas",
              "mengurutkan berdasarkan kolom utama lalu kolom kedua sebagai pemecah seri",
              "menjalankan UPDATE atau DELETE tanpa WHERE akan mengubah atau menghapus seluruh isi tabel",
              "mengelompokkan baris bernilai sama agar fungsi agregasi dihitung per kelompok"
            ],
            "a": 2,
            "explain": "Bahaya Lupa WHERE berperan untuk menjalankan UPDATE atau DELETE tanpa WHERE akan mengubah atau menghapus seluruh isi tabel."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Soft Delete (deleted_at)` dalam topik Mengubah & Menghapus (UPDATE & DELETE) (SQL)?",
            "options": [
              "memberi nama kolom hasil perhitungan yang mudah dibaca aplikasi",
              "memasukkan banyak baris sekaligus dalam satu pernyataan agar hemat round-trip database",
              "membuat percabangan nilai kondisional langsung di dalam query SELECT",
              "menandai baris terhapus dengan timestamp agar data masih bisa dipulihkan dan diaudit"
            ],
            "a": 3,
            "explain": "Soft Delete (deleted_at) berperan untuk menandai baris terhapus dengan timestamp agar data masih bisa dipulihkan dan diaudit."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `TRUNCATE TABLE` dalam topik Mengubah & Menghapus (UPDATE & DELETE) (SQL)?",
            "options": [
              "mengosongkan seluruh isi tabel jauh lebih cepat dari DELETE dan mereset counter auto-increment",
              "menjalankan UPDATE atau DELETE tanpa WHERE akan mengubah atau menghapus seluruh isi tabel",
              "memotong atau mengekstrak bagian tahun, bulan, atau hari untuk laporan berkala",
              "menyingkat nama tabel pada query JOIN agar lebih ringkas dan menghindari ambiguitas kolom"
            ],
            "a": 0,
            "explain": "TRUNCATE TABLE berperan untuk mengosongkan seluruh isi tabel jauh lebih cepat dari DELETE dan mereset counter auto-increment."
          }
        ]
      },
      {
        "id": "sql-9",
        "level": "Dasar",
        "title": "Fungsi String & Tanggal SQL",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada SQL (Fungsi String & Tanggal SQL), konsep atau sintaks yang berfungsi untuk menyeragamkan kapitalisasi teks untuk pencarian atau tampilan konsisten adalah",
            "options": [
              "Urutan Evaluasi CASE",
              "Anti-Join (LEFT JOIN + IS NULL)",
              "Alias Wajib pada SELF JOIN",
              "LOWER() & UPPER()"
            ],
            "a": 3,
            "explain": "LOWER() & UPPER() digunakan untuk menyeragamkan kapitalisasi teks untuk pencarian atau tampilan konsisten."
          },
          {
            "type": "mc",
            "q": "Pada SQL (Fungsi String & Tanggal SQL), konsep atau sintaks yang berfungsi untuk menggabungkan dua atau lebih kolom teks menjadi satu string utuh adalah",
            "options": [
              "CONCAT() / ||",
              "Membandingkan Baris Berpasangan",
              "Derived Table (FROM (SELECT ...))",
              "UNION"
            ],
            "a": 0,
            "explain": "CONCAT() / || digunakan untuk menggabungkan dua atau lebih kolom teks menjadi satu string utuh."
          },
          {
            "type": "mc",
            "q": "Pada SQL (Fungsi String & Tanggal SQL), konsep atau sintaks yang berfungsi untuk mengembalikan nilai non-NULL pertama dari daftar argumen sebagai nilai cadangan adalah",
            "options": [
              "UNION ALL",
              "COALESCE(a, b)",
              "DROP TABLE IF EXISTS",
              "Updatable View"
            ],
            "a": 1,
            "explain": "COALESCE(a, b) digunakan untuk mengembalikan nilai non-NULL pertama dari daftar argumen sebagai nilai cadangan."
          },
          {
            "type": "mc",
            "q": "Pada SQL (Fungsi String & Tanggal SQL), konsep atau sintaks yang berfungsi untuk mengambil tanggal atau timestamp waktu server database saat query dieksekusi adalah",
            "options": [
              "REFRESH MATERIALIZED VIEW",
              "LAG(kolom, 1)",
              "CURRENT_DATE / NOW()",
              "Index Scan & Index Only Scan"
            ],
            "a": 2,
            "explain": "CURRENT_DATE / NOW() digunakan untuk mengambil tanggal atau timestamp waktu server database saat query dieksekusi."
          },
          {
            "type": "mc",
            "q": "Pada SQL (Fungsi String & Tanggal SQL), konsep atau sintaks yang berfungsi untuk memotong atau mengekstrak bagian tahun, bulan, atau hari untuk laporan berkala adalah",
            "options": [
              "Seq Scan (Full Table Scan)",
              "Partial Index (WHERE ...)",
              "JSONB (PostgreSQL)",
              "DATE_TRUNC / EXTRACT"
            ],
            "a": 3,
            "explain": "DATE_TRUNC / EXTRACT digunakan untuk memotong atau mengekstrak bagian tahun, bulan, atau hari untuk laporan berkala."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `LOWER() & UPPER()` dalam topik Fungsi String & Tanggal SQL (SQL)?",
            "options": [
              "mengambil potongan halaman data (pagination) dalam jumlah baris tertentu",
              "menghitung banyaknya nilai unik tak berulang di dalam suatu kolom",
              "menambahkan satu atau beberapa baris data baru ke dalam tabel",
              "menyeragamkan kapitalisasi teks untuk pencarian atau tampilan konsisten"
            ],
            "a": 3,
            "explain": "LOWER() & UPPER() berperan untuk menyeragamkan kapitalisasi teks untuk pencarian atau tampilan konsisten."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `CONCAT() / ||` dalam topik Fungsi String & Tanggal SQL (SQL)?",
            "options": [
              "menggabungkan dua atau lebih kolom teks menjadi satu string utuh",
              "setiap kolom non-agregat di SELECT wajib tercantum pada klausa GROUP BY",
              "menghapus baris tertentu dari tabel tanpa merusak struktur tabelnya",
              "mengambil tanggal atau timestamp waktu server database saat query dieksekusi"
            ],
            "a": 0,
            "explain": "CONCAT() / || berperan untuk menggabungkan dua atau lebih kolom teks menjadi satu string utuh."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode SQL berikut agar dapat mengembalikan nilai non-NULL pertama dari daftar argumen sebagai nilai cadangan:",
            "code": "SELECT ___(nickname, nama) FROM users;",
            "accept": [
              "COALESCE"
            ],
            "explain": "Gunakan COALESCE untuk mengembalikan nilai non-NULL pertama dari daftar argumen sebagai nilai cadangan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `CURRENT_DATE / NOW()` dalam topik Fungsi String & Tanggal SQL (SQL)?",
            "options": [
              "mempertahankan seluruh baris tabel kiri meski tidak punya pasangan di tabel kanan (diisi NULL)",
              "memakai SELF JOIN untuk menemukan entri duplikat atau pasangan jadwal yang bertabrakan",
              "mengambil tanggal atau timestamp waktu server database saat query dieksekusi",
              "memakai hasil subquery sebagai tabel sementara untuk diolah pada query luar"
            ],
            "a": 2,
            "explain": "CURRENT_DATE / NOW() berperan untuk mengambil tanggal atau timestamp waktu server database saat query dieksekusi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `DATE_TRUNC / EXTRACT` dalam topik Fungsi String & Tanggal SQL (SQL)?",
            "options": [
              "subquery yang merujuk kolom dari query luar sehingga dievaluasi per baris kandidat",
              "menggabungkan hasil dua query secara vertikal tanpa biaya penghapusan duplikat (lebih cepat)",
              "menghapus tabel beserta seluruh isinya secara aman tanpa error bila tabel belum ada",
              "memotong atau mengekstrak bagian tahun, bulan, atau hari untuk laporan berkala"
            ],
            "a": 3,
            "explain": "DATE_TRUNC / EXTRACT berperan untuk memotong atau mengekstrak bagian tahun, bulan, atau hari untuk laporan berkala."
          }
        ]
      },
      {
        "id": "sql-10",
        "level": "Dasar",
        "title": "CASE WHEN & Logika Kondisional",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada SQL (CASE WHEN & Logika Kondisional), konsep atau sintaks yang berfungsi untuk membuat percabangan nilai kondisional langsung di dalam query SELECT adalah",
            "options": [
              "CREATE TABLE",
              "Abstraksi Keamanan View",
              "CASE WHEN ... THEN ... ELSE ... END",
              "Top-N per Group"
            ],
            "a": 2,
            "explain": "CASE WHEN ... THEN ... ELSE ... END digunakan untuk membuat percabangan nilai kondisional langsung di dalam query SELECT."
          },
          {
            "type": "mc",
            "q": "Pada SQL (CASE WHEN & Logika Kondisional), konsep atau sintaks yang berfungsi untuk menggabungkan SUM(CASE WHEN ...) untuk membuat ringkasan pivot beberapa kategori dalam satu query adalah",
            "options": [
              "Running Total (SUM OVER ORDER BY)",
              "EXPLAIN ANALYZE",
              "SARGable Query",
              "Conditional Aggregation"
            ],
            "a": 3,
            "explain": "Conditional Aggregation digunakan untuk menggabungkan SUM(CASE WHEN ...) untuk membuat ringkasan pivot beberapa kategori dalam satu query."
          },
          {
            "type": "mc",
            "q": "Pada SQL (CASE WHEN & Logika Kondisional), konsep atau sintaks yang berfungsi untuk mengembalikan NULL bila kedua nilai sama — berguna mencegah error pembagian dengan nol adalah",
            "options": [
              "NULLIF(a, b)",
              "Covering Index (INCLUDE)",
              "Isolation Levels (READ COMMITTED / SERIALIZABLE)",
              "Parameterized Query ($1 / ?)"
            ],
            "a": 0,
            "explain": "NULLIF(a, b) digunakan untuk mengembalikan NULL bila kedua nilai sama — berguna mencegah error pembagian dengan nol."
          },
          {
            "type": "mc",
            "q": "Pada SQL (CASE WHEN & Logika Kondisional), konsep atau sintaks yang berfungsi untuk mengonversi nilai dari satu tipe data ke tipe lain secara eksplisit (mis. teks ke integer) adalah",
            "options": [
              "Kapan JSONB vs Kolom Relasional",
              "CAST / ::type",
              "Expand-and-Contract Pattern",
              "LIKE & Wildcard (%)"
            ],
            "a": 1,
            "explain": "CAST / ::type digunakan untuk mengonversi nilai dari satu tipe data ke tipe lain secara eksplisit (mis. teks ke integer)."
          },
          {
            "type": "mc",
            "q": "Pada SQL (CASE WHEN & Logika Kondisional), konsep atau sintaks yang berfungsi untuk berhenti pada kondisi WHEN pertama yang bernilai benar dari atas ke bawah adalah",
            "options": [
              "IN (...)",
              "NULLS LAST / FIRST",
              "Urutan Evaluasi CASE",
              "HAVING"
            ],
            "a": 2,
            "explain": "Urutan Evaluasi CASE digunakan untuk berhenti pada kondisi WHEN pertama yang bernilai benar dari atas ke bawah."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode SQL berikut agar dapat membuat percabangan nilai kondisional langsung di dalam query SELECT:",
            "code": "SELECT ___ WHEN skor >= 80 THEN 'Lulus' ELSE 'Ulang' END;",
            "accept": [
              "CASE"
            ],
            "explain": "Gunakan CASE untuk membuat percabangan nilai kondisional langsung di dalam query SELECT."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Conditional Aggregation` dalam topik CASE WHEN & Logika Kondisional (SQL)?",
            "options": [
              "menggabungkan sebuah tabel dengan dirinya sendiri memakai dua alias berbeda (mis. karyawan & manajer)",
              "memeriksa keberadaan baris terkait secara efisien karena berhenti segera saat 1 kecocokan ditemukan",
              "optimasi planner SQL modern yang menggabungkan CTE agar tetap memanfaatkan indeks tabel",
              "menggabungkan SUM(CASE WHEN ...) untuk membuat ringkasan pivot beberapa kategori dalam satu query"
            ],
            "a": 3,
            "explain": "Conditional Aggregation berperan untuk menggabungkan SUM(CASE WHEN ...) untuk membuat ringkasan pivot beberapa kategori dalam satu query."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `NULLIF(a, b)` dalam topik CASE WHEN & Logika Kondisional (SQL)?",
            "options": [
              "mengembalikan NULL bila kedua nilai sama — berguna mencegah error pembagian dengan nol",
              "menjalankan iterasi hierarki struktur organisasi atau deret tanggal langsung di SQL",
              "mendefinisikan struktur tabel baru beserta kolom, tipe data, dan constraint",
              "membatasi akses kolom sensitif (seperti password_hash) dengan memberi izin hanya ke View"
            ],
            "a": 0,
            "explain": "NULLIF(a, b) berperan untuk mengembalikan NULL bila kedua nilai sama — berguna mencegah error pembagian dengan nol."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `CAST / ::type` dalam topik CASE WHEN & Logika Kondisional (SQL)?",
            "options": [
              "menyimpan hasil query berat secara fisik di disk agar baca laporan instan (perlu REFRESH berkala)",
              "mengonversi nilai dari satu tipe data ke tipe lain secara eksplisit (mis. teks ke integer)",
              "menghitung akumulasi kumulatif dari baris pertama hingga baris saat ini",
              "menjalankan query dan menampilkan rencana eksekusi aktual beserta waktu nyata tiap node"
            ],
            "a": 1,
            "explain": "CAST / ::type berperan untuk mengonversi nilai dari satu tipe data ke tipe lain secara eksplisit (mis. teks ke integer)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Urutan Evaluasi CASE` dalam topik CASE WHEN & Logika Kondisional (SQL)?",
            "options": [
              "membagi baris terurut ke dalam 4 kelompok kuartil berukuran hampir merata",
              "menyertakan kolom tambahan di indeks agar query tuntas lewat Index Only Scan tanpa buka tabel",
              "berhenti pada kondisi WHEN pertama yang bernilai benar dari atas ke bawah",
              "mengatur keseimbangan antara konsistensi baca dan tingkat paralelisme transaksi"
            ],
            "a": 2,
            "explain": "Urutan Evaluasi CASE berperan untuk berhenti pada kondisi WHEN pertama yang bernilai benar dari atas ke bawah."
          }
        ]
      },
      {
        "id": "sql-11",
        "level": "Menengah",
        "title": "JOIN",
        "exercises": [
          {
            "type": "mc",
            "q": "JOIN dipakai untuk:",
            "options": [
              "Menggabungkan baris dari 2+ tabel lewat relasi",
              "Menghapus tabel",
              "Membuat tabel baru kosong",
              "Mengurutkan data"
            ],
            "a": 0,
            "explain": "Contoh: users ⋈ orders ON users.id = orders.user_id."
          },
          {
            "type": "fill",
            "q": "Lengkapi klausa relasi JOIN:",
            "code": "SELECT * FROM users u\nJOIN orders o ___ u.id = o.user_id;",
            "accept": [
              "on"
            ],
            "explain": "ON = kondisi kecocokan antar tabel."
          },
          {
            "type": "mc",
            "q": "INNER JOIN mengembalikan:",
            "options": [
              "Semua baris kedua tabel",
              "Hanya baris yang cocok di kedua tabel",
              "Baris kiri saja",
              "Baris kanan saja"
            ],
            "a": 1,
            "explain": "INNER = irisan (harus ada pasangan di kedua sisi)."
          },
          {
            "type": "fill",
            "q": "JOIN yang tetap menampilkan semua baris tabel kiri disebut:",
            "code": "SELECT * FROM users u ___ JOIN orders o ON u.id = o.user_id;",
            "accept": [
              "left"
            ],
            "explain": "LEFT JOIN = semua kiri + yang cocok dari kanan."
          },
          {
            "type": "mc",
            "q": "Risiko JOIN tanpa ON yang benar:",
            "options": [
              "Data lebih akurat",
              "Kartesian (kombinasi besar tak diinginkan)",
              "Query gagal selalu",
              "Tabel terhapus"
            ],
            "a": 1,
            "explain": "Tanpa ON, tiap baris kiri × tiap baris kanan → ledakan baris."
          },
          {
            "type": "mc",
            "q": "Jenis JOIN yang hanya mengembalikan baris yang memiliki kecocokan di kedua tabel:",
            "options": [
              "INNER JOIN",
              "LEFT JOIN",
              "RIGHT JOIN",
              "CROSS JOIN"
            ],
            "a": 0,
            "explain": "INNER JOIN menghasilkan irisan data yang cocok di kedua sisi."
          },
          {
            "type": "fill",
            "q": "Lengkapi kolom yang menjadi kunci relasi di sisi tabel pembeli:",
            "code": "SELECT * FROM pesanan\nINNER JOIN pembeli ON pesanan.user_id = pembeli.___;",
            "accept": [
              "id"
            ],
            "explain": "Kunci relasi ON pesanan.user_id = pembeli.id."
          },
          {
            "type": "arrange",
            "q": "Susun query INNER JOIN standar:",
            "blocks": [
              "SELECT p.id, u.nama",
              "FROM pesanan p",
              "INNER JOIN users u ON p.user_id = u.id;"
            ],
            "explain": "Struktur join 2 tabel."
          },
          {
            "type": "mc",
            "q": "Karakteristik LEFT JOIN:",
            "options": [
              "Mengembalikan semua baris dari tabel kiri, dan baris yang cocok dari tabel kanan (NULL jika tidak ada)",
              "Hanya baris yang cocok",
              "Semua baris tabel kanan",
              "Menghapus data kosong"
            ],
            "a": 0,
            "explain": "LEFT JOIN mempertahankan semua rekaman tabel kiri."
          },
          {
            "type": "fill",
            "q": "Gunakan klausa LEFT JOIN:\nSELECT * FROM users\n___ JOIN transaksi ON users.id = transaksi.user_id;",
            "code": "SELECT * FROM users\n___ JOIN transaksi ON users.id = transaksi.user_id;",
            "accept": [
              "LEFT",
              "left"
            ],
            "explain": "LEFT JOIN."
          }
        ]
      },
      {
        "id": "sql-12",
        "level": "Menengah",
        "title": "Agregat & GROUP BY",
        "exercises": [
          {
            "type": "mc",
            "q": "COUNT(*) menghitung:",
            "options": [
              "Jumlah kolom",
              "Jumlah baris hasil query",
              "Jumlah tabel",
              "Ukuran database"
            ],
            "a": 1,
            "explain": "COUNT(*) = jumlah baris."
          },
          {
            "type": "fill",
            "q": "Jumlahkan semua price:",
            "code": "SELECT ___(price) FROM products;",
            "accept": [
              "sum"
            ],
            "explain": "SUM = total nilai kolom numerik."
          },
          {
            "type": "mc",
            "q": "Rata-rata umur pengguna memakai:",
            "options": [
              "MID(age)",
              "AVG(age)",
              "MEAN(age)",
              "AVERAGE(age)"
            ],
            "a": 1,
            "explain": "AVG = nilai rata-rata."
          },
          {
            "type": "arrange",
            "q": "Susun query: jumlah user per kota:",
            "blocks": [
              "SELECT city, COUNT(*)",
              "FROM users",
              "GROUP BY city"
            ],
            "explain": "GROUP BY mengelompokkan baris sebelum agregasi."
          },
          {
            "type": "fill",
            "q": "Lengkapi kolom pengelompokan agar sesuai dengan kolom yang diseleksi:",
            "code": "SELECT bulan, SUM(total) FROM sales GROUP BY ___;",
            "accept": [
              "bulan",
              "month"
            ],
            "explain": "Kolom yang di-SELECT di luar agregat harus ada di GROUP BY."
          },
          {
            "type": "mc",
            "q": "Klausa GROUP BY digunakan untuk:",
            "options": [
              "Mengelompokkan baris data yang memiliki nilai kolom yang sama ke ringkasan agregat",
              "Mengurutkan alfabet",
              "Menghapus duplikat saja",
              "Membuat tabel baru"
            ],
            "a": 0,
            "explain": "GROUP BY mengelompokkan baris untuk fungsi agregasi."
          },
          {
            "type": "fill",
            "q": "Kelompokkan penjualan berdasarkan kategori:\nGROUP ___ kategori;",
            "code": "GROUP ___ kategori;",
            "accept": [
              "BY",
              "by"
            ],
            "explain": "Jawaban yang tepat adalah GROUP BY sesuai konsep Agregat & GROUP BY di SQL."
          },
          {
            "type": "arrange",
            "q": "Susun query GROUP BY dengan COUNT:",
            "blocks": [
              "SELECT kategori, COUNT(*)",
              "FROM barang",
              "GROUP BY kategori;"
            ],
            "explain": "SELECT col, COUNT(*) FROM ... GROUP BY col."
          },
          {
            "type": "mc",
            "q": "Perbedaan klausa HAVING dibanding WHERE:",
            "options": [
              "HAVING menyaring hasil setelah agregasi (GROUP BY), sedangkan WHERE menyaring baris sebelum agregasi",
              "Sama saja",
              "HAVING hanya untuk tanggal",
              "WHERE lebih lambat"
            ],
            "a": 0,
            "explain": "HAVING memfilter data berdasarkan fungsi agregat."
          },
          {
            "type": "fill",
            "q": "Filter grup yang memiliki jumlah > 5:\n___ COUNT(*) > 5;",
            "code": "___ COUNT(*) > 5;",
            "accept": [
              "HAVING",
              "having"
            ],
            "explain": "Jawaban yang tepat adalah HAVING sesuai konsep Agregat & GROUP BY di SQL."
          }
        ]
      },
      {
        "id": "sql-13",
        "level": "Menengah",
        "title": "INNER JOIN & Relasi Tabel",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada SQL (INNER JOIN & Relasi Tabel), konsep atau sintaks yang berfungsi untuk menggabungkan hanya baris yang memiliki pasangan kunci cocok di kedua tabel adalah",
            "options": [
              "Qualified Column (u.id)",
              "SELF JOIN",
              "EXISTS / NOT EXISTS",
              "INNER JOIN ... ON"
            ],
            "a": 3,
            "explain": "INNER JOIN ... ON digunakan untuk menggabungkan hanya baris yang memiliki pasangan kunci cocok di kedua tabel."
          },
          {
            "type": "mc",
            "q": "Pada SQL (INNER JOIN & Relasi Tabel), konsep atau sintaks yang berfungsi untuk menyingkat nama tabel pada query JOIN agar lebih ringkas dan menghindari ambiguitas kolom adalah",
            "options": [
              "Table Alias (p / u)",
              "WHERE id IN (SELECT ...)",
              "WITH RECURSIVE",
              "CREATE TABLE"
            ],
            "a": 0,
            "explain": "Table Alias (p / u) digunakan untuk menyingkat nama tabel pada query JOIN agar lebih ringkas dan menghindari ambiguitas kolom."
          },
          {
            "type": "mc",
            "q": "Pada SQL (INNER JOIN & Relasi Tabel), konsep atau sintaks yang berfungsi untuk merangkai tiga tabel atau lebih (mis. orders → order_items → products) dalam satu query adalah",
            "options": [
              "Syarat Jumlah & Tipe Kolom",
              "Multi-Table JOIN",
              "Materialized View",
              "Running Total (SUM OVER ORDER BY)"
            ],
            "a": 1,
            "explain": "Multi-Table JOIN digunakan untuk merangkai tiga tabel atau lebih (mis. orders → order_items → products) dalam satu query."
          },
          {
            "type": "mc",
            "q": "Pada SQL (INNER JOIN & Relasi Tabel), konsep atau sintaks yang berfungsi untuk menyebutkan prefiks alias tabel saat kedua tabel memiliki nama kolom identik seperti id adalah",
            "options": [
              "RANK() vs DENSE_RANK()",
              "NTILE(4)",
              "Qualified Column (u.id)",
              "Covering Index (INCLUDE)"
            ],
            "a": 2,
            "explain": "Qualified Column (u.id) digunakan untuk menyebutkan prefiks alias tabel saat kedua tabel memiliki nama kolom identik seperti id."
          },
          {
            "type": "mc",
            "q": "Pada SQL (INNER JOIN & Relasi Tabel), konsep atau sintaks yang berfungsi untuk meletakkan syarat penghubung antar tabel di ON dan syarat penyaringan bisnis di WHERE adalah",
            "options": [
              "Composite Index (a, b)",
              "Deadlock",
              "Kapan JSONB vs Kolom Relasional",
              "Join Condition ON vs WHERE"
            ],
            "a": 3,
            "explain": "Join Condition ON vs WHERE digunakan untuk meletakkan syarat penghubung antar tabel di ON dan syarat penyaringan bisnis di WHERE."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode SQL berikut agar dapat menggabungkan hanya baris yang memiliki pasangan kunci cocok di kedua tabel:",
            "code": "SELECT * FROM pesanan ___ JOIN users ON pesanan.user_id = users.id;",
            "accept": [
              "INNER"
            ],
            "explain": "Gunakan INNER untuk menggabungkan hanya baris yang memiliki pasangan kunci cocok di kedua tabel."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Table Alias (p / u)` dalam topik INNER JOIN & Relasi Tabel (SQL)?",
            "options": [
              "menyingkat nama tabel pada query JOIN agar lebih ringkas dan menghindari ambiguitas kolom",
              "mengembalikan kolom baris yang baru disisipkan (seperti ID auto-increment) di PostgreSQL/SQLite",
              "menyeragamkan kapitalisasi teks untuk pencarian atau tampilan konsisten",
              "mengembalikan NULL bila kedua nilai sama — berguna mencegah error pembagian dengan nol"
            ],
            "a": 0,
            "explain": "Table Alias (p / u) berperan untuk menyingkat nama tabel pada query JOIN agar lebih ringkas dan menghindari ambiguitas kolom."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Multi-Table JOIN` dalam topik INNER JOIN & Relasi Tabel (SQL)?",
            "options": [
              "menggabungkan SUM(CASE WHEN ...) untuk membuat ringkasan pivot beberapa kategori dalam satu query",
              "merangkai tiga tabel atau lebih (mis. orders → order_items → products) dalam satu query",
              "menyebutkan prefiks alias tabel saat kedua tabel memiliki nama kolom identik seperti id",
              "menggabungkan sebuah tabel dengan dirinya sendiri memakai dua alias berbeda (mis. karyawan & manajer)"
            ],
            "a": 1,
            "explain": "Multi-Table JOIN berperan untuk merangkai tiga tabel atau lebih (mis. orders → order_items → products) dalam satu query."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Qualified Column (u.id)` dalam topik INNER JOIN & Relasi Tabel (SQL)?",
            "options": [
              "menghasilkan perkalian Cartesian seluruh kombinasi pasangan baris dari dua tabel",
              "menyaring baris berdasarkan himpunan hasil yang dikembalikan query bagian dalam",
              "menyebutkan prefiks alias tabel saat kedua tabel memiliki nama kolom identik seperti id",
              "menjalankan iterasi hierarki struktur organisasi atau deret tanggal langsung di SQL"
            ],
            "a": 2,
            "explain": "Qualified Column (u.id) berperan untuk menyebutkan prefiks alias tabel saat kedua tabel memiliki nama kolom identik seperti id."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Join Condition ON vs WHERE` dalam topik INNER JOIN & Relasi Tabel (SQL)?",
            "options": [
              "CTE dapat direferensikan berulang kali dan membuat struktur query jauh lebih terawat",
              "semua query yang digabung dengan operator himpunan wajib memiliki jumlah dan tipe kolom kompatibel",
              "menyimpan hasil query berat secara fisik di disk agar baca laporan instan (perlu REFRESH berkala)",
              "meletakkan syarat penghubung antar tabel di ON dan syarat penyaringan bisnis di WHERE"
            ],
            "a": 3,
            "explain": "Join Condition ON vs WHERE berperan untuk meletakkan syarat penghubung antar tabel di ON dan syarat penyaringan bisnis di WHERE."
          }
        ]
      },
      {
        "id": "sql-14",
        "level": "Menengah",
        "title": "LEFT, RIGHT & FULL OUTER JOIN",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada SQL (LEFT, RIGHT & FULL OUTER JOIN), konsep atau sintaks yang berfungsi untuk mempertahankan seluruh baris tabel kiri meski tidak punya pasangan di tabel kanan (diisi NULL) adalah",
            "options": [
              "CHECK & DEFAULT Constraint",
              "ROW_NUMBER()",
              "LEFT JOIN",
              "ROWS BETWEEN 6 PRECEDING AND CURRENT ROW"
            ],
            "a": 2,
            "explain": "LEFT JOIN digunakan untuk mempertahankan seluruh baris tabel kiri meski tidak punya pasangan di tabel kanan (diisi NULL)."
          },
          {
            "type": "mc",
            "q": "Pada SQL (LEFT, RIGHT & FULL OUTER JOIN), konsep atau sintaks yang berfungsi untuk menemukan baris di tabel kiri yang sama sekali tidak memiliki relasi di tabel kanan adalah",
            "options": [
              "FIRST_VALUE() & LAST_VALUE()",
              "Estimasi Rows vs Actual Rows",
              "SELECT ... FOR UPDATE",
              "Anti-Join (LEFT JOIN + IS NULL)"
            ],
            "a": 3,
            "explain": "Anti-Join (LEFT JOIN + IS NULL) digunakan untuk menemukan baris di tabel kiri yang sama sekali tidak memiliki relasi di tabel kanan."
          },
          {
            "type": "mc",
            "q": "Pada SQL (LEFT, RIGHT & FULL OUTER JOIN), konsep atau sintaks yang berfungsi untuk mempertahankan seluruh baris tabel kanan beserta pasangan yang cocok dari tabel kiri adalah",
            "options": [
              "RIGHT JOIN",
              "BEGIN, COMMIT & ROLLBACK",
              "GIN Index pada JSONB",
              "Audit Logging Perubahan"
            ],
            "a": 0,
            "explain": "RIGHT JOIN digunakan untuk mempertahankan seluruh baris tabel kanan beserta pasangan yang cocok dari tabel kiri."
          },
          {
            "type": "mc",
            "q": "Pada SQL (LEFT, RIGHT & FULL OUTER JOIN), konsep atau sintaks yang berfungsi untuk menggabungkan seluruh baris dari kedua tabel baik yang berpasangan maupun tidak adalah",
            "options": [
              "Row-Level Security (RLS)",
              "FULL OUTER JOIN",
              "AND, OR, NOT",
              "SELECT DISTINCT"
            ],
            "a": 1,
            "explain": "FULL OUTER JOIN digunakan untuk menggabungkan seluruh baris dari kedua tabel baik yang berpasangan maupun tidak."
          },
          {
            "type": "mc",
            "q": "Pada SQL (LEFT, RIGHT & FULL OUTER JOIN), konsep atau sintaks yang berfungsi untuk menghasilkan perkalian Cartesian seluruh kombinasi pasangan baris dari dua tabel adalah",
            "options": [
              "LIMIT & OFFSET",
              "COUNT(DISTINCT kolom)",
              "CROSS JOIN",
              "INSERT INTO ... VALUES"
            ],
            "a": 2,
            "explain": "CROSS JOIN digunakan untuk menghasilkan perkalian Cartesian seluruh kombinasi pasangan baris dari dua tabel."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode SQL berikut agar dapat mempertahankan seluruh baris tabel kiri meski tidak punya pasangan di tabel kanan (diisi NULL):",
            "code": "SELECT u.nama FROM users u ___ JOIN orders o ON u.id = o.user_id;",
            "accept": [
              "LEFT"
            ],
            "explain": "Gunakan LEFT untuk mempertahankan seluruh baris tabel kiri meski tidak punya pasangan di tabel kanan (diisi NULL)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Anti-Join (LEFT JOIN + IS NULL)` dalam topik LEFT, RIGHT & FULL OUTER JOIN (SQL)?",
            "options": [
              "menelusuri kedalaman hierarki tak terbatas secara bersih di SQL modern",
              "merangkai beberapa blok CTE berurutan dipisahkan koma untuk memecah laporan bertahap",
              "mengembalikan baris dari query pertama yang tidak muncul pada query kedua",
              "menemukan baris di tabel kiri yang sama sekali tidak memiliki relasi di tabel kanan"
            ],
            "a": 3,
            "explain": "Anti-Join (LEFT JOIN + IS NULL) berperan untuk menemukan baris di tabel kiri yang sama sekali tidak memiliki relasi di tabel kanan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `RIGHT JOIN` dalam topik LEFT, RIGHT & FULL OUTER JOIN (SQL)?",
            "options": [
              "mempertahankan seluruh baris tabel kanan beserta pasangan yang cocok dari tabel kiri",
              "mengembalikan hanya baris yang muncul di kedua hasil query sekaligus",
              "menegakkan aturan nilai kolom (mis. harga >= 0) dan nilai bawaan di level database",
              "memberi nomor urut unik berurutan 1, 2, 3 pada tiap baris di dalam partisi"
            ],
            "a": 0,
            "explain": "RIGHT JOIN berperan untuk mempertahankan seluruh baris tabel kanan beserta pasangan yang cocok dari tabel kiri."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `FULL OUTER JOIN` dalam topik LEFT, RIGHT & FULL OUTER JOIN (SQL)?",
            "options": [
              "menghitung agregasi atau peringkat per kelompok tanpa menciutkan jumlah baris hasil",
              "menggabungkan seluruh baris dari kedua tabel baik yang berpasangan maupun tidak",
              "mengambil nilai awal dan akhir dalam bingkai (frame) jendela aktif",
              "ketimpangan besar menandakan statistik tabel usang dan perlu menjalankan perintah ANALYZE"
            ],
            "a": 1,
            "explain": "FULL OUTER JOIN berperan untuk menggabungkan seluruh baris dari kedua tabel baik yang berpasangan maupun tidak."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `CROSS JOIN` dalam topik LEFT, RIGHT & FULL OUTER JOIN (SQL)?",
            "options": [
              "strategi planner menggabungkan tabel besar (Hash Join) vs tabel kecil terindeks (Nested Loop)",
              "mengelompokkan beberapa perubahan SQL agar atomik — berhasil semua atau batal semua",
              "menghasilkan perkalian Cartesian seluruh kombinasi pasangan baris dari dua tabel",
              "mempercepat pencarian kunci dan nilai bersarang di dalam kolom JSONB secara drastis"
            ],
            "a": 2,
            "explain": "CROSS JOIN berperan untuk menghasilkan perkalian Cartesian seluruh kombinasi pasangan baris dari dua tabel."
          }
        ]
      },
      {
        "id": "sql-15",
        "level": "Menengah",
        "title": "SELF JOIN & Data Hierarki",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada SQL (SELF JOIN & Data Hierarki), konsep atau sintaks yang berfungsi untuk menggabungkan sebuah tabel dengan dirinya sendiri memakai dua alias berbeda (mis. karyawan & manajer) adalah",
            "options": [
              "JSONB (PostgreSQL)",
              "SELF JOIN",
              "Principle of Least Privilege DB",
              "Backup Sebelum Migrasi Destruktif"
            ],
            "a": 1,
            "explain": "SELF JOIN digunakan untuk menggabungkan sebuah tabel dengan dirinya sendiri memakai dua alias berbeda (mis. karyawan & manajer)."
          },
          {
            "type": "mc",
            "q": "Pada SQL (SELF JOIN & Data Hierarki), konsep atau sintaks yang berfungsi untuk menyimpan pohon kategori bertingkat di satu tabel dengan referensi ke kolom id sendiri adalah",
            "options": [
              "Idempotent Migration",
              "ORDER BY ... DESC",
              "Adjacency List (parent_id)",
              "MIN() & MAX()"
            ],
            "a": 2,
            "explain": "Adjacency List (parent_id) digunakan untuk menyimpan pohon kategori bertingkat di satu tabel dengan referensi ke kolom id sendiri."
          },
          {
            "type": "mc",
            "q": "Pada SQL (SELF JOIN & Data Hierarki), konsep atau sintaks yang berfungsi untuk memakai SELF JOIN untuk menemukan entri duplikat atau pasangan jadwal yang bertabrakan adalah",
            "options": [
              "SUM() & AVG()",
              "Multi-Column GROUP BY",
              "UPDATE ... SET ... WHERE",
              "Membandingkan Baris Berpasangan"
            ],
            "a": 3,
            "explain": "Membandingkan Baris Berpasangan digunakan untuk memakai SELF JOIN untuk menemukan entri duplikat atau pasangan jadwal yang bertabrakan."
          },
          {
            "type": "mc",
            "q": "Pada SQL (SELF JOIN & Data Hierarki), konsep atau sintaks yang berfungsi untuk menghindari galat ambiguitas dengan memberi alias eksplisit seperti e1 dan e2 adalah",
            "options": [
              "Alias Wajib pada SELF JOIN",
              "ON CONFLICT / UPSERT",
              "CONCAT() / ||",
              "CAST / ::type"
            ],
            "a": 0,
            "explain": "Alias Wajib pada SELF JOIN digunakan untuk menghindari galat ambiguitas dengan memberi alias eksplisit seperti e1 dan e2."
          },
          {
            "type": "mc",
            "q": "Pada SQL (SELF JOIN & Data Hierarki), konsep atau sintaks yang berfungsi untuk menelusuri kedalaman hierarki tak terbatas secara bersih di SQL modern adalah",
            "options": [
              "NULLIF(a, b)",
              "Recursive CTE (WITH RECURSIVE)",
              "Join Condition ON vs WHERE",
              "Adjacency List (parent_id)"
            ],
            "a": 1,
            "explain": "Recursive CTE (WITH RECURSIVE) digunakan untuk menelusuri kedalaman hierarki tak terbatas secara bersih di SQL modern."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `SELF JOIN` dalam topik SELF JOIN & Data Hierarki (SQL)?",
            "options": [
              "menghapus tabel beserta seluruh isinya secara aman tanpa error bila tabel belum ada",
              "menggabungkan sebuah tabel dengan dirinya sendiri memakai dua alias berbeda (mis. karyawan & manajer)",
              "view sederhana dari satu tabel tanpa agregasi yang masih dapat menerima operasi UPDATE",
              "mengintip nilai dari baris berikutnya dalam urutan partisi tanpa perlu SELF JOIN"
            ],
            "a": 1,
            "explain": "SELF JOIN berperan untuk menggabungkan sebuah tabel dengan dirinya sendiri memakai dua alias berbeda (mis. karyawan & manajer)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Adjacency List (parent_id)` dalam topik SELF JOIN & Data Hierarki (SQL)?",
            "options": [
              "mengambil nilai dari baris sebelumnya dalam partisi — ideal untuk menghitung pertumbuhan harian",
              "menggunakan struktur B-Tree indeks untuk melompat langsung ke baris target jauh lebih cepat",
              "menyimpan pohon kategori bertingkat di satu tabel dengan referensi ke kolom id sendiri",
              "mengganti OFFSET besar yang lambat dengan WHERE id > last_id LIMIT 20"
            ],
            "a": 2,
            "explain": "Adjacency List (parent_id) berperan untuk menyimpan pohon kategori bertingkat di satu tabel dengan referensi ke kolom id sendiri."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Membandingkan Baris Berpasangan` dalam topik SELF JOIN & Data Hierarki (SQL)?",
            "options": [
              "mengindeks hanya sebagian baris penting (mis. status = 'pending') agar ukuran indeks sangat kecil",
              "menyimpan data JSON dalam format biner terurai yang mendukung indeks GIN cepat",
              "memberi akun aplikasi hanya izin SELECT/INSERT/UPDATE/DELETE, bukan hak DROP atau superuser",
              "memakai SELF JOIN untuk menemukan entri duplikat atau pasangan jadwal yang bertabrakan"
            ],
            "a": 3,
            "explain": "Membandingkan Baris Berpasangan berperan untuk memakai SELF JOIN untuk menemukan entri duplikat atau pasangan jadwal yang bertabrakan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Alias Wajib pada SELF JOIN` dalam topik SELF JOIN & Data Hierarki (SQL)?",
            "options": [
              "menghindari galat ambiguitas dengan memberi alias eksplisit seperti e1 dan e2",
              "menggabungkan input mentah langsung ke string SQL membuka celah kebocoran seluruh database",
              "menulis skrip migrasi aman (IF NOT EXISTS) agar tidak merusak saat dijalankan ulang",
              "mengurutkan hasil query dari nilai terbesar atau terbaru ke terkecil"
            ],
            "a": 0,
            "explain": "Alias Wajib pada SELF JOIN berperan untuk menghindari galat ambiguitas dengan memberi alias eksplisit seperti e1 dan e2."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Recursive CTE (WITH RECURSIVE)` dalam topik SELF JOIN & Data Hierarki (SQL)?",
            "options": [
              "memeriksa kolom kosong karena perbandingan = NULL selalu bernilai UNKNOWN",
              "menelusuri kedalaman hierarki tak terbatas secara bersih di SQL modern",
              "menjumlahkan total nilai dan menghitung rata-rata kolom numerik",
              "membuat agregasi berdasarkan kombinasi dua dimensi seperti tahun dan kategori"
            ],
            "a": 1,
            "explain": "Recursive CTE (WITH RECURSIVE) berperan untuk menelusuri kedalaman hierarki tak terbatas secara bersih di SQL modern."
          }
        ]
      },
      {
        "id": "sql-16",
        "level": "Menengah",
        "title": "Subquery (Query Bersarang)",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada SQL (Subquery (Query Bersarang)), konsep atau sintaks yang berfungsi untuk subquery yang mengembalikan tepat satu baris dan satu kolom untuk dibandingkan dengan = atau > adalah",
            "options": [
              "Scalar Subquery",
              "HAVING",
              "RETURNING id",
              "LOWER() & UPPER()"
            ],
            "a": 0,
            "explain": "Scalar Subquery digunakan untuk subquery yang mengembalikan tepat satu baris dan satu kolom untuk dibandingkan dengan = atau >."
          },
          {
            "type": "mc",
            "q": "Pada SQL (Subquery (Query Bersarang)), konsep atau sintaks yang berfungsi untuk menyaring baris berdasarkan himpunan hasil yang dikembalikan query bagian dalam adalah",
            "options": [
              "TRUNCATE TABLE",
              "WHERE id IN (SELECT ...)",
              "Conditional Aggregation",
              "Qualified Column (u.id)"
            ],
            "a": 1,
            "explain": "WHERE id IN (SELECT ...) digunakan untuk menyaring baris berdasarkan himpunan hasil yang dikembalikan query bagian dalam."
          },
          {
            "type": "mc",
            "q": "Pada SQL (Subquery (Query Bersarang)), konsep atau sintaks yang berfungsi untuk memeriksa keberadaan baris terkait secara efisien karena berhenti segera saat 1 kecocokan ditemukan adalah",
            "options": [
              "Multi-Table JOIN",
              "CROSS JOIN",
              "EXISTS / NOT EXISTS",
              "WHERE id IN (SELECT ...)"
            ],
            "a": 2,
            "explain": "EXISTS / NOT EXISTS digunakan untuk memeriksa keberadaan baris terkait secara efisien karena berhenti segera saat 1 kecocokan ditemukan."
          },
          {
            "type": "mc",
            "q": "Pada SQL (Subquery (Query Bersarang)), konsep atau sintaks yang berfungsi untuk subquery yang merujuk kolom dari query luar sehingga dievaluasi per baris kandidat adalah",
            "options": [
              "Scalar Subquery",
              "CTE vs Subquery",
              "Syarat Jumlah & Tipe Kolom",
              "Correlated Subquery"
            ],
            "a": 3,
            "explain": "Correlated Subquery digunakan untuk subquery yang merujuk kolom dari query luar sehingga dievaluasi per baris kandidat."
          },
          {
            "type": "mc",
            "q": "Pada SQL (Subquery (Query Bersarang)), konsep atau sintaks yang berfungsi untuk memakai hasil subquery sebagai tabel sementara untuk diolah pada query luar adalah",
            "options": [
              "Derived Table (FROM (SELECT ...))",
              "EXCEPT / MINUS",
              "CREATE VIEW",
              "RANK() vs DENSE_RANK()"
            ],
            "a": 0,
            "explain": "Derived Table (FROM (SELECT ...)) digunakan untuk memakai hasil subquery sebagai tabel sementara untuk diolah pada query luar."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Scalar Subquery` dalam topik Subquery (Query Bersarang) (SQL)?",
            "options": [
              "subquery yang mengembalikan tepat satu baris dan satu kolom untuk dibandingkan dengan = atau >",
              "mengatur keseimbangan antara konsistensi baca dan tingkat paralelisme transaksi",
              "memisahkan template SQL dari data input user agar karakter kutip tidak dieksekusi sebagai kode",
              "membangun indeks pada tabel produksi besar tanpa mengunci operasi tulis aplikasi"
            ],
            "a": 0,
            "explain": "Scalar Subquery berperan untuk subquery yang mengembalikan tepat satu baris dan satu kolom untuk dibandingkan dengan = atau >."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `WHERE id IN (SELECT ...)` dalam topik Subquery (Query Bersarang) (SQL)?",
            "options": [
              "menambah kolom baru dulu, migrasi data bertahap, baru menghapus kolom lama tanpa downtime",
              "menyaring baris berdasarkan himpunan hasil yang dikembalikan query bagian dalam",
              "mencari pola substring pada teks dengan % (banyak karakter) dan _ (satu karakter)",
              "menghitung jumlah total baris hasil query termasuk baris yang memiliki kolom NULL"
            ],
            "a": 1,
            "explain": "WHERE id IN (SELECT ...) berperan untuk menyaring baris berdasarkan himpunan hasil yang dikembalikan query bagian dalam."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode SQL berikut agar dapat memeriksa keberadaan baris terkait secara efisien karena berhenti segera saat 1 kecocokan ditemukan:",
            "code": "WHERE ___ (SELECT 1 FROM orders o WHERE o.user_id = u.id);",
            "accept": [
              "EXISTS"
            ],
            "explain": "Gunakan EXISTS untuk memeriksa keberadaan baris terkait secara efisien karena berhenti segera saat 1 kecocokan ditemukan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Correlated Subquery` dalam topik Subquery (Query Bersarang) (SQL)?",
            "options": [
              "menyalin baris hasil query dari satu tabel langsung ke tabel tujuan",
              "mengosongkan seluruh isi tabel jauh lebih cepat dari DELETE dan mereset counter auto-increment",
              "menggabungkan SUM(CASE WHEN ...) untuk membuat ringkasan pivot beberapa kategori dalam satu query",
              "subquery yang merujuk kolom dari query luar sehingga dievaluasi per baris kandidat"
            ],
            "a": 3,
            "explain": "Correlated Subquery berperan untuk subquery yang merujuk kolom dari query luar sehingga dievaluasi per baris kandidat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Derived Table (FROM (SELECT ...))` dalam topik Subquery (Query Bersarang) (SQL)?",
            "options": [
              "memakai hasil subquery sebagai tabel sementara untuk diolah pada query luar",
              "membuat percabangan nilai kondisional langsung di dalam query SELECT",
              "merangkai tiga tabel atau lebih (mis. orders → order_items → products) dalam satu query",
              "menghasilkan perkalian Cartesian seluruh kombinasi pasangan baris dari dua tabel"
            ],
            "a": 0,
            "explain": "Derived Table (FROM (SELECT ...)) berperan untuk memakai hasil subquery sebagai tabel sementara untuk diolah pada query luar."
          }
        ]
      },
      {
        "id": "sql-17",
        "level": "Menengah",
        "title": "CTE (Common Table Expression)",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada SQL (CTE (Common Table Expression)), konsep atau sintaks yang berfungsi untuk mendefinisikan hasil sementara bernama di atas query agar logika kompleks mudah dibaca adalah",
            "options": [
              "RIGHT JOIN",
              "Recursive CTE (WITH RECURSIVE)",
              "Multiple CTEs",
              "WITH cte_name AS (...)"
            ],
            "a": 3,
            "explain": "WITH cte_name AS (...) digunakan untuk mendefinisikan hasil sementara bernama di atas query agar logika kompleks mudah dibaca."
          },
          {
            "type": "mc",
            "q": "Pada SQL (CTE (Common Table Expression)), konsep atau sintaks yang berfungsi untuk merangkai beberapa blok CTE berurutan dipisahkan koma untuk memecah laporan bertahap adalah",
            "options": [
              "Multiple CTEs",
              "WITH cte_name AS (...)",
              "INTERSECT",
              "CHECK & DEFAULT Constraint"
            ],
            "a": 0,
            "explain": "Multiple CTEs digunakan untuk merangkai beberapa blok CTE berurutan dipisahkan koma untuk memecah laporan bertahap."
          },
          {
            "type": "mc",
            "q": "Pada SQL (CTE (Common Table Expression)), konsep atau sintaks yang berfungsi untuk CTE dapat direferensikan berulang kali dan membuat struktur query jauh lebih terawat adalah",
            "options": [
              "PRIMARY KEY & FOREIGN KEY",
              "CTE vs Subquery",
              "OVER (PARTITION BY ...)",
              "FIRST_VALUE() & LAST_VALUE()"
            ],
            "a": 1,
            "explain": "CTE vs Subquery digunakan untuk CTE dapat direferensikan berulang kali dan membuat struktur query jauh lebih terawat."
          },
          {
            "type": "mc",
            "q": "Pada SQL (CTE (Common Table Expression)), konsep atau sintaks yang berfungsi untuk menjalankan iterasi hierarki struktur organisasi atau deret tanggal langsung di SQL adalah",
            "options": [
              "LEAD(kolom, 1)",
              "Hash Join vs Nested Loop",
              "WITH RECURSIVE",
              "BEGIN, COMMIT & ROLLBACK"
            ],
            "a": 2,
            "explain": "WITH RECURSIVE digunakan untuk menjalankan iterasi hierarki struktur organisasi atau deret tanggal langsung di SQL."
          },
          {
            "type": "mc",
            "q": "Pada SQL (CTE (Common Table Expression)), konsep atau sintaks yang berfungsi untuk optimasi planner SQL modern yang menggabungkan CTE agar tetap memanfaatkan indeks tabel adalah",
            "options": [
              "Keyset Pagination (Seek Method)",
              "Operator -> dan ->>",
              "Row-Level Security (RLS)",
              "Materialized vs Inlined CTE"
            ],
            "a": 3,
            "explain": "Materialized vs Inlined CTE digunakan untuk optimasi planner SQL modern yang menggabungkan CTE agar tetap memanfaatkan indeks tabel."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode SQL berikut agar dapat mendefinisikan hasil sementara bernama di atas query agar logika kompleks mudah dibaca:",
            "code": "___ ringkasan AS (SELECT user_id, COUNT(*) c FROM orders GROUP BY user_id) SELECT * FROM ringkasan;",
            "accept": [
              "WITH"
            ],
            "explain": "Gunakan WITH untuk mendefinisikan hasil sementara bernama di atas query agar logika kompleks mudah dibaca."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Multiple CTEs` dalam topik CTE (Common Table Expression) (SQL)?",
            "options": [
              "merangkai beberapa blok CTE berurutan dipisahkan koma untuk memecah laporan bertahap",
              "menjalankan UPDATE atau DELETE tanpa WHERE akan mengubah atau menghapus seluruh isi tabel",
              "memotong atau mengekstrak bagian tahun, bulan, atau hari untuk laporan berkala",
              "menyingkat nama tabel pada query JOIN agar lebih ringkas dan menghindari ambiguitas kolom"
            ],
            "a": 0,
            "explain": "Multiple CTEs berperan untuk merangkai beberapa blok CTE berurutan dipisahkan koma untuk memecah laporan bertahap."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `CTE vs Subquery` dalam topik CTE (Common Table Expression) (SQL)?",
            "options": [
              "menggabungkan hanya baris yang memiliki pasangan kunci cocok di kedua tabel",
              "CTE dapat direferensikan berulang kali dan membuat struktur query jauh lebih terawat",
              "mempertahankan seluruh baris tabel kanan beserta pasangan yang cocok dari tabel kiri",
              "menelusuri kedalaman hierarki tak terbatas secara bersih di SQL modern"
            ],
            "a": 1,
            "explain": "CTE vs Subquery berperan untuk CTE dapat direferensikan berulang kali dan membuat struktur query jauh lebih terawat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `WITH RECURSIVE` dalam topik CTE (Common Table Expression) (SQL)?",
            "options": [
              "menghindari galat ambiguitas dengan memberi alias eksplisit seperti e1 dan e2",
              "mendefinisikan hasil sementara bernama di atas query agar logika kompleks mudah dibaca",
              "menjalankan iterasi hierarki struktur organisasi atau deret tanggal langsung di SQL",
              "mengembalikan hanya baris yang muncul di kedua hasil query sekaligus"
            ],
            "a": 2,
            "explain": "WITH RECURSIVE berperan untuk menjalankan iterasi hierarki struktur organisasi atau deret tanggal langsung di SQL."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Materialized vs Inlined CTE` dalam topik CTE (Common Table Expression) (SQL)?",
            "options": [
              "menggabungkan hasil dua query sekaligus menghapus baris duplikat secara otomatis",
              "menjamin identitas unik tiap baris dan integritas rujukan antar tabel relasional",
              "menghitung agregasi atau peringkat per kelompok tanpa menciutkan jumlah baris hasil",
              "optimasi planner SQL modern yang menggabungkan CTE agar tetap memanfaatkan indeks tabel"
            ],
            "a": 3,
            "explain": "Materialized vs Inlined CTE berperan untuk optimasi planner SQL modern yang menggabungkan CTE agar tetap memanfaatkan indeks tabel."
          }
        ]
      },
      {
        "id": "sql-18",
        "level": "Menengah",
        "title": "UNION, INTERSECT & EXCEPT",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada SQL (UNION, INTERSECT & EXCEPT), konsep atau sintaks yang berfungsi untuk menggabungkan hasil dua query secara vertikal tanpa biaya penghapusan duplikat (lebih cepat) adalah",
            "options": [
              "REFRESH MATERIALIZED VIEW",
              "LAG(kolom, 1)",
              "UNION ALL",
              "Index Scan & Index Only Scan"
            ],
            "a": 2,
            "explain": "UNION ALL digunakan untuk menggabungkan hasil dua query secara vertikal tanpa biaya penghapusan duplikat (lebih cepat)."
          },
          {
            "type": "mc",
            "q": "Pada SQL (UNION, INTERSECT & EXCEPT), konsep atau sintaks yang berfungsi untuk menggabungkan hasil dua query sekaligus menghapus baris duplikat secara otomatis adalah",
            "options": [
              "Seq Scan (Full Table Scan)",
              "Partial Index (WHERE ...)",
              "JSONB (PostgreSQL)",
              "UNION"
            ],
            "a": 3,
            "explain": "UNION digunakan untuk menggabungkan hasil dua query sekaligus menghapus baris duplikat secara otomatis."
          },
          {
            "type": "mc",
            "q": "Pada SQL (UNION, INTERSECT & EXCEPT), konsep atau sintaks yang berfungsi untuk mengembalikan hanya baris yang muncul di kedua hasil query sekaligus adalah",
            "options": [
              "INTERSECT",
              "MVCC (Multi-Version Concurrency Control)",
              "Bahaya String Concatenation",
              "Idempotent Migration"
            ],
            "a": 0,
            "explain": "INTERSECT digunakan untuk mengembalikan hanya baris yang muncul di kedua hasil query sekaligus."
          },
          {
            "type": "mc",
            "q": "Pada SQL (UNION, INTERSECT & EXCEPT), konsep atau sintaks yang berfungsi untuk mengembalikan baris dari query pertama yang tidak muncul pada query kedua adalah",
            "options": [
              "CREATE INDEX CONCURRENTLY",
              "EXCEPT / MINUS",
              "IS NULL / IS NOT NULL",
              "SUM() & AVG()"
            ],
            "a": 1,
            "explain": "EXCEPT / MINUS digunakan untuk mengembalikan baris dari query pertama yang tidak muncul pada query kedua."
          },
          {
            "type": "mc",
            "q": "Pada SQL (UNION, INTERSECT & EXCEPT), konsep atau sintaks yang berfungsi untuk semua query yang digabung dengan operator himpunan wajib memiliki jumlah dan tipe kolom kompatibel adalah",
            "options": [
              "COUNT(*)",
              "WHERE vs HAVING",
              "Syarat Jumlah & Tipe Kolom",
              "ON CONFLICT / UPSERT"
            ],
            "a": 2,
            "explain": "Syarat Jumlah & Tipe Kolom digunakan untuk semua query yang digabung dengan operator himpunan wajib memiliki jumlah dan tipe kolom kompatibel."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode SQL berikut agar dapat menggabungkan hasil dua query secara vertikal tanpa biaya penghapusan duplikat (lebih cepat):",
            "code": "SELECT email FROM siswa ___ ALL SELECT email FROM guru;",
            "accept": [
              "UNION"
            ],
            "explain": "Gunakan UNION untuk menggabungkan hasil dua query secara vertikal tanpa biaya penghapusan duplikat (lebih cepat)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `UNION` dalam topik UNION, INTERSECT & EXCEPT (SQL)?",
            "options": [
              "subquery yang merujuk kolom dari query luar sehingga dievaluasi per baris kandidat",
              "menggabungkan hasil dua query secara vertikal tanpa biaya penghapusan duplikat (lebih cepat)",
              "menghapus tabel beserta seluruh isinya secara aman tanpa error bila tabel belum ada",
              "menggabungkan hasil dua query sekaligus menghapus baris duplikat secara otomatis"
            ],
            "a": 3,
            "explain": "UNION berperan untuk menggabungkan hasil dua query sekaligus menghapus baris duplikat secara otomatis."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `INTERSECT` dalam topik UNION, INTERSECT & EXCEPT (SQL)?",
            "options": [
              "mengembalikan hanya baris yang muncul di kedua hasil query sekaligus",
              "menambahkan kolom baru ke tabel yang sudah ada tanpa kehilangan data lama",
              "memperbarui snapshot data Materialized View ketika data tabel sumber berubah",
              "mengambil nilai dari baris sebelumnya dalam partisi — ideal untuk menghitung pertumbuhan harian"
            ],
            "a": 0,
            "explain": "INTERSECT berperan untuk mengembalikan hanya baris yang muncul di kedua hasil query sekaligus."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `EXCEPT / MINUS` dalam topik UNION, INTERSECT & EXCEPT (SQL)?",
            "options": [
              "menggabungkan ROW_NUMBER() di CTE lalu WHERE rn <= 3 untuk mengambil 3 item teratas per kategori",
              "mengembalikan baris dari query pertama yang tidak muncul pada query kedua",
              "membaca seluruh baris tabel satu per satu — lambat pada tabel jutaan baris bila kurang indeks",
              "mengindeks hanya sebagian baris penting (mis. status = 'pending') agar ukuran indeks sangat kecil"
            ],
            "a": 1,
            "explain": "EXCEPT / MINUS berperan untuk mengembalikan baris dari query pertama yang tidak muncul pada query kedua."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Syarat Jumlah & Tipe Kolom` dalam topik UNION, INTERSECT & EXCEPT (SQL)?",
            "options": [
              "menulis filter seperti tgl >= '2026-01-01' alih-alih YEAR(tgl) = 2026 agar indeks tetap terpakai",
              "memungkinkan pembacaan tidak memblokir penulisan dengan menyimpan versi snapshot baris",
              "semua query yang digabung dengan operator himpunan wajib memiliki jumlah dan tipe kolom kompatibel",
              "menggabungkan input mentah langsung ke string SQL membuka celah kebocoran seluruh database"
            ],
            "a": 2,
            "explain": "Syarat Jumlah & Tipe Kolom berperan untuk semua query yang digabung dengan operator himpunan wajib memiliki jumlah dan tipe kolom kompatibel."
          }
        ]
      },
      {
        "id": "sql-19",
        "level": "Menengah",
        "title": "DDL: CREATE, ALTER & DROP TABLE",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada SQL (DDL: CREATE, ALTER & DROP TABLE), konsep atau sintaks yang berfungsi untuk mendefinisikan struktur tabel baru beserta kolom, tipe data, dan constraint adalah",
            "options": [
              "Kapan JSONB vs Kolom Relasional",
              "CREATE TABLE",
              "Expand-and-Contract Pattern",
              "LIKE & Wildcard (%)"
            ],
            "a": 1,
            "explain": "CREATE TABLE digunakan untuk mendefinisikan struktur tabel baru beserta kolom, tipe data, dan constraint."
          },
          {
            "type": "mc",
            "q": "Pada SQL (DDL: CREATE, ALTER & DROP TABLE), konsep atau sintaks yang berfungsi untuk menambahkan kolom baru ke tabel yang sudah ada tanpa kehilangan data lama adalah",
            "options": [
              "IN (...)",
              "NULLS LAST / FIRST",
              "ALTER TABLE ADD COLUMN",
              "HAVING"
            ],
            "a": 2,
            "explain": "ALTER TABLE ADD COLUMN digunakan untuk menambahkan kolom baru ke tabel yang sudah ada tanpa kehilangan data lama."
          },
          {
            "type": "mc",
            "q": "Pada SQL (DDL: CREATE, ALTER & DROP TABLE), konsep atau sintaks yang berfungsi untuk menghapus tabel beserta seluruh isinya secara aman tanpa error bila tabel belum ada adalah",
            "options": [
              "GROUP BY",
              "INSERT INTO ... SELECT",
              "TRUNCATE TABLE",
              "DROP TABLE IF EXISTS"
            ],
            "a": 3,
            "explain": "DROP TABLE IF EXISTS digunakan untuk menghapus tabel beserta seluruh isinya secara aman tanpa error bila tabel belum ada."
          },
          {
            "type": "mc",
            "q": "Pada SQL (DDL: CREATE, ALTER & DROP TABLE), konsep atau sintaks yang berfungsi untuk menjamin identitas unik tiap baris dan integritas rujukan antar tabel relasional adalah",
            "options": [
              "PRIMARY KEY & FOREIGN KEY",
              "Soft Delete (deleted_at)",
              "CASE WHEN ... THEN ... ELSE ... END",
              "Multi-Table JOIN"
            ],
            "a": 0,
            "explain": "PRIMARY KEY & FOREIGN KEY digunakan untuk menjamin identitas unik tiap baris dan integritas rujukan antar tabel relasional."
          },
          {
            "type": "mc",
            "q": "Pada SQL (DDL: CREATE, ALTER & DROP TABLE), konsep atau sintaks yang berfungsi untuk menegakkan aturan nilai kolom (mis. harga >= 0) dan nilai bawaan di level database adalah",
            "options": [
              "Table Alias (p / u)",
              "CHECK & DEFAULT Constraint",
              "FULL OUTER JOIN",
              "Scalar Subquery"
            ],
            "a": 1,
            "explain": "CHECK & DEFAULT Constraint digunakan untuk menegakkan aturan nilai kolom (mis. harga >= 0) dan nilai bawaan di level database."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode SQL berikut agar dapat mendefinisikan struktur tabel baru beserta kolom, tipe data, dan constraint:",
            "code": "___ TABLE buku (id INT PRIMARY KEY, judul VARCHAR(100));",
            "accept": [
              "CREATE"
            ],
            "explain": "Gunakan CREATE untuk mendefinisikan struktur tabel baru beserta kolom, tipe data, dan constraint."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode SQL berikut agar dapat menambahkan kolom baru ke tabel yang sudah ada tanpa kehilangan data lama:",
            "code": "___ TABLE users ADD COLUMN bio TEXT;",
            "accept": [
              "ALTER"
            ],
            "explain": "Gunakan ALTER untuk menambahkan kolom baru ke tabel yang sudah ada tanpa kehilangan data lama."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `DROP TABLE IF EXISTS` dalam topik DDL: CREATE, ALTER & DROP TABLE (SQL)?",
            "options": [
              "kebuntuan ketika dua transaksi saling menunggu kunci satu sama lain sehingga satu dibatalkan DB",
              "memakai JSONB untuk atribut opsional dinamis dan kolom biasa untuk data inti yang sering di-JOIN",
              "menambah kolom baru dulu, migrasi data bertahap, baru menghapus kolom lama tanpa downtime",
              "menghapus tabel beserta seluruh isinya secara aman tanpa error bila tabel belum ada"
            ],
            "a": 3,
            "explain": "DROP TABLE IF EXISTS berperan untuk menghapus tabel beserta seluruh isinya secara aman tanpa error bila tabel belum ada."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `PRIMARY KEY & FOREIGN KEY` dalam topik DDL: CREATE, ALTER & DROP TABLE (SQL)?",
            "options": [
              "menjamin identitas unik tiap baris dan integritas rujukan antar tabel relasional",
              "mencatat setiap perubahan DDL dalam berkas bernomor urut di Git agar reprodusibel",
              "mencocokkan nilai kolom terhadap daftar beberapa kandidat sekaligus",
              "mengatur posisi nilai kosong agar tampil di awal atau akhir urutan hasil"
            ],
            "a": 0,
            "explain": "PRIMARY KEY & FOREIGN KEY berperan untuk menjamin identitas unik tiap baris dan integritas rujukan antar tabel relasional."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `CHECK & DEFAULT Constraint` dalam topik DDL: CREATE, ALTER & DROP TABLE (SQL)?",
            "options": [
              "mengurutkan berdasarkan kolom utama lalu kolom kedua sebagai pemecah seri",
              "menegakkan aturan nilai kolom (mis. harga >= 0) dan nilai bawaan di level database",
              "mengelompokkan baris bernilai sama agar fungsi agregasi dihitung per kelompok",
              "menyalin baris hasil query dari satu tabel langsung ke tabel tujuan"
            ],
            "a": 1,
            "explain": "CHECK & DEFAULT Constraint berperan untuk menegakkan aturan nilai kolom (mis. harga >= 0) dan nilai bawaan di level database."
          }
        ]
      },
      {
        "id": "sql-20",
        "level": "Menengah",
        "title": "Views & Materialized Views",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada SQL (Views & Materialized Views), konsep atau sintaks yang berfungsi untuk menyimpan query SELECT kompleks sebagai tabel virtual yang selalu menampilkan data terbaru adalah",
            "options": [
              "CREATE VIEW",
              "INSERT INTO ... VALUES",
              "Bahaya Lupa WHERE",
              "DATE_TRUNC / EXTRACT"
            ],
            "a": 0,
            "explain": "CREATE VIEW digunakan untuk menyimpan query SELECT kompleks sebagai tabel virtual yang selalu menampilkan data terbaru."
          },
          {
            "type": "mc",
            "q": "Pada SQL (Views & Materialized Views), konsep atau sintaks yang berfungsi untuk menyimpan hasil query berat secara fisik di disk agar baca laporan instan (perlu REFRESH berkala) adalah",
            "options": [
              "CURRENT_DATE / NOW()",
              "Materialized View",
              "INNER JOIN ... ON",
              "RIGHT JOIN"
            ],
            "a": 1,
            "explain": "Materialized View digunakan untuk menyimpan hasil query berat secara fisik di disk agar baca laporan instan (perlu REFRESH berkala)."
          },
          {
            "type": "mc",
            "q": "Pada SQL (Views & Materialized Views), konsep atau sintaks yang berfungsi untuk membatasi akses kolom sensitif (seperti password_hash) dengan memberi izin hanya ke View adalah",
            "options": [
              "Anti-Join (LEFT JOIN + IS NULL)",
              "Alias Wajib pada SELF JOIN",
              "Abstraksi Keamanan View",
              "WITH cte_name AS (...)"
            ],
            "a": 2,
            "explain": "Abstraksi Keamanan View digunakan untuk membatasi akses kolom sensitif (seperti password_hash) dengan memberi izin hanya ke View."
          },
          {
            "type": "mc",
            "q": "Pada SQL (Views & Materialized Views), konsep atau sintaks yang berfungsi untuk memperbarui snapshot data Materialized View ketika data tabel sumber berubah adalah",
            "options": [
              "Derived Table (FROM (SELECT ...))",
              "UNION",
              "PRIMARY KEY & FOREIGN KEY",
              "REFRESH MATERIALIZED VIEW"
            ],
            "a": 3,
            "explain": "REFRESH MATERIALIZED VIEW digunakan untuk memperbarui snapshot data Materialized View ketika data tabel sumber berubah."
          },
          {
            "type": "mc",
            "q": "Pada SQL (Views & Materialized Views), konsep atau sintaks yang berfungsi untuk view sederhana dari satu tabel tanpa agregasi yang masih dapat menerima operasi UPDATE adalah",
            "options": [
              "Updatable View",
              "DROP TABLE IF EXISTS",
              "LEAD(kolom, 1)",
              "Hash Join vs Nested Loop"
            ],
            "a": 0,
            "explain": "Updatable View digunakan untuk view sederhana dari satu tabel tanpa agregasi yang masih dapat menerima operasi UPDATE."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode SQL berikut agar dapat menyimpan query SELECT kompleks sebagai tabel virtual yang selalu menampilkan data terbaru:",
            "code": "CREATE ___ user_aktif AS SELECT id, nama FROM users WHERE aktif = 1;",
            "accept": [
              "VIEW"
            ],
            "explain": "Gunakan VIEW untuk menyimpan query SELECT kompleks sebagai tabel virtual yang selalu menampilkan data terbaru."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Materialized View` dalam topik Views & Materialized Views (SQL)?",
            "options": [
              "menggabungkan beberapa syarat filter baris di dalam klausa WHERE",
              "menyimpan hasil query berat secara fisik di disk agar baca laporan instan (perlu REFRESH berkala)",
              "menghilangkan baris duplikat pada kombinasi kolom hasil query",
              "memberi nama kolom hasil perhitungan yang mudah dibaca aplikasi"
            ],
            "a": 1,
            "explain": "Materialized View berperan untuk menyimpan hasil query berat secara fisik di disk agar baca laporan instan (perlu REFRESH berkala)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Abstraksi Keamanan View` dalam topik Views & Materialized Views (SQL)?",
            "options": [
              "menghitung banyaknya nilai unik tak berulang di dalam suatu kolom",
              "menambahkan satu atau beberapa baris data baru ke dalam tabel",
              "membatasi akses kolom sensitif (seperti password_hash) dengan memberi izin hanya ke View",
              "menjalankan UPDATE atau DELETE tanpa WHERE akan mengubah atau menghapus seluruh isi tabel"
            ],
            "a": 2,
            "explain": "Abstraksi Keamanan View berperan untuk membatasi akses kolom sensitif (seperti password_hash) dengan memberi izin hanya ke View."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `REFRESH MATERIALIZED VIEW` dalam topik Views & Materialized Views (SQL)?",
            "options": [
              "menghapus baris tertentu dari tabel tanpa merusak struktur tabelnya",
              "mengambil tanggal atau timestamp waktu server database saat query dieksekusi",
              "menggabungkan hanya baris yang memiliki pasangan kunci cocok di kedua tabel",
              "memperbarui snapshot data Materialized View ketika data tabel sumber berubah"
            ],
            "a": 3,
            "explain": "REFRESH MATERIALIZED VIEW berperan untuk memperbarui snapshot data Materialized View ketika data tabel sumber berubah."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Updatable View` dalam topik Views & Materialized Views (SQL)?",
            "options": [
              "view sederhana dari satu tabel tanpa agregasi yang masih dapat menerima operasi UPDATE",
              "berhenti pada kondisi WHEN pertama yang bernilai benar dari atas ke bawah",
              "menemukan baris di tabel kiri yang sama sekali tidak memiliki relasi di tabel kanan",
              "menghindari galat ambiguitas dengan memberi alias eksplisit seperti e1 dan e2"
            ],
            "a": 0,
            "explain": "Updatable View berperan untuk view sederhana dari satu tabel tanpa agregasi yang masih dapat menerima operasi UPDATE."
          }
        ]
      },
      {
        "id": "sql-21",
        "level": "Advance",
        "title": "Subquery & Set",
        "exercises": [
          {
            "type": "mc",
            "q": "Subquery adalah:",
            "options": [
              "Query di dalam query lain",
              "Tabel cadangan",
              "Index khusus",
              "Fungsi agregat"
            ],
            "a": 0,
            "explain": "Bisa dipakai di WHERE, FROM, atau SELECT."
          },
          {
            "type": "fill",
            "q": "Ambil produk lebih mahal dari harga rata-rata:",
            "code": "SELECT * FROM products\nWHERE price > (SELECT ___(price) FROM products);",
            "accept": [
              "avg"
            ],
            "explain": "Subquery skalar jadi pembanding."
          },
          {
            "type": "mc",
            "q": "Kesetaraan himpunan yang benar untuk WHERE pada sekumpulan nilai:",
            "options": [
              "IN (1, 2, 3)",
              "IS (1, 2, 3)",
              "HAS (1, 2, 3)",
              "INTO (1, 2, 3)"
            ],
            "a": 0,
            "explain": "IN memeriksa apakah nilai termasuk dalam daftar."
          },
          {
            "type": "mc",
            "q": "Fungsi jendela memakai klausa:",
            "options": [
              "OVER ()",
              "WINDOWED ()",
              "GROUP ()",
              "PARTITION ()"
            ],
            "a": 0,
            "explain": "ROW_NUMBER() OVER (PARTITION BY ... ORDER BY ...)."
          },
          {
            "type": "arrange",
            "q": "Susun subquery: produk di kategori yang ada:",
            "blocks": [
              "SELECT name FROM products",
              "WHERE category_id",
              "IN (SELECT id FROM categories)"
            ],
            "explain": "IN + subquery = filter berdasarkan himpunan lain."
          },
          {
            "type": "mc",
            "q": "Window Function ROW_NUMBER() OVER (PARTITION BY k ORDER BY v) berfungsi untuk:",
            "options": [
              "Memberikan nomor urut baris unik di dalam tiap partisi grup",
              "Menghapus baris",
              "Mengubah tipe data",
              "Membuat index"
            ],
            "a": 0,
            "explain": "ROW_NUMBER() menghasilkan urutan ranking numerik per partisi."
          },
          {
            "type": "fill",
            "q": "Tentukan partisi pada window function:\nROW_NUMBER() OVER (___ BY kategori ORDER BY harga DESC)",
            "code": "ROW_NUMBER() OVER (___ BY kategori ORDER BY harga DESC)",
            "accept": [
              "PARTITION",
              "partition"
            ],
            "explain": "PARTITION BY."
          },
          {
            "type": "arrange",
            "q": "Susun query Window Function ranking:",
            "blocks": [
              "SELECT nama, harga,",
              "  RANK() OVER (ORDER BY harga DESC) as peringkat",
              "FROM produk;"
            ],
            "explain": "Window function OVER (ORDER BY)."
          },
          {
            "type": "mc",
            "q": "Common Table Expression (CTE) dideklarasikan menggunakan kata kunci:",
            "options": [
              "WITH",
              "LET",
              "DEF",
              "SUB"
            ],
            "a": 0,
            "explain": "WITH cte_name AS (SELECT ...) mendefinisikan CTE."
          },
          {
            "type": "fill",
            "q": "Awali pendefinisian CTE:\n___ penjualan_bulanan AS (SELECT * FROM sales)",
            "code": "___ penjualan_bulanan AS (SELECT * FROM sales)",
            "accept": [
              "WITH",
              "with"
            ],
            "explain": "WITH klausa CTE."
          }
        ]
      },
      {
        "id": "sql-22",
        "level": "Advance",
        "title": "Index & Performa",
        "exercises": [
          {
            "type": "mc",
            "q": "Index pada kolom berfungsi untuk:",
            "options": [
              "Mempercepat pencarian/filter di kolom itu",
              "Mengurangi ukuran tabel",
              "Menyimpan gambar",
              "Membuat kolom unik otomatis"
            ],
            "a": 0,
            "explain": "Index seperti daftar isi → pencarian lebih cepat."
          },
          {
            "type": "fill",
            "q": "Buat index untuk kolom email:",
            "code": "CREATE ___ idx_email ON users (email);",
            "accept": [
              "index",
              "unique index"
            ],
            "explain": "CREATE INDEX mempercepat query pada kolom."
          },
          {
            "type": "mc",
            "q": "Kekurangan menambah terlalu banyak index:",
            "options": [
              "Query SELECT melambat permanen",
              "INSERT/UPDATE lebih lambat & boros ruang",
              "Tabel jadi read-only",
              "Data hilang"
            ],
            "a": 1,
            "explain": "Tiap index harus dipelihara tiap tulis data."
          },
          {
            "type": "mc",
            "q": "EXPLAIN dipakai untuk:",
            "options": [
              "Melihat rencana eksekusi query",
              "Menghapus index",
              "Membuat tabel",
              "Mengenkripsi data"
            ],
            "a": 0,
            "explain": "EXPLAIN memperlihatkan apakah index terpakai."
          },
          {
            "type": "fill",
            "q": "Ambil baris dengan pola teks berawalan \"bud\":",
            "code": "SELECT * FROM users WHERE name ___ 'bud%';",
            "accept": [
              "like",
              "ilike"
            ],
            "explain": "LIKE 'bud%' = pencocokan pola (prefix)."
          },
          {
            "type": "mc",
            "q": "Index pada kolom tabel database bertujuan utama untuk:",
            "options": [
              "Mempercepat kecepatan pembacaan/pencarian data (SELECT query) dengan struktur B-Tree",
              "Menghemat ukuran hard disk",
              "Membuat warna teks",
              "Mencegah data terhapus"
            ],
            "a": 0,
            "explain": "Index mempercepat pencarian data dengan mengorbankan sedikit overhead saat INSERT/UPDATE."
          },
          {
            "type": "fill",
            "q": "Buat index baru pada kolom email:\nCREATE ___ idx_email ON users(email);",
            "code": "CREATE ___ idx_email ON users(email);",
            "accept": [
              "INDEX",
              "index"
            ],
            "explain": "CREATE INDEX."
          },
          {
            "type": "arrange",
            "q": "Susun transaksi SQL aman:",
            "blocks": [
              "BEGIN TRANSACTION;",
              "UPDATE rekening SET saldo = saldo - 100 WHERE id = 1;",
              "UPDATE rekening SET saldo = saldo + 100 WHERE id = 2;",
              "COMMIT;"
            ],
            "explain": "Pola transaksi atomik."
          },
          {
            "type": "mc",
            "q": "Perintah untuk membatalkan seluruh perubahan dalam transaksi yang gagal:",
            "options": [
              "ROLLBACK",
              "CANCEL",
              "UNDO",
              "RESET"
            ],
            "a": 0,
            "explain": "ROLLBACK membatalkan seluruh perubahan transaksi sebelum COMMIT."
          },
          {
            "type": "fill",
            "q": "Batalkan transaksi yang error:\n___;",
            "code": "___;",
            "accept": [
              "ROLLBACK",
              "rollback"
            ],
            "explain": "Jawaban yang tepat adalah ROLLBACK sesuai konsep Index & Performa di SQL."
          }
        ]
      },
      {
        "id": "sql-23",
        "level": "Advance",
        "title": "Window Functions Dasar",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada SQL (Window Functions Dasar), konsep atau sintaks yang berfungsi untuk menghitung agregasi atau peringkat per kelompok tanpa menciutkan jumlah baris hasil adalah",
            "options": [
              "Row-Level Security (RLS)",
              "OVER (PARTITION BY ...)",
              "AND, OR, NOT",
              "SELECT DISTINCT"
            ],
            "a": 1,
            "explain": "OVER (PARTITION BY ...) digunakan untuk menghitung agregasi atau peringkat per kelompok tanpa menciutkan jumlah baris hasil."
          },
          {
            "type": "mc",
            "q": "Pada SQL (Window Functions Dasar), konsep atau sintaks yang berfungsi untuk memberi nomor urut unik berurutan 1, 2, 3 pada tiap baris di dalam partisi adalah",
            "options": [
              "LIMIT & OFFSET",
              "COUNT(DISTINCT kolom)",
              "ROW_NUMBER()",
              "INSERT INTO ... VALUES"
            ],
            "a": 2,
            "explain": "ROW_NUMBER() digunakan untuk memberi nomor urut unik berurutan 1, 2, 3 pada tiap baris di dalam partisi."
          },
          {
            "type": "mc",
            "q": "Pada SQL (Window Functions Dasar), konsep atau sintaks yang berfungsi untuk RANK melompati nomor setelah seri (1,1,3), sedangkan DENSE_RANK berurutan (1,1,2) adalah",
            "options": [
              "Aturan Kolom SELECT",
              "DELETE FROM ... WHERE",
              "CURRENT_DATE / NOW()",
              "RANK() vs DENSE_RANK()"
            ],
            "a": 3,
            "explain": "RANK() vs DENSE_RANK() digunakan untuk RANK melompati nomor setelah seri (1,1,3), sedangkan DENSE_RANK berurutan (1,1,2)."
          },
          {
            "type": "mc",
            "q": "Pada SQL (Window Functions Dasar), konsep atau sintaks yang berfungsi untuk menghitung akumulasi kumulatif dari baris pertama hingga baris saat ini adalah",
            "options": [
              "Running Total (SUM OVER ORDER BY)",
              "COALESCE(a, b)",
              "Urutan Evaluasi CASE",
              "Anti-Join (LEFT JOIN + IS NULL)"
            ],
            "a": 0,
            "explain": "Running Total (SUM OVER ORDER BY) digunakan untuk menghitung akumulasi kumulatif dari baris pertama hingga baris saat ini."
          },
          {
            "type": "mc",
            "q": "Pada SQL (Window Functions Dasar), konsep atau sintaks yang berfungsi untuk menggabungkan ROW_NUMBER() di CTE lalu WHERE rn <= 3 untuk mengambil 3 item teratas per kategori adalah",
            "options": [
              "LEFT JOIN",
              "Top-N per Group",
              "Membandingkan Baris Berpasangan",
              "Derived Table (FROM (SELECT ...))"
            ],
            "a": 1,
            "explain": "Top-N per Group digunakan untuk menggabungkan ROW_NUMBER() di CTE lalu WHERE rn <= 3 untuk mengambil 3 item teratas per kategori."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode SQL berikut agar dapat menghitung agregasi atau peringkat per kelompok tanpa menciutkan jumlah baris hasil:",
            "code": "SELECT nama, SUM(nilai) ___ (PARTITION BY kelas) FROM siswa;",
            "accept": [
              "OVER"
            ],
            "explain": "Gunakan OVER untuk menghitung agregasi atau peringkat per kelompok tanpa menciutkan jumlah baris hasil."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `ROW_NUMBER()` dalam topik Window Functions Dasar (SQL)?",
            "options": [
              "strategi planner menggabungkan tabel besar (Hash Join) vs tabel kecil terindeks (Nested Loop)",
              "mengelompokkan beberapa perubahan SQL agar atomik — berhasil semua atau batal semua",
              "memberi nomor urut unik berurutan 1, 2, 3 pada tiap baris di dalam partisi",
              "mempercepat pencarian kunci dan nilai bersarang di dalam kolom JSONB secara drastis"
            ],
            "a": 2,
            "explain": "ROW_NUMBER() berperan untuk memberi nomor urut unik berurutan 1, 2, 3 pada tiap baris di dalam partisi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `RANK() vs DENSE_RANK()` dalam topik Window Functions Dasar (SQL)?",
            "options": [
              "mengambil properti JSON sebagai objek JSON (->) atau sebagai teks murni (->>)",
              "kebijakan di level database yang otomatis menyaring baris milik tenant atau user tertentu",
              "menggabungkan beberapa syarat filter baris di dalam klausa WHERE",
              "RANK melompati nomor setelah seri (1,1,3), sedangkan DENSE_RANK berurutan (1,1,2)"
            ],
            "a": 3,
            "explain": "RANK() vs DENSE_RANK() berperan untuk RANK melompati nomor setelah seri (1,1,3), sedangkan DENSE_RANK berurutan (1,1,2)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Running Total (SUM OVER ORDER BY)` dalam topik Window Functions Dasar (SQL)?",
            "options": [
              "menghitung akumulasi kumulatif dari baris pertama hingga baris saat ini",
              "mengambil snapshot database sebelum menjalankan ALTER/DROP besar di produksi",
              "mengambil potongan halaman data (pagination) dalam jumlah baris tertentu",
              "menghitung banyaknya nilai unik tak berulang di dalam suatu kolom"
            ],
            "a": 0,
            "explain": "Running Total (SUM OVER ORDER BY) berperan untuk menghitung akumulasi kumulatif dari baris pertama hingga baris saat ini."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Top-N per Group` dalam topik Window Functions Dasar (SQL)?",
            "options": [
              "menemukan nilai terkecil dan terbesar dari sebuah kolom angka atau tanggal",
              "menggabungkan ROW_NUMBER() di CTE lalu WHERE rn <= 3 untuk mengambil 3 item teratas per kategori",
              "setiap kolom non-agregat di SELECT wajib tercantum pada klausa GROUP BY",
              "menghapus baris tertentu dari tabel tanpa merusak struktur tabelnya"
            ],
            "a": 1,
            "explain": "Top-N per Group berperan untuk menggabungkan ROW_NUMBER() di CTE lalu WHERE rn <= 3 untuk mengambil 3 item teratas per kategori."
          }
        ]
      },
      {
        "id": "sql-24",
        "level": "Advance",
        "title": "Window Functions Lanjut (LAG & LEAD)",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada SQL (Window Functions Lanjut (LAG & LEAD)), konsep atau sintaks yang berfungsi untuk mengambil nilai dari baris sebelumnya dalam partisi — ideal untuk menghitung pertumbuhan harian adalah",
            "options": [
              "LAG(kolom, 1)",
              "ON CONFLICT / UPSERT",
              "CONCAT() / ||",
              "CAST / ::type"
            ],
            "a": 0,
            "explain": "LAG(kolom, 1) digunakan untuk mengambil nilai dari baris sebelumnya dalam partisi — ideal untuk menghitung pertumbuhan harian."
          },
          {
            "type": "mc",
            "q": "Pada SQL (Window Functions Lanjut (LAG & LEAD)), konsep atau sintaks yang berfungsi untuk mengintip nilai dari baris berikutnya dalam urutan partisi tanpa perlu SELF JOIN adalah",
            "options": [
              "NULLIF(a, b)",
              "LEAD(kolom, 1)",
              "Join Condition ON vs WHERE",
              "Adjacency List (parent_id)"
            ],
            "a": 1,
            "explain": "LEAD(kolom, 1) digunakan untuk mengintip nilai dari baris berikutnya dalam urutan partisi tanpa perlu SELF JOIN."
          },
          {
            "type": "mc",
            "q": "Pada SQL (Window Functions Lanjut (LAG & LEAD)), konsep atau sintaks yang berfungsi untuk mengambil nilai awal dan akhir dalam bingkai (frame) jendela aktif adalah",
            "options": [
              "SELF JOIN",
              "EXISTS / NOT EXISTS",
              "FIRST_VALUE() & LAST_VALUE()",
              "Materialized vs Inlined CTE"
            ],
            "a": 2,
            "explain": "FIRST_VALUE() & LAST_VALUE() digunakan untuk mengambil nilai awal dan akhir dalam bingkai (frame) jendela aktif."
          },
          {
            "type": "mc",
            "q": "Pada SQL (Window Functions Lanjut (LAG & LEAD)), konsep atau sintaks yang berfungsi untuk menghitung moving average (rata-rata bergerak) 7 hari secara presisi adalah",
            "options": [
              "WITH RECURSIVE",
              "CREATE TABLE",
              "Abstraksi Keamanan View",
              "ROWS BETWEEN 6 PRECEDING AND CURRENT ROW"
            ],
            "a": 3,
            "explain": "ROWS BETWEEN 6 PRECEDING AND CURRENT ROW digunakan untuk menghitung moving average (rata-rata bergerak) 7 hari secara presisi."
          },
          {
            "type": "mc",
            "q": "Pada SQL (Window Functions Lanjut (LAG & LEAD)), konsep atau sintaks yang berfungsi untuk membagi baris terurut ke dalam 4 kelompok kuartil berukuran hampir merata adalah",
            "options": [
              "NTILE(4)",
              "Materialized View",
              "Running Total (SUM OVER ORDER BY)",
              "EXPLAIN ANALYZE"
            ],
            "a": 0,
            "explain": "NTILE(4) digunakan untuk membagi baris terurut ke dalam 4 kelompok kuartil berukuran hampir merata."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode SQL berikut agar dapat mengambil nilai dari baris sebelumnya dalam partisi — ideal untuk menghitung pertumbuhan harian:",
            "code": "SELECT tgl, omzet, ___(omzet) OVER (ORDER BY tgl) FROM jual;",
            "accept": [
              "LAG"
            ],
            "explain": "Gunakan LAG untuk mengambil nilai dari baris sebelumnya dalam partisi — ideal untuk menghitung pertumbuhan harian."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `LEAD(kolom, 1)` dalam topik Window Functions Lanjut (LAG & LEAD) (SQL)?",
            "options": [
              "memeriksa kolom kosong karena perbandingan = NULL selalu bernilai UNKNOWN",
              "mengintip nilai dari baris berikutnya dalam urutan partisi tanpa perlu SELF JOIN",
              "menjumlahkan total nilai dan menghitung rata-rata kolom numerik",
              "membuat agregasi berdasarkan kombinasi dua dimensi seperti tahun dan kategori"
            ],
            "a": 1,
            "explain": "LEAD(kolom, 1) berperan untuk mengintip nilai dari baris berikutnya dalam urutan partisi tanpa perlu SELF JOIN."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `FIRST_VALUE() & LAST_VALUE()` dalam topik Window Functions Lanjut (LAG & LEAD) (SQL)?",
            "options": [
              "WHERE menyaring baris mentah sebelum pengelompokan; HAVING menyaring agregat kelompok",
              "memperbarui baris bila kunci unik sudah ada alih-alih gagal dengan duplicate key error",
              "mengambil nilai awal dan akhir dalam bingkai (frame) jendela aktif",
              "menggabungkan dua atau lebih kolom teks menjadi satu string utuh"
            ],
            "a": 2,
            "explain": "FIRST_VALUE() & LAST_VALUE() berperan untuk mengambil nilai awal dan akhir dalam bingkai (frame) jendela aktif."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `ROWS BETWEEN 6 PRECEDING AND CURRENT ROW` dalam topik Window Functions Lanjut (LAG & LEAD) (SQL)?",
            "options": [
              "menyeragamkan kapitalisasi teks untuk pencarian atau tampilan konsisten",
              "mengembalikan NULL bila kedua nilai sama — berguna mencegah error pembagian dengan nol",
              "meletakkan syarat penghubung antar tabel di ON dan syarat penyaringan bisnis di WHERE",
              "menghitung moving average (rata-rata bergerak) 7 hari secara presisi"
            ],
            "a": 3,
            "explain": "ROWS BETWEEN 6 PRECEDING AND CURRENT ROW berperan untuk menghitung moving average (rata-rata bergerak) 7 hari secara presisi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `NTILE(4)` dalam topik Window Functions Lanjut (LAG & LEAD) (SQL)?",
            "options": [
              "membagi baris terurut ke dalam 4 kelompok kuartil berukuran hampir merata",
              "menyebutkan prefiks alias tabel saat kedua tabel memiliki nama kolom identik seperti id",
              "menggabungkan sebuah tabel dengan dirinya sendiri memakai dua alias berbeda (mis. karyawan & manajer)",
              "memeriksa keberadaan baris terkait secara efisien karena berhenti segera saat 1 kecocokan ditemukan"
            ],
            "a": 0,
            "explain": "NTILE(4) berperan untuk membagi baris terurut ke dalam 4 kelompok kuartil berukuran hampir merata."
          }
        ]
      },
      {
        "id": "sql-25",
        "level": "Advance",
        "title": "Query Plan & EXPLAIN ANALYZE",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada SQL (Query Plan & EXPLAIN ANALYZE), konsep atau sintaks yang berfungsi untuk menjalankan query dan menampilkan rencana eksekusi aktual beserta waktu nyata tiap node adalah",
            "options": [
              "Scalar Subquery",
              "CTE vs Subquery",
              "Syarat Jumlah & Tipe Kolom",
              "EXPLAIN ANALYZE"
            ],
            "a": 3,
            "explain": "EXPLAIN ANALYZE digunakan untuk menjalankan query dan menampilkan rencana eksekusi aktual beserta waktu nyata tiap node."
          },
          {
            "type": "mc",
            "q": "Pada SQL (Query Plan & EXPLAIN ANALYZE), konsep atau sintaks yang berfungsi untuk membaca seluruh baris tabel satu per satu — lambat pada tabel jutaan baris bila kurang indeks adalah",
            "options": [
              "Seq Scan (Full Table Scan)",
              "EXCEPT / MINUS",
              "CREATE VIEW",
              "RANK() vs DENSE_RANK()"
            ],
            "a": 0,
            "explain": "Seq Scan (Full Table Scan) digunakan untuk membaca seluruh baris tabel satu per satu — lambat pada tabel jutaan baris bila kurang indeks."
          },
          {
            "type": "mc",
            "q": "Pada SQL (Query Plan & EXPLAIN ANALYZE), konsep atau sintaks yang berfungsi untuk menggunakan struktur B-Tree indeks untuk melompat langsung ke baris target jauh lebih cepat adalah",
            "options": [
              "ROW_NUMBER()",
              "Index Scan & Index Only Scan",
              "ROWS BETWEEN 6 PRECEDING AND CURRENT ROW",
              "Composite Index (a, b)"
            ],
            "a": 1,
            "explain": "Index Scan & Index Only Scan digunakan untuk menggunakan struktur B-Tree indeks untuk melompat langsung ke baris target jauh lebih cepat."
          },
          {
            "type": "mc",
            "q": "Pada SQL (Query Plan & EXPLAIN ANALYZE), konsep atau sintaks yang berfungsi untuk strategi planner menggabungkan tabel besar (Hash Join) vs tabel kecil terindeks (Nested Loop) adalah",
            "options": [
              "Estimasi Rows vs Actual Rows",
              "SELECT ... FOR UPDATE",
              "Hash Join vs Nested Loop",
              "JSON_AGG() / JSON_BUILD_OBJECT()"
            ],
            "a": 2,
            "explain": "Hash Join vs Nested Loop digunakan untuk strategi planner menggabungkan tabel besar (Hash Join) vs tabel kecil terindeks (Nested Loop)."
          },
          {
            "type": "mc",
            "q": "Pada SQL (Query Plan & EXPLAIN ANALYZE), konsep atau sintaks yang berfungsi untuk ketimpangan besar menandakan statistik tabel usang dan perlu menjalankan perintah ANALYZE adalah",
            "options": [
              "GIN Index pada JSONB",
              "Audit Logging Perubahan",
              "BETWEEN ... AND ...",
              "Estimasi Rows vs Actual Rows"
            ],
            "a": 3,
            "explain": "Estimasi Rows vs Actual Rows digunakan untuk ketimpangan besar menandakan statistik tabel usang dan perlu menjalankan perintah ANALYZE."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode SQL berikut agar dapat menjalankan query dan menampilkan rencana eksekusi aktual beserta waktu nyata tiap node:",
            "code": "___ ANALYZE SELECT * FROM orders WHERE user_id = 42;",
            "accept": [
              "EXPLAIN"
            ],
            "explain": "Gunakan EXPLAIN untuk menjalankan query dan menampilkan rencana eksekusi aktual beserta waktu nyata tiap node."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Seq Scan (Full Table Scan)` dalam topik Query Plan & EXPLAIN ANALYZE (SQL)?",
            "options": [
              "membaca seluruh baris tabel satu per satu — lambat pada tabel jutaan baris bila kurang indeks",
              "membuat percabangan nilai kondisional langsung di dalam query SELECT",
              "merangkai tiga tabel atau lebih (mis. orders → order_items → products) dalam satu query",
              "menghasilkan perkalian Cartesian seluruh kombinasi pasangan baris dari dua tabel"
            ],
            "a": 0,
            "explain": "Seq Scan (Full Table Scan) berperan untuk membaca seluruh baris tabel satu per satu — lambat pada tabel jutaan baris bila kurang indeks."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Index Scan & Index Only Scan` dalam topik Query Plan & EXPLAIN ANALYZE (SQL)?",
            "options": [
              "menggabungkan seluruh baris dari kedua tabel baik yang berpasangan maupun tidak",
              "menggunakan struktur B-Tree indeks untuk melompat langsung ke baris target jauh lebih cepat",
              "subquery yang mengembalikan tepat satu baris dan satu kolom untuk dibandingkan dengan = atau >",
              "CTE dapat direferensikan berulang kali dan membuat struktur query jauh lebih terawat"
            ],
            "a": 1,
            "explain": "Index Scan & Index Only Scan berperan untuk menggunakan struktur B-Tree indeks untuk melompat langsung ke baris target jauh lebih cepat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Hash Join vs Nested Loop` dalam topik Query Plan & EXPLAIN ANALYZE (SQL)?",
            "options": [
              "merangkai beberapa blok CTE berurutan dipisahkan koma untuk memecah laporan bertahap",
              "mengembalikan baris dari query pertama yang tidak muncul pada query kedua",
              "strategi planner menggabungkan tabel besar (Hash Join) vs tabel kecil terindeks (Nested Loop)",
              "menyimpan query SELECT kompleks sebagai tabel virtual yang selalu menampilkan data terbaru"
            ],
            "a": 2,
            "explain": "Hash Join vs Nested Loop berperan untuk strategi planner menggabungkan tabel besar (Hash Join) vs tabel kecil terindeks (Nested Loop)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Estimasi Rows vs Actual Rows` dalam topik Query Plan & EXPLAIN ANALYZE (SQL)?",
            "options": [
              "menegakkan aturan nilai kolom (mis. harga >= 0) dan nilai bawaan di level database",
              "memberi nomor urut unik berurutan 1, 2, 3 pada tiap baris di dalam partisi",
              "menghitung moving average (rata-rata bergerak) 7 hari secara presisi",
              "ketimpangan besar menandakan statistik tabel usang dan perlu menjalankan perintah ANALYZE"
            ],
            "a": 3,
            "explain": "Estimasi Rows vs Actual Rows berperan untuk ketimpangan besar menandakan statistik tabel usang dan perlu menjalankan perintah ANALYZE."
          }
        ]
      },
      {
        "id": "sql-26",
        "level": "Advance",
        "title": "Indeks Komposit & Optimasi Query",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada SQL (Indeks Komposit & Optimasi Query), konsep atau sintaks yang berfungsi untuk indeks multi-kolom yang paling efektif ketika kolom paling kiri (leading column) dipakai di WHERE adalah",
            "options": [
              "LEAD(kolom, 1)",
              "Hash Join vs Nested Loop",
              "Composite Index (a, b)",
              "BEGIN, COMMIT & ROLLBACK"
            ],
            "a": 2,
            "explain": "Composite Index (a, b) digunakan untuk indeks multi-kolom yang paling efektif ketika kolom paling kiri (leading column) dipakai di WHERE."
          },
          {
            "type": "mc",
            "q": "Pada SQL (Indeks Komposit & Optimasi Query), konsep atau sintaks yang berfungsi untuk menyertakan kolom tambahan di indeks agar query tuntas lewat Index Only Scan tanpa buka tabel adalah",
            "options": [
              "Keyset Pagination (Seek Method)",
              "Operator -> dan ->>",
              "Row-Level Security (RLS)",
              "Covering Index (INCLUDE)"
            ],
            "a": 3,
            "explain": "Covering Index (INCLUDE) digunakan untuk menyertakan kolom tambahan di indeks agar query tuntas lewat Index Only Scan tanpa buka tabel."
          },
          {
            "type": "mc",
            "q": "Pada SQL (Indeks Komposit & Optimasi Query), konsep atau sintaks yang berfungsi untuk menulis filter seperti tgl >= '2026-01-01' alih-alih YEAR(tgl) = 2026 agar indeks tetap terpakai adalah",
            "options": [
              "SARGable Query",
              "Principle of Least Privilege DB",
              "Backup Sebelum Migrasi Destruktif",
              "LIMIT & OFFSET"
            ],
            "a": 0,
            "explain": "SARGable Query digunakan untuk menulis filter seperti tgl >= '2026-01-01' alih-alih YEAR(tgl) = 2026 agar indeks tetap terpakai."
          },
          {
            "type": "mc",
            "q": "Pada SQL (Indeks Komposit & Optimasi Query), konsep atau sintaks yang berfungsi untuk mengindeks hanya sebagian baris penting (mis. status = 'pending') agar ukuran indeks sangat kecil adalah",
            "options": [
              "ORDER BY ... DESC",
              "Partial Index (WHERE ...)",
              "MIN() & MAX()",
              "Aturan Kolom SELECT"
            ],
            "a": 1,
            "explain": "Partial Index (WHERE ...) digunakan untuk mengindeks hanya sebagian baris penting (mis. status = 'pending') agar ukuran indeks sangat kecil."
          },
          {
            "type": "mc",
            "q": "Pada SQL (Indeks Komposit & Optimasi Query), konsep atau sintaks yang berfungsi untuk mengganti OFFSET besar yang lambat dengan WHERE id > last_id LIMIT 20 adalah",
            "options": [
              "Multi-Column GROUP BY",
              "UPDATE ... SET ... WHERE",
              "Keyset Pagination (Seek Method)",
              "COALESCE(a, b)"
            ],
            "a": 2,
            "explain": "Keyset Pagination (Seek Method) digunakan untuk mengganti OFFSET besar yang lambat dengan WHERE id > last_id LIMIT 20."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Composite Index (a, b)` dalam topik Indeks Komposit & Optimasi Query (SQL)?",
            "options": [
              "menghindari galat ambiguitas dengan memberi alias eksplisit seperti e1 dan e2",
              "mendefinisikan hasil sementara bernama di atas query agar logika kompleks mudah dibaca",
              "indeks multi-kolom yang paling efektif ketika kolom paling kiri (leading column) dipakai di WHERE",
              "mengembalikan hanya baris yang muncul di kedua hasil query sekaligus"
            ],
            "a": 2,
            "explain": "Composite Index (a, b) berperan untuk indeks multi-kolom yang paling efektif ketika kolom paling kiri (leading column) dipakai di WHERE."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Covering Index (INCLUDE)` dalam topik Indeks Komposit & Optimasi Query (SQL)?",
            "options": [
              "menggabungkan hasil dua query sekaligus menghapus baris duplikat secara otomatis",
              "menjamin identitas unik tiap baris dan integritas rujukan antar tabel relasional",
              "menghitung agregasi atau peringkat per kelompok tanpa menciutkan jumlah baris hasil",
              "menyertakan kolom tambahan di indeks agar query tuntas lewat Index Only Scan tanpa buka tabel"
            ],
            "a": 3,
            "explain": "Covering Index (INCLUDE) berperan untuk menyertakan kolom tambahan di indeks agar query tuntas lewat Index Only Scan tanpa buka tabel."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `SARGable Query` dalam topik Indeks Komposit & Optimasi Query (SQL)?",
            "options": [
              "menulis filter seperti tgl >= '2026-01-01' alih-alih YEAR(tgl) = 2026 agar indeks tetap terpakai",
              "view sederhana dari satu tabel tanpa agregasi yang masih dapat menerima operasi UPDATE",
              "mengintip nilai dari baris berikutnya dalam urutan partisi tanpa perlu SELF JOIN",
              "strategi planner menggabungkan tabel besar (Hash Join) vs tabel kecil terindeks (Nested Loop)"
            ],
            "a": 0,
            "explain": "SARGable Query berperan untuk menulis filter seperti tgl >= '2026-01-01' alih-alih YEAR(tgl) = 2026 agar indeks tetap terpakai."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Partial Index (WHERE ...)` dalam topik Indeks Komposit & Optimasi Query (SQL)?",
            "options": [
              "menggunakan struktur B-Tree indeks untuk melompat langsung ke baris target jauh lebih cepat",
              "mengindeks hanya sebagian baris penting (mis. status = 'pending') agar ukuran indeks sangat kecil",
              "mengganti OFFSET besar yang lambat dengan WHERE id > last_id LIMIT 20",
              "mengambil properti JSON sebagai objek JSON (->) atau sebagai teks murni (->>)"
            ],
            "a": 1,
            "explain": "Partial Index (WHERE ...) berperan untuk mengindeks hanya sebagian baris penting (mis. status = 'pending') agar ukuran indeks sangat kecil."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Keyset Pagination (Seek Method)` dalam topik Indeks Komposit & Optimasi Query (SQL)?",
            "options": [
              "menyimpan data JSON dalam format biner terurai yang mendukung indeks GIN cepat",
              "memberi akun aplikasi hanya izin SELECT/INSERT/UPDATE/DELETE, bukan hak DROP atau superuser",
              "mengganti OFFSET besar yang lambat dengan WHERE id > last_id LIMIT 20",
              "mengambil snapshot database sebelum menjalankan ALTER/DROP besar di produksi"
            ],
            "a": 2,
            "explain": "Keyset Pagination (Seek Method) berperan untuk mengganti OFFSET besar yang lambat dengan WHERE id > last_id LIMIT 20."
          }
        ]
      },
      {
        "id": "sql-27",
        "level": "Advance",
        "title": "Transaksi, Locking & Concurrency",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada SQL (Transaksi, Locking & Concurrency), konsep atau sintaks yang berfungsi untuk mengelompokkan beberapa perubahan SQL agar atomik — berhasil semua atau batal semua adalah",
            "options": [
              "CREATE INDEX CONCURRENTLY",
              "BEGIN, COMMIT & ROLLBACK",
              "IS NULL / IS NOT NULL",
              "SUM() & AVG()"
            ],
            "a": 1,
            "explain": "BEGIN, COMMIT & ROLLBACK digunakan untuk mengelompokkan beberapa perubahan SQL agar atomik — berhasil semua atau batal semua."
          },
          {
            "type": "mc",
            "q": "Pada SQL (Transaksi, Locking & Concurrency), konsep atau sintaks yang berfungsi untuk mengunci baris terpilih selama transaksi berlangsung agar transaksi lain tidak memodifikasi bersamaan adalah",
            "options": [
              "COUNT(*)",
              "WHERE vs HAVING",
              "SELECT ... FOR UPDATE",
              "ON CONFLICT / UPSERT"
            ],
            "a": 2,
            "explain": "SELECT ... FOR UPDATE digunakan untuk mengunci baris terpilih selama transaksi berlangsung agar transaksi lain tidak memodifikasi bersamaan."
          },
          {
            "type": "mc",
            "q": "Pada SQL (Transaksi, Locking & Concurrency), konsep atau sintaks yang berfungsi untuk kebuntuan ketika dua transaksi saling menunggu kunci satu sama lain sehingga satu dibatalkan DB adalah",
            "options": [
              "RETURNING id",
              "LOWER() & UPPER()",
              "NULLIF(a, b)",
              "Deadlock"
            ],
            "a": 3,
            "explain": "Deadlock digunakan untuk kebuntuan ketika dua transaksi saling menunggu kunci satu sama lain sehingga satu dibatalkan DB."
          },
          {
            "type": "mc",
            "q": "Pada SQL (Transaksi, Locking & Concurrency), konsep atau sintaks yang berfungsi untuk mengatur keseimbangan antara konsistensi baca dan tingkat paralelisme transaksi adalah",
            "options": [
              "Isolation Levels (READ COMMITTED / SERIALIZABLE)",
              "Conditional Aggregation",
              "Qualified Column (u.id)",
              "SELF JOIN"
            ],
            "a": 0,
            "explain": "Isolation Levels (READ COMMITTED / SERIALIZABLE) digunakan untuk mengatur keseimbangan antara konsistensi baca dan tingkat paralelisme transaksi."
          },
          {
            "type": "mc",
            "q": "Pada SQL (Transaksi, Locking & Concurrency), konsep atau sintaks yang berfungsi untuk memungkinkan pembacaan tidak memblokir penulisan dengan menyimpan versi snapshot baris adalah",
            "options": [
              "CROSS JOIN",
              "MVCC (Multi-Version Concurrency Control)",
              "WHERE id IN (SELECT ...)",
              "WITH RECURSIVE"
            ],
            "a": 1,
            "explain": "MVCC (Multi-Version Concurrency Control) digunakan untuk memungkinkan pembacaan tidak memblokir penulisan dengan menyimpan versi snapshot baris."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode SQL berikut agar dapat mengelompokkan beberapa perubahan SQL agar atomik — berhasil semua atau batal semua:",
            "code": "BEGIN;\nUPDATE akun SET saldo = saldo - 100 WHERE id = 1;\n___;",
            "accept": [
              "COMMIT"
            ],
            "explain": "Gunakan COMMIT untuk mengelompokkan beberapa perubahan SQL agar atomik — berhasil semua atau batal semua."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `SELECT ... FOR UPDATE` dalam topik Transaksi, Locking & Concurrency (SQL)?",
            "options": [
              "menulis filter seperti tgl >= '2026-01-01' alih-alih YEAR(tgl) = 2026 agar indeks tetap terpakai",
              "memungkinkan pembacaan tidak memblokir penulisan dengan menyimpan versi snapshot baris",
              "mengunci baris terpilih selama transaksi berlangsung agar transaksi lain tidak memodifikasi bersamaan",
              "menggabungkan input mentah langsung ke string SQL membuka celah kebocoran seluruh database"
            ],
            "a": 2,
            "explain": "SELECT ... FOR UPDATE berperan untuk mengunci baris terpilih selama transaksi berlangsung agar transaksi lain tidak memodifikasi bersamaan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Deadlock` dalam topik Transaksi, Locking & Concurrency (SQL)?",
            "options": [
              "memisahkan template SQL dari data input user agar karakter kutip tidak dieksekusi sebagai kode",
              "membangun indeks pada tabel produksi besar tanpa mengunci operasi tulis aplikasi",
              "memeriksa kolom kosong karena perbandingan = NULL selalu bernilai UNKNOWN",
              "kebuntuan ketika dua transaksi saling menunggu kunci satu sama lain sehingga satu dibatalkan DB"
            ],
            "a": 3,
            "explain": "Deadlock berperan untuk kebuntuan ketika dua transaksi saling menunggu kunci satu sama lain sehingga satu dibatalkan DB."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Isolation Levels (READ COMMITTED / SERIALIZABLE)` dalam topik Transaksi, Locking & Concurrency (SQL)?",
            "options": [
              "mengatur keseimbangan antara konsistensi baca dan tingkat paralelisme transaksi",
              "mencari pola substring pada teks dengan % (banyak karakter) dan _ (satu karakter)",
              "menghitung jumlah total baris hasil query termasuk baris yang memiliki kolom NULL",
              "WHERE menyaring baris mentah sebelum pengelompokan; HAVING menyaring agregat kelompok"
            ],
            "a": 0,
            "explain": "Isolation Levels (READ COMMITTED / SERIALIZABLE) berperan untuk mengatur keseimbangan antara konsistensi baca dan tingkat paralelisme transaksi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `MVCC (Multi-Version Concurrency Control)` dalam topik Transaksi, Locking & Concurrency (SQL)?",
            "options": [
              "menyaring hasil kelompok setelah agregasi GROUP BY (berbeda dengan WHERE sebelum grup)",
              "memungkinkan pembacaan tidak memblokir penulisan dengan menyimpan versi snapshot baris",
              "mengembalikan kolom baris yang baru disisipkan (seperti ID auto-increment) di PostgreSQL/SQLite",
              "menyeragamkan kapitalisasi teks untuk pencarian atau tampilan konsisten"
            ],
            "a": 1,
            "explain": "MVCC (Multi-Version Concurrency Control) berperan untuk memungkinkan pembacaan tidak memblokir penulisan dengan menyimpan versi snapshot baris."
          }
        ]
      },
      {
        "id": "sql-28",
        "level": "Advance",
        "title": "JSON & Tipe Data Semi-Terstruktur di SQL",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada SQL (JSON & Tipe Data Semi-Terstruktur di SQL), konsep atau sintaks yang berfungsi untuk menyimpan data JSON dalam format biner terurai yang mendukung indeks GIN cepat adalah",
            "options": [
              "JSONB (PostgreSQL)",
              "Soft Delete (deleted_at)",
              "CASE WHEN ... THEN ... ELSE ... END",
              "Multi-Table JOIN"
            ],
            "a": 0,
            "explain": "JSONB (PostgreSQL) digunakan untuk menyimpan data JSON dalam format biner terurai yang mendukung indeks GIN cepat."
          },
          {
            "type": "mc",
            "q": "Pada SQL (JSON & Tipe Data Semi-Terstruktur di SQL), konsep atau sintaks yang berfungsi untuk mengambil properti JSON sebagai objek JSON (->) atau sebagai teks murni (->>) adalah",
            "options": [
              "Table Alias (p / u)",
              "Operator -> dan ->>",
              "FULL OUTER JOIN",
              "Scalar Subquery"
            ],
            "a": 1,
            "explain": "Operator -> dan ->> digunakan untuk mengambil properti JSON sebagai objek JSON (->) atau sebagai teks murni (->>)."
          },
          {
            "type": "mc",
            "q": "Pada SQL (JSON & Tipe Data Semi-Terstruktur di SQL), konsep atau sintaks yang berfungsi untuk mempercepat pencarian kunci dan nilai bersarang di dalam kolom JSONB secara drastis adalah",
            "options": [
              "Recursive CTE (WITH RECURSIVE)",
              "Multiple CTEs",
              "GIN Index pada JSONB",
              "EXCEPT / MINUS"
            ],
            "a": 2,
            "explain": "GIN Index pada JSONB digunakan untuk mempercepat pencarian kunci dan nilai bersarang di dalam kolom JSONB secara drastis."
          },
          {
            "type": "mc",
            "q": "Pada SQL (JSON & Tipe Data Semi-Terstruktur di SQL), konsep atau sintaks yang berfungsi untuk membentuk array atau objek JSON langsung dari hasil query SQL untuk respons API adalah",
            "options": [
              "INTERSECT",
              "CHECK & DEFAULT Constraint",
              "ROW_NUMBER()",
              "JSON_AGG() / JSON_BUILD_OBJECT()"
            ],
            "a": 3,
            "explain": "JSON_AGG() / JSON_BUILD_OBJECT() digunakan untuk membentuk array atau objek JSON langsung dari hasil query SQL untuk respons API."
          },
          {
            "type": "mc",
            "q": "Pada SQL (JSON & Tipe Data Semi-Terstruktur di SQL), konsep atau sintaks yang berfungsi untuk memakai JSONB untuk atribut opsional dinamis dan kolom biasa untuk data inti yang sering di-JOIN adalah",
            "options": [
              "Kapan JSONB vs Kolom Relasional",
              "OVER (PARTITION BY ...)",
              "FIRST_VALUE() & LAST_VALUE()",
              "Estimasi Rows vs Actual Rows"
            ],
            "a": 0,
            "explain": "Kapan JSONB vs Kolom Relasional digunakan untuk memakai JSONB untuk atribut opsional dinamis dan kolom biasa untuk data inti yang sering di-JOIN."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `JSONB (PostgreSQL)` dalam topik JSON & Tipe Data Semi-Terstruktur di SQL (SQL)?",
            "options": [
              "menyimpan data JSON dalam format biner terurai yang mendukung indeks GIN cepat",
              "mencatat setiap perubahan DDL dalam berkas bernomor urut di Git agar reprodusibel",
              "mencocokkan nilai kolom terhadap daftar beberapa kandidat sekaligus",
              "mengatur posisi nilai kosong agar tampil di awal atau akhir urutan hasil"
            ],
            "a": 0,
            "explain": "JSONB (PostgreSQL) berperan untuk menyimpan data JSON dalam format biner terurai yang mendukung indeks GIN cepat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Operator -> dan ->>` dalam topik JSON & Tipe Data Semi-Terstruktur di SQL (SQL)?",
            "options": [
              "mengurutkan berdasarkan kolom utama lalu kolom kedua sebagai pemecah seri",
              "mengambil properti JSON sebagai objek JSON (->) atau sebagai teks murni (->>)",
              "mengelompokkan baris bernilai sama agar fungsi agregasi dihitung per kelompok",
              "menyalin baris hasil query dari satu tabel langsung ke tabel tujuan"
            ],
            "a": 1,
            "explain": "Operator -> dan ->> berperan untuk mengambil properti JSON sebagai objek JSON (->) atau sebagai teks murni (->>)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `GIN Index pada JSONB` dalam topik JSON & Tipe Data Semi-Terstruktur di SQL (SQL)?",
            "options": [
              "memasukkan banyak baris sekaligus dalam satu pernyataan agar hemat round-trip database",
              "menandai baris terhapus dengan timestamp agar data masih bisa dipulihkan dan diaudit",
              "mempercepat pencarian kunci dan nilai bersarang di dalam kolom JSONB secara drastis",
              "membuat percabangan nilai kondisional langsung di dalam query SELECT"
            ],
            "a": 2,
            "explain": "GIN Index pada JSONB berperan untuk mempercepat pencarian kunci dan nilai bersarang di dalam kolom JSONB secara drastis."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `JSON_AGG() / JSON_BUILD_OBJECT()` dalam topik JSON & Tipe Data Semi-Terstruktur di SQL (SQL)?",
            "options": [
              "memotong atau mengekstrak bagian tahun, bulan, atau hari untuk laporan berkala",
              "menyingkat nama tabel pada query JOIN agar lebih ringkas dan menghindari ambiguitas kolom",
              "menggabungkan seluruh baris dari kedua tabel baik yang berpasangan maupun tidak",
              "membentuk array atau objek JSON langsung dari hasil query SQL untuk respons API"
            ],
            "a": 3,
            "explain": "JSON_AGG() / JSON_BUILD_OBJECT() berperan untuk membentuk array atau objek JSON langsung dari hasil query SQL untuk respons API."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Kapan JSONB vs Kolom Relasional` dalam topik JSON & Tipe Data Semi-Terstruktur di SQL (SQL)?",
            "options": [
              "memakai JSONB untuk atribut opsional dinamis dan kolom biasa untuk data inti yang sering di-JOIN",
              "mempertahankan seluruh baris tabel kanan beserta pasangan yang cocok dari tabel kiri",
              "menelusuri kedalaman hierarki tak terbatas secara bersih di SQL modern",
              "merangkai beberapa blok CTE berurutan dipisahkan koma untuk memecah laporan bertahap"
            ],
            "a": 0,
            "explain": "Kapan JSONB vs Kolom Relasional berperan untuk memakai JSONB untuk atribut opsional dinamis dan kolom biasa untuk data inti yang sering di-JOIN."
          }
        ]
      },
      {
        "id": "sql-29",
        "level": "Advance",
        "title": "Keamanan SQL & Anti SQL Injection",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada SQL (Keamanan SQL & Anti SQL Injection), konsep atau sintaks yang berfungsi untuk memisahkan template SQL dari data input user agar karakter kutip tidak dieksekusi sebagai kode adalah",
            "options": [
              "Derived Table (FROM (SELECT ...))",
              "UNION",
              "PRIMARY KEY & FOREIGN KEY",
              "Parameterized Query ($1 / ?)"
            ],
            "a": 3,
            "explain": "Parameterized Query ($1 / ?) digunakan untuk memisahkan template SQL dari data input user agar karakter kutip tidak dieksekusi sebagai kode."
          },
          {
            "type": "mc",
            "q": "Pada SQL (Keamanan SQL & Anti SQL Injection), konsep atau sintaks yang berfungsi untuk menggabungkan input mentah langsung ke string SQL membuka celah kebocoran seluruh database adalah",
            "options": [
              "Bahaya String Concatenation",
              "DROP TABLE IF EXISTS",
              "Updatable View",
              "LEAD(kolom, 1)"
            ],
            "a": 0,
            "explain": "Bahaya String Concatenation digunakan untuk menggabungkan input mentah langsung ke string SQL membuka celah kebocoran seluruh database."
          },
          {
            "type": "mc",
            "q": "Pada SQL (Keamanan SQL & Anti SQL Injection), konsep atau sintaks yang berfungsi untuk memberi akun aplikasi hanya izin SELECT/INSERT/UPDATE/DELETE, bukan hak DROP atau superuser adalah",
            "options": [
              "LAG(kolom, 1)",
              "Principle of Least Privilege DB",
              "Index Scan & Index Only Scan",
              "Keyset Pagination (Seek Method)"
            ],
            "a": 1,
            "explain": "Principle of Least Privilege DB digunakan untuk memberi akun aplikasi hanya izin SELECT/INSERT/UPDATE/DELETE, bukan hak DROP atau superuser."
          },
          {
            "type": "mc",
            "q": "Pada SQL (Keamanan SQL & Anti SQL Injection), konsep atau sintaks yang berfungsi untuk kebijakan di level database yang otomatis menyaring baris milik tenant atau user tertentu adalah",
            "options": [
              "Partial Index (WHERE ...)",
              "JSONB (PostgreSQL)",
              "Row-Level Security (RLS)",
              "Principle of Least Privilege DB"
            ],
            "a": 2,
            "explain": "Row-Level Security (RLS) digunakan untuk kebijakan di level database yang otomatis menyaring baris milik tenant atau user tertentu."
          },
          {
            "type": "mc",
            "q": "Pada SQL (Keamanan SQL & Anti SQL Injection), konsep atau sintaks yang berfungsi untuk mencatat siapa dan kapan data sensitif diubah untuk pelacakan insiden keamanan adalah",
            "options": [
              "Bahaya String Concatenation",
              "Idempotent Migration",
              "ORDER BY ... DESC",
              "Audit Logging Perubahan"
            ],
            "a": 3,
            "explain": "Audit Logging Perubahan digunakan untuk mencatat siapa dan kapan data sensitif diubah untuk pelacakan insiden keamanan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Parameterized Query ($1 / ?)` dalam topik Keamanan SQL & Anti SQL Injection (SQL)?",
            "options": [
              "menghapus baris tertentu dari tabel tanpa merusak struktur tabelnya",
              "mengambil tanggal atau timestamp waktu server database saat query dieksekusi",
              "menggabungkan hanya baris yang memiliki pasangan kunci cocok di kedua tabel",
              "memisahkan template SQL dari data input user agar karakter kutip tidak dieksekusi sebagai kode"
            ],
            "a": 3,
            "explain": "Parameterized Query ($1 / ?) berperan untuk memisahkan template SQL dari data input user agar karakter kutip tidak dieksekusi sebagai kode."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Bahaya String Concatenation` dalam topik Keamanan SQL & Anti SQL Injection (SQL)?",
            "options": [
              "menggabungkan input mentah langsung ke string SQL membuka celah kebocoran seluruh database",
              "berhenti pada kondisi WHEN pertama yang bernilai benar dari atas ke bawah",
              "menemukan baris di tabel kiri yang sama sekali tidak memiliki relasi di tabel kanan",
              "menghindari galat ambiguitas dengan memberi alias eksplisit seperti e1 dan e2"
            ],
            "a": 0,
            "explain": "Bahaya String Concatenation berperan untuk menggabungkan input mentah langsung ke string SQL membuka celah kebocoran seluruh database."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Principle of Least Privilege DB` dalam topik Keamanan SQL & Anti SQL Injection (SQL)?",
            "options": [
              "memakai SELF JOIN untuk menemukan entri duplikat atau pasangan jadwal yang bertabrakan",
              "memberi akun aplikasi hanya izin SELECT/INSERT/UPDATE/DELETE, bukan hak DROP atau superuser",
              "memakai hasil subquery sebagai tabel sementara untuk diolah pada query luar",
              "menggabungkan hasil dua query sekaligus menghapus baris duplikat secara otomatis"
            ],
            "a": 1,
            "explain": "Principle of Least Privilege DB berperan untuk memberi akun aplikasi hanya izin SELECT/INSERT/UPDATE/DELETE, bukan hak DROP atau superuser."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Row-Level Security (RLS)` dalam topik Keamanan SQL & Anti SQL Injection (SQL)?",
            "options": [
              "menggabungkan hasil dua query secara vertikal tanpa biaya penghapusan duplikat (lebih cepat)",
              "menghapus tabel beserta seluruh isinya secara aman tanpa error bila tabel belum ada",
              "kebijakan di level database yang otomatis menyaring baris milik tenant atau user tertentu",
              "view sederhana dari satu tabel tanpa agregasi yang masih dapat menerima operasi UPDATE"
            ],
            "a": 2,
            "explain": "Row-Level Security (RLS) berperan untuk kebijakan di level database yang otomatis menyaring baris milik tenant atau user tertentu."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Audit Logging Perubahan` dalam topik Keamanan SQL & Anti SQL Injection (SQL)?",
            "options": [
              "memperbarui snapshot data Materialized View ketika data tabel sumber berubah",
              "mengambil nilai dari baris sebelumnya dalam partisi — ideal untuk menghitung pertumbuhan harian",
              "menggunakan struktur B-Tree indeks untuk melompat langsung ke baris target jauh lebih cepat",
              "mencatat siapa dan kapan data sensitif diubah untuk pelacakan insiden keamanan"
            ],
            "a": 3,
            "explain": "Audit Logging Perubahan berperan untuk mencatat siapa dan kapan data sensitif diubah untuk pelacakan insiden keamanan."
          }
        ]
      },
      {
        "id": "sql-30",
        "level": "Advance",
        "title": "Migrasi Skema & Zero-Downtime SQL",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada SQL (Migrasi Skema & Zero-Downtime SQL), konsep atau sintaks yang berfungsi untuk mencatat setiap perubahan DDL dalam berkas bernomor urut di Git agar reprodusibel adalah",
            "options": [
              "EXPLAIN ANALYZE",
              "SARGable Query",
              "Versioned Migration Files",
              "MVCC (Multi-Version Concurrency Control)"
            ],
            "a": 2,
            "explain": "Versioned Migration Files digunakan untuk mencatat setiap perubahan DDL dalam berkas bernomor urut di Git agar reprodusibel."
          },
          {
            "type": "mc",
            "q": "Pada SQL (Migrasi Skema & Zero-Downtime SQL), konsep atau sintaks yang berfungsi untuk menambah kolom baru dulu, migrasi data bertahap, baru menghapus kolom lama tanpa downtime adalah",
            "options": [
              "Isolation Levels (READ COMMITTED / SERIALIZABLE)",
              "Parameterized Query ($1 / ?)",
              "CREATE INDEX CONCURRENTLY",
              "Expand-and-Contract Pattern"
            ],
            "a": 3,
            "explain": "Expand-and-Contract Pattern digunakan untuk menambah kolom baru dulu, migrasi data bertahap, baru menghapus kolom lama tanpa downtime."
          },
          {
            "type": "mc",
            "q": "Pada SQL (Migrasi Skema & Zero-Downtime SQL), konsep atau sintaks yang berfungsi untuk membangun indeks pada tabel produksi besar tanpa mengunci operasi tulis aplikasi adalah",
            "options": [
              "CREATE INDEX CONCURRENTLY",
              "Expand-and-Contract Pattern",
              "LIKE & Wildcard (%)",
              "COUNT(*)"
            ],
            "a": 0,
            "explain": "CREATE INDEX CONCURRENTLY digunakan untuk membangun indeks pada tabel produksi besar tanpa mengunci operasi tulis aplikasi."
          },
          {
            "type": "mc",
            "q": "Pada SQL (Migrasi Skema & Zero-Downtime SQL), konsep atau sintaks yang berfungsi untuk menulis skrip migrasi aman (IF NOT EXISTS) agar tidak merusak saat dijalankan ulang adalah",
            "options": [
              "NULLS LAST / FIRST",
              "Idempotent Migration",
              "HAVING",
              "RETURNING id"
            ],
            "a": 1,
            "explain": "Idempotent Migration digunakan untuk menulis skrip migrasi aman (IF NOT EXISTS) agar tidak merusak saat dijalankan ulang."
          },
          {
            "type": "mc",
            "q": "Pada SQL (Migrasi Skema & Zero-Downtime SQL), konsep atau sintaks yang berfungsi untuk mengambil snapshot database sebelum menjalankan ALTER/DROP besar di produksi adalah",
            "options": [
              "INSERT INTO ... SELECT",
              "TRUNCATE TABLE",
              "Backup Sebelum Migrasi Destruktif",
              "Conditional Aggregation"
            ],
            "a": 2,
            "explain": "Backup Sebelum Migrasi Destruktif digunakan untuk mengambil snapshot database sebelum menjalankan ALTER/DROP besar di produksi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Versioned Migration Files` dalam topik Migrasi Skema & Zero-Downtime SQL (SQL)?",
            "options": [
              "memeriksa keberadaan baris terkait secara efisien karena berhenti segera saat 1 kecocokan ditemukan",
              "optimasi planner SQL modern yang menggabungkan CTE agar tetap memanfaatkan indeks tabel",
              "mencatat setiap perubahan DDL dalam berkas bernomor urut di Git agar reprodusibel",
              "menambahkan kolom baru ke tabel yang sudah ada tanpa kehilangan data lama"
            ],
            "a": 2,
            "explain": "Versioned Migration Files berperan untuk mencatat setiap perubahan DDL dalam berkas bernomor urut di Git agar reprodusibel."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Expand-and-Contract Pattern` dalam topik Migrasi Skema & Zero-Downtime SQL (SQL)?",
            "options": [
              "mendefinisikan struktur tabel baru beserta kolom, tipe data, dan constraint",
              "membatasi akses kolom sensitif (seperti password_hash) dengan memberi izin hanya ke View",
              "menggabungkan ROW_NUMBER() di CTE lalu WHERE rn <= 3 untuk mengambil 3 item teratas per kategori",
              "menambah kolom baru dulu, migrasi data bertahap, baru menghapus kolom lama tanpa downtime"
            ],
            "a": 3,
            "explain": "Expand-and-Contract Pattern berperan untuk menambah kolom baru dulu, migrasi data bertahap, baru menghapus kolom lama tanpa downtime."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `CREATE INDEX CONCURRENTLY` dalam topik Migrasi Skema & Zero-Downtime SQL (SQL)?",
            "options": [
              "membangun indeks pada tabel produksi besar tanpa mengunci operasi tulis aplikasi",
              "menghitung akumulasi kumulatif dari baris pertama hingga baris saat ini",
              "menjalankan query dan menampilkan rencana eksekusi aktual beserta waktu nyata tiap node",
              "menulis filter seperti tgl >= '2026-01-01' alih-alih YEAR(tgl) = 2026 agar indeks tetap terpakai"
            ],
            "a": 0,
            "explain": "CREATE INDEX CONCURRENTLY berperan untuk membangun indeks pada tabel produksi besar tanpa mengunci operasi tulis aplikasi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Idempotent Migration` dalam topik Migrasi Skema & Zero-Downtime SQL (SQL)?",
            "options": [
              "menyertakan kolom tambahan di indeks agar query tuntas lewat Index Only Scan tanpa buka tabel",
              "menulis skrip migrasi aman (IF NOT EXISTS) agar tidak merusak saat dijalankan ulang",
              "mengatur keseimbangan antara konsistensi baca dan tingkat paralelisme transaksi",
              "memisahkan template SQL dari data input user agar karakter kutip tidak dieksekusi sebagai kode"
            ],
            "a": 1,
            "explain": "Idempotent Migration berperan untuk menulis skrip migrasi aman (IF NOT EXISTS) agar tidak merusak saat dijalankan ulang."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Backup Sebelum Migrasi Destruktif` dalam topik Migrasi Skema & Zero-Downtime SQL (SQL)?",
            "options": [
              "memakai JSONB untuk atribut opsional dinamis dan kolom biasa untuk data inti yang sering di-JOIN",
              "menambah kolom baru dulu, migrasi data bertahap, baru menghapus kolom lama tanpa downtime",
              "mengambil snapshot database sebelum menjalankan ALTER/DROP besar di produksi",
              "mencari pola substring pada teks dengan % (banyak karakter) dan _ (satu karakter)"
            ],
            "a": 2,
            "explain": "Backup Sebelum Migrasi Destruktif berperan untuk mengambil snapshot database sebelum menjalankan ALTER/DROP besar di produksi."
          }
        ]
      },
      {
        "id": "sql-31",
        "level": "Advance",
        "title": "Master Review SQL",
        "exercises": [
          {
            "type": "mc",
            "q": "Tingkat isolasi transaksi tertinggi pada standar SQL ACID:",
            "options": [
              "SERIALIZABLE",
              "REPEATABLE READ",
              "READ COMMITTED",
              "READ UNCOMMITTED"
            ],
            "a": 0,
            "explain": "SERIALIZABLE menjamin eksekusi transaksi terisolasi tanpa anomaly phantom read."
          },
          {
            "type": "fill",
            "q": "Klausa perintah pencegahan SQL Injection terbaik:\n___ Statements",
            "code": "___ Statements",
            "accept": [
              "Prepared",
              "prepared"
            ],
            "explain": "Prepared Statements."
          },
          {
            "type": "mc",
            "q": "Masalah N+1 Query pada ORM dapat diselesaikan dengan cara:",
            "options": [
              "Eager Loading (JOIN atau IN batch query)",
              "Menghapus database",
              "Menambah RAM",
              "Menggunakan loop for"
            ],
            "a": 0,
            "explain": "Eager loading mengambil relasi sekaligus dalam satu atau dua query batch."
          },
          {
            "type": "fill",
            "q": "Kunci atomisitas transaksi:\n___ (Atomicity, Consistency, Isolation, Durability)",
            "code": "___ (Atomicity, Consistency, Isolation, Durability)",
            "accept": [
              "ACID",
              "acid"
            ],
            "explain": "Prinsip ACID."
          },
          {
            "type": "arrange",
            "q": "Susun arsitektur query performa tinggi:",
            "blocks": [
              "EXPLAIN SELECT * FROM orders WHERE user_id = 42;",
              "CREATE INDEX idx_user ON orders(user_id);",
              "COMMIT;"
            ],
            "explain": "Alur optimasi query dan index."
          }
        ]
      }
    ]
  },
  {
    "id": "db",
    "name": "Database",
    "icon": "🧮",
    "color": "#00758f",
    "desc": "Desain tabel dan relasi",
    "lessons": [
      {
        "id": "db-1",
        "level": "Dasar",
        "title": "Tabel & Kolom",
        "exercises": [
          {
            "type": "mc",
            "q": "Dalam database relasional, tabel terdiri dari:",
            "options": [
              "Baris (record) dan kolom (field)",
              "Hanya baris",
              "Hanya kolom",
              "Gambar dan teks"
            ],
            "a": 0,
            "explain": "Baris = satu entitas, kolom = atribut entitas."
          },
          {
            "type": "fill",
            "q": "Lengkapi tipe data untuk teks pendek:",
            "code": "CREATE TABLE users (\n  id INT PRIMARY KEY,\n  name ___\n);",
            "accept": [
              "varchar(255)",
              "varchar",
              "varchar(100)",
              "varchar(50)",
              "text",
              "char(255)",
              "string"
            ],
            "explain": "VARCHAR = teks variabel panjang."
          },
          {
            "type": "mc",
            "q": "PRIMARY KEY harus:",
            "options": [
              "Boleh NULL",
              "Unik dan tidak boleh NULL",
              "Berupa teks saja",
              "Sama di semua baris"
            ],
            "a": 1,
            "explain": "Primary key = identitas unik tiap baris."
          },
          {
            "type": "arrange",
            "q": "Susun sintaks CREATE TABLE:",
            "blocks": [
              "CREATE TABLE users (",
              "id INT PRIMARY KEY,",
              "name VARCHAR(255)",
              ");"
            ],
            "explain": "CREATE TABLE nama ( daftar_kolom );"
          },
          {
            "type": "fill",
            "q": "Lengkapi tipe data bilangan bulat:",
            "code": "CREATE TABLE t (umur ___ );",
            "accept": [
              "int",
              "integer",
              "bigint"
            ],
            "explain": "INT = bilangan bulat."
          },
          {
            "type": "mc",
            "q": "Pada Database (Tabel & Kolom), konsep atau sintaks yang berfungsi untuk memetakan objek bisnis nyata menjadi tabel dan karakteristiknya menjadi kolom adalah",
            "options": [
              "Trade-off Read vs Write",
              "Soft Delete vs Hard Delete",
              "Logical Backup (pg_dump/mysqldump)",
              "Entitas & Atribut"
            ],
            "a": 3,
            "explain": "Entitas & Atribut digunakan untuk memetakan objek bisnis nyata menjadi tabel dan karakteristiknya menjadi kolom."
          },
          {
            "type": "mc",
            "q": "Pada Database (Tabel & Kolom), konsep atau sintaks yang berfungsi untuk satu baris data utuh yang mewakili satu instance entitas di dalam tabel adalah",
            "options": [
              "Row / Tuple (Record)",
              "Polyglot Persistence",
              "Anomali Insert & Delete",
              "Collation & Encoding (UTF-8)"
            ],
            "a": 0,
            "explain": "Row / Tuple (Record) digunakan untuk satu baris data utuh yang mewakili satu instance entitas di dalam tabel."
          },
          {
            "type": "mc",
            "q": "Pada Database (Tabel & Kolom), konsep atau sintaks yang berfungsi untuk cetak biru struktur tabel, tipe kolom, relasi, dan batasan integritas basis data adalah",
            "options": [
              "Generated / Computed Column",
              "Schema Database",
              "InnoDB vs PostgreSQL Heap",
              "PgBouncer / ProxySQL"
            ],
            "a": 1,
            "explain": "Schema Database digunakan untuk cetak biru struktur tabel, tipe kolom, relasi, dan batasan integritas basis data."
          },
          {
            "type": "mc",
            "q": "Pada Database (Tabel & Kolom), konsep atau sintaks yang berfungsi untuk menyimpan satu nilai tunggal per sel alih-alih daftar dipisah koma agar mudah di-query adalah",
            "options": [
              "Biaya Koneksi Database",
              "Read-Your-Own-Writes",
              "Atomic Column Value",
              "Partition Key di Primary Key"
            ],
            "a": 2,
            "explain": "Atomic Column Value digunakan untuk menyimpan satu nilai tunggal per sel alih-alih daftar dipisah koma agar mudah di-query."
          },
          {
            "type": "mc",
            "q": "Pada Database (Tabel & Kolom), konsep atau sintaks yang berfungsi untuk konvensi penamaan tabel dan kolom konsisten agar query mudah dibaca lintas sistem adalah",
            "options": [
              "Drop Old Partition O(1)",
              "Dead Tuples (MVCC)",
              "Cache Invalidation",
              "Naming Convention (snake_case)"
            ],
            "a": 3,
            "explain": "Naming Convention (snake_case) digunakan untuk konvensi penamaan tabel dan kolom konsisten agar query mudah dibaca lintas sistem."
          }
        ]
      },
      {
        "id": "db-2",
        "level": "Dasar",
        "title": "Key & Relasi",
        "exercises": [
          {
            "type": "mc",
            "q": "FOREIGN KEY berfungsi untuk:",
            "options": [
              "Menjaga supaya data tidak duplikat",
              "Merujuk ke PRIMARY KEY tabel lain (relasi)",
              "Menambah kecepatan query otomatis",
              "Mengenkripsi kolom"
            ],
            "a": 1,
            "explain": "Foreign key = jangkar relasi antar tabel."
          },
          {
            "type": "fill",
            "q": "Lengkapi deklarasi foreign key ke tabel users:",
            "code": "FOREIGN KEY (user_id) ___ users(id);",
            "accept": [
              "references"
            ],
            "explain": "REFERENCES menunjuk tabel & kolom tujuan."
          },
          {
            "type": "mc",
            "q": "Relasi One-to-Many antara users dan orders artinya:",
            "options": [
              "Satu user bisa punya banyak orders",
              "Satu order dimiliki banyak user",
              "Tabel tidak saling terkait",
              "Jumlah baris sama"
            ],
            "a": 0,
            "explain": "Satu user → banyak order; tiap order milik satu user."
          },
          {
            "type": "mc",
            "q": "Kalau foreign key dihapus sembarangan, risiko utama:",
            "options": [
              "Database lebih cepat",
              "Data jadi inkonsisten / orphan record",
              "Kolom bertambah",
              "Tabel jadi kosong"
            ],
            "a": 1,
            "explain": "Integritas referensial menjaga data tetap masuk akal."
          },
          {
            "type": "fill",
            "q": "Lengkapi istilah untuk primary key yang terdiri dari lebih dari satu kolom:",
            "code": "PRIMARY KEY (a, b) -- ___ key",
            "accept": [
              "composite",
              "compound"
            ],
            "explain": "Composite key = lebih dari satu kolom."
          },
          {
            "type": "mc",
            "q": "Pada Database (Key & Relasi), konsep atau sintaks yang berfungsi untuk kunci utama buatan yang stabil dan tidak pernah berubah meski data bisnis seperti email berubah adalah",
            "options": [
              "Checkpoint",
              "Index Bloat & REINDEX",
              "Surrogate Key (ID / UUID)",
              "Replication Lag"
            ],
            "a": 2,
            "explain": "Surrogate Key (ID / UUID) digunakan untuk kunci utama buatan yang stabil dan tidak pernah berubah meski data bisnis seperti email berubah."
          },
          {
            "type": "mc",
            "q": "Pada Database (Key & Relasi), konsep atau sintaks yang berfungsi untuk kunci unik yang berasal dari atribut dunia nyata seperti NIK atau kode ISBN adalah",
            "options": [
              "Primary-Replica Architecture",
              "List & Hash Partitioning",
              "Kapan Meilisearch / Elasticsearch",
              "Natural Key"
            ],
            "a": 3,
            "explain": "Natural Key digunakan untuk kunci unik yang berasal dari atribut dunia nyata seperti NIK atau kode ISBN."
          },
          {
            "type": "mc",
            "q": "Pada Database (Key & Relasi), konsep atau sintaks yang berfungsi untuk gabungan dua kolom (mis. user_id + role_id) sebagai pengenal unik pada tabel penghubung adalah",
            "options": [
              "Composite Primary Key",
              "Stop Words & Stemming",
              "Cache-Aside (Lazy Loading)",
              "Phantom Read"
            ],
            "a": 0,
            "explain": "Composite Primary Key digunakan untuk gabungan dua kolom (mis. user_id + role_id) sebagai pengenal unik pada tabel penghubung."
          },
          {
            "type": "mc",
            "q": "Pada Database (Key & Relasi), konsep atau sintaks yang berfungsi untuk jaminan database bahwa setiap Foreign Key selalu menunjuk ke Primary Key yang valid adalah",
            "options": [
              "Non-Repeatable Read",
              "Referential Integrity",
              "Duplicate Redundant Index",
              "CAP Theorem"
            ],
            "a": 1,
            "explain": "Referential Integrity digunakan untuk jaminan database bahwa setiap Foreign Key selalu menunjuk ke Primary Key yang valid."
          },
          {
            "type": "mc",
            "q": "Pada Database (Key & Relasi), konsep atau sintaks yang berfungsi untuk mengatur perilaku otomatis saat baris induk dihapus: ikut menghapus anak atau menolak penghapusan adalah",
            "options": [
              "Vitess / Citus",
              "OLAP (Analytical)",
              "ON DELETE CASCADE / RESTRICT",
              "Hybrid Search (BM25 + Vector)"
            ],
            "a": 2,
            "explain": "ON DELETE CASCADE / RESTRICT digunakan untuk mengatur perilaku otomatis saat baris induk dihapus: ikut menghapus anak atau menolak penghapusan."
          }
        ]
      },
      {
        "id": "db-3",
        "level": "Dasar",
        "title": "Relasi One-to-One & One-to-Many",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Database (Relasi One-to-One & One-to-Many), konsep atau sintaks yang berfungsi untuk relasi paling umum di mana Foreign Key diletakkan di sisi tabel \"banyak\" (mis. orders.user_id) adalah",
            "options": [
              "Slow Query Log",
              "One-to-Many (1:N)",
              "Dirty Read",
              "Unused Index Audit"
            ],
            "a": 1,
            "explain": "One-to-Many (1:N) digunakan untuk relasi paling umum di mana Foreign Key diletakkan di sisi tabel \"banyak\" (mis. orders.user_id)."
          },
          {
            "type": "mc",
            "q": "Pada Database (Relasi One-to-One & One-to-Many), konsep atau sintaks yang berfungsi untuk memisahkan profil tambahan atau data sensitif dengan Foreign Key ber-constraint UNIQUE adalah",
            "options": [
              "Summary / Rollup Table",
              "Consistent Hashing",
              "One-to-One (1:1)",
              "OLTP (Transactional)"
            ],
            "a": 2,
            "explain": "One-to-One (1:1) digunakan untuk memisahkan profil tambahan atau data sensitif dengan Foreign Key ber-constraint UNIQUE."
          },
          {
            "type": "mc",
            "q": "Pada Database (Relasi One-to-One & One-to-Many), konsep atau sintaks yang berfungsi untuk tabel induk pemilik Primary Key yang dirujuk oleh tabel anak pemilik Foreign Key adalah",
            "options": [
              "Vector Clocks & CRDT",
              "Cosine Similarity / L2 Distance",
              "Retention Policy Otomatis",
              "Parent vs Child Table"
            ],
            "a": 3,
            "explain": "Parent vs Child Table digunakan untuk tabel induk pemilik Primary Key yang dirujuk oleh tabel anak pemilik Foreign Key."
          },
          {
            "type": "mc",
            "q": "Pada Database (Relasi One-to-One & One-to-Many), konsep atau sintaks yang berfungsi untuk data anak yang kehilangan induknya akibat tidak dipasangnya Foreign Key constraint adalah",
            "options": [
              "Orphan Record",
              "Hypertable (TimescaleDB)",
              "Cross-Region Encrypted Backups",
              "Query N+1 Problem"
            ],
            "a": 0,
            "explain": "Orphan Record digunakan untuk data anak yang kehilangan induknya akibat tidak dipasangnya Foreign Key constraint."
          },
          {
            "type": "mc",
            "q": "Pada Database (Relasi One-to-One & One-to-Many), konsep atau sintaks yang berfungsi untuk diagram visual untuk merancang entitas, atribut, dan kardinalitas relasi sebelum membuat tabel adalah",
            "options": [
              "IOPS & Throughput Disk",
              "ERD (Entity Relationship Diagram)",
              "EXPLAIN ANALYZE + pg_stat_statements",
              "Naming Convention (snake_case)"
            ],
            "a": 1,
            "explain": "ERD (Entity Relationship Diagram) digunakan untuk diagram visual untuk merancang entitas, atribut, dan kardinalitas relasi sebelum membuat tabel."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `One-to-Many (1:N)` dalam topik Relasi One-to-One & One-to-Many (Database)?",
            "options": [
              "memastikan kolom wajib tidak pernah menerima nilai kosong saat INSERT atau UPDATE",
              "relasi paling umum di mana Foreign Key diletakkan di sisi tabel \"banyak\" (mis. orders.user_id)",
              "indeks paling efektif pada kolom bernilai sangat beragam (seperti email), bukan boolean 2 nilai",
              "menyimpan kunci unik permintaan pembayaran agar retry jaringan tidak menagih dua kali"
            ],
            "a": 1,
            "explain": "One-to-Many (1:N) berperan untuk relasi paling umum di mana Foreign Key diletakkan di sisi tabel \"banyak\" (mis. orders.user_id)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `One-to-One (1:1)` dalam topik Relasi One-to-One & One-to-Many (Database)?",
            "options": [
              "mempertahankan riwayat transaksi finansial demi kepatuhan hukum ketimbang menghapus permanen",
              "mengekspor skema dan data menjadi berkas SQL portabel untuk pemulihan atau migrasi",
              "memisahkan profil tambahan atau data sensitif dengan Foreign Key ber-constraint UNIQUE",
              "hubungan di mana nilai satu kolom menentukan secara unik nilai kolom lainnya"
            ],
            "a": 2,
            "explain": "One-to-One (1:1) berperan untuk memisahkan profil tambahan atau data sensitif dengan Foreign Key ber-constraint UNIQUE."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Parent vs Child Table` dalam topik Relasi One-to-One & One-to-Many (Database)?",
            "options": [
              "kesulitan menambah atau menghapus data independen karena tercampur dalam satu tabel",
              "memastikan penyimpanan emoji, karakter internasional, dan aturan penyortiran akurat",
              "mempercepat pencarian teks penuh (Full-Text Search), array, dan isi JSONB",
              "tabel induk pemilik Primary Key yang dirujuk oleh tabel anak pemilik Foreign Key"
            ],
            "a": 3,
            "explain": "Parent vs Child Table berperan untuk tabel induk pemilik Primary Key yang dirujuk oleh tabel anak pemilik Foreign Key."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Orphan Record` dalam topik Relasi One-to-One & One-to-Many (Database)?",
            "options": [
              "data anak yang kehilangan induknya akibat tidak dipasangnya Foreign Key constraint",
              "perbedaan tabel terklaster berdasarkan PK (InnoDB) vs heap terpisah dari indeks (PostgreSQL)",
              "lapisan connection pooler ringan yang menyalurkan ribuan koneksi aplikasi ke puluhan koneksi DB nyata",
              "pengiriman catatan WAL secara kontinyu dari Primary ke Replica"
            ],
            "a": 0,
            "explain": "Orphan Record berperan untuk data anak yang kehilangan induknya akibat tidak dipasangnya Foreign Key constraint."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `ERD (Entity Relationship Diagram)` dalam topik Relasi One-to-One & One-to-Many (Database)?",
            "options": [
              "mengarahkan pembacaan segera setelah mutasi tetap ke Primary agar pengguna melihat data terbarunya",
              "diagram visual untuk merancang entitas, atribut, dan kardinalitas relasi sebelum membuat tabel",
              "syarat menyertakan kolom partisi pada kunci unik agar keunikan terjamin lintas partisi",
              "proses latar belakang otomatis yang membersihkan dead tuples dan memperbarui statistik planner"
            ],
            "a": 1,
            "explain": "ERD (Entity Relationship Diagram) berperan untuk diagram visual untuk merancang entitas, atribut, dan kardinalitas relasi sebelum membuat tabel."
          }
        ]
      },
      {
        "id": "db-4",
        "level": "Dasar",
        "title": "Relasi Many-to-Many & Junction Table",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Database (Relasi Many-to-Many & Junction Table), konsep atau sintaks yang berfungsi untuk tabel perantara (mis. enrollments) yang memecah relasi N:M menjadi dua relasi 1:N adalah",
            "options": [
              "Junction / Pivot Table",
              "CDC (Change Data Capture)",
              "CQRS Pattern",
              "Automated Failover Drill"
            ],
            "a": 0,
            "explain": "Junction / Pivot Table digunakan untuk tabel perantara (mis. enrollments) yang memecah relasi N:M menjadi dua relasi 1:N."
          },
          {
            "type": "mc",
            "q": "Pada Database (Relasi Many-to-Many & Junction Table), konsep atau sintaks yang berfungsi untuk menyimpan metadata relasi seperti tanggal_daftar atau peran di tabel penghubung adalah",
            "options": [
              "Geo-Partitioning (Data Residency)",
              "Atribut pada Tabel Pivot",
              "Backward-Compatible Schema",
              "ACID + MVCC + Pooling"
            ],
            "a": 1,
            "explain": "Atribut pada Tabel Pivot digunakan untuk menyimpan metadata relasi seperti tanggal_daftar atau peran di tabel penghubung."
          },
          {
            "type": "mc",
            "q": "Pada Database (Relasi Many-to-Many & Junction Table), konsep atau sintaks yang berfungsi untuk mencegah duplikasi relasi yang sama (mis. siswa mendaftar kelas sama dua kali) adalah",
            "options": [
              "Normalisasi 3NF + Indeks Tepat",
              "Schema Database",
              "Unique Constraint Pasangan",
              "ON DELETE CASCADE / RESTRICT"
            ],
            "a": 2,
            "explain": "Unique Constraint Pasangan digunakan untuk mencegah duplikasi relasi yang sama (mis. siswa mendaftar kelas sama dua kali)."
          },
          {
            "type": "mc",
            "q": "Pada Database (Relasi Many-to-Many & Junction Table), konsep atau sintaks yang berfungsi untuk tabel yang merujuk dirinya sendiri untuk struktur komentar berbalas atau kategori bersarang adalah",
            "options": [
              "Referential Integrity",
              "Junction / Pivot Table",
              "TIMESTAMPTZ (UTC)",
              "Self-Referencing Relation"
            ],
            "a": 3,
            "explain": "Self-Referencing Relation digunakan untuk tabel yang merujuk dirinya sendiri untuk struktur komentar berbalas atau kategori bersarang."
          },
          {
            "type": "mc",
            "q": "Pada Database (Relasi Many-to-Many & Junction Table), konsep atau sintaks yang berfungsi untuk relasi fleksibel tanpa FK native yang berisiko kehilangan integritas rujukan di level DB adalah",
            "options": [
              "Polymorphic Association Trade-off",
              "VARCHAR vs TEXT",
              "DEFAULT Value",
              "Snapshot Harga di order_items"
            ],
            "a": 0,
            "explain": "Polymorphic Association Trade-off digunakan untuk relasi fleksibel tanpa FK native yang berisiko kehilangan integritas rujukan di level DB."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Junction / Pivot Table` dalam topik Relasi Many-to-Many & Junction Table (Database)?",
            "options": [
              "tabel perantara (mis. enrollments) yang memecah relasi N:M menjadi dua relasi 1:N",
              "mencegah tumpang tindih rentang jadwal pemesanan ruang atau kamar di PostgreSQL",
              "satuan baca-tulis terkecil yang dipindahkan database antara disk dan memori",
              "setiap koneksi langsung memakan proses/RAM server sehingga ratusan serverless function bisa melumpuhkan DB"
            ],
            "a": 0,
            "explain": "Junction / Pivot Table berperan untuk tabel perantara (mis. enrollments) yang memecah relasi N:M menjadi dua relasi 1:N."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Atribut pada Tabel Pivot` dalam topik Relasi Many-to-Many & Junction Table (Database)?",
            "options": [
              "penumpukan ruang kosong pada indeks akibat banyak UPDATE/DELETE yang perlu perawatan berkala",
              "menyimpan metadata relasi seperti tanggal_daftar atau peran di tabel penghubung",
              "jeda singkat (milidetik–detik) sebelum perubahan di Primary muncul pada Read Replica",
              "menghapus data log lama seketika lewat DROP TABLE partisi tanpa memicu beban VACUUM"
            ],
            "a": 1,
            "explain": "Atribut pada Tabel Pivot berperan untuk menyimpan metadata relasi seperti tanggal_daftar atau peran di tabel penghubung."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Unique Constraint Pasangan` dalam topik Relasi Many-to-Many & Junction Table (Database)?",
            "options": [
              "membagi baris berdasarkan wilayah/tenant (List) atau sebaran merata hash ID (Hash)",
              "beralih ke mesin pencari khusus saat butuh facet kompleks, sinonim kaya, dan skala sangat besar",
              "mencegah duplikasi relasi yang sama (mis. siswa mendaftar kelas sama dua kali)",
              "menulis data ke cache dan database bersamaan agar cache selalu segar"
            ],
            "a": 2,
            "explain": "Unique Constraint Pasangan berperan untuk mencegah duplikasi relasi yang sama (mis. siswa mendaftar kelas sama dua kali)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Self-Referencing Relation` dalam topik Relasi Many-to-Many & Junction Table (Database)?",
            "options": [
              "aplikasi cek Redis dulu; jika miss baru baca DB lalu simpan hasilnya ke cache dengan TTL",
              "munculnya baris baru yang memenuhi kondisi WHERE saat query diulang dalam transaksi sama",
              "menerima duplikasi terkendali hanya setelah profil query membuktikan JOIN menjadi bottleneck",
              "tabel yang merujuk dirinya sendiri untuk struktur komentar berbalas atau kategori bersarang"
            ],
            "a": 3,
            "explain": "Self-Referencing Relation berperan untuk tabel yang merujuk dirinya sendiri untuk struktur komentar berbalas atau kategori bersarang."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Polymorphic Association Trade-off` dalam topik Relasi Many-to-Many & Junction Table (Database)?",
            "options": [
              "relasi fleksibel tanpa FK native yang berisiko kehilangan integritas rujukan di level DB",
              "menghapus indeks (a) bila indeks komposit (a, b) sudah ada dan melayaninya",
              "saat terjadi partisi jaringan (P), sistem terdistribusi harus memilih antara Consistency (C) atau Availability (A)",
              "menyimpan data per kolom sehingga kompresi sangat tinggi dan agregasi SUM/AVG super cepat"
            ],
            "a": 0,
            "explain": "Polymorphic Association Trade-off berperan untuk relasi fleksibel tanpa FK native yang berisiko kehilangan integritas rujukan di level DB."
          }
        ]
      },
      {
        "id": "db-5",
        "level": "Dasar",
        "title": "Tipe Data Relasional",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Database (Tipe Data Relasional), konsep atau sintaks yang berfungsi untuk menyimpan nilai mata uang secara presisi eksak tanpa galat pembulatan biner FLOAT adalah",
            "options": [
              "Entitas & Atribut",
              "Composite Primary Key",
              "ERD (Entity Relationship Diagram)",
              "DECIMAL / NUMERIC untuk Uang"
            ],
            "a": 3,
            "explain": "DECIMAL / NUMERIC untuk Uang digunakan untuk menyimpan nilai mata uang secara presisi eksak tanpa galat pembulatan biner FLOAT."
          },
          {
            "type": "mc",
            "q": "Pada Database (Tipe Data Relasional), konsep atau sintaks yang berfungsi untuk memilih teks berbatas panjang eksplisit vs teks panjang bebas tanpa penalti performa di Postgres adalah",
            "options": [
              "VARCHAR vs TEXT",
              "Orphan Record",
              "DECIMAL / NUMERIC untuk Uang",
              "CHECK Constraint"
            ],
            "a": 0,
            "explain": "VARCHAR vs TEXT digunakan untuk memilih teks berbatas panjang eksplisit vs teks panjang bebas tanpa penalti performa di Postgres."
          },
          {
            "type": "mc",
            "q": "Pada Database (Tipe Data Relasional), konsep atau sintaks yang berfungsi untuk menyimpan waktu lengkap zona waktu agar konsisten bagi pengguna di berbagai wilayah adalah",
            "options": [
              "UNIQUE Constraint",
              "TIMESTAMPTZ (UTC)",
              "Primary Key Auto-Index",
              "RDBMS (PostgreSQL/MySQL)"
            ],
            "a": 1,
            "explain": "TIMESTAMPTZ (UTC) digunakan untuk menyimpan waktu lengkap zona waktu agar konsisten bagi pengguna di berbagai wilayah."
          },
          {
            "type": "mc",
            "q": "Pada Database (Tipe Data Relasional), konsep atau sintaks yang berfungsi untuk mewakili status biner benar/salah serta himpunan status terbatas yang tervalidasi adalah",
            "options": [
              "Idempotency Key Table",
              "Point-in-Time Recovery (PITR)",
              "BOOLEAN & ENUM",
              "Kapan Berhenti di 3NF/BCNF"
            ],
            "a": 2,
            "explain": "BOOLEAN & ENUM digunakan untuk mewakili status biner benar/salah serta himpunan status terbatas yang tervalidasi."
          },
          {
            "type": "mc",
            "q": "Pada Database (Tipe Data Relasional), konsep atau sintaks yang berfungsi untuk memakai BIGINT agar pengenal auto-increment tidak mentok pada batas ~2,1 miliar baris adalah",
            "options": [
              "Functional Dependency",
              "Deferrable Constraint",
              "Hash Index",
              "BIGINT vs INT untuk ID"
            ],
            "a": 3,
            "explain": "BIGINT vs INT untuk ID digunakan untuk memakai BIGINT agar pengenal auto-increment tidak mentok pada batas ~2,1 miliar baris."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `DECIMAL / NUMERIC untuk Uang` dalam topik Tipe Data Relasional (Database)?",
            "options": [
              "mengurutkan hasil pencarian berdasarkan kecocokan judul dan frekuensi kata kunci",
              "persentase pembacaan dari RAM buffer pool (target produksi sehat > 99%)",
              "membaca baris yang sama dua kali dalam satu transaksi namun nilainya berubah di tengah jalan",
              "menyimpan nilai mata uang secara presisi eksak tanpa galat pembulatan biner FLOAT"
            ],
            "a": 3,
            "explain": "DECIMAL / NUMERIC untuk Uang berperan untuk menyimpan nilai mata uang secara presisi eksak tanpa galat pembulatan biner FLOAT."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `VARCHAR vs TEXT` dalam topik Tipe Data Relasional (Database)?",
            "options": [
              "memilih teks berbatas panjang eksplisit vs teks panjang bebas tanpa penalti performa di Postgres",
              "anomali membaca data dari transaksi lain yang belum di-COMMIT dan bisa saja di-ROLLBACK",
              "menghapus indeks yang nol kali dipakai di produksi agar kecepatan tulis dan ruang disk meningkat",
              "middleware dan ekstensi yang mengotomatiskan sharding untuk MySQL dan PostgreSQL"
            ],
            "a": 0,
            "explain": "VARCHAR vs TEXT berperan untuk memilih teks berbatas panjang eksplisit vs teks panjang bebas tanpa penalti performa di Postgres."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `TIMESTAMPTZ (UTC)` dalam topik Tipe Data Relasional (Database)?",
            "options": [
              "meminimalkan pemindahan data ketika jumlah node shard ditambah atau dikurangi",
              "menyimpan waktu lengkap zona waktu agar konsisten bagi pengguna di berbagai wilayah",
              "dioptimalkan untuk ribuan transaksi baca/tulis singkat harian seperti e-commerce (row-oriented)",
              "indeks Approximate Nearest Neighbor (ANN) yang mempercepat pencarian kemiripan jutaan vektor"
            ],
            "a": 1,
            "explain": "TIMESTAMPTZ (UTC) berperan untuk menyimpan waktu lengkap zona waktu agar konsisten bagi pengguna di berbagai wilayah."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `BOOLEAN & ENUM` dalam topik Tipe Data Relasional (Database)?",
            "options": [
              "metrik matematis untuk mengukur kedekatan makna antara dua vektor embedding",
              "menghapus atau memampatkan data sensor lama sesuai aturan usia penyimpanan",
              "mewakili status biner benar/salah serta himpunan status terbatas yang tervalidasi",
              "menulis ke skema lama dan baru bersamaan selama proses pemindahan data antar tabel atau engine"
            ],
            "a": 2,
            "explain": "BOOLEAN & ENUM berperan untuk mewakili status biner benar/salah serta himpunan status terbatas yang tervalidasi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `BIGINT vs INT untuk ID` dalam topik Tipe Data Relasional (Database)?",
            "options": [
              "menyimpan salinan cadangan di wilayah terpisah untuk melindungi dari bencana tingkat region",
              "masalah klasik ORM menjalankan 1 query induk lalu N query terpisah dalam loop — diatasi dengan JOIN/IN",
              "strategi keandalan, pemulihan bencana, dan skalabilitas data jangka panjang",
              "memakai BIGINT agar pengenal auto-increment tidak mentok pada batas ~2,1 miliar baris"
            ],
            "a": 3,
            "explain": "BIGINT vs INT untuk ID berperan untuk memakai BIGINT agar pengenal auto-increment tidak mentok pada batas ~2,1 miliar baris."
          }
        ]
      },
      {
        "id": "db-6",
        "level": "Dasar",
        "title": "Constraint & Integritas Data",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Database (Constraint & Integritas Data), konsep atau sintaks yang berfungsi untuk memastikan kolom wajib tidak pernah menerima nilai kosong saat INSERT atau UPDATE adalah",
            "options": [
              "Trade-off Read vs Write",
              "Soft Delete vs Hard Delete",
              "NOT NULL Constraint",
              "Logical Backup (pg_dump/mysqldump)"
            ],
            "a": 2,
            "explain": "NOT NULL Constraint digunakan untuk memastikan kolom wajib tidak pernah menerima nilai kosong saat INSERT atau UPDATE."
          },
          {
            "type": "mc",
            "q": "Pada Database (Constraint & Integritas Data), konsep atau sintaks yang berfungsi untuk menolak duplikasi nilai pada kolom penting seperti email atau username di level database adalah",
            "options": [
              "Polyglot Persistence",
              "Anomali Insert & Delete",
              "Collation & Encoding (UTF-8)",
              "UNIQUE Constraint"
            ],
            "a": 3,
            "explain": "UNIQUE Constraint digunakan untuk menolak duplikasi nilai pada kolom penting seperti email atau username di level database."
          },
          {
            "type": "mc",
            "q": "Pada Database (Constraint & Integritas Data), konsep atau sintaks yang berfungsi untuk memvalidasi aturan domain seperti stok >= 0 atau diskon BETWEEN 0 AND 100 adalah",
            "options": [
              "CHECK Constraint",
              "Generated / Computed Column",
              "InnoDB vs PostgreSQL Heap",
              "PgBouncer / ProxySQL"
            ],
            "a": 0,
            "explain": "CHECK Constraint digunakan untuk memvalidasi aturan domain seperti stok >= 0 atau diskon BETWEEN 0 AND 100."
          },
          {
            "type": "mc",
            "q": "Pada Database (Constraint & Integritas Data), konsep atau sintaks yang berfungsi untuk mengisi nilai otomatis seperti CURRENT_TIMESTAMP atau status awal saat kolom tak disertakan adalah",
            "options": [
              "Biaya Koneksi Database",
              "DEFAULT Value",
              "Read-Your-Own-Writes",
              "Partition Key di Primary Key"
            ],
            "a": 1,
            "explain": "DEFAULT Value digunakan untuk mengisi nilai otomatis seperti CURRENT_TIMESTAMP atau status awal saat kolom tak disertakan."
          },
          {
            "type": "mc",
            "q": "Pada Database (Constraint & Integritas Data), konsep atau sintaks yang berfungsi untuk menjaga kebersihan data walau aplikasi diakses dari banyak layanan atau skrip berbeda adalah",
            "options": [
              "Drop Old Partition O(1)",
              "Dead Tuples (MVCC)",
              "Database-Level Guard",
              "Cache Invalidation"
            ],
            "a": 2,
            "explain": "Database-Level Guard digunakan untuk menjaga kebersihan data walau aplikasi diakses dari banyak layanan atau skrip berbeda."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `NOT NULL Constraint` dalam topik Constraint & Integritas Data (Database)?",
            "options": [
              "rumus konsistensi sistem terdistribusi agar pembacaan selalu beririsan dengan penulisan terbaru",
              "representasi numerik berdimensi tinggi yang menangkap makna semantik teks atau gambar",
              "memastikan kolom wajib tidak pernah menerima nilai kosong saat INSERT atau UPDATE",
              "partisi waktu otomatis dan kompresi tinggi untuk data metrik dan telemetri"
            ],
            "a": 2,
            "explain": "NOT NULL Constraint berperan untuk memastikan kolom wajib tidak pernah menerima nilai kosong saat INSERT atau UPDATE."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `UNIQUE Constraint` dalam topik Constraint & Integritas Data (Database)?",
            "options": [
              "memisahkan model penulisan (Command) dari model pembacaan (Query) yang dioptimalkan terpisah",
              "latihan berkala memindahkan trafik ke region cadangan agar prosedur darurat teruji nyata",
              "memastikan kapasitas baca-tulis NVMe/SSD mencukupi beban puncak transaksi dan checkpoint",
              "menolak duplikasi nilai pada kolom penting seperti email atau username di level database"
            ],
            "a": 3,
            "explain": "UNIQUE Constraint berperan untuk menolak duplikasi nilai pada kolom penting seperti email atau username di level database."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `CHECK Constraint` dalam topik Constraint & Integritas Data (Database)?",
            "options": [
              "memvalidasi aturan domain seperti stok >= 0 atau diskon BETWEEN 0 AND 100",
              "memastikan versi aplikasi lama dan baru dapat berjalan bersamaan pada skema yang sama saat rolling deploy",
              "menjamin konsistensi transaksi finansial di bawah ribuan koneksi bersamaan",
              "menyimpan satu nilai tunggal per sel alih-alih daftar dipisah koma agar mudah di-query"
            ],
            "a": 0,
            "explain": "CHECK Constraint berperan untuk memvalidasi aturan domain seperti stok >= 0 atau diskon BETWEEN 0 AND 100."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `DEFAULT Value` dalam topik Constraint & Integritas Data (Database)?",
            "options": [
              "cetak biru struktur tabel, tipe kolom, relasi, dan batasan integritas basis data",
              "mengisi nilai otomatis seperti CURRENT_TIMESTAMP atau status awal saat kolom tak disertakan",
              "mengatur perilaku otomatis saat baris induk dihapus: ikut menghapus anak atau menolak penghapusan",
              "menyimpan metadata relasi seperti tanggal_daftar atau peran di tabel penghubung"
            ],
            "a": 1,
            "explain": "DEFAULT Value berperan untuk mengisi nilai otomatis seperti CURRENT_TIMESTAMP atau status awal saat kolom tak disertakan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Database-Level Guard` dalam topik Constraint & Integritas Data (Database)?",
            "options": [
              "tabel perantara (mis. enrollments) yang memecah relasi N:M menjadi dua relasi 1:N",
              "menyimpan waktu lengkap zona waktu agar konsisten bagi pengguna di berbagai wilayah",
              "menjaga kebersihan data walau aplikasi diakses dari banyak layanan atau skrip berbeda",
              "menambahkan kolom pengenal organisasi di setiap tabel untuk mengisolasi data antar pelanggan SaaS"
            ],
            "a": 2,
            "explain": "Database-Level Guard berperan untuk menjaga kebersihan data walau aplikasi diakses dari banyak layanan atau skrip berbeda."
          }
        ]
      },
      {
        "id": "db-7",
        "level": "Dasar",
        "title": "Pengenalan Indexing (B-Tree)",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Database (Pengenalan Indexing (B-Tree)), konsep atau sintaks yang berfungsi untuk struktur pohon seimbang default yang mempercepat pencarian =, <, >, BETWEEN, dan ORDER BY adalah",
            "options": [
              "Checkpoint",
              "B-Tree Index",
              "Index Bloat & REINDEX",
              "Replication Lag"
            ],
            "a": 1,
            "explain": "B-Tree Index digunakan untuk struktur pohon seimbang default yang mempercepat pencarian =, <, >, BETWEEN, dan ORDER BY."
          },
          {
            "type": "mc",
            "q": "Pada Database (Pengenalan Indexing (B-Tree)), konsep atau sintaks yang berfungsi untuk indeks mempercepat SELECT secara drastis tetapi menambah sedikit biaya saat INSERT/UPDATE/DELETE adalah",
            "options": [
              "Primary-Replica Architecture",
              "List & Hash Partitioning",
              "Trade-off Read vs Write",
              "Kapan Meilisearch / Elasticsearch"
            ],
            "a": 2,
            "explain": "Trade-off Read vs Write digunakan untuk indeks mempercepat SELECT secara drastis tetapi menambah sedikit biaya saat INSERT/UPDATE/DELETE."
          },
          {
            "type": "mc",
            "q": "Pada Database (Pengenalan Indexing (B-Tree)), konsep atau sintaks yang berfungsi untuk indeks paling efektif pada kolom bernilai sangat beragam (seperti email), bukan boolean 2 nilai adalah",
            "options": [
              "Stop Words & Stemming",
              "Cache-Aside (Lazy Loading)",
              "Phantom Read",
              "Selectivity (Kardinalitas)"
            ],
            "a": 3,
            "explain": "Selectivity (Kardinalitas) digunakan untuk indeks paling efektif pada kolom bernilai sangat beragam (seperti email), bukan boolean 2 nilai."
          },
          {
            "type": "mc",
            "q": "Pada Database (Pengenalan Indexing (B-Tree)), konsep atau sintaks yang berfungsi untuk indeks unik yang otomatis dibuat oleh RDBMS pada setiap kolom Primary Key adalah",
            "options": [
              "Primary Key Auto-Index",
              "Non-Repeatable Read",
              "Duplicate Redundant Index",
              "CAP Theorem"
            ],
            "a": 0,
            "explain": "Primary Key Auto-Index digunakan untuk indeks unik yang otomatis dibuat oleh RDBMS pada setiap kolom Primary Key."
          },
          {
            "type": "mc",
            "q": "Pada Database (Pengenalan Indexing (B-Tree)), konsep atau sintaks yang berfungsi untuk praktik wajib mengindeks kolom Foreign Key agar JOIN dan ON DELETE CASCADE cepat adalah",
            "options": [
              "Vitess / Citus",
              "Foreign Key Indexing",
              "OLAP (Analytical)",
              "Hybrid Search (BM25 + Vector)"
            ],
            "a": 1,
            "explain": "Foreign Key Indexing digunakan untuk praktik wajib mengindeks kolom Foreign Key agar JOIN dan ON DELETE CASCADE cepat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `B-Tree Index` dalam topik Pengenalan Indexing (B-Tree) (Database)?",
            "options": [
              "memproyeksikan pertumbuhan ukuran tabel dan indeks 6–12 bulan ke depan berdasarkan tren trafik",
              "struktur pohon seimbang default yang mempercepat pencarian =, <, >, BETWEEN, dan ORDER BY",
              "satu baris data utuh yang mewakili satu instance entitas di dalam tabel",
              "jaminan database bahwa setiap Foreign Key selalu menunjuk ke Primary Key yang valid"
            ],
            "a": 1,
            "explain": "B-Tree Index berperan untuk struktur pohon seimbang default yang mempercepat pencarian =, <, >, BETWEEN, dan ORDER BY."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Trade-off Read vs Write` dalam topik Pengenalan Indexing (B-Tree) (Database)?",
            "options": [
              "gabungan dua kolom (mis. user_id + role_id) sebagai pengenal unik pada tabel penghubung",
              "diagram visual untuk merancang entitas, atribut, dan kardinalitas relasi sebelum membuat tabel",
              "indeks mempercepat SELECT secara drastis tetapi menambah sedikit biaya saat INSERT/UPDATE/DELETE",
              "memilih teks berbatas panjang eksplisit vs teks panjang bebas tanpa penalti performa di Postgres"
            ],
            "a": 2,
            "explain": "Trade-off Read vs Write berperan untuk indeks mempercepat SELECT secara drastis tetapi menambah sedikit biaya saat INSERT/UPDATE/DELETE."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Selectivity (Kardinalitas)` dalam topik Pengenalan Indexing (B-Tree) (Database)?",
            "options": [
              "menyimpan nilai mata uang secara presisi eksak tanpa galat pembulatan biner FLOAT",
              "memvalidasi aturan domain seperti stok >= 0 atau diskon BETWEEN 0 AND 100",
              "praktik wajib mengindeks kolom Foreign Key agar JOIN dan ON DELETE CASCADE cepat",
              "indeks paling efektif pada kolom bernilai sangat beragam (seperti email), bukan boolean 2 nilai"
            ],
            "a": 3,
            "explain": "Selectivity (Kardinalitas) berperan untuk indeks paling efektif pada kolom bernilai sangat beragam (seperti email), bukan boolean 2 nilai."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Primary Key Auto-Index` dalam topik Pengenalan Indexing (B-Tree) (Database)?",
            "options": [
              "indeks unik yang otomatis dibuat oleh RDBMS pada setiap kolom Primary Key",
              "unggul untuk data terstruktur berelasi kuat, transaksi ACID ketat, dan query analitik kompleks",
              "memverifikasi berkas cadangan secara rutin karena backup yang tak pernah diuji belum terjamin",
              "memecah tabel besar menjadi beberapa tabel kecil tanpa kehilangan informasi saat di-JOIN kembali"
            ],
            "a": 0,
            "explain": "Primary Key Auto-Index berperan untuk indeks unik yang otomatis dibuat oleh RDBMS pada setiap kolom Primary Key."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Foreign Key Indexing` dalam topik Pengenalan Indexing (B-Tree) (Database)?",
            "options": [
              "memulihkan database ke detik tepat sebelum kesalahan hapus data menggunakan arsip WAL",
              "praktik wajib mengindeks kolom Foreign Key agar JOIN dan ON DELETE CASCADE cepat",
              "titik keseimbangan ideal antara bebas duplikasi dan kemudahan query aplikasi",
              "mencatat setiap perubahan ke log sekuensial di disk dulu agar data tahan mati listrik (Durability)"
            ],
            "a": 1,
            "explain": "Foreign Key Indexing berperan untuk praktik wajib mengindeks kolom Foreign Key agar JOIN dan ON DELETE CASCADE cepat."
          }
        ]
      },
      {
        "id": "db-8",
        "level": "Dasar",
        "title": "Desain Skema E-Commerce & SaaS",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Database (Desain Skema E-Commerce & SaaS), konsep atau sintaks yang berfungsi untuk menyimpan harga produk saat transaksi terjadi agar riwayat faktur tidak berubah saat harga naik adalah",
            "options": [
              "Snapshot Harga di order_items",
              "Slow Query Log",
              "Dirty Read",
              "Unused Index Audit"
            ],
            "a": 0,
            "explain": "Snapshot Harga di order_items digunakan untuk menyimpan harga produk saat transaksi terjadi agar riwayat faktur tidak berubah saat harga naik."
          },
          {
            "type": "mc",
            "q": "Pada Database (Desain Skema E-Commerce & SaaS), konsep atau sintaks yang berfungsi untuk menambahkan kolom pengenal organisasi di setiap tabel untuk mengisolasi data antar pelanggan SaaS adalah",
            "options": [
              "Summary / Rollup Table",
              "Multi-Tenant tenant_id",
              "Consistent Hashing",
              "OLTP (Transactional)"
            ],
            "a": 1,
            "explain": "Multi-Tenant tenant_id digunakan untuk menambahkan kolom pengenal organisasi di setiap tabel untuk mengisolasi data antar pelanggan SaaS."
          },
          {
            "type": "mc",
            "q": "Pada Database (Desain Skema E-Commerce & SaaS), konsep atau sintaks yang berfungsi untuk mencatat jejak waktu pembuatan dan pembaruan terakhir di setiap tabel inti adalah",
            "options": [
              "Vector Clocks & CRDT",
              "Cosine Similarity / L2 Distance",
              "Audit Columns (created_at, updated_at)",
              "Retention Policy Otomatis"
            ],
            "a": 2,
            "explain": "Audit Columns (created_at, updated_at) digunakan untuk mencatat jejak waktu pembuatan dan pembaruan terakhir di setiap tabel inti."
          },
          {
            "type": "mc",
            "q": "Pada Database (Desain Skema E-Commerce & SaaS), konsep atau sintaks yang berfungsi untuk mempertahankan riwayat transaksi finansial demi kepatuhan hukum ketimbang menghapus permanen adalah",
            "options": [
              "Hypertable (TimescaleDB)",
              "Cross-Region Encrypted Backups",
              "Query N+1 Problem",
              "Soft Delete vs Hard Delete"
            ],
            "a": 3,
            "explain": "Soft Delete vs Hard Delete digunakan untuk mempertahankan riwayat transaksi finansial demi kepatuhan hukum ketimbang menghapus permanen."
          },
          {
            "type": "mc",
            "q": "Pada Database (Desain Skema E-Commerce & SaaS), konsep atau sintaks yang berfungsi untuk menyimpan kunci unik permintaan pembayaran agar retry jaringan tidak menagih dua kali adalah",
            "options": [
              "Idempotency Key Table",
              "IOPS & Throughput Disk",
              "EXPLAIN ANALYZE + pg_stat_statements",
              "Naming Convention (snake_case)"
            ],
            "a": 0,
            "explain": "Idempotency Key Table digunakan untuk menyimpan kunci unik permintaan pembayaran agar retry jaringan tidak menagih dua kali."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Snapshot Harga di order_items` dalam topik Desain Skema E-Commerce & SaaS (Database)?",
            "options": [
              "menyimpan harga produk saat transaksi terjadi agar riwayat faktur tidak berubah saat harga naik",
              "memastikan kolom wajib tidak pernah menerima nilai kosong saat INSERT atau UPDATE",
              "indeks paling efektif pada kolom bernilai sangat beragam (seperti email), bukan boolean 2 nilai",
              "menyimpan kunci unik permintaan pembayaran agar retry jaringan tidak menagih dua kali"
            ],
            "a": 0,
            "explain": "Snapshot Harga di order_items berperan untuk menyimpan harga produk saat transaksi terjadi agar riwayat faktur tidak berubah saat harga naik."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Multi-Tenant tenant_id` dalam topik Desain Skema E-Commerce & SaaS (Database)?",
            "options": [
              "mempertahankan riwayat transaksi finansial demi kepatuhan hukum ketimbang menghapus permanen",
              "menambahkan kolom pengenal organisasi di setiap tabel untuk mengisolasi data antar pelanggan SaaS",
              "mengekspor skema dan data menjadi berkas SQL portabel untuk pemulihan atau migrasi",
              "hubungan di mana nilai satu kolom menentukan secara unik nilai kolom lainnya"
            ],
            "a": 1,
            "explain": "Multi-Tenant tenant_id berperan untuk menambahkan kolom pengenal organisasi di setiap tabel untuk mengisolasi data antar pelanggan SaaS."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Audit Columns (created_at, updated_at)` dalam topik Desain Skema E-Commerce & SaaS (Database)?",
            "options": [
              "kesulitan menambah atau menghapus data independen karena tercampur dalam satu tabel",
              "memastikan penyimpanan emoji, karakter internasional, dan aturan penyortiran akurat",
              "mencatat jejak waktu pembuatan dan pembaruan terakhir di setiap tabel inti",
              "mempercepat pencarian teks penuh (Full-Text Search), array, dan isi JSONB"
            ],
            "a": 2,
            "explain": "Audit Columns (created_at, updated_at) berperan untuk mencatat jejak waktu pembuatan dan pembaruan terakhir di setiap tabel inti."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Soft Delete vs Hard Delete` dalam topik Desain Skema E-Commerce & SaaS (Database)?",
            "options": [
              "perbedaan tabel terklaster berdasarkan PK (InnoDB) vs heap terpisah dari indeks (PostgreSQL)",
              "lapisan connection pooler ringan yang menyalurkan ribuan koneksi aplikasi ke puluhan koneksi DB nyata",
              "pengiriman catatan WAL secara kontinyu dari Primary ke Replica",
              "mempertahankan riwayat transaksi finansial demi kepatuhan hukum ketimbang menghapus permanen"
            ],
            "a": 3,
            "explain": "Soft Delete vs Hard Delete berperan untuk mempertahankan riwayat transaksi finansial demi kepatuhan hukum ketimbang menghapus permanen."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Idempotency Key Table` dalam topik Desain Skema E-Commerce & SaaS (Database)?",
            "options": [
              "menyimpan kunci unik permintaan pembayaran agar retry jaringan tidak menagih dua kali",
              "mengarahkan pembacaan segera setelah mutasi tetap ke Primary agar pengguna melihat data terbarunya",
              "syarat menyertakan kolom partisi pada kunci unik agar keunikan terjamin lintas partisi",
              "proses latar belakang otomatis yang membersihkan dead tuples dan memperbarui statistik planner"
            ],
            "a": 0,
            "explain": "Idempotency Key Table berperan untuk menyimpan kunci unik permintaan pembayaran agar retry jaringan tidak menagih dua kali."
          }
        ]
      },
      {
        "id": "db-9",
        "level": "Dasar",
        "title": "SQL vs NoSQL (Document & Key-Value)",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Database (SQL vs NoSQL (Document & Key-Value)), konsep atau sintaks yang berfungsi untuk unggul untuk data terstruktur berelasi kuat, transaksi ACID ketat, dan query analitik kompleks adalah",
            "options": [
              "CDC (Change Data Capture)",
              "CQRS Pattern",
              "Automated Failover Drill",
              "RDBMS (PostgreSQL/MySQL)"
            ],
            "a": 3,
            "explain": "RDBMS (PostgreSQL/MySQL) digunakan untuk unggul untuk data terstruktur berelasi kuat, transaksi ACID ketat, dan query analitik kompleks."
          },
          {
            "type": "mc",
            "q": "Pada Database (SQL vs NoSQL (Document & Key-Value)), konsep atau sintaks yang berfungsi untuk menyimpan dokumen JSON bersarang fleksibel yang cocok untuk katalog bervariasi adalah",
            "options": [
              "Document Store (MongoDB)",
              "Geo-Partitioning (Data Residency)",
              "Backward-Compatible Schema",
              "ACID + MVCC + Pooling"
            ],
            "a": 0,
            "explain": "Document Store (MongoDB) digunakan untuk menyimpan dokumen JSON bersarang fleksibel yang cocok untuk katalog bervariasi."
          },
          {
            "type": "mc",
            "q": "Pada Database (SQL vs NoSQL (Document & Key-Value)), konsep atau sintaks yang berfungsi untuk penyimpanan in-memory sub-milidetik untuk cache, sesi login, dan rate limiter adalah",
            "options": [
              "Normalisasi 3NF + Indeks Tepat",
              "Key-Value Store (Redis)",
              "Schema Database",
              "ON DELETE CASCADE / RESTRICT"
            ],
            "a": 1,
            "explain": "Key-Value Store (Redis) digunakan untuk penyimpanan in-memory sub-milidetik untuk cache, sesi login, dan rate limiter."
          },
          {
            "type": "mc",
            "q": "Pada Database (SQL vs NoSQL (Document & Key-Value)), konsep atau sintaks yang berfungsi untuk dioptimalkan untuk penulisan log sensor IoT dan metrik bervolume sangat tinggi adalah",
            "options": [
              "Referential Integrity",
              "Junction / Pivot Table",
              "Wide-Column / Time-Series",
              "TIMESTAMPTZ (UTC)"
            ],
            "a": 2,
            "explain": "Wide-Column / Time-Series digunakan untuk dioptimalkan untuk penulisan log sensor IoT dan metrik bervolume sangat tinggi."
          },
          {
            "type": "mc",
            "q": "Pada Database (SQL vs NoSQL (Document & Key-Value)), konsep atau sintaks yang berfungsi untuk memilih kombinasi jenis database paling cocok untuk tiap kebutuhan layanan aplikasi adalah",
            "options": [
              "VARCHAR vs TEXT",
              "DEFAULT Value",
              "Snapshot Harga di order_items",
              "Polyglot Persistence"
            ],
            "a": 3,
            "explain": "Polyglot Persistence digunakan untuk memilih kombinasi jenis database paling cocok untuk tiap kebutuhan layanan aplikasi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `RDBMS (PostgreSQL/MySQL)` dalam topik SQL vs NoSQL (Document & Key-Value) (Database)?",
            "options": [
              "mencegah tumpang tindih rentang jadwal pemesanan ruang atau kamar di PostgreSQL",
              "satuan baca-tulis terkecil yang dipindahkan database antara disk dan memori",
              "setiap koneksi langsung memakan proses/RAM server sehingga ratusan serverless function bisa melumpuhkan DB",
              "unggul untuk data terstruktur berelasi kuat, transaksi ACID ketat, dan query analitik kompleks"
            ],
            "a": 3,
            "explain": "RDBMS (PostgreSQL/MySQL) berperan untuk unggul untuk data terstruktur berelasi kuat, transaksi ACID ketat, dan query analitik kompleks."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Document Store (MongoDB)` dalam topik SQL vs NoSQL (Document & Key-Value) (Database)?",
            "options": [
              "menyimpan dokumen JSON bersarang fleksibel yang cocok untuk katalog bervariasi",
              "penumpukan ruang kosong pada indeks akibat banyak UPDATE/DELETE yang perlu perawatan berkala",
              "jeda singkat (milidetik–detik) sebelum perubahan di Primary muncul pada Read Replica",
              "menghapus data log lama seketika lewat DROP TABLE partisi tanpa memicu beban VACUUM"
            ],
            "a": 0,
            "explain": "Document Store (MongoDB) berperan untuk menyimpan dokumen JSON bersarang fleksibel yang cocok untuk katalog bervariasi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Key-Value Store (Redis)` dalam topik SQL vs NoSQL (Document & Key-Value) (Database)?",
            "options": [
              "membagi baris berdasarkan wilayah/tenant (List) atau sebaran merata hash ID (Hash)",
              "penyimpanan in-memory sub-milidetik untuk cache, sesi login, dan rate limiter",
              "beralih ke mesin pencari khusus saat butuh facet kompleks, sinonim kaya, dan skala sangat besar",
              "menulis data ke cache dan database bersamaan agar cache selalu segar"
            ],
            "a": 1,
            "explain": "Key-Value Store (Redis) berperan untuk penyimpanan in-memory sub-milidetik untuk cache, sesi login, dan rate limiter."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Wide-Column / Time-Series` dalam topik SQL vs NoSQL (Document & Key-Value) (Database)?",
            "options": [
              "aplikasi cek Redis dulu; jika miss baru baca DB lalu simpan hasilnya ke cache dengan TTL",
              "munculnya baris baru yang memenuhi kondisi WHERE saat query diulang dalam transaksi sama",
              "dioptimalkan untuk penulisan log sensor IoT dan metrik bervolume sangat tinggi",
              "menerima duplikasi terkendali hanya setelah profil query membuktikan JOIN menjadi bottleneck"
            ],
            "a": 2,
            "explain": "Wide-Column / Time-Series berperan untuk dioptimalkan untuk penulisan log sensor IoT dan metrik bervolume sangat tinggi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Polyglot Persistence` dalam topik SQL vs NoSQL (Document & Key-Value) (Database)?",
            "options": [
              "menghapus indeks (a) bila indeks komposit (a, b) sudah ada dan melayaninya",
              "saat terjadi partisi jaringan (P), sistem terdistribusi harus memilih antara Consistency (C) atau Availability (A)",
              "menyimpan data per kolom sehingga kompresi sangat tinggi dan agregasi SUM/AVG super cepat",
              "memilih kombinasi jenis database paling cocok untuk tiap kebutuhan layanan aplikasi"
            ],
            "a": 3,
            "explain": "Polyglot Persistence berperan untuk memilih kombinasi jenis database paling cocok untuk tiap kebutuhan layanan aplikasi."
          }
        ]
      },
      {
        "id": "db-10",
        "level": "Dasar",
        "title": "Backup, Restore & Keamanan Dasar DB",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Database (Backup, Restore & Keamanan Dasar DB), konsep atau sintaks yang berfungsi untuk mengekspor skema dan data menjadi berkas SQL portabel untuk pemulihan atau migrasi adalah",
            "options": [
              "Entitas & Atribut",
              "Composite Primary Key",
              "Logical Backup (pg_dump/mysqldump)",
              "ERD (Entity Relationship Diagram)"
            ],
            "a": 2,
            "explain": "Logical Backup (pg_dump/mysqldump) digunakan untuk mengekspor skema dan data menjadi berkas SQL portabel untuk pemulihan atau migrasi."
          },
          {
            "type": "mc",
            "q": "Pada Database (Backup, Restore & Keamanan Dasar DB), konsep atau sintaks yang berfungsi untuk memulihkan database ke detik tepat sebelum kesalahan hapus data menggunakan arsip WAL adalah",
            "options": [
              "Orphan Record",
              "DECIMAL / NUMERIC untuk Uang",
              "CHECK Constraint",
              "Point-in-Time Recovery (PITR)"
            ],
            "a": 3,
            "explain": "Point-in-Time Recovery (PITR) digunakan untuk memulihkan database ke detik tepat sebelum kesalahan hapus data menggunakan arsip WAL."
          },
          {
            "type": "mc",
            "q": "Pada Database (Backup, Restore & Keamanan Dasar DB), konsep atau sintaks yang berfungsi untuk memverifikasi berkas cadangan secara rutin karena backup yang tak pernah diuji belum terjamin adalah",
            "options": [
              "Uji Restore Berkala",
              "UNIQUE Constraint",
              "Primary Key Auto-Index",
              "RDBMS (PostgreSQL/MySQL)"
            ],
            "a": 0,
            "explain": "Uji Restore Berkala digunakan untuk memverifikasi berkas cadangan secara rutin karena backup yang tak pernah diuji belum terjamin."
          },
          {
            "type": "mc",
            "q": "Pada Database (Backup, Restore & Keamanan Dasar DB), konsep atau sintaks yang berfungsi untuk melindungi data di disk dan koneksi aplikasi-database memakai TLS adalah",
            "options": [
              "Idempotency Key Table",
              "Enkripsi At-Rest & In-Transit",
              "Point-in-Time Recovery (PITR)",
              "Kapan Berhenti di 3NF/BCNF"
            ],
            "a": 1,
            "explain": "Enkripsi At-Rest & In-Transit digunakan untuk melindungi data di disk dan koneksi aplikasi-database memakai TLS."
          },
          {
            "type": "mc",
            "q": "Pada Database (Backup, Restore & Keamanan Dasar DB), konsep atau sintaks yang berfungsi untuk menempatkan server database di subnet privat tanpa port terbuka langsung ke internet publik adalah",
            "options": [
              "Functional Dependency",
              "Deferrable Constraint",
              "Isolasi Jaringan Privat",
              "Hash Index"
            ],
            "a": 2,
            "explain": "Isolasi Jaringan Privat digunakan untuk menempatkan server database di subnet privat tanpa port terbuka langsung ke internet publik."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Logical Backup (pg_dump/mysqldump)` dalam topik Backup, Restore & Keamanan Dasar DB (Database)?",
            "options": [
              "mengurutkan hasil pencarian berdasarkan kecocokan judul dan frekuensi kata kunci",
              "persentase pembacaan dari RAM buffer pool (target produksi sehat > 99%)",
              "mengekspor skema dan data menjadi berkas SQL portabel untuk pemulihan atau migrasi",
              "membaca baris yang sama dua kali dalam satu transaksi namun nilainya berubah di tengah jalan"
            ],
            "a": 2,
            "explain": "Logical Backup (pg_dump/mysqldump) berperan untuk mengekspor skema dan data menjadi berkas SQL portabel untuk pemulihan atau migrasi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Point-in-Time Recovery (PITR)` dalam topik Backup, Restore & Keamanan Dasar DB (Database)?",
            "options": [
              "anomali membaca data dari transaksi lain yang belum di-COMMIT dan bisa saja di-ROLLBACK",
              "menghapus indeks yang nol kali dipakai di produksi agar kecepatan tulis dan ruang disk meningkat",
              "middleware dan ekstensi yang mengotomatiskan sharding untuk MySQL dan PostgreSQL",
              "memulihkan database ke detik tepat sebelum kesalahan hapus data menggunakan arsip WAL"
            ],
            "a": 3,
            "explain": "Point-in-Time Recovery (PITR) berperan untuk memulihkan database ke detik tepat sebelum kesalahan hapus data menggunakan arsip WAL."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Uji Restore Berkala` dalam topik Backup, Restore & Keamanan Dasar DB (Database)?",
            "options": [
              "memverifikasi berkas cadangan secara rutin karena backup yang tak pernah diuji belum terjamin",
              "meminimalkan pemindahan data ketika jumlah node shard ditambah atau dikurangi",
              "dioptimalkan untuk ribuan transaksi baca/tulis singkat harian seperti e-commerce (row-oriented)",
              "indeks Approximate Nearest Neighbor (ANN) yang mempercepat pencarian kemiripan jutaan vektor"
            ],
            "a": 0,
            "explain": "Uji Restore Berkala berperan untuk memverifikasi berkas cadangan secara rutin karena backup yang tak pernah diuji belum terjamin."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Enkripsi At-Rest & In-Transit` dalam topik Backup, Restore & Keamanan Dasar DB (Database)?",
            "options": [
              "metrik matematis untuk mengukur kedekatan makna antara dua vektor embedding",
              "melindungi data di disk dan koneksi aplikasi-database memakai TLS",
              "menghapus atau memampatkan data sensor lama sesuai aturan usia penyimpanan",
              "menulis ke skema lama dan baru bersamaan selama proses pemindahan data antar tabel atau engine"
            ],
            "a": 1,
            "explain": "Enkripsi At-Rest & In-Transit berperan untuk melindungi data di disk dan koneksi aplikasi-database memakai TLS."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Isolasi Jaringan Privat` dalam topik Backup, Restore & Keamanan Dasar DB (Database)?",
            "options": [
              "menyimpan salinan cadangan di wilayah terpisah untuk melindungi dari bencana tingkat region",
              "masalah klasik ORM menjalankan 1 query induk lalu N query terpisah dalam loop — diatasi dengan JOIN/IN",
              "menempatkan server database di subnet privat tanpa port terbuka langsung ke internet publik",
              "strategi keandalan, pemulihan bencana, dan skalabilitas data jangka panjang"
            ],
            "a": 2,
            "explain": "Isolasi Jaringan Privat berperan untuk menempatkan server database di subnet privat tanpa port terbuka langsung ke internet publik."
          }
        ]
      },
      {
        "id": "db-11",
        "level": "Menengah",
        "title": "Normalisasi",
        "exercises": [
          {
            "type": "fill",
            "q": "Normalisasi bertujuan mengurangi:",
            "code": "Normalisasi mengurangi ___ data",
            "accept": [
              "duplikasi",
              "redudansi",
              "redundansi",
              "pengulangan"
            ],
            "explain": "Duplikasi = sumber inkonsistensi."
          },
          {
            "type": "mc",
            "q": "Syarat 1NF (First Normal Form):",
            "options": [
              "Tidak ada nilai multi-value di satu sel",
              "Semua kolom bertipe sama",
              "Tabel sudah pakai JOIN",
              "Wajib punya index"
            ],
            "a": 0,
            "explain": "Satu sel = satu nilai atomik."
          },
          {
            "type": "mc",
            "q": "2NF menuntut data sudah 1NF plus:",
            "options": [
              "Semua kolom PRIMARY KEY jadi unik",
              "Setiap atribut bergantung penuh pada PRIMARY KEY (bukan sebagian)",
              "Tidak boleh ada foreign key",
              "Harus pakai tipe VARCHAR"
            ],
            "a": 1,
            "explain": "Menghilangkan ketergantungan parsial pada composite key."
          },
          {
            "type": "arrange",
            "q": "Urutan normalisasi dari paling dasar:",
            "blocks": [
              "1NF",
              "2NF",
              "3NF"
            ],
            "explain": "Setiap bentuk membangun di atas bentuk sebelumnya."
          },
          {
            "type": "mc",
            "q": "Pelanggaran 3NF yang khas:",
            "options": [
              "Kolom non-key bergantung pada kolom non-key lain",
              "Tabel punya primary key",
              "Ada foreign key",
              "Tabel punya 2 kolom"
            ],
            "a": 0,
            "explain": "Dependensi transitif dihilangkan pada 3NF."
          },
          {
            "type": "mc",
            "q": "Pada Database (Normalisasi), konsep atau sintaks yang berfungsi untuk ketidakkonsistenan data saat informasi sama tersimpan duplikat di banyak baris lalu hanya satu diubah adalah",
            "options": [
              "Trade-off Read vs Write",
              "Anomali Update",
              "Soft Delete vs Hard Delete",
              "Logical Backup (pg_dump/mysqldump)"
            ],
            "a": 1,
            "explain": "Anomali Update digunakan untuk ketidakkonsistenan data saat informasi sama tersimpan duplikat di banyak baris lalu hanya satu diubah."
          },
          {
            "type": "mc",
            "q": "Pada Database (Normalisasi), konsep atau sintaks yang berfungsi untuk kesulitan menambah atau menghapus data independen karena tercampur dalam satu tabel adalah",
            "options": [
              "Polyglot Persistence",
              "Collation & Encoding (UTF-8)",
              "Anomali Insert & Delete",
              "GIN (Generalized Inverted Index)"
            ],
            "a": 2,
            "explain": "Anomali Insert & Delete digunakan untuk kesulitan menambah atau menghapus data independen karena tercampur dalam satu tabel."
          },
          {
            "type": "mc",
            "q": "Pada Database (Normalisasi), konsep atau sintaks yang berfungsi untuk hubungan di mana nilai satu kolom menentukan secara unik nilai kolom lainnya adalah",
            "options": [
              "Generated / Computed Column",
              "InnoDB vs PostgreSQL Heap",
              "PgBouncer / ProxySQL",
              "Functional Dependency"
            ],
            "a": 3,
            "explain": "Functional Dependency digunakan untuk hubungan di mana nilai satu kolom menentukan secara unik nilai kolom lainnya."
          },
          {
            "type": "mc",
            "q": "Pada Database (Normalisasi), konsep atau sintaks yang berfungsi untuk titik keseimbangan ideal antara bebas duplikasi dan kemudahan query aplikasi adalah",
            "options": [
              "Kapan Berhenti di 3NF/BCNF",
              "Biaya Koneksi Database",
              "Read-Your-Own-Writes",
              "Partition Key di Primary Key"
            ],
            "a": 0,
            "explain": "Kapan Berhenti di 3NF/BCNF digunakan untuk titik keseimbangan ideal antara bebas duplikasi dan kemudahan query aplikasi."
          },
          {
            "type": "mc",
            "q": "Pada Database (Normalisasi), konsep atau sintaks yang berfungsi untuk memecah tabel besar menjadi beberapa tabel kecil tanpa kehilangan informasi saat di-JOIN kembali adalah",
            "options": [
              "Drop Old Partition O(1)",
              "Decomposition Lossless",
              "Dead Tuples (MVCC)",
              "Cache Invalidation"
            ],
            "a": 1,
            "explain": "Decomposition Lossless digunakan untuk memecah tabel besar menjadi beberapa tabel kecil tanpa kehilangan informasi saat di-JOIN kembali."
          }
        ]
      },
      {
        "id": "db-12",
        "level": "Menengah",
        "title": "Tipe Data & Constraint",
        "exercises": [
          {
            "type": "mc",
            "q": "Tipe untuk tanggal & waktu:",
            "options": [
              "DATE / TIMESTAMP",
              "TEXT",
              "INT",
              "BLOB"
            ],
            "a": 0,
            "explain": "DATE untuk tanggal, TIMESTAMP untuk tanggal+waktu."
          },
          {
            "type": "fill",
            "q": "Lengkapi kolom agar tidak boleh kosong:",
            "code": "CREATE TABLE t (email VARCHAR(255) NOT ___ );",
            "accept": [
              "null"
            ],
            "explain": "NOT NULL = wajib diisi."
          },
          {
            "type": "mc",
            "q": "Constraint DEFAULT berguna untuk:",
            "options": [
              "Nilai otomatis bila kolom tidak diisi",
              "Mengunci tabel",
              "Menghapus baris",
              "Membuat index"
            ],
            "a": 0,
            "explain": "DEFAULT memberi nilai bawaan, mis. created_at."
          },
          {
            "type": "fill",
            "q": "Pastikan tiap email unik:",
            "code": "email VARCHAR(255) ___",
            "accept": [
              "unique"
            ],
            "explain": "UNIQUE mencegah nilai duplikat."
          },
          {
            "type": "mc",
            "q": "Bedanya CHAR dan VARCHAR:",
            "options": [
              "Sama saja",
              "CHAR panjang tetap, VARCHAR panjang variabel",
              "CHAR untuk angka",
              "VARCHAR tidak bisa di-index"
            ],
            "a": 1,
            "explain": "CHAR(10) selalu 10 karakter; VARCHAR menyesuaikan panjang."
          },
          {
            "type": "mc",
            "q": "Pada Database (Tipe Data & Constraint), konsep atau sintaks yang berfungsi untuk UUID berurutan waktu yang menghindari fragmentasi indeks B-Tree dibanding UUID v4 acak adalah",
            "options": [
              "UUID v7 (Time-Ordered)",
              "Checkpoint",
              "Index Bloat & REINDEX",
              "Replication Lag"
            ],
            "a": 0,
            "explain": "UUID v7 (Time-Ordered) digunakan untuk UUID berurutan waktu yang menghindari fragmentasi indeks B-Tree dibanding UUID v4 acak."
          },
          {
            "type": "mc",
            "q": "Pada Database (Tipe Data & Constraint), konsep atau sintaks yang berfungsi untuk mencegah tumpang tindih rentang jadwal pemesanan ruang atau kamar di PostgreSQL adalah",
            "options": [
              "Primary-Replica Architecture",
              "Exclusion Constraint",
              "List & Hash Partitioning",
              "Kapan Meilisearch / Elasticsearch"
            ],
            "a": 1,
            "explain": "Exclusion Constraint digunakan untuk mencegah tumpang tindih rentang jadwal pemesanan ruang atau kamar di PostgreSQL."
          },
          {
            "type": "mc",
            "q": "Pada Database (Tipe Data & Constraint), konsep atau sintaks yang berfungsi untuk kolom turunan otomatis (mis. total = qty * harga) yang selalu konsisten adalah",
            "options": [
              "Stop Words & Stemming",
              "Cache-Aside (Lazy Loading)",
              "Generated / Computed Column",
              "Phantom Read"
            ],
            "a": 2,
            "explain": "Generated / Computed Column digunakan untuk kolom turunan otomatis (mis. total = qty * harga) yang selalu konsisten."
          },
          {
            "type": "mc",
            "q": "Pada Database (Tipe Data & Constraint), konsep atau sintaks yang berfungsi untuk memastikan penyimpanan emoji, karakter internasional, dan aturan penyortiran akurat adalah",
            "options": [
              "Non-Repeatable Read",
              "Duplicate Redundant Index",
              "CAP Theorem",
              "Collation & Encoding (UTF-8)"
            ],
            "a": 3,
            "explain": "Collation & Encoding (UTF-8) digunakan untuk memastikan penyimpanan emoji, karakter internasional, dan aturan penyortiran akurat."
          },
          {
            "type": "mc",
            "q": "Pada Database (Tipe Data & Constraint), konsep atau sintaks yang berfungsi untuk menunda pengecekan constraint hingga akhir transaksi untuk pembaruan berantai kompleks adalah",
            "options": [
              "Deferrable Constraint",
              "Vitess / Citus",
              "OLAP (Analytical)",
              "Hybrid Search (BM25 + Vector)"
            ],
            "a": 0,
            "explain": "Deferrable Constraint digunakan untuk menunda pengecekan constraint hingga akhir transaksi untuk pembaruan berantai kompleks."
          }
        ]
      },
      {
        "id": "db-13",
        "level": "Menengah",
        "title": "Arsitektur Storage Engine & WAL",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Database (Arsitektur Storage Engine & WAL), konsep atau sintaks yang berfungsi untuk mencatat setiap perubahan ke log sekuensial di disk dulu agar data tahan mati listrik (Durability) adalah",
            "options": [
              "Slow Query Log",
              "Dirty Read",
              "Unused Index Audit",
              "Write-Ahead Log (WAL)"
            ],
            "a": 3,
            "explain": "Write-Ahead Log (WAL) digunakan untuk mencatat setiap perubahan ke log sekuensial di disk dulu agar data tahan mati listrik (Durability)."
          },
          {
            "type": "mc",
            "q": "Pada Database (Arsitektur Storage Engine & WAL), konsep atau sintaks yang berfungsi untuk cache halaman data di RAM agar pembacaan sering tidak perlu mengakses disk fisik adalah",
            "options": [
              "Buffer Pool / Shared Buffers",
              "Summary / Rollup Table",
              "Consistent Hashing",
              "OLTP (Transactional)"
            ],
            "a": 0,
            "explain": "Buffer Pool / Shared Buffers digunakan untuk cache halaman data di RAM agar pembacaan sering tidak perlu mengakses disk fisik."
          },
          {
            "type": "mc",
            "q": "Pada Database (Arsitektur Storage Engine & WAL), konsep atau sintaks yang berfungsi untuk proses berkala menulis halaman kotor (dirty pages) dari RAM ke berkas data permanen adalah",
            "options": [
              "Vector Clocks & CRDT",
              "Checkpoint",
              "Cosine Similarity / L2 Distance",
              "Retention Policy Otomatis"
            ],
            "a": 1,
            "explain": "Checkpoint digunakan untuk proses berkala menulis halaman kotor (dirty pages) dari RAM ke berkas data permanen."
          },
          {
            "type": "mc",
            "q": "Pada Database (Arsitektur Storage Engine & WAL), konsep atau sintaks yang berfungsi untuk satuan baca-tulis terkecil yang dipindahkan database antara disk dan memori adalah",
            "options": [
              "Hypertable (TimescaleDB)",
              "Cross-Region Encrypted Backups",
              "Page / Block (8KB/16KB)",
              "Query N+1 Problem"
            ],
            "a": 2,
            "explain": "Page / Block (8KB/16KB) digunakan untuk satuan baca-tulis terkecil yang dipindahkan database antara disk dan memori."
          },
          {
            "type": "mc",
            "q": "Pada Database (Arsitektur Storage Engine & WAL), konsep atau sintaks yang berfungsi untuk perbedaan tabel terklaster berdasarkan PK (InnoDB) vs heap terpisah dari indeks (PostgreSQL) adalah",
            "options": [
              "IOPS & Throughput Disk",
              "EXPLAIN ANALYZE + pg_stat_statements",
              "Naming Convention (snake_case)",
              "InnoDB vs PostgreSQL Heap"
            ],
            "a": 3,
            "explain": "InnoDB vs PostgreSQL Heap digunakan untuk perbedaan tabel terklaster berdasarkan PK (InnoDB) vs heap terpisah dari indeks (PostgreSQL)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Write-Ahead Log (WAL)` dalam topik Arsitektur Storage Engine & WAL (Database)?",
            "options": [
              "memastikan kolom wajib tidak pernah menerima nilai kosong saat INSERT atau UPDATE",
              "indeks paling efektif pada kolom bernilai sangat beragam (seperti email), bukan boolean 2 nilai",
              "menyimpan kunci unik permintaan pembayaran agar retry jaringan tidak menagih dua kali",
              "mencatat setiap perubahan ke log sekuensial di disk dulu agar data tahan mati listrik (Durability)"
            ],
            "a": 3,
            "explain": "Write-Ahead Log (WAL) berperan untuk mencatat setiap perubahan ke log sekuensial di disk dulu agar data tahan mati listrik (Durability)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Buffer Pool / Shared Buffers` dalam topik Arsitektur Storage Engine & WAL (Database)?",
            "options": [
              "cache halaman data di RAM agar pembacaan sering tidak perlu mengakses disk fisik",
              "mempertahankan riwayat transaksi finansial demi kepatuhan hukum ketimbang menghapus permanen",
              "mengekspor skema dan data menjadi berkas SQL portabel untuk pemulihan atau migrasi",
              "hubungan di mana nilai satu kolom menentukan secara unik nilai kolom lainnya"
            ],
            "a": 0,
            "explain": "Buffer Pool / Shared Buffers berperan untuk cache halaman data di RAM agar pembacaan sering tidak perlu mengakses disk fisik."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Checkpoint` dalam topik Arsitektur Storage Engine & WAL (Database)?",
            "options": [
              "kesulitan menambah atau menghapus data independen karena tercampur dalam satu tabel",
              "proses berkala menulis halaman kotor (dirty pages) dari RAM ke berkas data permanen",
              "memastikan penyimpanan emoji, karakter internasional, dan aturan penyortiran akurat",
              "mempercepat pencarian teks penuh (Full-Text Search), array, dan isi JSONB"
            ],
            "a": 1,
            "explain": "Checkpoint berperan untuk proses berkala menulis halaman kotor (dirty pages) dari RAM ke berkas data permanen."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Page / Block (8KB/16KB)` dalam topik Arsitektur Storage Engine & WAL (Database)?",
            "options": [
              "perbedaan tabel terklaster berdasarkan PK (InnoDB) vs heap terpisah dari indeks (PostgreSQL)",
              "lapisan connection pooler ringan yang menyalurkan ribuan koneksi aplikasi ke puluhan koneksi DB nyata",
              "satuan baca-tulis terkecil yang dipindahkan database antara disk dan memori",
              "pengiriman catatan WAL secara kontinyu dari Primary ke Replica"
            ],
            "a": 2,
            "explain": "Page / Block (8KB/16KB) berperan untuk satuan baca-tulis terkecil yang dipindahkan database antara disk dan memori."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `InnoDB vs PostgreSQL Heap` dalam topik Arsitektur Storage Engine & WAL (Database)?",
            "options": [
              "mengarahkan pembacaan segera setelah mutasi tetap ke Primary agar pengguna melihat data terbarunya",
              "syarat menyertakan kolom partisi pada kunci unik agar keunikan terjamin lintas partisi",
              "proses latar belakang otomatis yang membersihkan dead tuples dan memperbarui statistik planner",
              "perbedaan tabel terklaster berdasarkan PK (InnoDB) vs heap terpisah dari indeks (PostgreSQL)"
            ],
            "a": 3,
            "explain": "InnoDB vs PostgreSQL Heap berperan untuk perbedaan tabel terklaster berdasarkan PK (InnoDB) vs heap terpisah dari indeks (PostgreSQL)."
          }
        ]
      },
      {
        "id": "db-14",
        "level": "Menengah",
        "title": "Tipe Indeks Lanjut (GIN, Hash, BRIN)",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Database (Tipe Indeks Lanjut (GIN, Hash, BRIN)), konsep atau sintaks yang berfungsi untuk mempercepat pencarian teks penuh (Full-Text Search), array, dan isi JSONB adalah",
            "options": [
              "CDC (Change Data Capture)",
              "CQRS Pattern",
              "GIN (Generalized Inverted Index)",
              "Automated Failover Drill"
            ],
            "a": 2,
            "explain": "GIN (Generalized Inverted Index) digunakan untuk mempercepat pencarian teks penuh (Full-Text Search), array, dan isi JSONB."
          },
          {
            "type": "mc",
            "q": "Pada Database (Tipe Indeks Lanjut (GIN, Hash, BRIN)), konsep atau sintaks yang berfungsi untuk indeks khusus perbandingan kesamaan persis (=) tanpa dukungan rentang atau pengurutan adalah",
            "options": [
              "Geo-Partitioning (Data Residency)",
              "Backward-Compatible Schema",
              "ACID + MVCC + Pooling",
              "Hash Index"
            ],
            "a": 3,
            "explain": "Hash Index digunakan untuk indeks khusus perbandingan kesamaan persis (=) tanpa dukungan rentang atau pengurutan."
          },
          {
            "type": "mc",
            "q": "Pada Database (Tipe Indeks Lanjut (GIN, Hash, BRIN)), konsep atau sintaks yang berfungsi untuk indeks super ringkas untuk tabel log/time-series miliaran baris yang terurut alami adalah",
            "options": [
              "BRIN (Block Range Index)",
              "Normalisasi 3NF + Indeks Tepat",
              "Schema Database",
              "ON DELETE CASCADE / RESTRICT"
            ],
            "a": 0,
            "explain": "BRIN (Block Range Index) digunakan untuk indeks super ringkas untuk tabel log/time-series miliaran baris yang terurut alami."
          },
          {
            "type": "mc",
            "q": "Pada Database (Tipe Indeks Lanjut (GIN, Hash, BRIN)), konsep atau sintaks yang berfungsi untuk mempercepat query lokasi geografis (radius jarak peta) pada PostGIS adalah",
            "options": [
              "Referential Integrity",
              "GiST / Spatial Index",
              "Junction / Pivot Table",
              "TIMESTAMPTZ (UTC)"
            ],
            "a": 1,
            "explain": "GiST / Spatial Index digunakan untuk mempercepat query lokasi geografis (radius jarak peta) pada PostGIS."
          },
          {
            "type": "mc",
            "q": "Pada Database (Tipe Indeks Lanjut (GIN, Hash, BRIN)), konsep atau sintaks yang berfungsi untuk penumpukan ruang kosong pada indeks akibat banyak UPDATE/DELETE yang perlu perawatan berkala adalah",
            "options": [
              "VARCHAR vs TEXT",
              "DEFAULT Value",
              "Index Bloat & REINDEX",
              "Snapshot Harga di order_items"
            ],
            "a": 2,
            "explain": "Index Bloat & REINDEX digunakan untuk penumpukan ruang kosong pada indeks akibat banyak UPDATE/DELETE yang perlu perawatan berkala."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `GIN (Generalized Inverted Index)` dalam topik Tipe Indeks Lanjut (GIN, Hash, BRIN) (Database)?",
            "options": [
              "mencegah tumpang tindih rentang jadwal pemesanan ruang atau kamar di PostgreSQL",
              "satuan baca-tulis terkecil yang dipindahkan database antara disk dan memori",
              "mempercepat pencarian teks penuh (Full-Text Search), array, dan isi JSONB",
              "setiap koneksi langsung memakan proses/RAM server sehingga ratusan serverless function bisa melumpuhkan DB"
            ],
            "a": 2,
            "explain": "GIN (Generalized Inverted Index) berperan untuk mempercepat pencarian teks penuh (Full-Text Search), array, dan isi JSONB."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Hash Index` dalam topik Tipe Indeks Lanjut (GIN, Hash, BRIN) (Database)?",
            "options": [
              "penumpukan ruang kosong pada indeks akibat banyak UPDATE/DELETE yang perlu perawatan berkala",
              "jeda singkat (milidetik–detik) sebelum perubahan di Primary muncul pada Read Replica",
              "menghapus data log lama seketika lewat DROP TABLE partisi tanpa memicu beban VACUUM",
              "indeks khusus perbandingan kesamaan persis (=) tanpa dukungan rentang atau pengurutan"
            ],
            "a": 3,
            "explain": "Hash Index berperan untuk indeks khusus perbandingan kesamaan persis (=) tanpa dukungan rentang atau pengurutan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `BRIN (Block Range Index)` dalam topik Tipe Indeks Lanjut (GIN, Hash, BRIN) (Database)?",
            "options": [
              "indeks super ringkas untuk tabel log/time-series miliaran baris yang terurut alami",
              "membagi baris berdasarkan wilayah/tenant (List) atau sebaran merata hash ID (Hash)",
              "beralih ke mesin pencari khusus saat butuh facet kompleks, sinonim kaya, dan skala sangat besar",
              "menulis data ke cache dan database bersamaan agar cache selalu segar"
            ],
            "a": 0,
            "explain": "BRIN (Block Range Index) berperan untuk indeks super ringkas untuk tabel log/time-series miliaran baris yang terurut alami."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `GiST / Spatial Index` dalam topik Tipe Indeks Lanjut (GIN, Hash, BRIN) (Database)?",
            "options": [
              "aplikasi cek Redis dulu; jika miss baru baca DB lalu simpan hasilnya ke cache dengan TTL",
              "mempercepat query lokasi geografis (radius jarak peta) pada PostGIS",
              "munculnya baris baru yang memenuhi kondisi WHERE saat query diulang dalam transaksi sama",
              "menerima duplikasi terkendali hanya setelah profil query membuktikan JOIN menjadi bottleneck"
            ],
            "a": 1,
            "explain": "GiST / Spatial Index berperan untuk mempercepat query lokasi geografis (radius jarak peta) pada PostGIS."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Index Bloat & REINDEX` dalam topik Tipe Indeks Lanjut (GIN, Hash, BRIN) (Database)?",
            "options": [
              "menghapus indeks (a) bila indeks komposit (a, b) sudah ada dan melayaninya",
              "saat terjadi partisi jaringan (P), sistem terdistribusi harus memilih antara Consistency (C) atau Availability (A)",
              "penumpukan ruang kosong pada indeks akibat banyak UPDATE/DELETE yang perlu perawatan berkala",
              "menyimpan data per kolom sehingga kompresi sangat tinggi dan agregasi SUM/AVG super cepat"
            ],
            "a": 2,
            "explain": "Index Bloat & REINDEX berperan untuk penumpukan ruang kosong pada indeks akibat banyak UPDATE/DELETE yang perlu perawatan berkala."
          }
        ]
      },
      {
        "id": "db-15",
        "level": "Menengah",
        "title": "Connection Pooling & Skalabilitas Koneksi",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Database (Connection Pooling & Skalabilitas Koneksi), konsep atau sintaks yang berfungsi untuk setiap koneksi langsung memakan proses/RAM server sehingga ratusan serverless function bisa melumpuhkan DB adalah",
            "options": [
              "Entitas & Atribut",
              "Biaya Koneksi Database",
              "Composite Primary Key",
              "ERD (Entity Relationship Diagram)"
            ],
            "a": 1,
            "explain": "Biaya Koneksi Database digunakan untuk setiap koneksi langsung memakan proses/RAM server sehingga ratusan serverless function bisa melumpuhkan DB."
          },
          {
            "type": "mc",
            "q": "Pada Database (Connection Pooling & Skalabilitas Koneksi), konsep atau sintaks yang berfungsi untuk lapisan connection pooler ringan yang menyalurkan ribuan koneksi aplikasi ke puluhan koneksi DB nyata adalah",
            "options": [
              "Orphan Record",
              "DECIMAL / NUMERIC untuk Uang",
              "PgBouncer / ProxySQL",
              "CHECK Constraint"
            ],
            "a": 2,
            "explain": "PgBouncer / ProxySQL digunakan untuk lapisan connection pooler ringan yang menyalurkan ribuan koneksi aplikasi ke puluhan koneksi DB nyata."
          },
          {
            "type": "mc",
            "q": "Pada Database (Connection Pooling & Skalabilitas Koneksi), konsep atau sintaks yang berfungsi untuk meminjamkan koneksi DB hanya selama satu transaksi berlangsung agar efisiensi maksimal adalah",
            "options": [
              "UNIQUE Constraint",
              "Primary Key Auto-Index",
              "RDBMS (PostgreSQL/MySQL)",
              "Transaction Pooling Mode"
            ],
            "a": 3,
            "explain": "Transaction Pooling Mode digunakan untuk meminjamkan koneksi DB hanya selama satu transaksi berlangsung agar efisiensi maksimal."
          },
          {
            "type": "mc",
            "q": "Pada Database (Connection Pooling & Skalabilitas Koneksi), konsep atau sintaks yang berfungsi untuk menutup koneksi menganggur otomatis untuk membebaskan slot pool adalah",
            "options": [
              "Idle Connection Timeout",
              "Idempotency Key Table",
              "Point-in-Time Recovery (PITR)",
              "Kapan Berhenti di 3NF/BCNF"
            ],
            "a": 0,
            "explain": "Idle Connection Timeout digunakan untuk menutup koneksi menganggur otomatis untuk membebaskan slot pool."
          },
          {
            "type": "mc",
            "q": "Pada Database (Connection Pooling & Skalabilitas Koneksi), konsep atau sintaks yang berfungsi untuk hal yang perlu diperhatikan saat memakai transaction pooling agar tidak bentrok antar klien adalah",
            "options": [
              "Functional Dependency",
              "Prepared Statement di Pooler",
              "Deferrable Constraint",
              "Hash Index"
            ],
            "a": 1,
            "explain": "Prepared Statement di Pooler digunakan untuk hal yang perlu diperhatikan saat memakai transaction pooling agar tidak bentrok antar klien."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Biaya Koneksi Database` dalam topik Connection Pooling & Skalabilitas Koneksi (Database)?",
            "options": [
              "mengurutkan hasil pencarian berdasarkan kecocokan judul dan frekuensi kata kunci",
              "setiap koneksi langsung memakan proses/RAM server sehingga ratusan serverless function bisa melumpuhkan DB",
              "persentase pembacaan dari RAM buffer pool (target produksi sehat > 99%)",
              "membaca baris yang sama dua kali dalam satu transaksi namun nilainya berubah di tengah jalan"
            ],
            "a": 1,
            "explain": "Biaya Koneksi Database berperan untuk setiap koneksi langsung memakan proses/RAM server sehingga ratusan serverless function bisa melumpuhkan DB."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `PgBouncer / ProxySQL` dalam topik Connection Pooling & Skalabilitas Koneksi (Database)?",
            "options": [
              "anomali membaca data dari transaksi lain yang belum di-COMMIT dan bisa saja di-ROLLBACK",
              "menghapus indeks yang nol kali dipakai di produksi agar kecepatan tulis dan ruang disk meningkat",
              "lapisan connection pooler ringan yang menyalurkan ribuan koneksi aplikasi ke puluhan koneksi DB nyata",
              "middleware dan ekstensi yang mengotomatiskan sharding untuk MySQL dan PostgreSQL"
            ],
            "a": 2,
            "explain": "PgBouncer / ProxySQL berperan untuk lapisan connection pooler ringan yang menyalurkan ribuan koneksi aplikasi ke puluhan koneksi DB nyata."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Transaction Pooling Mode` dalam topik Connection Pooling & Skalabilitas Koneksi (Database)?",
            "options": [
              "meminimalkan pemindahan data ketika jumlah node shard ditambah atau dikurangi",
              "dioptimalkan untuk ribuan transaksi baca/tulis singkat harian seperti e-commerce (row-oriented)",
              "indeks Approximate Nearest Neighbor (ANN) yang mempercepat pencarian kemiripan jutaan vektor",
              "meminjamkan koneksi DB hanya selama satu transaksi berlangsung agar efisiensi maksimal"
            ],
            "a": 3,
            "explain": "Transaction Pooling Mode berperan untuk meminjamkan koneksi DB hanya selama satu transaksi berlangsung agar efisiensi maksimal."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Idle Connection Timeout` dalam topik Connection Pooling & Skalabilitas Koneksi (Database)?",
            "options": [
              "menutup koneksi menganggur otomatis untuk membebaskan slot pool",
              "metrik matematis untuk mengukur kedekatan makna antara dua vektor embedding",
              "menghapus atau memampatkan data sensor lama sesuai aturan usia penyimpanan",
              "menulis ke skema lama dan baru bersamaan selama proses pemindahan data antar tabel atau engine"
            ],
            "a": 0,
            "explain": "Idle Connection Timeout berperan untuk menutup koneksi menganggur otomatis untuk membebaskan slot pool."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Prepared Statement di Pooler` dalam topik Connection Pooling & Skalabilitas Koneksi (Database)?",
            "options": [
              "menyimpan salinan cadangan di wilayah terpisah untuk melindungi dari bencana tingkat region",
              "hal yang perlu diperhatikan saat memakai transaction pooling agar tidak bentrok antar klien",
              "masalah klasik ORM menjalankan 1 query induk lalu N query terpisah dalam loop — diatasi dengan JOIN/IN",
              "strategi keandalan, pemulihan bencana, dan skalabilitas data jangka panjang"
            ],
            "a": 1,
            "explain": "Prepared Statement di Pooler berperan untuk hal yang perlu diperhatikan saat memakai transaction pooling agar tidak bentrok antar klien."
          }
        ]
      },
      {
        "id": "db-16",
        "level": "Menengah",
        "title": "Read Replicas & Scaling Baca",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Database (Read Replicas & Scaling Baca), konsep atau sintaks yang berfungsi untuk mengarahkan operasi tulis ke Primary dan menyebar query baca berat ke beberapa Read Replica adalah",
            "options": [
              "Primary-Replica Architecture",
              "Trade-off Read vs Write",
              "Soft Delete vs Hard Delete",
              "Logical Backup (pg_dump/mysqldump)"
            ],
            "a": 0,
            "explain": "Primary-Replica Architecture digunakan untuk mengarahkan operasi tulis ke Primary dan menyebar query baca berat ke beberapa Read Replica."
          },
          {
            "type": "mc",
            "q": "Pada Database (Read Replicas & Scaling Baca), konsep atau sintaks yang berfungsi untuk jeda singkat (milidetik–detik) sebelum perubahan di Primary muncul pada Read Replica adalah",
            "options": [
              "Polyglot Persistence",
              "Replication Lag",
              "Anomali Insert & Delete",
              "Collation & Encoding (UTF-8)"
            ],
            "a": 1,
            "explain": "Replication Lag digunakan untuk jeda singkat (milidetik–detik) sebelum perubahan di Primary muncul pada Read Replica."
          },
          {
            "type": "mc",
            "q": "Pada Database (Read Replicas & Scaling Baca), konsep atau sintaks yang berfungsi untuk mengarahkan pembacaan segera setelah mutasi tetap ke Primary agar pengguna melihat data terbarunya adalah",
            "options": [
              "Generated / Computed Column",
              "InnoDB vs PostgreSQL Heap",
              "Read-Your-Own-Writes",
              "PgBouncer / ProxySQL"
            ],
            "a": 2,
            "explain": "Read-Your-Own-Writes digunakan untuk mengarahkan pembacaan segera setelah mutasi tetap ke Primary agar pengguna melihat data terbarunya."
          },
          {
            "type": "mc",
            "q": "Pada Database (Read Replicas & Scaling Baca), konsep atau sintaks yang berfungsi untuk pengiriman catatan WAL secara kontinyu dari Primary ke Replica adalah",
            "options": [
              "Biaya Koneksi Database",
              "Read-Your-Own-Writes",
              "Partition Key di Primary Key",
              "Streaming Replication"
            ],
            "a": 3,
            "explain": "Streaming Replication digunakan untuk pengiriman catatan WAL secara kontinyu dari Primary ke Replica."
          },
          {
            "type": "mc",
            "q": "Pada Database (Read Replicas & Scaling Baca), konsep atau sintaks yang berfungsi untuk mempromosikan Replica sehat menjadi Primary baru secara otomatis saat Primary utama tumbang adalah",
            "options": [
              "Automatic Failover",
              "Drop Old Partition O(1)",
              "Dead Tuples (MVCC)",
              "Cache Invalidation"
            ],
            "a": 0,
            "explain": "Automatic Failover digunakan untuk mempromosikan Replica sehat menjadi Primary baru secara otomatis saat Primary utama tumbang."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Primary-Replica Architecture` dalam topik Read Replicas & Scaling Baca (Database)?",
            "options": [
              "mengarahkan operasi tulis ke Primary dan menyebar query baca berat ke beberapa Read Replica",
              "rumus konsistensi sistem terdistribusi agar pembacaan selalu beririsan dengan penulisan terbaru",
              "representasi numerik berdimensi tinggi yang menangkap makna semantik teks atau gambar",
              "partisi waktu otomatis dan kompresi tinggi untuk data metrik dan telemetri"
            ],
            "a": 0,
            "explain": "Primary-Replica Architecture berperan untuk mengarahkan operasi tulis ke Primary dan menyebar query baca berat ke beberapa Read Replica."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Replication Lag` dalam topik Read Replicas & Scaling Baca (Database)?",
            "options": [
              "memisahkan model penulisan (Command) dari model pembacaan (Query) yang dioptimalkan terpisah",
              "jeda singkat (milidetik–detik) sebelum perubahan di Primary muncul pada Read Replica",
              "latihan berkala memindahkan trafik ke region cadangan agar prosedur darurat teruji nyata",
              "memastikan kapasitas baca-tulis NVMe/SSD mencukupi beban puncak transaksi dan checkpoint"
            ],
            "a": 1,
            "explain": "Replication Lag berperan untuk jeda singkat (milidetik–detik) sebelum perubahan di Primary muncul pada Read Replica."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Read-Your-Own-Writes` dalam topik Read Replicas & Scaling Baca (Database)?",
            "options": [
              "memastikan versi aplikasi lama dan baru dapat berjalan bersamaan pada skema yang sama saat rolling deploy",
              "menjamin konsistensi transaksi finansial di bawah ribuan koneksi bersamaan",
              "mengarahkan pembacaan segera setelah mutasi tetap ke Primary agar pengguna melihat data terbarunya",
              "menyimpan satu nilai tunggal per sel alih-alih daftar dipisah koma agar mudah di-query"
            ],
            "a": 2,
            "explain": "Read-Your-Own-Writes berperan untuk mengarahkan pembacaan segera setelah mutasi tetap ke Primary agar pengguna melihat data terbarunya."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Streaming Replication` dalam topik Read Replicas & Scaling Baca (Database)?",
            "options": [
              "cetak biru struktur tabel, tipe kolom, relasi, dan batasan integritas basis data",
              "mengatur perilaku otomatis saat baris induk dihapus: ikut menghapus anak atau menolak penghapusan",
              "menyimpan metadata relasi seperti tanggal_daftar atau peran di tabel penghubung",
              "pengiriman catatan WAL secara kontinyu dari Primary ke Replica"
            ],
            "a": 3,
            "explain": "Streaming Replication berperan untuk pengiriman catatan WAL secara kontinyu dari Primary ke Replica."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Automatic Failover` dalam topik Read Replicas & Scaling Baca (Database)?",
            "options": [
              "mempromosikan Replica sehat menjadi Primary baru secara otomatis saat Primary utama tumbang",
              "tabel perantara (mis. enrollments) yang memecah relasi N:M menjadi dua relasi 1:N",
              "menyimpan waktu lengkap zona waktu agar konsisten bagi pengguna di berbagai wilayah",
              "menjaga kebersihan data walau aplikasi diakses dari banyak layanan atau skrip berbeda"
            ],
            "a": 0,
            "explain": "Automatic Failover berperan untuk mempromosikan Replica sehat menjadi Primary baru secara otomatis saat Primary utama tumbang."
          }
        ]
      },
      {
        "id": "db-17",
        "level": "Menengah",
        "title": "Partitioning Tabel Besar",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Database (Partitioning Tabel Besar), konsep atau sintaks yang berfungsi untuk memecah tabel transaksi tahunan menjadi partisi per bulan agar arsip dan query sangat cepat adalah",
            "options": [
              "Checkpoint",
              "Index Bloat & REINDEX",
              "Replication Lag",
              "Range Partitioning (Tanggal)"
            ],
            "a": 3,
            "explain": "Range Partitioning (Tanggal) digunakan untuk memecah tabel transaksi tahunan menjadi partisi per bulan agar arsip dan query sangat cepat."
          },
          {
            "type": "mc",
            "q": "Pada Database (Partitioning Tabel Besar), konsep atau sintaks yang berfungsi untuk kemampuan planner melewati partisi yang tidak relevan dengan filter tanggal WHERE adalah",
            "options": [
              "Partition Pruning",
              "Primary-Replica Architecture",
              "List & Hash Partitioning",
              "Kapan Meilisearch / Elasticsearch"
            ],
            "a": 0,
            "explain": "Partition Pruning digunakan untuk kemampuan planner melewati partisi yang tidak relevan dengan filter tanggal WHERE."
          },
          {
            "type": "mc",
            "q": "Pada Database (Partitioning Tabel Besar), konsep atau sintaks yang berfungsi untuk membagi baris berdasarkan wilayah/tenant (List) atau sebaran merata hash ID (Hash) adalah",
            "options": [
              "Stop Words & Stemming",
              "List & Hash Partitioning",
              "Cache-Aside (Lazy Loading)",
              "Phantom Read"
            ],
            "a": 1,
            "explain": "List & Hash Partitioning digunakan untuk membagi baris berdasarkan wilayah/tenant (List) atau sebaran merata hash ID (Hash)."
          },
          {
            "type": "mc",
            "q": "Pada Database (Partitioning Tabel Besar), konsep atau sintaks yang berfungsi untuk menghapus data log lama seketika lewat DROP TABLE partisi tanpa memicu beban VACUUM adalah",
            "options": [
              "Non-Repeatable Read",
              "Duplicate Redundant Index",
              "Drop Old Partition O(1)",
              "CAP Theorem"
            ],
            "a": 2,
            "explain": "Drop Old Partition O(1) digunakan untuk menghapus data log lama seketika lewat DROP TABLE partisi tanpa memicu beban VACUUM."
          },
          {
            "type": "mc",
            "q": "Pada Database (Partitioning Tabel Besar), konsep atau sintaks yang berfungsi untuk syarat menyertakan kolom partisi pada kunci unik agar keunikan terjamin lintas partisi adalah",
            "options": [
              "Vitess / Citus",
              "OLAP (Analytical)",
              "Hybrid Search (BM25 + Vector)",
              "Partition Key di Primary Key"
            ],
            "a": 3,
            "explain": "Partition Key di Primary Key digunakan untuk syarat menyertakan kolom partisi pada kunci unik agar keunikan terjamin lintas partisi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Range Partitioning (Tanggal)` dalam topik Partitioning Tabel Besar (Database)?",
            "options": [
              "memproyeksikan pertumbuhan ukuran tabel dan indeks 6–12 bulan ke depan berdasarkan tren trafik",
              "satu baris data utuh yang mewakili satu instance entitas di dalam tabel",
              "jaminan database bahwa setiap Foreign Key selalu menunjuk ke Primary Key yang valid",
              "memecah tabel transaksi tahunan menjadi partisi per bulan agar arsip dan query sangat cepat"
            ],
            "a": 3,
            "explain": "Range Partitioning (Tanggal) berperan untuk memecah tabel transaksi tahunan menjadi partisi per bulan agar arsip dan query sangat cepat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Partition Pruning` dalam topik Partitioning Tabel Besar (Database)?",
            "options": [
              "kemampuan planner melewati partisi yang tidak relevan dengan filter tanggal WHERE",
              "gabungan dua kolom (mis. user_id + role_id) sebagai pengenal unik pada tabel penghubung",
              "diagram visual untuk merancang entitas, atribut, dan kardinalitas relasi sebelum membuat tabel",
              "memilih teks berbatas panjang eksplisit vs teks panjang bebas tanpa penalti performa di Postgres"
            ],
            "a": 0,
            "explain": "Partition Pruning berperan untuk kemampuan planner melewati partisi yang tidak relevan dengan filter tanggal WHERE."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `List & Hash Partitioning` dalam topik Partitioning Tabel Besar (Database)?",
            "options": [
              "menyimpan nilai mata uang secara presisi eksak tanpa galat pembulatan biner FLOAT",
              "membagi baris berdasarkan wilayah/tenant (List) atau sebaran merata hash ID (Hash)",
              "memvalidasi aturan domain seperti stok >= 0 atau diskon BETWEEN 0 AND 100",
              "praktik wajib mengindeks kolom Foreign Key agar JOIN dan ON DELETE CASCADE cepat"
            ],
            "a": 1,
            "explain": "List & Hash Partitioning berperan untuk membagi baris berdasarkan wilayah/tenant (List) atau sebaran merata hash ID (Hash)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Drop Old Partition O(1)` dalam topik Partitioning Tabel Besar (Database)?",
            "options": [
              "indeks unik yang otomatis dibuat oleh RDBMS pada setiap kolom Primary Key",
              "unggul untuk data terstruktur berelasi kuat, transaksi ACID ketat, dan query analitik kompleks",
              "menghapus data log lama seketika lewat DROP TABLE partisi tanpa memicu beban VACUUM",
              "memverifikasi berkas cadangan secara rutin karena backup yang tak pernah diuji belum terjamin"
            ],
            "a": 2,
            "explain": "Drop Old Partition O(1) berperan untuk menghapus data log lama seketika lewat DROP TABLE partisi tanpa memicu beban VACUUM."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Partition Key di Primary Key` dalam topik Partitioning Tabel Besar (Database)?",
            "options": [
              "memulihkan database ke detik tepat sebelum kesalahan hapus data menggunakan arsip WAL",
              "titik keseimbangan ideal antara bebas duplikasi dan kemudahan query aplikasi",
              "mencatat setiap perubahan ke log sekuensial di disk dulu agar data tahan mati listrik (Durability)",
              "syarat menyertakan kolom partisi pada kunci unik agar keunikan terjamin lintas partisi"
            ],
            "a": 3,
            "explain": "Partition Key di Primary Key berperan untuk syarat menyertakan kolom partisi pada kunci unik agar keunikan terjamin lintas partisi."
          }
        ]
      },
      {
        "id": "db-18",
        "level": "Menengah",
        "title": "Full-Text Search di Database",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Database (Full-Text Search di Database), konsep atau sintaks yang berfungsi untuk tipe data bawaan PostgreSQL untuk tokenisasi kata dasar (stemming) dan pencarian teks cepat adalah",
            "options": [
              "Slow Query Log",
              "Dirty Read",
              "tsvector & tsquery",
              "Unused Index Audit"
            ],
            "a": 2,
            "explain": "tsvector & tsquery digunakan untuk tipe data bawaan PostgreSQL untuk tokenisasi kata dasar (stemming) dan pencarian teks cepat."
          },
          {
            "type": "mc",
            "q": "Pada Database (Full-Text Search di Database), konsep atau sintaks yang berfungsi untuk mempercepat pencarian typo/fuzzy dan pola LIKE '%kata%' yang tidak bisa memakai B-Tree adalah",
            "options": [
              "Summary / Rollup Table",
              "Consistent Hashing",
              "OLTP (Transactional)",
              "Trigram Index (pg_trgm)"
            ],
            "a": 3,
            "explain": "Trigram Index (pg_trgm) digunakan untuk mempercepat pencarian typo/fuzzy dan pola LIKE '%kata%' yang tidak bisa memakai B-Tree."
          },
          {
            "type": "mc",
            "q": "Pada Database (Full-Text Search di Database), konsep atau sintaks yang berfungsi untuk mengurutkan hasil pencarian berdasarkan kecocokan judul dan frekuensi kata kunci adalah",
            "options": [
              "Ranking Relevansi (ts_rank)",
              "Vector Clocks & CRDT",
              "Cosine Similarity / L2 Distance",
              "Retention Policy Otomatis"
            ],
            "a": 0,
            "explain": "Ranking Relevansi (ts_rank) digunakan untuk mengurutkan hasil pencarian berdasarkan kecocokan judul dan frekuensi kata kunci."
          },
          {
            "type": "mc",
            "q": "Pada Database (Full-Text Search di Database), konsep atau sintaks yang berfungsi untuk mengabaikan kata sambung umum dan menyamakan imbuhan kata agar hasil pencarian relevan adalah",
            "options": [
              "Hypertable (TimescaleDB)",
              "Stop Words & Stemming",
              "Cross-Region Encrypted Backups",
              "Query N+1 Problem"
            ],
            "a": 1,
            "explain": "Stop Words & Stemming digunakan untuk mengabaikan kata sambung umum dan menyamakan imbuhan kata agar hasil pencarian relevan."
          },
          {
            "type": "mc",
            "q": "Pada Database (Full-Text Search di Database), konsep atau sintaks yang berfungsi untuk beralih ke mesin pencari khusus saat butuh facet kompleks, sinonim kaya, dan skala sangat besar adalah",
            "options": [
              "IOPS & Throughput Disk",
              "EXPLAIN ANALYZE + pg_stat_statements",
              "Kapan Meilisearch / Elasticsearch",
              "Naming Convention (snake_case)"
            ],
            "a": 2,
            "explain": "Kapan Meilisearch / Elasticsearch digunakan untuk beralih ke mesin pencari khusus saat butuh facet kompleks, sinonim kaya, dan skala sangat besar."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `tsvector & tsquery` dalam topik Full-Text Search di Database (Database)?",
            "options": [
              "memastikan kolom wajib tidak pernah menerima nilai kosong saat INSERT atau UPDATE",
              "indeks paling efektif pada kolom bernilai sangat beragam (seperti email), bukan boolean 2 nilai",
              "tipe data bawaan PostgreSQL untuk tokenisasi kata dasar (stemming) dan pencarian teks cepat",
              "menyimpan kunci unik permintaan pembayaran agar retry jaringan tidak menagih dua kali"
            ],
            "a": 2,
            "explain": "tsvector & tsquery berperan untuk tipe data bawaan PostgreSQL untuk tokenisasi kata dasar (stemming) dan pencarian teks cepat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Trigram Index (pg_trgm)` dalam topik Full-Text Search di Database (Database)?",
            "options": [
              "mempertahankan riwayat transaksi finansial demi kepatuhan hukum ketimbang menghapus permanen",
              "mengekspor skema dan data menjadi berkas SQL portabel untuk pemulihan atau migrasi",
              "hubungan di mana nilai satu kolom menentukan secara unik nilai kolom lainnya",
              "mempercepat pencarian typo/fuzzy dan pola LIKE '%kata%' yang tidak bisa memakai B-Tree"
            ],
            "a": 3,
            "explain": "Trigram Index (pg_trgm) berperan untuk mempercepat pencarian typo/fuzzy dan pola LIKE '%kata%' yang tidak bisa memakai B-Tree."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Ranking Relevansi (ts_rank)` dalam topik Full-Text Search di Database (Database)?",
            "options": [
              "mengurutkan hasil pencarian berdasarkan kecocokan judul dan frekuensi kata kunci",
              "kesulitan menambah atau menghapus data independen karena tercampur dalam satu tabel",
              "memastikan penyimpanan emoji, karakter internasional, dan aturan penyortiran akurat",
              "mempercepat pencarian teks penuh (Full-Text Search), array, dan isi JSONB"
            ],
            "a": 0,
            "explain": "Ranking Relevansi (ts_rank) berperan untuk mengurutkan hasil pencarian berdasarkan kecocokan judul dan frekuensi kata kunci."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Stop Words & Stemming` dalam topik Full-Text Search di Database (Database)?",
            "options": [
              "perbedaan tabel terklaster berdasarkan PK (InnoDB) vs heap terpisah dari indeks (PostgreSQL)",
              "mengabaikan kata sambung umum dan menyamakan imbuhan kata agar hasil pencarian relevan",
              "lapisan connection pooler ringan yang menyalurkan ribuan koneksi aplikasi ke puluhan koneksi DB nyata",
              "pengiriman catatan WAL secara kontinyu dari Primary ke Replica"
            ],
            "a": 1,
            "explain": "Stop Words & Stemming berperan untuk mengabaikan kata sambung umum dan menyamakan imbuhan kata agar hasil pencarian relevan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Kapan Meilisearch / Elasticsearch` dalam topik Full-Text Search di Database (Database)?",
            "options": [
              "mengarahkan pembacaan segera setelah mutasi tetap ke Primary agar pengguna melihat data terbarunya",
              "syarat menyertakan kolom partisi pada kunci unik agar keunikan terjamin lintas partisi",
              "beralih ke mesin pencari khusus saat butuh facet kompleks, sinonim kaya, dan skala sangat besar",
              "proses latar belakang otomatis yang membersihkan dead tuples dan memperbarui statistik planner"
            ],
            "a": 2,
            "explain": "Kapan Meilisearch / Elasticsearch berperan untuk beralih ke mesin pencari khusus saat butuh facet kompleks, sinonim kaya, dan skala sangat besar."
          }
        ]
      },
      {
        "id": "db-19",
        "level": "Menengah",
        "title": "Vacuum, Maintenance & Observabilitas DB",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Database (Vacuum, Maintenance & Observabilitas DB), konsep atau sintaks yang berfungsi untuk versi baris lama sisa UPDATE/DELETE di PostgreSQL yang harus dibersihkan agar disk tidak membengkak adalah",
            "options": [
              "CDC (Change Data Capture)",
              "Dead Tuples (MVCC)",
              "CQRS Pattern",
              "Automated Failover Drill"
            ],
            "a": 1,
            "explain": "Dead Tuples (MVCC) digunakan untuk versi baris lama sisa UPDATE/DELETE di PostgreSQL yang harus dibersihkan agar disk tidak membengkak."
          },
          {
            "type": "mc",
            "q": "Pada Database (Vacuum, Maintenance & Observabilitas DB), konsep atau sintaks yang berfungsi untuk proses latar belakang otomatis yang membersihkan dead tuples dan memperbarui statistik planner adalah",
            "options": [
              "Geo-Partitioning (Data Residency)",
              "Backward-Compatible Schema",
              "Autovacuum",
              "ACID + MVCC + Pooling"
            ],
            "a": 2,
            "explain": "Autovacuum digunakan untuk proses latar belakang otomatis yang membersihkan dead tuples dan memperbarui statistik planner."
          },
          {
            "type": "mc",
            "q": "Pada Database (Vacuum, Maintenance & Observabilitas DB), konsep atau sintaks yang berfungsi untuk ekstensi wajib untuk menemukan 10 query paling lambat dan paling sering dipanggil di produksi adalah",
            "options": [
              "Normalisasi 3NF + Indeks Tepat",
              "Schema Database",
              "ON DELETE CASCADE / RESTRICT",
              "pg_stat_statements"
            ],
            "a": 3,
            "explain": "pg_stat_statements digunakan untuk ekstensi wajib untuk menemukan 10 query paling lambat dan paling sering dipanggil di produksi."
          },
          {
            "type": "mc",
            "q": "Pada Database (Vacuum, Maintenance & Observabilitas DB), konsep atau sintaks yang berfungsi untuk mencatat otomatis setiap query yang durasinya melewati ambang batas (mis. > 200ms) adalah",
            "options": [
              "Slow Query Log",
              "Referential Integrity",
              "Junction / Pivot Table",
              "TIMESTAMPTZ (UTC)"
            ],
            "a": 0,
            "explain": "Slow Query Log digunakan untuk mencatat otomatis setiap query yang durasinya melewati ambang batas (mis. > 200ms)."
          },
          {
            "type": "mc",
            "q": "Pada Database (Vacuum, Maintenance & Observabilitas DB), konsep atau sintaks yang berfungsi untuk persentase pembacaan dari RAM buffer pool (target produksi sehat > 99%) adalah",
            "options": [
              "VARCHAR vs TEXT",
              "Cache Hit Ratio DB",
              "DEFAULT Value",
              "Snapshot Harga di order_items"
            ],
            "a": 1,
            "explain": "Cache Hit Ratio DB digunakan untuk persentase pembacaan dari RAM buffer pool (target produksi sehat > 99%)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Dead Tuples (MVCC)` dalam topik Vacuum, Maintenance & Observabilitas DB (Database)?",
            "options": [
              "mencegah tumpang tindih rentang jadwal pemesanan ruang atau kamar di PostgreSQL",
              "versi baris lama sisa UPDATE/DELETE di PostgreSQL yang harus dibersihkan agar disk tidak membengkak",
              "satuan baca-tulis terkecil yang dipindahkan database antara disk dan memori",
              "setiap koneksi langsung memakan proses/RAM server sehingga ratusan serverless function bisa melumpuhkan DB"
            ],
            "a": 1,
            "explain": "Dead Tuples (MVCC) berperan untuk versi baris lama sisa UPDATE/DELETE di PostgreSQL yang harus dibersihkan agar disk tidak membengkak."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Autovacuum` dalam topik Vacuum, Maintenance & Observabilitas DB (Database)?",
            "options": [
              "penumpukan ruang kosong pada indeks akibat banyak UPDATE/DELETE yang perlu perawatan berkala",
              "jeda singkat (milidetik–detik) sebelum perubahan di Primary muncul pada Read Replica",
              "proses latar belakang otomatis yang membersihkan dead tuples dan memperbarui statistik planner",
              "menghapus data log lama seketika lewat DROP TABLE partisi tanpa memicu beban VACUUM"
            ],
            "a": 2,
            "explain": "Autovacuum berperan untuk proses latar belakang otomatis yang membersihkan dead tuples dan memperbarui statistik planner."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `pg_stat_statements` dalam topik Vacuum, Maintenance & Observabilitas DB (Database)?",
            "options": [
              "membagi baris berdasarkan wilayah/tenant (List) atau sebaran merata hash ID (Hash)",
              "beralih ke mesin pencari khusus saat butuh facet kompleks, sinonim kaya, dan skala sangat besar",
              "menulis data ke cache dan database bersamaan agar cache selalu segar",
              "ekstensi wajib untuk menemukan 10 query paling lambat dan paling sering dipanggil di produksi"
            ],
            "a": 3,
            "explain": "pg_stat_statements berperan untuk ekstensi wajib untuk menemukan 10 query paling lambat dan paling sering dipanggil di produksi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Slow Query Log` dalam topik Vacuum, Maintenance & Observabilitas DB (Database)?",
            "options": [
              "mencatat otomatis setiap query yang durasinya melewati ambang batas (mis. > 200ms)",
              "aplikasi cek Redis dulu; jika miss baru baca DB lalu simpan hasilnya ke cache dengan TTL",
              "munculnya baris baru yang memenuhi kondisi WHERE saat query diulang dalam transaksi sama",
              "menerima duplikasi terkendali hanya setelah profil query membuktikan JOIN menjadi bottleneck"
            ],
            "a": 0,
            "explain": "Slow Query Log berperan untuk mencatat otomatis setiap query yang durasinya melewati ambang batas (mis. > 200ms)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Cache Hit Ratio DB` dalam topik Vacuum, Maintenance & Observabilitas DB (Database)?",
            "options": [
              "menghapus indeks (a) bila indeks komposit (a, b) sudah ada dan melayaninya",
              "persentase pembacaan dari RAM buffer pool (target produksi sehat > 99%)",
              "saat terjadi partisi jaringan (P), sistem terdistribusi harus memilih antara Consistency (C) atau Availability (A)",
              "menyimpan data per kolom sehingga kompresi sangat tinggi dan agregasi SUM/AVG super cepat"
            ],
            "a": 1,
            "explain": "Cache Hit Ratio DB berperan untuk persentase pembacaan dari RAM buffer pool (target produksi sehat > 99%)."
          }
        ]
      },
      {
        "id": "db-20",
        "level": "Menengah",
        "title": "Caching Strategy dengan Database",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Database (Caching Strategy dengan Database), konsep atau sintaks yang berfungsi untuk aplikasi cek Redis dulu; jika miss baru baca DB lalu simpan hasilnya ke cache dengan TTL adalah",
            "options": [
              "Cache-Aside (Lazy Loading)",
              "Entitas & Atribut",
              "Composite Primary Key",
              "ERD (Entity Relationship Diagram)"
            ],
            "a": 0,
            "explain": "Cache-Aside (Lazy Loading) digunakan untuk aplikasi cek Redis dulu; jika miss baru baca DB lalu simpan hasilnya ke cache dengan TTL."
          },
          {
            "type": "mc",
            "q": "Pada Database (Caching Strategy dengan Database), konsep atau sintaks yang berfungsi untuk menulis data ke cache dan database bersamaan agar cache selalu segar adalah",
            "options": [
              "Orphan Record",
              "Write-Through Cache",
              "DECIMAL / NUMERIC untuk Uang",
              "CHECK Constraint"
            ],
            "a": 1,
            "explain": "Write-Through Cache digunakan untuk menulis data ke cache dan database bersamaan agar cache selalu segar."
          },
          {
            "type": "mc",
            "q": "Pada Database (Caching Strategy dengan Database), konsep atau sintaks yang berfungsi untuk menghapus atau memperbarui entri cache segera saat data terkait diubah di database adalah",
            "options": [
              "UNIQUE Constraint",
              "Primary Key Auto-Index",
              "Cache Invalidation",
              "RDBMS (PostgreSQL/MySQL)"
            ],
            "a": 2,
            "explain": "Cache Invalidation digunakan untuk menghapus atau memperbarui entri cache segera saat data terkait diubah di database."
          },
          {
            "type": "mc",
            "q": "Pada Database (Caching Strategy dengan Database), konsep atau sintaks yang berfungsi untuk lonjakan ratusan query serentak ke DB saat kunci cache populer baru saja kedaluwarsa adalah",
            "options": [
              "Idempotency Key Table",
              "Point-in-Time Recovery (PITR)",
              "Kapan Berhenti di 3NF/BCNF",
              "Cache Stampede (Thundering Herd)"
            ],
            "a": 3,
            "explain": "Cache Stampede (Thundering Herd) digunakan untuk lonjakan ratusan query serentak ke DB saat kunci cache populer baru saja kedaluwarsa."
          },
          {
            "type": "mc",
            "q": "Pada Database (Caching Strategy dengan Database), konsep atau sintaks yang berfungsi untuk menyimpan sementara hasil \"tidak ditemukan\" ber-TTL pendek untuk melindungi DB dari serangan lookup acak adalah",
            "options": [
              "Negative Caching",
              "Functional Dependency",
              "Deferrable Constraint",
              "Hash Index"
            ],
            "a": 0,
            "explain": "Negative Caching digunakan untuk menyimpan sementara hasil \"tidak ditemukan\" ber-TTL pendek untuk melindungi DB dari serangan lookup acak."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Cache-Aside (Lazy Loading)` dalam topik Caching Strategy dengan Database (Database)?",
            "options": [
              "aplikasi cek Redis dulu; jika miss baru baca DB lalu simpan hasilnya ke cache dengan TTL",
              "mengurutkan hasil pencarian berdasarkan kecocokan judul dan frekuensi kata kunci",
              "persentase pembacaan dari RAM buffer pool (target produksi sehat > 99%)",
              "membaca baris yang sama dua kali dalam satu transaksi namun nilainya berubah di tengah jalan"
            ],
            "a": 0,
            "explain": "Cache-Aside (Lazy Loading) berperan untuk aplikasi cek Redis dulu; jika miss baru baca DB lalu simpan hasilnya ke cache dengan TTL."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Write-Through Cache` dalam topik Caching Strategy dengan Database (Database)?",
            "options": [
              "anomali membaca data dari transaksi lain yang belum di-COMMIT dan bisa saja di-ROLLBACK",
              "menulis data ke cache dan database bersamaan agar cache selalu segar",
              "menghapus indeks yang nol kali dipakai di produksi agar kecepatan tulis dan ruang disk meningkat",
              "middleware dan ekstensi yang mengotomatiskan sharding untuk MySQL dan PostgreSQL"
            ],
            "a": 1,
            "explain": "Write-Through Cache berperan untuk menulis data ke cache dan database bersamaan agar cache selalu segar."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Cache Invalidation` dalam topik Caching Strategy dengan Database (Database)?",
            "options": [
              "meminimalkan pemindahan data ketika jumlah node shard ditambah atau dikurangi",
              "dioptimalkan untuk ribuan transaksi baca/tulis singkat harian seperti e-commerce (row-oriented)",
              "menghapus atau memperbarui entri cache segera saat data terkait diubah di database",
              "indeks Approximate Nearest Neighbor (ANN) yang mempercepat pencarian kemiripan jutaan vektor"
            ],
            "a": 2,
            "explain": "Cache Invalidation berperan untuk menghapus atau memperbarui entri cache segera saat data terkait diubah di database."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Cache Stampede (Thundering Herd)` dalam topik Caching Strategy dengan Database (Database)?",
            "options": [
              "metrik matematis untuk mengukur kedekatan makna antara dua vektor embedding",
              "menghapus atau memampatkan data sensor lama sesuai aturan usia penyimpanan",
              "menulis ke skema lama dan baru bersamaan selama proses pemindahan data antar tabel atau engine",
              "lonjakan ratusan query serentak ke DB saat kunci cache populer baru saja kedaluwarsa"
            ],
            "a": 3,
            "explain": "Cache Stampede (Thundering Herd) berperan untuk lonjakan ratusan query serentak ke DB saat kunci cache populer baru saja kedaluwarsa."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Negative Caching` dalam topik Caching Strategy dengan Database (Database)?",
            "options": [
              "menyimpan sementara hasil \"tidak ditemukan\" ber-TTL pendek untuk melindungi DB dari serangan lookup acak",
              "menyimpan salinan cadangan di wilayah terpisah untuk melindungi dari bencana tingkat region",
              "masalah klasik ORM menjalankan 1 query induk lalu N query terpisah dalam loop — diatasi dengan JOIN/IN",
              "strategi keandalan, pemulihan bencana, dan skalabilitas data jangka panjang"
            ],
            "a": 0,
            "explain": "Negative Caching berperan untuk menyimpan sementara hasil \"tidak ditemukan\" ber-TTL pendek untuk melindungi DB dari serangan lookup acak."
          }
        ]
      },
      {
        "id": "db-21",
        "level": "Advance",
        "title": "Transaksi (ACID)",
        "exercises": [
          {
            "type": "mc",
            "q": "ACID singkatan dari:",
            "options": [
              "Atomicity, Consistency, Isolation, Durability",
              "Access, Create, Insert, Delete",
              "Aggregate, Condition, Index, Data",
              "All, Commit, Import, Dump"
            ],
            "a": 0,
            "explain": "Empat jaminan transaksi database."
          },
          {
            "type": "fill",
            "q": "Mulai sebuah transaksi:",
            "code": "___ TRANSACTION;",
            "accept": [
              "begin",
              "start"
            ],
            "explain": "BEGIN TRANSACTION memulai; COMMIT mengakhiri."
          },
          {
            "type": "mc",
            "q": "Atomicity menjamin:",
            "options": [
              "Semua langkah sukses atau semua dibatalkan",
              "Query selalu cepat",
              "Tabel tidak terhapus",
              "Data selalu unik"
            ],
            "a": 0,
            "explain": "Transfer bank: potong & tambah harus bersamaan."
          },
          {
            "type": "mc",
            "q": "ROLLBACK berfungsi untuk:",
            "options": [
              "Menyimpan perubahan",
              "Membatalkan perubahan dalam transaksi",
              "Menghapus tabel",
              "Membuat backup"
            ],
            "a": 1,
            "explain": "ROLLBACK kembali ke keadaan sebelum transaksi."
          },
          {
            "type": "arrange",
            "q": "Susun alur transfer saldo yang aman:",
            "blocks": [
              "BEGIN TRANSACTION",
              "UPDATE a SET saldo = saldo - 100",
              "UPDATE b SET saldo = saldo + 100",
              "COMMIT"
            ],
            "explain": "Bungkus kedua update dalam satu transaksi atomik."
          },
          {
            "type": "mc",
            "q": "Pada Database (Transaksi (ACID)), konsep atau sintaks yang berfungsi untuk anomali membaca data dari transaksi lain yang belum di-COMMIT dan bisa saja di-ROLLBACK adalah",
            "options": [
              "Trade-off Read vs Write",
              "Soft Delete vs Hard Delete",
              "Logical Backup (pg_dump/mysqldump)",
              "Dirty Read"
            ],
            "a": 3,
            "explain": "Dirty Read digunakan untuk anomali membaca data dari transaksi lain yang belum di-COMMIT dan bisa saja di-ROLLBACK."
          },
          {
            "type": "mc",
            "q": "Pada Database (Transaksi (ACID)), konsep atau sintaks yang berfungsi untuk membaca baris yang sama dua kali dalam satu transaksi namun nilainya berubah di tengah jalan adalah",
            "options": [
              "Non-Repeatable Read",
              "Polyglot Persistence",
              "Anomali Insert & Delete",
              "Collation & Encoding (UTF-8)"
            ],
            "a": 0,
            "explain": "Non-Repeatable Read digunakan untuk membaca baris yang sama dua kali dalam satu transaksi namun nilainya berubah di tengah jalan."
          },
          {
            "type": "mc",
            "q": "Pada Database (Transaksi (ACID)), konsep atau sintaks yang berfungsi untuk munculnya baris baru yang memenuhi kondisi WHERE saat query diulang dalam transaksi sama adalah",
            "options": [
              "Generated / Computed Column",
              "Phantom Read",
              "InnoDB vs PostgreSQL Heap",
              "PgBouncer / ProxySQL"
            ],
            "a": 1,
            "explain": "Phantom Read digunakan untuk munculnya baris baru yang memenuhi kondisi WHERE saat query diulang dalam transaksi sama."
          },
          {
            "type": "mc",
            "q": "Pada Database (Transaksi (ACID)), konsep atau sintaks yang berfungsi untuk titik mundur parsial di dalam transaksi besar untuk membatalkan sebagian langkah tanpa membatalkan semuanya adalah",
            "options": [
              "Biaya Koneksi Database",
              "Read-Your-Own-Writes",
              "Savepoint",
              "Partition Key di Primary Key"
            ],
            "a": 2,
            "explain": "Savepoint digunakan untuk titik mundur parsial di dalam transaksi besar untuk membatalkan sebagian langkah tanpa membatalkan semuanya."
          },
          {
            "type": "mc",
            "q": "Pada Database (Transaksi (ACID)), konsep atau sintaks yang berfungsi untuk mencegah konflik update bersamaan memakai kolom versi tanpa menahan lock panjang di database adalah",
            "options": [
              "Drop Old Partition O(1)",
              "Dead Tuples (MVCC)",
              "Cache Invalidation",
              "Optimistic Locking (version)"
            ],
            "a": 3,
            "explain": "Optimistic Locking (version) digunakan untuk mencegah konflik update bersamaan memakai kolom versi tanpa menahan lock panjang di database."
          }
        ]
      },
      {
        "id": "db-22",
        "level": "Advance",
        "title": "Index & Denormalisasi",
        "exercises": [
          {
            "type": "mc",
            "q": "Denormalisasi kadang dipakai untuk:",
            "options": [
              "Mempercepat baca dengan mengorbankan redundansi",
              "Menghapus semua index",
              "Mengenkripsi tabel",
              "Memperlambat tulis"
            ],
            "a": 0,
            "explain": "Trade-off: sedikit duplikasi demi query baca yang cepat."
          },
          {
            "type": "fill",
            "q": "Lihat rancangan eksekusi query:",
            "code": "___ SELECT * FROM users WHERE email = ...;",
            "accept": [
              "explain"
            ],
            "explain": "EXPLAIN menunjukkan pemakaian index."
          },
          {
            "type": "mc",
            "q": "Index composite paling berguna bila:",
            "options": [
              "Query memfilter berdasarkan kolom pertama index",
              "Tabel kecil",
              "Tidak ada query",
              "Kolomnya tidak pernah dipakai"
            ],
            "a": 0,
            "explain": "Urutan kolom pada index menentukan efektivitasnya."
          },
          {
            "type": "mc",
            "q": "Kapan index justru merugikan?",
            "options": [
              "Tabel sangat kecil & sering ditulis",
              "Tabel besar dengan banyak SELECT",
              "Kolom sering di-WHERE",
              "Kolom sering di-JOIN"
            ],
            "a": 0,
            "explain": "Overhead index tak sepadan pada tabel kecil/serba-tulis."
          },
          {
            "type": "fill",
            "q": "Hapus index yang tak terpakai:",
            "code": "DROP ___ idx_lama;",
            "accept": [
              "index"
            ],
            "explain": "DROP INDEX membersihkan index yang tak diperlukan."
          },
          {
            "type": "mc",
            "q": "Pada Database (Index & Denormalisasi), konsep atau sintaks yang berfungsi untuk menyimpan jumlah total komentar di tabel artikel agar tidak perlu COUNT(*) tiap halaman dimuat adalah",
            "options": [
              "Checkpoint",
              "Index Bloat & REINDEX",
              "Counter Cache Column",
              "Replication Lag"
            ],
            "a": 2,
            "explain": "Counter Cache Column digunakan untuk menyimpan jumlah total komentar di tabel artikel agar tidak perlu COUNT(*) tiap halaman dimuat."
          },
          {
            "type": "mc",
            "q": "Pada Database (Index & Denormalisasi), konsep atau sintaks yang berfungsi untuk tabel ringkasan harian pra-hitung untuk mempercepat dashboard analitik secara drastis adalah",
            "options": [
              "Primary-Replica Architecture",
              "List & Hash Partitioning",
              "Kapan Meilisearch / Elasticsearch",
              "Summary / Rollup Table"
            ],
            "a": 3,
            "explain": "Summary / Rollup Table digunakan untuk tabel ringkasan harian pra-hitung untuk mempercepat dashboard analitik secara drastis."
          },
          {
            "type": "mc",
            "q": "Pada Database (Index & Denormalisasi), konsep atau sintaks yang berfungsi untuk menghapus indeks yang nol kali dipakai di produksi agar kecepatan tulis dan ruang disk meningkat adalah",
            "options": [
              "Unused Index Audit",
              "Stop Words & Stemming",
              "Cache-Aside (Lazy Loading)",
              "Phantom Read"
            ],
            "a": 0,
            "explain": "Unused Index Audit digunakan untuk menghapus indeks yang nol kali dipakai di produksi agar kecepatan tulis dan ruang disk meningkat."
          },
          {
            "type": "mc",
            "q": "Pada Database (Index & Denormalisasi), konsep atau sintaks yang berfungsi untuk menghapus indeks (a) bila indeks komposit (a, b) sudah ada dan melayaninya adalah",
            "options": [
              "Non-Repeatable Read",
              "Duplicate Redundant Index",
              "CAP Theorem",
              "Columnar Storage (ClickHouse/BigQuery)"
            ],
            "a": 1,
            "explain": "Duplicate Redundant Index digunakan untuk menghapus indeks (a) bila indeks komposit (a, b) sudah ada dan melayaninya."
          },
          {
            "type": "mc",
            "q": "Pada Database (Index & Denormalisasi), konsep atau sintaks yang berfungsi untuk menerima duplikasi terkendali hanya setelah profil query membuktikan JOIN menjadi bottleneck adalah",
            "options": [
              "Vitess / Citus",
              "OLAP (Analytical)",
              "Read-Heavy Denormalization",
              "Hybrid Search (BM25 + Vector)"
            ],
            "a": 2,
            "explain": "Read-Heavy Denormalization digunakan untuk menerima duplikasi terkendali hanya setelah profil query membuktikan JOIN menjadi bottleneck."
          }
        ]
      },
      {
        "id": "db-23",
        "level": "Advance",
        "title": "Sharding & Horizontal Scaling",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Database (Sharding & Horizontal Scaling), konsep atau sintaks yang berfungsi untuk memecah data lintas banyak server database independen ketika satu server Primary mencapai batas tulis adalah",
            "options": [
              "Slow Query Log",
              "Horizontal Sharding",
              "Dirty Read",
              "Unused Index Audit"
            ],
            "a": 1,
            "explain": "Horizontal Sharding digunakan untuk memecah data lintas banyak server database independen ketika satu server Primary mencapai batas tulis."
          },
          {
            "type": "mc",
            "q": "Pada Database (Sharding & Horizontal Scaling), konsep atau sintaks yang berfungsi untuk memilih kunci distribusi (mis. tenant_id) agar beban merata dan menghindari hot shard adalah",
            "options": [
              "Summary / Rollup Table",
              "Consistent Hashing",
              "Shard Key Selection",
              "OLTP (Transactional)"
            ],
            "a": 2,
            "explain": "Shard Key Selection digunakan untuk memilih kunci distribusi (mis. tenant_id) agar beban merata dan menghindari hot shard."
          },
          {
            "type": "mc",
            "q": "Pada Database (Sharding & Horizontal Scaling), konsep atau sintaks yang berfungsi untuk tantangan JOIN dan transaksi terdistribusi yang mahal bila data tersebar di shard berbeda adalah",
            "options": [
              "Vector Clocks & CRDT",
              "Cosine Similarity / L2 Distance",
              "Retention Policy Otomatis",
              "Cross-Shard Query Penalty"
            ],
            "a": 3,
            "explain": "Cross-Shard Query Penalty digunakan untuk tantangan JOIN dan transaksi terdistribusi yang mahal bila data tersebar di shard berbeda."
          },
          {
            "type": "mc",
            "q": "Pada Database (Sharding & Horizontal Scaling), konsep atau sintaks yang berfungsi untuk meminimalkan pemindahan data ketika jumlah node shard ditambah atau dikurangi adalah",
            "options": [
              "Consistent Hashing",
              "Hypertable (TimescaleDB)",
              "Cross-Region Encrypted Backups",
              "Query N+1 Problem"
            ],
            "a": 0,
            "explain": "Consistent Hashing digunakan untuk meminimalkan pemindahan data ketika jumlah node shard ditambah atau dikurangi."
          },
          {
            "type": "mc",
            "q": "Pada Database (Sharding & Horizontal Scaling), konsep atau sintaks yang berfungsi untuk middleware dan ekstensi yang mengotomatiskan sharding untuk MySQL dan PostgreSQL adalah",
            "options": [
              "IOPS & Throughput Disk",
              "Vitess / Citus",
              "EXPLAIN ANALYZE + pg_stat_statements",
              "Naming Convention (snake_case)"
            ],
            "a": 1,
            "explain": "Vitess / Citus digunakan untuk middleware dan ekstensi yang mengotomatiskan sharding untuk MySQL dan PostgreSQL."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Horizontal Sharding` dalam topik Sharding & Horizontal Scaling (Database)?",
            "options": [
              "memastikan kolom wajib tidak pernah menerima nilai kosong saat INSERT atau UPDATE",
              "memecah data lintas banyak server database independen ketika satu server Primary mencapai batas tulis",
              "indeks paling efektif pada kolom bernilai sangat beragam (seperti email), bukan boolean 2 nilai",
              "menyimpan kunci unik permintaan pembayaran agar retry jaringan tidak menagih dua kali"
            ],
            "a": 1,
            "explain": "Horizontal Sharding berperan untuk memecah data lintas banyak server database independen ketika satu server Primary mencapai batas tulis."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Shard Key Selection` dalam topik Sharding & Horizontal Scaling (Database)?",
            "options": [
              "mempertahankan riwayat transaksi finansial demi kepatuhan hukum ketimbang menghapus permanen",
              "mengekspor skema dan data menjadi berkas SQL portabel untuk pemulihan atau migrasi",
              "memilih kunci distribusi (mis. tenant_id) agar beban merata dan menghindari hot shard",
              "hubungan di mana nilai satu kolom menentukan secara unik nilai kolom lainnya"
            ],
            "a": 2,
            "explain": "Shard Key Selection berperan untuk memilih kunci distribusi (mis. tenant_id) agar beban merata dan menghindari hot shard."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Cross-Shard Query Penalty` dalam topik Sharding & Horizontal Scaling (Database)?",
            "options": [
              "kesulitan menambah atau menghapus data independen karena tercampur dalam satu tabel",
              "memastikan penyimpanan emoji, karakter internasional, dan aturan penyortiran akurat",
              "mempercepat pencarian teks penuh (Full-Text Search), array, dan isi JSONB",
              "tantangan JOIN dan transaksi terdistribusi yang mahal bila data tersebar di shard berbeda"
            ],
            "a": 3,
            "explain": "Cross-Shard Query Penalty berperan untuk tantangan JOIN dan transaksi terdistribusi yang mahal bila data tersebar di shard berbeda."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Consistent Hashing` dalam topik Sharding & Horizontal Scaling (Database)?",
            "options": [
              "meminimalkan pemindahan data ketika jumlah node shard ditambah atau dikurangi",
              "perbedaan tabel terklaster berdasarkan PK (InnoDB) vs heap terpisah dari indeks (PostgreSQL)",
              "lapisan connection pooler ringan yang menyalurkan ribuan koneksi aplikasi ke puluhan koneksi DB nyata",
              "pengiriman catatan WAL secara kontinyu dari Primary ke Replica"
            ],
            "a": 0,
            "explain": "Consistent Hashing berperan untuk meminimalkan pemindahan data ketika jumlah node shard ditambah atau dikurangi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Vitess / Citus` dalam topik Sharding & Horizontal Scaling (Database)?",
            "options": [
              "mengarahkan pembacaan segera setelah mutasi tetap ke Primary agar pengguna melihat data terbarunya",
              "middleware dan ekstensi yang mengotomatiskan sharding untuk MySQL dan PostgreSQL",
              "syarat menyertakan kolom partisi pada kunci unik agar keunikan terjamin lintas partisi",
              "proses latar belakang otomatis yang membersihkan dead tuples dan memperbarui statistik planner"
            ],
            "a": 1,
            "explain": "Vitess / Citus berperan untuk middleware dan ekstensi yang mengotomatiskan sharding untuk MySQL dan PostgreSQL."
          }
        ]
      },
      {
        "id": "db-24",
        "level": "Advance",
        "title": "CAP Theorem & Konsistensi Terdistribusi",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Database (CAP Theorem & Konsistensi Terdistribusi), konsep atau sintaks yang berfungsi untuk saat terjadi partisi jaringan (P), sistem terdistribusi harus memilih antara Consistency (C) atau Availability (A) adalah",
            "options": [
              "CAP Theorem",
              "CDC (Change Data Capture)",
              "CQRS Pattern",
              "Automated Failover Drill"
            ],
            "a": 0,
            "explain": "CAP Theorem digunakan untuk saat terjadi partisi jaringan (P), sistem terdistribusi harus memilih antara Consistency (C) atau Availability (A)."
          },
          {
            "type": "mc",
            "q": "Pada Database (CAP Theorem & Konsistensi Terdistribusi), konsep atau sintaks yang berfungsi untuk menjamin setiap pembacaan selalu menerima hasil penulisan paling baru adalah",
            "options": [
              "Geo-Partitioning (Data Residency)",
              "Strong Consistency",
              "Backward-Compatible Schema",
              "ACID + MVCC + Pooling"
            ],
            "a": 1,
            "explain": "Strong Consistency digunakan untuk menjamin setiap pembacaan selalu menerima hasil penulisan paling baru."
          },
          {
            "type": "mc",
            "q": "Pada Database (CAP Theorem & Konsistensi Terdistribusi), konsep atau sintaks yang berfungsi untuk mengizinkan replika tertinggal sesaat demi latensi rendah dan ketersediaan tinggi, lalu menyatu adalah",
            "options": [
              "Normalisasi 3NF + Indeks Tepat",
              "Schema Database",
              "Eventual Consistency",
              "ON DELETE CASCADE / RESTRICT"
            ],
            "a": 2,
            "explain": "Eventual Consistency digunakan untuk mengizinkan replika tertinggal sesaat demi latensi rendah dan ketersediaan tinggi, lalu menyatu."
          },
          {
            "type": "mc",
            "q": "Pada Database (CAP Theorem & Konsistensi Terdistribusi), konsep atau sintaks yang berfungsi untuk rumus konsistensi sistem terdistribusi agar pembacaan selalu beririsan dengan penulisan terbaru adalah",
            "options": [
              "Referential Integrity",
              "Junction / Pivot Table",
              "TIMESTAMPTZ (UTC)",
              "Quorum Read/Write (R + W > N)"
            ],
            "a": 3,
            "explain": "Quorum Read/Write (R + W > N) digunakan untuk rumus konsistensi sistem terdistribusi agar pembacaan selalu beririsan dengan penulisan terbaru."
          },
          {
            "type": "mc",
            "q": "Pada Database (CAP Theorem & Konsistensi Terdistribusi), konsep atau sintaks yang berfungsi untuk mekanisme menyelesaikan konflik penulisan bersamaan pada sistem multi-region aktif-aktif adalah",
            "options": [
              "Vector Clocks & CRDT",
              "VARCHAR vs TEXT",
              "DEFAULT Value",
              "Snapshot Harga di order_items"
            ],
            "a": 0,
            "explain": "Vector Clocks & CRDT digunakan untuk mekanisme menyelesaikan konflik penulisan bersamaan pada sistem multi-region aktif-aktif."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `CAP Theorem` dalam topik CAP Theorem & Konsistensi Terdistribusi (Database)?",
            "options": [
              "saat terjadi partisi jaringan (P), sistem terdistribusi harus memilih antara Consistency (C) atau Availability (A)",
              "mencegah tumpang tindih rentang jadwal pemesanan ruang atau kamar di PostgreSQL",
              "satuan baca-tulis terkecil yang dipindahkan database antara disk dan memori",
              "setiap koneksi langsung memakan proses/RAM server sehingga ratusan serverless function bisa melumpuhkan DB"
            ],
            "a": 0,
            "explain": "CAP Theorem berperan untuk saat terjadi partisi jaringan (P), sistem terdistribusi harus memilih antara Consistency (C) atau Availability (A)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Strong Consistency` dalam topik CAP Theorem & Konsistensi Terdistribusi (Database)?",
            "options": [
              "penumpukan ruang kosong pada indeks akibat banyak UPDATE/DELETE yang perlu perawatan berkala",
              "menjamin setiap pembacaan selalu menerima hasil penulisan paling baru",
              "jeda singkat (milidetik–detik) sebelum perubahan di Primary muncul pada Read Replica",
              "menghapus data log lama seketika lewat DROP TABLE partisi tanpa memicu beban VACUUM"
            ],
            "a": 1,
            "explain": "Strong Consistency berperan untuk menjamin setiap pembacaan selalu menerima hasil penulisan paling baru."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Eventual Consistency` dalam topik CAP Theorem & Konsistensi Terdistribusi (Database)?",
            "options": [
              "membagi baris berdasarkan wilayah/tenant (List) atau sebaran merata hash ID (Hash)",
              "beralih ke mesin pencari khusus saat butuh facet kompleks, sinonim kaya, dan skala sangat besar",
              "mengizinkan replika tertinggal sesaat demi latensi rendah dan ketersediaan tinggi, lalu menyatu",
              "menulis data ke cache dan database bersamaan agar cache selalu segar"
            ],
            "a": 2,
            "explain": "Eventual Consistency berperan untuk mengizinkan replika tertinggal sesaat demi latensi rendah dan ketersediaan tinggi, lalu menyatu."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Quorum Read/Write (R + W > N)` dalam topik CAP Theorem & Konsistensi Terdistribusi (Database)?",
            "options": [
              "aplikasi cek Redis dulu; jika miss baru baca DB lalu simpan hasilnya ke cache dengan TTL",
              "munculnya baris baru yang memenuhi kondisi WHERE saat query diulang dalam transaksi sama",
              "menerima duplikasi terkendali hanya setelah profil query membuktikan JOIN menjadi bottleneck",
              "rumus konsistensi sistem terdistribusi agar pembacaan selalu beririsan dengan penulisan terbaru"
            ],
            "a": 3,
            "explain": "Quorum Read/Write (R + W > N) berperan untuk rumus konsistensi sistem terdistribusi agar pembacaan selalu beririsan dengan penulisan terbaru."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Vector Clocks & CRDT` dalam topik CAP Theorem & Konsistensi Terdistribusi (Database)?",
            "options": [
              "mekanisme menyelesaikan konflik penulisan bersamaan pada sistem multi-region aktif-aktif",
              "menghapus indeks (a) bila indeks komposit (a, b) sudah ada dan melayaninya",
              "saat terjadi partisi jaringan (P), sistem terdistribusi harus memilih antara Consistency (C) atau Availability (A)",
              "menyimpan data per kolom sehingga kompresi sangat tinggi dan agregasi SUM/AVG super cepat"
            ],
            "a": 0,
            "explain": "Vector Clocks & CRDT berperan untuk mekanisme menyelesaikan konflik penulisan bersamaan pada sistem multi-region aktif-aktif."
          }
        ]
      },
      {
        "id": "db-25",
        "level": "Advance",
        "title": "OLTP vs OLAP & Data Warehouse",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Database (OLTP vs OLAP & Data Warehouse), konsep atau sintaks yang berfungsi untuk dioptimalkan untuk ribuan transaksi baca/tulis singkat harian seperti e-commerce (row-oriented) adalah",
            "options": [
              "Entitas & Atribut",
              "Composite Primary Key",
              "ERD (Entity Relationship Diagram)",
              "OLTP (Transactional)"
            ],
            "a": 3,
            "explain": "OLTP (Transactional) digunakan untuk dioptimalkan untuk ribuan transaksi baca/tulis singkat harian seperti e-commerce (row-oriented)."
          },
          {
            "type": "mc",
            "q": "Pada Database (OLTP vs OLAP & Data Warehouse), konsep atau sintaks yang berfungsi untuk dioptimalkan untuk agregasi jutaan baris historis dan laporan BI (columnar storage) adalah",
            "options": [
              "OLAP (Analytical)",
              "Orphan Record",
              "DECIMAL / NUMERIC untuk Uang",
              "CHECK Constraint"
            ],
            "a": 0,
            "explain": "OLAP (Analytical) digunakan untuk dioptimalkan untuk agregasi jutaan baris historis dan laporan BI (columnar storage)."
          },
          {
            "type": "mc",
            "q": "Pada Database (OLTP vs OLAP & Data Warehouse), konsep atau sintaks yang berfungsi untuk menyimpan data per kolom sehingga kompresi sangat tinggi dan agregasi SUM/AVG super cepat adalah",
            "options": [
              "UNIQUE Constraint",
              "Columnar Storage (ClickHouse/BigQuery)",
              "Primary Key Auto-Index",
              "RDBMS (PostgreSQL/MySQL)"
            ],
            "a": 1,
            "explain": "Columnar Storage (ClickHouse/BigQuery) digunakan untuk menyimpan data per kolom sehingga kompresi sangat tinggi dan agregasi SUM/AVG super cepat."
          },
          {
            "type": "mc",
            "q": "Pada Database (OLTP vs OLAP & Data Warehouse), konsep atau sintaks yang berfungsi untuk proses mengekstrak dan menyinkronkan data dari database transaksi ke Data Warehouse adalah",
            "options": [
              "Idempotency Key Table",
              "Point-in-Time Recovery (PITR)",
              "ETL / ELT Pipeline",
              "Kapan Berhenti di 3NF/BCNF"
            ],
            "a": 2,
            "explain": "ETL / ELT Pipeline digunakan untuk proses mengekstrak dan menyinkronkan data dari database transaksi ke Data Warehouse."
          },
          {
            "type": "mc",
            "q": "Pada Database (OLTP vs OLAP & Data Warehouse), konsep atau sintaks yang berfungsi untuk mengalirkan perubahan baris real-time dari WAL database (via Debezium) tanpa membebani query aplikasi adalah",
            "options": [
              "Functional Dependency",
              "Deferrable Constraint",
              "Hash Index",
              "CDC (Change Data Capture)"
            ],
            "a": 3,
            "explain": "CDC (Change Data Capture) digunakan untuk mengalirkan perubahan baris real-time dari WAL database (via Debezium) tanpa membebani query aplikasi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `OLTP (Transactional)` dalam topik OLTP vs OLAP & Data Warehouse (Database)?",
            "options": [
              "mengurutkan hasil pencarian berdasarkan kecocokan judul dan frekuensi kata kunci",
              "persentase pembacaan dari RAM buffer pool (target produksi sehat > 99%)",
              "membaca baris yang sama dua kali dalam satu transaksi namun nilainya berubah di tengah jalan",
              "dioptimalkan untuk ribuan transaksi baca/tulis singkat harian seperti e-commerce (row-oriented)"
            ],
            "a": 3,
            "explain": "OLTP (Transactional) berperan untuk dioptimalkan untuk ribuan transaksi baca/tulis singkat harian seperti e-commerce (row-oriented)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `OLAP (Analytical)` dalam topik OLTP vs OLAP & Data Warehouse (Database)?",
            "options": [
              "dioptimalkan untuk agregasi jutaan baris historis dan laporan BI (columnar storage)",
              "anomali membaca data dari transaksi lain yang belum di-COMMIT dan bisa saja di-ROLLBACK",
              "menghapus indeks yang nol kali dipakai di produksi agar kecepatan tulis dan ruang disk meningkat",
              "middleware dan ekstensi yang mengotomatiskan sharding untuk MySQL dan PostgreSQL"
            ],
            "a": 0,
            "explain": "OLAP (Analytical) berperan untuk dioptimalkan untuk agregasi jutaan baris historis dan laporan BI (columnar storage)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Columnar Storage (ClickHouse/BigQuery)` dalam topik OLTP vs OLAP & Data Warehouse (Database)?",
            "options": [
              "meminimalkan pemindahan data ketika jumlah node shard ditambah atau dikurangi",
              "menyimpan data per kolom sehingga kompresi sangat tinggi dan agregasi SUM/AVG super cepat",
              "dioptimalkan untuk ribuan transaksi baca/tulis singkat harian seperti e-commerce (row-oriented)",
              "indeks Approximate Nearest Neighbor (ANN) yang mempercepat pencarian kemiripan jutaan vektor"
            ],
            "a": 1,
            "explain": "Columnar Storage (ClickHouse/BigQuery) berperan untuk menyimpan data per kolom sehingga kompresi sangat tinggi dan agregasi SUM/AVG super cepat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `ETL / ELT Pipeline` dalam topik OLTP vs OLAP & Data Warehouse (Database)?",
            "options": [
              "metrik matematis untuk mengukur kedekatan makna antara dua vektor embedding",
              "menghapus atau memampatkan data sensor lama sesuai aturan usia penyimpanan",
              "proses mengekstrak dan menyinkronkan data dari database transaksi ke Data Warehouse",
              "menulis ke skema lama dan baru bersamaan selama proses pemindahan data antar tabel atau engine"
            ],
            "a": 2,
            "explain": "ETL / ELT Pipeline berperan untuk proses mengekstrak dan menyinkronkan data dari database transaksi ke Data Warehouse."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `CDC (Change Data Capture)` dalam topik OLTP vs OLAP & Data Warehouse (Database)?",
            "options": [
              "menyimpan salinan cadangan di wilayah terpisah untuk melindungi dari bencana tingkat region",
              "masalah klasik ORM menjalankan 1 query induk lalu N query terpisah dalam loop — diatasi dengan JOIN/IN",
              "strategi keandalan, pemulihan bencana, dan skalabilitas data jangka panjang",
              "mengalirkan perubahan baris real-time dari WAL database (via Debezium) tanpa membebani query aplikasi"
            ],
            "a": 3,
            "explain": "CDC (Change Data Capture) berperan untuk mengalirkan perubahan baris real-time dari WAL database (via Debezium) tanpa membebani query aplikasi."
          }
        ]
      },
      {
        "id": "db-26",
        "level": "Advance",
        "title": "Vector Database & AI Search",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Database (Vector Database & AI Search), konsep atau sintaks yang berfungsi untuk representasi numerik berdimensi tinggi yang menangkap makna semantik teks atau gambar adalah",
            "options": [
              "Trade-off Read vs Write",
              "Soft Delete vs Hard Delete",
              "Vector Embeddings",
              "Logical Backup (pg_dump/mysqldump)"
            ],
            "a": 2,
            "explain": "Vector Embeddings digunakan untuk representasi numerik berdimensi tinggi yang menangkap makna semantik teks atau gambar."
          },
          {
            "type": "mc",
            "q": "Pada Database (Vector Database & AI Search), konsep atau sintaks yang berfungsi untuk metrik matematis untuk mengukur kedekatan makna antara dua vektor embedding adalah",
            "options": [
              "Polyglot Persistence",
              "Anomali Insert & Delete",
              "Collation & Encoding (UTF-8)",
              "Cosine Similarity / L2 Distance"
            ],
            "a": 3,
            "explain": "Cosine Similarity / L2 Distance digunakan untuk metrik matematis untuk mengukur kedekatan makna antara dua vektor embedding."
          },
          {
            "type": "mc",
            "q": "Pada Database (Vector Database & AI Search), konsep atau sintaks yang berfungsi untuk indeks Approximate Nearest Neighbor (ANN) yang mempercepat pencarian kemiripan jutaan vektor adalah",
            "options": [
              "HNSW Index (pgvector)",
              "Generated / Computed Column",
              "InnoDB vs PostgreSQL Heap",
              "PgBouncer / ProxySQL"
            ],
            "a": 0,
            "explain": "HNSW Index (pgvector) digunakan untuk indeks Approximate Nearest Neighbor (ANN) yang mempercepat pencarian kemiripan jutaan vektor."
          },
          {
            "type": "mc",
            "q": "Pada Database (Vector Database & AI Search), konsep atau sintaks yang berfungsi untuk menggabungkan pencarian kata kunci eksak dan pencarian semantik agar akurasi RAG maksimal adalah",
            "options": [
              "Biaya Koneksi Database",
              "Hybrid Search (BM25 + Vector)",
              "Read-Your-Own-Writes",
              "Partition Key di Primary Key"
            ],
            "a": 1,
            "explain": "Hybrid Search (BM25 + Vector) digunakan untuk menggabungkan pencarian kata kunci eksak dan pencarian semantik agar akurasi RAG maksimal."
          },
          {
            "type": "mc",
            "q": "Pada Database (Vector Database & AI Search), konsep atau sintaks yang berfungsi untuk menyaring vektor berdasarkan tenant_id atau kategori agar hasil pencarian relevan dan aman adalah",
            "options": [
              "Drop Old Partition O(1)",
              "Dead Tuples (MVCC)",
              "Metadata Filtering",
              "Cache Invalidation"
            ],
            "a": 2,
            "explain": "Metadata Filtering digunakan untuk menyaring vektor berdasarkan tenant_id atau kategori agar hasil pencarian relevan dan aman."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Vector Embeddings` dalam topik Vector Database & AI Search (Database)?",
            "options": [
              "rumus konsistensi sistem terdistribusi agar pembacaan selalu beririsan dengan penulisan terbaru",
              "partisi waktu otomatis dan kompresi tinggi untuk data metrik dan telemetri",
              "representasi numerik berdimensi tinggi yang menangkap makna semantik teks atau gambar",
              "menyimpan salinan cadangan di wilayah terpisah untuk melindungi dari bencana tingkat region"
            ],
            "a": 2,
            "explain": "Vector Embeddings berperan untuk representasi numerik berdimensi tinggi yang menangkap makna semantik teks atau gambar."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Cosine Similarity / L2 Distance` dalam topik Vector Database & AI Search (Database)?",
            "options": [
              "memisahkan model penulisan (Command) dari model pembacaan (Query) yang dioptimalkan terpisah",
              "latihan berkala memindahkan trafik ke region cadangan agar prosedur darurat teruji nyata",
              "memastikan kapasitas baca-tulis NVMe/SSD mencukupi beban puncak transaksi dan checkpoint",
              "metrik matematis untuk mengukur kedekatan makna antara dua vektor embedding"
            ],
            "a": 3,
            "explain": "Cosine Similarity / L2 Distance berperan untuk metrik matematis untuk mengukur kedekatan makna antara dua vektor embedding."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `HNSW Index (pgvector)` dalam topik Vector Database & AI Search (Database)?",
            "options": [
              "indeks Approximate Nearest Neighbor (ANN) yang mempercepat pencarian kemiripan jutaan vektor",
              "memastikan versi aplikasi lama dan baru dapat berjalan bersamaan pada skema yang sama saat rolling deploy",
              "menjamin konsistensi transaksi finansial di bawah ribuan koneksi bersamaan",
              "menyimpan satu nilai tunggal per sel alih-alih daftar dipisah koma agar mudah di-query"
            ],
            "a": 0,
            "explain": "HNSW Index (pgvector) berperan untuk indeks Approximate Nearest Neighbor (ANN) yang mempercepat pencarian kemiripan jutaan vektor."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Hybrid Search (BM25 + Vector)` dalam topik Vector Database & AI Search (Database)?",
            "options": [
              "cetak biru struktur tabel, tipe kolom, relasi, dan batasan integritas basis data",
              "menggabungkan pencarian kata kunci eksak dan pencarian semantik agar akurasi RAG maksimal",
              "mengatur perilaku otomatis saat baris induk dihapus: ikut menghapus anak atau menolak penghapusan",
              "menyimpan metadata relasi seperti tanggal_daftar atau peran di tabel penghubung"
            ],
            "a": 1,
            "explain": "Hybrid Search (BM25 + Vector) berperan untuk menggabungkan pencarian kata kunci eksak dan pencarian semantik agar akurasi RAG maksimal."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Metadata Filtering` dalam topik Vector Database & AI Search (Database)?",
            "options": [
              "tabel perantara (mis. enrollments) yang memecah relasi N:M menjadi dua relasi 1:N",
              "menyimpan waktu lengkap zona waktu agar konsisten bagi pengguna di berbagai wilayah",
              "menyaring vektor berdasarkan tenant_id atau kategori agar hasil pencarian relevan dan aman",
              "menjaga kebersihan data walau aplikasi diakses dari banyak layanan atau skrip berbeda"
            ],
            "a": 2,
            "explain": "Metadata Filtering berperan untuk menyaring vektor berdasarkan tenant_id atau kategori agar hasil pencarian relevan dan aman."
          }
        ]
      },
      {
        "id": "db-27",
        "level": "Advance",
        "title": "Time-Series & Event Sourcing",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Database (Time-Series & Event Sourcing), konsep atau sintaks yang berfungsi untuk menyimpan urutan kejadian (event) imutabel alih-alih hanya menimpa state terakhir adalah",
            "options": [
              "Checkpoint",
              "Event Sourcing",
              "Index Bloat & REINDEX",
              "Replication Lag"
            ],
            "a": 1,
            "explain": "Event Sourcing digunakan untuk menyimpan urutan kejadian (event) imutabel alih-alih hanya menimpa state terakhir."
          },
          {
            "type": "mc",
            "q": "Pada Database (Time-Series & Event Sourcing), konsep atau sintaks yang berfungsi untuk memisahkan model penulisan (Command) dari model pembacaan (Query) yang dioptimalkan terpisah adalah",
            "options": [
              "Primary-Replica Architecture",
              "List & Hash Partitioning",
              "CQRS Pattern",
              "Kapan Meilisearch / Elasticsearch"
            ],
            "a": 2,
            "explain": "CQRS Pattern digunakan untuk memisahkan model penulisan (Command) dari model pembacaan (Query) yang dioptimalkan terpisah."
          },
          {
            "type": "mc",
            "q": "Pada Database (Time-Series & Event Sourcing), konsep atau sintaks yang berfungsi untuk partisi waktu otomatis dan kompresi tinggi untuk data metrik dan telemetri adalah",
            "options": [
              "Stop Words & Stemming",
              "Cache-Aside (Lazy Loading)",
              "Phantom Read",
              "Hypertable (TimescaleDB)"
            ],
            "a": 3,
            "explain": "Hypertable (TimescaleDB) digunakan untuk partisi waktu otomatis dan kompresi tinggi untuk data metrik dan telemetri."
          },
          {
            "type": "mc",
            "q": "Pada Database (Time-Series & Event Sourcing), konsep atau sintaks yang berfungsi untuk menghapus atau memampatkan data sensor lama sesuai aturan usia penyimpanan adalah",
            "options": [
              "Retention Policy Otomatis",
              "Non-Repeatable Read",
              "Duplicate Redundant Index",
              "CAP Theorem"
            ],
            "a": 0,
            "explain": "Retention Policy Otomatis digunakan untuk menghapus atau memampatkan data sensor lama sesuai aturan usia penyimpanan."
          },
          {
            "type": "mc",
            "q": "Pada Database (Time-Series & Event Sourcing), konsep atau sintaks yang berfungsi untuk pola tabel akuntansi/audit yang tidak pernah di-UPDATE, melainkan menambah entri koreksi baru adalah",
            "options": [
              "Vitess / Citus",
              "Append-Only Ledger",
              "OLAP (Analytical)",
              "Hybrid Search (BM25 + Vector)"
            ],
            "a": 1,
            "explain": "Append-Only Ledger digunakan untuk pola tabel akuntansi/audit yang tidak pernah di-UPDATE, melainkan menambah entri koreksi baru."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Event Sourcing` dalam topik Time-Series & Event Sourcing (Database)?",
            "options": [
              "memproyeksikan pertumbuhan ukuran tabel dan indeks 6–12 bulan ke depan berdasarkan tren trafik",
              "menyimpan urutan kejadian (event) imutabel alih-alih hanya menimpa state terakhir",
              "satu baris data utuh yang mewakili satu instance entitas di dalam tabel",
              "jaminan database bahwa setiap Foreign Key selalu menunjuk ke Primary Key yang valid"
            ],
            "a": 1,
            "explain": "Event Sourcing berperan untuk menyimpan urutan kejadian (event) imutabel alih-alih hanya menimpa state terakhir."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `CQRS Pattern` dalam topik Time-Series & Event Sourcing (Database)?",
            "options": [
              "gabungan dua kolom (mis. user_id + role_id) sebagai pengenal unik pada tabel penghubung",
              "diagram visual untuk merancang entitas, atribut, dan kardinalitas relasi sebelum membuat tabel",
              "memisahkan model penulisan (Command) dari model pembacaan (Query) yang dioptimalkan terpisah",
              "memilih teks berbatas panjang eksplisit vs teks panjang bebas tanpa penalti performa di Postgres"
            ],
            "a": 2,
            "explain": "CQRS Pattern berperan untuk memisahkan model penulisan (Command) dari model pembacaan (Query) yang dioptimalkan terpisah."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Hypertable (TimescaleDB)` dalam topik Time-Series & Event Sourcing (Database)?",
            "options": [
              "menyimpan nilai mata uang secara presisi eksak tanpa galat pembulatan biner FLOAT",
              "memvalidasi aturan domain seperti stok >= 0 atau diskon BETWEEN 0 AND 100",
              "praktik wajib mengindeks kolom Foreign Key agar JOIN dan ON DELETE CASCADE cepat",
              "partisi waktu otomatis dan kompresi tinggi untuk data metrik dan telemetri"
            ],
            "a": 3,
            "explain": "Hypertable (TimescaleDB) berperan untuk partisi waktu otomatis dan kompresi tinggi untuk data metrik dan telemetri."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Retention Policy Otomatis` dalam topik Time-Series & Event Sourcing (Database)?",
            "options": [
              "menghapus atau memampatkan data sensor lama sesuai aturan usia penyimpanan",
              "indeks unik yang otomatis dibuat oleh RDBMS pada setiap kolom Primary Key",
              "unggul untuk data terstruktur berelasi kuat, transaksi ACID ketat, dan query analitik kompleks",
              "memverifikasi berkas cadangan secara rutin karena backup yang tak pernah diuji belum terjamin"
            ],
            "a": 0,
            "explain": "Retention Policy Otomatis berperan untuk menghapus atau memampatkan data sensor lama sesuai aturan usia penyimpanan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Append-Only Ledger` dalam topik Time-Series & Event Sourcing (Database)?",
            "options": [
              "memulihkan database ke detik tepat sebelum kesalahan hapus data menggunakan arsip WAL",
              "pola tabel akuntansi/audit yang tidak pernah di-UPDATE, melainkan menambah entri koreksi baru",
              "titik keseimbangan ideal antara bebas duplikasi dan kemudahan query aplikasi",
              "mencatat setiap perubahan ke log sekuensial di disk dulu agar data tahan mati listrik (Durability)"
            ],
            "a": 1,
            "explain": "Append-Only Ledger berperan untuk pola tabel akuntansi/audit yang tidak pernah di-UPDATE, melainkan menambah entri koreksi baru."
          }
        ]
      },
      {
        "id": "db-28",
        "level": "Advance",
        "title": "Multi-Region & Disaster Recovery DB",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Database (Multi-Region & Disaster Recovery DB), konsep atau sintaks yang berfungsi untuk menyiapkan replika siaga di wilayah cloud lain yang siap dipromosikan bila wilayah utama padam adalah",
            "options": [
              "Active-Passive DR",
              "Slow Query Log",
              "Dirty Read",
              "Unused Index Audit"
            ],
            "a": 0,
            "explain": "Active-Passive DR digunakan untuk menyiapkan replika siaga di wilayah cloud lain yang siap dipromosikan bila wilayah utama padam."
          },
          {
            "type": "mc",
            "q": "Pada Database (Multi-Region & Disaster Recovery DB), konsep atau sintaks yang berfungsi untuk memilih nol kehilangan data (RPO=0, latensi lebih tinggi) vs latensi tulis rendah adalah",
            "options": [
              "Summary / Rollup Table",
              "Synchronous vs Asynchronous Replication",
              "Consistent Hashing",
              "OLTP (Transactional)"
            ],
            "a": 1,
            "explain": "Synchronous vs Asynchronous Replication digunakan untuk memilih nol kehilangan data (RPO=0, latensi lebih tinggi) vs latensi tulis rendah."
          },
          {
            "type": "mc",
            "q": "Pada Database (Multi-Region & Disaster Recovery DB), konsep atau sintaks yang berfungsi untuk menempatkan data pengguna tiap negara di wilayah server lokal demi kepatuhan regulasi privasi adalah",
            "options": [
              "Vector Clocks & CRDT",
              "Cosine Similarity / L2 Distance",
              "Geo-Partitioning (Data Residency)",
              "Retention Policy Otomatis"
            ],
            "a": 2,
            "explain": "Geo-Partitioning (Data Residency) digunakan untuk menempatkan data pengguna tiap negara di wilayah server lokal demi kepatuhan regulasi privasi."
          },
          {
            "type": "mc",
            "q": "Pada Database (Multi-Region & Disaster Recovery DB), konsep atau sintaks yang berfungsi untuk latihan berkala memindahkan trafik ke region cadangan agar prosedur darurat teruji nyata adalah",
            "options": [
              "Hypertable (TimescaleDB)",
              "Cross-Region Encrypted Backups",
              "Query N+1 Problem",
              "Automated Failover Drill"
            ],
            "a": 3,
            "explain": "Automated Failover Drill digunakan untuk latihan berkala memindahkan trafik ke region cadangan agar prosedur darurat teruji nyata."
          },
          {
            "type": "mc",
            "q": "Pada Database (Multi-Region & Disaster Recovery DB), konsep atau sintaks yang berfungsi untuk menyimpan salinan cadangan di wilayah terpisah untuk melindungi dari bencana tingkat region adalah",
            "options": [
              "Cross-Region Encrypted Backups",
              "IOPS & Throughput Disk",
              "EXPLAIN ANALYZE + pg_stat_statements",
              "Naming Convention (snake_case)"
            ],
            "a": 0,
            "explain": "Cross-Region Encrypted Backups digunakan untuk menyimpan salinan cadangan di wilayah terpisah untuk melindungi dari bencana tingkat region."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Active-Passive DR` dalam topik Multi-Region & Disaster Recovery DB (Database)?",
            "options": [
              "menyiapkan replika siaga di wilayah cloud lain yang siap dipromosikan bila wilayah utama padam",
              "memastikan kolom wajib tidak pernah menerima nilai kosong saat INSERT atau UPDATE",
              "indeks paling efektif pada kolom bernilai sangat beragam (seperti email), bukan boolean 2 nilai",
              "menyimpan kunci unik permintaan pembayaran agar retry jaringan tidak menagih dua kali"
            ],
            "a": 0,
            "explain": "Active-Passive DR berperan untuk menyiapkan replika siaga di wilayah cloud lain yang siap dipromosikan bila wilayah utama padam."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Synchronous vs Asynchronous Replication` dalam topik Multi-Region & Disaster Recovery DB (Database)?",
            "options": [
              "mempertahankan riwayat transaksi finansial demi kepatuhan hukum ketimbang menghapus permanen",
              "memilih nol kehilangan data (RPO=0, latensi lebih tinggi) vs latensi tulis rendah",
              "mengekspor skema dan data menjadi berkas SQL portabel untuk pemulihan atau migrasi",
              "hubungan di mana nilai satu kolom menentukan secara unik nilai kolom lainnya"
            ],
            "a": 1,
            "explain": "Synchronous vs Asynchronous Replication berperan untuk memilih nol kehilangan data (RPO=0, latensi lebih tinggi) vs latensi tulis rendah."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Geo-Partitioning (Data Residency)` dalam topik Multi-Region & Disaster Recovery DB (Database)?",
            "options": [
              "kesulitan menambah atau menghapus data independen karena tercampur dalam satu tabel",
              "memastikan penyimpanan emoji, karakter internasional, dan aturan penyortiran akurat",
              "menempatkan data pengguna tiap negara di wilayah server lokal demi kepatuhan regulasi privasi",
              "mempercepat pencarian teks penuh (Full-Text Search), array, dan isi JSONB"
            ],
            "a": 2,
            "explain": "Geo-Partitioning (Data Residency) berperan untuk menempatkan data pengguna tiap negara di wilayah server lokal demi kepatuhan regulasi privasi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Automated Failover Drill` dalam topik Multi-Region & Disaster Recovery DB (Database)?",
            "options": [
              "perbedaan tabel terklaster berdasarkan PK (InnoDB) vs heap terpisah dari indeks (PostgreSQL)",
              "lapisan connection pooler ringan yang menyalurkan ribuan koneksi aplikasi ke puluhan koneksi DB nyata",
              "pengiriman catatan WAL secara kontinyu dari Primary ke Replica",
              "latihan berkala memindahkan trafik ke region cadangan agar prosedur darurat teruji nyata"
            ],
            "a": 3,
            "explain": "Automated Failover Drill berperan untuk latihan berkala memindahkan trafik ke region cadangan agar prosedur darurat teruji nyata."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Cross-Region Encrypted Backups` dalam topik Multi-Region & Disaster Recovery DB (Database)?",
            "options": [
              "menyimpan salinan cadangan di wilayah terpisah untuk melindungi dari bencana tingkat region",
              "mengarahkan pembacaan segera setelah mutasi tetap ke Primary agar pengguna melihat data terbarunya",
              "syarat menyertakan kolom partisi pada kunci unik agar keunikan terjamin lintas partisi",
              "proses latar belakang otomatis yang membersihkan dead tuples dan memperbarui statistik planner"
            ],
            "a": 0,
            "explain": "Cross-Region Encrypted Backups berperan untuk menyimpan salinan cadangan di wilayah terpisah untuk melindungi dari bencana tingkat region."
          }
        ]
      },
      {
        "id": "db-29",
        "level": "Advance",
        "title": "Zero-Downtime Migration & Schema Evolution",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Database (Zero-Downtime Migration & Schema Evolution), konsep atau sintaks yang berfungsi untuk menulis ke skema lama dan baru bersamaan selama proses pemindahan data antar tabel atau engine adalah",
            "options": [
              "CDC (Change Data Capture)",
              "CQRS Pattern",
              "Automated Failover Drill",
              "Dual-Write Migration"
            ],
            "a": 3,
            "explain": "Dual-Write Migration digunakan untuk menulis ke skema lama dan baru bersamaan selama proses pemindahan data antar tabel atau engine."
          },
          {
            "type": "mc",
            "q": "Pada Database (Zero-Downtime Migration & Schema Evolution), konsep atau sintaks yang berfungsi untuk mengisi nilai kolom baru per 1.000 baris dengan jeda agar tidak mengunci tabel dan memicu replication lag adalah",
            "options": [
              "Backfill Bertahap (Chunked)",
              "Geo-Partitioning (Data Residency)",
              "Backward-Compatible Schema",
              "ACID + MVCC + Pooling"
            ],
            "a": 0,
            "explain": "Backfill Bertahap (Chunked) digunakan untuk mengisi nilai kolom baru per 1.000 baris dengan jeda agar tidak mengunci tabel dan memicu replication lag."
          },
          {
            "type": "mc",
            "q": "Pada Database (Zero-Downtime Migration & Schema Evolution), konsep atau sintaks yang berfungsi untuk menetapkan lock_timeout pendek saat ALTER TABLE agar tidak mengantrekan seluruh trafik aplikasi adalah",
            "options": [
              "Normalisasi 3NF + Indeks Tepat",
              "Lock Timeout Guard",
              "Schema Database",
              "ON DELETE CASCADE / RESTRICT"
            ],
            "a": 1,
            "explain": "Lock Timeout Guard digunakan untuk menetapkan lock_timeout pendek saat ALTER TABLE agar tidak mengantrekan seluruh trafik aplikasi."
          },
          {
            "type": "mc",
            "q": "Pada Database (Zero-Downtime Migration & Schema Evolution), konsep atau sintaks yang berfungsi untuk membandingkan hasil baca database baru dengan lama secara senyap sebelum memindahkan trafik adalah",
            "options": [
              "Referential Integrity",
              "Junction / Pivot Table",
              "Shadow Read Verification",
              "TIMESTAMPTZ (UTC)"
            ],
            "a": 2,
            "explain": "Shadow Read Verification digunakan untuk membandingkan hasil baca database baru dengan lama secara senyap sebelum memindahkan trafik."
          },
          {
            "type": "mc",
            "q": "Pada Database (Zero-Downtime Migration & Schema Evolution), konsep atau sintaks yang berfungsi untuk memastikan versi aplikasi lama dan baru dapat berjalan bersamaan pada skema yang sama saat rolling deploy adalah",
            "options": [
              "VARCHAR vs TEXT",
              "DEFAULT Value",
              "Snapshot Harga di order_items",
              "Backward-Compatible Schema"
            ],
            "a": 3,
            "explain": "Backward-Compatible Schema digunakan untuk memastikan versi aplikasi lama dan baru dapat berjalan bersamaan pada skema yang sama saat rolling deploy."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Dual-Write Migration` dalam topik Zero-Downtime Migration & Schema Evolution (Database)?",
            "options": [
              "mencegah tumpang tindih rentang jadwal pemesanan ruang atau kamar di PostgreSQL",
              "satuan baca-tulis terkecil yang dipindahkan database antara disk dan memori",
              "setiap koneksi langsung memakan proses/RAM server sehingga ratusan serverless function bisa melumpuhkan DB",
              "menulis ke skema lama dan baru bersamaan selama proses pemindahan data antar tabel atau engine"
            ],
            "a": 3,
            "explain": "Dual-Write Migration berperan untuk menulis ke skema lama dan baru bersamaan selama proses pemindahan data antar tabel atau engine."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Backfill Bertahap (Chunked)` dalam topik Zero-Downtime Migration & Schema Evolution (Database)?",
            "options": [
              "mengisi nilai kolom baru per 1.000 baris dengan jeda agar tidak mengunci tabel dan memicu replication lag",
              "penumpukan ruang kosong pada indeks akibat banyak UPDATE/DELETE yang perlu perawatan berkala",
              "jeda singkat (milidetik–detik) sebelum perubahan di Primary muncul pada Read Replica",
              "menghapus data log lama seketika lewat DROP TABLE partisi tanpa memicu beban VACUUM"
            ],
            "a": 0,
            "explain": "Backfill Bertahap (Chunked) berperan untuk mengisi nilai kolom baru per 1.000 baris dengan jeda agar tidak mengunci tabel dan memicu replication lag."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Lock Timeout Guard` dalam topik Zero-Downtime Migration & Schema Evolution (Database)?",
            "options": [
              "membagi baris berdasarkan wilayah/tenant (List) atau sebaran merata hash ID (Hash)",
              "menetapkan lock_timeout pendek saat ALTER TABLE agar tidak mengantrekan seluruh trafik aplikasi",
              "beralih ke mesin pencari khusus saat butuh facet kompleks, sinonim kaya, dan skala sangat besar",
              "menulis data ke cache dan database bersamaan agar cache selalu segar"
            ],
            "a": 1,
            "explain": "Lock Timeout Guard berperan untuk menetapkan lock_timeout pendek saat ALTER TABLE agar tidak mengantrekan seluruh trafik aplikasi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Shadow Read Verification` dalam topik Zero-Downtime Migration & Schema Evolution (Database)?",
            "options": [
              "aplikasi cek Redis dulu; jika miss baru baca DB lalu simpan hasilnya ke cache dengan TTL",
              "munculnya baris baru yang memenuhi kondisi WHERE saat query diulang dalam transaksi sama",
              "membandingkan hasil baca database baru dengan lama secara senyap sebelum memindahkan trafik",
              "menerima duplikasi terkendali hanya setelah profil query membuktikan JOIN menjadi bottleneck"
            ],
            "a": 2,
            "explain": "Shadow Read Verification berperan untuk membandingkan hasil baca database baru dengan lama secara senyap sebelum memindahkan trafik."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Backward-Compatible Schema` dalam topik Zero-Downtime Migration & Schema Evolution (Database)?",
            "options": [
              "menghapus indeks (a) bila indeks komposit (a, b) sudah ada dan melayaninya",
              "saat terjadi partisi jaringan (P), sistem terdistribusi harus memilih antara Consistency (C) atau Availability (A)",
              "menyimpan data per kolom sehingga kompresi sangat tinggi dan agregasi SUM/AVG super cepat",
              "memastikan versi aplikasi lama dan baru dapat berjalan bersamaan pada skema yang sama saat rolling deploy"
            ],
            "a": 3,
            "explain": "Backward-Compatible Schema berperan untuk memastikan versi aplikasi lama dan baru dapat berjalan bersamaan pada skema yang sama saat rolling deploy."
          }
        ]
      },
      {
        "id": "db-30",
        "level": "Advance",
        "title": "Tuning Performa & Kapasitas Produksi",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Database (Tuning Performa & Kapasitas Produksi), konsep atau sintaks yang berfungsi untuk memastikan kapasitas baca-tulis NVMe/SSD mencukupi beban puncak transaksi dan checkpoint adalah",
            "options": [
              "Entitas & Atribut",
              "Composite Primary Key",
              "IOPS & Throughput Disk",
              "ERD (Entity Relationship Diagram)"
            ],
            "a": 2,
            "explain": "IOPS & Throughput Disk digunakan untuk memastikan kapasitas baca-tulis NVMe/SSD mencukupi beban puncak transaksi dan checkpoint."
          },
          {
            "type": "mc",
            "q": "Pada Database (Tuning Performa & Kapasitas Produksi), konsep atau sintaks yang berfungsi untuk masalah klasik ORM menjalankan 1 query induk lalu N query terpisah dalam loop — diatasi dengan JOIN/IN adalah",
            "options": [
              "Orphan Record",
              "DECIMAL / NUMERIC untuk Uang",
              "CHECK Constraint",
              "Query N+1 Problem"
            ],
            "a": 3,
            "explain": "Query N+1 Problem digunakan untuk masalah klasik ORM menjalankan 1 query induk lalu N query terpisah dalam loop — diatasi dengan JOIN/IN."
          },
          {
            "type": "mc",
            "q": "Pada Database (Tuning Performa & Kapasitas Produksi), konsep atau sintaks yang berfungsi untuk mengatur memori sortir agar ORDER BY/Hash Join berlangsung di RAM, bukan meluber ke disk adalah",
            "options": [
              "Work Mem & Sort Spill",
              "UNIQUE Constraint",
              "Primary Key Auto-Index",
              "RDBMS (PostgreSQL/MySQL)"
            ],
            "a": 0,
            "explain": "Work Mem & Sort Spill digunakan untuk mengatur memori sortir agar ORDER BY/Hash Join berlangsung di RAM, bukan meluber ke disk."
          },
          {
            "type": "mc",
            "q": "Pada Database (Tuning Performa & Kapasitas Produksi), konsep atau sintaks yang berfungsi untuk memantau persentase pemakaian koneksi aktif guna mencegah error \"too many connections\" adalah",
            "options": [
              "Idempotency Key Table",
              "Connection Saturation Alert",
              "Point-in-Time Recovery (PITR)",
              "Kapan Berhenti di 3NF/BCNF"
            ],
            "a": 1,
            "explain": "Connection Saturation Alert digunakan untuk memantau persentase pemakaian koneksi aktif guna mencegah error \"too many connections\"."
          },
          {
            "type": "mc",
            "q": "Pada Database (Tuning Performa & Kapasitas Produksi), konsep atau sintaks yang berfungsi untuk memproyeksikan pertumbuhan ukuran tabel dan indeks 6–12 bulan ke depan berdasarkan tren trafik adalah",
            "options": [
              "Functional Dependency",
              "Deferrable Constraint",
              "Capacity Planning",
              "Hash Index"
            ],
            "a": 2,
            "explain": "Capacity Planning digunakan untuk memproyeksikan pertumbuhan ukuran tabel dan indeks 6–12 bulan ke depan berdasarkan tren trafik."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `IOPS & Throughput Disk` dalam topik Tuning Performa & Kapasitas Produksi (Database)?",
            "options": [
              "mengurutkan hasil pencarian berdasarkan kecocokan judul dan frekuensi kata kunci",
              "persentase pembacaan dari RAM buffer pool (target produksi sehat > 99%)",
              "memastikan kapasitas baca-tulis NVMe/SSD mencukupi beban puncak transaksi dan checkpoint",
              "membaca baris yang sama dua kali dalam satu transaksi namun nilainya berubah di tengah jalan"
            ],
            "a": 2,
            "explain": "IOPS & Throughput Disk berperan untuk memastikan kapasitas baca-tulis NVMe/SSD mencukupi beban puncak transaksi dan checkpoint."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Query N+1 Problem` dalam topik Tuning Performa & Kapasitas Produksi (Database)?",
            "options": [
              "anomali membaca data dari transaksi lain yang belum di-COMMIT dan bisa saja di-ROLLBACK",
              "menghapus indeks yang nol kali dipakai di produksi agar kecepatan tulis dan ruang disk meningkat",
              "middleware dan ekstensi yang mengotomatiskan sharding untuk MySQL dan PostgreSQL",
              "masalah klasik ORM menjalankan 1 query induk lalu N query terpisah dalam loop — diatasi dengan JOIN/IN"
            ],
            "a": 3,
            "explain": "Query N+1 Problem berperan untuk masalah klasik ORM menjalankan 1 query induk lalu N query terpisah dalam loop — diatasi dengan JOIN/IN."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Work Mem & Sort Spill` dalam topik Tuning Performa & Kapasitas Produksi (Database)?",
            "options": [
              "mengatur memori sortir agar ORDER BY/Hash Join berlangsung di RAM, bukan meluber ke disk",
              "meminimalkan pemindahan data ketika jumlah node shard ditambah atau dikurangi",
              "dioptimalkan untuk ribuan transaksi baca/tulis singkat harian seperti e-commerce (row-oriented)",
              "indeks Approximate Nearest Neighbor (ANN) yang mempercepat pencarian kemiripan jutaan vektor"
            ],
            "a": 0,
            "explain": "Work Mem & Sort Spill berperan untuk mengatur memori sortir agar ORDER BY/Hash Join berlangsung di RAM, bukan meluber ke disk."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Connection Saturation Alert` dalam topik Tuning Performa & Kapasitas Produksi (Database)?",
            "options": [
              "metrik matematis untuk mengukur kedekatan makna antara dua vektor embedding",
              "memantau persentase pemakaian koneksi aktif guna mencegah error \"too many connections\"",
              "menghapus atau memampatkan data sensor lama sesuai aturan usia penyimpanan",
              "menulis ke skema lama dan baru bersamaan selama proses pemindahan data antar tabel atau engine"
            ],
            "a": 1,
            "explain": "Connection Saturation Alert berperan untuk memantau persentase pemakaian koneksi aktif guna mencegah error \"too many connections\"."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Capacity Planning` dalam topik Tuning Performa & Kapasitas Produksi (Database)?",
            "options": [
              "menyimpan salinan cadangan di wilayah terpisah untuk melindungi dari bencana tingkat region",
              "masalah klasik ORM menjalankan 1 query induk lalu N query terpisah dalam loop — diatasi dengan JOIN/IN",
              "memproyeksikan pertumbuhan ukuran tabel dan indeks 6–12 bulan ke depan berdasarkan tren trafik",
              "strategi keandalan, pemulihan bencana, dan skalabilitas data jangka panjang"
            ],
            "a": 2,
            "explain": "Capacity Planning berperan untuk memproyeksikan pertumbuhan ukuran tabel dan indeks 6–12 bulan ke depan berdasarkan tren trafik."
          }
        ]
      },
      {
        "id": "db-31",
        "level": "Advance",
        "title": "Master Review Database",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Database (Master Review Database), konsep atau sintaks yang berfungsi untuk fondasi desain tabel bebas anomali dengan pembacaan tetap kencang adalah",
            "options": [
              "Trade-off Read vs Write",
              "Normalisasi 3NF + Indeks Tepat",
              "Soft Delete vs Hard Delete",
              "Logical Backup (pg_dump/mysqldump)"
            ],
            "a": 1,
            "explain": "Normalisasi 3NF + Indeks Tepat digunakan untuk fondasi desain tabel bebas anomali dengan pembacaan tetap kencang."
          },
          {
            "type": "mc",
            "q": "Pada Database (Master Review Database), konsep atau sintaks yang berfungsi untuk menjamin konsistensi transaksi finansial di bawah ribuan koneksi bersamaan adalah",
            "options": [
              "Polyglot Persistence",
              "Anomali Insert & Delete",
              "ACID + MVCC + Pooling",
              "Collation & Encoding (UTF-8)"
            ],
            "a": 2,
            "explain": "ACID + MVCC + Pooling digunakan untuk menjamin konsistensi transaksi finansial di bawah ribuan koneksi bersamaan."
          },
          {
            "type": "mc",
            "q": "Pada Database (Master Review Database), konsep atau sintaks yang berfungsi untuk pendekatan berbasis data untuk mengoptimalkan query produksi yang benar-benar lambat adalah",
            "options": [
              "Generated / Computed Column",
              "InnoDB vs PostgreSQL Heap",
              "PgBouncer / ProxySQL",
              "EXPLAIN ANALYZE + pg_stat_statements"
            ],
            "a": 3,
            "explain": "EXPLAIN ANALYZE + pg_stat_statements digunakan untuk pendekatan berbasis data untuk mengoptimalkan query produksi yang benar-benar lambat."
          },
          {
            "type": "mc",
            "q": "Pada Database (Master Review Database), konsep atau sintaks yang berfungsi untuk strategi keandalan, pemulihan bencana, dan skalabilitas data jangka panjang adalah",
            "options": [
              "PITR + Read Replica + Partitioning",
              "Biaya Koneksi Database",
              "Read-Your-Own-Writes",
              "Partition Key di Primary Key"
            ],
            "a": 0,
            "explain": "PITR + Read Replica + Partitioning digunakan untuk strategi keandalan, pemulihan bencana, dan skalabilitas data jangka panjang."
          },
          {
            "type": "mc",
            "q": "Pada Database (Master Review Database), konsep atau sintaks yang berfungsi untuk mengubah struktur tabel produksi besar tanpa menghentikan layanan pengguna adalah",
            "options": [
              "Drop Old Partition O(1)",
              "Zero-Downtime Expand-Contract",
              "Dead Tuples (MVCC)",
              "Cache Invalidation"
            ],
            "a": 1,
            "explain": "Zero-Downtime Expand-Contract digunakan untuk mengubah struktur tabel produksi besar tanpa menghentikan layanan pengguna."
          }
        ]
      }
    ]
  },
  {
    "id": "api",
    "name": "API",
    "icon": "🔌",
    "color": "#ff6b6b",
    "desc": "Komunikasi antar aplikasi",
    "lessons": [
      {
        "id": "api-1",
        "level": "Dasar",
        "title": "Konsep Dasar",
        "exercises": [
          {
            "type": "mc",
            "q": "API adalah:",
            "options": [
              "Antarmuka yang memungkinkan dua aplikasi saling berkomunikasi",
              "Sebuah bahasa pemrograman",
              "Tipe database",
              "Aplikasi untuk menulis kode"
            ],
            "a": 0,
            "explain": "API = kontrak cara saling memanggil antar software."
          },
          {
            "type": "fill",
            "q": "Format data paling umum dipakai API modern:",
            "code": "Content-Type: application/___",
            "accept": [
              "json"
            ],
            "explain": "JSON ringan dan mudah diparse."
          },
          {
            "type": "fill",
            "q": "Lengkapi istilah untuk alamat spesifik tempat resource dilayani:",
            "code": "GET /api/users/42 → ___",
            "accept": [
              "endpoint"
            ],
            "explain": "Endpoint = URL layanan API."
          },
          {
            "type": "arrange",
            "q": "Alur request API yang benar:",
            "blocks": [
              "Kirim request",
              "Server proses",
              "Server kirim response",
              "Client terima & tampilkan"
            ],
            "explain": "Client → request → server → response → client."
          },
          {
            "type": "mc",
            "q": "Client pada konteks API adalah:",
            "options": [
              "Pihak yang mengirim request",
              "Server database",
              "Kabel jaringan",
              "Tipe JSON"
            ],
            "a": 0,
            "explain": "Client meminta; server melayani."
          },
          {
            "type": "mc",
            "q": "Pada API (Konsep Dasar), konsep atau sintaks yang berfungsi untuk pemisahan peminta data (browser/mobile) dari penyedia layanan backend lewat protokol jaringan adalah",
            "options": [
              "Access-Control-Allow-Origin",
              "Max Limit Cap",
              "OpenAPI Specification (YAML/JSON)",
              "Client-Server Architecture"
            ],
            "a": 3,
            "explain": "Client-Server Architecture digunakan untuk pemisahan peminta data (browser/mobile) dari penyedia layanan backend lewat protokol jaringan."
          },
          {
            "type": "mc",
            "q": "Pada API (Konsep Dasar), konsep atau sintaks yang berfungsi untuk alamat spesifik sumber daya pada server seperti https://api.contoh.com/v1/users adalah",
            "options": [
              "Endpoint & Base URL",
              "Request ID di Error",
              "304 Not Modified",
              "Accept-Encoding: br, gzip"
            ],
            "a": 0,
            "explain": "Endpoint & Base URL digunakan untuk alamat spesifik sumber daya pada server seperti https://api.contoh.com/v1/users."
          },
          {
            "type": "mc",
            "q": "Pada API (Konsep Dasar), konsep atau sintaks yang berfungsi untuk format pertukaran data teks ringan berbasis pasangan kunci-nilai yang didukung semua bahasa adalah",
            "options": [
              "multipart/form-data",
              "JSON Payload",
              "Token Revocation",
              "Sliding Window Counter"
            ],
            "a": 1,
            "explain": "JSON Payload digunakan untuk format pertukaran data teks ringan berbasis pasangan kunci-nilai yang didukung semua bahasa."
          },
          {
            "type": "mc",
            "q": "Pada API (Konsep Dasar), konsep atau sintaks yang berfungsi untuk kesepakatan format request, respons, dan kode galat antara tim frontend dan backend adalah",
            "options": [
              "Token Bucket Algorithm",
              "Fast 2xx Acknowledge",
              "API Contract",
              "Stale-While-Revalidate HTTP"
            ],
            "a": 2,
            "explain": "API Contract digunakan untuk kesepakatan format request, respons, dan kode galat antara tim frontend dan backend."
          },
          {
            "type": "mc",
            "q": "Pada API (Konsep Dasar), konsep atau sintaks yang berfungsi untuk setiap permintaan membawa seluruh informasi konteks dan autentikasi yang dibutuhkan server adalah",
            "options": [
              "Vary Header",
              "Presigned URL Direct Upload",
              "Contract Testing (Pact/OpenAPI)",
              "Stateless Request"
            ],
            "a": 3,
            "explain": "Stateless Request digunakan untuk setiap permintaan membawa seluruh informasi konteks dan autentikasi yang dibutuhkan server."
          }
        ]
      },
      {
        "id": "api-2",
        "level": "Dasar",
        "title": "HTTP Method",
        "exercises": [
          {
            "type": "mc",
            "q": "Method untuk MENGAMBIL data tanpa mengubahnya:",
            "options": [
              "GET",
              "POST",
              "DELETE",
              "PATCH"
            ],
            "a": 0,
            "explain": "GET idempoten dan aman — hanya baca."
          },
          {
            "type": "mc",
            "q": "Method untuk MEMBUAT data baru:",
            "options": [
              "GET",
              "POST",
              "DELETE",
              "HEAD"
            ],
            "a": 1,
            "explain": "POST = kirim/create data, biasanya di koleksi (POST /users)."
          },
          {
            "type": "fill",
            "q": "Method untuk MENGUBAH SELURUH data user id 5:",
            "code": "___ /users/5",
            "accept": [
              "put"
            ],
            "explain": "PUT = replace penuh resource."
          },
          {
            "type": "mc",
            "q": "PATCH bedanya dengan PUT:",
            "options": [
              "Sama saja",
              "PATCH ubah sebagian field saja",
              "PATCH hanya untuk hapus",
              "PUT wajib kirim semua field kecuali satu"
            ],
            "a": 1,
            "explain": "PATCH = perubahan parsial, PUT = penggantian penuh."
          },
          {
            "type": "fill",
            "q": "Method untuk menghapus resource:",
            "code": "___ /users/5",
            "accept": [
              "delete"
            ],
            "explain": "DELETE menghapus resource di URL itu."
          },
          {
            "type": "mc",
            "q": "Pada API (HTTP Method), konsep atau sintaks yang berfungsi untuk metode yang hanya membaca data dan tidak boleh mengubah state di server adalah",
            "options": [
              "Cookie HttpOnly + SameSite",
              "JWKS Public Key Verification",
              "Safe Method (GET/HEAD)",
              "HMAC Signature Verification"
            ],
            "a": 2,
            "explain": "Safe Method (GET/HEAD) digunakan untuk metode yang hanya membaca data dan tidak boleh mengubah state di server."
          },
          {
            "type": "mc",
            "q": "Pada API (HTTP Method), konsep atau sintaks yang berfungsi untuk metode yang menghasilkan state akhir sama meski dipanggil berulang kali adalah",
            "options": [
              "Webhook Push Model",
              "Cache-Control: no-store",
              "Breaking Change Policy",
              "Idempotent Method (PUT/DELETE)"
            ],
            "a": 3,
            "explain": "Idempotent Method (PUT/DELETE) digunakan untuk metode yang menghasilkan state akhir sama meski dipanggil berulang kali."
          },
          {
            "type": "mc",
            "q": "Pada API (HTTP Method), konsep atau sintaks yang berfungsi untuk POST membuat data baru, PUT mengganti utuh, dan PATCH mengubah sebagian field saja adalah",
            "options": [
              "POST vs PUT vs PATCH",
              "Expand-Contract API",
              "Integration Test HTTP",
              "mTLS (Mutual TLS)"
            ],
            "a": 0,
            "explain": "POST vs PUT vs PATCH digunakan untuk POST membuat data baru, PUT mengganti utuh, dan PATCH mengubah sebagian field saja."
          },
          {
            "type": "mc",
            "q": "Pada API (HTTP Method), konsep atau sintaks yang berfungsi untuk metode yang dipakai browser mengecek izin CORS sebelum mengirim request lintas origin adalah",
            "options": [
              "RBAC vs ABAC",
              "OPTIONS Preflight",
              "Consistent Naming & Timestamps",
              "API Gateway"
            ],
            "a": 1,
            "explain": "OPTIONS Preflight digunakan untuk metode yang dipakai browser mengecek izin CORS sebelum mengirim request lintas origin."
          },
          {
            "type": "mc",
            "q": "Pada API (HTTP Method), konsep atau sintaks yang berfungsi untuk meminta hanya header respons tanpa body untuk mengecek ketersediaan atau ukuran file adalah",
            "options": [
              "Pemilihan Protokol Tepat",
              "Half-Open State",
              "HEAD Method",
              "PII Redaction di Logs"
            ],
            "a": 2,
            "explain": "HEAD Method digunakan untuk meminta hanya header respons tanpa body untuk mengecek ketersediaan atau ukuran file."
          }
        ]
      },
      {
        "id": "api-3",
        "level": "Dasar",
        "title": "URL, Query Params & Path Params",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada API (URL, Query Params & Path Params), konsep atau sintaks yang berfungsi untuk mengidentifikasi satu sumber daya spesifik di dalam jalur URL adalah",
            "options": [
              "HTTP Range Requests (206)",
              "Path Parameter (/users/:id)",
              "BOLA / IDOR Prevention",
              "Payload Size & Field Selection"
            ],
            "a": 1,
            "explain": "Path Parameter (/users/:id) digunakan untuk mengidentifikasi satu sumber daya spesifik di dalam jalur URL."
          },
          {
            "type": "mc",
            "q": "Pada API (URL, Query Params & Path Params), konsep atau sintaks yang berfungsi untuk mengatur penyaringan, pengurutan, dan paginasi pada koleksi data adalah",
            "options": [
              "Graceful Timeout & Retries",
              "GraphQL N+1 & DataLoader",
              "Query Parameter (?page=2&limit=10)",
              "Circuit Breaker Pattern"
            ],
            "a": 2,
            "explain": "Query Parameter (?page=2&limit=10) digunakan untuk mengatur penyaringan, pengurutan, dan paginasi pada koleksi data."
          },
          {
            "type": "mc",
            "q": "Pada API (URL, Query Params & Path Params), konsep atau sintaks yang berfungsi untuk mengamankan karakter khusus seperti spasi dan & di dalam nilai parameter query adalah",
            "options": [
              "DDoS & WAF Layer",
              "RED Metrics",
              "SSRF (Server-Side Request Forgery)",
              "URL Encoding (encodeURIComponent)"
            ],
            "a": 3,
            "explain": "URL Encoding (encodeURIComponent) digunakan untuk mengamankan karakter khusus seperti spasi dan & di dalam nilai parameter query."
          },
          {
            "type": "mc",
            "q": "Pada API (URL, Query Params & Path Params), konsep atau sintaks yang berfungsi untuk menyatakan kepemilikan hierarkis seperti /projects/5/tasks adalah",
            "options": [
              "Nested Resource Path",
              "Unrestricted Resource Consumption (API4)",
              "Typed Client SDK",
              "Database Read/Write Splitting"
            ],
            "a": 0,
            "explain": "Nested Resource Path digunakan untuk menyatakan kepemilikan hierarkis seperti /projects/5/tasks."
          },
          {
            "type": "mc",
            "q": "Pada API (URL, Query Params & Path Params), konsep atau sintaks yang berfungsi untuk memakai kata benda jamak huruf kecil (/products) agar endpoint intuitif adalah",
            "options": [
              "Async Write Queue",
              "Konsistensi Penamaan Plural",
              "Caching ETag + Cursor Pagination",
              "Safe Method (GET/HEAD)"
            ],
            "a": 1,
            "explain": "Konsistensi Penamaan Plural digunakan untuk memakai kata benda jamak huruf kecil (/products) agar endpoint intuitif."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Path Parameter (/users/:id)` dalam topik URL, Query Params & Path Params (API)?",
            "options": [
              "menandakan permintaan berhasil (200) atau sumber daya baru berhasil dibuat (201)",
              "mengidentifikasi satu sumber daya spesifik di dalam jalur URL",
              "opsi fetch untuk menyertakan cookie HttpOnly pada permintaan lintas origin (butuh origin eksplisit, bukan *)",
              "menyertakan nextCursor atau totalPages agar UI tahu kapan tombol \"Muat Lagi\" disembunyikan"
            ],
            "a": 1,
            "explain": "Path Parameter (/users/:id) berperan untuk mengidentifikasi satu sumber daya spesifik di dalam jalur URL."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Query Parameter (?page=2&limit=10)` dalam topik URL, Query Params & Path Params (API)?",
            "options": [
              "membatasi nilai limit maksimum (mis. 100) agar klien tidak meminta jutaan baris sekaligus",
              "standar deskripsi kontrak endpoint, skema body, autentikasi, dan contoh respons API",
              "mengatur penyaringan, pengurutan, dan paginasi pada koleksi data",
              "menandakan bentrok state seperti mendaftar email yang sudah dipakai atau konflik versi edit"
            ],
            "a": 2,
            "explain": "Query Parameter (?page=2&limit=10) berperan untuk mengatur penyaringan, pengurutan, dan paginasi pada koleksi data."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `URL Encoding (encodeURIComponent)` dalam topik URL, Query Params & Path Params (API)?",
            "options": [
              "memberi tahu klien untuk memakai salinan cache lokal karena ETag belum berubah",
              "memberi tahu server bahwa klien mendukung kompresi respons agar transfer lebih cepat",
              "alur otorisasi paling aman untuk aplikasi web SPA dan mobile modern",
              "mengamankan karakter khusus seperti spasi dan & di dalam nilai parameter query"
            ],
            "a": 3,
            "explain": "URL Encoding (encodeURIComponent) berperan untuk mengamankan karakter khusus seperti spasi dan & di dalam nilai parameter query."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Nested Resource Path` dalam topik URL, Query Params & Path Params (API)?",
            "options": [
              "menyatakan kepemilikan hierarkis seperti /projects/5/tasks",
              "mekanisme daftar blokir atau rotasi refresh token untuk mencabut akses saat user logout/diretas",
              "menghitung permintaan akurat lintas batas menit tanpa celah lonjakan di pergantian jendela",
              "mengulang pengiriman webhook gagal dengan jeda makin panjang (1m, 5m, 30m)"
            ],
            "a": 0,
            "explain": "Nested Resource Path berperan untuk menyatakan kepemilikan hierarkis seperti /projects/5/tasks."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Konsistensi Penamaan Plural` dalam topik URL, Query Params & Path Params (API)?",
            "options": [
              "segera membalas 200 OK lalu memproses payload di antrean latar belakang agar pengirim tidak timeout",
              "memakai kata benda jamak huruf kecil (/products) agar endpoint intuitif",
              "menyajikan respons cache instan sambil menyegarkan salinan baru di belakang layar",
              "memeriksa isi byte awal berkas alih-alih percaya ekstensi nama file demi keamanan"
            ],
            "a": 1,
            "explain": "Konsistensi Penamaan Plural berperan untuk memakai kata benda jamak huruf kecil (/products) agar endpoint intuitif."
          }
        ]
      },
      {
        "id": "api-4",
        "level": "Dasar",
        "title": "JSON & Serialisasi Data",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada API (JSON & Serialisasi Data), konsep atau sintaks yang berfungsi untuk mengonversi teks JSON menjadi objek JavaScript dan sebaliknya adalah",
            "options": [
              "JSON.parse() & JSON.stringify()",
              "Fallback Cached Response",
              "Mass Assignment (API3)",
              "Backpressure & Heartbeat"
            ],
            "a": 0,
            "explain": "JSON.parse() & JSON.stringify() digunakan untuk mengonversi teks JSON menjadi objek JavaScript dan sebaliknya."
          },
          {
            "type": "mc",
            "q": "Pada API (JSON & Serialisasi Data), konsep atau sintaks yang berfungsi untuk format standar internasional tanggal/waktu (2026-12-04T02:00:00Z) pada payload API adalah",
            "options": [
              "Pub/Sub Backplane (Redis)",
              "ISO 8601 Timestamp",
              "Edge Caching API Read",
              "Idempotency + Circuit Breaker"
            ],
            "a": 1,
            "explain": "ISO 8601 Timestamp digunakan untuk format standar internasional tanggal/waktu (2026-12-04T02:00:00Z) pada payload API."
          },
          {
            "type": "mc",
            "q": "Pada API (JSON & Serialisasi Data), konsep atau sintaks yang berfungsi untuk pilihan membungkus data dengan metadata { data, meta } atau langsung mengembalikan objek adalah",
            "options": [
              "Auth Aman + Anti-BOLA + Rate Limit",
              "API Contract",
              "Envelope vs Direct Payload",
              "Path Parameter (/users/:id)"
            ],
            "a": 2,
            "explain": "Envelope vs Direct Payload digunakan untuk pilihan membungkus data dengan metadata { data, meta } atau langsung mengembalikan objek."
          },
          {
            "type": "mc",
            "q": "Pada API (JSON & Serialisasi Data), konsep atau sintaks yang berfungsi untuk kesepakatan apakah properti kosong dikirim bernilai null atau dihilangkan dari JSON adalah",
            "options": [
              "HEAD Method",
              "ISO 8601 Timestamp",
              "Error Handling !res.ok",
              "Null vs Omitted Field"
            ],
            "a": 3,
            "explain": "Null vs Omitted Field digunakan untuk kesepakatan apakah properti kosong dikirim bernilai null atau dihilangkan dari JSON."
          },
          {
            "type": "mc",
            "q": "Pada API (JSON & Serialisasi Data), konsep atau sintaks yang berfungsi untuk memeriksa tipe dan batasan body JSON masuk sebelum diproses oleh logika bisnis adalah",
            "options": [
              "Validasi Skema (Zod/Joi)",
              "Content-Type: application/json",
              "429 Too Many Requests & 503",
              "Cursor Pagination (?after=cursor)"
            ],
            "a": 0,
            "explain": "Validasi Skema (Zod/Joi) digunakan untuk memeriksa tipe dan batasan body JSON masuk sebelum diproses oleh logika bisnis."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode API berikut agar dapat mengonversi teks JSON menjadi objek JavaScript dan sebaliknya:",
            "code": "const obj = JSON.___(teks);",
            "accept": [
              "parse"
            ],
            "explain": "Gunakan parse untuk mengonversi teks JSON menjadi objek JavaScript dan sebaliknya."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `ISO 8601 Timestamp` dalam topik JSON & Serialisasi Data (API)?",
            "options": [
              "memverifikasi tanda tangan JWT menggunakan kunci publik penyedia identitas secara otomatis",
              "format standar internasional tanggal/waktu (2026-12-04T02:00:00Z) pada payload API",
              "memeriksa tanda tangan kriptografis header webhook agar payload tidak bisa dipalsukan penyerang",
              "memberi tahu CDN memisahkan salinan cache berdasarkan header tertentu seperti Accept-Language"
            ],
            "a": 1,
            "explain": "ISO 8601 Timestamp berperan untuk format standar internasional tanggal/waktu (2026-12-04T02:00:00Z) pada payload API."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Envelope vs Direct Payload` dalam topik JSON & Serialisasi Data (API)?",
            "options": [
              "melarang penyimpanan respons sensitif (seperti saldo bank/token) di cache mana pun",
              "mengubah struktur wajib atau makna status code hanya pada versi mayor baru",
              "pilihan membungkus data dengan metadata { data, meta } atau langsung mengembalikan objek",
              "meniru respons layanan pihak ketiga secara deterministik agar pengujian cepat dan offline"
            ],
            "a": 2,
            "explain": "Envelope vs Direct Payload berperan untuk pilihan membungkus data dengan metadata { data, meta } atau langsung mengembalikan objek."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Null vs Omitted Field` dalam topik JSON & Serialisasi Data (API)?",
            "options": [
              "menguji siklus penuh routing, middleware, validasi, dan database memakai Supertest atau fetch lokal",
              "autentikasi sertifikat dua arah untuk komunikasi aman antar layanan backend internal",
              "menyediakan /health dan /ready untuk orkestrator dan load balancer",
              "kesepakatan apakah properti kosong dikirim bernilai null atau dihilangkan dari JSON"
            ],
            "a": 3,
            "explain": "Null vs Omitted Field berperan untuk kesepakatan apakah properti kosong dikirim bernilai null atau dihilangkan dari JSON."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Validasi Skema (Zod/Joi)` dalam topik JSON & Serialisasi Data (API)?",
            "options": [
              "memeriksa tipe dan batasan body JSON masuk sebelum diproses oleh logika bisnis",
              "memakai satu gaya penamaan (camelCase/snake_case) dan format waktu UTC di seluruh endpoint",
              "pintu masuk tunggal yang menangani autentikasi terpusat, rate limiting, routing, dan logging",
              "memisahkan pool thread/koneksi tiap dependensi agar gangguan satu vendor tidak melumpuhkan semua fitur"
            ],
            "a": 0,
            "explain": "Validasi Skema (Zod/Joi) berperan untuk memeriksa tipe dan batasan body JSON masuk sebelum diproses oleh logika bisnis."
          }
        ]
      },
      {
        "id": "api-5",
        "level": "Dasar",
        "title": "Fetch API di JavaScript",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada API (Fetch API di JavaScript), konsep atau sintaks yang berfungsi untuk API standar browser & Node.js untuk mengirim permintaan HTTP asinkron adalah",
            "options": [
              "Endpoint & Base URL",
              "OPTIONS Preflight",
              "JSON.parse() & JSON.stringify()",
              "fetch(url, options)"
            ],
            "a": 3,
            "explain": "fetch(url, options) digunakan untuk API standar browser & Node.js untuk mengirim permintaan HTTP asinkron."
          },
          {
            "type": "mc",
            "q": "Pada API (Fetch API di JavaScript), konsep atau sintaks yang berfungsi untuk membaca dan mengurai body respons HTTP sebagai Promise objek JSON adalah",
            "options": [
              "res.json()",
              "Konsistensi Penamaan Plural",
              "401 Unauthorized vs 403 Forbidden",
              "Offset Pagination (?page=2&limit=20)"
            ],
            "a": 0,
            "explain": "res.json() digunakan untuk membaca dan mengurai body respons HTTP sebagai Promise objek JSON."
          },
          {
            "type": "mc",
            "q": "Pada API (Fetch API di JavaScript), konsep atau sintaks yang berfungsi untuk header wajib saat mengirim body JSON agar server tahu cara mem-parsing-nya adalah",
            "options": [
              "400 Bad Request & 422 Unprocessable",
              "Content-Type: application/json",
              "Proxy Backend (BFF)",
              "Machine-Readable Error Code"
            ],
            "a": 1,
            "explain": "Content-Type: application/json digunakan untuk header wajib saat mengirim body JSON agar server tahu cara mem-parsing-nya."
          },
          {
            "type": "mc",
            "q": "Pada API (Fetch API di JavaScript), konsep atau sintaks yang berfungsi untuk memeriksa kode 4xx/5xx secara eksplisit karena fetch hanya throw pada error jaringan adalah",
            "options": [
              "Problem Details (application/problem+json)",
              "Schema-First / Type Generation",
              "Error Handling !res.ok",
              "202 Accepted"
            ],
            "a": 2,
            "explain": "Error Handling !res.ok digunakan untuk memeriksa kode 4xx/5xx secara eksplisit karena fetch hanya throw pada error jaringan."
          },
          {
            "type": "mc",
            "q": "Pada API (Fetch API di JavaScript), konsep atau sintaks yang berfungsi untuk membatalkan permintaan yang terlalu lama menggantung agar UI tetap responsif adalah",
            "options": [
              "502 Bad Gateway & 504 Timeout",
              "JWT (Header.Payload.Signature)",
              "OAuth Scopes",
              "AbortSignal Timeout"
            ],
            "a": 3,
            "explain": "AbortSignal Timeout digunakan untuk membatalkan permintaan yang terlalu lama menggantung agar UI tetap responsif."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode API berikut agar dapat API standar browser & Node.js untuk mengirim permintaan HTTP asinkron:",
            "code": "const res = await ___(url, { method: \"POST\" });",
            "accept": [
              "fetch"
            ],
            "explain": "Gunakan fetch untuk API standar browser & Node.js untuk mengirim permintaan HTTP asinkron."
          },
          {
            "type": "fill",
            "q": "Lengkapi potongan kode API berikut agar dapat membaca dan mengurai body respons HTTP sebagai Promise objek JSON:",
            "code": "const data = await res.___();",
            "accept": [
              "json"
            ],
            "explain": "Gunakan json untuk membaca dan mengurai body respons HTTP sebagai Promise objek JSON."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Content-Type: application/json` dalam topik Fetch API di JavaScript (API)?",
            "options": [
              "menggabungkan banyak lookup database berulang menjadi satu batch query efisien",
              "header wajib saat mengirim body JSON agar server tahu cara mem-parsing-nya",
              "memutus sementara panggilan ke layanan eksternal yang sedang rusak agar sistem tidak ikut macet",
              "mencatat method, path, status, durasi, dan userId dalam format JSON yang mudah di-query"
            ],
            "a": 1,
            "explain": "Content-Type: application/json berperan untuk header wajib saat mengirim body JSON agar server tahu cara mem-parsing-nya."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Error Handling !res.ok` dalam topik Fetch API di JavaScript (API)?",
            "options": [
              "memantau tiga indikator utama API: Rate (RPS), Errors (% 5xx), dan Duration (latensi p95/p99)",
              "mencegah server mengambil URL internal (169.254.169.254) saat memproses tautan kiriman user",
              "memeriksa kode 4xx/5xx secara eksplisit karena fetch hanya throw pada error jaringan",
              "menyediakan pustaka klien ber-autocomplete dan retry bawaan agar integrasi mitra cepat"
            ],
            "a": 2,
            "explain": "Error Handling !res.ok berperan untuk memeriksa kode 4xx/5xx secara eksplisit karena fetch hanya throw pada error jaringan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `AbortSignal Timeout` dalam topik Fetch API di JavaScript (API)?",
            "options": [
              "menjaga stabilitas koneksi real-time dan memutus klien mati secara otomatis",
              "menerima permintaan tulis cepat ke antrean pesan lalu memprosesnya secara terkontrol di worker",
              "memberikan performa baca kencang dan stabil pada skala data besar",
              "membatalkan permintaan yang terlalu lama menggantung agar UI tetap responsif"
            ],
            "a": 3,
            "explain": "AbortSignal Timeout berperan untuk membatalkan permintaan yang terlalu lama menggantung agar UI tetap responsif."
          }
        ]
      },
      {
        "id": "api-6",
        "level": "Dasar",
        "title": "Status Code HTTP Lengkap",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada API (Status Code HTTP Lengkap), konsep atau sintaks yang berfungsi untuk menandakan permintaan berhasil (200) atau sumber daya baru berhasil dibuat (201) adalah",
            "options": [
              "credentials: \"include\"",
              "Metadata Paginasi",
              "200 OK & 201 Created",
              "Interactive Docs (Swagger/Scalar)"
            ],
            "a": 2,
            "explain": "200 OK & 201 Created digunakan untuk menandakan permintaan berhasil (200) atau sumber daya baru berhasil dibuat (201)."
          },
          {
            "type": "mc",
            "q": "Pada API (Status Code HTTP Lengkap), konsep atau sintaks yang berfungsi untuk respons sukses tanpa body, umum dipakai setelah operasi DELETE berhasil adalah",
            "options": [
              "OpenAPI Specification (YAML/JSON)",
              "409 Conflict",
              "Custom Headers & Idempotency-Key",
              "204 No Content"
            ],
            "a": 3,
            "explain": "204 No Content digunakan untuk respons sukses tanpa body, umum dipakai setelah operasi DELETE berhasil."
          },
          {
            "type": "mc",
            "q": "Pada API (Status Code HTTP Lengkap), konsep atau sintaks yang berfungsi untuk menandakan kesalahan format permintaan atau validasi input dari sisi klien adalah",
            "options": [
              "400 Bad Request & 422 Unprocessable",
              "Accept-Encoding: br, gzip",
              "OAuth 2.0 Authorization Code + PKCE",
              "Retry-After Header"
            ],
            "a": 0,
            "explain": "400 Bad Request & 422 Unprocessable digunakan untuk menandakan kesalahan format permintaan atau validasi input dari sisi klien."
          },
          {
            "type": "mc",
            "q": "Pada API (Status Code HTTP Lengkap), konsep atau sintaks yang berfungsi untuk 401 berarti belum terautentikasi (login), 403 berarti sudah login tetapi tidak punya izin adalah",
            "options": [
              "Sliding Window Counter",
              "401 Unauthorized vs 403 Forbidden",
              "Exponential Backoff Retry",
              "URI Versioning (/v1/users)"
            ],
            "a": 1,
            "explain": "401 Unauthorized vs 403 Forbidden digunakan untuk 401 berarti belum terautentikasi (login), 403 berarti sudah login tetapi tidak punya izin."
          },
          {
            "type": "mc",
            "q": "Pada API (Status Code HTTP Lengkap), konsep atau sintaks yang berfungsi untuk menandakan batas rate limit terlampaui (429) atau layanan sementara penuh/perawatan (503) adalah",
            "options": [
              "Stale-While-Revalidate HTTP",
              "MIME & Magic Bytes Validation",
              "429 Too Many Requests & 503",
              "Load Testing (k6/Artillery)"
            ],
            "a": 2,
            "explain": "429 Too Many Requests & 503 digunakan untuk menandakan batas rate limit terlampaui (429) atau layanan sementara penuh/perawatan (503)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `200 OK & 201 Created` dalam topik Status Code HTTP Lengkap (API)?",
            "options": [
              "mengarahkan 5% trafik ke layanan versi baru untuk validasi produksi berisiko rendah",
              "meneruskan ID jejak terdistribusi melintasi gateway dan seluruh microservice terkait",
              "menandakan permintaan berhasil (200) atau sumber daya baru berhasil dibuat (201)",
              "serangan yang menghabiskan CPU/RAM melalui limit terlalu besar atau query bersarang ekstrem"
            ],
            "a": 2,
            "explain": "200 OK & 201 Created berperan untuk menandakan permintaan berhasil (200) atau sumber daya baru berhasil dibuat (201)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `204 No Content` dalam topik Status Code HTTP Lengkap (API)?",
            "options": [
              "kerentanan saat body JSON langsung diteruskan ke model DB sehingga attacker bisa menyisipkan role: \"admin\"",
              "menyelaraskan pesan WebSocket lintas banyak server backend di belakang load balancer",
              "menyajikan respons publik ber-cache dari PoP edge terdekat demi TTFB sub-50ms",
              "respons sukses tanpa body, umum dipakai setelah operasi DELETE berhasil"
            ],
            "a": 3,
            "explain": "204 No Content berperan untuk respons sukses tanpa body, umum dipakai setelah operasi DELETE berhasil."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `400 Bad Request & 422 Unprocessable` dalam topik Status Code HTTP Lengkap (API)?",
            "options": [
              "menandakan kesalahan format permintaan atau validasi input dari sisi klien",
              "memudahkan developer membuat kunci uji dan melihat log permintaan mereka di portal",
              "melindungi data pengguna dari akses tak sah dan penyalahgunaan trafik",
              "kesepakatan format request, respons, dan kode galat antara tim frontend dan backend"
            ],
            "a": 0,
            "explain": "400 Bad Request & 422 Unprocessable berperan untuk menandakan kesalahan format permintaan atau validasi input dari sisi klien."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `401 Unauthorized vs 403 Forbidden` dalam topik Status Code HTTP Lengkap (API)?",
            "options": [
              "format pertukaran data teks ringan berbasis pasangan kunci-nilai yang didukung semua bahasa",
              "401 berarti belum terautentikasi (login), 403 berarti sudah login tetapi tidak punya izin",
              "meminta hanya header respons tanpa body untuk mengecek ketersediaan atau ukuran file",
              "format standar internasional tanggal/waktu (2026-12-04T02:00:00Z) pada payload API"
            ],
            "a": 1,
            "explain": "401 Unauthorized vs 403 Forbidden berperan untuk 401 berarti belum terautentikasi (login), 403 berarti sudah login tetapi tidak punya izin."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `429 Too Many Requests & 503` dalam topik Status Code HTTP Lengkap (API)?",
            "options": [
              "mengonversi teks JSON menjadi objek JavaScript dan sebaliknya",
              "header wajib saat mengirim body JSON agar server tahu cara mem-parsing-nya",
              "menandakan batas rate limit terlampaui (429) atau layanan sementara penuh/perawatan (503)",
              "paginasi stabil berkecepatan O(1) yang mencegah duplikasi/skip item pada feed real-time"
            ],
            "a": 2,
            "explain": "429 Too Many Requests & 503 berperan untuk menandakan batas rate limit terlampaui (429) atau layanan sementara penuh/perawatan (503)."
          }
        ]
      },
      {
        "id": "api-7",
        "level": "Dasar",
        "title": "CORS & Keamanan Browser",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada API (CORS & Keamanan Browser), konsep atau sintaks yang berfungsi untuk kebijakan keamanan browser yang membatasi skrip membaca respons dari domain/port berbeda adalah",
            "options": [
              "API Key Hashing",
              "Same-Origin Policy",
              "Token Bucket Algorithm",
              "Fast 2xx Acknowledge"
            ],
            "a": 1,
            "explain": "Same-Origin Policy digunakan untuk kebijakan keamanan browser yang membatasi skrip membaca respons dari domain/port berbeda."
          },
          {
            "type": "mc",
            "q": "Pada API (CORS & Keamanan Browser), konsep atau sintaks yang berfungsi untuk header respons server yang menentukan origin frontend mana yang diizinkan mengakses API adalah",
            "options": [
              "HMAC Signature Verification",
              "Vary Header",
              "Access-Control-Allow-Origin",
              "Presigned URL Direct Upload"
            ],
            "a": 2,
            "explain": "Access-Control-Allow-Origin digunakan untuk header respons server yang menentukan origin frontend mana yang diizinkan mengakses API."
          },
          {
            "type": "mc",
            "q": "Pada API (CORS & Keamanan Browser), konsep atau sintaks yang berfungsi untuk opsi fetch untuk menyertakan cookie HttpOnly pada permintaan lintas origin (butuh origin eksplisit, bukan *) adalah",
            "options": [
              "Breaking Change Policy",
              "Mocking External APIs (MSW)",
              "Short-Lived Scoped Tokens",
              "credentials: \"include\""
            ],
            "a": 3,
            "explain": "credentials: \"include\" digunakan untuk opsi fetch untuk menyertakan cookie HttpOnly pada permintaan lintas origin (butuh origin eksplisit, bukan *)."
          },
          {
            "type": "mc",
            "q": "Pada API (CORS & Keamanan Browser), konsep atau sintaks yang berfungsi untuk meng-cache hasil preflight OPTIONS di browser agar tidak mengirim dua request tiap panggilan adalah",
            "options": [
              "Access-Control-Max-Age",
              "mTLS (Mutual TLS)",
              "Health & Readiness Endpoints",
              "TLS Termination"
            ],
            "a": 0,
            "explain": "Access-Control-Max-Age digunakan untuk meng-cache hasil preflight OPTIONS di browser agar tidak mengirim dua request tiap panggilan."
          },
          {
            "type": "mc",
            "q": "Pada API (CORS & Keamanan Browser), konsep atau sintaks yang berfungsi untuk meneruskan panggilan ke API pihak ketiga lewat server sendiri guna menghindari CORS dan menyembunyikan API key adalah",
            "options": [
              "API Gateway",
              "Proxy Backend (BFF)",
              "Bulkhead Isolation",
              "SLO & Alerting Berbasis Burn Rate"
            ],
            "a": 1,
            "explain": "Proxy Backend (BFF) digunakan untuk meneruskan panggilan ke API pihak ketiga lewat server sendiri guna menghindari CORS dan menyembunyikan API key."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Same-Origin Policy` dalam topik CORS & Keamanan Browser (API)?",
            "options": [
              "menolak permintaan berprioritas rendah dengan 503 saat beban puncak demi menyelamatkan fitur inti",
              "kebijakan keamanan browser yang membatasi skrip membaca respons dari domain/port berbeda",
              "alamat spesifik sumber daya pada server seperti https://api.contoh.com/v1/users",
              "metode yang dipakai browser mengecek izin CORS sebelum mengirim request lintas origin"
            ],
            "a": 1,
            "explain": "Same-Origin Policy berperan untuk kebijakan keamanan browser yang membatasi skrip membaca respons dari domain/port berbeda."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Access-Control-Allow-Origin` dalam topik CORS & Keamanan Browser (API)?",
            "options": [
              "POST membuat data baru, PUT mengganti utuh, dan PATCH mengubah sebagian field saja",
              "memakai kata benda jamak huruf kecil (/products) agar endpoint intuitif",
              "header respons server yang menentukan origin frontend mana yang diizinkan mengakses API",
              "membaca dan mengurai body respons HTTP sebagai Promise objek JSON"
            ],
            "a": 2,
            "explain": "Access-Control-Allow-Origin berperan untuk header respons server yang menentukan origin frontend mana yang diizinkan mengakses API."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `credentials: \"include\"` dalam topik CORS & Keamanan Browser (API)?",
            "options": [
              "API standar browser & Node.js untuk mengirim permintaan HTTP asinkron",
              "menandakan kesalahan format permintaan atau validasi input dari sisi klien",
              "meneruskan panggilan ke API pihak ketiga lewat server sendiri guna menghindari CORS dan menyembunyikan API key",
              "opsi fetch untuk menyertakan cookie HttpOnly pada permintaan lintas origin (butuh origin eksplisit, bukan *)"
            ],
            "a": 3,
            "explain": "credentials: \"include\" berperan untuk opsi fetch untuk menyertakan cookie HttpOnly pada permintaan lintas origin (butuh origin eksplisit, bukan *)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Access-Control-Max-Age` dalam topik CORS & Keamanan Browser (API)?",
            "options": [
              "meng-cache hasil preflight OPTIONS di browser agar tidak mengirim dua request tiap panggilan",
              "format standar industri berisi type, title, status, detail, dan instance untuk error API",
              "menghasilkan tipe TypeScript klien otomatis dari berkas OpenAPI agar bebas salah ketik",
              "menerima tugas berat untuk diproses secara asinkron di latar belakang dan mengembalikan ID pekerjaan"
            ],
            "a": 0,
            "explain": "Access-Control-Max-Age berperan untuk meng-cache hasil preflight OPTIONS di browser agar tidak mengirim dua request tiap panggilan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Proxy Backend (BFF)` dalam topik CORS & Keamanan Browser (API)?",
            "options": [
              "antarmuka web otomatis tempat pengembang bisa mencoba endpoint langsung dari browser",
              "meneruskan panggilan ke API pihak ketiga lewat server sendiri guna menghindari CORS dan menyembunyikan API key",
              "galat pada lapisan reverse proxy ketika server backend hulu gagal atau terlalu lambat menjawab",
              "token terstruktur bertanda tangan kriptografis untuk autentikasi stateless"
            ],
            "a": 1,
            "explain": "Proxy Backend (BFF) berperan untuk meneruskan panggilan ke API pihak ketiga lewat server sendiri guna menghindari CORS dan menyembunyikan API key."
          }
        ]
      },
      {
        "id": "api-8",
        "level": "Dasar",
        "title": "Pagination, Filtering & Sorting",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada API (Pagination, Filtering & Sorting), konsep atau sintaks yang berfungsi untuk paginasi sederhana berbasis nomor halaman yang cocok untuk tabel admin berhalaman adalah",
            "options": [
              "Offset Pagination (?page=2&limit=20)",
              "Server-Sent Events (SSE)",
              "RBAC vs ABAC",
              "Consistent Naming & Timestamps"
            ],
            "a": 0,
            "explain": "Offset Pagination (?page=2&limit=20) digunakan untuk paginasi sederhana berbasis nomor halaman yang cocok untuk tabel admin berhalaman."
          },
          {
            "type": "mc",
            "q": "Pada API (Pagination, Filtering & Sorting), konsep atau sintaks yang berfungsi untuk paginasi stabil berkecepatan O(1) yang mencegah duplikasi/skip item pada feed real-time adalah",
            "options": [
              "Payload Size & Field Selection",
              "Cursor Pagination (?after=cursor)",
              "Pemilihan Protokol Tepat",
              "Half-Open State"
            ],
            "a": 1,
            "explain": "Cursor Pagination (?after=cursor) digunakan untuk paginasi stabil berkecepatan O(1) yang mencegah duplikasi/skip item pada feed real-time."
          },
          {
            "type": "mc",
            "q": "Pada API (Pagination, Filtering & Sorting), konsep atau sintaks yang berfungsi untuk hanya mengizinkan nama kolom terdaftar pada ?sort= agar aman dari SQL Injection adalah",
            "options": [
              "Circuit Breaker Pattern",
              "Structured Request Logging",
              "Whitelist Kolom Sort",
              "Inventory & Shadow APIs"
            ],
            "a": 2,
            "explain": "Whitelist Kolom Sort digunakan untuk hanya mengizinkan nama kolom terdaftar pada ?sort= agar aman dari SQL Injection."
          },
          {
            "type": "mc",
            "q": "Pada API (Pagination, Filtering & Sorting), konsep atau sintaks yang berfungsi untuk membatasi nilai limit maksimum (mis. 100) agar klien tidak meminta jutaan baris sekaligus adalah",
            "options": [
              "SSRF (Server-Side Request Forgery)",
              "Sandbox Environment",
              "Compression & HTTP/3",
              "Max Limit Cap"
            ],
            "a": 3,
            "explain": "Max Limit Cap digunakan untuk membatasi nilai limit maksimum (mis. 100) agar klien tidak meminta jutaan baris sekaligus."
          },
          {
            "type": "mc",
            "q": "Pada API (Pagination, Filtering & Sorting), konsep atau sintaks yang berfungsi untuk menyertakan nextCursor atau totalPages agar UI tahu kapan tombol \"Muat Lagi\" disembunyikan adalah",
            "options": [
              "Metadata Paginasi",
              "Database Read/Write Splitting",
              "RED Metrics + Distributed Tracing",
              "Idempotent Method (PUT/DELETE)"
            ],
            "a": 0,
            "explain": "Metadata Paginasi digunakan untuk menyertakan nextCursor atau totalPages agar UI tahu kapan tombol \"Muat Lagi\" disembunyikan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Offset Pagination (?page=2&limit=20)` dalam topik Pagination, Filtering & Sorting (API)?",
            "options": [
              "paginasi sederhana berbasis nomor halaman yang cocok untuk tabel admin berhalaman",
              "menandakan permintaan berhasil (200) atau sumber daya baru berhasil dibuat (201)",
              "opsi fetch untuk menyertakan cookie HttpOnly pada permintaan lintas origin (butuh origin eksplisit, bukan *)",
              "menyertakan nextCursor atau totalPages agar UI tahu kapan tombol \"Muat Lagi\" disembunyikan"
            ],
            "a": 0,
            "explain": "Offset Pagination (?page=2&limit=20) berperan untuk paginasi sederhana berbasis nomor halaman yang cocok untuk tabel admin berhalaman."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Cursor Pagination (?after=cursor)` dalam topik Pagination, Filtering & Sorting (API)?",
            "options": [
              "membatasi nilai limit maksimum (mis. 100) agar klien tidak meminta jutaan baris sekaligus",
              "paginasi stabil berkecepatan O(1) yang mencegah duplikasi/skip item pada feed real-time",
              "standar deskripsi kontrak endpoint, skema body, autentikasi, dan contoh respons API",
              "menandakan bentrok state seperti mendaftar email yang sudah dipakai atau konflik versi edit"
            ],
            "a": 1,
            "explain": "Cursor Pagination (?after=cursor) berperan untuk paginasi stabil berkecepatan O(1) yang mencegah duplikasi/skip item pada feed real-time."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Whitelist Kolom Sort` dalam topik Pagination, Filtering & Sorting (API)?",
            "options": [
              "memberi tahu klien untuk memakai salinan cache lokal karena ETag belum berubah",
              "memberi tahu server bahwa klien mendukung kompresi respons agar transfer lebih cepat",
              "hanya mengizinkan nama kolom terdaftar pada ?sort= agar aman dari SQL Injection",
              "alur otorisasi paling aman untuk aplikasi web SPA dan mobile modern"
            ],
            "a": 2,
            "explain": "Whitelist Kolom Sort berperan untuk hanya mengizinkan nama kolom terdaftar pada ?sort= agar aman dari SQL Injection."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Max Limit Cap` dalam topik Pagination, Filtering & Sorting (API)?",
            "options": [
              "mekanisme daftar blokir atau rotasi refresh token untuk mencabut akses saat user logout/diretas",
              "menghitung permintaan akurat lintas batas menit tanpa celah lonjakan di pergantian jendela",
              "mengulang pengiriman webhook gagal dengan jeda makin panjang (1m, 5m, 30m)",
              "membatasi nilai limit maksimum (mis. 100) agar klien tidak meminta jutaan baris sekaligus"
            ],
            "a": 3,
            "explain": "Max Limit Cap berperan untuk membatasi nilai limit maksimum (mis. 100) agar klien tidak meminta jutaan baris sekaligus."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Metadata Paginasi` dalam topik Pagination, Filtering & Sorting (API)?",
            "options": [
              "menyertakan nextCursor atau totalPages agar UI tahu kapan tombol \"Muat Lagi\" disembunyikan",
              "segera membalas 200 OK lalu memproses payload di antrean latar belakang agar pengirim tidak timeout",
              "menyajikan respons cache instan sambil menyegarkan salinan baru di belakang layar",
              "memeriksa isi byte awal berkas alih-alih percaya ekstensi nama file demi keamanan"
            ],
            "a": 0,
            "explain": "Metadata Paginasi berperan untuk menyertakan nextCursor atau totalPages agar UI tahu kapan tombol \"Muat Lagi\" disembunyikan."
          }
        ]
      },
      {
        "id": "api-9",
        "level": "Dasar",
        "title": "Error Format Standar (RFC 9457)",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada API (Error Format Standar (RFC 9457)), konsep atau sintaks yang berfungsi untuk format standar industri berisi type, title, status, detail, dan instance untuk error API adalah",
            "options": [
              "W3C Traceparent Header",
              "Unrestricted Resource Consumption (API4)",
              "Typed Client SDK",
              "Problem Details (application/problem+json)"
            ],
            "a": 3,
            "explain": "Problem Details (application/problem+json) digunakan untuk format standar industri berisi type, title, status, detail, dan instance untuk error API."
          },
          {
            "type": "mc",
            "q": "Pada API (Error Format Standar (RFC 9457)), konsep atau sintaks yang berfungsi untuk menyertakan kode stabil (mis. INSUFFICIENT_BALANCE) agar klien tidak bergantung pada teks pesan adalah",
            "options": [
              "Machine-Readable Error Code",
              "Backpressure & Heartbeat",
              "Async Write Queue",
              "Caching ETag + Cursor Pagination"
            ],
            "a": 0,
            "explain": "Machine-Readable Error Code digunakan untuk menyertakan kode stabil (mis. INSUFFICIENT_BALANCE) agar klien tidak bergantung pada teks pesan."
          },
          {
            "type": "mc",
            "q": "Pada API (Error Format Standar (RFC 9457)), konsep atau sintaks yang berfungsi untuk mengembalikan daftar error spesifik per field form agar UI bisa menyorot input yang salah adalah",
            "options": [
              "Idempotency + Circuit Breaker",
              "Field Validation Errors",
              "Stateless Request",
              "Query Parameter (?page=2&limit=10)"
            ],
            "a": 1,
            "explain": "Field Validation Errors digunakan untuk mengembalikan daftar error spesifik per field form agar UI bisa menyorot input yang salah."
          },
          {
            "type": "mc",
            "q": "Pada API (Error Format Standar (RFC 9457)), konsep atau sintaks yang berfungsi untuk mencegah kebocoran struktur folder dan query database pada respons 500 di produksi adalah",
            "options": [
              "Path Parameter (/users/:id)",
              "Envelope vs Direct Payload",
              "Sembunyikan Stack Trace",
              "AbortSignal Timeout"
            ],
            "a": 2,
            "explain": "Sembunyikan Stack Trace digunakan untuk mencegah kebocoran struktur folder dan query database pada respons 500 di produksi."
          },
          {
            "type": "mc",
            "q": "Pada API (Error Format Standar (RFC 9457)), konsep atau sintaks yang berfungsi untuk menyertakan X-Request-Id agar tim support mudah menemukan log server terkait error pengguna adalah",
            "options": [
              "Error Handling !res.ok",
              "Same-Origin Policy",
              "Whitelist Kolom Sort",
              "Request ID di Error"
            ],
            "a": 3,
            "explain": "Request ID di Error digunakan untuk menyertakan X-Request-Id agar tim support mudah menemukan log server terkait error pengguna."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Problem Details (application/problem+json)` dalam topik Error Format Standar (RFC 9457) (API)?",
            "options": [
              "header standar pengiriman token akses JWT atau OAuth2 pada setiap permintaan API",
              "menyimpan hanya hash API key di database seperti password agar aman bila database bocor",
              "mengizinkan lonjakan singkat (burst) sambil menjaga rata-rata laju permintaan tetap terkendali",
              "format standar industri berisi type, title, status, detail, dan instance untuk error API"
            ],
            "a": 3,
            "explain": "Problem Details (application/problem+json) berperan untuk format standar industri berisi type, title, status, detail, dan instance untuk error API."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Machine-Readable Error Code` dalam topik Error Format Standar (RFC 9457) (API)?",
            "options": [
              "menyertakan kode stabil (mis. INSUFFICIENT_BALANCE) agar klien tidak bergantung pada teks pesan",
              "memverifikasi tanda tangan JWT menggunakan kunci publik penyedia identitas secara otomatis",
              "memeriksa tanda tangan kriptografis header webhook agar payload tidak bisa dipalsukan penyerang",
              "memberi tahu CDN memisahkan salinan cache berdasarkan header tertentu seperti Accept-Language"
            ],
            "a": 0,
            "explain": "Machine-Readable Error Code berperan untuk menyertakan kode stabil (mis. INSUFFICIENT_BALANCE) agar klien tidak bergantung pada teks pesan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Field Validation Errors` dalam topik Error Format Standar (RFC 9457) (API)?",
            "options": [
              "melarang penyimpanan respons sensitif (seperti saldo bank/token) di cache mana pun",
              "mengembalikan daftar error spesifik per field form agar UI bisa menyorot input yang salah",
              "mengubah struktur wajib atau makna status code hanya pada versi mayor baru",
              "meniru respons layanan pihak ketiga secara deterministik agar pengujian cepat dan offline"
            ],
            "a": 1,
            "explain": "Field Validation Errors berperan untuk mengembalikan daftar error spesifik per field form agar UI bisa menyorot input yang salah."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Sembunyikan Stack Trace` dalam topik Error Format Standar (RFC 9457) (API)?",
            "options": [
              "menguji siklus penuh routing, middleware, validasi, dan database memakai Supertest atau fetch lokal",
              "autentikasi sertifikat dua arah untuk komunikasi aman antar layanan backend internal",
              "mencegah kebocoran struktur folder dan query database pada respons 500 di produksi",
              "menyediakan /health dan /ready untuk orkestrator dan load balancer"
            ],
            "a": 2,
            "explain": "Sembunyikan Stack Trace berperan untuk mencegah kebocoran struktur folder dan query database pada respons 500 di produksi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Request ID di Error` dalam topik Error Format Standar (RFC 9457) (API)?",
            "options": [
              "memakai satu gaya penamaan (camelCase/snake_case) dan format waktu UTC di seluruh endpoint",
              "pintu masuk tunggal yang menangani autentikasi terpusat, rate limiting, routing, dan logging",
              "memisahkan pool thread/koneksi tiap dependensi agar gangguan satu vendor tidak melumpuhkan semua fitur",
              "menyertakan X-Request-Id agar tim support mudah menemukan log server terkait error pengguna"
            ],
            "a": 3,
            "explain": "Request ID di Error berperan untuk menyertakan X-Request-Id agar tim support mudah menemukan log server terkait error pengguna."
          }
        ]
      },
      {
        "id": "api-10",
        "level": "Dasar",
        "title": "Dokumentasi OpenAPI / Swagger",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada API (Dokumentasi OpenAPI / Swagger), konsep atau sintaks yang berfungsi untuk standar deskripsi kontrak endpoint, skema body, autentikasi, dan contoh respons API adalah",
            "options": [
              "JSON Payload",
              "HEAD Method",
              "OpenAPI Specification (YAML/JSON)",
              "ISO 8601 Timestamp"
            ],
            "a": 2,
            "explain": "OpenAPI Specification (YAML/JSON) digunakan untuk standar deskripsi kontrak endpoint, skema body, autentikasi, dan contoh respons API."
          },
          {
            "type": "mc",
            "q": "Pada API (Dokumentasi OpenAPI / Swagger), konsep atau sintaks yang berfungsi untuk antarmuka web otomatis tempat pengembang bisa mencoba endpoint langsung dari browser adalah",
            "options": [
              "JSON.parse() & JSON.stringify()",
              "Content-Type: application/json",
              "429 Too Many Requests & 503",
              "Interactive Docs (Swagger/Scalar)"
            ],
            "a": 3,
            "explain": "Interactive Docs (Swagger/Scalar) digunakan untuk antarmuka web otomatis tempat pengembang bisa mencoba endpoint langsung dari browser."
          },
          {
            "type": "mc",
            "q": "Pada API (Dokumentasi OpenAPI / Swagger), konsep atau sintaks yang berfungsi untuk menghasilkan tipe TypeScript klien otomatis dari berkas OpenAPI agar bebas salah ketik adalah",
            "options": [
              "Schema-First / Type Generation",
              "401 Unauthorized vs 403 Forbidden",
              "Offset Pagination (?page=2&limit=20)",
              "Field Validation Errors"
            ],
            "a": 0,
            "explain": "Schema-First / Type Generation digunakan untuk menghasilkan tipe TypeScript klien otomatis dari berkas OpenAPI agar bebas salah ketik."
          },
          {
            "type": "mc",
            "q": "Pada API (Dokumentasi OpenAPI / Swagger), konsep atau sintaks yang berfungsi untuk menyertakan contoh nyata respons sukses dan error untuk mempercepat integrasi frontend adalah",
            "options": [
              "Machine-Readable Error Code",
              "Example Payloads",
              "Accept & Content-Type",
              "Cookie HttpOnly + SameSite"
            ],
            "a": 1,
            "explain": "Example Payloads digunakan untuk menyertakan contoh nyata respons sukses dan error untuk mempercepat integrasi frontend."
          },
          {
            "type": "mc",
            "q": "Pada API (Dokumentasi OpenAPI / Swagger), konsep atau sintaks yang berfungsi untuk memvalidasi implementasi API terhadap spesifikasi OpenAPI di dalam pipeline CI adalah",
            "options": [
              "202 Accepted",
              "Access Token vs Refresh Token",
              "Contract Drift Prevention",
              "State Parameter CSRF"
            ],
            "a": 2,
            "explain": "Contract Drift Prevention digunakan untuk memvalidasi implementasi API terhadap spesifikasi OpenAPI di dalam pipeline CI."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `OpenAPI Specification (YAML/JSON)` dalam topik Dokumentasi OpenAPI / Swagger (API)?",
            "options": [
              "memberi peringatan terstandar tanggal penghentian endpoint lama kepada konsumen API",
              "mendorong pembaruan teks/notifikasi satu arah secara streaming melalui koneksi HTTP standar",
              "standar deskripsi kontrak endpoint, skema body, autentikasi, dan contoh respons API",
              "otorisasi berbasis peran (admin/editor) vs atribut dinamis (pemilik dokumen di departemen sama)"
            ],
            "a": 2,
            "explain": "OpenAPI Specification (YAML/JSON) berperan untuk standar deskripsi kontrak endpoint, skema body, autentikasi, dan contoh respons API."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Interactive Docs (Swagger/Scalar)` dalam topik Dokumentasi OpenAPI / Swagger (API)?",
            "options": [
              "memverifikasi kepemilikan resource pada setiap query agar user A tidak bisa membaca data user B",
              "memperkecil ukuran respons dengan memilih kolom yang benar-benar dipakai klien",
              "memakai REST untuk API publik/cacheable, gRPC untuk internal berlatensi rendah, GraphQL untuk UI kompleks",
              "antarmuka web otomatis tempat pengembang bisa mencoba endpoint langsung dari browser"
            ],
            "a": 3,
            "explain": "Interactive Docs (Swagger/Scalar) berperan untuk antarmuka web otomatis tempat pengembang bisa mencoba endpoint langsung dari browser."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Schema-First / Type Generation` dalam topik Dokumentasi OpenAPI / Swagger (API)?",
            "options": [
              "menghasilkan tipe TypeScript klien otomatis dari berkas OpenAPI agar bebas salah ketik",
              "menggabungkan banyak lookup database berulang menjadi satu batch query efisien",
              "memutus sementara panggilan ke layanan eksternal yang sedang rusak agar sistem tidak ikut macet",
              "mencatat method, path, status, durasi, dan userId dalam format JSON yang mudah di-query"
            ],
            "a": 0,
            "explain": "Schema-First / Type Generation berperan untuk menghasilkan tipe TypeScript klien otomatis dari berkas OpenAPI agar bebas salah ketik."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Example Payloads` dalam topik Dokumentasi OpenAPI / Swagger (API)?",
            "options": [
              "memantau tiga indikator utama API: Rate (RPS), Errors (% 5xx), dan Duration (latensi p95/p99)",
              "menyertakan contoh nyata respons sukses dan error untuk mempercepat integrasi frontend",
              "mencegah server mengambil URL internal (169.254.169.254) saat memproses tautan kiriman user",
              "menyediakan pustaka klien ber-autocomplete dan retry bawaan agar integrasi mitra cepat"
            ],
            "a": 1,
            "explain": "Example Payloads berperan untuk menyertakan contoh nyata respons sukses dan error untuk mempercepat integrasi frontend."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Contract Drift Prevention` dalam topik Dokumentasi OpenAPI / Swagger (API)?",
            "options": [
              "menjaga stabilitas koneksi real-time dan memutus klien mati secara otomatis",
              "menerima permintaan tulis cepat ke antrean pesan lalu memprosesnya secara terkontrol di worker",
              "memvalidasi implementasi API terhadap spesifikasi OpenAPI di dalam pipeline CI",
              "memberikan performa baca kencang dan stabil pada skala data besar"
            ],
            "a": 2,
            "explain": "Contract Drift Prevention berperan untuk memvalidasi implementasi API terhadap spesifikasi OpenAPI di dalam pipeline CI."
          }
        ]
      },
      {
        "id": "api-11",
        "level": "Menengah",
        "title": "Status Code",
        "exercises": [
          {
            "type": "mc",
            "q": "200 OK berarti:",
            "options": [
              "Request sukses",
              "Data tidak ditemukan",
              "Server error",
              "Token habis"
            ],
            "a": 0,
            "explain": "2xx = sukses."
          },
          {
            "type": "mc",
            "q": "404 Not Found berarti:",
            "options": [
              "Server mati",
              "Resource tidak ada di server",
              "Format request salah",
              "Berhasil tapi tanpa body"
            ],
            "a": 1,
            "explain": "URL benar tapi resource-nya tidak ada."
          },
          {
            "type": "fill",
            "q": "Status code untuk \"belum login / token invalid\" (tulis nama statusnya):",
            "code": "HTTP/1.1 401 ___",
            "accept": [
              "unauthorized"
            ],
            "explain": "401 Unauthorized = autentikasi gagal."
          },
          {
            "type": "mc",
            "q": "500 Internal Server Error menandakan masalah di:",
            "options": [
              "Sisi client / salah input",
              "Sisi server / exception tak tertangani",
              "Jaringan user",
              "DNS"
            ],
            "a": 1,
            "explain": "5xx = kesalahan server."
          },
          {
            "type": "mc",
            "q": "201 Created dipakai ketika:",
            "options": [
              "Resource baru berhasil dibuat",
              "Request gagal",
              "User logout",
              "Cache basi"
            ],
            "a": 0,
            "explain": "Khas untuk respons POST yang sukses membuat resource."
          },
          {
            "type": "mc",
            "q": "Pada API (Status Code), konsep atau sintaks yang berfungsi untuk membedakan pengalihan permanen, sementara, dan pengalihan yang mempertahankan metode HTTP adalah",
            "options": [
              "Access-Control-Max-Age",
              "301 vs 302 vs 307 Redirect",
              "Problem Details (application/problem+json)",
              "Schema-First / Type Generation"
            ],
            "a": 1,
            "explain": "301 vs 302 vs 307 Redirect digunakan untuk membedakan pengalihan permanen, sementara, dan pengalihan yang mempertahankan metode HTTP."
          },
          {
            "type": "mc",
            "q": "Pada API (Status Code), konsep atau sintaks yang berfungsi untuk memberi tahu klien untuk memakai salinan cache lokal karena ETag belum berubah adalah",
            "options": [
              "Interactive Docs (Swagger/Scalar)",
              "502 Bad Gateway & 504 Timeout",
              "304 Not Modified",
              "JWT (Header.Payload.Signature)"
            ],
            "a": 2,
            "explain": "304 Not Modified digunakan untuk memberi tahu klien untuk memakai salinan cache lokal karena ETag belum berubah."
          },
          {
            "type": "mc",
            "q": "Pada API (Status Code), konsep atau sintaks yang berfungsi untuk menandakan bentrok state seperti mendaftar email yang sudah dipakai atau konflik versi edit adalah",
            "options": [
              "Custom Headers & Idempotency-Key",
              "OpenID Connect (ID Token)",
              "Per-User vs Per-IP Limit",
              "409 Conflict"
            ],
            "a": 3,
            "explain": "409 Conflict digunakan untuk menandakan bentrok state seperti mendaftar email yang sudah dipakai atau konflik versi edit."
          },
          {
            "type": "mc",
            "q": "Pada API (Status Code), konsep atau sintaks yang berfungsi untuk galat pada lapisan reverse proxy ketika server backend hulu gagal atau terlalu lambat menjawab adalah",
            "options": [
              "502 Bad Gateway & 504 Timeout",
              "Retry-After Header",
              "Webhook Idempotency (event_id)",
              "Additive Changes Only"
            ],
            "a": 0,
            "explain": "502 Bad Gateway & 504 Timeout digunakan untuk galat pada lapisan reverse proxy ketika server backend hulu gagal atau terlalu lambat menjawab."
          },
          {
            "type": "mc",
            "q": "Pada API (Status Code), konsep atau sintaks yang berfungsi untuk menerima tugas berat untuk diproses secara asinkron di latar belakang dan mengembalikan ID pekerjaan adalah",
            "options": [
              "URI Versioning (/v1/users)",
              "202 Accepted",
              "Max File Size Limit",
              "Negative & Edge-Case Testing"
            ],
            "a": 1,
            "explain": "202 Accepted digunakan untuk menerima tugas berat untuk diproses secara asinkron di latar belakang dan mengembalikan ID pekerjaan."
          }
        ]
      },
      {
        "id": "api-12",
        "level": "Menengah",
        "title": "Header & Body",
        "exercises": [
          {
            "type": "mc",
            "q": "Header Content-Type memberi tahu:",
            "options": [
              "Format data di body request/response",
              "Nama server",
              "Jumlah baris",
              "Warna UI"
            ],
            "a": 0,
            "explain": "Mis. application/json vs text/html."
          },
          {
            "type": "fill",
            "q": "Kirim token autentikasi yang benar di header:",
            "code": "Authorization: ___ <token>",
            "accept": [
              "bearer"
            ],
            "explain": "Skema Bearer untuk token OAuth/JWT."
          },
          {
            "type": "mc",
            "q": "Body request pada umumnya kosong untuk method:",
            "options": [
              "GET",
              "POST",
              "PUT",
              "PATCH"
            ],
            "a": 0,
            "explain": "GET membawa parameter di URL, bukan body."
          },
          {
            "type": "mc",
            "q": "Accept header berfungsi untuk:",
            "options": [
              "Memberi tahu format respons yang diinginkan client",
              "Menentukan method",
              "Membuat user",
              "Menghapus cache"
            ],
            "a": 0,
            "explain": "Accept: application/json → minta respons JSON."
          },
          {
            "type": "fill",
            "q": "Query parameter untuk pencarian pada URL:",
            "code": "GET /products?___=laptop",
            "accept": [
              "q",
              "search",
              "query"
            ],
            "explain": "Parameter di URL memfilter hasil."
          },
          {
            "type": "mc",
            "q": "Pada API (Header & Body), konsep atau sintaks yang berfungsi untuk negosiasi format data yang diinginkan klien (Accept) dan format data yang dikirim (Content-Type) adalah",
            "options": [
              "Accept & Content-Type",
              "Token Revocation",
              "Sliding Window Counter",
              "Exponential Backoff Retry"
            ],
            "a": 0,
            "explain": "Accept & Content-Type digunakan untuk negosiasi format data yang diinginkan klien (Accept) dan format data yang dikirim (Content-Type)."
          },
          {
            "type": "mc",
            "q": "Pada API (Header & Body), konsep atau sintaks yang berfungsi untuk header standar pengiriman token akses JWT atau OAuth2 pada setiap permintaan API adalah",
            "options": [
              "Fast 2xx Acknowledge",
              "Authorization: Bearer <token>",
              "Stale-While-Revalidate HTTP",
              "MIME & Magic Bytes Validation"
            ],
            "a": 1,
            "explain": "Authorization: Bearer <token> digunakan untuk header standar pengiriman token akses JWT atau OAuth2 pada setiap permintaan API."
          },
          {
            "type": "mc",
            "q": "Pada API (Header & Body), konsep atau sintaks yang berfungsi untuk format body HTTP yang dipakai untuk mengunggah berkas biner seperti foto atau PDF adalah",
            "options": [
              "Presigned URL Direct Upload",
              "Contract Testing (Pact/OpenAPI)",
              "multipart/form-data",
              "Zero-Trust Internal API"
            ],
            "a": 2,
            "explain": "multipart/form-data digunakan untuk format body HTTP yang dipakai untuk mengunggah berkas biner seperti foto atau PDF."
          },
          {
            "type": "mc",
            "q": "Pada API (Header & Body), konsep atau sintaks yang berfungsi untuk memberi tahu server bahwa klien mendukung kompresi respons agar transfer lebih cepat adalah",
            "options": [
              "Short-Lived Scoped Tokens",
              "GraphQL Single Endpoint",
              "Request Transformation",
              "Accept-Encoding: br, gzip"
            ],
            "a": 3,
            "explain": "Accept-Encoding: br, gzip digunakan untuk memberi tahu server bahwa klien mendukung kompresi respons agar transfer lebih cepat."
          },
          {
            "type": "mc",
            "q": "Pada API (Header & Body), konsep atau sintaks yang berfungsi untuk mengirim kunci unik per aksi transaksi agar retry aman dari eksekusi ganda adalah",
            "options": [
              "Custom Headers & Idempotency-Key",
              "TLS Termination",
              "Exponential Backoff + Jitter",
              "Broken Object Level Authorization (API1)"
            ],
            "a": 0,
            "explain": "Custom Headers & Idempotency-Key digunakan untuk mengirim kunci unik per aksi transaksi agar retry aman dari eksekusi ganda."
          }
        ]
      },
      {
        "id": "api-13",
        "level": "Menengah",
        "title": "Autentikasi: API Key, Session & JWT",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada API (Autentikasi: API Key, Session & JWT), konsep atau sintaks yang berfungsi untuk token terstruktur bertanda tangan kriptografis untuk autentikasi stateless adalah",
            "options": [
              "Integration Test HTTP",
              "mTLS (Mutual TLS)",
              "Health & Readiness Endpoints",
              "JWT (Header.Payload.Signature)"
            ],
            "a": 3,
            "explain": "JWT (Header.Payload.Signature) digunakan untuk token terstruktur bertanda tangan kriptografis untuk autentikasi stateless."
          },
          {
            "type": "mc",
            "q": "Pada API (Autentikasi: API Key, Session & JWT), konsep atau sintaks yang berfungsi untuk memakai token akses berumur pendek (15 menit) dan refresh token aman untuk memperbaruinya adalah",
            "options": [
              "Access Token vs Refresh Token",
              "Consistent Naming & Timestamps",
              "API Gateway",
              "Bulkhead Isolation"
            ],
            "a": 0,
            "explain": "Access Token vs Refresh Token digunakan untuk memakai token akses berumur pendek (15 menit) dan refresh token aman untuk memperbaruinya."
          },
          {
            "type": "mc",
            "q": "Pada API (Autentikasi: API Key, Session & JWT), konsep atau sintaks yang berfungsi untuk menyimpan token sesi di cookie yang tak terbaca JavaScript demi perlindungan dari pencurian XSS adalah",
            "options": [
              "Half-Open State",
              "Cookie HttpOnly + SameSite",
              "PII Redaction di Logs",
              "Short vs Long Polling"
            ],
            "a": 1,
            "explain": "Cookie HttpOnly + SameSite digunakan untuk menyimpan token sesi di cookie yang tak terbaca JavaScript demi perlindungan dari pencurian XSS."
          },
          {
            "type": "mc",
            "q": "Pada API (Autentikasi: API Key, Session & JWT), konsep atau sintaks yang berfungsi untuk menyimpan hanya hash API key di database seperti password agar aman bila database bocor adalah",
            "options": [
              "Inventory & Shadow APIs",
              "Clear Pagination & Cursor Helpers",
              "API Key Hashing",
              "Graceful Load Shedding"
            ],
            "a": 2,
            "explain": "API Key Hashing digunakan untuk menyimpan hanya hash API key di database seperti password agar aman bila database bocor."
          },
          {
            "type": "mc",
            "q": "Pada API (Autentikasi: API Key, Session & JWT), konsep atau sintaks yang berfungsi untuk mekanisme daftar blokir atau rotasi refresh token untuk mencabut akses saat user logout/diretas adalah",
            "options": [
              "Compression & HTTP/3",
              "Client-Server Architecture",
              "POST vs PUT vs PATCH",
              "Token Revocation"
            ],
            "a": 3,
            "explain": "Token Revocation digunakan untuk mekanisme daftar blokir atau rotasi refresh token untuk mencabut akses saat user logout/diretas."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `JWT (Header.Payload.Signature)` dalam topik Autentikasi: API Key, Session & JWT (API)?",
            "options": [
              "menandakan permintaan berhasil (200) atau sumber daya baru berhasil dibuat (201)",
              "opsi fetch untuk menyertakan cookie HttpOnly pada permintaan lintas origin (butuh origin eksplisit, bukan *)",
              "menyertakan nextCursor atau totalPages agar UI tahu kapan tombol \"Muat Lagi\" disembunyikan",
              "token terstruktur bertanda tangan kriptografis untuk autentikasi stateless"
            ],
            "a": 3,
            "explain": "JWT (Header.Payload.Signature) berperan untuk token terstruktur bertanda tangan kriptografis untuk autentikasi stateless."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Access Token vs Refresh Token` dalam topik Autentikasi: API Key, Session & JWT (API)?",
            "options": [
              "memakai token akses berumur pendek (15 menit) dan refresh token aman untuk memperbaruinya",
              "membatasi nilai limit maksimum (mis. 100) agar klien tidak meminta jutaan baris sekaligus",
              "standar deskripsi kontrak endpoint, skema body, autentikasi, dan contoh respons API",
              "menandakan bentrok state seperti mendaftar email yang sudah dipakai atau konflik versi edit"
            ],
            "a": 0,
            "explain": "Access Token vs Refresh Token berperan untuk memakai token akses berumur pendek (15 menit) dan refresh token aman untuk memperbaruinya."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Cookie HttpOnly + SameSite` dalam topik Autentikasi: API Key, Session & JWT (API)?",
            "options": [
              "memberi tahu klien untuk memakai salinan cache lokal karena ETag belum berubah",
              "menyimpan token sesi di cookie yang tak terbaca JavaScript demi perlindungan dari pencurian XSS",
              "memberi tahu server bahwa klien mendukung kompresi respons agar transfer lebih cepat",
              "alur otorisasi paling aman untuk aplikasi web SPA dan mobile modern"
            ],
            "a": 1,
            "explain": "Cookie HttpOnly + SameSite berperan untuk menyimpan token sesi di cookie yang tak terbaca JavaScript demi perlindungan dari pencurian XSS."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `API Key Hashing` dalam topik Autentikasi: API Key, Session & JWT (API)?",
            "options": [
              "mekanisme daftar blokir atau rotasi refresh token untuk mencabut akses saat user logout/diretas",
              "menghitung permintaan akurat lintas batas menit tanpa celah lonjakan di pergantian jendela",
              "menyimpan hanya hash API key di database seperti password agar aman bila database bocor",
              "mengulang pengiriman webhook gagal dengan jeda makin panjang (1m, 5m, 30m)"
            ],
            "a": 2,
            "explain": "API Key Hashing berperan untuk menyimpan hanya hash API key di database seperti password agar aman bila database bocor."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Token Revocation` dalam topik Autentikasi: API Key, Session & JWT (API)?",
            "options": [
              "segera membalas 200 OK lalu memproses payload di antrean latar belakang agar pengirim tidak timeout",
              "menyajikan respons cache instan sambil menyegarkan salinan baru di belakang layar",
              "memeriksa isi byte awal berkas alih-alih percaya ekstensi nama file demi keamanan",
              "mekanisme daftar blokir atau rotasi refresh token untuk mencabut akses saat user logout/diretas"
            ],
            "a": 3,
            "explain": "Token Revocation berperan untuk mekanisme daftar blokir atau rotasi refresh token untuk mencabut akses saat user logout/diretas."
          }
        ]
      },
      {
        "id": "api-14",
        "level": "Menengah",
        "title": "OAuth 2.0 & OpenID Connect (OIDC)",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada API (OAuth 2.0 & OpenID Connect (OIDC)), konsep atau sintaks yang berfungsi untuk alur otorisasi paling aman untuk aplikasi web SPA dan mobile modern adalah",
            "options": [
              "RED Metrics",
              "SSRF (Server-Side Request Forgery)",
              "OAuth 2.0 Authorization Code + PKCE",
              "Sandbox Environment"
            ],
            "a": 2,
            "explain": "OAuth 2.0 Authorization Code + PKCE digunakan untuk alur otorisasi paling aman untuk aplikasi web SPA dan mobile modern."
          },
          {
            "type": "mc",
            "q": "Pada API (OAuth 2.0 & OpenID Connect (OIDC)), konsep atau sintaks yang berfungsi untuk lapisan identitas di atas OAuth 2.0 untuk fitur \"Masuk dengan Google/GitHub\" adalah",
            "options": [
              "Typed Client SDK",
              "Database Read/Write Splitting",
              "RED Metrics + Distributed Tracing",
              "OpenID Connect (ID Token)"
            ],
            "a": 3,
            "explain": "OpenID Connect (ID Token) digunakan untuk lapisan identitas di atas OAuth 2.0 untuk fitur \"Masuk dengan Google/GitHub\"."
          },
          {
            "type": "mc",
            "q": "Pada API (OAuth 2.0 & OpenID Connect (OIDC)), konsep atau sintaks yang berfungsi untuk meminta izin granular terbatas (mis. read:email) sesuai prinsip hak akses minimal adalah",
            "options": [
              "OAuth Scopes",
              "Caching ETag + Cursor Pagination",
              "Safe Method (GET/HEAD)",
              "URL Encoding (encodeURIComponent)"
            ],
            "a": 0,
            "explain": "OAuth Scopes digunakan untuk meminta izin granular terbatas (mis. read:email) sesuai prinsip hak akses minimal."
          },
          {
            "type": "mc",
            "q": "Pada API (OAuth 2.0 & OpenID Connect (OIDC)), konsep atau sintaks yang berfungsi untuk nilai acak yang diverifikasi saat callback OAuth untuk mencegah serangan CSRF login adalah",
            "options": [
              "Query Parameter (?page=2&limit=10)",
              "State Parameter CSRF",
              "Null vs Omitted Field",
              "200 OK & 201 Created"
            ],
            "a": 1,
            "explain": "State Parameter CSRF digunakan untuk nilai acak yang diverifikasi saat callback OAuth untuk mencegah serangan CSRF login."
          },
          {
            "type": "mc",
            "q": "Pada API (OAuth 2.0 & OpenID Connect (OIDC)), konsep atau sintaks yang berfungsi untuk memverifikasi tanda tangan JWT menggunakan kunci publik penyedia identitas secara otomatis adalah",
            "options": [
              "AbortSignal Timeout",
              "Access-Control-Allow-Origin",
              "JWKS Public Key Verification",
              "Max Limit Cap"
            ],
            "a": 2,
            "explain": "JWKS Public Key Verification digunakan untuk memverifikasi tanda tangan JWT menggunakan kunci publik penyedia identitas secara otomatis."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `OAuth 2.0 Authorization Code + PKCE` dalam topik OAuth 2.0 & OpenID Connect (OIDC) (API)?",
            "options": [
              "header standar pengiriman token akses JWT atau OAuth2 pada setiap permintaan API",
              "menyimpan hanya hash API key di database seperti password agar aman bila database bocor",
              "alur otorisasi paling aman untuk aplikasi web SPA dan mobile modern",
              "mengizinkan lonjakan singkat (burst) sambil menjaga rata-rata laju permintaan tetap terkendali"
            ],
            "a": 2,
            "explain": "OAuth 2.0 Authorization Code + PKCE berperan untuk alur otorisasi paling aman untuk aplikasi web SPA dan mobile modern."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `OpenID Connect (ID Token)` dalam topik OAuth 2.0 & OpenID Connect (OIDC) (API)?",
            "options": [
              "memverifikasi tanda tangan JWT menggunakan kunci publik penyedia identitas secara otomatis",
              "memeriksa tanda tangan kriptografis header webhook agar payload tidak bisa dipalsukan penyerang",
              "memberi tahu CDN memisahkan salinan cache berdasarkan header tertentu seperti Accept-Language",
              "lapisan identitas di atas OAuth 2.0 untuk fitur \"Masuk dengan Google/GitHub\""
            ],
            "a": 3,
            "explain": "OpenID Connect (ID Token) berperan untuk lapisan identitas di atas OAuth 2.0 untuk fitur \"Masuk dengan Google/GitHub\"."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `OAuth Scopes` dalam topik OAuth 2.0 & OpenID Connect (OIDC) (API)?",
            "options": [
              "meminta izin granular terbatas (mis. read:email) sesuai prinsip hak akses minimal",
              "melarang penyimpanan respons sensitif (seperti saldo bank/token) di cache mana pun",
              "mengubah struktur wajib atau makna status code hanya pada versi mayor baru",
              "meniru respons layanan pihak ketiga secara deterministik agar pengujian cepat dan offline"
            ],
            "a": 0,
            "explain": "OAuth Scopes berperan untuk meminta izin granular terbatas (mis. read:email) sesuai prinsip hak akses minimal."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `State Parameter CSRF` dalam topik OAuth 2.0 & OpenID Connect (OIDC) (API)?",
            "options": [
              "menguji siklus penuh routing, middleware, validasi, dan database memakai Supertest atau fetch lokal",
              "nilai acak yang diverifikasi saat callback OAuth untuk mencegah serangan CSRF login",
              "autentikasi sertifikat dua arah untuk komunikasi aman antar layanan backend internal",
              "menyediakan /health dan /ready untuk orkestrator dan load balancer"
            ],
            "a": 1,
            "explain": "State Parameter CSRF berperan untuk nilai acak yang diverifikasi saat callback OAuth untuk mencegah serangan CSRF login."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `JWKS Public Key Verification` dalam topik OAuth 2.0 & OpenID Connect (OIDC) (API)?",
            "options": [
              "memakai satu gaya penamaan (camelCase/snake_case) dan format waktu UTC di seluruh endpoint",
              "pintu masuk tunggal yang menangani autentikasi terpusat, rate limiting, routing, dan logging",
              "memverifikasi tanda tangan JWT menggunakan kunci publik penyedia identitas secara otomatis",
              "memisahkan pool thread/koneksi tiap dependensi agar gangguan satu vendor tidak melumpuhkan semua fitur"
            ],
            "a": 2,
            "explain": "JWKS Public Key Verification berperan untuk memverifikasi tanda tangan JWT menggunakan kunci publik penyedia identitas secara otomatis."
          }
        ]
      },
      {
        "id": "api-15",
        "level": "Menengah",
        "title": "Rate Limiting & Throttling",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada API (Rate Limiting & Throttling), konsep atau sintaks yang berfungsi untuk mengizinkan lonjakan singkat (burst) sambil menjaga rata-rata laju permintaan tetap terkendali adalah",
            "options": [
              "API Contract",
              "Token Bucket Algorithm",
              "Path Parameter (/users/:id)",
              "Envelope vs Direct Payload"
            ],
            "a": 1,
            "explain": "Token Bucket Algorithm digunakan untuk mengizinkan lonjakan singkat (burst) sambil menjaga rata-rata laju permintaan tetap terkendali."
          },
          {
            "type": "mc",
            "q": "Pada API (Rate Limiting & Throttling), konsep atau sintaks yang berfungsi untuk menghitung permintaan akurat lintas batas menit tanpa celah lonjakan di pergantian jendela adalah",
            "options": [
              "ISO 8601 Timestamp",
              "Error Handling !res.ok",
              "Sliding Window Counter",
              "Same-Origin Policy"
            ],
            "a": 2,
            "explain": "Sliding Window Counter digunakan untuk menghitung permintaan akurat lintas batas menit tanpa celah lonjakan di pergantian jendela."
          },
          {
            "type": "mc",
            "q": "Pada API (Rate Limiting & Throttling), konsep atau sintaks yang berfungsi untuk memberi tahu klien berapa detik harus menunggu sebelum mencoba lagi saat menerima 429 adalah",
            "options": [
              "429 Too Many Requests & 503",
              "Cursor Pagination (?after=cursor)",
              "Sembunyikan Stack Trace",
              "Retry-After Header"
            ],
            "a": 3,
            "explain": "Retry-After Header digunakan untuk memberi tahu klien berapa detik harus menunggu sebelum mencoba lagi saat menerima 429."
          },
          {
            "type": "mc",
            "q": "Pada API (Rate Limiting & Throttling), konsep atau sintaks yang berfungsi untuk menerapkan batas ketat per akun autentikasi agar pengguna di balik satu NAT kantor tak saling blokir adalah",
            "options": [
              "Per-User vs Per-IP Limit",
              "Field Validation Errors",
              "Contract Drift Prevention",
              "Authorization: Bearer <token>"
            ],
            "a": 0,
            "explain": "Per-User vs Per-IP Limit digunakan untuk menerapkan batas ketat per akun autentikasi agar pengguna di balik satu NAT kantor tak saling blokir."
          },
          {
            "type": "mc",
            "q": "Pada API (Rate Limiting & Throttling), konsep atau sintaks yang berfungsi untuk menyimpan counter rate limit terpusat agar akurat di banyak instance server backend adalah",
            "options": [
              "Accept & Content-Type",
              "Redis Atomic Rate Limiter",
              "Cookie HttpOnly + SameSite",
              "JWKS Public Key Verification"
            ],
            "a": 1,
            "explain": "Redis Atomic Rate Limiter digunakan untuk menyimpan counter rate limit terpusat agar akurat di banyak instance server backend."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Token Bucket Algorithm` dalam topik Rate Limiting & Throttling (API)?",
            "options": [
              "memberi peringatan terstandar tanggal penghentian endpoint lama kepada konsumen API",
              "mengizinkan lonjakan singkat (burst) sambil menjaga rata-rata laju permintaan tetap terkendali",
              "mendorong pembaruan teks/notifikasi satu arah secara streaming melalui koneksi HTTP standar",
              "otorisasi berbasis peran (admin/editor) vs atribut dinamis (pemilik dokumen di departemen sama)"
            ],
            "a": 1,
            "explain": "Token Bucket Algorithm berperan untuk mengizinkan lonjakan singkat (burst) sambil menjaga rata-rata laju permintaan tetap terkendali."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Sliding Window Counter` dalam topik Rate Limiting & Throttling (API)?",
            "options": [
              "memverifikasi kepemilikan resource pada setiap query agar user A tidak bisa membaca data user B",
              "memperkecil ukuran respons dengan memilih kolom yang benar-benar dipakai klien",
              "menghitung permintaan akurat lintas batas menit tanpa celah lonjakan di pergantian jendela",
              "memakai REST untuk API publik/cacheable, gRPC untuk internal berlatensi rendah, GraphQL untuk UI kompleks"
            ],
            "a": 2,
            "explain": "Sliding Window Counter berperan untuk menghitung permintaan akurat lintas batas menit tanpa celah lonjakan di pergantian jendela."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Retry-After Header` dalam topik Rate Limiting & Throttling (API)?",
            "options": [
              "menggabungkan banyak lookup database berulang menjadi satu batch query efisien",
              "memutus sementara panggilan ke layanan eksternal yang sedang rusak agar sistem tidak ikut macet",
              "mencatat method, path, status, durasi, dan userId dalam format JSON yang mudah di-query",
              "memberi tahu klien berapa detik harus menunggu sebelum mencoba lagi saat menerima 429"
            ],
            "a": 3,
            "explain": "Retry-After Header berperan untuk memberi tahu klien berapa detik harus menunggu sebelum mencoba lagi saat menerima 429."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Per-User vs Per-IP Limit` dalam topik Rate Limiting & Throttling (API)?",
            "options": [
              "menerapkan batas ketat per akun autentikasi agar pengguna di balik satu NAT kantor tak saling blokir",
              "memantau tiga indikator utama API: Rate (RPS), Errors (% 5xx), dan Duration (latensi p95/p99)",
              "mencegah server mengambil URL internal (169.254.169.254) saat memproses tautan kiriman user",
              "menyediakan pustaka klien ber-autocomplete dan retry bawaan agar integrasi mitra cepat"
            ],
            "a": 0,
            "explain": "Per-User vs Per-IP Limit berperan untuk menerapkan batas ketat per akun autentikasi agar pengguna di balik satu NAT kantor tak saling blokir."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Redis Atomic Rate Limiter` dalam topik Rate Limiting & Throttling (API)?",
            "options": [
              "menjaga stabilitas koneksi real-time dan memutus klien mati secara otomatis",
              "menyimpan counter rate limit terpusat agar akurat di banyak instance server backend",
              "menerima permintaan tulis cepat ke antrean pesan lalu memprosesnya secara terkontrol di worker",
              "memberikan performa baca kencang dan stabil pada skala data besar"
            ],
            "a": 1,
            "explain": "Redis Atomic Rate Limiter berperan untuk menyimpan counter rate limit terpusat agar akurat di banyak instance server backend."
          }
        ]
      },
      {
        "id": "api-16",
        "level": "Menengah",
        "title": "Webhooks & Event-Driven API",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada API (Webhooks & Event-Driven API), konsep atau sintaks yang berfungsi untuk server penyedia mengirim HTTP POST otomatis saat event terjadi (mis. pembayaran lunas) tanpa polling adalah",
            "options": [
              "Webhook Push Model",
              "Proxy Backend (BFF)",
              "Machine-Readable Error Code",
              "Example Payloads"
            ],
            "a": 0,
            "explain": "Webhook Push Model digunakan untuk server penyedia mengirim HTTP POST otomatis saat event terjadi (mis. pembayaran lunas) tanpa polling."
          },
          {
            "type": "mc",
            "q": "Pada API (Webhooks & Event-Driven API), konsep atau sintaks yang berfungsi untuk memeriksa tanda tangan kriptografis header webhook agar payload tidak bisa dipalsukan penyerang adalah",
            "options": [
              "Schema-First / Type Generation",
              "HMAC Signature Verification",
              "202 Accepted",
              "Access Token vs Refresh Token"
            ],
            "a": 1,
            "explain": "HMAC Signature Verification digunakan untuk memeriksa tanda tangan kriptografis header webhook agar payload tidak bisa dipalsukan penyerang."
          },
          {
            "type": "mc",
            "q": "Pada API (Webhooks & Event-Driven API), konsep atau sintaks yang berfungsi untuk segera membalas 200 OK lalu memproses payload di antrean latar belakang agar pengirim tidak timeout adalah",
            "options": [
              "JWT (Header.Payload.Signature)",
              "OAuth Scopes",
              "Fast 2xx Acknowledge",
              "Redis Atomic Rate Limiter"
            ],
            "a": 2,
            "explain": "Fast 2xx Acknowledge digunakan untuk segera membalas 200 OK lalu memproses payload di antrean latar belakang agar pengirim tidak timeout."
          },
          {
            "type": "mc",
            "q": "Pada API (Webhooks & Event-Driven API), konsep atau sintaks yang berfungsi untuk mengulang pengiriman webhook gagal dengan jeda makin panjang (1m, 5m, 30m) adalah",
            "options": [
              "Per-User vs Per-IP Limit",
              "ETag & If-None-Match",
              "Deprecation & Sunset Header",
              "Exponential Backoff Retry"
            ],
            "a": 3,
            "explain": "Exponential Backoff Retry digunakan untuk mengulang pengiriman webhook gagal dengan jeda makin panjang (1m, 5m, 30m)."
          },
          {
            "type": "mc",
            "q": "Pada API (Webhooks & Event-Driven API), konsep atau sintaks yang berfungsi untuk mencatat ID event yang sudah diproses agar pengiriman ulang tidak menggandakan pesanan adalah",
            "options": [
              "Webhook Idempotency (event_id)",
              "Additive Changes Only",
              "HTTP Range Requests (206)",
              "BOLA / IDOR Prevention"
            ],
            "a": 0,
            "explain": "Webhook Idempotency (event_id) digunakan untuk mencatat ID event yang sudah diproses agar pengiriman ulang tidak menggandakan pesanan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Webhook Push Model` dalam topik Webhooks & Event-Driven API (API)?",
            "options": [
              "server penyedia mengirim HTTP POST otomatis saat event terjadi (mis. pembayaran lunas) tanpa polling",
              "mengarahkan 5% trafik ke layanan versi baru untuk validasi produksi berisiko rendah",
              "meneruskan ID jejak terdistribusi melintasi gateway dan seluruh microservice terkait",
              "serangan yang menghabiskan CPU/RAM melalui limit terlalu besar atau query bersarang ekstrem"
            ],
            "a": 0,
            "explain": "Webhook Push Model berperan untuk server penyedia mengirim HTTP POST otomatis saat event terjadi (mis. pembayaran lunas) tanpa polling."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `HMAC Signature Verification` dalam topik Webhooks & Event-Driven API (API)?",
            "options": [
              "kerentanan saat body JSON langsung diteruskan ke model DB sehingga attacker bisa menyisipkan role: \"admin\"",
              "memeriksa tanda tangan kriptografis header webhook agar payload tidak bisa dipalsukan penyerang",
              "menyelaraskan pesan WebSocket lintas banyak server backend di belakang load balancer",
              "menyajikan respons publik ber-cache dari PoP edge terdekat demi TTFB sub-50ms"
            ],
            "a": 1,
            "explain": "HMAC Signature Verification berperan untuk memeriksa tanda tangan kriptografis header webhook agar payload tidak bisa dipalsukan penyerang."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Fast 2xx Acknowledge` dalam topik Webhooks & Event-Driven API (API)?",
            "options": [
              "memudahkan developer membuat kunci uji dan melihat log permintaan mereka di portal",
              "melindungi data pengguna dari akses tak sah dan penyalahgunaan trafik",
              "segera membalas 200 OK lalu memproses payload di antrean latar belakang agar pengirim tidak timeout",
              "kesepakatan format request, respons, dan kode galat antara tim frontend dan backend"
            ],
            "a": 2,
            "explain": "Fast 2xx Acknowledge berperan untuk segera membalas 200 OK lalu memproses payload di antrean latar belakang agar pengirim tidak timeout."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Exponential Backoff Retry` dalam topik Webhooks & Event-Driven API (API)?",
            "options": [
              "format pertukaran data teks ringan berbasis pasangan kunci-nilai yang didukung semua bahasa",
              "meminta hanya header respons tanpa body untuk mengecek ketersediaan atau ukuran file",
              "format standar internasional tanggal/waktu (2026-12-04T02:00:00Z) pada payload API",
              "mengulang pengiriman webhook gagal dengan jeda makin panjang (1m, 5m, 30m)"
            ],
            "a": 3,
            "explain": "Exponential Backoff Retry berperan untuk mengulang pengiriman webhook gagal dengan jeda makin panjang (1m, 5m, 30m)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Webhook Idempotency (event_id)` dalam topik Webhooks & Event-Driven API (API)?",
            "options": [
              "mencatat ID event yang sudah diproses agar pengiriman ulang tidak menggandakan pesanan",
              "mengonversi teks JSON menjadi objek JavaScript dan sebaliknya",
              "header wajib saat mengirim body JSON agar server tahu cara mem-parsing-nya",
              "menandakan batas rate limit terlampaui (429) atau layanan sementara penuh/perawatan (503)"
            ],
            "a": 0,
            "explain": "Webhook Idempotency (event_id) berperan untuk mencatat ID event yang sudah diproses agar pengiriman ulang tidak menggandakan pesanan."
          }
        ]
      },
      {
        "id": "api-17",
        "level": "Menengah",
        "title": "Caching HTTP & Conditional Requests",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada API (Caching HTTP & Conditional Requests), konsep atau sintaks yang berfungsi untuk membandingkan sidik jari versi konten agar server cukup membalas 304 tanpa kirim ulang body adalah",
            "options": [
              "OAuth 2.0 Authorization Code + PKCE",
              "Retry-After Header",
              "Webhook Idempotency (event_id)",
              "ETag & If-None-Match"
            ],
            "a": 3,
            "explain": "ETag & If-None-Match digunakan untuk membandingkan sidik jari versi konten agar server cukup membalas 304 tanpa kirim ulang body."
          },
          {
            "type": "mc",
            "q": "Pada API (Caching HTTP & Conditional Requests), konsep atau sintaks yang berfungsi untuk menandai respons data personal sebagai private agar tidak pernah di-cache oleh CDN bersama adalah",
            "options": [
              "Cache-Control: private vs public",
              "Exponential Backoff Retry",
              "URI Versioning (/v1/users)",
              "Max File Size Limit"
            ],
            "a": 0,
            "explain": "Cache-Control: private vs public digunakan untuk menandai respons data personal sebagai private agar tidak pernah di-cache oleh CDN bersama."
          },
          {
            "type": "mc",
            "q": "Pada API (Caching HTTP & Conditional Requests), konsep atau sintaks yang berfungsi untuk melarang penyimpanan respons sensitif (seperti saldo bank/token) di cache mana pun adalah",
            "options": [
              "MIME & Magic Bytes Validation",
              "Cache-Control: no-store",
              "Load Testing (k6/Artillery)",
              "Idempotency-Key untuk Transaksi"
            ],
            "a": 1,
            "explain": "Cache-Control: no-store digunakan untuk melarang penyimpanan respons sensitif (seperti saldo bank/token) di cache mana pun."
          },
          {
            "type": "mc",
            "q": "Pada API (Caching HTTP & Conditional Requests), konsep atau sintaks yang berfungsi untuk memberi tahu CDN memisahkan salinan cache berdasarkan header tertentu seperti Accept-Language adalah",
            "options": [
              "Zero-Trust Internal API",
              "gRPC + Protocol Buffers",
              "Vary Header",
              "Canary Routing di Gateway"
            ],
            "a": 2,
            "explain": "Vary Header digunakan untuk memberi tahu CDN memisahkan salinan cache berdasarkan header tertentu seperti Accept-Language."
          },
          {
            "type": "mc",
            "q": "Pada API (Caching HTTP & Conditional Requests), konsep atau sintaks yang berfungsi untuk menyajikan respons cache instan sambil menyegarkan salinan baru di belakang layar adalah",
            "options": [
              "Request Transformation",
              "Fallback Cached Response",
              "Mass Assignment (API3)",
              "Stale-While-Revalidate HTTP"
            ],
            "a": 3,
            "explain": "Stale-While-Revalidate HTTP digunakan untuk menyajikan respons cache instan sambil menyegarkan salinan baru di belakang layar."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `ETag & If-None-Match` dalam topik Caching HTTP & Conditional Requests (API)?",
            "options": [
              "menolak permintaan berprioritas rendah dengan 503 saat beban puncak demi menyelamatkan fitur inti",
              "alamat spesifik sumber daya pada server seperti https://api.contoh.com/v1/users",
              "metode yang dipakai browser mengecek izin CORS sebelum mengirim request lintas origin",
              "membandingkan sidik jari versi konten agar server cukup membalas 304 tanpa kirim ulang body"
            ],
            "a": 3,
            "explain": "ETag & If-None-Match berperan untuk membandingkan sidik jari versi konten agar server cukup membalas 304 tanpa kirim ulang body."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Cache-Control: private vs public` dalam topik Caching HTTP & Conditional Requests (API)?",
            "options": [
              "menandai respons data personal sebagai private agar tidak pernah di-cache oleh CDN bersama",
              "POST membuat data baru, PUT mengganti utuh, dan PATCH mengubah sebagian field saja",
              "memakai kata benda jamak huruf kecil (/products) agar endpoint intuitif",
              "membaca dan mengurai body respons HTTP sebagai Promise objek JSON"
            ],
            "a": 0,
            "explain": "Cache-Control: private vs public berperan untuk menandai respons data personal sebagai private agar tidak pernah di-cache oleh CDN bersama."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Cache-Control: no-store` dalam topik Caching HTTP & Conditional Requests (API)?",
            "options": [
              "API standar browser & Node.js untuk mengirim permintaan HTTP asinkron",
              "melarang penyimpanan respons sensitif (seperti saldo bank/token) di cache mana pun",
              "menandakan kesalahan format permintaan atau validasi input dari sisi klien",
              "meneruskan panggilan ke API pihak ketiga lewat server sendiri guna menghindari CORS dan menyembunyikan API key"
            ],
            "a": 1,
            "explain": "Cache-Control: no-store berperan untuk melarang penyimpanan respons sensitif (seperti saldo bank/token) di cache mana pun."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Vary Header` dalam topik Caching HTTP & Conditional Requests (API)?",
            "options": [
              "meng-cache hasil preflight OPTIONS di browser agar tidak mengirim dua request tiap panggilan",
              "format standar industri berisi type, title, status, detail, dan instance untuk error API",
              "memberi tahu CDN memisahkan salinan cache berdasarkan header tertentu seperti Accept-Language",
              "menghasilkan tipe TypeScript klien otomatis dari berkas OpenAPI agar bebas salah ketik"
            ],
            "a": 2,
            "explain": "Vary Header berperan untuk memberi tahu CDN memisahkan salinan cache berdasarkan header tertentu seperti Accept-Language."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Stale-While-Revalidate HTTP` dalam topik Caching HTTP & Conditional Requests (API)?",
            "options": [
              "antarmuka web otomatis tempat pengembang bisa mencoba endpoint langsung dari browser",
              "galat pada lapisan reverse proxy ketika server backend hulu gagal atau terlalu lambat menjawab",
              "token terstruktur bertanda tangan kriptografis untuk autentikasi stateless",
              "menyajikan respons cache instan sambil menyegarkan salinan baru di belakang layar"
            ],
            "a": 3,
            "explain": "Stale-While-Revalidate HTTP berperan untuk menyajikan respons cache instan sambil menyegarkan salinan baru di belakang layar."
          }
        ]
      },
      {
        "id": "api-18",
        "level": "Menengah",
        "title": "Versioning & Backward Compatibility",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada API (Versioning & Backward Compatibility), konsep atau sintaks yang berfungsi untuk strategi versi paling eksplisit dan mudah dipahami pengembang maupun CDN adalah",
            "options": [
              "Mocking External APIs (MSW)",
              "Short-Lived Scoped Tokens",
              "URI Versioning (/v1/users)",
              "GraphQL Single Endpoint"
            ],
            "a": 2,
            "explain": "URI Versioning (/v1/users) digunakan untuk strategi versi paling eksplisit dan mudah dipahami pengembang maupun CDN."
          },
          {
            "type": "mc",
            "q": "Pada API (Versioning & Backward Compatibility), konsep atau sintaks yang berfungsi untuk menambah field opsional baru tanpa menghapus/mengubah tipe field lama agar klien lama tak rusak adalah",
            "options": [
              "Health & Readiness Endpoints",
              "TLS Termination",
              "Exponential Backoff + Jitter",
              "Additive Changes Only"
            ],
            "a": 3,
            "explain": "Additive Changes Only digunakan untuk menambah field opsional baru tanpa menghapus/mengubah tipe field lama agar klien lama tak rusak."
          },
          {
            "type": "mc",
            "q": "Pada API (Versioning & Backward Compatibility), konsep atau sintaks yang berfungsi untuk memberi peringatan terstandar tanggal penghentian endpoint lama kepada konsumen API adalah",
            "options": [
              "Deprecation & Sunset Header",
              "Bulkhead Isolation",
              "SLO & Alerting Berbasis Burn Rate",
              "WebSocket Full-Duplex"
            ],
            "a": 0,
            "explain": "Deprecation & Sunset Header digunakan untuk memberi peringatan terstandar tanggal penghentian endpoint lama kepada konsumen API."
          },
          {
            "type": "mc",
            "q": "Pada API (Versioning & Backward Compatibility), konsep atau sintaks yang berfungsi untuk menjalankan versi lama dan baru berdampingan selama masa migrasi klien mobile adalah",
            "options": [
              "Short vs Long Polling",
              "Expand-Contract API",
              "Changelog & Migration Guides",
              "Kontrak OpenAPI + Validasi Ketat"
            ],
            "a": 1,
            "explain": "Expand-Contract API digunakan untuk menjalankan versi lama dan baru berdampingan selama masa migrasi klien mobile."
          },
          {
            "type": "mc",
            "q": "Pada API (Versioning & Backward Compatibility), konsep atau sintaks yang berfungsi untuk mengubah struktur wajib atau makna status code hanya pada versi mayor baru adalah",
            "options": [
              "Graceful Load Shedding",
              "Endpoint & Base URL",
              "Breaking Change Policy",
              "OPTIONS Preflight"
            ],
            "a": 2,
            "explain": "Breaking Change Policy digunakan untuk mengubah struktur wajib atau makna status code hanya pada versi mayor baru."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `URI Versioning (/v1/users)` dalam topik Versioning & Backward Compatibility (API)?",
            "options": [
              "menandakan permintaan berhasil (200) atau sumber daya baru berhasil dibuat (201)",
              "opsi fetch untuk menyertakan cookie HttpOnly pada permintaan lintas origin (butuh origin eksplisit, bukan *)",
              "strategi versi paling eksplisit dan mudah dipahami pengembang maupun CDN",
              "menyertakan nextCursor atau totalPages agar UI tahu kapan tombol \"Muat Lagi\" disembunyikan"
            ],
            "a": 2,
            "explain": "URI Versioning (/v1/users) berperan untuk strategi versi paling eksplisit dan mudah dipahami pengembang maupun CDN."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Additive Changes Only` dalam topik Versioning & Backward Compatibility (API)?",
            "options": [
              "membatasi nilai limit maksimum (mis. 100) agar klien tidak meminta jutaan baris sekaligus",
              "standar deskripsi kontrak endpoint, skema body, autentikasi, dan contoh respons API",
              "menandakan bentrok state seperti mendaftar email yang sudah dipakai atau konflik versi edit",
              "menambah field opsional baru tanpa menghapus/mengubah tipe field lama agar klien lama tak rusak"
            ],
            "a": 3,
            "explain": "Additive Changes Only berperan untuk menambah field opsional baru tanpa menghapus/mengubah tipe field lama agar klien lama tak rusak."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Deprecation & Sunset Header` dalam topik Versioning & Backward Compatibility (API)?",
            "options": [
              "memberi peringatan terstandar tanggal penghentian endpoint lama kepada konsumen API",
              "memberi tahu klien untuk memakai salinan cache lokal karena ETag belum berubah",
              "memberi tahu server bahwa klien mendukung kompresi respons agar transfer lebih cepat",
              "alur otorisasi paling aman untuk aplikasi web SPA dan mobile modern"
            ],
            "a": 0,
            "explain": "Deprecation & Sunset Header berperan untuk memberi peringatan terstandar tanggal penghentian endpoint lama kepada konsumen API."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Expand-Contract API` dalam topik Versioning & Backward Compatibility (API)?",
            "options": [
              "mekanisme daftar blokir atau rotasi refresh token untuk mencabut akses saat user logout/diretas",
              "menjalankan versi lama dan baru berdampingan selama masa migrasi klien mobile",
              "menghitung permintaan akurat lintas batas menit tanpa celah lonjakan di pergantian jendela",
              "mengulang pengiriman webhook gagal dengan jeda makin panjang (1m, 5m, 30m)"
            ],
            "a": 1,
            "explain": "Expand-Contract API berperan untuk menjalankan versi lama dan baru berdampingan selama masa migrasi klien mobile."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Breaking Change Policy` dalam topik Versioning & Backward Compatibility (API)?",
            "options": [
              "segera membalas 200 OK lalu memproses payload di antrean latar belakang agar pengirim tidak timeout",
              "menyajikan respons cache instan sambil menyegarkan salinan baru di belakang layar",
              "mengubah struktur wajib atau makna status code hanya pada versi mayor baru",
              "memeriksa isi byte awal berkas alih-alih percaya ekstensi nama file demi keamanan"
            ],
            "a": 2,
            "explain": "Breaking Change Policy berperan untuk mengubah struktur wajib atau makna status code hanya pada versi mayor baru."
          }
        ]
      },
      {
        "id": "api-19",
        "level": "Menengah",
        "title": "File Upload & Streaming API",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada API (File Upload & Streaming API), konsep atau sintaks yang berfungsi untuk klien mengunggah berkas besar langsung ke S3/R2 agar server API tidak terbebani RAM/bandwidth adalah",
            "options": [
              "Structured Request Logging",
              "Presigned URL Direct Upload",
              "Inventory & Shadow APIs",
              "Clear Pagination & Cursor Helpers"
            ],
            "a": 1,
            "explain": "Presigned URL Direct Upload digunakan untuk klien mengunggah berkas besar langsung ke S3/R2 agar server API tidak terbebani RAM/bandwidth."
          },
          {
            "type": "mc",
            "q": "Pada API (File Upload & Streaming API), konsep atau sintaks yang berfungsi untuk memeriksa isi byte awal berkas alih-alih percaya ekstensi nama file demi keamanan adalah",
            "options": [
              "Sandbox Environment",
              "Compression & HTTP/3",
              "MIME & Magic Bytes Validation",
              "Client-Server Architecture"
            ],
            "a": 2,
            "explain": "MIME & Magic Bytes Validation digunakan untuk memeriksa isi byte awal berkas alih-alih percaya ekstensi nama file demi keamanan."
          },
          {
            "type": "mc",
            "q": "Pada API (File Upload & Streaming API), konsep atau sintaks yang berfungsi untuk menolak unggahan melampaui batas ukuran di lapisan proxy/middleware sebelum memenuhi disk adalah",
            "options": [
              "RED Metrics + Distributed Tracing",
              "Idempotent Method (PUT/DELETE)",
              "Nested Resource Path",
              "Max File Size Limit"
            ],
            "a": 3,
            "explain": "Max File Size Limit digunakan untuk menolak unggahan melampaui batas ukuran di lapisan proxy/middleware sebelum memenuhi disk."
          },
          {
            "type": "mc",
            "q": "Pada API (File Upload & Streaming API), konsep atau sintaks yang berfungsi untuk mengalirkan sebagian byte video/audio agar pemutar media bisa melompat (seek) instan adalah",
            "options": [
              "HTTP Range Requests (206)",
              "URL Encoding (encodeURIComponent)",
              "Validasi Skema (Zod/Joi)",
              "204 No Content"
            ],
            "a": 0,
            "explain": "HTTP Range Requests (206) digunakan untuk mengalirkan sebagian byte video/audio agar pemutar media bisa melompat (seek) instan."
          },
          {
            "type": "mc",
            "q": "Pada API (File Upload & Streaming API), konsep atau sintaks yang berfungsi untuk mendorong pembaruan teks/notifikasi satu arah secara streaming melalui koneksi HTTP standar adalah",
            "options": [
              "200 OK & 201 Created",
              "Server-Sent Events (SSE)",
              "credentials: \"include\"",
              "Metadata Paginasi"
            ],
            "a": 1,
            "explain": "Server-Sent Events (SSE) digunakan untuk mendorong pembaruan teks/notifikasi satu arah secara streaming melalui koneksi HTTP standar."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Presigned URL Direct Upload` dalam topik File Upload & Streaming API (API)?",
            "options": [
              "header standar pengiriman token akses JWT atau OAuth2 pada setiap permintaan API",
              "klien mengunggah berkas besar langsung ke S3/R2 agar server API tidak terbebani RAM/bandwidth",
              "menyimpan hanya hash API key di database seperti password agar aman bila database bocor",
              "mengizinkan lonjakan singkat (burst) sambil menjaga rata-rata laju permintaan tetap terkendali"
            ],
            "a": 1,
            "explain": "Presigned URL Direct Upload berperan untuk klien mengunggah berkas besar langsung ke S3/R2 agar server API tidak terbebani RAM/bandwidth."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `MIME & Magic Bytes Validation` dalam topik File Upload & Streaming API (API)?",
            "options": [
              "memverifikasi tanda tangan JWT menggunakan kunci publik penyedia identitas secara otomatis",
              "memeriksa tanda tangan kriptografis header webhook agar payload tidak bisa dipalsukan penyerang",
              "memeriksa isi byte awal berkas alih-alih percaya ekstensi nama file demi keamanan",
              "memberi tahu CDN memisahkan salinan cache berdasarkan header tertentu seperti Accept-Language"
            ],
            "a": 2,
            "explain": "MIME & Magic Bytes Validation berperan untuk memeriksa isi byte awal berkas alih-alih percaya ekstensi nama file demi keamanan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Max File Size Limit` dalam topik File Upload & Streaming API (API)?",
            "options": [
              "melarang penyimpanan respons sensitif (seperti saldo bank/token) di cache mana pun",
              "mengubah struktur wajib atau makna status code hanya pada versi mayor baru",
              "meniru respons layanan pihak ketiga secara deterministik agar pengujian cepat dan offline",
              "menolak unggahan melampaui batas ukuran di lapisan proxy/middleware sebelum memenuhi disk"
            ],
            "a": 3,
            "explain": "Max File Size Limit berperan untuk menolak unggahan melampaui batas ukuran di lapisan proxy/middleware sebelum memenuhi disk."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `HTTP Range Requests (206)` dalam topik File Upload & Streaming API (API)?",
            "options": [
              "mengalirkan sebagian byte video/audio agar pemutar media bisa melompat (seek) instan",
              "menguji siklus penuh routing, middleware, validasi, dan database memakai Supertest atau fetch lokal",
              "autentikasi sertifikat dua arah untuk komunikasi aman antar layanan backend internal",
              "menyediakan /health dan /ready untuk orkestrator dan load balancer"
            ],
            "a": 0,
            "explain": "HTTP Range Requests (206) berperan untuk mengalirkan sebagian byte video/audio agar pemutar media bisa melompat (seek) instan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Server-Sent Events (SSE)` dalam topik File Upload & Streaming API (API)?",
            "options": [
              "memakai satu gaya penamaan (camelCase/snake_case) dan format waktu UTC di seluruh endpoint",
              "mendorong pembaruan teks/notifikasi satu arah secara streaming melalui koneksi HTTP standar",
              "pintu masuk tunggal yang menangani autentikasi terpusat, rate limiting, routing, dan logging",
              "memisahkan pool thread/koneksi tiap dependensi agar gangguan satu vendor tidak melumpuhkan semua fitur"
            ],
            "a": 1,
            "explain": "Server-Sent Events (SSE) berperan untuk mendorong pembaruan teks/notifikasi satu arah secara streaming melalui koneksi HTTP standar."
          }
        ]
      },
      {
        "id": "api-20",
        "level": "Menengah",
        "title": "Testing API: Unit, Integration & Contract",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada API (Testing API: Unit, Integration & Contract), konsep atau sintaks yang berfungsi untuk menguji siklus penuh routing, middleware, validasi, dan database memakai Supertest atau fetch lokal adalah",
            "options": [
              "Integration Test HTTP",
              "Stateless Request",
              "Query Parameter (?page=2&limit=10)",
              "Null vs Omitted Field"
            ],
            "a": 0,
            "explain": "Integration Test HTTP digunakan untuk menguji siklus penuh routing, middleware, validasi, dan database memakai Supertest atau fetch lokal."
          },
          {
            "type": "mc",
            "q": "Pada API (Testing API: Unit, Integration & Contract), konsep atau sintaks yang berfungsi untuk meniru respons layanan pihak ketiga secara deterministik agar pengujian cepat dan offline adalah",
            "options": [
              "Envelope vs Direct Payload",
              "Mocking External APIs (MSW)",
              "AbortSignal Timeout",
              "Access-Control-Allow-Origin"
            ],
            "a": 1,
            "explain": "Mocking External APIs (MSW) digunakan untuk meniru respons layanan pihak ketiga secara deterministik agar pengujian cepat dan offline."
          },
          {
            "type": "mc",
            "q": "Pada API (Testing API: Unit, Integration & Contract), konsep atau sintaks yang berfungsi untuk memastikan perubahan backend tidak melanggar ekspektasi struktur data tim frontend adalah",
            "options": [
              "Same-Origin Policy",
              "Whitelist Kolom Sort",
              "Contract Testing (Pact/OpenAPI)",
              "Request ID di Error"
            ],
            "a": 2,
            "explain": "Contract Testing (Pact/OpenAPI) digunakan untuk memastikan perubahan backend tidak melanggar ekspektasi struktur data tim frontend."
          },
          {
            "type": "mc",
            "q": "Pada API (Testing API: Unit, Integration & Contract), konsep atau sintaks yang berfungsi untuk mensimulasikan ribuan pengguna bersamaan guna mengukur batas RPS dan latensi p99 adalah",
            "options": [
              "Sembunyikan Stack Trace",
              "301 vs 302 vs 307 Redirect",
              "multipart/form-data",
              "Load Testing (k6/Artillery)"
            ],
            "a": 3,
            "explain": "Load Testing (k6/Artillery) digunakan untuk mensimulasikan ribuan pengguna bersamaan guna mengukur batas RPS dan latensi p99."
          },
          {
            "type": "mc",
            "q": "Pada API (Testing API: Unit, Integration & Contract), konsep atau sintaks yang berfungsi untuk menguji input kosong, tipe salah, token kedaluwarsa, dan akses lintas user (IDOR) adalah",
            "options": [
              "Negative & Edge-Case Testing",
              "Authorization: Bearer <token>",
              "API Key Hashing",
              "Token Bucket Algorithm"
            ],
            "a": 0,
            "explain": "Negative & Edge-Case Testing digunakan untuk menguji input kosong, tipe salah, token kedaluwarsa, dan akses lintas user (IDOR)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Integration Test HTTP` dalam topik Testing API: Unit, Integration & Contract (API)?",
            "options": [
              "menguji siklus penuh routing, middleware, validasi, dan database memakai Supertest atau fetch lokal",
              "memberi peringatan terstandar tanggal penghentian endpoint lama kepada konsumen API",
              "mendorong pembaruan teks/notifikasi satu arah secara streaming melalui koneksi HTTP standar",
              "otorisasi berbasis peran (admin/editor) vs atribut dinamis (pemilik dokumen di departemen sama)"
            ],
            "a": 0,
            "explain": "Integration Test HTTP berperan untuk menguji siklus penuh routing, middleware, validasi, dan database memakai Supertest atau fetch lokal."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Mocking External APIs (MSW)` dalam topik Testing API: Unit, Integration & Contract (API)?",
            "options": [
              "memverifikasi kepemilikan resource pada setiap query agar user A tidak bisa membaca data user B",
              "meniru respons layanan pihak ketiga secara deterministik agar pengujian cepat dan offline",
              "memperkecil ukuran respons dengan memilih kolom yang benar-benar dipakai klien",
              "memakai REST untuk API publik/cacheable, gRPC untuk internal berlatensi rendah, GraphQL untuk UI kompleks"
            ],
            "a": 1,
            "explain": "Mocking External APIs (MSW) berperan untuk meniru respons layanan pihak ketiga secara deterministik agar pengujian cepat dan offline."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Contract Testing (Pact/OpenAPI)` dalam topik Testing API: Unit, Integration & Contract (API)?",
            "options": [
              "menggabungkan banyak lookup database berulang menjadi satu batch query efisien",
              "memutus sementara panggilan ke layanan eksternal yang sedang rusak agar sistem tidak ikut macet",
              "memastikan perubahan backend tidak melanggar ekspektasi struktur data tim frontend",
              "mencatat method, path, status, durasi, dan userId dalam format JSON yang mudah di-query"
            ],
            "a": 2,
            "explain": "Contract Testing (Pact/OpenAPI) berperan untuk memastikan perubahan backend tidak melanggar ekspektasi struktur data tim frontend."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Load Testing (k6/Artillery)` dalam topik Testing API: Unit, Integration & Contract (API)?",
            "options": [
              "memantau tiga indikator utama API: Rate (RPS), Errors (% 5xx), dan Duration (latensi p95/p99)",
              "mencegah server mengambil URL internal (169.254.169.254) saat memproses tautan kiriman user",
              "menyediakan pustaka klien ber-autocomplete dan retry bawaan agar integrasi mitra cepat",
              "mensimulasikan ribuan pengguna bersamaan guna mengukur batas RPS dan latensi p99"
            ],
            "a": 3,
            "explain": "Load Testing (k6/Artillery) berperan untuk mensimulasikan ribuan pengguna bersamaan guna mengukur batas RPS dan latensi p99."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Negative & Edge-Case Testing` dalam topik Testing API: Unit, Integration & Contract (API)?",
            "options": [
              "menguji input kosong, tipe salah, token kedaluwarsa, dan akses lintas user (IDOR)",
              "menjaga stabilitas koneksi real-time dan memutus klien mati secara otomatis",
              "menerima permintaan tulis cepat ke antrean pesan lalu memprosesnya secara terkontrol di worker",
              "memberikan performa baca kencang dan stabil pada skala data besar"
            ],
            "a": 0,
            "explain": "Negative & Edge-Case Testing berperan untuk menguji input kosong, tipe salah, token kedaluwarsa, dan akses lintas user (IDOR)."
          }
        ]
      },
      {
        "id": "api-21",
        "level": "Advance",
        "title": "Autentikasi",
        "exercises": [
          {
            "type": "mc",
            "q": "API key vs token: token (JWT) biasanya:",
            "options": [
              "Berisi klaim terenkripsi tanda tangan & punya masa berlaku",
              "Lebih pendek dari key",
              "Tidak bisa dikedaluwarsa",
              "Hanya untuk GET"
            ],
            "a": 0,
            "explain": "JWT membawa payload (sub, exp) yang bisa diverifikasi."
          },
          {
            "type": "fill",
            "q": "JWT terdiri dari header, payload, dan:",
            "code": "xxx.yyy.___",
            "accept": [
              "zzz",
              "signature",
              "tanda tangan"
            ],
            "explain": "Tiga bagian dipisah titik; ketiga = signature."
          },
          {
            "type": "mc",
            "q": "OAuth 2 umumnya memberi:",
            "options": [
              "Access token dengan scope terbatas",
              "Password user ke client",
              "Akses root",
              "Koneksi database langsung"
            ],
            "a": 0,
            "explain": "Scope membatasi aksi yang boleh dilakukan token."
          },
          {
            "type": "mc",
            "q": "Menyimpan token di sisi client paling aman pada:",
            "options": [
              "localStorage (kebal XSS)",
              "httpOnly cookie (kebal XSS baca)",
              "URL query",
              "console.log"
            ],
            "a": 1,
            "explain": "httpOnly cookie tak bisa dibaca lewat JavaScript halaman."
          },
          {
            "type": "arrange",
            "q": "Susun alur login token yang benar:",
            "blocks": [
              "Client kirim kredensial",
              "Server verifikasi",
              "Server kembalikan token",
              "Client pakai token di request berikutnya"
            ],
            "explain": "Kredensial ditukar token sekali; sesudah itu pakai token."
          },
          {
            "type": "mc",
            "q": "Pada API (Autentikasi), konsep atau sintaks yang berfungsi untuk memverifikasi kepemilikan resource pada setiap query agar user A tidak bisa membaca data user B adalah",
            "options": [
              "Offset Pagination (?page=2&limit=20)",
              "Field Validation Errors",
              "Contract Drift Prevention",
              "BOLA / IDOR Prevention"
            ],
            "a": 3,
            "explain": "BOLA / IDOR Prevention digunakan untuk memverifikasi kepemilikan resource pada setiap query agar user A tidak bisa membaca data user B."
          },
          {
            "type": "mc",
            "q": "Pada API (Autentikasi), konsep atau sintaks yang berfungsi untuk otorisasi berbasis peran (admin/editor) vs atribut dinamis (pemilik dokumen di departemen sama) adalah",
            "options": [
              "RBAC vs ABAC",
              "Example Payloads",
              "Accept & Content-Type",
              "Cookie HttpOnly + SameSite"
            ],
            "a": 0,
            "explain": "RBAC vs ABAC digunakan untuk otorisasi berbasis peran (admin/editor) vs atribut dinamis (pemilik dokumen di departemen sama)."
          },
          {
            "type": "mc",
            "q": "Pada API (Autentikasi), konsep atau sintaks yang berfungsi untuk autentikasi sertifikat dua arah untuk komunikasi aman antar layanan backend internal adalah",
            "options": [
              "Access Token vs Refresh Token",
              "mTLS (Mutual TLS)",
              "State Parameter CSRF",
              "Webhook Push Model"
            ],
            "a": 1,
            "explain": "mTLS (Mutual TLS) digunakan untuk autentikasi sertifikat dua arah untuk komunikasi aman antar layanan backend internal."
          },
          {
            "type": "mc",
            "q": "Pada API (Autentikasi), konsep atau sintaks yang berfungsi untuk membatasi dampak kebocoran token dengan masa berlaku singkat dan cakupan aksi sempit adalah",
            "options": [
              "Redis Atomic Rate Limiter",
              "Cache-Control: private vs public",
              "Short-Lived Scoped Tokens",
              "Expand-Contract API"
            ],
            "a": 2,
            "explain": "Short-Lived Scoped Tokens digunakan untuk membatasi dampak kebocoran token dengan masa berlaku singkat dan cakupan aksi sempit."
          },
          {
            "type": "mc",
            "q": "Pada API (Autentikasi), konsep atau sintaks yang berfungsi untuk tetap memverifikasi identitas panggilan antar microservice di dalam jaringan privat adalah",
            "options": [
              "Deprecation & Sunset Header",
              "Server-Sent Events (SSE)",
              "RBAC vs ABAC",
              "Zero-Trust Internal API"
            ],
            "a": 3,
            "explain": "Zero-Trust Internal API digunakan untuk tetap memverifikasi identitas panggilan antar microservice di dalam jaringan privat."
          }
        ]
      },
      {
        "id": "api-22",
        "level": "Advance",
        "title": "Praktik Terbaik",
        "exercises": [
          {
            "type": "mc",
            "q": "Pagination pada list besar berfungsi untuk:",
            "options": [
              "Membagi hasil jadi halaman agar ringan",
              "Menghapus data",
              "Menambah kolom",
              "Mengurutkan alfabet"
            ],
            "a": 0,
            "explain": "mis. ?page=2&limit=20 — hindari mengirim semua sekaligus."
          },
          {
            "type": "fill",
            "q": "Batasi jumlah item per halaman:",
            "code": "GET /items?page=1&___=20",
            "accept": [
              "limit",
              "per_page",
              "size",
              "pageSize",
              "pagesize",
              "count"
            ],
            "explain": "limit/per_page mengendalikan ukuran halaman."
          },
          {
            "type": "mc",
            "q": "Versioning API (mis. /api/v1/) berguna untuk:",
            "options": [
              "Mengubah API tanpa memecah client lama",
              "Mempercepat server",
              "Mengurangi data",
              "Membuat token"
            ],
            "a": 0,
            "explain": "v1 tetap hidup saat v2 dirilis."
          },
          {
            "type": "mc",
            "q": "Retry dengan exponential backoff berarti:",
            "options": [
              "Coba ulang dengan jeda yang makin panjang",
              "Kirim request tanpa henti",
              "Hentikan selamanya",
              "Hapus token"
            ],
            "a": 0,
            "explain": "Jeda tumbuh (mis. 1s, 2s, 4s) meredam lonjakan."
          },
          {
            "type": "fill",
            "q": "Cache respons GET dengan header:",
            "code": "___: max-age=3600",
            "accept": [
              "cache-control"
            ],
            "explain": "Cache-Control mengatur lama cache dipakai."
          },
          {
            "type": "mc",
            "q": "Pada API (Praktik Terbaik), konsep atau sintaks yang berfungsi untuk memastikan retry klik tombol bayar tidak menciptakan dua transaksi penagihan adalah",
            "options": [
              "OpenID Connect (ID Token)",
              "Per-User vs Per-IP Limit",
              "Idempotency-Key untuk Transaksi",
              "ETag & If-None-Match"
            ],
            "a": 2,
            "explain": "Idempotency-Key untuk Transaksi digunakan untuk memastikan retry klik tombol bayar tidak menciptakan dua transaksi penagihan."
          },
          {
            "type": "mc",
            "q": "Pada API (Praktik Terbaik), konsep atau sintaks yang berfungsi untuk menetapkan batas waktu panggilan downstream dan hanya mengulang galat sementara (503/network) adalah",
            "options": [
              "Webhook Idempotency (event_id)",
              "Additive Changes Only",
              "HTTP Range Requests (206)",
              "Graceful Timeout & Retries"
            ],
            "a": 3,
            "explain": "Graceful Timeout & Retries digunakan untuk menetapkan batas waktu panggilan downstream dan hanya mengulang galat sementara (503/network)."
          },
          {
            "type": "mc",
            "q": "Pada API (Praktik Terbaik), konsep atau sintaks yang berfungsi untuk memperkecil ukuran respons dengan memilih kolom yang benar-benar dipakai klien adalah",
            "options": [
              "Payload Size & Field Selection",
              "Max File Size Limit",
              "Negative & Edge-Case Testing",
              "Graceful Timeout & Retries"
            ],
            "a": 0,
            "explain": "Payload Size & Field Selection digunakan untuk memperkecil ukuran respons dengan memilih kolom yang benar-benar dipakai klien."
          },
          {
            "type": "mc",
            "q": "Pada API (Praktik Terbaik), konsep atau sintaks yang berfungsi untuk memakai satu gaya penamaan (camelCase/snake_case) dan format waktu UTC di seluruh endpoint adalah",
            "options": [
              "Idempotency-Key untuk Transaksi",
              "Consistent Naming & Timestamps",
              "tRPC End-to-End Type Safety",
              "DDoS & WAF Layer"
            ],
            "a": 1,
            "explain": "Consistent Naming & Timestamps digunakan untuk memakai satu gaya penamaan (camelCase/snake_case) dan format waktu UTC di seluruh endpoint."
          },
          {
            "type": "mc",
            "q": "Pada API (Praktik Terbaik), konsep atau sintaks yang berfungsi untuk menyediakan /health dan /ready untuk orkestrator dan load balancer adalah",
            "options": [
              "Canary Routing di Gateway",
              "W3C Traceparent Header",
              "Health & Readiness Endpoints",
              "Unrestricted Resource Consumption (API4)"
            ],
            "a": 2,
            "explain": "Health & Readiness Endpoints digunakan untuk menyediakan /health dan /ready untuk orkestrator dan load balancer."
          }
        ]
      },
      {
        "id": "api-23",
        "level": "Advance",
        "title": "GraphQL vs REST vs gRPC",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada API (GraphQL vs REST vs gRPC), konsep atau sintaks yang berfungsi untuk mengizinkan klien memilih tepat field yang dibutuhkan dalam satu query tanpa over-fetching adalah",
            "options": [
              "Contract Testing (Pact/OpenAPI)",
              "GraphQL Single Endpoint",
              "Zero-Trust Internal API",
              "gRPC + Protocol Buffers"
            ],
            "a": 1,
            "explain": "GraphQL Single Endpoint digunakan untuk mengizinkan klien memilih tepat field yang dibutuhkan dalam satu query tanpa over-fetching."
          },
          {
            "type": "mc",
            "q": "Pada API (GraphQL vs REST vs gRPC), konsep atau sintaks yang berfungsi untuk komunikasi biner berkinerja sangat tinggi di atas HTTP/2 ideal untuk antar microservice internal adalah",
            "options": [
              "GraphQL Single Endpoint",
              "Request Transformation",
              "gRPC + Protocol Buffers",
              "Fallback Cached Response"
            ],
            "a": 2,
            "explain": "gRPC + Protocol Buffers digunakan untuk komunikasi biner berkinerja sangat tinggi di atas HTTP/2 ideal untuk antar microservice internal."
          },
          {
            "type": "mc",
            "q": "Pada API (GraphQL vs REST vs gRPC), konsep atau sintaks yang berfungsi untuk berbagi tipe TypeScript langsung antara server dan klien dalam satu monorepo adalah",
            "options": [
              "Exponential Backoff + Jitter",
              "Broken Object Level Authorization (API1)",
              "Pub/Sub Backplane (Redis)",
              "tRPC End-to-End Type Safety"
            ],
            "a": 3,
            "explain": "tRPC End-to-End Type Safety digunakan untuk berbagi tipe TypeScript langsung antara server dan klien dalam satu monorepo."
          },
          {
            "type": "mc",
            "q": "Pada API (GraphQL vs REST vs gRPC), konsep atau sintaks yang berfungsi untuk menggabungkan banyak lookup database berulang menjadi satu batch query efisien adalah",
            "options": [
              "GraphQL N+1 & DataLoader",
              "WebSocket Full-Duplex",
              "Self-Service API Keys & Logs",
              "Auth Aman + Anti-BOLA + Rate Limit"
            ],
            "a": 0,
            "explain": "GraphQL N+1 & DataLoader digunakan untuk menggabungkan banyak lookup database berulang menjadi satu batch query efisien."
          },
          {
            "type": "mc",
            "q": "Pada API (GraphQL vs REST vs gRPC), konsep atau sintaks yang berfungsi untuk memakai REST untuk API publik/cacheable, gRPC untuk internal berlatensi rendah, GraphQL untuk UI kompleks adalah",
            "options": [
              "Kontrak OpenAPI + Validasi Ketat",
              "Pemilihan Protokol Tepat",
              "JSON Payload",
              "HEAD Method"
            ],
            "a": 1,
            "explain": "Pemilihan Protokol Tepat digunakan untuk memakai REST untuk API publik/cacheable, gRPC untuk internal berlatensi rendah, GraphQL untuk UI kompleks."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `GraphQL Single Endpoint` dalam topik GraphQL vs REST vs gRPC (API)?",
            "options": [
              "menandakan permintaan berhasil (200) atau sumber daya baru berhasil dibuat (201)",
              "mengizinkan klien memilih tepat field yang dibutuhkan dalam satu query tanpa over-fetching",
              "opsi fetch untuk menyertakan cookie HttpOnly pada permintaan lintas origin (butuh origin eksplisit, bukan *)",
              "menyertakan nextCursor atau totalPages agar UI tahu kapan tombol \"Muat Lagi\" disembunyikan"
            ],
            "a": 1,
            "explain": "GraphQL Single Endpoint berperan untuk mengizinkan klien memilih tepat field yang dibutuhkan dalam satu query tanpa over-fetching."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `gRPC + Protocol Buffers` dalam topik GraphQL vs REST vs gRPC (API)?",
            "options": [
              "membatasi nilai limit maksimum (mis. 100) agar klien tidak meminta jutaan baris sekaligus",
              "standar deskripsi kontrak endpoint, skema body, autentikasi, dan contoh respons API",
              "komunikasi biner berkinerja sangat tinggi di atas HTTP/2 ideal untuk antar microservice internal",
              "menandakan bentrok state seperti mendaftar email yang sudah dipakai atau konflik versi edit"
            ],
            "a": 2,
            "explain": "gRPC + Protocol Buffers berperan untuk komunikasi biner berkinerja sangat tinggi di atas HTTP/2 ideal untuk antar microservice internal."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `tRPC End-to-End Type Safety` dalam topik GraphQL vs REST vs gRPC (API)?",
            "options": [
              "memberi tahu klien untuk memakai salinan cache lokal karena ETag belum berubah",
              "memberi tahu server bahwa klien mendukung kompresi respons agar transfer lebih cepat",
              "alur otorisasi paling aman untuk aplikasi web SPA dan mobile modern",
              "berbagi tipe TypeScript langsung antara server dan klien dalam satu monorepo"
            ],
            "a": 3,
            "explain": "tRPC End-to-End Type Safety berperan untuk berbagi tipe TypeScript langsung antara server dan klien dalam satu monorepo."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `GraphQL N+1 & DataLoader` dalam topik GraphQL vs REST vs gRPC (API)?",
            "options": [
              "menggabungkan banyak lookup database berulang menjadi satu batch query efisien",
              "mekanisme daftar blokir atau rotasi refresh token untuk mencabut akses saat user logout/diretas",
              "menghitung permintaan akurat lintas batas menit tanpa celah lonjakan di pergantian jendela",
              "mengulang pengiriman webhook gagal dengan jeda makin panjang (1m, 5m, 30m)"
            ],
            "a": 0,
            "explain": "GraphQL N+1 & DataLoader berperan untuk menggabungkan banyak lookup database berulang menjadi satu batch query efisien."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Pemilihan Protokol Tepat` dalam topik GraphQL vs REST vs gRPC (API)?",
            "options": [
              "segera membalas 200 OK lalu memproses payload di antrean latar belakang agar pengirim tidak timeout",
              "memakai REST untuk API publik/cacheable, gRPC untuk internal berlatensi rendah, GraphQL untuk UI kompleks",
              "menyajikan respons cache instan sambil menyegarkan salinan baru di belakang layar",
              "memeriksa isi byte awal berkas alih-alih percaya ekstensi nama file demi keamanan"
            ],
            "a": 1,
            "explain": "Pemilihan Protokol Tepat berperan untuk memakai REST untuk API publik/cacheable, gRPC untuk internal berlatensi rendah, GraphQL untuk UI kompleks."
          }
        ]
      },
      {
        "id": "api-24",
        "level": "Advance",
        "title": "API Gateway & Reverse Proxy",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada API (API Gateway & Reverse Proxy), konsep atau sintaks yang berfungsi untuk pintu masuk tunggal yang menangani autentikasi terpusat, rate limiting, routing, dan logging adalah",
            "options": [
              "API Gateway",
              "PII Redaction di Logs",
              "Short vs Long Polling",
              "Changelog & Migration Guides"
            ],
            "a": 0,
            "explain": "API Gateway digunakan untuk pintu masuk tunggal yang menangani autentikasi terpusat, rate limiting, routing, dan logging."
          },
          {
            "type": "mc",
            "q": "Pada API (API Gateway & Reverse Proxy), konsep atau sintaks yang berfungsi untuk mendekripsi HTTPS di lapisan edge/gateway agar layanan internal fokus pada logika bisnis adalah",
            "options": [
              "Clear Pagination & Cursor Helpers",
              "TLS Termination",
              "Graceful Load Shedding",
              "Endpoint & Base URL"
            ],
            "a": 1,
            "explain": "TLS Termination digunakan untuk mendekripsi HTTPS di lapisan edge/gateway agar layanan internal fokus pada logika bisnis."
          },
          {
            "type": "mc",
            "q": "Pada API (API Gateway & Reverse Proxy), konsep atau sintaks yang berfungsi untuk menambahkan header identitas terverifikasi sebelum meneruskan request ke microservice hilir adalah",
            "options": [
              "Client-Server Architecture",
              "POST vs PUT vs PATCH",
              "Request Transformation",
              "Konsistensi Penamaan Plural"
            ],
            "a": 2,
            "explain": "Request Transformation digunakan untuk menambahkan header identitas terverifikasi sebelum meneruskan request ke microservice hilir."
          },
          {
            "type": "mc",
            "q": "Pada API (API Gateway & Reverse Proxy), konsep atau sintaks yang berfungsi untuk mengarahkan 5% trafik ke layanan versi baru untuk validasi produksi berisiko rendah adalah",
            "options": [
              "Nested Resource Path",
              "fetch(url, options)",
              "400 Bad Request & 422 Unprocessable",
              "Canary Routing di Gateway"
            ],
            "a": 3,
            "explain": "Canary Routing di Gateway digunakan untuk mengarahkan 5% trafik ke layanan versi baru untuk validasi produksi berisiko rendah."
          },
          {
            "type": "mc",
            "q": "Pada API (API Gateway & Reverse Proxy), konsep atau sintaks yang berfungsi untuk menyaring payload berbahaya dan banjir request sebelum mencapai server aplikasi adalah",
            "options": [
              "DDoS & WAF Layer",
              "204 No Content",
              "Access-Control-Max-Age",
              "Problem Details (application/problem+json)"
            ],
            "a": 0,
            "explain": "DDoS & WAF Layer digunakan untuk menyaring payload berbahaya dan banjir request sebelum mencapai server aplikasi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `API Gateway` dalam topik API Gateway & Reverse Proxy (API)?",
            "options": [
              "pintu masuk tunggal yang menangani autentikasi terpusat, rate limiting, routing, dan logging",
              "header standar pengiriman token akses JWT atau OAuth2 pada setiap permintaan API",
              "menyimpan hanya hash API key di database seperti password agar aman bila database bocor",
              "mengizinkan lonjakan singkat (burst) sambil menjaga rata-rata laju permintaan tetap terkendali"
            ],
            "a": 0,
            "explain": "API Gateway berperan untuk pintu masuk tunggal yang menangani autentikasi terpusat, rate limiting, routing, dan logging."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `TLS Termination` dalam topik API Gateway & Reverse Proxy (API)?",
            "options": [
              "memverifikasi tanda tangan JWT menggunakan kunci publik penyedia identitas secara otomatis",
              "mendekripsi HTTPS di lapisan edge/gateway agar layanan internal fokus pada logika bisnis",
              "memeriksa tanda tangan kriptografis header webhook agar payload tidak bisa dipalsukan penyerang",
              "memberi tahu CDN memisahkan salinan cache berdasarkan header tertentu seperti Accept-Language"
            ],
            "a": 1,
            "explain": "TLS Termination berperan untuk mendekripsi HTTPS di lapisan edge/gateway agar layanan internal fokus pada logika bisnis."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Request Transformation` dalam topik API Gateway & Reverse Proxy (API)?",
            "options": [
              "melarang penyimpanan respons sensitif (seperti saldo bank/token) di cache mana pun",
              "mengubah struktur wajib atau makna status code hanya pada versi mayor baru",
              "menambahkan header identitas terverifikasi sebelum meneruskan request ke microservice hilir",
              "meniru respons layanan pihak ketiga secara deterministik agar pengujian cepat dan offline"
            ],
            "a": 2,
            "explain": "Request Transformation berperan untuk menambahkan header identitas terverifikasi sebelum meneruskan request ke microservice hilir."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Canary Routing di Gateway` dalam topik API Gateway & Reverse Proxy (API)?",
            "options": [
              "menguji siklus penuh routing, middleware, validasi, dan database memakai Supertest atau fetch lokal",
              "autentikasi sertifikat dua arah untuk komunikasi aman antar layanan backend internal",
              "menyediakan /health dan /ready untuk orkestrator dan load balancer",
              "mengarahkan 5% trafik ke layanan versi baru untuk validasi produksi berisiko rendah"
            ],
            "a": 3,
            "explain": "Canary Routing di Gateway berperan untuk mengarahkan 5% trafik ke layanan versi baru untuk validasi produksi berisiko rendah."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `DDoS & WAF Layer` dalam topik API Gateway & Reverse Proxy (API)?",
            "options": [
              "menyaring payload berbahaya dan banjir request sebelum mencapai server aplikasi",
              "memakai satu gaya penamaan (camelCase/snake_case) dan format waktu UTC di seluruh endpoint",
              "pintu masuk tunggal yang menangani autentikasi terpusat, rate limiting, routing, dan logging",
              "memisahkan pool thread/koneksi tiap dependensi agar gangguan satu vendor tidak melumpuhkan semua fitur"
            ],
            "a": 0,
            "explain": "DDoS & WAF Layer berperan untuk menyaring payload berbahaya dan banjir request sebelum mencapai server aplikasi."
          }
        ]
      },
      {
        "id": "api-25",
        "level": "Advance",
        "title": "Resilience: Circuit Breaker & Bulkhead",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada API (Resilience: Circuit Breaker & Bulkhead), konsep atau sintaks yang berfungsi untuk memutus sementara panggilan ke layanan eksternal yang sedang rusak agar sistem tidak ikut macet adalah",
            "options": [
              "Safe Method (GET/HEAD)",
              "URL Encoding (encodeURIComponent)",
              "Validasi Skema (Zod/Joi)",
              "Circuit Breaker Pattern"
            ],
            "a": 3,
            "explain": "Circuit Breaker Pattern digunakan untuk memutus sementara panggilan ke layanan eksternal yang sedang rusak agar sistem tidak ikut macet."
          },
          {
            "type": "mc",
            "q": "Pada API (Resilience: Circuit Breaker & Bulkhead), konsep atau sintaks yang berfungsi untuk menguji beberapa permintaan percobaan setelah jeda cooldown untuk melihat apakah layanan sudah pulih adalah",
            "options": [
              "Half-Open State",
              "Null vs Omitted Field",
              "200 OK & 201 Created",
              "credentials: \"include\""
            ],
            "a": 0,
            "explain": "Half-Open State digunakan untuk menguji beberapa permintaan percobaan setelah jeda cooldown untuk melihat apakah layanan sudah pulih."
          },
          {
            "type": "mc",
            "q": "Pada API (Resilience: Circuit Breaker & Bulkhead), konsep atau sintaks yang berfungsi untuk memisahkan pool thread/koneksi tiap dependensi agar gangguan satu vendor tidak melumpuhkan semua fitur adalah",
            "options": [
              "Access-Control-Allow-Origin",
              "Bulkhead Isolation",
              "Max Limit Cap",
              "OpenAPI Specification (YAML/JSON)"
            ],
            "a": 1,
            "explain": "Bulkhead Isolation digunakan untuk memisahkan pool thread/koneksi tiap dependensi agar gangguan satu vendor tidak melumpuhkan semua fitur."
          },
          {
            "type": "mc",
            "q": "Pada API (Resilience: Circuit Breaker & Bulkhead), konsep atau sintaks yang berfungsi untuk menambahkan variasi acak pada jeda retry agar ribuan klien tidak menyerang server bersamaan adalah",
            "options": [
              "Request ID di Error",
              "304 Not Modified",
              "Exponential Backoff + Jitter",
              "Accept-Encoding: br, gzip"
            ],
            "a": 2,
            "explain": "Exponential Backoff + Jitter digunakan untuk menambahkan variasi acak pada jeda retry agar ribuan klien tidak menyerang server bersamaan."
          },
          {
            "type": "mc",
            "q": "Pada API (Resilience: Circuit Breaker & Bulkhead), konsep atau sintaks yang berfungsi untuk mengembalikan data terakhir yang diketahui sehat saat layanan rekomendasi sedang turun adalah",
            "options": [
              "multipart/form-data",
              "Token Revocation",
              "Sliding Window Counter",
              "Fallback Cached Response"
            ],
            "a": 3,
            "explain": "Fallback Cached Response digunakan untuk mengembalikan data terakhir yang diketahui sehat saat layanan rekomendasi sedang turun."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Circuit Breaker Pattern` dalam topik Resilience: Circuit Breaker & Bulkhead (API)?",
            "options": [
              "memberi peringatan terstandar tanggal penghentian endpoint lama kepada konsumen API",
              "mendorong pembaruan teks/notifikasi satu arah secara streaming melalui koneksi HTTP standar",
              "otorisasi berbasis peran (admin/editor) vs atribut dinamis (pemilik dokumen di departemen sama)",
              "memutus sementara panggilan ke layanan eksternal yang sedang rusak agar sistem tidak ikut macet"
            ],
            "a": 3,
            "explain": "Circuit Breaker Pattern berperan untuk memutus sementara panggilan ke layanan eksternal yang sedang rusak agar sistem tidak ikut macet."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Half-Open State` dalam topik Resilience: Circuit Breaker & Bulkhead (API)?",
            "options": [
              "menguji beberapa permintaan percobaan setelah jeda cooldown untuk melihat apakah layanan sudah pulih",
              "memverifikasi kepemilikan resource pada setiap query agar user A tidak bisa membaca data user B",
              "memperkecil ukuran respons dengan memilih kolom yang benar-benar dipakai klien",
              "memakai REST untuk API publik/cacheable, gRPC untuk internal berlatensi rendah, GraphQL untuk UI kompleks"
            ],
            "a": 0,
            "explain": "Half-Open State berperan untuk menguji beberapa permintaan percobaan setelah jeda cooldown untuk melihat apakah layanan sudah pulih."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Bulkhead Isolation` dalam topik Resilience: Circuit Breaker & Bulkhead (API)?",
            "options": [
              "menggabungkan banyak lookup database berulang menjadi satu batch query efisien",
              "memisahkan pool thread/koneksi tiap dependensi agar gangguan satu vendor tidak melumpuhkan semua fitur",
              "memutus sementara panggilan ke layanan eksternal yang sedang rusak agar sistem tidak ikut macet",
              "mencatat method, path, status, durasi, dan userId dalam format JSON yang mudah di-query"
            ],
            "a": 1,
            "explain": "Bulkhead Isolation berperan untuk memisahkan pool thread/koneksi tiap dependensi agar gangguan satu vendor tidak melumpuhkan semua fitur."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Exponential Backoff + Jitter` dalam topik Resilience: Circuit Breaker & Bulkhead (API)?",
            "options": [
              "memantau tiga indikator utama API: Rate (RPS), Errors (% 5xx), dan Duration (latensi p95/p99)",
              "mencegah server mengambil URL internal (169.254.169.254) saat memproses tautan kiriman user",
              "menambahkan variasi acak pada jeda retry agar ribuan klien tidak menyerang server bersamaan",
              "menyediakan pustaka klien ber-autocomplete dan retry bawaan agar integrasi mitra cepat"
            ],
            "a": 2,
            "explain": "Exponential Backoff + Jitter berperan untuk menambahkan variasi acak pada jeda retry agar ribuan klien tidak menyerang server bersamaan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Fallback Cached Response` dalam topik Resilience: Circuit Breaker & Bulkhead (API)?",
            "options": [
              "menjaga stabilitas koneksi real-time dan memutus klien mati secara otomatis",
              "menerima permintaan tulis cepat ke antrean pesan lalu memprosesnya secara terkontrol di worker",
              "memberikan performa baca kencang dan stabil pada skala data besar",
              "mengembalikan data terakhir yang diketahui sehat saat layanan rekomendasi sedang turun"
            ],
            "a": 3,
            "explain": "Fallback Cached Response berperan untuk mengembalikan data terakhir yang diketahui sehat saat layanan rekomendasi sedang turun."
          }
        ]
      },
      {
        "id": "api-26",
        "level": "Advance",
        "title": "Observabilitas API & Distributed Tracing",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada API (Observabilitas API & Distributed Tracing), konsep atau sintaks yang berfungsi untuk meneruskan ID jejak terdistribusi melintasi gateway dan seluruh microservice terkait adalah",
            "options": [
              "Cursor Pagination (?after=cursor)",
              "Sembunyikan Stack Trace",
              "W3C Traceparent Header",
              "301 vs 302 vs 307 Redirect"
            ],
            "a": 2,
            "explain": "W3C Traceparent Header digunakan untuk meneruskan ID jejak terdistribusi melintasi gateway dan seluruh microservice terkait."
          },
          {
            "type": "mc",
            "q": "Pada API (Observabilitas API & Distributed Tracing), konsep atau sintaks yang berfungsi untuk memantau tiga indikator utama API: Rate (RPS), Errors (% 5xx), dan Duration (latensi p95/p99) adalah",
            "options": [
              "Contract Drift Prevention",
              "Authorization: Bearer <token>",
              "API Key Hashing",
              "RED Metrics"
            ],
            "a": 3,
            "explain": "RED Metrics digunakan untuk memantau tiga indikator utama API: Rate (RPS), Errors (% 5xx), dan Duration (latensi p95/p99)."
          },
          {
            "type": "mc",
            "q": "Pada API (Observabilitas API & Distributed Tracing), konsep atau sintaks yang berfungsi untuk mencatat method, path, status, durasi, dan userId dalam format JSON yang mudah di-query adalah",
            "options": [
              "Structured Request Logging",
              "Cookie HttpOnly + SameSite",
              "JWKS Public Key Verification",
              "HMAC Signature Verification"
            ],
            "a": 0,
            "explain": "Structured Request Logging digunakan untuk mencatat method, path, status, durasi, dan userId dalam format JSON yang mudah di-query."
          },
          {
            "type": "mc",
            "q": "Pada API (Observabilitas API & Distributed Tracing), konsep atau sintaks yang berfungsi untuk menghapus token Authorization, nomor kartu, dan kata sandi sebelum menulis log adalah",
            "options": [
              "Webhook Push Model",
              "PII Redaction di Logs",
              "Cache-Control: no-store",
              "Breaking Change Policy"
            ],
            "a": 1,
            "explain": "PII Redaction di Logs digunakan untuk menghapus token Authorization, nomor kartu, dan kata sandi sebelum menulis log."
          },
          {
            "type": "mc",
            "q": "Pada API (Observabilitas API & Distributed Tracing), konsep atau sintaks yang berfungsi untuk memberi peringatan dini saat tingkat galat menggerus anggaran keandalan layanan adalah",
            "options": [
              "Expand-Contract API",
              "Integration Test HTTP",
              "SLO & Alerting Berbasis Burn Rate",
              "mTLS (Mutual TLS)"
            ],
            "a": 2,
            "explain": "SLO & Alerting Berbasis Burn Rate digunakan untuk memberi peringatan dini saat tingkat galat menggerus anggaran keandalan layanan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `W3C Traceparent Header` dalam topik Observabilitas API & Distributed Tracing (API)?",
            "options": [
              "mengarahkan 5% trafik ke layanan versi baru untuk validasi produksi berisiko rendah",
              "serangan yang menghabiskan CPU/RAM melalui limit terlalu besar atau query bersarang ekstrem",
              "meneruskan ID jejak terdistribusi melintasi gateway dan seluruh microservice terkait",
              "menjaga stabilitas koneksi real-time dan memutus klien mati secara otomatis"
            ],
            "a": 2,
            "explain": "W3C Traceparent Header berperan untuk meneruskan ID jejak terdistribusi melintasi gateway dan seluruh microservice terkait."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `RED Metrics` dalam topik Observabilitas API & Distributed Tracing (API)?",
            "options": [
              "kerentanan saat body JSON langsung diteruskan ke model DB sehingga attacker bisa menyisipkan role: \"admin\"",
              "menyelaraskan pesan WebSocket lintas banyak server backend di belakang load balancer",
              "menyajikan respons publik ber-cache dari PoP edge terdekat demi TTFB sub-50ms",
              "memantau tiga indikator utama API: Rate (RPS), Errors (% 5xx), dan Duration (latensi p95/p99)"
            ],
            "a": 3,
            "explain": "RED Metrics berperan untuk memantau tiga indikator utama API: Rate (RPS), Errors (% 5xx), dan Duration (latensi p95/p99)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Structured Request Logging` dalam topik Observabilitas API & Distributed Tracing (API)?",
            "options": [
              "mencatat method, path, status, durasi, dan userId dalam format JSON yang mudah di-query",
              "memudahkan developer membuat kunci uji dan melihat log permintaan mereka di portal",
              "melindungi data pengguna dari akses tak sah dan penyalahgunaan trafik",
              "kesepakatan format request, respons, dan kode galat antara tim frontend dan backend"
            ],
            "a": 0,
            "explain": "Structured Request Logging berperan untuk mencatat method, path, status, durasi, dan userId dalam format JSON yang mudah di-query."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `PII Redaction di Logs` dalam topik Observabilitas API & Distributed Tracing (API)?",
            "options": [
              "format pertukaran data teks ringan berbasis pasangan kunci-nilai yang didukung semua bahasa",
              "menghapus token Authorization, nomor kartu, dan kata sandi sebelum menulis log",
              "meminta hanya header respons tanpa body untuk mengecek ketersediaan atau ukuran file",
              "format standar internasional tanggal/waktu (2026-12-04T02:00:00Z) pada payload API"
            ],
            "a": 1,
            "explain": "PII Redaction di Logs berperan untuk menghapus token Authorization, nomor kartu, dan kata sandi sebelum menulis log."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `SLO & Alerting Berbasis Burn Rate` dalam topik Observabilitas API & Distributed Tracing (API)?",
            "options": [
              "mengonversi teks JSON menjadi objek JavaScript dan sebaliknya",
              "header wajib saat mengirim body JSON agar server tahu cara mem-parsing-nya",
              "memberi peringatan dini saat tingkat galat menggerus anggaran keandalan layanan",
              "menandakan batas rate limit terlampaui (429) atau layanan sementara penuh/perawatan (503)"
            ],
            "a": 2,
            "explain": "SLO & Alerting Berbasis Burn Rate berperan untuk memberi peringatan dini saat tingkat galat menggerus anggaran keandalan layanan."
          }
        ]
      },
      {
        "id": "api-27",
        "level": "Advance",
        "title": "OWASP API Security Top 10",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada API (OWASP API Security Top 10), konsep atau sintaks yang berfungsi untuk celah paling sering di mana endpoint tidak mengecek apakah objek milik pengguna yang login adalah",
            "options": [
              "OAuth Scopes",
              "Broken Object Level Authorization (API1)",
              "Redis Atomic Rate Limiter",
              "Cache-Control: private vs public"
            ],
            "a": 1,
            "explain": "Broken Object Level Authorization (API1) digunakan untuk celah paling sering di mana endpoint tidak mengecek apakah objek milik pengguna yang login."
          },
          {
            "type": "mc",
            "q": "Pada API (OWASP API Security Top 10), konsep atau sintaks yang berfungsi untuk kerentanan saat body JSON langsung diteruskan ke model DB sehingga attacker bisa menyisipkan role: \"admin\" adalah",
            "options": [
              "ETag & If-None-Match",
              "Deprecation & Sunset Header",
              "Mass Assignment (API3)",
              "Server-Sent Events (SSE)"
            ],
            "a": 2,
            "explain": "Mass Assignment (API3) digunakan untuk kerentanan saat body JSON langsung diteruskan ke model DB sehingga attacker bisa menyisipkan role: \"admin\"."
          },
          {
            "type": "mc",
            "q": "Pada API (OWASP API Security Top 10), konsep atau sintaks yang berfungsi untuk serangan yang menghabiskan CPU/RAM melalui limit terlalu besar atau query bersarang ekstrem adalah",
            "options": [
              "HTTP Range Requests (206)",
              "BOLA / IDOR Prevention",
              "Payload Size & Field Selection",
              "Unrestricted Resource Consumption (API4)"
            ],
            "a": 3,
            "explain": "Unrestricted Resource Consumption (API4) digunakan untuk serangan yang menghabiskan CPU/RAM melalui limit terlalu besar atau query bersarang ekstrem."
          },
          {
            "type": "mc",
            "q": "Pada API (OWASP API Security Top 10), konsep atau sintaks yang berfungsi untuk mencegah server mengambil URL internal (169.254.169.254) saat memproses tautan kiriman user adalah",
            "options": [
              "SSRF (Server-Side Request Forgery)",
              "Graceful Timeout & Retries",
              "GraphQL N+1 & DataLoader",
              "Circuit Breaker Pattern"
            ],
            "a": 0,
            "explain": "SSRF (Server-Side Request Forgery) digunakan untuk mencegah server mengambil URL internal (169.254.169.254) saat memproses tautan kiriman user."
          },
          {
            "type": "mc",
            "q": "Pada API (OWASP API Security Top 10), konsep atau sintaks yang berfungsi untuk mematikan endpoint lama tak terawat yang sering luput dari tambalan keamanan adalah",
            "options": [
              "DDoS & WAF Layer",
              "Inventory & Shadow APIs",
              "RED Metrics",
              "SSRF (Server-Side Request Forgery)"
            ],
            "a": 1,
            "explain": "Inventory & Shadow APIs digunakan untuk mematikan endpoint lama tak terawat yang sering luput dari tambalan keamanan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Broken Object Level Authorization (API1)` dalam topik OWASP API Security Top 10 (API)?",
            "options": [
              "menolak permintaan berprioritas rendah dengan 503 saat beban puncak demi menyelamatkan fitur inti",
              "celah paling sering di mana endpoint tidak mengecek apakah objek milik pengguna yang login",
              "alamat spesifik sumber daya pada server seperti https://api.contoh.com/v1/users",
              "metode yang dipakai browser mengecek izin CORS sebelum mengirim request lintas origin"
            ],
            "a": 1,
            "explain": "Broken Object Level Authorization (API1) berperan untuk celah paling sering di mana endpoint tidak mengecek apakah objek milik pengguna yang login."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Mass Assignment (API3)` dalam topik OWASP API Security Top 10 (API)?",
            "options": [
              "POST membuat data baru, PUT mengganti utuh, dan PATCH mengubah sebagian field saja",
              "memakai kata benda jamak huruf kecil (/products) agar endpoint intuitif",
              "kerentanan saat body JSON langsung diteruskan ke model DB sehingga attacker bisa menyisipkan role: \"admin\"",
              "membaca dan mengurai body respons HTTP sebagai Promise objek JSON"
            ],
            "a": 2,
            "explain": "Mass Assignment (API3) berperan untuk kerentanan saat body JSON langsung diteruskan ke model DB sehingga attacker bisa menyisipkan role: \"admin\"."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Unrestricted Resource Consumption (API4)` dalam topik OWASP API Security Top 10 (API)?",
            "options": [
              "API standar browser & Node.js untuk mengirim permintaan HTTP asinkron",
              "menandakan kesalahan format permintaan atau validasi input dari sisi klien",
              "meneruskan panggilan ke API pihak ketiga lewat server sendiri guna menghindari CORS dan menyembunyikan API key",
              "serangan yang menghabiskan CPU/RAM melalui limit terlalu besar atau query bersarang ekstrem"
            ],
            "a": 3,
            "explain": "Unrestricted Resource Consumption (API4) berperan untuk serangan yang menghabiskan CPU/RAM melalui limit terlalu besar atau query bersarang ekstrem."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `SSRF (Server-Side Request Forgery)` dalam topik OWASP API Security Top 10 (API)?",
            "options": [
              "mencegah server mengambil URL internal (169.254.169.254) saat memproses tautan kiriman user",
              "meng-cache hasil preflight OPTIONS di browser agar tidak mengirim dua request tiap panggilan",
              "format standar industri berisi type, title, status, detail, dan instance untuk error API",
              "menghasilkan tipe TypeScript klien otomatis dari berkas OpenAPI agar bebas salah ketik"
            ],
            "a": 0,
            "explain": "SSRF (Server-Side Request Forgery) berperan untuk mencegah server mengambil URL internal (169.254.169.254) saat memproses tautan kiriman user."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Inventory & Shadow APIs` dalam topik OWASP API Security Top 10 (API)?",
            "options": [
              "antarmuka web otomatis tempat pengembang bisa mencoba endpoint langsung dari browser",
              "mematikan endpoint lama tak terawat yang sering luput dari tambalan keamanan",
              "galat pada lapisan reverse proxy ketika server backend hulu gagal atau terlalu lambat menjawab",
              "token terstruktur bertanda tangan kriptografis untuk autentikasi stateless"
            ],
            "a": 1,
            "explain": "Inventory & Shadow APIs berperan untuk mematikan endpoint lama tak terawat yang sering luput dari tambalan keamanan."
          }
        ]
      },
      {
        "id": "api-28",
        "level": "Advance",
        "title": "Real-Time API: WebSocket, SSE & Polling",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada API (Real-Time API: WebSocket, SSE & Polling), konsep atau sintaks yang berfungsi untuk klien meminta ulang berkala; sederhana namun boros overhead dibanding koneksi persisten adalah",
            "options": [
              "Short vs Long Polling",
              "Load Testing (k6/Artillery)",
              "Idempotency-Key untuk Transaksi",
              "tRPC End-to-End Type Safety"
            ],
            "a": 0,
            "explain": "Short vs Long Polling digunakan untuk klien meminta ulang berkala; sederhana namun boros overhead dibanding koneksi persisten."
          },
          {
            "type": "mc",
            "q": "Pada API (Real-Time API: WebSocket, SSE & Polling), konsep atau sintaks yang berfungsi untuk koneksi HTTP satu arah dari server ke klien dengan auto-reconnect bawaan — ideal untuk notifikasi & AI adalah",
            "options": [
              "gRPC + Protocol Buffers",
              "Server-Sent Events (SSE)",
              "Canary Routing di Gateway",
              "W3C Traceparent Header"
            ],
            "a": 1,
            "explain": "Server-Sent Events (SSE) digunakan untuk koneksi HTTP satu arah dari server ke klien dengan auto-reconnect bawaan — ideal untuk notifikasi & AI."
          },
          {
            "type": "mc",
            "q": "Pada API (Real-Time API: WebSocket, SSE & Polling), konsep atau sintaks yang berfungsi untuk komunikasi dua arah berlatensi sangat rendah untuk chat, game, dan kolaborasi dokumen adalah",
            "options": [
              "Fallback Cached Response",
              "Mass Assignment (API3)",
              "WebSocket Full-Duplex",
              "Backpressure & Heartbeat"
            ],
            "a": 2,
            "explain": "WebSocket Full-Duplex digunakan untuk komunikasi dua arah berlatensi sangat rendah untuk chat, game, dan kolaborasi dokumen."
          },
          {
            "type": "mc",
            "q": "Pada API (Real-Time API: WebSocket, SSE & Polling), konsep atau sintaks yang berfungsi untuk menyelaraskan pesan WebSocket lintas banyak server backend di belakang load balancer adalah",
            "options": [
              "Edge Caching API Read",
              "Idempotency + Circuit Breaker",
              "Stateless Request",
              "Pub/Sub Backplane (Redis)"
            ],
            "a": 3,
            "explain": "Pub/Sub Backplane (Redis) digunakan untuk menyelaraskan pesan WebSocket lintas banyak server backend di belakang load balancer."
          },
          {
            "type": "mc",
            "q": "Pada API (Real-Time API: WebSocket, SSE & Polling), konsep atau sintaks yang berfungsi untuk menjaga stabilitas koneksi real-time dan memutus klien mati secara otomatis adalah",
            "options": [
              "Backpressure & Heartbeat",
              "Auth Aman + Anti-BOLA + Rate Limit",
              "API Contract",
              "Path Parameter (/users/:id)"
            ],
            "a": 0,
            "explain": "Backpressure & Heartbeat digunakan untuk menjaga stabilitas koneksi real-time dan memutus klien mati secara otomatis."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Short vs Long Polling` dalam topik Real-Time API: WebSocket, SSE & Polling (API)?",
            "options": [
              "klien meminta ulang berkala; sederhana namun boros overhead dibanding koneksi persisten",
              "menandakan permintaan berhasil (200) atau sumber daya baru berhasil dibuat (201)",
              "opsi fetch untuk menyertakan cookie HttpOnly pada permintaan lintas origin (butuh origin eksplisit, bukan *)",
              "menyertakan nextCursor atau totalPages agar UI tahu kapan tombol \"Muat Lagi\" disembunyikan"
            ],
            "a": 0,
            "explain": "Short vs Long Polling berperan untuk klien meminta ulang berkala; sederhana namun boros overhead dibanding koneksi persisten."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Server-Sent Events (SSE)` dalam topik Real-Time API: WebSocket, SSE & Polling (API)?",
            "options": [
              "membatasi nilai limit maksimum (mis. 100) agar klien tidak meminta jutaan baris sekaligus",
              "koneksi HTTP satu arah dari server ke klien dengan auto-reconnect bawaan — ideal untuk notifikasi & AI",
              "standar deskripsi kontrak endpoint, skema body, autentikasi, dan contoh respons API",
              "menandakan bentrok state seperti mendaftar email yang sudah dipakai atau konflik versi edit"
            ],
            "a": 1,
            "explain": "Server-Sent Events (SSE) berperan untuk koneksi HTTP satu arah dari server ke klien dengan auto-reconnect bawaan — ideal untuk notifikasi & AI."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `WebSocket Full-Duplex` dalam topik Real-Time API: WebSocket, SSE & Polling (API)?",
            "options": [
              "memberi tahu klien untuk memakai salinan cache lokal karena ETag belum berubah",
              "memberi tahu server bahwa klien mendukung kompresi respons agar transfer lebih cepat",
              "komunikasi dua arah berlatensi sangat rendah untuk chat, game, dan kolaborasi dokumen",
              "alur otorisasi paling aman untuk aplikasi web SPA dan mobile modern"
            ],
            "a": 2,
            "explain": "WebSocket Full-Duplex berperan untuk komunikasi dua arah berlatensi sangat rendah untuk chat, game, dan kolaborasi dokumen."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Pub/Sub Backplane (Redis)` dalam topik Real-Time API: WebSocket, SSE & Polling (API)?",
            "options": [
              "mekanisme daftar blokir atau rotasi refresh token untuk mencabut akses saat user logout/diretas",
              "menghitung permintaan akurat lintas batas menit tanpa celah lonjakan di pergantian jendela",
              "mengulang pengiriman webhook gagal dengan jeda makin panjang (1m, 5m, 30m)",
              "menyelaraskan pesan WebSocket lintas banyak server backend di belakang load balancer"
            ],
            "a": 3,
            "explain": "Pub/Sub Backplane (Redis) berperan untuk menyelaraskan pesan WebSocket lintas banyak server backend di belakang load balancer."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Backpressure & Heartbeat` dalam topik Real-Time API: WebSocket, SSE & Polling (API)?",
            "options": [
              "menjaga stabilitas koneksi real-time dan memutus klien mati secara otomatis",
              "segera membalas 200 OK lalu memproses payload di antrean latar belakang agar pengirim tidak timeout",
              "menyajikan respons cache instan sambil menyegarkan salinan baru di belakang layar",
              "memeriksa isi byte awal berkas alih-alih percaya ekstensi nama file demi keamanan"
            ],
            "a": 0,
            "explain": "Backpressure & Heartbeat berperan untuk menjaga stabilitas koneksi real-time dan memutus klien mati secara otomatis."
          }
        ]
      },
      {
        "id": "api-29",
        "level": "Advance",
        "title": "Desain SDK & Developer Experience (DX)",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada API (Desain SDK & Developer Experience (DX)), konsep atau sintaks yang berfungsi untuk menyediakan pustaka klien ber-autocomplete dan retry bawaan agar integrasi mitra cepat adalah",
            "options": [
              "SLO & Alerting Berbasis Burn Rate",
              "WebSocket Full-Duplex",
              "Self-Service API Keys & Logs",
              "Typed Client SDK"
            ],
            "a": 3,
            "explain": "Typed Client SDK digunakan untuk menyediakan pustaka klien ber-autocomplete dan retry bawaan agar integrasi mitra cepat."
          },
          {
            "type": "mc",
            "q": "Pada API (Desain SDK & Developer Experience (DX)), konsep atau sintaks yang berfungsi untuk menyediakan lingkungan uji terpisah dengan kartu/data simulasi agar developer aman bereksperimen adalah",
            "options": [
              "Sandbox Environment",
              "Changelog & Migration Guides",
              "Kontrak OpenAPI + Validasi Ketat",
              "JSON Payload"
            ],
            "a": 0,
            "explain": "Sandbox Environment digunakan untuk menyediakan lingkungan uji terpisah dengan kartu/data simulasi agar developer aman bereksperimen."
          },
          {
            "type": "mc",
            "q": "Pada API (Desain SDK & Developer Experience (DX)), konsep atau sintaks yang berfungsi untuk menyediakan async iterator di SDK untuk menelusuri seluruh halaman data tanpa boilerplate adalah",
            "options": [
              "Endpoint & Base URL",
              "Clear Pagination & Cursor Helpers",
              "OPTIONS Preflight",
              "JSON.parse() & JSON.stringify()"
            ],
            "a": 1,
            "explain": "Clear Pagination & Cursor Helpers digunakan untuk menyediakan async iterator di SDK untuk menelusuri seluruh halaman data tanpa boilerplate."
          },
          {
            "type": "mc",
            "q": "Pada API (Desain SDK & Developer Experience (DX)), konsep atau sintaks yang berfungsi untuk mendokumentasikan setiap pembaruan API secara jelas bagi pengembang eksternal adalah",
            "options": [
              "Konsistensi Penamaan Plural",
              "res.json()",
              "Changelog & Migration Guides",
              "401 Unauthorized vs 403 Forbidden"
            ],
            "a": 2,
            "explain": "Changelog & Migration Guides digunakan untuk mendokumentasikan setiap pembaruan API secara jelas bagi pengembang eksternal."
          },
          {
            "type": "mc",
            "q": "Pada API (Desain SDK & Developer Experience (DX)), konsep atau sintaks yang berfungsi untuk memudahkan developer membuat kunci uji dan melihat log permintaan mereka di portal adalah",
            "options": [
              "400 Bad Request & 422 Unprocessable",
              "Proxy Backend (BFF)",
              "Machine-Readable Error Code",
              "Self-Service API Keys & Logs"
            ],
            "a": 3,
            "explain": "Self-Service API Keys & Logs digunakan untuk memudahkan developer membuat kunci uji dan melihat log permintaan mereka di portal."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Typed Client SDK` dalam topik Desain SDK & Developer Experience (DX) (API)?",
            "options": [
              "header standar pengiriman token akses JWT atau OAuth2 pada setiap permintaan API",
              "menyimpan hanya hash API key di database seperti password agar aman bila database bocor",
              "mengizinkan lonjakan singkat (burst) sambil menjaga rata-rata laju permintaan tetap terkendali",
              "menyediakan pustaka klien ber-autocomplete dan retry bawaan agar integrasi mitra cepat"
            ],
            "a": 3,
            "explain": "Typed Client SDK berperan untuk menyediakan pustaka klien ber-autocomplete dan retry bawaan agar integrasi mitra cepat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Sandbox Environment` dalam topik Desain SDK & Developer Experience (DX) (API)?",
            "options": [
              "menyediakan lingkungan uji terpisah dengan kartu/data simulasi agar developer aman bereksperimen",
              "memverifikasi tanda tangan JWT menggunakan kunci publik penyedia identitas secara otomatis",
              "memeriksa tanda tangan kriptografis header webhook agar payload tidak bisa dipalsukan penyerang",
              "memberi tahu CDN memisahkan salinan cache berdasarkan header tertentu seperti Accept-Language"
            ],
            "a": 0,
            "explain": "Sandbox Environment berperan untuk menyediakan lingkungan uji terpisah dengan kartu/data simulasi agar developer aman bereksperimen."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Clear Pagination & Cursor Helpers` dalam topik Desain SDK & Developer Experience (DX) (API)?",
            "options": [
              "melarang penyimpanan respons sensitif (seperti saldo bank/token) di cache mana pun",
              "menyediakan async iterator di SDK untuk menelusuri seluruh halaman data tanpa boilerplate",
              "mengubah struktur wajib atau makna status code hanya pada versi mayor baru",
              "meniru respons layanan pihak ketiga secara deterministik agar pengujian cepat dan offline"
            ],
            "a": 1,
            "explain": "Clear Pagination & Cursor Helpers berperan untuk menyediakan async iterator di SDK untuk menelusuri seluruh halaman data tanpa boilerplate."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Changelog & Migration Guides` dalam topik Desain SDK & Developer Experience (DX) (API)?",
            "options": [
              "menguji siklus penuh routing, middleware, validasi, dan database memakai Supertest atau fetch lokal",
              "autentikasi sertifikat dua arah untuk komunikasi aman antar layanan backend internal",
              "mendokumentasikan setiap pembaruan API secara jelas bagi pengembang eksternal",
              "menyediakan /health dan /ready untuk orkestrator dan load balancer"
            ],
            "a": 2,
            "explain": "Changelog & Migration Guides berperan untuk mendokumentasikan setiap pembaruan API secara jelas bagi pengembang eksternal."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Self-Service API Keys & Logs` dalam topik Desain SDK & Developer Experience (DX) (API)?",
            "options": [
              "memakai satu gaya penamaan (camelCase/snake_case) dan format waktu UTC di seluruh endpoint",
              "pintu masuk tunggal yang menangani autentikasi terpusat, rate limiting, routing, dan logging",
              "memisahkan pool thread/koneksi tiap dependensi agar gangguan satu vendor tidak melumpuhkan semua fitur",
              "memudahkan developer membuat kunci uji dan melihat log permintaan mereka di portal"
            ],
            "a": 3,
            "explain": "Self-Service API Keys & Logs berperan untuk memudahkan developer membuat kunci uji dan melihat log permintaan mereka di portal."
          }
        ]
      },
      {
        "id": "api-30",
        "level": "Advance",
        "title": "Skalabilitas API Global & Edge",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada API (Skalabilitas API Global & Edge), konsep atau sintaks yang berfungsi untuk menyajikan respons publik ber-cache dari PoP edge terdekat demi TTFB sub-50ms adalah",
            "options": [
              "Idempotent Method (PUT/DELETE)",
              "Nested Resource Path",
              "Edge Caching API Read",
              "fetch(url, options)"
            ],
            "a": 2,
            "explain": "Edge Caching API Read digunakan untuk menyajikan respons publik ber-cache dari PoP edge terdekat demi TTFB sub-50ms."
          },
          {
            "type": "mc",
            "q": "Pada API (Skalabilitas API Global & Edge), konsep atau sintaks yang berfungsi untuk menerima permintaan tulis cepat ke antrean pesan lalu memprosesnya secara terkontrol di worker adalah",
            "options": [
              "Validasi Skema (Zod/Joi)",
              "204 No Content",
              "Access-Control-Max-Age",
              "Async Write Queue"
            ],
            "a": 3,
            "explain": "Async Write Queue digunakan untuk menerima permintaan tulis cepat ke antrean pesan lalu memprosesnya secara terkontrol di worker."
          },
          {
            "type": "mc",
            "q": "Pada API (Skalabilitas API Global & Edge), konsep atau sintaks yang berfungsi untuk memisahkan endpoint laporan baca ke Read Replica agar transaksi inti tetap kencang adalah",
            "options": [
              "Database Read/Write Splitting",
              "credentials: \"include\"",
              "Metadata Paginasi",
              "Interactive Docs (Swagger/Scalar)"
            ],
            "a": 0,
            "explain": "Database Read/Write Splitting digunakan untuk memisahkan endpoint laporan baca ke Read Replica agar transaksi inti tetap kencang."
          },
          {
            "type": "mc",
            "q": "Pada API (Skalabilitas API Global & Edge), konsep atau sintaks yang berfungsi untuk mengaktifkan Brotli dan QUIC untuk mempercepat API pada jaringan seluler lambat adalah",
            "options": [
              "OpenAPI Specification (YAML/JSON)",
              "Compression & HTTP/3",
              "409 Conflict",
              "Custom Headers & Idempotency-Key"
            ],
            "a": 1,
            "explain": "Compression & HTTP/3 digunakan untuk mengaktifkan Brotli dan QUIC untuk mempercepat API pada jaringan seluler lambat."
          },
          {
            "type": "mc",
            "q": "Pada API (Skalabilitas API Global & Edge), konsep atau sintaks yang berfungsi untuk menolak permintaan berprioritas rendah dengan 503 saat beban puncak demi menyelamatkan fitur inti adalah",
            "options": [
              "Accept-Encoding: br, gzip",
              "OAuth 2.0 Authorization Code + PKCE",
              "Graceful Load Shedding",
              "Retry-After Header"
            ],
            "a": 2,
            "explain": "Graceful Load Shedding digunakan untuk menolak permintaan berprioritas rendah dengan 503 saat beban puncak demi menyelamatkan fitur inti."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Edge Caching API Read` dalam topik Skalabilitas API Global & Edge (API)?",
            "options": [
              "memberi peringatan terstandar tanggal penghentian endpoint lama kepada konsumen API",
              "mendorong pembaruan teks/notifikasi satu arah secara streaming melalui koneksi HTTP standar",
              "menyajikan respons publik ber-cache dari PoP edge terdekat demi TTFB sub-50ms",
              "otorisasi berbasis peran (admin/editor) vs atribut dinamis (pemilik dokumen di departemen sama)"
            ],
            "a": 2,
            "explain": "Edge Caching API Read berperan untuk menyajikan respons publik ber-cache dari PoP edge terdekat demi TTFB sub-50ms."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Async Write Queue` dalam topik Skalabilitas API Global & Edge (API)?",
            "options": [
              "memverifikasi kepemilikan resource pada setiap query agar user A tidak bisa membaca data user B",
              "memperkecil ukuran respons dengan memilih kolom yang benar-benar dipakai klien",
              "memakai REST untuk API publik/cacheable, gRPC untuk internal berlatensi rendah, GraphQL untuk UI kompleks",
              "menerima permintaan tulis cepat ke antrean pesan lalu memprosesnya secara terkontrol di worker"
            ],
            "a": 3,
            "explain": "Async Write Queue berperan untuk menerima permintaan tulis cepat ke antrean pesan lalu memprosesnya secara terkontrol di worker."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Database Read/Write Splitting` dalam topik Skalabilitas API Global & Edge (API)?",
            "options": [
              "memisahkan endpoint laporan baca ke Read Replica agar transaksi inti tetap kencang",
              "menggabungkan banyak lookup database berulang menjadi satu batch query efisien",
              "memutus sementara panggilan ke layanan eksternal yang sedang rusak agar sistem tidak ikut macet",
              "mencatat method, path, status, durasi, dan userId dalam format JSON yang mudah di-query"
            ],
            "a": 0,
            "explain": "Database Read/Write Splitting berperan untuk memisahkan endpoint laporan baca ke Read Replica agar transaksi inti tetap kencang."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Compression & HTTP/3` dalam topik Skalabilitas API Global & Edge (API)?",
            "options": [
              "memantau tiga indikator utama API: Rate (RPS), Errors (% 5xx), dan Duration (latensi p95/p99)",
              "mengaktifkan Brotli dan QUIC untuk mempercepat API pada jaringan seluler lambat",
              "mencegah server mengambil URL internal (169.254.169.254) saat memproses tautan kiriman user",
              "menyediakan pustaka klien ber-autocomplete dan retry bawaan agar integrasi mitra cepat"
            ],
            "a": 1,
            "explain": "Compression & HTTP/3 berperan untuk mengaktifkan Brotli dan QUIC untuk mempercepat API pada jaringan seluler lambat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Graceful Load Shedding` dalam topik Skalabilitas API Global & Edge (API)?",
            "options": [
              "menjaga stabilitas koneksi real-time dan memutus klien mati secara otomatis",
              "menerima permintaan tulis cepat ke antrean pesan lalu memprosesnya secara terkontrol di worker",
              "menolak permintaan berprioritas rendah dengan 503 saat beban puncak demi menyelamatkan fitur inti",
              "memberikan performa baca kencang dan stabil pada skala data besar"
            ],
            "a": 2,
            "explain": "Graceful Load Shedding berperan untuk menolak permintaan berprioritas rendah dengan 503 saat beban puncak demi menyelamatkan fitur inti."
          }
        ]
      },
      {
        "id": "api-31",
        "level": "Advance",
        "title": "Master Review API",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada API (Master Review API), konsep atau sintaks yang berfungsi untuk menjaga kejelasan antarmuka dan menolak data cacat sejak gerbang masuk adalah",
            "options": [
              "Whitelist Kolom Sort",
              "Kontrak OpenAPI + Validasi Ketat",
              "Request ID di Error",
              "304 Not Modified"
            ],
            "a": 1,
            "explain": "Kontrak OpenAPI + Validasi Ketat digunakan untuk menjaga kejelasan antarmuka dan menolak data cacat sejak gerbang masuk."
          },
          {
            "type": "mc",
            "q": "Pada API (Master Review API), konsep atau sintaks yang berfungsi untuk melindungi data pengguna dari akses tak sah dan penyalahgunaan trafik adalah",
            "options": [
              "301 vs 302 vs 307 Redirect",
              "multipart/form-data",
              "Auth Aman + Anti-BOLA + Rate Limit",
              "Token Revocation"
            ],
            "a": 2,
            "explain": "Auth Aman + Anti-BOLA + Rate Limit digunakan untuk melindungi data pengguna dari akses tak sah dan penyalahgunaan trafik."
          },
          {
            "type": "mc",
            "q": "Pada API (Master Review API), konsep atau sintaks yang berfungsi untuk menjamin keandalan transaksi di tengah jaringan yang tidak sempurna adalah",
            "options": [
              "API Key Hashing",
              "Token Bucket Algorithm",
              "Fast 2xx Acknowledge",
              "Idempotency + Circuit Breaker"
            ],
            "a": 3,
            "explain": "Idempotency + Circuit Breaker digunakan untuk menjamin keandalan transaksi di tengah jaringan yang tidak sempurna."
          },
          {
            "type": "mc",
            "q": "Pada API (Master Review API), konsep atau sintaks yang berfungsi untuk memberikan performa baca kencang dan stabil pada skala data besar adalah",
            "options": [
              "Caching ETag + Cursor Pagination",
              "HMAC Signature Verification",
              "Vary Header",
              "Presigned URL Direct Upload"
            ],
            "a": 0,
            "explain": "Caching ETag + Cursor Pagination digunakan untuk memberikan performa baca kencang dan stabil pada skala data besar."
          },
          {
            "type": "mc",
            "q": "Pada API (Master Review API), konsep atau sintaks yang berfungsi untuk memudahkan pemantauan SLA dan investigasi cepat saat terjadi gangguan produksi adalah",
            "options": [
              "Breaking Change Policy",
              "RED Metrics + Distributed Tracing",
              "Mocking External APIs (MSW)",
              "Short-Lived Scoped Tokens"
            ],
            "a": 1,
            "explain": "RED Metrics + Distributed Tracing digunakan untuk memudahkan pemantauan SLA dan investigasi cepat saat terjadi gangguan produksi."
          }
        ]
      }
    ]
  }
];

export { CONTENT_SQL };
