/* CodeDuo — blok konten: topik "GitLab".
 * 1 topik (gitlab) × 31 pelajaran (10 Dasar, 10 Menengah, 11 Advance). Total 305 soal.
 * Engine di content.js (barrel) & app.js. Format tipe soal: mc | fill | arrange.
 * ESM murni: dipakai Vite (browser) & Node (test).
 */
'use strict';

const CONTENT_GITLAB = [
  {
    "id": "gitlab",
    "name": "GitLab",
    "icon": "🦊",
    "color": "#fc6d26",
    "desc": "DevSecOps: Merge Request, .gitlab-ci.yml, Runner, Registry, dan GitOps",
    "lessons": [
      {
        "id": "gitlab-1",
        "level": "Dasar",
        "title": "Pengenalan GitLab & Platform DevSecOps",
        "exercises": [
          {
            "type": "arrange",
            "q": "Susun alur kerja standar fitur baru di GitLab:",
            "blocks": [
              "Buat Issue & klik Create Merge Request",
              "Tulis kode & push ke branch MR",
              "Pipeline .gitlab-ci.yml berjalan otomatis",
              "Reviewer menyetujui lalu Merge ke main"
            ],
            "explain": "Alur Issue → Merge Request → Pipeline hijau → Merge menjaga kualitas rilis GitLab."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Pengenalan GitLab & Platform DevSecOps), perintah atau konsep yang berfungsi untuk menyatukan manajemen Git, Issue board, CI/CD, Container Registry, dan keamanan dalam satu aplikasi adalah",
            "options": [
              "Single DevSecOps Platform",
              "image:",
              "Squash Commits on Merge",
              "cache: key & paths"
            ],
            "a": 0,
            "explain": "Single DevSecOps Platform digunakan untuk menyatukan manajemen Git, Issue board, CI/CD, Container Registry, dan keamanan dalam satu aplikasi."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Pengenalan GitLab & Platform DevSecOps), perintah atau konsep yang berfungsi untuk mengorganisasi banyak proyek dan pewarisan izin akses secara hierarkis dalam perusahaan adalah",
            "options": [
              "Resolve Threads Requirement",
              "Groups & Subgroups",
              "artifacts: paths",
              "rules: changes"
            ],
            "a": 1,
            "explain": "Groups & Subgroups digunakan untuk mengorganisasi banyak proyek dan pewarisan izin akses secara hierarkis dalam perusahaan."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Pengenalan GitLab & Platform DevSecOps), perintah atau konsep yang berfungsi untuk istilah GitLab untuk usulan penggabungan cabang lengkap dengan code review dan status pipeline adalah",
            "options": [
              "when: manual",
              "Parent-Child Pipelines",
              "Merge Request (MR)",
              "environment: name & url"
            ],
            "a": 2,
            "explain": "Merge Request (MR) digunakan untuk istilah GitLab untuk usulan penggabungan cabang lengkap dengan code review dan status pipeline."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Pengenalan GitLab & Platform DevSecOps), perintah atau konsep yang berfungsi untuk pilihan menjalankan GitLab di server internal sendiri atau memakai layanan SaaS terkelola adalah",
            "options": [
              "services: [docker:dind]",
              "artifacts: paths: [public]",
              "CI/CD Components",
              "Self-Managed vs GitLab.com"
            ],
            "a": 3,
            "explain": "Self-Managed vs GitLab.com digunakan untuk pilihan menjalankan GitLab di server internal sendiri atau memakai layanan SaaS terkelola."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Pengenalan GitLab & Platform DevSecOps), perintah atau konsep yang berfungsi untuk agen eksekutor ringan yang menjalankan job pipeline .gitlab-ci.yml pada Docker, K8s, atau VM adalah",
            "options": [
              "GitLab Runner",
              "!reference Tags",
              "Distributed Runner Cache (S3/MinIO)",
              "glab ci view"
            ],
            "a": 0,
            "explain": "GitLab Runner digunakan untuk agen eksekutor ringan yang menjalankan job pipeline .gitlab-ci.yml pada Docker, K8s, atau VM."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Single DevSecOps Platform` pada topik Pengenalan GitLab & Platform DevSecOps di GitLab?",
            "options": [
              "menyatukan manajemen Git, Issue board, CI/CD, Container Registry, dan keamanan dalam satu aplikasi",
              "mencegah dua pipeline men-deploy ke lingkungan produksi yang sama secara bersamaan (anti race condition)",
              "memantau status pipeline lintas repositori langsung pada satu tampilan graf",
              "mengambil rahasia dinamis berumur menit dari HashiCorp Vault berdasarkan klaim JWT pipeline"
            ],
            "a": 0,
            "explain": "Single DevSecOps Platform berperan untuk menyatukan manajemen Git, Issue board, CI/CD, Container Registry, dan keamanan dalam satu aplikasi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Groups & Subgroups` pada topik Pengenalan GitLab & Platform DevSecOps di GitLab?",
            "options": [
              "membatasi secara ketat proyek mana saja yang boleh diakses menggunakan token job sementara",
              "mengorganisasi banyak proyek dan pewarisan izin akses secara hierarkis dalam perusahaan",
              "mengizinkan pipeline lama dibatalkan otomatis ketika commit baru masuk ke cabang yang sama",
              "memindahkan artefak, LFS, dan unggahan ke S3/GCS agar node aplikasi GitLab tetap stateless"
            ],
            "a": 1,
            "explain": "Groups & Subgroups berperan untuk mengorganisasi banyak proyek dan pewarisan izin akses secara hierarkis dalam perusahaan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Merge Request (MR)` pada topik Pengenalan GitLab & Platform DevSecOps di GitLab?",
            "options": [
              "mereplikasi repositori dan registri ke lokasi geografis lain untuk mempercepat clone tim global dan DR",
              "menggulirkan versi baru secara bertahap dengan pemeriksaan kesehatan di tiap tahap",
              "istilah GitLab untuk usulan penggabungan cabang lengkap dengan code review dan status pipeline",
              "persentase deployment yang memicu insiden atau memerlukan rollback darurat"
            ],
            "a": 2,
            "explain": "Merge Request (MR) berperan untuk istilah GitLab untuk usulan penggabungan cabang lengkap dengan code review dan status pipeline."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Self-Managed vs GitLab.com` pada topik Pengenalan GitLab & Platform DevSecOps di GitLab?",
            "options": [
              "metrik DORA yang melacak seberapa cepat commit berpindah menjadi rilis produksi",
              "menegakkan pemindaian wajib lintas ratusan proyek dari satu repositori kebijakan keamanan",
              "mengaktifkan jejak perintah shell rinci untuk diagnosa darurat (jangan diaktifkan dengan rahasia terbuka)",
              "pilihan menjalankan GitLab di server internal sendiri atau memakai layanan SaaS terkelola"
            ],
            "a": 3,
            "explain": "Self-Managed vs GitLab.com berperan untuk pilihan menjalankan GitLab di server internal sendiri atau memakai layanan SaaS terkelola."
          }
        ]
      },
      {
        "id": "gitlab-2",
        "level": "Dasar",
        "title": "Dasar .gitlab-ci.yml",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada GitLab (Dasar .gitlab-ci.yml), perintah atau konsep yang berfungsi untuk berkas YAML di akar repositori yang mendefinisikan seluruh stage dan job pipeline GitLab adalah",
            "options": [
              "Directed Acyclic Graph (DAG)",
              "Cleanup Policy Registry",
              "Job bernama pages",
              ".gitlab-ci.yml"
            ],
            "a": 3,
            "explain": ".gitlab-ci.yml digunakan untuk berkas YAML di akar repositori yang mendefinisikan seluruh stage dan job pipeline GitLab."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Dasar .gitlab-ci.yml), perintah atau konsep yang berfungsi untuk menentukan urutan fase eksekusi pipeline di mana job dalam satu stage berjalan paralel adalah",
            "options": [
              "stages",
              "Deploy Freeze",
              "extends:",
              "config.toml Runner"
            ],
            "a": 0,
            "explain": "stages digunakan untuk menentukan urutan fase eksekusi pipeline di mana job dalam satu stage berjalan paralel."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Dasar .gitlab-ci.yml), perintah atau konsep yang berfungsi untuk menetapkan container Docker dasar tempat skrip job dieksekusi oleh Runner adalah",
            "options": [
              "Runner Tags",
              "image:",
              "Merge Request Security Widget",
              "Service Hostname Alias"
            ],
            "a": 1,
            "explain": "image: digunakan untuk menetapkan container Docker dasar tempat skrip job dieksekusi oleh Runner."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Dasar .gitlab-ci.yml), perintah atau konsep yang berfungsi untuk daftar perintah shell wajib yang dieksekusi di dalam job GitLab CI adalah",
            "options": [
              "services: [postgres:16]",
              "CODEOWNERS Sections",
              "script:",
              "Kube Context Injection"
            ],
            "a": 2,
            "explain": "script: digunakan untuk daftar perintah shell wajib yang dieksekusi di dalam job GitLab CI."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Dasar .gitlab-ci.yml), perintah atau konsep yang berfungsi untuk menjalankan persiapan sebelum script utama dan pembersihan setelahnya adalah",
            "options": [
              "Operational Container Scanning",
              "trigger: include: artifact",
              "State Locking Otomatis",
              "before_script / after_script"
            ],
            "a": 3,
            "explain": "before_script / after_script digunakan untuk menjalankan persiapan sebelum script utama dan pembersihan setelahnya."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks GitLab berikut agar dapat berkas YAML di akar repositori yang mendefinisikan seluruh stage dan job pipeline GitLab:",
            "code": "___:\n  - test\n  - build\n  - deploy",
            "accept": [
              "stages"
            ],
            "explain": "Gunakan stages untuk berkas YAML di akar repositori yang mendefinisikan seluruh stage dan job pipeline GitLab."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `stages` pada topik Dasar .gitlab-ci.yml di GitLab?",
            "options": [
              "menentukan urutan fase eksekusi pipeline di mana job dalam satu stage berjalan paralel",
              "merilis versi komponen CI teruji sehingga tim proyek dapat meng-upgrade secara aman",
              "memberi bobot estimasi kompleksitas pada tiap tiket untuk perencanaan kapasitas tim",
              "menyelaraskan keanggotaan grup dan hak akses proyek GitLab otomatis dari direktori identitas perusahaan"
            ],
            "a": 0,
            "explain": "stages berperan untuk menentukan urutan fase eksekusi pipeline di mana job dalam satu stage berjalan paralel."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks GitLab berikut agar dapat menetapkan container Docker dasar tempat skrip job dieksekusi oleh Runner:",
            "code": "test_job:\n  ___: node:20-alpine\n  script:\n    - npm test",
            "accept": [
              "image"
            ],
            "explain": "Gunakan image untuk menetapkan container Docker dasar tempat skrip job dieksekusi oleh Runner."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `script:` pada topik Dasar .gitlab-ci.yml di GitLab?",
            "options": [
              "istilah GitLab untuk usulan penggabungan cabang lengkap dengan code review dan status pipeline",
              "menjalankan persiapan sebelum script utama dan pembersihan setelahnya",
              "daftar perintah shell wajib yang dieksekusi di dalam job GitLab CI",
              "menyembunyikan nilai rahasia secara otomatis di log keluaran job GitLab CI"
            ],
            "a": 2,
            "explain": "script: berperan untuk daftar perintah shell wajib yang dieksekusi di dalam job GitLab CI."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `before_script / after_script` pada topik Dasar .gitlab-ci.yml di GitLab?",
            "options": [
              "variabel rahasia yang hanya dikirim ke pipeline pada cabang atau tag berstatus Protected",
              "menghitung kunci cache dari hash lockfile sehingga cache otomatis segar saat dependensi berubah",
              "mengizinkan job non-kritis gagal dengan tanda peringatan kuning tanpa menghentikan pipeline",
              "menjalankan persiapan sebelum script utama dan pembersihan setelahnya"
            ],
            "a": 3,
            "explain": "before_script / after_script berperan untuk menjalankan persiapan sebelum script utama dan pembersihan setelahnya."
          }
        ]
      },
      {
        "id": "gitlab-3",
        "level": "Dasar",
        "title": "Merge Requests & Approval Rules",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada GitLab (Merge Requests & Approval Rules), perintah atau konsep yang berfungsi untuk menandai Merge Request masih dalam pengerjaan sehingga tombol Merge otomatis terkunci adalah",
            "options": [
              "Dependency & Container Scanning",
              "Quick Actions (/assign, /label)",
              "Draft: Prefix MR",
              "Protected Tags"
            ],
            "a": 2,
            "explain": "Draft: Prefix MR digunakan untuk menandai Merge Request masih dalam pengerjaan sehingga tombol Merge otomatis terkunci."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Merge Requests & Approval Rules), perintah atau konsep yang berfungsi untuk mensyaratkan persetujuan minimum dari grup reviewer tertentu sebelum MR dapat digabung adalah",
            "options": [
              "Protected Branches",
              "Flux Integration GitOps",
              "DORA Metrics",
              "Approval Rules"
            ],
            "a": 3,
            "explain": "Approval Rules digunakan untuk mensyaratkan persetujuan minimum dari grup reviewer tertentu sebelum MR dapat digabung."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Merge Requests & Approval Rules), perintah atau konsep yang berfungsi untuk menguji beberapa MR secara berurutan terhadap prediksi hasil gabungan main agar main selalu hijau adalah",
            "options": [
              "Merge Trains",
              "Deployment Rollback UI",
              "GitLab Managed Terraform State",
              "Cosign & Attestation di CI"
            ],
            "a": 0,
            "explain": "Merge Trains digunakan untuk menguji beberapa MR secara berurutan terhadap prediksi hasil gabungan main agar main selalu hijau."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Merge Requests & Approval Rules), perintah atau konsep yang berfungsi untuk mewajibkan semua utas komentar review ditandai selesai sebelum MR diizinkan merge adalah",
            "options": [
              "OIDC + Vault Integration",
              "Resolve Threads Requirement",
              "Slim Alpine CI Images",
              "Project Access Token"
            ],
            "a": 1,
            "explain": "Resolve Threads Requirement digunakan untuk mewajibkan semua utas komentar review ditandai selesai sebelum MR diizinkan merge."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Merge Requests & Approval Rules), perintah atau konsep yang berfungsi untuk menggabungkan seluruh commit kecil pada cabang MR menjadi satu commit bersih di cabang target adalah",
            "options": [
              "Object Storage Offloading",
              "Auto-Rollback on Alert",
              "Squash Commits on Merge",
              "Pipeline Duration Analytics"
            ],
            "a": 2,
            "explain": "Squash Commits on Merge digunakan untuk menggabungkan seluruh commit kecil pada cabang MR menjadi satu commit bersih di cabang target."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Draft: Prefix MR` pada topik Merge Requests & Approval Rules di GitLab?",
            "options": [
              "memisahkan runner produksi dari runner pengembangan demi batas keamanan ketat",
              "mengorganisasi banyak proyek dan pewarisan izin akses secara hierarkis dalam perusahaan",
              "menandai Merge Request masih dalam pengerjaan sehingga tombol Merge otomatis terkunci",
              "daftar perintah shell wajib yang dieksekusi di dalam job GitLab CI"
            ],
            "a": 2,
            "explain": "Draft: Prefix MR berperan untuk menandai Merge Request masih dalam pengerjaan sehingga tombol Merge otomatis terkunci."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Approval Rules` pada topik Merge Requests & Approval Rules di GitLab?",
            "options": [
              "menetapkan container Docker dasar tempat skrip job dieksekusi oleh Runner",
              "menggabungkan seluruh commit kecil pada cabang MR menjadi satu commit bersih di cabang target",
              "menyimpan folder dependensi (seperti node_modules) antar pipeline guna mempercepat instalasi",
              "mensyaratkan persetujuan minimum dari grup reviewer tertentu sebelum MR dapat digabung"
            ],
            "a": 3,
            "explain": "Approval Rules berperan untuk mensyaratkan persetujuan minimum dari grup reviewer tertentu sebelum MR dapat digabung."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Merge Trains` pada topik Merge Requests & Approval Rules di GitLab?",
            "options": [
              "menguji beberapa MR secara berurutan terhadap prediksi hasil gabungan main agar main selalu hijau",
              "menyimpan hasil build atau laporan uji dari satu job agar diteruskan ke stage berikutnya dan dapat diunduh",
              "hanya menjalankan job tertentu apabila berkas di direktori terkait mengalami modifikasi",
              "memicu pipeline pada repositori hilir otomatis setelah pustaka inti selesai dirilis"
            ],
            "a": 0,
            "explain": "Merge Trains berperan untuk menguji beberapa MR secara berurutan terhadap prediksi hasil gabungan main agar main selalu hijau."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Resolve Threads Requirement` pada topik Merge Requests & Approval Rules di GitLab?",
            "options": [
              "memecah pipeline monorepo besar menjadi sub-pipeline independen per layanan",
              "mewajibkan semua utas komentar review ditandai selesai sebelum MR diizinkan merge",
              "mencatat riwayat deployment per lingkungan (staging/production) beserta tombol buka situs",
              "membatasi akses situs dokumentasi internal hanya bagi anggota proyek yang login GitLab"
            ],
            "a": 1,
            "explain": "Resolve Threads Requirement berperan untuk mewajibkan semua utas komentar review ditandai selesai sebelum MR diizinkan merge."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Squash Commits on Merge` pada topik Merge Requests & Approval Rules di GitLab?",
            "options": [
              "direktori wajib tempat hasil build statis diletakkan agar terbit di GitLab Pages",
              "unit konfigurasi pipeline modern terversi yang dibagikan lewat CI/CD Catalog organisasi",
              "menggabungkan seluruh commit kecil pada cabang MR menjadi satu commit bersih di cabang target",
              "memindai commit pada MR untuk mencegah API key atau private key masuk ke repositori"
            ],
            "a": 2,
            "explain": "Squash Commits on Merge berperan untuk menggabungkan seluruh commit kecil pada cabang MR menjadi satu commit bersih di cabang target."
          }
        ]
      },
      {
        "id": "gitlab-4",
        "level": "Dasar",
        "title": "CI/CD Variables & Proteksi Rahasia",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada GitLab (CI/CD Variables & Proteksi Rahasia), perintah atau konsep yang berfungsi untuk variabel rahasia yang hanya dikirim ke pipeline pada cabang atau tag berstatus Protected adalah",
            "options": [
              "Forwarding Pipeline Variables",
              "Protected Variables",
              "CI_JOB_TOKEN Allowlist",
              "interruptible: true"
            ],
            "a": 1,
            "explain": "Protected Variables digunakan untuk variabel rahasia yang hanya dikirim ke pipeline pada cabang atau tag berstatus Protected."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (CI/CD Variables & Proteksi Rahasia), perintah atau konsep yang berfungsi untuk menyembunyikan nilai rahasia secara otomatis di log keluaran job GitLab CI adalah",
            "options": [
              "BuildKit Registry Cache",
              "Geo Replication",
              "Masked Variables",
              "Incremental Rollout (10%→50%→100%)"
            ],
            "a": 2,
            "explain": "Masked Variables digunakan untuk menyembunyikan nilai rahasia secara otomatis di log keluaran job GitLab CI."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (CI/CD Variables & Proteksi Rahasia), perintah atau konsep yang berfungsi untuk menyimpan konten sertifikat atau kunci JSON sebagai berkas sementara yang path-nya diisi ke variabel adalah",
            "options": [
              "Scheduled Pipelines",
              "Lead Time for Changes",
              "Centralized Security Policy",
              "File Type Variable"
            ],
            "a": 3,
            "explain": "File Type Variable digunakan untuk menyimpan konten sertifikat atau kunci JSON sebagai berkas sementara yang path-nya diisi ke variabel."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (CI/CD Variables & Proteksi Rahasia), perintah atau konsep yang berfungsi untuk variabel bawaan GitLab berisi metadata commit, branch, proyek, dan nomor pipeline adalah",
            "options": [
              "Predefined Variables ($CI_COMMIT_SHA)",
              "Golden Path Templates",
              "Confidential Issues",
              "IP Allowlist Group"
            ],
            "a": 0,
            "explain": "Predefined Variables ($CI_COMMIT_SHA) digunakan untuk variabel bawaan GitLab berisi metadata commit, branch, proyek, dan nomor pipeline."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (CI/CD Variables & Proteksi Rahasia), perintah atau konsep yang berfungsi untuk membagikan variabel konfigurasi umum ke seluruh proyek di bawah satu Group GitLab adalah",
            "options": [
              "SAML / OIDC Group Sync",
              "Group-Level Variables",
              "OIDC + Protected Env + Resource Group",
              "GitLab Runner"
            ],
            "a": 1,
            "explain": "Group-Level Variables digunakan untuk membagikan variabel konfigurasi umum ke seluruh proyek di bawah satu Group GitLab."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Protected Variables` pada topik CI/CD Variables & Proteksi Rahasia di GitLab?",
            "options": [
              "mengontrol secara presisi kapan job dijalankan, dilewati, atau butuh klik manual",
              "variabel rahasia yang hanya dikirim ke pipeline pada cabang atau tag berstatus Protected",
              "melewati pengunduhan artefak besar bila job hilir hanya butuh status kelulusan job hulu",
              "menjalankan layanan container pendamping (seperti Docker-in-Docker atau Postgres) selama job berjalan"
            ],
            "a": 1,
            "explain": "Protected Variables berperan untuk variabel rahasia yang hanya dikirim ke pipeline pada cabang atau tag berstatus Protected."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Masked Variables` pada topik CI/CD Variables & Proteksi Rahasia di GitLab?",
            "options": [
              "menghapus tag image lama secara terjadwal sembari mempertahankan tag rilis produksi",
              "nama job khusus di .gitlab-ci.yml yang otomatis memublikasikan isi folder public/ ke GitLab Pages",
              "menyembunyikan nilai rahasia secara otomatis di log keluaran job GitLab CI",
              "mengambil potongan skrip spesifik dari job lain tanpa menimpa seluruh blok script"
            ],
            "a": 2,
            "explain": "Masked Variables berperan untuk menyembunyikan nilai rahasia secara otomatis di log keluaran job GitLab CI."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `File Type Variable` pada topik CI/CD Variables & Proteksi Rahasia di GitLab?",
            "options": [
              "mewarisi dan menimpa konfigurasi dari hidden job (berawalan titik seperti .base_test)",
              "berkas konfigurasi daemon Runner untuk mengatur konkurensi, cache S3, dan batas memori",
              "membuat Merge Request baru beserta label dan reviewer langsung dari terminal",
              "menyimpan konten sertifikat atau kunci JSON sebagai berkas sementara yang path-nya diisi ke variabel"
            ],
            "a": 3,
            "explain": "File Type Variable berperan untuk menyimpan konten sertifikat atau kunci JSON sebagai berkas sementara yang path-nya diisi ke variabel."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks GitLab berikut agar dapat variabel bawaan GitLab berisi metadata commit, branch, proyek, dan nomor pipeline:",
            "code": "docker build -t $CI_REGISTRY_IMAGE:___ .",
            "accept": [
              "$CI_COMMIT_SHORT_SHA",
              "$CI_COMMIT_SHA"
            ],
            "explain": "Gunakan $CI_COMMIT_SHORT_SHA untuk variabel bawaan GitLab berisi metadata commit, branch, proyek, dan nomor pipeline."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Group-Level Variables` pada topik CI/CD Variables & Proteksi Rahasia di GitLab?",
            "options": [
              "membuat bagian kepemilikan terpisah ([Frontend], [Infra]) dengan jumlah approval independen",
              "membagikan variabel konfigurasi umum ke seluruh proyek di bawah satu Group GitLab",
              "menyediakan konteks kubectl siap pakai otomatis di dalam job GitLab CI",
              "membuat status parent pipeline menunggu dan mencerminkan hasil kelulusan child pipeline"
            ],
            "a": 1,
            "explain": "Group-Level Variables berperan untuk membagikan variabel konfigurasi umum ke seluruh proyek di bawah satu Group GitLab."
          }
        ]
      },
      {
        "id": "gitlab-5",
        "level": "Dasar",
        "title": "Artifacts & Cache di GitLab CI",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada GitLab (Artifacts & Cache di GitLab CI), perintah atau konsep yang berfungsi untuk menyimpan hasil build atau laporan uji dari satu job agar diteruskan ke stage berikutnya dan dapat diunduh adalah",
            "options": [
              "artifacts: paths",
              "Release Evidence Snapshot",
              "Semantic Component Versioning",
              "Issue Weights"
            ],
            "a": 0,
            "explain": "artifacts: paths digunakan untuk menyimpan hasil build atau laporan uji dari satu job agar diteruskan ke stage berikutnya dan dapat diunduh."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Artifacts & Cache di GitLab CI), perintah atau konsep yang berfungsi untuk menyimpan folder dependensi (seperti node_modules) antar pipeline guna mempercepat instalasi adalah",
            "options": [
              "Iterations & Burndown Charts",
              "cache: key & paths",
              "Interactive Web Terminal",
              "Merge Trains + Approval Rules"
            ],
            "a": 1,
            "explain": "cache: key & paths digunakan untuk menyimpan folder dependensi (seperti node_modules) antar pipeline guna mempercepat instalasi."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Artifacts & Cache di GitLab CI), perintah atau konsep yang berfungsi untuk menghitung kunci cache dari hash lockfile sehingga cache otomatis segar saat dependensi berubah adalah",
            "options": [
              ".gitlab-ci.yml + DAG needs + Cache",
              "Merge Request (MR)",
              "cache:key:files",
              "before_script / after_script"
            ],
            "a": 2,
            "explain": "cache:key:files digunakan untuk menghitung kunci cache dari hash lockfile sehingga cache otomatis segar saat dependensi berubah."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Artifacts & Cache di GitLab CI), perintah atau konsep yang berfungsi untuk menampilkan ringkasan hasil unit test yang lulus dan gagal langsung di widget Merge Request adalah",
            "options": [
              "script:",
              "Protected Variables",
              "cache:key:files",
              "artifacts:reports:junit"
            ],
            "a": 3,
            "explain": "artifacts:reports:junit digunakan untuk menampilkan ringkasan hasil unit test yang lulus dan gagal langsung di widget Merge Request."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Artifacts & Cache di GitLab CI), perintah atau konsep yang berfungsi untuk menetapkan masa kedaluwarsa artefak agar penyimpanan runner dan server tidak penuh adalah",
            "options": [
              "expire_in",
              "cache: key & paths",
              "workflow: rules",
              "GitLab Container Registry"
            ],
            "a": 0,
            "explain": "expire_in digunakan untuk menetapkan masa kedaluwarsa artefak agar penyimpanan runner dan server tidak penuh."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks GitLab berikut agar dapat menyimpan hasil build atau laporan uji dari satu job agar diteruskan ke stage berikutnya dan dapat diunduh:",
            "code": "___:\n  paths:\n    - dist/\n  expire_in: 1 week",
            "accept": [
              "artifacts"
            ],
            "explain": "Gunakan artifacts untuk menyimpan hasil build atau laporan uji dari satu job agar diteruskan ke stage berikutnya dan dapat diunduh."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `cache: key & paths` pada topik Artifacts & Cache di GitLab CI di GitLab?",
            "options": [
              "perintah garis miring di komentar Issue/MR untuk mengubah status dan label tanpa klik UI",
              "menyimpan folder dependensi (seperti node_modules) antar pipeline guna mempercepat instalasi",
              "membatasi pembuatan tag rilis v* hanya bagi Maintainer atau pipeline rilis resmi",
              "memindai kerentanan image yang sedang berjalan aktif di dalam klaster produksi"
            ],
            "a": 1,
            "explain": "cache: key & paths berperan untuk menyimpan folder dependensi (seperti node_modules) antar pipeline guna mempercepat instalasi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `cache:key:files` pada topik Artifacts & Cache di GitLab CI di GitLab?",
            "options": [
              "menyelaraskan manifest repositori GitLab otomatis ke klaster Kubernetes secara deklaratif",
              "mengukur Deployment Frequency, Lead Time, Change Failure Rate, dan MTTR tim secara otomatis",
              "menghitung kunci cache dari hash lockfile sehingga cache otomatis segar saat dependensi berubah",
              "menampilkan ringkasan perubahan infrastruktur (add/change/destroy) langsung di halaman Merge Request"
            ],
            "a": 2,
            "explain": "cache:key:files berperan untuk menghitung kunci cache dari hash lockfile sehingga cache otomatis segar saat dependensi berubah."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `artifacts:reports:junit` pada topik Artifacts & Cache di GitLab CI di GitLab?",
            "options": [
              "menyimpan dan mengunci berkas terraform.tfstate terenkripsi langsung di dalam proyek GitLab",
              "menandatangani image di Container Registry GitLab agar hanya artefak terverifikasi yang boleh di-deploy",
              "membagi ribuan unit/E2E test ke beberapa kontainer paralel memakai CI_NODE_INDEX dan CI_NODE_TOTAL",
              "menampilkan ringkasan hasil unit test yang lulus dan gagal langsung di widget Merge Request"
            ],
            "a": 3,
            "explain": "artifacts:reports:junit berperan untuk menampilkan ringkasan hasil unit test yang lulus dan gagal langsung di widget Merge Request."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `expire_in` pada topik Artifacts & Cache di GitLab CI di GitLab?",
            "options": [
              "menetapkan masa kedaluwarsa artefak agar penyimpanan runner dan server tidak penuh",
              "menggunakan image runner ringan yang sudah berisi tool uji agar waktu pull image minimal",
              "token khusus tingkat proyek dengan cakupan minimal untuk skrip otomasi tanpa terikat akun pribadi",
              "mengarahkan sebagian kecil trafik ke Pod Canary melalui konfigurasi Ingress di pipeline"
            ],
            "a": 0,
            "explain": "expire_in berperan untuk menetapkan masa kedaluwarsa artefak agar penyimpanan runner dan server tidak penuh."
          }
        ]
      },
      {
        "id": "gitlab-6",
        "level": "Dasar",
        "title": "Rules, Workflow & Eksekusi Kondisional",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada GitLab (Rules, Workflow & Eksekusi Kondisional), perintah atau konsep yang berfungsi untuk mengontrol secara presisi kapan job dijalankan, dilewati, atau butuh klik manual adalah",
            "options": [
              "Single DevSecOps Platform",
              "image:",
              "Squash Commits on Merge",
              "rules: if"
            ],
            "a": 3,
            "explain": "rules: if digunakan untuk mengontrol secara presisi kapan job dijalankan, dilewati, atau butuh klik manual."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Rules, Workflow & Eksekusi Kondisional), perintah atau konsep yang berfungsi untuk menahan eksekusi job (seperti deploy produksi) hingga operator menekan tombol jalankan manual adalah",
            "options": [
              "when: manual",
              "Resolve Threads Requirement",
              "artifacts: paths",
              "rules: changes"
            ],
            "a": 0,
            "explain": "when: manual digunakan untuk menahan eksekusi job (seperti deploy produksi) hingga operator menekan tombol jalankan manual."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Rules, Workflow & Eksekusi Kondisional), perintah atau konsep yang berfungsi untuk hanya menjalankan job tertentu apabila berkas di direktori terkait mengalami modifikasi adalah",
            "options": [
              "when: manual",
              "rules: changes",
              "Parent-Child Pipelines",
              "environment: name & url"
            ],
            "a": 1,
            "explain": "rules: changes digunakan untuk hanya menjalankan job tertentu apabila berkas di direktori terkait mengalami modifikasi."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Rules, Workflow & Eksekusi Kondisional), perintah atau konsep yang berfungsi untuk mencegah duplikasi pipeline (branch + MR sekaligus) dengan mengatur aturan tingkat pipeline adalah",
            "options": [
              "services: [docker:dind]",
              "artifacts: paths: [public]",
              "workflow: rules",
              "CI/CD Components"
            ],
            "a": 2,
            "explain": "workflow: rules digunakan untuk mencegah duplikasi pipeline (branch + MR sekaligus) dengan mengatur aturan tingkat pipeline."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Rules, Workflow & Eksekusi Kondisional), perintah atau konsep yang berfungsi untuk mengizinkan job non-kritis gagal dengan tanda peringatan kuning tanpa menghentikan pipeline adalah",
            "options": [
              "!reference Tags",
              "Distributed Runner Cache (S3/MinIO)",
              "glab ci view",
              "allow_failure: true"
            ],
            "a": 3,
            "explain": "allow_failure: true digunakan untuk mengizinkan job non-kritis gagal dengan tanda peringatan kuning tanpa menghentikan pipeline."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks GitLab berikut agar dapat mengontrol secara presisi kapan job dijalankan, dilewati, atau butuh klik manual:",
            "code": "___:\n  - if: $CI_COMMIT_BRANCH == \"main\"",
            "accept": [
              "rules"
            ],
            "explain": "Gunakan rules untuk mengontrol secara presisi kapan job dijalankan, dilewati, atau butuh klik manual."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `when: manual` pada topik Rules, Workflow & Eksekusi Kondisional di GitLab?",
            "options": [
              "menahan eksekusi job (seperti deploy produksi) hingga operator menekan tombol jalankan manual",
              "membatasi secara ketat proyek mana saja yang boleh diakses menggunakan token job sementara",
              "mengizinkan pipeline lama dibatalkan otomatis ketika commit baru masuk ke cabang yang sama",
              "memindahkan artefak, LFS, dan unggahan ke S3/GCS agar node aplikasi GitLab tetap stateless"
            ],
            "a": 0,
            "explain": "when: manual berperan untuk menahan eksekusi job (seperti deploy produksi) hingga operator menekan tombol jalankan manual."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `rules: changes` pada topik Rules, Workflow & Eksekusi Kondisional di GitLab?",
            "options": [
              "mereplikasi repositori dan registri ke lokasi geografis lain untuk mempercepat clone tim global dan DR",
              "hanya menjalankan job tertentu apabila berkas di direktori terkait mengalami modifikasi",
              "menggulirkan versi baru secara bertahap dengan pemeriksaan kesehatan di tiap tahap",
              "persentase deployment yang memicu insiden atau memerlukan rollback darurat"
            ],
            "a": 1,
            "explain": "rules: changes berperan untuk hanya menjalankan job tertentu apabila berkas di direktori terkait mengalami modifikasi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `workflow: rules` pada topik Rules, Workflow & Eksekusi Kondisional di GitLab?",
            "options": [
              "metrik DORA yang melacak seberapa cepat commit berpindah menjadi rilis produksi",
              "menegakkan pemindaian wajib lintas ratusan proyek dari satu repositori kebijakan keamanan",
              "mencegah duplikasi pipeline (branch + MR sekaligus) dengan mengatur aturan tingkat pipeline",
              "mengaktifkan jejak perintah shell rinci untuk diagnosa darurat (jangan diaktifkan dengan rahasia terbuka)"
            ],
            "a": 2,
            "explain": "workflow: rules berperan untuk mencegah duplikasi pipeline (branch + MR sekaligus) dengan mengatur aturan tingkat pipeline."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `allow_failure: true` pada topik Rules, Workflow & Eksekusi Kondisional di GitLab?",
            "options": [
              "membatasi visibilitas tiket laporan kerentanan keamanan hanya bagi anggota proyek berwenang",
              "membatasi akses repositori sensitif hanya dari jaringan kantor atau VPN perusahaan",
              "mengintegrasikan keamanan DevSecOps dan distribusi image dalam satu platform utuh",
              "mengizinkan job non-kritis gagal dengan tanda peringatan kuning tanpa menghentikan pipeline"
            ],
            "a": 3,
            "explain": "allow_failure: true berperan untuk mengizinkan job non-kritis gagal dengan tanda peringatan kuning tanpa menghentikan pipeline."
          }
        ]
      },
      {
        "id": "gitlab-7",
        "level": "Dasar",
        "title": "DAG Pipelines dengan needs",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada GitLab (DAG Pipelines dengan needs), perintah atau konsep yang berfungsi untuk menjalankan job segera setelah dependensi spesifiknya tuntas tanpa menunggu seluruh stage selesai adalah",
            "options": [
              "Directed Acyclic Graph (DAG)",
              "Cleanup Policy Registry",
              "needs:",
              "Job bernama pages"
            ],
            "a": 2,
            "explain": "needs: digunakan untuk menjalankan job segera setelah dependensi spesifiknya tuntas tanpa menunggu seluruh stage selesai."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (DAG Pipelines dengan needs), perintah atau konsep yang berfungsi untuk graf eksekusi paralel pintar yang memangkas waktu tunggu total pipeline kompleks adalah",
            "options": [
              "Deploy Freeze",
              "extends:",
              "config.toml Runner",
              "Directed Acyclic Graph (DAG)"
            ],
            "a": 3,
            "explain": "Directed Acyclic Graph (DAG) digunakan untuk graf eksekusi paralel pintar yang memangkas waktu tunggu total pipeline kompleks."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (DAG Pipelines dengan needs), perintah atau konsep yang berfungsi untuk melewati pengunduhan artefak besar bila job hilir hanya butuh status kelulusan job hulu adalah",
            "options": [
              "needs: artifacts: false",
              "Runner Tags",
              "Merge Request Security Widget",
              "Service Hostname Alias"
            ],
            "a": 0,
            "explain": "needs: artifacts: false digunakan untuk melewati pengunduhan artefak besar bila job hilir hanya butuh status kelulusan job hulu."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (DAG Pipelines dengan needs), perintah atau konsep yang berfungsi untuk memecah pipeline monorepo besar menjadi sub-pipeline independen per layanan adalah",
            "options": [
              "services: [postgres:16]",
              "Parent-Child Pipelines",
              "CODEOWNERS Sections",
              "Kube Context Injection"
            ],
            "a": 1,
            "explain": "Parent-Child Pipelines digunakan untuk memecah pipeline monorepo besar menjadi sub-pipeline independen per layanan."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (DAG Pipelines dengan needs), perintah atau konsep yang berfungsi untuk memicu pipeline pada repositori hilir otomatis setelah pustaka inti selesai dirilis adalah",
            "options": [
              "Operational Container Scanning",
              "trigger: include: artifact",
              "Multi-Project Pipelines",
              "State Locking Otomatis"
            ],
            "a": 2,
            "explain": "Multi-Project Pipelines digunakan untuk memicu pipeline pada repositori hilir otomatis setelah pustaka inti selesai dirilis."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks GitLab berikut agar dapat menjalankan job segera setelah dependensi spesifiknya tuntas tanpa menunggu seluruh stage selesai:",
            "code": "deploy_web:\n  ___: [build_web]",
            "accept": [
              "needs"
            ],
            "explain": "Gunakan needs untuk menjalankan job segera setelah dependensi spesifiknya tuntas tanpa menunggu seluruh stage selesai."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Directed Acyclic Graph (DAG)` pada topik DAG Pipelines dengan needs di GitLab?",
            "options": [
              "merilis versi komponen CI teruji sehingga tim proyek dapat meng-upgrade secara aman",
              "memberi bobot estimasi kompleksitas pada tiap tiket untuk perencanaan kapasitas tim",
              "menyelaraskan keanggotaan grup dan hak akses proyek GitLab otomatis dari direktori identitas perusahaan",
              "graf eksekusi paralel pintar yang memangkas waktu tunggu total pipeline kompleks"
            ],
            "a": 3,
            "explain": "Directed Acyclic Graph (DAG) berperan untuk graf eksekusi paralel pintar yang memangkas waktu tunggu total pipeline kompleks."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `needs: artifacts: false` pada topik DAG Pipelines dengan needs di GitLab?",
            "options": [
              "melewati pengunduhan artefak besar bila job hilir hanya butuh status kelulusan job hulu",
              "menghubungkan sesi debug singkat ke job runner yang sedang berjalan bila diizinkan admin",
              "menjaga cabang utama selalu hijau meski banyak tim menggabungkan MR bersamaan",
              "pilihan menjalankan GitLab di server internal sendiri atau memakai layanan SaaS terkelola"
            ],
            "a": 0,
            "explain": "needs: artifacts: false berperan untuk melewati pengunduhan artefak besar bila job hilir hanya butuh status kelulusan job hulu."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Parent-Child Pipelines` pada topik DAG Pipelines dengan needs di GitLab?",
            "options": [
              "istilah GitLab untuk usulan penggabungan cabang lengkap dengan code review dan status pipeline",
              "memecah pipeline monorepo besar menjadi sub-pipeline independen per layanan",
              "menjalankan persiapan sebelum script utama dan pembersihan setelahnya",
              "menyembunyikan nilai rahasia secara otomatis di log keluaran job GitLab CI"
            ],
            "a": 1,
            "explain": "Parent-Child Pipelines berperan untuk memecah pipeline monorepo besar menjadi sub-pipeline independen per layanan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Multi-Project Pipelines` pada topik DAG Pipelines dengan needs di GitLab?",
            "options": [
              "variabel rahasia yang hanya dikirim ke pipeline pada cabang atau tag berstatus Protected",
              "menghitung kunci cache dari hash lockfile sehingga cache otomatis segar saat dependensi berubah",
              "memicu pipeline pada repositori hilir otomatis setelah pustaka inti selesai dirilis",
              "mengizinkan job non-kritis gagal dengan tanda peringatan kuning tanpa menghentikan pipeline"
            ],
            "a": 2,
            "explain": "Multi-Project Pipelines berperan untuk memicu pipeline pada repositori hilir otomatis setelah pustaka inti selesai dirilis."
          }
        ]
      },
      {
        "id": "gitlab-8",
        "level": "Dasar",
        "title": "GitLab Container & Package Registry",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada GitLab (GitLab Container & Package Registry), perintah atau konsep yang berfungsi untuk registri image Docker terintegrasi per proyek yang langsung diautentikasi dengan CI_JOB_TOKEN adalah",
            "options": [
              "Dependency & Container Scanning",
              "GitLab Container Registry",
              "Quick Actions (/assign, /label)",
              "Protected Tags"
            ],
            "a": 1,
            "explain": "GitLab Container Registry digunakan untuk registri image Docker terintegrasi per proyek yang langsung diautentikasi dengan CI_JOB_TOKEN."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (GitLab Container & Package Registry), perintah atau konsep yang berfungsi untuk variabel bawaan berisi alamat jalur lengkap image proyek pada Container Registry GitLab adalah",
            "options": [
              "Protected Branches",
              "Flux Integration GitOps",
              "$CI_REGISTRY_IMAGE",
              "DORA Metrics"
            ],
            "a": 2,
            "explain": "$CI_REGISTRY_IMAGE digunakan untuk variabel bawaan berisi alamat jalur lengkap image proyek pada Container Registry GitLab."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (GitLab Container & Package Registry), perintah atau konsep yang berfungsi untuk menerbitkan dan menghosting paket pustaka privat perusahaan langsung di dalam proyek GitLab adalah",
            "options": [
              "Deployment Rollback UI",
              "GitLab Managed Terraform State",
              "Cosign & Attestation di CI",
              "Package Registry (npm/Composer/PyPI)"
            ],
            "a": 3,
            "explain": "Package Registry (npm/Composer/PyPI) digunakan untuk menerbitkan dan menghosting paket pustaka privat perusahaan langsung di dalam proyek GitLab."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (GitLab Container & Package Registry), perintah atau konsep yang berfungsi untuk menghapus tag image lama secara terjadwal sembari mempertahankan tag rilis produksi adalah",
            "options": [
              "Cleanup Policy Registry",
              "OIDC + Vault Integration",
              "Slim Alpine CI Images",
              "Project Access Token"
            ],
            "a": 0,
            "explain": "Cleanup Policy Registry digunakan untuk menghapus tag image lama secara terjadwal sembari mempertahankan tag rilis produksi."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (GitLab Container & Package Registry), perintah atau konsep yang berfungsi untuk menjalankan layanan container pendamping (seperti Docker-in-Docker atau Postgres) selama job berjalan adalah",
            "options": [
              "Object Storage Offloading",
              "services: [docker:dind]",
              "Auto-Rollback on Alert",
              "Pipeline Duration Analytics"
            ],
            "a": 1,
            "explain": "services: [docker:dind] digunakan untuk menjalankan layanan container pendamping (seperti Docker-in-Docker atau Postgres) selama job berjalan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `GitLab Container Registry` pada topik GitLab Container & Package Registry di GitLab?",
            "options": [
              "memisahkan runner produksi dari runner pengembangan demi batas keamanan ketat",
              "registri image Docker terintegrasi per proyek yang langsung diautentikasi dengan CI_JOB_TOKEN",
              "mengorganisasi banyak proyek dan pewarisan izin akses secara hierarkis dalam perusahaan",
              "daftar perintah shell wajib yang dieksekusi di dalam job GitLab CI"
            ],
            "a": 1,
            "explain": "GitLab Container Registry berperan untuk registri image Docker terintegrasi per proyek yang langsung diautentikasi dengan CI_JOB_TOKEN."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `$CI_REGISTRY_IMAGE` pada topik GitLab Container & Package Registry di GitLab?",
            "options": [
              "menetapkan container Docker dasar tempat skrip job dieksekusi oleh Runner",
              "menggabungkan seluruh commit kecil pada cabang MR menjadi satu commit bersih di cabang target",
              "variabel bawaan berisi alamat jalur lengkap image proyek pada Container Registry GitLab",
              "menyimpan folder dependensi (seperti node_modules) antar pipeline guna mempercepat instalasi"
            ],
            "a": 2,
            "explain": "$CI_REGISTRY_IMAGE berperan untuk variabel bawaan berisi alamat jalur lengkap image proyek pada Container Registry GitLab."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Package Registry (npm/Composer/PyPI)` pada topik GitLab Container & Package Registry di GitLab?",
            "options": [
              "menyimpan hasil build atau laporan uji dari satu job agar diteruskan ke stage berikutnya dan dapat diunduh",
              "hanya menjalankan job tertentu apabila berkas di direktori terkait mengalami modifikasi",
              "memicu pipeline pada repositori hilir otomatis setelah pustaka inti selesai dirilis",
              "menerbitkan dan menghosting paket pustaka privat perusahaan langsung di dalam proyek GitLab"
            ],
            "a": 3,
            "explain": "Package Registry (npm/Composer/PyPI) berperan untuk menerbitkan dan menghosting paket pustaka privat perusahaan langsung di dalam proyek GitLab."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Cleanup Policy Registry` pada topik GitLab Container & Package Registry di GitLab?",
            "options": [
              "menghapus tag image lama secara terjadwal sembari mempertahankan tag rilis produksi",
              "memecah pipeline monorepo besar menjadi sub-pipeline independen per layanan",
              "mencatat riwayat deployment per lingkungan (staging/production) beserta tombol buka situs",
              "membatasi akses situs dokumentasi internal hanya bagi anggota proyek yang login GitLab"
            ],
            "a": 0,
            "explain": "Cleanup Policy Registry berperan untuk menghapus tag image lama secara terjadwal sembari mempertahankan tag rilis produksi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `services: [docker:dind]` pada topik GitLab Container & Package Registry di GitLab?",
            "options": [
              "direktori wajib tempat hasil build statis diletakkan agar terbit di GitLab Pages",
              "menjalankan layanan container pendamping (seperti Docker-in-Docker atau Postgres) selama job berjalan",
              "unit konfigurasi pipeline modern terversi yang dibagikan lewat CI/CD Catalog organisasi",
              "memindai commit pada MR untuk mencegah API key atau private key masuk ke repositori"
            ],
            "a": 1,
            "explain": "services: [docker:dind] berperan untuk menjalankan layanan container pendamping (seperti Docker-in-Docker atau Postgres) selama job berjalan."
          }
        ]
      },
      {
        "id": "gitlab-9",
        "level": "Dasar",
        "title": "Environments & Review Apps",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada GitLab (Environments & Review Apps), perintah atau konsep yang berfungsi untuk mencatat riwayat deployment per lingkungan (staging/production) beserta tombol buka situs adalah",
            "options": [
              "environment: name & url",
              "Forwarding Pipeline Variables",
              "CI_JOB_TOKEN Allowlist",
              "interruptible: true"
            ],
            "a": 0,
            "explain": "environment: name & url digunakan untuk mencatat riwayat deployment per lingkungan (staging/production) beserta tombol buka situs."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Environments & Review Apps), perintah atau konsep yang berfungsi untuk membuat lingkungan pratinjau dinamis sementara khusus untuk setiap cabang Merge Request adalah",
            "options": [
              "BuildKit Registry Cache",
              "Review Apps",
              "Geo Replication",
              "Incremental Rollout (10%→50%→100%)"
            ],
            "a": 1,
            "explain": "Review Apps digunakan untuk membuat lingkungan pratinjau dinamis sementara khusus untuk setiap cabang Merge Request."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Environments & Review Apps), perintah atau konsep yang berfungsi untuk menjalankan job pembersihan otomatis untuk mematikan Review App saat MR di-merge atau kedaluwarsa adalah",
            "options": [
              "Scheduled Pipelines",
              "Lead Time for Changes",
              "on_stop & auto_stop_in",
              "Centralized Security Policy"
            ],
            "a": 2,
            "explain": "on_stop & auto_stop_in digunakan untuk menjalankan job pembersihan otomatis untuk mematikan Review App saat MR di-merge atau kedaluwarsa."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Environments & Review Apps), perintah atau konsep yang berfungsi untuk membatasi hanya grup operator tertentu yang berhak men-deploy ke lingkungan produksi adalah",
            "options": [
              "Golden Path Templates",
              "Confidential Issues",
              "IP Allowlist Group",
              "Protected Environments"
            ],
            "a": 3,
            "explain": "Protected Environments digunakan untuk membatasi hanya grup operator tertentu yang berhak men-deploy ke lingkungan produksi."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Environments & Review Apps), perintah atau konsep yang berfungsi untuk menjadwalkan jendela waktu larangan deploy otomatis (mis. hari libur besar) demi stabilitas adalah",
            "options": [
              "Deploy Freeze",
              "SAML / OIDC Group Sync",
              "OIDC + Protected Env + Resource Group",
              "GitLab Runner"
            ],
            "a": 0,
            "explain": "Deploy Freeze digunakan untuk menjadwalkan jendela waktu larangan deploy otomatis (mis. hari libur besar) demi stabilitas."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `environment: name & url` pada topik Environments & Review Apps di GitLab?",
            "options": [
              "mencatat riwayat deployment per lingkungan (staging/production) beserta tombol buka situs",
              "mengontrol secara presisi kapan job dijalankan, dilewati, atau butuh klik manual",
              "melewati pengunduhan artefak besar bila job hilir hanya butuh status kelulusan job hulu",
              "menjalankan layanan container pendamping (seperti Docker-in-Docker atau Postgres) selama job berjalan"
            ],
            "a": 0,
            "explain": "environment: name & url berperan untuk mencatat riwayat deployment per lingkungan (staging/production) beserta tombol buka situs."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Review Apps` pada topik Environments & Review Apps di GitLab?",
            "options": [
              "menghapus tag image lama secara terjadwal sembari mempertahankan tag rilis produksi",
              "membuat lingkungan pratinjau dinamis sementara khusus untuk setiap cabang Merge Request",
              "nama job khusus di .gitlab-ci.yml yang otomatis memublikasikan isi folder public/ ke GitLab Pages",
              "mengambil potongan skrip spesifik dari job lain tanpa menimpa seluruh blok script"
            ],
            "a": 1,
            "explain": "Review Apps berperan untuk membuat lingkungan pratinjau dinamis sementara khusus untuk setiap cabang Merge Request."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `on_stop & auto_stop_in` pada topik Environments & Review Apps di GitLab?",
            "options": [
              "mewarisi dan menimpa konfigurasi dari hidden job (berawalan titik seperti .base_test)",
              "berkas konfigurasi daemon Runner untuk mengatur konkurensi, cache S3, dan batas memori",
              "menjalankan job pembersihan otomatis untuk mematikan Review App saat MR di-merge atau kedaluwarsa",
              "membuat Merge Request baru beserta label dan reviewer langsung dari terminal"
            ],
            "a": 2,
            "explain": "on_stop & auto_stop_in berperan untuk menjalankan job pembersihan otomatis untuk mematikan Review App saat MR di-merge atau kedaluwarsa."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Protected Environments` pada topik Environments & Review Apps di GitLab?",
            "options": [
              "menampilkan temuan kerentanan baru tepat di halaman MR sebelum kode di-merge",
              "mengakses container layanan di dalam skrip uji menggunakan nama host seperti postgres atau redis",
              "menolak push di sisi server bila pesan commit melanggar regex atau nama file terlarang",
              "membatasi hanya grup operator tertentu yang berhak men-deploy ke lingkungan produksi"
            ],
            "a": 3,
            "explain": "Protected Environments berperan untuk membatasi hanya grup operator tertentu yang berhak men-deploy ke lingkungan produksi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Deploy Freeze` pada topik Environments & Review Apps di GitLab?",
            "options": [
              "menjadwalkan jendela waktu larangan deploy otomatis (mis. hari libur besar) demi stabilitas",
              "membuat bagian kepemilikan terpisah ([Frontend], [Infra]) dengan jumlah approval independen",
              "menyediakan konteks kubectl siap pakai otomatis di dalam job GitLab CI",
              "membuat status parent pipeline menunggu dan mencerminkan hasil kelulusan child pipeline"
            ],
            "a": 0,
            "explain": "Deploy Freeze berperan untuk menjadwalkan jendela waktu larangan deploy otomatis (mis. hari libur besar) demi stabilitas."
          }
        ]
      },
      {
        "id": "gitlab-10",
        "level": "Dasar",
        "title": "GitLab Pages & Dokumentasi",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada GitLab (GitLab Pages & Dokumentasi), perintah atau konsep yang berfungsi untuk nama job khusus di .gitlab-ci.yml yang otomatis memublikasikan isi folder public/ ke GitLab Pages adalah",
            "options": [
              "Release Evidence Snapshot",
              "Semantic Component Versioning",
              "Issue Weights",
              "Job bernama pages"
            ],
            "a": 3,
            "explain": "Job bernama pages digunakan untuk nama job khusus di .gitlab-ci.yml yang otomatis memublikasikan isi folder public/ ke GitLab Pages."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (GitLab Pages & Dokumentasi), perintah atau konsep yang berfungsi untuk direktori wajib tempat hasil build statis diletakkan agar terbit di GitLab Pages adalah",
            "options": [
              "artifacts: paths: [public]",
              "Iterations & Burndown Charts",
              "Interactive Web Terminal",
              "Merge Trains + Approval Rules"
            ],
            "a": 0,
            "explain": "artifacts: paths: [public] digunakan untuk direktori wajib tempat hasil build statis diletakkan agar terbit di GitLab Pages."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (GitLab Pages & Dokumentasi), perintah atau konsep yang berfungsi untuk membatasi akses situs dokumentasi internal hanya bagi anggota proyek yang login GitLab adalah",
            "options": [
              ".gitlab-ci.yml + DAG needs + Cache",
              "Pages Access Control",
              "Merge Request (MR)",
              "before_script / after_script"
            ],
            "a": 1,
            "explain": "Pages Access Control digunakan untuk membatasi akses situs dokumentasi internal hanya bagi anggota proyek yang login GitLab."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (GitLab Pages & Dokumentasi), perintah atau konsep yang berfungsi untuk menghubungkan domain perusahaan ke GitLab Pages lengkap dengan sertifikat HTTPS otomatis adalah",
            "options": [
              "script:",
              "Protected Variables",
              "Custom Domain + Auto TLS",
              "cache:key:files"
            ],
            "a": 2,
            "explain": "Custom Domain + Auto TLS digunakan untuk menghubungkan domain perusahaan ke GitLab Pages lengkap dengan sertifikat HTTPS otomatis."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (GitLab Pages & Dokumentasi), perintah atau konsep yang berfungsi untuk menerbitkan dokumentasi paralel untuk beberapa versi rilis atau cabang sekaligus adalah",
            "options": [
              "cache: key & paths",
              "workflow: rules",
              "GitLab Container Registry",
              "Multiple Version Pages"
            ],
            "a": 3,
            "explain": "Multiple Version Pages digunakan untuk menerbitkan dokumentasi paralel untuk beberapa versi rilis atau cabang sekaligus."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Job bernama pages` pada topik GitLab Pages & Dokumentasi di GitLab?",
            "options": [
              "membuat Pod sementara otomatis di klaster Kubernetes untuk setiap job CI lalu menghapusnya",
              "menguji keamanan aplikasi yang sedang berjalan (Review App) terhadap serangan HTTP nyata",
              "menyalakan container database sementara yang langsung terhubung ke jaringan job pengujian",
              "nama job khusus di .gitlab-ci.yml yang otomatis memublikasikan isi folder public/ ke GitLab Pages"
            ],
            "a": 3,
            "explain": "Job bernama pages berperan untuk nama job khusus di .gitlab-ci.yml yang otomatis memublikasikan isi folder public/ ke GitLab Pages."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `artifacts: paths: [public]` pada topik GitLab Pages & Dokumentasi di GitLab?",
            "options": [
              "direktori wajib tempat hasil build statis diletakkan agar terbit di GitLab Pages",
              "perintah garis miring di komentar Issue/MR untuk mengubah status dan label tanpa klik UI",
              "membatasi pembuatan tag rilis v* hanya bagi Maintainer atau pipeline rilis resmi",
              "memindai kerentanan image yang sedang berjalan aktif di dalam klaster produksi"
            ],
            "a": 0,
            "explain": "artifacts: paths: [public] berperan untuk direktori wajib tempat hasil build statis diletakkan agar terbit di GitLab Pages."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Pages Access Control` pada topik GitLab Pages & Dokumentasi di GitLab?",
            "options": [
              "menyelaraskan manifest repositori GitLab otomatis ke klaster Kubernetes secara deklaratif",
              "membatasi akses situs dokumentasi internal hanya bagi anggota proyek yang login GitLab",
              "mengukur Deployment Frequency, Lead Time, Change Failure Rate, dan MTTR tim secara otomatis",
              "menampilkan ringkasan perubahan infrastruktur (add/change/destroy) langsung di halaman Merge Request"
            ],
            "a": 1,
            "explain": "Pages Access Control berperan untuk membatasi akses situs dokumentasi internal hanya bagi anggota proyek yang login GitLab."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Custom Domain + Auto TLS` pada topik GitLab Pages & Dokumentasi di GitLab?",
            "options": [
              "menyimpan dan mengunci berkas terraform.tfstate terenkripsi langsung di dalam proyek GitLab",
              "menandatangani image di Container Registry GitLab agar hanya artefak terverifikasi yang boleh di-deploy",
              "menghubungkan domain perusahaan ke GitLab Pages lengkap dengan sertifikat HTTPS otomatis",
              "membagi ribuan unit/E2E test ke beberapa kontainer paralel memakai CI_NODE_INDEX dan CI_NODE_TOTAL"
            ],
            "a": 2,
            "explain": "Custom Domain + Auto TLS berperan untuk menghubungkan domain perusahaan ke GitLab Pages lengkap dengan sertifikat HTTPS otomatis."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Multiple Version Pages` pada topik GitLab Pages & Dokumentasi di GitLab?",
            "options": [
              "menggunakan image runner ringan yang sudah berisi tool uji agar waktu pull image minimal",
              "token khusus tingkat proyek dengan cakupan minimal untuk skrip otomasi tanpa terikat akun pribadi",
              "mengarahkan sebagian kecil trafik ke Pod Canary melalui konfigurasi Ingress di pipeline",
              "menerbitkan dokumentasi paralel untuk beberapa versi rilis atau cabang sekaligus"
            ],
            "a": 3,
            "explain": "Multiple Version Pages berperan untuk menerbitkan dokumentasi paralel untuk beberapa versi rilis atau cabang sekaligus."
          }
        ]
      },
      {
        "id": "gitlab-11",
        "level": "Menengah",
        "title": "Templates: include, extends & Anchors",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada GitLab (Templates: include, extends & Anchors), perintah atau konsep yang berfungsi untuk memecah dan menggunakan ulang potongan konfigurasi YAML lintas proyek agar bebas duplikasi adalah",
            "options": [
              "Single DevSecOps Platform",
              "image:",
              "include: local / project",
              "Squash Commits on Merge"
            ],
            "a": 2,
            "explain": "include: local / project digunakan untuk memecah dan menggunakan ulang potongan konfigurasi YAML lintas proyek agar bebas duplikasi."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Templates: include, extends & Anchors), perintah atau konsep yang berfungsi untuk mewarisi dan menimpa konfigurasi dari hidden job (berawalan titik seperti .base_test) adalah",
            "options": [
              "Resolve Threads Requirement",
              "artifacts: paths",
              "rules: changes",
              "extends:"
            ],
            "a": 3,
            "explain": "extends: digunakan untuk mewarisi dan menimpa konfigurasi dari hidden job (berawalan titik seperti .base_test)."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Templates: include, extends & Anchors), perintah atau konsep yang berfungsi untuk mengambil potongan skrip spesifik dari job lain tanpa menimpa seluruh blok script adalah",
            "options": [
              "!reference Tags",
              "when: manual",
              "Parent-Child Pipelines",
              "environment: name & url"
            ],
            "a": 0,
            "explain": "!reference Tags digunakan untuk mengambil potongan skrip spesifik dari job lain tanpa menimpa seluruh blok script."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Templates: include, extends & Anchors), perintah atau konsep yang berfungsi untuk unit konfigurasi pipeline modern terversi yang dibagikan lewat CI/CD Catalog organisasi adalah",
            "options": [
              "services: [docker:dind]",
              "CI/CD Components",
              "artifacts: paths: [public]",
              "Secret Detection Template"
            ],
            "a": 1,
            "explain": "CI/CD Components digunakan untuk unit konfigurasi pipeline modern terversi yang dibagikan lewat CI/CD Catalog organisasi."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Templates: include, extends & Anchors), perintah atau konsep yang berfungsi untuk alat bawaan GitLab untuk memvalidasi sintaks YAML dan memvisualisasikan graf job sebelum commit adalah",
            "options": [
              "!reference Tags",
              "Distributed Runner Cache (S3/MinIO)",
              "Pipeline Editor & Lint",
              "glab ci view"
            ],
            "a": 2,
            "explain": "Pipeline Editor & Lint digunakan untuk alat bawaan GitLab untuk memvalidasi sintaks YAML dan memvisualisasikan graf job sebelum commit."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks GitLab berikut agar dapat memecah dan menggunakan ulang potongan konfigurasi YAML lintas proyek agar bebas duplikasi:",
            "code": "___:\n  - local: \"/ci/test.yml\"",
            "accept": [
              "include"
            ],
            "explain": "Gunakan include untuk memecah dan menggunakan ulang potongan konfigurasi YAML lintas proyek agar bebas duplikasi."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks GitLab berikut agar dapat mewarisi dan menimpa konfigurasi dari hidden job (berawalan titik seperti .base_test):",
            "code": "unit_test:\n  ___: .node_template",
            "accept": [
              "extends"
            ],
            "explain": "Gunakan extends untuk mewarisi dan menimpa konfigurasi dari hidden job (berawalan titik seperti .base_test)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `!reference Tags` pada topik Templates: include, extends & Anchors di GitLab?",
            "options": [
              "mengambil potongan skrip spesifik dari job lain tanpa menimpa seluruh blok script",
              "mereplikasi repositori dan registri ke lokasi geografis lain untuk mempercepat clone tim global dan DR",
              "menggulirkan versi baru secara bertahap dengan pemeriksaan kesehatan di tiap tahap",
              "persentase deployment yang memicu insiden atau memerlukan rollback darurat"
            ],
            "a": 0,
            "explain": "!reference Tags berperan untuk mengambil potongan skrip spesifik dari job lain tanpa menimpa seluruh blok script."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `CI/CD Components` pada topik Templates: include, extends & Anchors di GitLab?",
            "options": [
              "metrik DORA yang melacak seberapa cepat commit berpindah menjadi rilis produksi",
              "unit konfigurasi pipeline modern terversi yang dibagikan lewat CI/CD Catalog organisasi",
              "menegakkan pemindaian wajib lintas ratusan proyek dari satu repositori kebijakan keamanan",
              "mengaktifkan jejak perintah shell rinci untuk diagnosa darurat (jangan diaktifkan dengan rahasia terbuka)"
            ],
            "a": 1,
            "explain": "CI/CD Components berperan untuk unit konfigurasi pipeline modern terversi yang dibagikan lewat CI/CD Catalog organisasi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Pipeline Editor & Lint` pada topik Templates: include, extends & Anchors di GitLab?",
            "options": [
              "membatasi visibilitas tiket laporan kerentanan keamanan hanya bagi anggota proyek berwenang",
              "membatasi akses repositori sensitif hanya dari jaringan kantor atau VPN perusahaan",
              "alat bawaan GitLab untuk memvalidasi sintaks YAML dan memvisualisasikan graf job sebelum commit",
              "mengintegrasikan keamanan DevSecOps dan distribusi image dalam satu platform utuh"
            ],
            "a": 2,
            "explain": "Pipeline Editor & Lint berperan untuk alat bawaan GitLab untuk memvalidasi sintaks YAML dan memvisualisasikan graf job sebelum commit."
          }
        ]
      },
      {
        "id": "gitlab-12",
        "level": "Menengah",
        "title": "GitLab Runner & Executor",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada GitLab (GitLab Runner & Executor), perintah atau konsep yang berfungsi untuk menjalankan setiap job di dalam container baru yang bersih dan terisolasi adalah",
            "options": [
              "Directed Acyclic Graph (DAG)",
              "Docker Executor",
              "Cleanup Policy Registry",
              "Job bernama pages"
            ],
            "a": 1,
            "explain": "Docker Executor digunakan untuk menjalankan setiap job di dalam container baru yang bersih dan terisolasi."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (GitLab Runner & Executor), perintah atau konsep yang berfungsi untuk membuat Pod sementara otomatis di klaster Kubernetes untuk setiap job CI lalu menghapusnya adalah",
            "options": [
              "Deploy Freeze",
              "extends:",
              "Kubernetes Executor",
              "config.toml Runner"
            ],
            "a": 2,
            "explain": "Kubernetes Executor digunakan untuk membuat Pod sementara otomatis di klaster Kubernetes untuk setiap job CI lalu menghapusnya."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (GitLab Runner & Executor), perintah atau konsep yang berfungsi untuk mengarahkan job spesifik (mis. build ARM atau akses VPN) agar diambil hanya oleh runner berlabel cocok adalah",
            "options": [
              "Merge Request Security Widget",
              "Service Hostname Alias",
              "Push Rules",
              "Runner Tags"
            ],
            "a": 3,
            "explain": "Runner Tags digunakan untuk mengarahkan job spesifik (mis. build ARM atau akses VPN) agar diambil hanya oleh runner berlabel cocok."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (GitLab Runner & Executor), perintah atau konsep yang berfungsi untuk berkas konfigurasi daemon Runner untuk mengatur konkurensi, cache S3, dan batas memori adalah",
            "options": [
              "config.toml Runner",
              "services: [postgres:16]",
              "CODEOWNERS Sections",
              "Kube Context Injection"
            ],
            "a": 0,
            "explain": "config.toml Runner digunakan untuk berkas konfigurasi daemon Runner untuk mengatur konkurensi, cache S3, dan batas memori."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (GitLab Runner & Executor), perintah atau konsep yang berfungsi untuk membagikan cache dependensi lintas banyak instance Runner autoscaling adalah",
            "options": [
              "Operational Container Scanning",
              "Distributed Runner Cache (S3/MinIO)",
              "trigger: include: artifact",
              "State Locking Otomatis"
            ],
            "a": 1,
            "explain": "Distributed Runner Cache (S3/MinIO) digunakan untuk membagikan cache dependensi lintas banyak instance Runner autoscaling."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Docker Executor` pada topik GitLab Runner & Executor di GitLab?",
            "options": [
              "merancang query terstruktur untuk menarik metrik MR, pipeline, dan Issue secara efisien",
              "menjalankan setiap job di dalam container baru yang bersih dan terisolasi",
              "mengukur waktu yang dihabiskan dari pembuatan Issue hingga kode selesai di-deploy ke produksi",
              "menyediakan template proyek standar lengkap dengan linting, tes, dan security scan siap pakai"
            ],
            "a": 1,
            "explain": "Docker Executor berperan untuk menjalankan setiap job di dalam container baru yang bersih dan terisolasi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Kubernetes Executor` pada topik GitLab Runner & Executor di GitLab?",
            "options": [
              "merilis versi komponen CI teruji sehingga tim proyek dapat meng-upgrade secara aman",
              "memberi bobot estimasi kompleksitas pada tiap tiket untuk perencanaan kapasitas tim",
              "membuat Pod sementara otomatis di klaster Kubernetes untuk setiap job CI lalu menghapusnya",
              "menyelaraskan keanggotaan grup dan hak akses proyek GitLab otomatis dari direktori identitas perusahaan"
            ],
            "a": 2,
            "explain": "Kubernetes Executor berperan untuk membuat Pod sementara otomatis di klaster Kubernetes untuk setiap job CI lalu menghapusnya."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Runner Tags` pada topik GitLab Runner & Executor di GitLab?",
            "options": [
              "menghubungkan sesi debug singkat ke job runner yang sedang berjalan bila diizinkan admin",
              "menjaga cabang utama selalu hijau meski banyak tim menggabungkan MR bersamaan",
              "pilihan menjalankan GitLab di server internal sendiri atau memakai layanan SaaS terkelola",
              "mengarahkan job spesifik (mis. build ARM atau akses VPN) agar diambil hanya oleh runner berlabel cocok"
            ],
            "a": 3,
            "explain": "Runner Tags berperan untuk mengarahkan job spesifik (mis. build ARM atau akses VPN) agar diambil hanya oleh runner berlabel cocok."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `config.toml Runner` pada topik GitLab Runner & Executor di GitLab?",
            "options": [
              "berkas konfigurasi daemon Runner untuk mengatur konkurensi, cache S3, dan batas memori",
              "istilah GitLab untuk usulan penggabungan cabang lengkap dengan code review dan status pipeline",
              "menjalankan persiapan sebelum script utama dan pembersihan setelahnya",
              "menyembunyikan nilai rahasia secara otomatis di log keluaran job GitLab CI"
            ],
            "a": 0,
            "explain": "config.toml Runner berperan untuk berkas konfigurasi daemon Runner untuk mengatur konkurensi, cache S3, dan batas memori."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Distributed Runner Cache (S3/MinIO)` pada topik GitLab Runner & Executor di GitLab?",
            "options": [
              "variabel rahasia yang hanya dikirim ke pipeline pada cabang atau tag berstatus Protected",
              "membagikan cache dependensi lintas banyak instance Runner autoscaling",
              "menghitung kunci cache dari hash lockfile sehingga cache otomatis segar saat dependensi berubah",
              "mengizinkan job non-kritis gagal dengan tanda peringatan kuning tanpa menghentikan pipeline"
            ],
            "a": 1,
            "explain": "Distributed Runner Cache (S3/MinIO) berperan untuk membagikan cache dependensi lintas banyak instance Runner autoscaling."
          }
        ]
      },
      {
        "id": "gitlab-13",
        "level": "Menengah",
        "title": "Security Scanning: SAST, Secret Detection & DAST",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada GitLab (Security Scanning: SAST, Secret Detection & DAST), perintah atau konsep yang berfungsi untuk memindai commit pada MR untuk mencegah API key atau private key masuk ke repositori adalah",
            "options": [
              "Secret Detection Template",
              "Dependency & Container Scanning",
              "Quick Actions (/assign, /label)",
              "Protected Tags"
            ],
            "a": 0,
            "explain": "Secret Detection Template digunakan untuk memindai commit pada MR untuk mencegah API key atau private key masuk ke repositori."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Security Scanning: SAST, Secret Detection & DAST), perintah atau konsep yang berfungsi untuk menganalisis kode sumber untuk menemukan celah keamanan sebelum aplikasi dijalankan adalah",
            "options": [
              "Protected Branches",
              "SAST (Static Application Security Testing)",
              "Flux Integration GitOps",
              "DORA Metrics"
            ],
            "a": 1,
            "explain": "SAST (Static Application Security Testing) digunakan untuk menganalisis kode sumber untuk menemukan celah keamanan sebelum aplikasi dijalankan."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Security Scanning: SAST, Secret Detection & DAST), perintah atau konsep yang berfungsi untuk memeriksa CVE pada pustaka aplikasi maupun paket OS di dalam image Docker adalah",
            "options": [
              "Deployment Rollback UI",
              "GitLab Managed Terraform State",
              "Dependency & Container Scanning",
              "Cosign & Attestation di CI"
            ],
            "a": 2,
            "explain": "Dependency & Container Scanning digunakan untuk memeriksa CVE pada pustaka aplikasi maupun paket OS di dalam image Docker."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Security Scanning: SAST, Secret Detection & DAST), perintah atau konsep yang berfungsi untuk menguji keamanan aplikasi yang sedang berjalan (Review App) terhadap serangan HTTP nyata adalah",
            "options": [
              "OIDC + Vault Integration",
              "Slim Alpine CI Images",
              "Project Access Token",
              "DAST (Dynamic AST)"
            ],
            "a": 3,
            "explain": "DAST (Dynamic AST) digunakan untuk menguji keamanan aplikasi yang sedang berjalan (Review App) terhadap serangan HTTP nyata."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Security Scanning: SAST, Secret Detection & DAST), perintah atau konsep yang berfungsi untuk menampilkan temuan kerentanan baru tepat di halaman MR sebelum kode di-merge adalah",
            "options": [
              "Merge Request Security Widget",
              "Object Storage Offloading",
              "Auto-Rollback on Alert",
              "Pipeline Duration Analytics"
            ],
            "a": 0,
            "explain": "Merge Request Security Widget digunakan untuk menampilkan temuan kerentanan baru tepat di halaman MR sebelum kode di-merge."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Secret Detection Template` pada topik Security Scanning: SAST, Secret Detection & DAST di GitLab?",
            "options": [
              "memindai commit pada MR untuk mencegah API key atau private key masuk ke repositori",
              "memisahkan runner produksi dari runner pengembangan demi batas keamanan ketat",
              "mengorganisasi banyak proyek dan pewarisan izin akses secara hierarkis dalam perusahaan",
              "daftar perintah shell wajib yang dieksekusi di dalam job GitLab CI"
            ],
            "a": 0,
            "explain": "Secret Detection Template berperan untuk memindai commit pada MR untuk mencegah API key atau private key masuk ke repositori."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `SAST (Static Application Security Testing)` pada topik Security Scanning: SAST, Secret Detection & DAST di GitLab?",
            "options": [
              "menetapkan container Docker dasar tempat skrip job dieksekusi oleh Runner",
              "menganalisis kode sumber untuk menemukan celah keamanan sebelum aplikasi dijalankan",
              "menggabungkan seluruh commit kecil pada cabang MR menjadi satu commit bersih di cabang target",
              "menyimpan folder dependensi (seperti node_modules) antar pipeline guna mempercepat instalasi"
            ],
            "a": 1,
            "explain": "SAST (Static Application Security Testing) berperan untuk menganalisis kode sumber untuk menemukan celah keamanan sebelum aplikasi dijalankan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Dependency & Container Scanning` pada topik Security Scanning: SAST, Secret Detection & DAST di GitLab?",
            "options": [
              "menyimpan hasil build atau laporan uji dari satu job agar diteruskan ke stage berikutnya dan dapat diunduh",
              "hanya menjalankan job tertentu apabila berkas di direktori terkait mengalami modifikasi",
              "memeriksa CVE pada pustaka aplikasi maupun paket OS di dalam image Docker",
              "memicu pipeline pada repositori hilir otomatis setelah pustaka inti selesai dirilis"
            ],
            "a": 2,
            "explain": "Dependency & Container Scanning berperan untuk memeriksa CVE pada pustaka aplikasi maupun paket OS di dalam image Docker."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `DAST (Dynamic AST)` pada topik Security Scanning: SAST, Secret Detection & DAST di GitLab?",
            "options": [
              "memecah pipeline monorepo besar menjadi sub-pipeline independen per layanan",
              "mencatat riwayat deployment per lingkungan (staging/production) beserta tombol buka situs",
              "membatasi akses situs dokumentasi internal hanya bagi anggota proyek yang login GitLab",
              "menguji keamanan aplikasi yang sedang berjalan (Review App) terhadap serangan HTTP nyata"
            ],
            "a": 3,
            "explain": "DAST (Dynamic AST) berperan untuk menguji keamanan aplikasi yang sedang berjalan (Review App) terhadap serangan HTTP nyata."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Merge Request Security Widget` pada topik Security Scanning: SAST, Secret Detection & DAST di GitLab?",
            "options": [
              "menampilkan temuan kerentanan baru tepat di halaman MR sebelum kode di-merge",
              "direktori wajib tempat hasil build statis diletakkan agar terbit di GitLab Pages",
              "unit konfigurasi pipeline modern terversi yang dibagikan lewat CI/CD Catalog organisasi",
              "memindai commit pada MR untuk mencegah API key atau private key masuk ke repositori"
            ],
            "a": 0,
            "explain": "Merge Request Security Widget berperan untuk menampilkan temuan kerentanan baru tepat di halaman MR sebelum kode di-merge."
          }
        ]
      },
      {
        "id": "gitlab-14",
        "level": "Menengah",
        "title": "GitLab CLI (glab) & Produktivitas",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada GitLab (GitLab CLI (glab) & Produktivitas), perintah atau konsep yang berfungsi untuk membuat Merge Request baru beserta label dan reviewer langsung dari terminal adalah",
            "options": [
              "Forwarding Pipeline Variables",
              "CI_JOB_TOKEN Allowlist",
              "interruptible: true",
              "glab mr create"
            ],
            "a": 3,
            "explain": "glab mr create digunakan untuk membuat Merge Request baru beserta label dan reviewer langsung dari terminal."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (GitLab CLI (glab) & Produktivitas), perintah atau konsep yang berfungsi untuk memantau status stage dan log pipeline GitLab secara interaktif dari terminal adalah",
            "options": [
              "glab ci view",
              "BuildKit Registry Cache",
              "Geo Replication",
              "Incremental Rollout (10%→50%→100%)"
            ],
            "a": 0,
            "explain": "glab ci view digunakan untuk memantau status stage dan log pipeline GitLab secara interaktif dari terminal."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (GitLab CLI (glab) & Produktivitas), perintah atau konsep yang berfungsi untuk berpindah cepat ke cabang MR rekan tim untuk pengujian lokal adalah",
            "options": [
              "Scheduled Pipelines",
              "glab mr checkout",
              "Lead Time for Changes",
              "Centralized Security Policy"
            ],
            "a": 1,
            "explain": "glab mr checkout digunakan untuk berpindah cepat ke cabang MR rekan tim untuk pengujian lokal."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (GitLab CLI (glab) & Produktivitas), perintah atau konsep yang berfungsi untuk menerbitkan rilis GitLab beserta catatan perubahan dan tautan artefak dari CLI adalah",
            "options": [
              "Golden Path Templates",
              "Confidential Issues",
              "glab release create",
              "IP Allowlist Group"
            ],
            "a": 2,
            "explain": "glab release create digunakan untuk menerbitkan rilis GitLab beserta catatan perubahan dan tautan artefak dari CLI."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (GitLab CLI (glab) & Produktivitas), perintah atau konsep yang berfungsi untuk perintah garis miring di komentar Issue/MR untuk mengubah status dan label tanpa klik UI adalah",
            "options": [
              "SAML / OIDC Group Sync",
              "OIDC + Protected Env + Resource Group",
              "GitLab Runner",
              "Quick Actions (/assign, /label)"
            ],
            "a": 3,
            "explain": "Quick Actions (/assign, /label) digunakan untuk perintah garis miring di komentar Issue/MR untuk mengubah status dan label tanpa klik UI."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks GitLab berikut agar dapat membuat Merge Request baru beserta label dan reviewer langsung dari terminal:",
            "code": "glab ___ create --fill",
            "accept": [
              "mr"
            ],
            "explain": "Gunakan mr untuk membuat Merge Request baru beserta label dan reviewer langsung dari terminal."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `glab ci view` pada topik GitLab CLI (glab) & Produktivitas di GitLab?",
            "options": [
              "memantau status stage dan log pipeline GitLab secara interaktif dari terminal",
              "menghapus tag image lama secara terjadwal sembari mempertahankan tag rilis produksi",
              "nama job khusus di .gitlab-ci.yml yang otomatis memublikasikan isi folder public/ ke GitLab Pages",
              "mengambil potongan skrip spesifik dari job lain tanpa menimpa seluruh blok script"
            ],
            "a": 0,
            "explain": "glab ci view berperan untuk memantau status stage dan log pipeline GitLab secara interaktif dari terminal."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `glab mr checkout` pada topik GitLab CLI (glab) & Produktivitas di GitLab?",
            "options": [
              "mewarisi dan menimpa konfigurasi dari hidden job (berawalan titik seperti .base_test)",
              "berpindah cepat ke cabang MR rekan tim untuk pengujian lokal",
              "berkas konfigurasi daemon Runner untuk mengatur konkurensi, cache S3, dan batas memori",
              "membuat Merge Request baru beserta label dan reviewer langsung dari terminal"
            ],
            "a": 1,
            "explain": "glab mr checkout berperan untuk berpindah cepat ke cabang MR rekan tim untuk pengujian lokal."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `glab release create` pada topik GitLab CLI (glab) & Produktivitas di GitLab?",
            "options": [
              "menampilkan temuan kerentanan baru tepat di halaman MR sebelum kode di-merge",
              "mengakses container layanan di dalam skrip uji menggunakan nama host seperti postgres atau redis",
              "menerbitkan rilis GitLab beserta catatan perubahan dan tautan artefak dari CLI",
              "menolak push di sisi server bila pesan commit melanggar regex atau nama file terlarang"
            ],
            "a": 2,
            "explain": "glab release create berperan untuk menerbitkan rilis GitLab beserta catatan perubahan dan tautan artefak dari CLI."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Quick Actions (/assign, /label)` pada topik GitLab CLI (glab) & Produktivitas di GitLab?",
            "options": [
              "membuat bagian kepemilikan terpisah ([Frontend], [Infra]) dengan jumlah approval independen",
              "menyediakan konteks kubectl siap pakai otomatis di dalam job GitLab CI",
              "membuat status parent pipeline menunggu dan mencerminkan hasil kelulusan child pipeline",
              "perintah garis miring di komentar Issue/MR untuk mengubah status dan label tanpa klik UI"
            ],
            "a": 3,
            "explain": "Quick Actions (/assign, /label) berperan untuk perintah garis miring di komentar Issue/MR untuk mengubah status dan label tanpa klik UI."
          }
        ]
      },
      {
        "id": "gitlab-15",
        "level": "Menengah",
        "title": "Services & Integration Testing di CI",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada GitLab (Services & Integration Testing di CI), perintah atau konsep yang berfungsi untuk menyalakan container database sementara yang langsung terhubung ke jaringan job pengujian adalah",
            "options": [
              "Release Evidence Snapshot",
              "Semantic Component Versioning",
              "services: [postgres:16]",
              "Issue Weights"
            ],
            "a": 2,
            "explain": "services: [postgres:16] digunakan untuk menyalakan container database sementara yang langsung terhubung ke jaringan job pengujian."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Services & Integration Testing di CI), perintah atau konsep yang berfungsi untuk mengakses container layanan di dalam skrip uji menggunakan nama host seperti postgres atau redis adalah",
            "options": [
              "Iterations & Burndown Charts",
              "Interactive Web Terminal",
              "Merge Trains + Approval Rules",
              "Service Hostname Alias"
            ],
            "a": 3,
            "explain": "Service Hostname Alias digunakan untuk mengakses container layanan di dalam skrip uji menggunakan nama host seperti postgres atau redis."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Services & Integration Testing di CI), perintah atau konsep yang berfungsi untuk menunggu port layanan database siap menerima koneksi sebelum skrip migrasi dijalankan adalah",
            "options": [
              "Healthcheck Service CI",
              ".gitlab-ci.yml + DAG needs + Cache",
              "Merge Request (MR)",
              "before_script / after_script"
            ],
            "a": 0,
            "explain": "Healthcheck Service CI digunakan untuk menunggu port layanan database siap menerima koneksi sebelum skrip migrasi dijalankan."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Services & Integration Testing di CI), perintah atau konsep yang berfungsi untuk mengekstrak persentase cakupan tes dari log job untuk ditampilkan sebagai badge dan tren di MR adalah",
            "options": [
              "script:",
              "Test Coverage Regex",
              "Protected Variables",
              "cache:key:files"
            ],
            "a": 1,
            "explain": "Test Coverage Regex digunakan untuk mengekstrak persentase cakupan tes dari log job untuk ditampilkan sebagai badge dan tren di MR."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Services & Integration Testing di CI), perintah atau konsep yang berfungsi untuk menjalankan varian pengujian lintas versi runtime atau shard uji secara paralel adalah",
            "options": [
              "cache: key & paths",
              "workflow: rules",
              "parallel: matrix",
              "GitLab Container Registry"
            ],
            "a": 2,
            "explain": "parallel: matrix digunakan untuk menjalankan varian pengujian lintas versi runtime atau shard uji secara paralel."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `services: [postgres:16]` pada topik Services & Integration Testing di CI di GitLab?",
            "options": [
              "membuat Pod sementara otomatis di klaster Kubernetes untuk setiap job CI lalu menghapusnya",
              "menguji keamanan aplikasi yang sedang berjalan (Review App) terhadap serangan HTTP nyata",
              "menyalakan container database sementara yang langsung terhubung ke jaringan job pengujian",
              "membuat bagian kepemilikan terpisah ([Frontend], [Infra]) dengan jumlah approval independen"
            ],
            "a": 2,
            "explain": "services: [postgres:16] berperan untuk menyalakan container database sementara yang langsung terhubung ke jaringan job pengujian."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Service Hostname Alias` pada topik Services & Integration Testing di CI di GitLab?",
            "options": [
              "perintah garis miring di komentar Issue/MR untuk mengubah status dan label tanpa klik UI",
              "membatasi pembuatan tag rilis v* hanya bagi Maintainer atau pipeline rilis resmi",
              "memindai kerentanan image yang sedang berjalan aktif di dalam klaster produksi",
              "mengakses container layanan di dalam skrip uji menggunakan nama host seperti postgres atau redis"
            ],
            "a": 3,
            "explain": "Service Hostname Alias berperan untuk mengakses container layanan di dalam skrip uji menggunakan nama host seperti postgres atau redis."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Healthcheck Service CI` pada topik Services & Integration Testing di CI di GitLab?",
            "options": [
              "menunggu port layanan database siap menerima koneksi sebelum skrip migrasi dijalankan",
              "menyelaraskan manifest repositori GitLab otomatis ke klaster Kubernetes secara deklaratif",
              "mengukur Deployment Frequency, Lead Time, Change Failure Rate, dan MTTR tim secara otomatis",
              "menampilkan ringkasan perubahan infrastruktur (add/change/destroy) langsung di halaman Merge Request"
            ],
            "a": 0,
            "explain": "Healthcheck Service CI berperan untuk menunggu port layanan database siap menerima koneksi sebelum skrip migrasi dijalankan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Test Coverage Regex` pada topik Services & Integration Testing di CI di GitLab?",
            "options": [
              "menyimpan dan mengunci berkas terraform.tfstate terenkripsi langsung di dalam proyek GitLab",
              "mengekstrak persentase cakupan tes dari log job untuk ditampilkan sebagai badge dan tren di MR",
              "menandatangani image di Container Registry GitLab agar hanya artefak terverifikasi yang boleh di-deploy",
              "membagi ribuan unit/E2E test ke beberapa kontainer paralel memakai CI_NODE_INDEX dan CI_NODE_TOTAL"
            ],
            "a": 1,
            "explain": "Test Coverage Regex berperan untuk mengekstrak persentase cakupan tes dari log job untuk ditampilkan sebagai badge dan tren di MR."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `parallel: matrix` pada topik Services & Integration Testing di CI di GitLab?",
            "options": [
              "menggunakan image runner ringan yang sudah berisi tool uji agar waktu pull image minimal",
              "token khusus tingkat proyek dengan cakupan minimal untuk skrip otomasi tanpa terikat akun pribadi",
              "menjalankan varian pengujian lintas versi runtime atau shard uji secara paralel",
              "mengarahkan sebagian kecil trafik ke Pod Canary melalui konfigurasi Ingress di pipeline"
            ],
            "a": 2,
            "explain": "parallel: matrix berperan untuk menjalankan varian pengujian lintas versi runtime atau shard uji secara paralel."
          }
        ]
      },
      {
        "id": "gitlab-16",
        "level": "Menengah",
        "title": "Protected Branches & Code Owners",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada GitLab (Protected Branches & Code Owners), perintah atau konsep yang berfungsi untuk mengatur secara ketat siapa yang boleh push, merge, dan melarang force push pada cabang utama adalah",
            "options": [
              "Single DevSecOps Platform",
              "Protected Branches",
              "image:",
              "Squash Commits on Merge"
            ],
            "a": 1,
            "explain": "Protected Branches digunakan untuk mengatur secara ketat siapa yang boleh push, merge, dan melarang force push pada cabang utama."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Protected Branches & Code Owners), perintah atau konsep yang berfungsi untuk membatasi pembuatan tag rilis v* hanya bagi Maintainer atau pipeline rilis resmi adalah",
            "options": [
              "Resolve Threads Requirement",
              "artifacts: paths",
              "Protected Tags",
              "rules: changes"
            ],
            "a": 2,
            "explain": "Protected Tags digunakan untuk membatasi pembuatan tag rilis v* hanya bagi Maintainer atau pipeline rilis resmi."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Protected Branches & Code Owners), perintah atau konsep yang berfungsi untuk membuat bagian kepemilikan terpisah ([Frontend], [Infra]) dengan jumlah approval independen adalah",
            "options": [
              "when: manual",
              "Parent-Child Pipelines",
              "environment: name & url",
              "CODEOWNERS Sections"
            ],
            "a": 3,
            "explain": "CODEOWNERS Sections digunakan untuk membuat bagian kepemilikan terpisah ([Frontend], [Infra]) dengan jumlah approval independen."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Protected Branches & Code Owners), perintah atau konsep yang berfungsi untuk menolak push di sisi server bila pesan commit melanggar regex atau nama file terlarang adalah",
            "options": [
              "Push Rules",
              "services: [docker:dind]",
              "artifacts: paths: [public]",
              "CI/CD Components"
            ],
            "a": 0,
            "explain": "Push Rules digunakan untuk menolak push di sisi server bila pesan commit melanggar regex atau nama file terlarang."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Protected Branches & Code Owners), perintah atau konsep yang berfungsi untuk mengintegrasikan pemeriksaan kepatuhan dari sistem luar ke dalam syarat penggabungan MR adalah",
            "options": [
              "!reference Tags",
              "Status Checks Eksternal",
              "Distributed Runner Cache (S3/MinIO)",
              "glab ci view"
            ],
            "a": 1,
            "explain": "Status Checks Eksternal digunakan untuk mengintegrasikan pemeriksaan kepatuhan dari sistem luar ke dalam syarat penggabungan MR."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Protected Branches` pada topik Protected Branches & Code Owners di GitLab?",
            "options": [
              "mencegah dua pipeline men-deploy ke lingkungan produksi yang sama secara bersamaan (anti race condition)",
              "mengatur secara ketat siapa yang boleh push, merge, dan melarang force push pada cabang utama",
              "memantau status pipeline lintas repositori langsung pada satu tampilan graf",
              "mengambil rahasia dinamis berumur menit dari HashiCorp Vault berdasarkan klaim JWT pipeline"
            ],
            "a": 1,
            "explain": "Protected Branches berperan untuk mengatur secara ketat siapa yang boleh push, merge, dan melarang force push pada cabang utama."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Protected Tags` pada topik Protected Branches & Code Owners di GitLab?",
            "options": [
              "membatasi secara ketat proyek mana saja yang boleh diakses menggunakan token job sementara",
              "mengizinkan pipeline lama dibatalkan otomatis ketika commit baru masuk ke cabang yang sama",
              "membatasi pembuatan tag rilis v* hanya bagi Maintainer atau pipeline rilis resmi",
              "memindahkan artefak, LFS, dan unggahan ke S3/GCS agar node aplikasi GitLab tetap stateless"
            ],
            "a": 2,
            "explain": "Protected Tags berperan untuk membatasi pembuatan tag rilis v* hanya bagi Maintainer atau pipeline rilis resmi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `CODEOWNERS Sections` pada topik Protected Branches & Code Owners di GitLab?",
            "options": [
              "mereplikasi repositori dan registri ke lokasi geografis lain untuk mempercepat clone tim global dan DR",
              "menggulirkan versi baru secara bertahap dengan pemeriksaan kesehatan di tiap tahap",
              "persentase deployment yang memicu insiden atau memerlukan rollback darurat",
              "membuat bagian kepemilikan terpisah ([Frontend], [Infra]) dengan jumlah approval independen"
            ],
            "a": 3,
            "explain": "CODEOWNERS Sections berperan untuk membuat bagian kepemilikan terpisah ([Frontend], [Infra]) dengan jumlah approval independen."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Push Rules` pada topik Protected Branches & Code Owners di GitLab?",
            "options": [
              "menolak push di sisi server bila pesan commit melanggar regex atau nama file terlarang",
              "metrik DORA yang melacak seberapa cepat commit berpindah menjadi rilis produksi",
              "menegakkan pemindaian wajib lintas ratusan proyek dari satu repositori kebijakan keamanan",
              "mengaktifkan jejak perintah shell rinci untuk diagnosa darurat (jangan diaktifkan dengan rahasia terbuka)"
            ],
            "a": 0,
            "explain": "Push Rules berperan untuk menolak push di sisi server bila pesan commit melanggar regex atau nama file terlarang."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Status Checks Eksternal` pada topik Protected Branches & Code Owners di GitLab?",
            "options": [
              "membatasi visibilitas tiket laporan kerentanan keamanan hanya bagi anggota proyek berwenang",
              "mengintegrasikan pemeriksaan kepatuhan dari sistem luar ke dalam syarat penggabungan MR",
              "membatasi akses repositori sensitif hanya dari jaringan kantor atau VPN perusahaan",
              "mengintegrasikan keamanan DevSecOps dan distribusi image dalam satu platform utuh"
            ],
            "a": 1,
            "explain": "Status Checks Eksternal berperan untuk mengintegrasikan pemeriksaan kepatuhan dari sistem luar ke dalam syarat penggabungan MR."
          }
        ]
      },
      {
        "id": "gitlab-17",
        "level": "Menengah",
        "title": "GitLab Agent for Kubernetes (KAS)",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada GitLab (GitLab Agent for Kubernetes (KAS)), perintah atau konsep yang berfungsi untuk agen pull-based aman di dalam klaster yang menghubungkan klaster privat ke GitLab tanpa membuka API publik adalah",
            "options": [
              "GitLab Agent for Kubernetes",
              "Directed Acyclic Graph (DAG)",
              "Cleanup Policy Registry",
              "Job bernama pages"
            ],
            "a": 0,
            "explain": "GitLab Agent for Kubernetes digunakan untuk agen pull-based aman di dalam klaster yang menghubungkan klaster privat ke GitLab tanpa membuka API publik."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (GitLab Agent for Kubernetes (KAS)), perintah atau konsep yang berfungsi untuk mengizinkan job pipeline menjalankan perintah kubectl/helm ke klaster privat lewat koneksi agen adalah",
            "options": [
              "Deploy Freeze",
              "CI/CD Tunnel K8s",
              "extends:",
              "config.toml Runner"
            ],
            "a": 1,
            "explain": "CI/CD Tunnel K8s digunakan untuk mengizinkan job pipeline menjalankan perintah kubectl/helm ke klaster privat lewat koneksi agen."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (GitLab Agent for Kubernetes (KAS)), perintah atau konsep yang berfungsi untuk menyelaraskan manifest repositori GitLab otomatis ke klaster Kubernetes secara deklaratif adalah",
            "options": [
              "Runner Tags",
              "Merge Request Security Widget",
              "Flux Integration GitOps",
              "Service Hostname Alias"
            ],
            "a": 2,
            "explain": "Flux Integration GitOps digunakan untuk menyelaraskan manifest repositori GitLab otomatis ke klaster Kubernetes secara deklaratif."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (GitLab Agent for Kubernetes (KAS)), perintah atau konsep yang berfungsi untuk memindai kerentanan image yang sedang berjalan aktif di dalam klaster produksi adalah",
            "options": [
              "services: [postgres:16]",
              "CODEOWNERS Sections",
              "Kube Context Injection",
              "Operational Container Scanning"
            ],
            "a": 3,
            "explain": "Operational Container Scanning digunakan untuk memindai kerentanan image yang sedang berjalan aktif di dalam klaster produksi."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (GitLab Agent for Kubernetes (KAS)), perintah atau konsep yang berfungsi untuk menyediakan konteks kubectl siap pakai otomatis di dalam job GitLab CI adalah",
            "options": [
              "Kube Context Injection",
              "Operational Container Scanning",
              "trigger: include: artifact",
              "State Locking Otomatis"
            ],
            "a": 0,
            "explain": "Kube Context Injection digunakan untuk menyediakan konteks kubectl siap pakai otomatis di dalam job GitLab CI."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `GitLab Agent for Kubernetes` pada topik GitLab Agent for Kubernetes (KAS) di GitLab?",
            "options": [
              "agen pull-based aman di dalam klaster yang menghubungkan klaster privat ke GitLab tanpa membuka API publik",
              "merancang query terstruktur untuk menarik metrik MR, pipeline, dan Issue secara efisien",
              "mengukur waktu yang dihabiskan dari pembuatan Issue hingga kode selesai di-deploy ke produksi",
              "menyediakan template proyek standar lengkap dengan linting, tes, dan security scan siap pakai"
            ],
            "a": 0,
            "explain": "GitLab Agent for Kubernetes berperan untuk agen pull-based aman di dalam klaster yang menghubungkan klaster privat ke GitLab tanpa membuka API publik."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `CI/CD Tunnel K8s` pada topik GitLab Agent for Kubernetes (KAS) di GitLab?",
            "options": [
              "merilis versi komponen CI teruji sehingga tim proyek dapat meng-upgrade secara aman",
              "mengizinkan job pipeline menjalankan perintah kubectl/helm ke klaster privat lewat koneksi agen",
              "memberi bobot estimasi kompleksitas pada tiap tiket untuk perencanaan kapasitas tim",
              "menyelaraskan keanggotaan grup dan hak akses proyek GitLab otomatis dari direktori identitas perusahaan"
            ],
            "a": 1,
            "explain": "CI/CD Tunnel K8s berperan untuk mengizinkan job pipeline menjalankan perintah kubectl/helm ke klaster privat lewat koneksi agen."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Flux Integration GitOps` pada topik GitLab Agent for Kubernetes (KAS) di GitLab?",
            "options": [
              "menghubungkan sesi debug singkat ke job runner yang sedang berjalan bila diizinkan admin",
              "menjaga cabang utama selalu hijau meski banyak tim menggabungkan MR bersamaan",
              "menyelaraskan manifest repositori GitLab otomatis ke klaster Kubernetes secara deklaratif",
              "pilihan menjalankan GitLab di server internal sendiri atau memakai layanan SaaS terkelola"
            ],
            "a": 2,
            "explain": "Flux Integration GitOps berperan untuk menyelaraskan manifest repositori GitLab otomatis ke klaster Kubernetes secara deklaratif."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Operational Container Scanning` pada topik GitLab Agent for Kubernetes (KAS) di GitLab?",
            "options": [
              "istilah GitLab untuk usulan penggabungan cabang lengkap dengan code review dan status pipeline",
              "menjalankan persiapan sebelum script utama dan pembersihan setelahnya",
              "menyembunyikan nilai rahasia secara otomatis di log keluaran job GitLab CI",
              "memindai kerentanan image yang sedang berjalan aktif di dalam klaster produksi"
            ],
            "a": 3,
            "explain": "Operational Container Scanning berperan untuk memindai kerentanan image yang sedang berjalan aktif di dalam klaster produksi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Kube Context Injection` pada topik GitLab Agent for Kubernetes (KAS) di GitLab?",
            "options": [
              "menyediakan konteks kubectl siap pakai otomatis di dalam job GitLab CI",
              "variabel rahasia yang hanya dikirim ke pipeline pada cabang atau tag berstatus Protected",
              "menghitung kunci cache dari hash lockfile sehingga cache otomatis segar saat dependensi berubah",
              "mengizinkan job non-kritis gagal dengan tanda peringatan kuning tanpa menghentikan pipeline"
            ],
            "a": 0,
            "explain": "Kube Context Injection berperan untuk menyediakan konteks kubectl siap pakai otomatis di dalam job GitLab CI."
          }
        ]
      },
      {
        "id": "gitlab-18",
        "level": "Menengah",
        "title": "Releases, Environments & Feature Flags",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada GitLab (Releases, Environments & Feature Flags), perintah atau konsep yang berfungsi untuk membuat entri GitLab Release otomatis beserta tautan artefak setiap kali tag baru di-push adalah",
            "options": [
              "Dependency & Container Scanning",
              "Quick Actions (/assign, /label)",
              "Protected Tags",
              "release-cli Job"
            ],
            "a": 3,
            "explain": "release-cli Job digunakan untuk membuat entri GitLab Release otomatis beserta tautan artefak setiap kali tag baru di-push."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Releases, Environments & Feature Flags), perintah atau konsep yang berfungsi untuk mengaktifkan fitur secara bertahap untuk persentase atau segmen user tertentu dari dashboard GitLab adalah",
            "options": [
              "GitLab Feature Flags (Unleash)",
              "Protected Branches",
              "Flux Integration GitOps",
              "DORA Metrics"
            ],
            "a": 0,
            "explain": "GitLab Feature Flags (Unleash) digunakan untuk mengaktifkan fitur secara bertahap untuk persentase atau segmen user tertentu dari dashboard GitLab."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Releases, Environments & Feature Flags), perintah atau konsep yang berfungsi untuk mencegah dua pipeline men-deploy ke lingkungan produksi yang sama secara bersamaan (anti race condition) adalah",
            "options": [
              "Deployment Rollback UI",
              "Resource Groups",
              "GitLab Managed Terraform State",
              "Cosign & Attestation di CI"
            ],
            "a": 1,
            "explain": "Resource Groups digunakan untuk mencegah dua pipeline men-deploy ke lingkungan produksi yang sama secara bersamaan (anti race condition)."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Releases, Environments & Feature Flags), perintah atau konsep yang berfungsi untuk memicu ulang job deploy versi terdahulu langsung dari halaman riwayat Environment adalah",
            "options": [
              "OIDC + Vault Integration",
              "Slim Alpine CI Images",
              "Deployment Rollback UI",
              "Project Access Token"
            ],
            "a": 2,
            "explain": "Deployment Rollback UI digunakan untuk memicu ulang job deploy versi terdahulu langsung dari halaman riwayat Environment."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Releases, Environments & Feature Flags), perintah atau konsep yang berfungsi untuk mengukur Deployment Frequency, Lead Time, Change Failure Rate, dan MTTR tim secara otomatis adalah",
            "options": [
              "Object Storage Offloading",
              "Auto-Rollback on Alert",
              "Pipeline Duration Analytics",
              "DORA Metrics"
            ],
            "a": 3,
            "explain": "DORA Metrics digunakan untuk mengukur Deployment Frequency, Lead Time, Change Failure Rate, dan MTTR tim secara otomatis."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `release-cli Job` pada topik Releases, Environments & Feature Flags di GitLab?",
            "options": [
              "memisahkan runner produksi dari runner pengembangan demi batas keamanan ketat",
              "mengorganisasi banyak proyek dan pewarisan izin akses secara hierarkis dalam perusahaan",
              "daftar perintah shell wajib yang dieksekusi di dalam job GitLab CI",
              "membuat entri GitLab Release otomatis beserta tautan artefak setiap kali tag baru di-push"
            ],
            "a": 3,
            "explain": "release-cli Job berperan untuk membuat entri GitLab Release otomatis beserta tautan artefak setiap kali tag baru di-push."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `GitLab Feature Flags (Unleash)` pada topik Releases, Environments & Feature Flags di GitLab?",
            "options": [
              "mengaktifkan fitur secara bertahap untuk persentase atau segmen user tertentu dari dashboard GitLab",
              "menetapkan container Docker dasar tempat skrip job dieksekusi oleh Runner",
              "menggabungkan seluruh commit kecil pada cabang MR menjadi satu commit bersih di cabang target",
              "menyimpan folder dependensi (seperti node_modules) antar pipeline guna mempercepat instalasi"
            ],
            "a": 0,
            "explain": "GitLab Feature Flags (Unleash) berperan untuk mengaktifkan fitur secara bertahap untuk persentase atau segmen user tertentu dari dashboard GitLab."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Resource Groups` pada topik Releases, Environments & Feature Flags di GitLab?",
            "options": [
              "menyimpan hasil build atau laporan uji dari satu job agar diteruskan ke stage berikutnya dan dapat diunduh",
              "mencegah dua pipeline men-deploy ke lingkungan produksi yang sama secara bersamaan (anti race condition)",
              "hanya menjalankan job tertentu apabila berkas di direktori terkait mengalami modifikasi",
              "memicu pipeline pada repositori hilir otomatis setelah pustaka inti selesai dirilis"
            ],
            "a": 1,
            "explain": "Resource Groups berperan untuk mencegah dua pipeline men-deploy ke lingkungan produksi yang sama secara bersamaan (anti race condition)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Deployment Rollback UI` pada topik Releases, Environments & Feature Flags di GitLab?",
            "options": [
              "memecah pipeline monorepo besar menjadi sub-pipeline independen per layanan",
              "mencatat riwayat deployment per lingkungan (staging/production) beserta tombol buka situs",
              "memicu ulang job deploy versi terdahulu langsung dari halaman riwayat Environment",
              "membatasi akses situs dokumentasi internal hanya bagi anggota proyek yang login GitLab"
            ],
            "a": 2,
            "explain": "Deployment Rollback UI berperan untuk memicu ulang job deploy versi terdahulu langsung dari halaman riwayat Environment."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `DORA Metrics` pada topik Releases, Environments & Feature Flags di GitLab?",
            "options": [
              "direktori wajib tempat hasil build statis diletakkan agar terbit di GitLab Pages",
              "unit konfigurasi pipeline modern terversi yang dibagikan lewat CI/CD Catalog organisasi",
              "memindai commit pada MR untuk mencegah API key atau private key masuk ke repositori",
              "mengukur Deployment Frequency, Lead Time, Change Failure Rate, dan MTTR tim secara otomatis"
            ],
            "a": 3,
            "explain": "DORA Metrics berperan untuk mengukur Deployment Frequency, Lead Time, Change Failure Rate, dan MTTR tim secara otomatis."
          }
        ]
      },
      {
        "id": "gitlab-19",
        "level": "Menengah",
        "title": "Dynamic Child Pipelines & Monorepo",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada GitLab (Dynamic Child Pipelines & Monorepo), perintah atau konsep yang berfungsi untuk menghasilkan berkas YAML pipeline secara dinamis di job pertama lalu mengeksekusinya sebagai child pipeline adalah",
            "options": [
              "Forwarding Pipeline Variables",
              "CI_JOB_TOKEN Allowlist",
              "trigger: include: artifact",
              "interruptible: true"
            ],
            "a": 2,
            "explain": "trigger: include: artifact digunakan untuk menghasilkan berkas YAML pipeline secara dinamis di job pertama lalu mengeksekusinya sebagai child pipeline."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Dynamic Child Pipelines & Monorepo), perintah atau konsep yang berfungsi untuk membuat status parent pipeline menunggu dan mencerminkan hasil kelulusan child pipeline adalah",
            "options": [
              "BuildKit Registry Cache",
              "Geo Replication",
              "Incremental Rollout (10%→50%→100%)",
              "strategy: depend"
            ],
            "a": 3,
            "explain": "strategy: depend digunakan untuk membuat status parent pipeline menunggu dan mencerminkan hasil kelulusan child pipeline."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Dynamic Child Pipelines & Monorepo), perintah atau konsep yang berfungsi untuk hanya memicu child pipeline layanan yang direktorinya berubah pada MR adalah",
            "options": [
              "Monorepo Selective Trigger",
              "Scheduled Pipelines",
              "Lead Time for Changes",
              "Centralized Security Policy"
            ],
            "a": 0,
            "explain": "Monorepo Selective Trigger digunakan untuk hanya memicu child pipeline layanan yang direktorinya berubah pada MR."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Dynamic Child Pipelines & Monorepo), perintah atau konsep yang berfungsi untuk meneruskan parameter konfigurasi tertentu dari parent ke child pipeline secara eksplisit adalah",
            "options": [
              "Golden Path Templates",
              "Forwarding Pipeline Variables",
              "Confidential Issues",
              "IP Allowlist Group"
            ],
            "a": 1,
            "explain": "Forwarding Pipeline Variables digunakan untuk meneruskan parameter konfigurasi tertentu dari parent ke child pipeline secara eksplisit."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Dynamic Child Pipelines & Monorepo), perintah atau konsep yang berfungsi untuk memantau status pipeline lintas repositori langsung pada satu tampilan graf adalah",
            "options": [
              "SAML / OIDC Group Sync",
              "OIDC + Protected Env + Resource Group",
              "Downstream Status Bridge",
              "GitLab Runner"
            ],
            "a": 2,
            "explain": "Downstream Status Bridge digunakan untuk memantau status pipeline lintas repositori langsung pada satu tampilan graf."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `trigger: include: artifact` pada topik Dynamic Child Pipelines & Monorepo di GitLab?",
            "options": [
              "mengontrol secara presisi kapan job dijalankan, dilewati, atau butuh klik manual",
              "melewati pengunduhan artefak besar bila job hilir hanya butuh status kelulusan job hulu",
              "menghasilkan berkas YAML pipeline secara dinamis di job pertama lalu mengeksekusinya sebagai child pipeline",
              "menjalankan layanan container pendamping (seperti Docker-in-Docker atau Postgres) selama job berjalan"
            ],
            "a": 2,
            "explain": "trigger: include: artifact berperan untuk menghasilkan berkas YAML pipeline secara dinamis di job pertama lalu mengeksekusinya sebagai child pipeline."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `strategy: depend` pada topik Dynamic Child Pipelines & Monorepo di GitLab?",
            "options": [
              "menghapus tag image lama secara terjadwal sembari mempertahankan tag rilis produksi",
              "nama job khusus di .gitlab-ci.yml yang otomatis memublikasikan isi folder public/ ke GitLab Pages",
              "mengambil potongan skrip spesifik dari job lain tanpa menimpa seluruh blok script",
              "membuat status parent pipeline menunggu dan mencerminkan hasil kelulusan child pipeline"
            ],
            "a": 3,
            "explain": "strategy: depend berperan untuk membuat status parent pipeline menunggu dan mencerminkan hasil kelulusan child pipeline."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Monorepo Selective Trigger` pada topik Dynamic Child Pipelines & Monorepo di GitLab?",
            "options": [
              "hanya memicu child pipeline layanan yang direktorinya berubah pada MR",
              "mewarisi dan menimpa konfigurasi dari hidden job (berawalan titik seperti .base_test)",
              "berkas konfigurasi daemon Runner untuk mengatur konkurensi, cache S3, dan batas memori",
              "membuat Merge Request baru beserta label dan reviewer langsung dari terminal"
            ],
            "a": 0,
            "explain": "Monorepo Selective Trigger berperan untuk hanya memicu child pipeline layanan yang direktorinya berubah pada MR."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Forwarding Pipeline Variables` pada topik Dynamic Child Pipelines & Monorepo di GitLab?",
            "options": [
              "menampilkan temuan kerentanan baru tepat di halaman MR sebelum kode di-merge",
              "meneruskan parameter konfigurasi tertentu dari parent ke child pipeline secara eksplisit",
              "mengakses container layanan di dalam skrip uji menggunakan nama host seperti postgres atau redis",
              "menolak push di sisi server bila pesan commit melanggar regex atau nama file terlarang"
            ],
            "a": 1,
            "explain": "Forwarding Pipeline Variables berperan untuk meneruskan parameter konfigurasi tertentu dari parent ke child pipeline secara eksplisit."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Downstream Status Bridge` pada topik Dynamic Child Pipelines & Monorepo di GitLab?",
            "options": [
              "membuat bagian kepemilikan terpisah ([Frontend], [Infra]) dengan jumlah approval independen",
              "menyediakan konteks kubectl siap pakai otomatis di dalam job GitLab CI",
              "memantau status pipeline lintas repositori langsung pada satu tampilan graf",
              "membuat status parent pipeline menunggu dan mencerminkan hasil kelulusan child pipeline"
            ],
            "a": 2,
            "explain": "Downstream Status Bridge berperan untuk memantau status pipeline lintas repositori langsung pada satu tampilan graf."
          }
        ]
      },
      {
        "id": "gitlab-20",
        "level": "Menengah",
        "title": "Terraform State & IaC di GitLab",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada GitLab (Terraform State & IaC di GitLab), perintah atau konsep yang berfungsi untuk menyimpan dan mengunci berkas terraform.tfstate terenkripsi langsung di dalam proyek GitLab adalah",
            "options": [
              "Release Evidence Snapshot",
              "GitLab Managed Terraform State",
              "Semantic Component Versioning",
              "Issue Weights"
            ],
            "a": 1,
            "explain": "GitLab Managed Terraform State digunakan untuk menyimpan dan mengunci berkas terraform.tfstate terenkripsi langsung di dalam proyek GitLab."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Terraform State & IaC di GitLab), perintah atau konsep yang berfungsi untuk menampilkan ringkasan perubahan infrastruktur (add/change/destroy) langsung di halaman Merge Request adalah",
            "options": [
              "Iterations & Burndown Charts",
              "Interactive Web Terminal",
              "Terraform MR Plan Widget",
              "Merge Trains + Approval Rules"
            ],
            "a": 2,
            "explain": "Terraform MR Plan Widget digunakan untuk menampilkan ringkasan perubahan infrastruktur (add/change/destroy) langsung di halaman Merge Request."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Terraform State & IaC di GitLab), perintah atau konsep yang berfungsi untuk mencegah dua pipeline menjalankan terraform apply secara bersamaan yang dapat merusak state adalah",
            "options": [
              ".gitlab-ci.yml + DAG needs + Cache",
              "Merge Request (MR)",
              "before_script / after_script",
              "State Locking Otomatis"
            ],
            "a": 3,
            "explain": "State Locking Otomatis digunakan untuk mencegah dua pipeline menjalankan terraform apply secara bersamaan yang dapat merusak state."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Terraform State & IaC di GitLab), perintah atau konsep yang berfungsi untuk mengautentikasi job GitLab CI ke AWS/GCP/Vault memakai JWT OIDC tanpa static credentials adalah",
            "options": [
              "ID Token OIDC (id_tokens:)",
              "script:",
              "Protected Variables",
              "cache:key:files"
            ],
            "a": 0,
            "explain": "ID Token OIDC (id_tokens:) digunakan untuk mengautentikasi job GitLab CI ke AWS/GCP/Vault memakai JWT OIDC tanpa static credentials."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Terraform State & IaC di GitLab), perintah atau konsep yang berfungsi untuk menggunakan komponen resmi terstandar untuk validate, plan, dan apply di pipeline adalah",
            "options": [
              "cache: key & paths",
              "OpenTofu / Terraform Component",
              "workflow: rules",
              "GitLab Container Registry"
            ],
            "a": 1,
            "explain": "OpenTofu / Terraform Component digunakan untuk menggunakan komponen resmi terstandar untuk validate, plan, dan apply di pipeline."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `GitLab Managed Terraform State` pada topik Terraform State & IaC di GitLab di GitLab?",
            "options": [
              "membuat Pod sementara otomatis di klaster Kubernetes untuk setiap job CI lalu menghapusnya",
              "menyimpan dan mengunci berkas terraform.tfstate terenkripsi langsung di dalam proyek GitLab",
              "menguji keamanan aplikasi yang sedang berjalan (Review App) terhadap serangan HTTP nyata",
              "menyalakan container database sementara yang langsung terhubung ke jaringan job pengujian"
            ],
            "a": 1,
            "explain": "GitLab Managed Terraform State berperan untuk menyimpan dan mengunci berkas terraform.tfstate terenkripsi langsung di dalam proyek GitLab."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Terraform MR Plan Widget` pada topik Terraform State & IaC di GitLab di GitLab?",
            "options": [
              "perintah garis miring di komentar Issue/MR untuk mengubah status dan label tanpa klik UI",
              "membatasi pembuatan tag rilis v* hanya bagi Maintainer atau pipeline rilis resmi",
              "menampilkan ringkasan perubahan infrastruktur (add/change/destroy) langsung di halaman Merge Request",
              "memindai kerentanan image yang sedang berjalan aktif di dalam klaster produksi"
            ],
            "a": 2,
            "explain": "Terraform MR Plan Widget berperan untuk menampilkan ringkasan perubahan infrastruktur (add/change/destroy) langsung di halaman Merge Request."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `State Locking Otomatis` pada topik Terraform State & IaC di GitLab di GitLab?",
            "options": [
              "menyelaraskan manifest repositori GitLab otomatis ke klaster Kubernetes secara deklaratif",
              "mengukur Deployment Frequency, Lead Time, Change Failure Rate, dan MTTR tim secara otomatis",
              "menampilkan ringkasan perubahan infrastruktur (add/change/destroy) langsung di halaman Merge Request",
              "mencegah dua pipeline menjalankan terraform apply secara bersamaan yang dapat merusak state"
            ],
            "a": 3,
            "explain": "State Locking Otomatis berperan untuk mencegah dua pipeline menjalankan terraform apply secara bersamaan yang dapat merusak state."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `ID Token OIDC (id_tokens:)` pada topik Terraform State & IaC di GitLab di GitLab?",
            "options": [
              "mengautentikasi job GitLab CI ke AWS/GCP/Vault memakai JWT OIDC tanpa static credentials",
              "menyimpan dan mengunci berkas terraform.tfstate terenkripsi langsung di dalam proyek GitLab",
              "menandatangani image di Container Registry GitLab agar hanya artefak terverifikasi yang boleh di-deploy",
              "membagi ribuan unit/E2E test ke beberapa kontainer paralel memakai CI_NODE_INDEX dan CI_NODE_TOTAL"
            ],
            "a": 0,
            "explain": "ID Token OIDC (id_tokens:) berperan untuk mengautentikasi job GitLab CI ke AWS/GCP/Vault memakai JWT OIDC tanpa static credentials."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `OpenTofu / Terraform Component` pada topik Terraform State & IaC di GitLab di GitLab?",
            "options": [
              "menggunakan image runner ringan yang sudah berisi tool uji agar waktu pull image minimal",
              "menggunakan komponen resmi terstandar untuk validate, plan, dan apply di pipeline",
              "token khusus tingkat proyek dengan cakupan minimal untuk skrip otomasi tanpa terikat akun pribadi",
              "mengarahkan sebagian kecil trafik ke Pod Canary melalui konfigurasi Ingress di pipeline"
            ],
            "a": 1,
            "explain": "OpenTofu / Terraform Component berperan untuk menggunakan komponen resmi terstandar untuk validate, plan, dan apply di pipeline."
          }
        ]
      },
      {
        "id": "gitlab-21",
        "level": "Advance",
        "title": "Keamanan CI_JOB_TOKEN & Supply Chain",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada GitLab (Keamanan CI_JOB_TOKEN & Supply Chain), perintah atau konsep yang berfungsi untuk membatasi secara ketat proyek mana saja yang boleh diakses menggunakan token job sementara adalah",
            "options": [
              "CI_JOB_TOKEN Allowlist",
              "Single DevSecOps Platform",
              "image:",
              "Squash Commits on Merge"
            ],
            "a": 0,
            "explain": "CI_JOB_TOKEN Allowlist digunakan untuk membatasi secara ketat proyek mana saja yang boleh diakses menggunakan token job sementara."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Keamanan CI_JOB_TOKEN & Supply Chain), perintah atau konsep yang berfungsi untuk mengambil rahasia dinamis berumur menit dari HashiCorp Vault berdasarkan klaim JWT pipeline adalah",
            "options": [
              "Resolve Threads Requirement",
              "OIDC + Vault Integration",
              "artifacts: paths",
              "rules: changes"
            ],
            "a": 1,
            "explain": "OIDC + Vault Integration digunakan untuk mengambil rahasia dinamis berumur menit dari HashiCorp Vault berdasarkan klaim JWT pipeline."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Keamanan CI_JOB_TOKEN & Supply Chain), perintah atau konsep yang berfungsi untuk menandatangani image di Container Registry GitLab agar hanya artefak terverifikasi yang boleh di-deploy adalah",
            "options": [
              "when: manual",
              "Parent-Child Pipelines",
              "Cosign & Attestation di CI",
              "environment: name & url"
            ],
            "a": 2,
            "explain": "Cosign & Attestation di CI digunakan untuk menandatangani image di Container Registry GitLab agar hanya artefak terverifikasi yang boleh di-deploy."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Keamanan CI_JOB_TOKEN & Supply Chain), perintah atau konsep yang berfungsi untuk memaksa seluruh proyek dalam grup menjalankan job audit keamanan wajib yang tak bisa dihapus developer adalah",
            "options": [
              "services: [docker:dind]",
              "artifacts: paths: [public]",
              "CI/CD Components",
              "Compliance Pipelines"
            ],
            "a": 3,
            "explain": "Compliance Pipelines digunakan untuk memaksa seluruh proyek dalam grup menjalankan job audit keamanan wajib yang tak bisa dihapus developer."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Keamanan CI_JOB_TOKEN & Supply Chain), perintah atau konsep yang berfungsi untuk mengirim catatan perubahan izin, variabel, dan pengaturan proyek ke sistem SIEM perusahaan adalah",
            "options": [
              "Audit Events Streaming",
              "!reference Tags",
              "Distributed Runner Cache (S3/MinIO)",
              "glab ci view"
            ],
            "a": 0,
            "explain": "Audit Events Streaming digunakan untuk mengirim catatan perubahan izin, variabel, dan pengaturan proyek ke sistem SIEM perusahaan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `CI_JOB_TOKEN Allowlist` pada topik Keamanan CI_JOB_TOKEN & Supply Chain di GitLab?",
            "options": [
              "membatasi secara ketat proyek mana saja yang boleh diakses menggunakan token job sementara",
              "mencegah dua pipeline men-deploy ke lingkungan produksi yang sama secara bersamaan (anti race condition)",
              "memantau status pipeline lintas repositori langsung pada satu tampilan graf",
              "mengambil rahasia dinamis berumur menit dari HashiCorp Vault berdasarkan klaim JWT pipeline"
            ],
            "a": 0,
            "explain": "CI_JOB_TOKEN Allowlist berperan untuk membatasi secara ketat proyek mana saja yang boleh diakses menggunakan token job sementara."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `OIDC + Vault Integration` pada topik Keamanan CI_JOB_TOKEN & Supply Chain di GitLab?",
            "options": [
              "membatasi secara ketat proyek mana saja yang boleh diakses menggunakan token job sementara",
              "mengambil rahasia dinamis berumur menit dari HashiCorp Vault berdasarkan klaim JWT pipeline",
              "mengizinkan pipeline lama dibatalkan otomatis ketika commit baru masuk ke cabang yang sama",
              "memindahkan artefak, LFS, dan unggahan ke S3/GCS agar node aplikasi GitLab tetap stateless"
            ],
            "a": 1,
            "explain": "OIDC + Vault Integration berperan untuk mengambil rahasia dinamis berumur menit dari HashiCorp Vault berdasarkan klaim JWT pipeline."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Cosign & Attestation di CI` pada topik Keamanan CI_JOB_TOKEN & Supply Chain di GitLab?",
            "options": [
              "mereplikasi repositori dan registri ke lokasi geografis lain untuk mempercepat clone tim global dan DR",
              "menggulirkan versi baru secara bertahap dengan pemeriksaan kesehatan di tiap tahap",
              "menandatangani image di Container Registry GitLab agar hanya artefak terverifikasi yang boleh di-deploy",
              "persentase deployment yang memicu insiden atau memerlukan rollback darurat"
            ],
            "a": 2,
            "explain": "Cosign & Attestation di CI berperan untuk menandatangani image di Container Registry GitLab agar hanya artefak terverifikasi yang boleh di-deploy."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Compliance Pipelines` pada topik Keamanan CI_JOB_TOKEN & Supply Chain di GitLab?",
            "options": [
              "metrik DORA yang melacak seberapa cepat commit berpindah menjadi rilis produksi",
              "menegakkan pemindaian wajib lintas ratusan proyek dari satu repositori kebijakan keamanan",
              "mengaktifkan jejak perintah shell rinci untuk diagnosa darurat (jangan diaktifkan dengan rahasia terbuka)",
              "memaksa seluruh proyek dalam grup menjalankan job audit keamanan wajib yang tak bisa dihapus developer"
            ],
            "a": 3,
            "explain": "Compliance Pipelines berperan untuk memaksa seluruh proyek dalam grup menjalankan job audit keamanan wajib yang tak bisa dihapus developer."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Audit Events Streaming` pada topik Keamanan CI_JOB_TOKEN & Supply Chain di GitLab?",
            "options": [
              "mengirim catatan perubahan izin, variabel, dan pengaturan proyek ke sistem SIEM perusahaan",
              "membatasi visibilitas tiket laporan kerentanan keamanan hanya bagi anggota proyek berwenang",
              "membatasi akses repositori sensitif hanya dari jaringan kantor atau VPN perusahaan",
              "mengintegrasikan keamanan DevSecOps dan distribusi image dalam satu platform utuh"
            ],
            "a": 0,
            "explain": "Audit Events Streaming berperan untuk mengirim catatan perubahan izin, variabel, dan pengaturan proyek ke sistem SIEM perusahaan."
          }
        ]
      },
      {
        "id": "gitlab-22",
        "level": "Advance",
        "title": "Optimasi Performa Pipeline Skala Besar",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada GitLab (Optimasi Performa Pipeline Skala Besar), perintah atau konsep yang berfungsi untuk membangun image Docker di runner Kubernetes secara aman tanpa memerlukan mode privileged DinD adalah",
            "options": [
              "Directed Acyclic Graph (DAG)",
              "Cleanup Policy Registry",
              "Job bernama pages",
              "Kaniko / Buildah Rootless"
            ],
            "a": 3,
            "explain": "Kaniko / Buildah Rootless digunakan untuk membangun image Docker di runner Kubernetes secara aman tanpa memerlukan mode privileged DinD."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Optimasi Performa Pipeline Skala Besar), perintah atau konsep yang berfungsi untuk menyimpan layer build Docker di Container Registry GitLab agar rebuild hanya memakan detik adalah",
            "options": [
              "BuildKit Registry Cache",
              "Deploy Freeze",
              "extends:",
              "config.toml Runner"
            ],
            "a": 0,
            "explain": "BuildKit Registry Cache digunakan untuk menyimpan layer build Docker di Container Registry GitLab agar rebuild hanya memakan detik."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Optimasi Performa Pipeline Skala Besar), perintah atau konsep yang berfungsi untuk mengizinkan pipeline lama dibatalkan otomatis ketika commit baru masuk ke cabang yang sama adalah",
            "options": [
              "Runner Tags",
              "interruptible: true",
              "Merge Request Security Widget",
              "Service Hostname Alias"
            ],
            "a": 1,
            "explain": "interruptible: true digunakan untuk mengizinkan pipeline lama dibatalkan otomatis ketika commit baru masuk ke cabang yang sama."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Optimasi Performa Pipeline Skala Besar), perintah atau konsep yang berfungsi untuk menggunakan image runner ringan yang sudah berisi tool uji agar waktu pull image minimal adalah",
            "options": [
              "services: [postgres:16]",
              "CODEOWNERS Sections",
              "Slim Alpine CI Images",
              "Kube Context Injection"
            ],
            "a": 2,
            "explain": "Slim Alpine CI Images digunakan untuk menggunakan image runner ringan yang sudah berisi tool uji agar waktu pull image minimal."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Optimasi Performa Pipeline Skala Besar), perintah atau konsep yang berfungsi untuk membagi ribuan unit/E2E test ke beberapa kontainer paralel memakai CI_NODE_INDEX dan CI_NODE_TOTAL adalah",
            "options": [
              "Operational Container Scanning",
              "trigger: include: artifact",
              "State Locking Otomatis",
              "Parallel Test Sharding"
            ],
            "a": 3,
            "explain": "Parallel Test Sharding digunakan untuk membagi ribuan unit/E2E test ke beberapa kontainer paralel memakai CI_NODE_INDEX dan CI_NODE_TOTAL."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Kaniko / Buildah Rootless` pada topik Optimasi Performa Pipeline Skala Besar di GitLab?",
            "options": [
              "merancang query terstruktur untuk menarik metrik MR, pipeline, dan Issue secara efisien",
              "mengukur waktu yang dihabiskan dari pembuatan Issue hingga kode selesai di-deploy ke produksi",
              "menyediakan template proyek standar lengkap dengan linting, tes, dan security scan siap pakai",
              "membangun image Docker di runner Kubernetes secara aman tanpa memerlukan mode privileged DinD"
            ],
            "a": 3,
            "explain": "Kaniko / Buildah Rootless berperan untuk membangun image Docker di runner Kubernetes secara aman tanpa memerlukan mode privileged DinD."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `BuildKit Registry Cache` pada topik Optimasi Performa Pipeline Skala Besar di GitLab?",
            "options": [
              "menyimpan layer build Docker di Container Registry GitLab agar rebuild hanya memakan detik",
              "merilis versi komponen CI teruji sehingga tim proyek dapat meng-upgrade secara aman",
              "memberi bobot estimasi kompleksitas pada tiap tiket untuk perencanaan kapasitas tim",
              "menyelaraskan keanggotaan grup dan hak akses proyek GitLab otomatis dari direktori identitas perusahaan"
            ],
            "a": 0,
            "explain": "BuildKit Registry Cache berperan untuk menyimpan layer build Docker di Container Registry GitLab agar rebuild hanya memakan detik."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `interruptible: true` pada topik Optimasi Performa Pipeline Skala Besar di GitLab?",
            "options": [
              "menghubungkan sesi debug singkat ke job runner yang sedang berjalan bila diizinkan admin",
              "mengizinkan pipeline lama dibatalkan otomatis ketika commit baru masuk ke cabang yang sama",
              "menjaga cabang utama selalu hijau meski banyak tim menggabungkan MR bersamaan",
              "pilihan menjalankan GitLab di server internal sendiri atau memakai layanan SaaS terkelola"
            ],
            "a": 1,
            "explain": "interruptible: true berperan untuk mengizinkan pipeline lama dibatalkan otomatis ketika commit baru masuk ke cabang yang sama."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Slim Alpine CI Images` pada topik Optimasi Performa Pipeline Skala Besar di GitLab?",
            "options": [
              "istilah GitLab untuk usulan penggabungan cabang lengkap dengan code review dan status pipeline",
              "menjalankan persiapan sebelum script utama dan pembersihan setelahnya",
              "menggunakan image runner ringan yang sudah berisi tool uji agar waktu pull image minimal",
              "menyembunyikan nilai rahasia secara otomatis di log keluaran job GitLab CI"
            ],
            "a": 2,
            "explain": "Slim Alpine CI Images berperan untuk menggunakan image runner ringan yang sudah berisi tool uji agar waktu pull image minimal."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Parallel Test Sharding` pada topik Optimasi Performa Pipeline Skala Besar di GitLab?",
            "options": [
              "variabel rahasia yang hanya dikirim ke pipeline pada cabang atau tag berstatus Protected",
              "menghitung kunci cache dari hash lockfile sehingga cache otomatis segar saat dependensi berubah",
              "mengizinkan job non-kritis gagal dengan tanda peringatan kuning tanpa menghentikan pipeline",
              "membagi ribuan unit/E2E test ke beberapa kontainer paralel memakai CI_NODE_INDEX dan CI_NODE_TOTAL"
            ],
            "a": 3,
            "explain": "Parallel Test Sharding berperan untuk membagi ribuan unit/E2E test ke beberapa kontainer paralel memakai CI_NODE_INDEX dan CI_NODE_TOTAL."
          }
        ]
      },
      {
        "id": "gitlab-23",
        "level": "Advance",
        "title": "Self-Managed GitLab: Backup & Upgrade",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada GitLab (Self-Managed GitLab: Backup & Upgrade), perintah atau konsep yang berfungsi untuk membuat cadangan lengkap repositori, database PostgreSQL, dan artefak pada instalasi self-managed adalah",
            "options": [
              "Dependency & Container Scanning",
              "Quick Actions (/assign, /label)",
              "gitlab-backup create",
              "Protected Tags"
            ],
            "a": 2,
            "explain": "gitlab-backup create digunakan untuk membuat cadangan lengkap repositori, database PostgreSQL, dan artefak pada instalasi self-managed."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Self-Managed GitLab: Backup & Upgrade), perintah atau konsep yang berfungsi untuk menyimpan kunci enkripsi terpisah dari arsip backup agar variabel CI dan 2FA dapat dipulihkan adalah",
            "options": [
              "Protected Branches",
              "Flux Integration GitOps",
              "DORA Metrics",
              "Backup gitlab-secrets.json"
            ],
            "a": 3,
            "explain": "Backup gitlab-secrets.json digunakan untuk menyimpan kunci enkripsi terpisah dari arsip backup agar variabel CI dan 2FA dapat dipulihkan."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Self-Managed GitLab: Backup & Upgrade), perintah atau konsep yang berfungsi untuk mengikuti urutan versi minor wajib saat memperbarui GitLab agar migrasi latar belakang tuntas mulus adalah",
            "options": [
              "Zero-Downtime Upgrade Path",
              "Deployment Rollback UI",
              "GitLab Managed Terraform State",
              "Cosign & Attestation di CI"
            ],
            "a": 0,
            "explain": "Zero-Downtime Upgrade Path digunakan untuk mengikuti urutan versi minor wajib saat memperbarui GitLab agar migrasi latar belakang tuntas mulus."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Self-Managed GitLab: Backup & Upgrade), perintah atau konsep yang berfungsi untuk mereplikasi repositori dan registri ke lokasi geografis lain untuk mempercepat clone tim global dan DR adalah",
            "options": [
              "OIDC + Vault Integration",
              "Geo Replication",
              "Slim Alpine CI Images",
              "Project Access Token"
            ],
            "a": 1,
            "explain": "Geo Replication digunakan untuk mereplikasi repositori dan registri ke lokasi geografis lain untuk mempercepat clone tim global dan DR."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Self-Managed GitLab: Backup & Upgrade), perintah atau konsep yang berfungsi untuk memindahkan artefak, LFS, dan unggahan ke S3/GCS agar node aplikasi GitLab tetap stateless adalah",
            "options": [
              "Auto-Rollback on Alert",
              "Pipeline Duration Analytics",
              "Object Storage Offloading",
              "Scoped Labels (priority::high)"
            ],
            "a": 2,
            "explain": "Object Storage Offloading digunakan untuk memindahkan artefak, LFS, dan unggahan ke S3/GCS agar node aplikasi GitLab tetap stateless."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `gitlab-backup create` pada topik Self-Managed GitLab: Backup & Upgrade di GitLab?",
            "options": [
              "memisahkan runner produksi dari runner pengembangan demi batas keamanan ketat",
              "mengorganisasi banyak proyek dan pewarisan izin akses secara hierarkis dalam perusahaan",
              "membuat cadangan lengkap repositori, database PostgreSQL, dan artefak pada instalasi self-managed",
              "daftar perintah shell wajib yang dieksekusi di dalam job GitLab CI"
            ],
            "a": 2,
            "explain": "gitlab-backup create berperan untuk membuat cadangan lengkap repositori, database PostgreSQL, dan artefak pada instalasi self-managed."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Backup gitlab-secrets.json` pada topik Self-Managed GitLab: Backup & Upgrade di GitLab?",
            "options": [
              "menetapkan container Docker dasar tempat skrip job dieksekusi oleh Runner",
              "menggabungkan seluruh commit kecil pada cabang MR menjadi satu commit bersih di cabang target",
              "menyimpan folder dependensi (seperti node_modules) antar pipeline guna mempercepat instalasi",
              "menyimpan kunci enkripsi terpisah dari arsip backup agar variabel CI dan 2FA dapat dipulihkan"
            ],
            "a": 3,
            "explain": "Backup gitlab-secrets.json berperan untuk menyimpan kunci enkripsi terpisah dari arsip backup agar variabel CI dan 2FA dapat dipulihkan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Zero-Downtime Upgrade Path` pada topik Self-Managed GitLab: Backup & Upgrade di GitLab?",
            "options": [
              "mengikuti urutan versi minor wajib saat memperbarui GitLab agar migrasi latar belakang tuntas mulus",
              "menyimpan hasil build atau laporan uji dari satu job agar diteruskan ke stage berikutnya dan dapat diunduh",
              "hanya menjalankan job tertentu apabila berkas di direktori terkait mengalami modifikasi",
              "memicu pipeline pada repositori hilir otomatis setelah pustaka inti selesai dirilis"
            ],
            "a": 0,
            "explain": "Zero-Downtime Upgrade Path berperan untuk mengikuti urutan versi minor wajib saat memperbarui GitLab agar migrasi latar belakang tuntas mulus."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Geo Replication` pada topik Self-Managed GitLab: Backup & Upgrade di GitLab?",
            "options": [
              "memecah pipeline monorepo besar menjadi sub-pipeline independen per layanan",
              "mereplikasi repositori dan registri ke lokasi geografis lain untuk mempercepat clone tim global dan DR",
              "mencatat riwayat deployment per lingkungan (staging/production) beserta tombol buka situs",
              "membatasi akses situs dokumentasi internal hanya bagi anggota proyek yang login GitLab"
            ],
            "a": 1,
            "explain": "Geo Replication berperan untuk mereplikasi repositori dan registri ke lokasi geografis lain untuk mempercepat clone tim global dan DR."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Object Storage Offloading` pada topik Self-Managed GitLab: Backup & Upgrade di GitLab?",
            "options": [
              "direktori wajib tempat hasil build statis diletakkan agar terbit di GitLab Pages",
              "unit konfigurasi pipeline modern terversi yang dibagikan lewat CI/CD Catalog organisasi",
              "memindahkan artefak, LFS, dan unggahan ke S3/GCS agar node aplikasi GitLab tetap stateless",
              "memindai commit pada MR untuk mencegah API key atau private key masuk ke repositori"
            ],
            "a": 2,
            "explain": "Object Storage Offloading berperan untuk memindahkan artefak, LFS, dan unggahan ke S3/GCS agar node aplikasi GitLab tetap stateless."
          }
        ]
      },
      {
        "id": "gitlab-24",
        "level": "Advance",
        "title": "GitLab API, Webhooks & Automasi Bot",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada GitLab (GitLab API, Webhooks & Automasi Bot), perintah atau konsep yang berfungsi untuk token khusus tingkat proyek dengan cakupan minimal untuk skrip otomasi tanpa terikat akun pribadi adalah",
            "options": [
              "Forwarding Pipeline Variables",
              "Project Access Token",
              "CI_JOB_TOKEN Allowlist",
              "interruptible: true"
            ],
            "a": 1,
            "explain": "Project Access Token digunakan untuk token khusus tingkat proyek dengan cakupan minimal untuk skrip otomasi tanpa terikat akun pribadi."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (GitLab API, Webhooks & Automasi Bot), perintah atau konsep yang berfungsi untuk mengotomatiskan pelabelan, pengingat MR lama, dan penugasan reviewer berdasarkan kebijakan YAML adalah",
            "options": [
              "BuildKit Registry Cache",
              "Geo Replication",
              "GitLab Triage Bot",
              "Incremental Rollout (10%→50%→100%)"
            ],
            "a": 2,
            "explain": "GitLab Triage Bot digunakan untuk mengotomatiskan pelabelan, pengingat MR lama, dan penugasan reviewer berdasarkan kebijakan YAML."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (GitLab API, Webhooks & Automasi Bot), perintah atau konsep yang berfungsi untuk mengirim notifikasi event MR, pipeline, dan rilis ke layanan internal dengan X-Gitlab-Token adalah",
            "options": [
              "Scheduled Pipelines",
              "Lead Time for Changes",
              "Centralized Security Policy",
              "System & Project Webhooks"
            ],
            "a": 3,
            "explain": "System & Project Webhooks digunakan untuk mengirim notifikasi event MR, pipeline, dan rilis ke layanan internal dengan X-Gitlab-Token."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (GitLab API, Webhooks & Automasi Bot), perintah atau konsep yang berfungsi untuk merancang query terstruktur untuk menarik metrik MR, pipeline, dan Issue secara efisien adalah",
            "options": [
              "GraphQL Explorer GitLab",
              "Golden Path Templates",
              "Confidential Issues",
              "IP Allowlist Group"
            ],
            "a": 0,
            "explain": "GraphQL Explorer GitLab digunakan untuk merancang query terstruktur untuk menarik metrik MR, pipeline, dan Issue secara efisien."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (GitLab API, Webhooks & Automasi Bot), perintah atau konsep yang berfungsi untuk menjalankan pipeline terjadwal malam hari untuk nightly build, backup, atau pemindaian CVE rutin adalah",
            "options": [
              "SAML / OIDC Group Sync",
              "Scheduled Pipelines",
              "OIDC + Protected Env + Resource Group",
              "GitLab Runner"
            ],
            "a": 1,
            "explain": "Scheduled Pipelines digunakan untuk menjalankan pipeline terjadwal malam hari untuk nightly build, backup, atau pemindaian CVE rutin."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Project Access Token` pada topik GitLab API, Webhooks & Automasi Bot di GitLab?",
            "options": [
              "mengontrol secara presisi kapan job dijalankan, dilewati, atau butuh klik manual",
              "token khusus tingkat proyek dengan cakupan minimal untuk skrip otomasi tanpa terikat akun pribadi",
              "melewati pengunduhan artefak besar bila job hilir hanya butuh status kelulusan job hulu",
              "menjalankan layanan container pendamping (seperti Docker-in-Docker atau Postgres) selama job berjalan"
            ],
            "a": 1,
            "explain": "Project Access Token berperan untuk token khusus tingkat proyek dengan cakupan minimal untuk skrip otomasi tanpa terikat akun pribadi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `GitLab Triage Bot` pada topik GitLab API, Webhooks & Automasi Bot di GitLab?",
            "options": [
              "menghapus tag image lama secara terjadwal sembari mempertahankan tag rilis produksi",
              "nama job khusus di .gitlab-ci.yml yang otomatis memublikasikan isi folder public/ ke GitLab Pages",
              "mengotomatiskan pelabelan, pengingat MR lama, dan penugasan reviewer berdasarkan kebijakan YAML",
              "mengambil potongan skrip spesifik dari job lain tanpa menimpa seluruh blok script"
            ],
            "a": 2,
            "explain": "GitLab Triage Bot berperan untuk mengotomatiskan pelabelan, pengingat MR lama, dan penugasan reviewer berdasarkan kebijakan YAML."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `System & Project Webhooks` pada topik GitLab API, Webhooks & Automasi Bot di GitLab?",
            "options": [
              "mewarisi dan menimpa konfigurasi dari hidden job (berawalan titik seperti .base_test)",
              "berkas konfigurasi daemon Runner untuk mengatur konkurensi, cache S3, dan batas memori",
              "membuat Merge Request baru beserta label dan reviewer langsung dari terminal",
              "mengirim notifikasi event MR, pipeline, dan rilis ke layanan internal dengan X-Gitlab-Token"
            ],
            "a": 3,
            "explain": "System & Project Webhooks berperan untuk mengirim notifikasi event MR, pipeline, dan rilis ke layanan internal dengan X-Gitlab-Token."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `GraphQL Explorer GitLab` pada topik GitLab API, Webhooks & Automasi Bot di GitLab?",
            "options": [
              "merancang query terstruktur untuk menarik metrik MR, pipeline, dan Issue secara efisien",
              "menampilkan temuan kerentanan baru tepat di halaman MR sebelum kode di-merge",
              "mengakses container layanan di dalam skrip uji menggunakan nama host seperti postgres atau redis",
              "menolak push di sisi server bila pesan commit melanggar regex atau nama file terlarang"
            ],
            "a": 0,
            "explain": "GraphQL Explorer GitLab berperan untuk merancang query terstruktur untuk menarik metrik MR, pipeline, dan Issue secara efisien."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Scheduled Pipelines` pada topik GitLab API, Webhooks & Automasi Bot di GitLab?",
            "options": [
              "membuat bagian kepemilikan terpisah ([Frontend], [Infra]) dengan jumlah approval independen",
              "menjalankan pipeline terjadwal malam hari untuk nightly build, backup, atau pemindaian CVE rutin",
              "menyediakan konteks kubectl siap pakai otomatis di dalam job GitLab CI",
              "membuat status parent pipeline menunggu dan mencerminkan hasil kelulusan child pipeline"
            ],
            "a": 1,
            "explain": "Scheduled Pipelines berperan untuk menjalankan pipeline terjadwal malam hari untuk nightly build, backup, atau pemindaian CVE rutin."
          }
        ]
      },
      {
        "id": "gitlab-25",
        "level": "Advance",
        "title": "Strategi Release Progressive di GitLab",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada GitLab (Strategi Release Progressive di GitLab), perintah atau konsep yang berfungsi untuk menggulirkan versi baru secara bertahap dengan pemeriksaan kesehatan di tiap tahap adalah",
            "options": [
              "Incremental Rollout (10%→50%→100%)",
              "Release Evidence Snapshot",
              "Semantic Component Versioning",
              "Issue Weights"
            ],
            "a": 0,
            "explain": "Incremental Rollout (10%→50%→100%) digunakan untuk menggulirkan versi baru secara bertahap dengan pemeriksaan kesehatan di tiap tahap."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Strategi Release Progressive di GitLab), perintah atau konsep yang berfungsi untuk mengembalikan lingkungan produksi otomatis saat metrik error Prometheus melampaui ambang batas adalah",
            "options": [
              "Iterations & Burndown Charts",
              "Auto-Rollback on Alert",
              "Interactive Web Terminal",
              "Merge Trains + Approval Rules"
            ],
            "a": 1,
            "explain": "Auto-Rollback on Alert digunakan untuk mengembalikan lingkungan produksi otomatis saat metrik error Prometheus melampaui ambang batas."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Strategi Release Progressive di GitLab), perintah atau konsep yang berfungsi untuk mengarahkan sebagian kecil trafik ke Pod Canary melalui konfigurasi Ingress di pipeline adalah",
            "options": [
              ".gitlab-ci.yml + DAG needs + Cache",
              "Merge Request (MR)",
              "Canary Ingress Annotations",
              "before_script / after_script"
            ],
            "a": 2,
            "explain": "Canary Ingress Annotations digunakan untuk mengarahkan sebagian kecil trafik ke Pod Canary melalui konfigurasi Ingress di pipeline."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Strategi Release Progressive di GitLab), perintah atau konsep yang berfungsi untuk menjalankan smoke test otomatis terhadap URL produksi segera setelah rollout selesai adalah",
            "options": [
              "script:",
              "Protected Variables",
              "cache:key:files",
              "Post-Deploy Verification Job"
            ],
            "a": 3,
            "explain": "Post-Deploy Verification Job digunakan untuk menjalankan smoke test otomatis terhadap URL produksi segera setelah rollout selesai."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Strategi Release Progressive di GitLab), perintah atau konsep yang berfungsi untuk merekam daftar isu, artefak, dan hasil tes saat rilis dibuat untuk kebutuhan audit kepatuhan adalah",
            "options": [
              "Release Evidence Snapshot",
              "cache: key & paths",
              "workflow: rules",
              "GitLab Container Registry"
            ],
            "a": 0,
            "explain": "Release Evidence Snapshot digunakan untuk merekam daftar isu, artefak, dan hasil tes saat rilis dibuat untuk kebutuhan audit kepatuhan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Incremental Rollout (10%→50%→100%)` pada topik Strategi Release Progressive di GitLab di GitLab?",
            "options": [
              "menggulirkan versi baru secara bertahap dengan pemeriksaan kesehatan di tiap tahap",
              "membuat Pod sementara otomatis di klaster Kubernetes untuk setiap job CI lalu menghapusnya",
              "menguji keamanan aplikasi yang sedang berjalan (Review App) terhadap serangan HTTP nyata",
              "menyalakan container database sementara yang langsung terhubung ke jaringan job pengujian"
            ],
            "a": 0,
            "explain": "Incremental Rollout (10%→50%→100%) berperan untuk menggulirkan versi baru secara bertahap dengan pemeriksaan kesehatan di tiap tahap."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Auto-Rollback on Alert` pada topik Strategi Release Progressive di GitLab di GitLab?",
            "options": [
              "perintah garis miring di komentar Issue/MR untuk mengubah status dan label tanpa klik UI",
              "mengembalikan lingkungan produksi otomatis saat metrik error Prometheus melampaui ambang batas",
              "membatasi pembuatan tag rilis v* hanya bagi Maintainer atau pipeline rilis resmi",
              "memindai kerentanan image yang sedang berjalan aktif di dalam klaster produksi"
            ],
            "a": 1,
            "explain": "Auto-Rollback on Alert berperan untuk mengembalikan lingkungan produksi otomatis saat metrik error Prometheus melampaui ambang batas."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Canary Ingress Annotations` pada topik Strategi Release Progressive di GitLab di GitLab?",
            "options": [
              "menyelaraskan manifest repositori GitLab otomatis ke klaster Kubernetes secara deklaratif",
              "mengukur Deployment Frequency, Lead Time, Change Failure Rate, dan MTTR tim secara otomatis",
              "mengarahkan sebagian kecil trafik ke Pod Canary melalui konfigurasi Ingress di pipeline",
              "menampilkan ringkasan perubahan infrastruktur (add/change/destroy) langsung di halaman Merge Request"
            ],
            "a": 2,
            "explain": "Canary Ingress Annotations berperan untuk mengarahkan sebagian kecil trafik ke Pod Canary melalui konfigurasi Ingress di pipeline."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Post-Deploy Verification Job` pada topik Strategi Release Progressive di GitLab di GitLab?",
            "options": [
              "menyimpan dan mengunci berkas terraform.tfstate terenkripsi langsung di dalam proyek GitLab",
              "menandatangani image di Container Registry GitLab agar hanya artefak terverifikasi yang boleh di-deploy",
              "membagi ribuan unit/E2E test ke beberapa kontainer paralel memakai CI_NODE_INDEX dan CI_NODE_TOTAL",
              "menjalankan smoke test otomatis terhadap URL produksi segera setelah rollout selesai"
            ],
            "a": 3,
            "explain": "Post-Deploy Verification Job berperan untuk menjalankan smoke test otomatis terhadap URL produksi segera setelah rollout selesai."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Release Evidence Snapshot` pada topik Strategi Release Progressive di GitLab di GitLab?",
            "options": [
              "merekam daftar isu, artefak, dan hasil tes saat rilis dibuat untuk kebutuhan audit kepatuhan",
              "menggunakan image runner ringan yang sudah berisi tool uji agar waktu pull image minimal",
              "token khusus tingkat proyek dengan cakupan minimal untuk skrip otomasi tanpa terikat akun pribadi",
              "mengarahkan sebagian kecil trafik ke Pod Canary melalui konfigurasi Ingress di pipeline"
            ],
            "a": 0,
            "explain": "Release Evidence Snapshot berperan untuk merekam daftar isu, artefak, dan hasil tes saat rilis dibuat untuk kebutuhan audit kepatuhan."
          }
        ]
      },
      {
        "id": "gitlab-26",
        "level": "Advance",
        "title": "Value Stream & DORA Analytics",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada GitLab (Value Stream & DORA Analytics), perintah atau konsep yang berfungsi untuk mengukur waktu yang dihabiskan dari pembuatan Issue hingga kode selesai di-deploy ke produksi adalah",
            "options": [
              "Single DevSecOps Platform",
              "image:",
              "Squash Commits on Merge",
              "Value Stream Analytics"
            ],
            "a": 3,
            "explain": "Value Stream Analytics digunakan untuk mengukur waktu yang dihabiskan dari pembuatan Issue hingga kode selesai di-deploy ke produksi."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Value Stream & DORA Analytics), perintah atau konsep yang berfungsi untuk metrik DORA yang melacak seberapa cepat commit berpindah menjadi rilis produksi adalah",
            "options": [
              "Lead Time for Changes",
              "Resolve Threads Requirement",
              "artifacts: paths",
              "rules: changes"
            ],
            "a": 0,
            "explain": "Lead Time for Changes digunakan untuk metrik DORA yang melacak seberapa cepat commit berpindah menjadi rilis produksi."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Value Stream & DORA Analytics), perintah atau konsep yang berfungsi untuk persentase deployment yang memicu insiden atau memerlukan rollback darurat adalah",
            "options": [
              "when: manual",
              "Change Failure Rate",
              "Parent-Child Pipelines",
              "environment: name & url"
            ],
            "a": 1,
            "explain": "Change Failure Rate digunakan untuk persentase deployment yang memicu insiden atau memerlukan rollback darurat."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Value Stream & DORA Analytics), perintah atau konsep yang berfungsi untuk menemukan stage atau job terlama yang menjadi hambatan produktivitas tim adalah",
            "options": [
              "services: [docker:dind]",
              "artifacts: paths: [public]",
              "Pipeline Duration Analytics",
              "CI/CD Components"
            ],
            "a": 2,
            "explain": "Pipeline Duration Analytics digunakan untuk menemukan stage atau job terlama yang menjadi hambatan produktivitas tim."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Value Stream & DORA Analytics), perintah atau konsep yang berfungsi untuk memantau lamanya MR menunggu ulasan agar kolaborasi tim tetap gesit adalah",
            "options": [
              "!reference Tags",
              "Distributed Runner Cache (S3/MinIO)",
              "glab ci view",
              "Review Turnaround Tracking"
            ],
            "a": 3,
            "explain": "Review Turnaround Tracking digunakan untuk memantau lamanya MR menunggu ulasan agar kolaborasi tim tetap gesit."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Value Stream Analytics` pada topik Value Stream & DORA Analytics di GitLab?",
            "options": [
              "mencegah dua pipeline men-deploy ke lingkungan produksi yang sama secara bersamaan (anti race condition)",
              "memantau status pipeline lintas repositori langsung pada satu tampilan graf",
              "mengambil rahasia dinamis berumur menit dari HashiCorp Vault berdasarkan klaim JWT pipeline",
              "mengukur waktu yang dihabiskan dari pembuatan Issue hingga kode selesai di-deploy ke produksi"
            ],
            "a": 3,
            "explain": "Value Stream Analytics berperan untuk mengukur waktu yang dihabiskan dari pembuatan Issue hingga kode selesai di-deploy ke produksi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Lead Time for Changes` pada topik Value Stream & DORA Analytics di GitLab?",
            "options": [
              "metrik DORA yang melacak seberapa cepat commit berpindah menjadi rilis produksi",
              "membatasi secara ketat proyek mana saja yang boleh diakses menggunakan token job sementara",
              "mengizinkan pipeline lama dibatalkan otomatis ketika commit baru masuk ke cabang yang sama",
              "memindahkan artefak, LFS, dan unggahan ke S3/GCS agar node aplikasi GitLab tetap stateless"
            ],
            "a": 0,
            "explain": "Lead Time for Changes berperan untuk metrik DORA yang melacak seberapa cepat commit berpindah menjadi rilis produksi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Change Failure Rate` pada topik Value Stream & DORA Analytics di GitLab?",
            "options": [
              "mereplikasi repositori dan registri ke lokasi geografis lain untuk mempercepat clone tim global dan DR",
              "persentase deployment yang memicu insiden atau memerlukan rollback darurat",
              "menggulirkan versi baru secara bertahap dengan pemeriksaan kesehatan di tiap tahap",
              "memberi tahu tim secara proaktif saat template CI lama akan digantikan versi baru"
            ],
            "a": 1,
            "explain": "Change Failure Rate berperan untuk persentase deployment yang memicu insiden atau memerlukan rollback darurat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Pipeline Duration Analytics` pada topik Value Stream & DORA Analytics di GitLab?",
            "options": [
              "metrik DORA yang melacak seberapa cepat commit berpindah menjadi rilis produksi",
              "menegakkan pemindaian wajib lintas ratusan proyek dari satu repositori kebijakan keamanan",
              "menemukan stage atau job terlama yang menjadi hambatan produktivitas tim",
              "mengaktifkan jejak perintah shell rinci untuk diagnosa darurat (jangan diaktifkan dengan rahasia terbuka)"
            ],
            "a": 2,
            "explain": "Pipeline Duration Analytics berperan untuk menemukan stage atau job terlama yang menjadi hambatan produktivitas tim."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Review Turnaround Tracking` pada topik Value Stream & DORA Analytics di GitLab?",
            "options": [
              "membatasi visibilitas tiket laporan kerentanan keamanan hanya bagi anggota proyek berwenang",
              "membatasi akses repositori sensitif hanya dari jaringan kantor atau VPN perusahaan",
              "mengintegrasikan keamanan DevSecOps dan distribusi image dalam satu platform utuh",
              "memantau lamanya MR menunggu ulasan agar kolaborasi tim tetap gesit"
            ],
            "a": 3,
            "explain": "Review Turnaround Tracking berperan untuk memantau lamanya MR menunggu ulasan agar kolaborasi tim tetap gesit."
          }
        ]
      },
      {
        "id": "gitlab-27",
        "level": "Advance",
        "title": "Custom CI/CD Catalog & Standarisasi Organisasi",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada GitLab (Custom CI/CD Catalog & Standarisasi Organisasi), perintah atau konsep yang berfungsi untuk mendefinisikan parameter bertipe dan nilai default pada CI/CD Component agar mudah digunakan ulang adalah",
            "options": [
              "Directed Acyclic Graph (DAG)",
              "Cleanup Policy Registry",
              "spec: inputs",
              "Job bernama pages"
            ],
            "a": 2,
            "explain": "spec: inputs digunakan untuk mendefinisikan parameter bertipe dan nilai default pada CI/CD Component agar mudah digunakan ulang."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Custom CI/CD Catalog & Standarisasi Organisasi), perintah atau konsep yang berfungsi untuk merilis versi komponen CI teruji sehingga tim proyek dapat meng-upgrade secara aman adalah",
            "options": [
              "Deploy Freeze",
              "extends:",
              "config.toml Runner",
              "Semantic Component Versioning"
            ],
            "a": 3,
            "explain": "Semantic Component Versioning digunakan untuk merilis versi komponen CI teruji sehingga tim proyek dapat meng-upgrade secara aman."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Custom CI/CD Catalog & Standarisasi Organisasi), perintah atau konsep yang berfungsi untuk menyediakan template proyek standar lengkap dengan linting, tes, dan security scan siap pakai adalah",
            "options": [
              "Golden Path Templates",
              "Runner Tags",
              "Merge Request Security Widget",
              "Service Hostname Alias"
            ],
            "a": 0,
            "explain": "Golden Path Templates digunakan untuk menyediakan template proyek standar lengkap dengan linting, tes, dan security scan siap pakai."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Custom CI/CD Catalog & Standarisasi Organisasi), perintah atau konsep yang berfungsi untuk menegakkan pemindaian wajib lintas ratusan proyek dari satu repositori kebijakan keamanan adalah",
            "options": [
              "services: [postgres:16]",
              "Centralized Security Policy",
              "CODEOWNERS Sections",
              "Kube Context Injection"
            ],
            "a": 1,
            "explain": "Centralized Security Policy digunakan untuk menegakkan pemindaian wajib lintas ratusan proyek dari satu repositori kebijakan keamanan."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Custom CI/CD Catalog & Standarisasi Organisasi), perintah atau konsep yang berfungsi untuk memberi tahu tim secara proaktif saat template CI lama akan digantikan versi baru adalah",
            "options": [
              "Operational Container Scanning",
              "trigger: include: artifact",
              "Deprecation Warnings",
              "State Locking Otomatis"
            ],
            "a": 2,
            "explain": "Deprecation Warnings digunakan untuk memberi tahu tim secara proaktif saat template CI lama akan digantikan versi baru."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `spec: inputs` pada topik Custom CI/CD Catalog & Standarisasi Organisasi di GitLab?",
            "options": [
              "merancang query terstruktur untuk menarik metrik MR, pipeline, dan Issue secara efisien",
              "mengukur waktu yang dihabiskan dari pembuatan Issue hingga kode selesai di-deploy ke produksi",
              "mendefinisikan parameter bertipe dan nilai default pada CI/CD Component agar mudah digunakan ulang",
              "menyediakan template proyek standar lengkap dengan linting, tes, dan security scan siap pakai"
            ],
            "a": 2,
            "explain": "spec: inputs berperan untuk mendefinisikan parameter bertipe dan nilai default pada CI/CD Component agar mudah digunakan ulang."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Semantic Component Versioning` pada topik Custom CI/CD Catalog & Standarisasi Organisasi di GitLab?",
            "options": [
              "memberi bobot estimasi kompleksitas pada tiap tiket untuk perencanaan kapasitas tim",
              "menyelaraskan keanggotaan grup dan hak akses proyek GitLab otomatis dari direktori identitas perusahaan",
              "mengamankan deployment produksi bebas static key dan bebas race condition",
              "merilis versi komponen CI teruji sehingga tim proyek dapat meng-upgrade secara aman"
            ],
            "a": 3,
            "explain": "Semantic Component Versioning berperan untuk merilis versi komponen CI teruji sehingga tim proyek dapat meng-upgrade secara aman."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Golden Path Templates` pada topik Custom CI/CD Catalog & Standarisasi Organisasi di GitLab?",
            "options": [
              "menyediakan template proyek standar lengkap dengan linting, tes, dan security scan siap pakai",
              "menghubungkan sesi debug singkat ke job runner yang sedang berjalan bila diizinkan admin",
              "menjaga cabang utama selalu hijau meski banyak tim menggabungkan MR bersamaan",
              "pilihan menjalankan GitLab di server internal sendiri atau memakai layanan SaaS terkelola"
            ],
            "a": 0,
            "explain": "Golden Path Templates berperan untuk menyediakan template proyek standar lengkap dengan linting, tes, dan security scan siap pakai."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Centralized Security Policy` pada topik Custom CI/CD Catalog & Standarisasi Organisasi di GitLab?",
            "options": [
              "istilah GitLab untuk usulan penggabungan cabang lengkap dengan code review dan status pipeline",
              "menegakkan pemindaian wajib lintas ratusan proyek dari satu repositori kebijakan keamanan",
              "menjalankan persiapan sebelum script utama dan pembersihan setelahnya",
              "menyembunyikan nilai rahasia secara otomatis di log keluaran job GitLab CI"
            ],
            "a": 1,
            "explain": "Centralized Security Policy berperan untuk menegakkan pemindaian wajib lintas ratusan proyek dari satu repositori kebijakan keamanan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Deprecation Warnings` pada topik Custom CI/CD Catalog & Standarisasi Organisasi di GitLab?",
            "options": [
              "variabel rahasia yang hanya dikirim ke pipeline pada cabang atau tag berstatus Protected",
              "menghitung kunci cache dari hash lockfile sehingga cache otomatis segar saat dependensi berubah",
              "memberi tahu tim secara proaktif saat template CI lama akan digantikan versi baru",
              "mengizinkan job non-kritis gagal dengan tanda peringatan kuning tanpa menghentikan pipeline"
            ],
            "a": 2,
            "explain": "Deprecation Warnings berperan untuk memberi tahu tim secara proaktif saat template CI lama akan digantikan versi baru."
          }
        ]
      },
      {
        "id": "gitlab-28",
        "level": "Advance",
        "title": "Integrasi Issue Tracking & Agile Boards",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada GitLab (Integrasi Issue Tracking & Agile Boards), perintah atau konsep yang berfungsi untuk label saling eksklusif sehingga satu Issue hanya dapat memiliki satu status prioritas pada satu waktu adalah",
            "options": [
              "Dependency & Container Scanning",
              "Scoped Labels (priority::high)",
              "Quick Actions (/assign, /label)",
              "Protected Tags"
            ],
            "a": 1,
            "explain": "Scoped Labels (priority::high) digunakan untuk label saling eksklusif sehingga satu Issue hanya dapat memiliki satu status prioritas pada satu waktu."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Integrasi Issue Tracking & Agile Boards), perintah atau konsep yang berfungsi untuk merencanakan inisiatif lintas proyek dan memantau progres penyelesaiannya pada garis waktu adalah",
            "options": [
              "Protected Branches",
              "Flux Integration GitOps",
              "Epics & Roadmaps",
              "DORA Metrics"
            ],
            "a": 2,
            "explain": "Epics & Roadmaps digunakan untuk merencanakan inisiatif lintas proyek dan memantau progres penyelesaiannya pada garis waktu."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Integrasi Issue Tracking & Agile Boards), perintah atau konsep yang berfungsi untuk melacak kecepatan penyelesaian beban kerja tim pada setiap siklus sprint adalah",
            "options": [
              "Deployment Rollback UI",
              "GitLab Managed Terraform State",
              "Cosign & Attestation di CI",
              "Iterations & Burndown Charts"
            ],
            "a": 3,
            "explain": "Iterations & Burndown Charts digunakan untuk melacak kecepatan penyelesaian beban kerja tim pada setiap siklus sprint."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Integrasi Issue Tracking & Agile Boards), perintah atau konsep yang berfungsi untuk memberi bobot estimasi kompleksitas pada tiap tiket untuk perencanaan kapasitas tim adalah",
            "options": [
              "Issue Weights",
              "OIDC + Vault Integration",
              "Slim Alpine CI Images",
              "Project Access Token"
            ],
            "a": 0,
            "explain": "Issue Weights digunakan untuk memberi bobot estimasi kompleksitas pada tiap tiket untuk perencanaan kapasitas tim."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Integrasi Issue Tracking & Agile Boards), perintah atau konsep yang berfungsi untuk membatasi visibilitas tiket laporan kerentanan keamanan hanya bagi anggota proyek berwenang adalah",
            "options": [
              "Object Storage Offloading",
              "Confidential Issues",
              "Auto-Rollback on Alert",
              "Pipeline Duration Analytics"
            ],
            "a": 1,
            "explain": "Confidential Issues digunakan untuk membatasi visibilitas tiket laporan kerentanan keamanan hanya bagi anggota proyek berwenang."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Scoped Labels (priority::high)` pada topik Integrasi Issue Tracking & Agile Boards di GitLab?",
            "options": [
              "memisahkan runner produksi dari runner pengembangan demi batas keamanan ketat",
              "label saling eksklusif sehingga satu Issue hanya dapat memiliki satu status prioritas pada satu waktu",
              "mengorganisasi banyak proyek dan pewarisan izin akses secara hierarkis dalam perusahaan",
              "daftar perintah shell wajib yang dieksekusi di dalam job GitLab CI"
            ],
            "a": 1,
            "explain": "Scoped Labels (priority::high) berperan untuk label saling eksklusif sehingga satu Issue hanya dapat memiliki satu status prioritas pada satu waktu."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Epics & Roadmaps` pada topik Integrasi Issue Tracking & Agile Boards di GitLab?",
            "options": [
              "menetapkan container Docker dasar tempat skrip job dieksekusi oleh Runner",
              "menggabungkan seluruh commit kecil pada cabang MR menjadi satu commit bersih di cabang target",
              "merencanakan inisiatif lintas proyek dan memantau progres penyelesaiannya pada garis waktu",
              "menyimpan folder dependensi (seperti node_modules) antar pipeline guna mempercepat instalasi"
            ],
            "a": 2,
            "explain": "Epics & Roadmaps berperan untuk merencanakan inisiatif lintas proyek dan memantau progres penyelesaiannya pada garis waktu."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Iterations & Burndown Charts` pada topik Integrasi Issue Tracking & Agile Boards di GitLab?",
            "options": [
              "menyimpan hasil build atau laporan uji dari satu job agar diteruskan ke stage berikutnya dan dapat diunduh",
              "hanya menjalankan job tertentu apabila berkas di direktori terkait mengalami modifikasi",
              "memicu pipeline pada repositori hilir otomatis setelah pustaka inti selesai dirilis",
              "melacak kecepatan penyelesaian beban kerja tim pada setiap siklus sprint"
            ],
            "a": 3,
            "explain": "Iterations & Burndown Charts berperan untuk melacak kecepatan penyelesaian beban kerja tim pada setiap siklus sprint."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Issue Weights` pada topik Integrasi Issue Tracking & Agile Boards di GitLab?",
            "options": [
              "memberi bobot estimasi kompleksitas pada tiap tiket untuk perencanaan kapasitas tim",
              "memecah pipeline monorepo besar menjadi sub-pipeline independen per layanan",
              "mencatat riwayat deployment per lingkungan (staging/production) beserta tombol buka situs",
              "membatasi akses situs dokumentasi internal hanya bagi anggota proyek yang login GitLab"
            ],
            "a": 0,
            "explain": "Issue Weights berperan untuk memberi bobot estimasi kompleksitas pada tiap tiket untuk perencanaan kapasitas tim."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Confidential Issues` pada topik Integrasi Issue Tracking & Agile Boards di GitLab?",
            "options": [
              "direktori wajib tempat hasil build statis diletakkan agar terbit di GitLab Pages",
              "membatasi visibilitas tiket laporan kerentanan keamanan hanya bagi anggota proyek berwenang",
              "unit konfigurasi pipeline modern terversi yang dibagikan lewat CI/CD Catalog organisasi",
              "memindai commit pada MR untuk mencegah API key atau private key masuk ke repositori"
            ],
            "a": 1,
            "explain": "Confidential Issues berperan untuk membatasi visibilitas tiket laporan kerentanan keamanan hanya bagi anggota proyek berwenang."
          }
        ]
      },
      {
        "id": "gitlab-29",
        "level": "Advance",
        "title": "Troubleshooting Pipeline & Runner",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada GitLab (Troubleshooting Pipeline & Runner), perintah atau konsep yang berfungsi untuk mengaktifkan jejak perintah shell rinci untuk diagnosa darurat (jangan diaktifkan dengan rahasia terbuka) adalah",
            "options": [
              "CI_DEBUG_TRACE (Hati-hati)",
              "Forwarding Pipeline Variables",
              "CI_JOB_TOKEN Allowlist",
              "interruptible: true"
            ],
            "a": 0,
            "explain": "CI_DEBUG_TRACE (Hati-hati) digunakan untuk mengaktifkan jejak perintah shell rinci untuk diagnosa darurat (jangan diaktifkan dengan rahasia terbuka)."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Troubleshooting Pipeline & Runner), perintah atau konsep yang berfungsi untuk mengulang job otomatis khusus saat kegagalan infrastruktur runner (runner_system_failure) adalah",
            "options": [
              "BuildKit Registry Cache",
              "Job Retry Otomatis (retry: when)",
              "Geo Replication",
              "Incremental Rollout (10%→50%→100%)"
            ],
            "a": 1,
            "explain": "Job Retry Otomatis (retry: when) digunakan untuk mengulang job otomatis khusus saat kegagalan infrastruktur runner (runner_system_failure)."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Troubleshooting Pipeline & Runner), perintah atau konsep yang berfungsi untuk mengatasi kegagalan unggah artefak dengan mengecualikan folder besar tak perlu seperti node_modules adalah",
            "options": [
              "Scheduled Pipelines",
              "Lead Time for Changes",
              "Artifact Size Limit Error",
              "Centralized Security Policy"
            ],
            "a": 2,
            "explain": "Artifact Size Limit Error digunakan untuk mengatasi kegagalan unggah artefak dengan mengecualikan folder besar tak perlu seperti node_modules."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Troubleshooting Pipeline & Runner), perintah atau konsep yang berfungsi untuk memeriksa kecocokan tags job dengan runner aktif yang sedang online adalah",
            "options": [
              "Golden Path Templates",
              "Confidential Issues",
              "IP Allowlist Group",
              "Runner Stuck / Tag Mismatch"
            ],
            "a": 3,
            "explain": "Runner Stuck / Tag Mismatch digunakan untuk memeriksa kecocokan tags job dengan runner aktif yang sedang online."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Troubleshooting Pipeline & Runner), perintah atau konsep yang berfungsi untuk menghubungkan sesi debug singkat ke job runner yang sedang berjalan bila diizinkan admin adalah",
            "options": [
              "Interactive Web Terminal",
              "SAML / OIDC Group Sync",
              "OIDC + Protected Env + Resource Group",
              "GitLab Runner"
            ],
            "a": 0,
            "explain": "Interactive Web Terminal digunakan untuk menghubungkan sesi debug singkat ke job runner yang sedang berjalan bila diizinkan admin."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `CI_DEBUG_TRACE (Hati-hati)` pada topik Troubleshooting Pipeline & Runner di GitLab?",
            "options": [
              "mengaktifkan jejak perintah shell rinci untuk diagnosa darurat (jangan diaktifkan dengan rahasia terbuka)",
              "mengontrol secara presisi kapan job dijalankan, dilewati, atau butuh klik manual",
              "melewati pengunduhan artefak besar bila job hilir hanya butuh status kelulusan job hulu",
              "menjalankan layanan container pendamping (seperti Docker-in-Docker atau Postgres) selama job berjalan"
            ],
            "a": 0,
            "explain": "CI_DEBUG_TRACE (Hati-hati) berperan untuk mengaktifkan jejak perintah shell rinci untuk diagnosa darurat (jangan diaktifkan dengan rahasia terbuka)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Job Retry Otomatis (retry: when)` pada topik Troubleshooting Pipeline & Runner di GitLab?",
            "options": [
              "menghapus tag image lama secara terjadwal sembari mempertahankan tag rilis produksi",
              "mengulang job otomatis khusus saat kegagalan infrastruktur runner (runner_system_failure)",
              "nama job khusus di .gitlab-ci.yml yang otomatis memublikasikan isi folder public/ ke GitLab Pages",
              "mengambil potongan skrip spesifik dari job lain tanpa menimpa seluruh blok script"
            ],
            "a": 1,
            "explain": "Job Retry Otomatis (retry: when) berperan untuk mengulang job otomatis khusus saat kegagalan infrastruktur runner (runner_system_failure)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Artifact Size Limit Error` pada topik Troubleshooting Pipeline & Runner di GitLab?",
            "options": [
              "mewarisi dan menimpa konfigurasi dari hidden job (berawalan titik seperti .base_test)",
              "berkas konfigurasi daemon Runner untuk mengatur konkurensi, cache S3, dan batas memori",
              "mengatasi kegagalan unggah artefak dengan mengecualikan folder besar tak perlu seperti node_modules",
              "membuat Merge Request baru beserta label dan reviewer langsung dari terminal"
            ],
            "a": 2,
            "explain": "Artifact Size Limit Error berperan untuk mengatasi kegagalan unggah artefak dengan mengecualikan folder besar tak perlu seperti node_modules."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Runner Stuck / Tag Mismatch` pada topik Troubleshooting Pipeline & Runner di GitLab?",
            "options": [
              "menampilkan temuan kerentanan baru tepat di halaman MR sebelum kode di-merge",
              "mengakses container layanan di dalam skrip uji menggunakan nama host seperti postgres atau redis",
              "menolak push di sisi server bila pesan commit melanggar regex atau nama file terlarang",
              "memeriksa kecocokan tags job dengan runner aktif yang sedang online"
            ],
            "a": 3,
            "explain": "Runner Stuck / Tag Mismatch berperan untuk memeriksa kecocokan tags job dengan runner aktif yang sedang online."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Interactive Web Terminal` pada topik Troubleshooting Pipeline & Runner di GitLab?",
            "options": [
              "menghubungkan sesi debug singkat ke job runner yang sedang berjalan bila diizinkan admin",
              "membuat bagian kepemilikan terpisah ([Frontend], [Infra]) dengan jumlah approval independen",
              "menyediakan konteks kubectl siap pakai otomatis di dalam job GitLab CI",
              "membuat status parent pipeline menunggu dan mencerminkan hasil kelulusan child pipeline"
            ],
            "a": 0,
            "explain": "Interactive Web Terminal berperan untuk menghubungkan sesi debug singkat ke job runner yang sedang berjalan bila diizinkan admin."
          }
        ]
      },
      {
        "id": "gitlab-30",
        "level": "Advance",
        "title": "Tata Kelola & Skala Enterprise GitLab",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada GitLab (Tata Kelola & Skala Enterprise GitLab), perintah atau konsep yang berfungsi untuk menyelaraskan keanggotaan grup dan hak akses proyek GitLab otomatis dari direktori identitas perusahaan adalah",
            "options": [
              "Release Evidence Snapshot",
              "Semantic Component Versioning",
              "Issue Weights",
              "SAML / OIDC Group Sync"
            ],
            "a": 3,
            "explain": "SAML / OIDC Group Sync digunakan untuk menyelaraskan keanggotaan grup dan hak akses proyek GitLab otomatis dari direktori identitas perusahaan."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Tata Kelola & Skala Enterprise GitLab), perintah atau konsep yang berfungsi untuk membatasi akses repositori sensitif hanya dari jaringan kantor atau VPN perusahaan adalah",
            "options": [
              "IP Allowlist Group",
              "Iterations & Burndown Charts",
              "Interactive Web Terminal",
              "Merge Trains + Approval Rules"
            ],
            "a": 0,
            "explain": "IP Allowlist Group digunakan untuk membatasi akses repositori sensitif hanya dari jaringan kantor atau VPN perusahaan."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Tata Kelola & Skala Enterprise GitLab), perintah atau konsep yang berfungsi untuk mewajibkan persetujuan tim Security otomatis jika pemindaian mendeteksi kerentanan kritis adalah",
            "options": [
              ".gitlab-ci.yml + DAG needs + Cache",
              "Merge Request Approval Policies",
              "Merge Request (MR)",
              "before_script / after_script"
            ],
            "a": 1,
            "explain": "Merge Request Approval Policies digunakan untuk mewajibkan persetujuan tim Security otomatis jika pemindaian mendeteksi kerentanan kritis."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Tata Kelola & Skala Enterprise GitLab), perintah atau konsep yang berfungsi untuk menjaga sinkronisasi otomatis antara repositori GitLab internal dan repositori eksternal adalah",
            "options": [
              "script:",
              "Protected Variables",
              "Mirroring Pull/Push",
              "cache:key:files"
            ],
            "a": 2,
            "explain": "Mirroring Pull/Push digunakan untuk menjaga sinkronisasi otomatis antara repositori GitLab internal dan repositori eksternal."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Tata Kelola & Skala Enterprise GitLab), perintah atau konsep yang berfungsi untuk memisahkan runner produksi dari runner pengembangan demi batas keamanan ketat adalah",
            "options": [
              "cache: key & paths",
              "workflow: rules",
              "GitLab Container Registry",
              "Dedicated Runners Isolation"
            ],
            "a": 3,
            "explain": "Dedicated Runners Isolation digunakan untuk memisahkan runner produksi dari runner pengembangan demi batas keamanan ketat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `SAML / OIDC Group Sync` pada topik Tata Kelola & Skala Enterprise GitLab di GitLab?",
            "options": [
              "membuat Pod sementara otomatis di klaster Kubernetes untuk setiap job CI lalu menghapusnya",
              "menguji keamanan aplikasi yang sedang berjalan (Review App) terhadap serangan HTTP nyata",
              "menyalakan container database sementara yang langsung terhubung ke jaringan job pengujian",
              "menyelaraskan keanggotaan grup dan hak akses proyek GitLab otomatis dari direktori identitas perusahaan"
            ],
            "a": 3,
            "explain": "SAML / OIDC Group Sync berperan untuk menyelaraskan keanggotaan grup dan hak akses proyek GitLab otomatis dari direktori identitas perusahaan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `IP Allowlist Group` pada topik Tata Kelola & Skala Enterprise GitLab di GitLab?",
            "options": [
              "membatasi akses repositori sensitif hanya dari jaringan kantor atau VPN perusahaan",
              "perintah garis miring di komentar Issue/MR untuk mengubah status dan label tanpa klik UI",
              "membatasi pembuatan tag rilis v* hanya bagi Maintainer atau pipeline rilis resmi",
              "memindai kerentanan image yang sedang berjalan aktif di dalam klaster produksi"
            ],
            "a": 0,
            "explain": "IP Allowlist Group berperan untuk membatasi akses repositori sensitif hanya dari jaringan kantor atau VPN perusahaan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Merge Request Approval Policies` pada topik Tata Kelola & Skala Enterprise GitLab di GitLab?",
            "options": [
              "menyelaraskan manifest repositori GitLab otomatis ke klaster Kubernetes secara deklaratif",
              "mewajibkan persetujuan tim Security otomatis jika pemindaian mendeteksi kerentanan kritis",
              "mengukur Deployment Frequency, Lead Time, Change Failure Rate, dan MTTR tim secara otomatis",
              "menampilkan ringkasan perubahan infrastruktur (add/change/destroy) langsung di halaman Merge Request"
            ],
            "a": 1,
            "explain": "Merge Request Approval Policies berperan untuk mewajibkan persetujuan tim Security otomatis jika pemindaian mendeteksi kerentanan kritis."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Mirroring Pull/Push` pada topik Tata Kelola & Skala Enterprise GitLab di GitLab?",
            "options": [
              "menyimpan dan mengunci berkas terraform.tfstate terenkripsi langsung di dalam proyek GitLab",
              "menandatangani image di Container Registry GitLab agar hanya artefak terverifikasi yang boleh di-deploy",
              "menjaga sinkronisasi otomatis antara repositori GitLab internal dan repositori eksternal",
              "membagi ribuan unit/E2E test ke beberapa kontainer paralel memakai CI_NODE_INDEX dan CI_NODE_TOTAL"
            ],
            "a": 2,
            "explain": "Mirroring Pull/Push berperan untuk menjaga sinkronisasi otomatis antara repositori GitLab internal dan repositori eksternal."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Dedicated Runners Isolation` pada topik Tata Kelola & Skala Enterprise GitLab di GitLab?",
            "options": [
              "menggunakan image runner ringan yang sudah berisi tool uji agar waktu pull image minimal",
              "token khusus tingkat proyek dengan cakupan minimal untuk skrip otomasi tanpa terikat akun pribadi",
              "mengarahkan sebagian kecil trafik ke Pod Canary melalui konfigurasi Ingress di pipeline",
              "memisahkan runner produksi dari runner pengembangan demi batas keamanan ketat"
            ],
            "a": 3,
            "explain": "Dedicated Runners Isolation berperan untuk memisahkan runner produksi dari runner pengembangan demi batas keamanan ketat."
          }
        ]
      },
      {
        "id": "gitlab-31",
        "level": "Advance",
        "title": "Master Review GitLab",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada GitLab (Master Review GitLab), perintah atau konsep yang berfungsi untuk membangun pipeline cepat, paralel, dan deterministik dengan pemisahan stage yang bersih adalah",
            "options": [
              "Single DevSecOps Platform",
              "image:",
              ".gitlab-ci.yml + DAG needs + Cache",
              "Squash Commits on Merge"
            ],
            "a": 2,
            "explain": ".gitlab-ci.yml + DAG needs + Cache digunakan untuk membangun pipeline cepat, paralel, dan deterministik dengan pemisahan stage yang bersih."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Master Review GitLab), perintah atau konsep yang berfungsi untuk menjaga cabang utama selalu hijau meski banyak tim menggabungkan MR bersamaan adalah",
            "options": [
              "Resolve Threads Requirement",
              "artifacts: paths",
              "rules: changes",
              "Merge Trains + Approval Rules"
            ],
            "a": 3,
            "explain": "Merge Trains + Approval Rules digunakan untuk menjaga cabang utama selalu hijau meski banyak tim menggabungkan MR bersamaan."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Master Review GitLab), perintah atau konsep yang berfungsi untuk mengamankan deployment produksi bebas static key dan bebas race condition adalah",
            "options": [
              "OIDC + Protected Env + Resource Group",
              "when: manual",
              "Parent-Child Pipelines",
              "environment: name & url"
            ],
            "a": 0,
            "explain": "OIDC + Protected Env + Resource Group digunakan untuk mengamankan deployment produksi bebas static key dan bebas race condition."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Master Review GitLab), perintah atau konsep yang berfungsi untuk mengintegrasikan keamanan DevSecOps dan distribusi image dalam satu platform utuh adalah",
            "options": [
              "services: [docker:dind]",
              "SAST + Secret Detection + Registry",
              "artifacts: paths: [public]",
              "CI/CD Components"
            ],
            "a": 1,
            "explain": "SAST + Secret Detection + Registry digunakan untuk mengintegrasikan keamanan DevSecOps dan distribusi image dalam satu platform utuh."
          },
          {
            "type": "mc",
            "q": "Pada GitLab (Master Review GitLab), perintah atau konsep yang berfungsi untuk menstandarisasi pipeline organisasi dan menghubungkan klaster privat secara aman adalah",
            "options": [
              "!reference Tags",
              "Distributed Runner Cache (S3/MinIO)",
              "CI/CD Components + Agent K8s",
              "glab ci view"
            ],
            "a": 2,
            "explain": "CI/CD Components + Agent K8s digunakan untuk menstandarisasi pipeline organisasi dan menghubungkan klaster privat secara aman."
          }
        ]
      }
    ]
  }
];

export { CONTENT_GITLAB };
