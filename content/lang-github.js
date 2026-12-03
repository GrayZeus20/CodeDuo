/* CodeDuo — blok konten: topik "GitHub".
 * 1 topik (github) × 31 pelajaran (10 Dasar, 10 Menengah, 11 Advance). Total 305 soal.
 * Engine di content.js (barrel) & app.js. Format tipe soal: mc | fill | arrange.
 * ESM murni: dipakai Vite (browser) & Node (test).
 */
'use strict';

const CONTENT_GITHUB = [
  {
    "id": "github",
    "name": "GitHub",
    "icon": "🐙",
    "color": "#24292f",
    "desc": "Kolaborasi PR, GitHub Actions CI/CD, Rulesets, GHCR, dan Security",
    "lessons": [
      {
        "id": "github-1",
        "level": "Dasar",
        "title": "Pengenalan GitHub & Kolaborasi Repositori",
        "exercises": [
          {
            "type": "arrange",
            "q": "Susun alur kontribusi Open Source standar di GitHub:",
            "blocks": [
              "Fork repositori target ke akunmu",
              "Clone & buat branch fitur lokal",
              "Commit & push ke fork milikmu",
              "Buka Pull Request ke repositori asli"
            ],
            "explain": "Alur Fork → Branch → Push → Pull Request adalah standar kolaborasi GitHub."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Pengenalan GitHub & Kolaborasi Repositori), perintah atau konsep yang berfungsi untuk wadah proyek di GitHub berisi kode sumber, riwayat Git, Issues, dan Pull Requests adalah",
            "options": [
              "Repository",
              "Suggested Changes",
              "GitHub Projects",
              "gh pr checkout"
            ],
            "a": 0,
            "explain": "Repository digunakan untuk wadah proyek di GitHub berisi kode sumber, riwayat Git, Issues, dan Pull Requests."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Pengenalan GitHub & Kolaborasi Repositori), perintah atau konsep yang berfungsi untuk membuat salinan independen repositori orang lain ke akun sendiri untuk berkontribusi adalah",
            "options": [
              "Milestones",
              "Fork",
              "gh pr create",
              "Required Approving Reviews"
            ],
            "a": 1,
            "explain": "Fork digunakan untuk membuat salinan independen repositori orang lain ke akun sendiri untuk berkontribusi."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Pengenalan GitHub & Kolaborasi Repositori), perintah atau konsep yang berfungsi untuk menandai repositori favorit dan mengikuti notifikasi aktivitas proyek adalah",
            "options": [
              "Required Status Checks",
              "GITHUB_TOKEN",
              "Star & Watch",
              "GitHub Releases"
            ],
            "a": 2,
            "explain": "Star & Watch digunakan untuk menandai repositori favorit dan mengikuti notifikasi aktivitas proyek."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Pengenalan GitHub & Kolaborasi Repositori), perintah atau konsep yang berfungsi untuk halaman dokumentasi utama yang otomatis tampil di beranda repositori GitHub adalah",
            "options": [
              ".nojekyll",
              "Dependabot Security Updates",
              "concurrency: cancel-in-progress",
              "README.md"
            ],
            "a": 3,
            "explain": "README.md digunakan untuk halaman dokumentasi utama yang otomatis tampil di beranda repositori GitHub."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Pengenalan GitHub & Kolaborasi Repositori), perintah atau konsep yang berfungsi untuk menentukan hak hukum penggunaan, modifikasi, dan distribusi kode sumber terbuka adalah",
            "options": [
              "LICENSE File",
              "fail-fast: false",
              "Job Outputs",
              "docker/login-action"
            ],
            "a": 0,
            "explain": "LICENSE File digunakan untuk menentukan hak hukum penggunaan, modifikasi, dan distribusi kode sumber terbuka."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Repository` pada topik Pengenalan GitHub & Kolaborasi Repositori di GitHub?",
            "options": [
              "wadah proyek di GitHub berisi kode sumber, riwayat Git, Issues, dan Pull Requests",
              "daftar periksa otomatis di deskripsi PR agar penulis menyertakan bukti tes dan tangkapan layar",
              "mewajibkan persetujuan manual dan batas cabang sebelum kredensial produksi dapat diakses",
              "kerentanan injeksi shell saat judul PR/Issue dimasukkan langsung ke blok run alih-alih lewat env"
            ],
            "a": 0,
            "explain": "Repository berperan untuk wadah proyek di GitHub berisi kode sumber, riwayat Git, Issues, dan Pull Requests."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Fork` pada topik Pengenalan GitHub & Kolaborasi Repositori di GitHub?",
            "options": [
              "celah kritis saat menjalankan kode tak tepercaya dari fork dengan akses penuh secrets repositori",
              "membuat salinan independen repositori orang lain ke akun sendiri untuk berkontribusi",
              "menghemat kuota rate limit API karena respons 304 Not Modified tidak dihitung pemakaian kuota",
              "memicu pipeline produksi otomatis ketika tag rilis baru v*.*.* diterbitkan"
            ],
            "a": 1,
            "explain": "Fork berperan untuk membuat salinan independen repositori orang lain ke akun sendiri untuk berkontribusi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Star & Watch` pada topik Pengenalan GitHub & Kolaborasi Repositori di GitHub?",
            "options": [
              "membuka PR rilis khusus yang siap di-merge saat tim memutuskan menerbitkan versi baru",
              "memetakan kepemilikan review tiap paket dan direktori ke tim spesifik secara otomatis",
              "menandai repositori favorit dan mengikuti notifikasi aktivitas proyek",
              "mengusulkan tambalan kode otomatis untuk peringatan kerentanan yang ditemukan CodeQL"
            ],
            "a": 2,
            "explain": "Star & Watch berperan untuk menandai repositori favorit dan mengikuti notifikasi aktivitas proyek."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `README.md` pada topik Pengenalan GitHub & Kolaborasi Repositori di GitHub?",
            "options": [
              "membantu penulis merangkum perubahan besar PR secara jelas bagi reviewer",
              "mengemas alat CLI bahasa apa pun ke dalam Dockerfile agar portabel di runner Linux",
              "menjalankan aksi seperti /deploy-staging ketika anggota berwenang mengetik perintah di komentar PR",
              "halaman dokumentasi utama yang otomatis tampil di beranda repositori GitHub"
            ],
            "a": 3,
            "explain": "README.md berperan untuk halaman dokumentasi utama yang otomatis tampil di beranda repositori GitHub."
          }
        ]
      },
      {
        "id": "github-2",
        "level": "Dasar",
        "title": "Pull Request & Code Review",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada GitHub (Pull Request & Code Review), perintah atau konsep yang berfungsi untuk usulan penggabungan perubahan cabang yang menyediakan ruang diskusi dan ulasan baris per baris adalah",
            "options": [
              "Deployment Environments",
              "Relative Base Path (./)",
              "Dependabot Alerts",
              "Pull Request (PR)"
            ],
            "a": 3,
            "explain": "Pull Request (PR) digunakan untuk usulan penggabungan perubahan cabang yang menyediakan ruang diskusi dan ulasan baris per baris."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Pull Request & Code Review), perintah atau konsep yang berfungsi untuk membuka PR lebih awal untuk meminta masukan tanpa mengizinkan merge sebelum siap adalah",
            "options": [
              "Draft Pull Request",
              "gh release create",
              "actions/cache",
              "retention-days"
            ],
            "a": 0,
            "explain": "Draft Pull Request digunakan untuk membuka PR lebih awal untuk meminta masukan tanpa mengizinkan merge sebelum siap."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Pull Request & Code Review), perintah atau konsep yang berfungsi untuk menawarkan perbaikan kode langsung di komentar review agar bisa di-commit satu klik oleh penulis adalah",
            "options": [
              "GITHUB_STEP_SUMMARY",
              "Suggested Changes",
              "schedule (cron)",
              "SARIF Report"
            ],
            "a": 1,
            "explain": "Suggested Changes digunakan untuk menawarkan perbaikan kode langsung di komentar review agar bisa di-commit satu klik oleh penulis."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Pull Request & Code Review), perintah atau konsep yang berfungsi untuk merangkum banyak commit PR menjadi satu commit rapi saat digabung ke cabang utama adalah",
            "options": [
              "CodeQL",
              "Prebuilds Codespaces",
              "Squash & Merge",
              "Outside Collaborators"
            ],
            "a": 2,
            "explain": "Squash & Merge digunakan untuk merangkum banyak commit PR menjadi satu commit rapi saat digabung ke cabang utama."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Pull Request & Code Review), perintah atau konsep yang berfungsi untuk kata kunci di deskripsi PR yang otomatis menutup Issue terkait ketika PR di-merge adalah",
            "options": [
              "Merge Queue",
              "id-token: write",
              "Actions Runner Controller (ARC)",
              "Closes #123"
            ],
            "a": 3,
            "explain": "Closes #123 digunakan untuk kata kunci di deskripsi PR yang otomatis menutup Issue terkait ketika PR di-merge."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Pull Request (PR)` pada topik Pull Request & Code Review di GitHub?",
            "options": [
              "menahan job E2E berat hingga PR keluar dari status Draft untuk efisiensi biaya runner",
              "memberikan panduan arsitektur dan konvensi kode proyek agar saran AI konsisten",
              "mengemas dependensi JavaScript Action ke dist/ agar runner langsung mengeksekusi tanpa npm install",
              "usulan penggabungan perubahan cabang yang menyediakan ruang diskusi dan ulasan baris per baris"
            ],
            "a": 3,
            "explain": "Pull Request (PR) berperan untuk usulan penggabungan perubahan cabang yang menyediakan ruang diskusi dan ulasan baris per baris."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Draft Pull Request` pada topik Pull Request & Code Review di GitHub?",
            "options": [
              "membuka PR lebih awal untuk meminta masukan tanpa mengizinkan merge sebelum siap",
              "toolkit resmi untuk membaca input, menetapkan output, dan menandai kegagalan job",
              "mewajibkan seluruh commit pada cabang produksi memiliki tanda tangan GPG/SSH terverifikasi",
              "menandai tugas ramah pemula agar kontributor baru mudah ikut berpartisipasi"
            ],
            "a": 0,
            "explain": "Draft Pull Request berperan untuk membuka PR lebih awal untuk meminta masukan tanpa mengizinkan merge sebelum siap."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Suggested Changes` pada topik Pull Request & Code Review di GitHub?",
            "options": [
              "melaporkan tautan Preview URL dan status deploy dari platform eksternal ke timeline PR",
              "menawarkan perbaikan kode langsung di komentar review agar bisa di-commit satu klik oleh penulis",
              "standar keamanan modern bebas static key dan anti kebocoran kredensial",
              "halaman dokumentasi utama yang otomatis tampil di beranda repositori GitHub"
            ],
            "a": 1,
            "explain": "Suggested Changes berperan untuk menawarkan perbaikan kode langsung di komentar review agar bisa di-commit satu klik oleh penulis."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Squash & Merge` pada topik Pull Request & Code Review di GitHub?",
            "options": [
              "menandai repositori favorit dan mengikuti notifikasi aktivitas proyek",
              "kata kunci di deskripsi PR yang otomatis menutup Issue terkait ketika PR di-merge",
              "merangkum banyak commit PR menjadi satu commit rapi saat digabung ke cabang utama",
              "menentukan pemicu event repositori yang menjalankan workflow otomatis"
            ],
            "a": 2,
            "explain": "Squash & Merge berperan untuk merangkum banyak commit PR menjadi satu commit rapi saat digabung ke cabang utama."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Closes #123` pada topik Pull Request & Code Review di GitHub?",
            "options": [
              "lokasi berkas YAML yang mendefinisikan alur otomatisasi CI/CD GitHub Actions",
              "melihat daftar Issue terbuka pada repositori aktif lewat baris perintah",
              "mewajibkan Squash atau Rebase merge agar grafik riwayat cabang utama tetap lurus",
              "kata kunci di deskripsi PR yang otomatis menutup Issue terkait ketika PR di-merge"
            ],
            "a": 3,
            "explain": "Closes #123 berperan untuk kata kunci di deskripsi PR yang otomatis menutup Issue terkait ketika PR di-merge."
          }
        ]
      },
      {
        "id": "github-3",
        "level": "Dasar",
        "title": "Issues, Labels & Milestones",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada GitHub (Issues, Labels & Milestones), perintah atau konsep yang berfungsi untuk melacak laporan bug, permintaan fitur, dan tugas teknis proyek secara terstruktur adalah",
            "options": [
              "Pin Action to Commit SHA",
              "Package Visibility & Retention",
              "GitHub Issues",
              "GitHub Codespaces"
            ],
            "a": 2,
            "explain": "GitHub Issues digunakan untuk melacak laporan bug, permintaan fitur, dan tugas teknis proyek secara terstruktur."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Issues, Labels & Milestones), perintah atau konsep yang berfungsi untuk menyediakan formulir standar agar pelapor bug menyertakan langkah reproduksi lengkap adalah",
            "options": [
              "devcontainer.json",
              "GitHub Apps",
              "GitHub Insights & Pulse",
              "Issue Templates (.github/ISSUE_TEMPLATE)"
            ],
            "a": 3,
            "explain": "Issue Templates (.github/ISSUE_TEMPLATE) digunakan untuk menyediakan formulir standar agar pelapor bug menyertakan langkah reproduksi lengkap."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Issues, Labels & Milestones), perintah atau konsep yang berfungsi untuk mengelompokkan jenis pekerjaan (bug/enhancement) dan menetapkan penanggung jawabnya adalah",
            "options": [
              "Labels & Assignees",
              "Funding (.github/FUNDING.yml)",
              "Self-Hosted Runner",
              "Minimal Token Permissions"
            ],
            "a": 0,
            "explain": "Labels & Assignees digunakan untuk mengelompokkan jenis pekerjaan (bug/enhancement) dan menetapkan penanggung jawabnya."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Issues, Labels & Milestones), perintah atau konsep yang berfungsi untuk mengelompokkan sekumpulan Issues dan PR ke dalam target rilis atau sprint tertentu adalah",
            "options": [
              "Script Injection (${{ github.event... }})",
              "Milestones",
              "actions/github-script",
              "Path Filters (paths:)"
            ],
            "a": 1,
            "explain": "Milestones digunakan untuk mengelompokkan sekumpulan Issues dan PR ke dalam target rilis atau sprint tertentu."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Issues, Labels & Milestones), perintah atau konsep yang berfungsi untuk papan Kanban, tabel, dan roadmap interaktif yang tersinkron otomatis dengan Issues & PR adalah",
            "options": [
              "Tag-Triggered Deploy",
              "dorny/paths-filter",
              "GitHub Projects",
              "Human-in-the-Loop Review"
            ],
            "a": 2,
            "explain": "GitHub Projects digunakan untuk papan Kanban, tabel, dan roadmap interaktif yang tersinkron otomatis dengan Issues & PR."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `GitHub Issues` pada topik Issues, Labels & Milestones di GitHub?",
            "options": [
              "mengelompokkan pembaruan paket minor Dependabot menjadi satu PR mingguan agar tidak bising",
              "membuat salinan independen repositori orang lain ke akun sendiri untuk berkontribusi",
              "melacak laporan bug, permintaan fitur, dan tugas teknis proyek secara terstruktur",
              "merangkum banyak commit PR menjadi satu commit rapi saat digabung ke cabang utama"
            ],
            "a": 2,
            "explain": "GitHub Issues berperan untuk melacak laporan bug, permintaan fitur, dan tugas teknis proyek secara terstruktur."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Issue Templates (.github/ISSUE_TEMPLATE)` pada topik Issues, Labels & Milestones di GitHub?",
            "options": [
              "menawarkan perbaikan kode langsung di komentar review agar bisa di-commit satu klik oleh penulis",
              "papan Kanban, tabel, dan roadmap interaktif yang tersinkron otomatis dengan Issues & PR",
              "mengambil dan berpindah ke cabang sebuah Pull Request secara instan untuk pengujian lokal",
              "menyediakan formulir standar agar pelapor bug menyertakan langkah reproduksi lengkap"
            ],
            "a": 3,
            "explain": "Issue Templates (.github/ISSUE_TEMPLATE) berperan untuk menyediakan formulir standar agar pelapor bug menyertakan langkah reproduksi lengkap."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Labels & Assignees` pada topik Issues, Labels & Milestones di GitHub?",
            "options": [
              "mengelompokkan jenis pekerjaan (bug/enhancement) dan menetapkan penanggung jawabnya",
              "membuat Pull Request baru langsung dari terminal tanpa membuka browser",
              "mensyaratkan persetujuan minimal satu atau lebih reviewer sebelum kode masuk ke main",
              "membatasi cakupan hak akses GITHUB_TOKEN sesuai prinsip hak istimewa minimal"
            ],
            "a": 0,
            "explain": "Labels & Assignees berperan untuk mengelompokkan jenis pekerjaan (bug/enhancement) dan menetapkan penanggung jawabnya."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Milestones` pada topik Issues, Labels & Milestones di GitHub?",
            "options": [
              "token sementara berjangka waktu otomatis yang disediakan tiap job untuk memanggil GitHub API",
              "mengelompokkan sekumpulan Issues dan PR ke dalam target rilis atau sprint tertentu",
              "mengemas tag Git menjadi halaman rilis resmi lengkap dengan catatan perubahan dan lampiran biner",
              "memindai repositori secara berkelanjutan untuk menemukan API key atau token yang bocor"
            ],
            "a": 1,
            "explain": "Milestones berperan untuk mengelompokkan sekumpulan Issues dan PR ke dalam target rilis atau sprint tertentu."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `GitHub Projects` pada topik Issues, Labels & Milestones di GitHub?",
            "options": [
              "membuka Pull Request otomatis untuk menaikkan versi paket rentan ke versi aman",
              "membatalkan run CI lama pada PR yang sama otomatis ketika push baru masuk",
              "papan Kanban, tabel, dan roadmap interaktif yang tersinkron otomatis dengan Issues & PR",
              "mengizinkan satu berkas workflow dipanggil ulang oleh repositori lain agar tidak duplikasi YAML"
            ],
            "a": 2,
            "explain": "GitHub Projects berperan untuk papan Kanban, tabel, dan roadmap interaktif yang tersinkron otomatis dengan Issues & PR."
          }
        ]
      },
      {
        "id": "github-4",
        "level": "Dasar",
        "title": "GitHub Actions Dasar",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada GitHub (GitHub Actions Dasar), perintah atau konsep yang berfungsi untuk lokasi berkas YAML yang mendefinisikan alur otomatisasi CI/CD GitHub Actions adalah",
            "options": [
              "Artifact Attestations",
              ".github/workflows/*.yml",
              "pull_request_target Pitfall",
              "Conditional Requests (ETag)"
            ],
            "a": 1,
            "explain": ".github/workflows/*.yml digunakan untuk lokasi berkas YAML yang mendefinisikan alur otomatisasi CI/CD GitHub Actions."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (GitHub Actions Dasar), perintah atau konsep yang berfungsi untuk menentukan pemicu event repositori yang menjalankan workflow otomatis adalah",
            "options": [
              "GraphQL API v4",
              "Automated Release PR",
              "on: [push, pull_request]",
              "Granular CODEOWNERS"
            ],
            "a": 2,
            "explain": "on: [push, pull_request] digunakan untuk menentukan pemicu event repositori yang menjalankan workflow otomatis."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (GitHub Actions Dasar), perintah atau konsep yang berfungsi untuk memilih lingkungan mesin virtual runner tempat job dieksekusi adalah",
            "options": [
              "Artifact Compression & Pruning",
              "PR Summary Generation",
              "Docker Container Action",
              "runs-on: ubuntu-latest"
            ],
            "a": 3,
            "explain": "runs-on: ubuntu-latest digunakan untuk memilih lingkungan mesin virtual runner tempat job dieksekusi."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (GitHub Actions Dasar), perintah atau konsep yang berfungsi untuk langkah standar untuk mengkloning kode repositori ke dalam workspace runner adalah",
            "options": [
              "actions/checkout@v4",
              "Bundling Action (ncc/esbuild)",
              "Backup Metadata & Repo",
              "Stale Bot Kebijaksanaan"
            ],
            "a": 0,
            "explain": "actions/checkout@v4 digunakan untuk langkah standar untuk mengkloning kode repositori ke dalam workspace runner."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (GitHub Actions Dasar), perintah atau konsep yang berfungsi untuk daftar perintah shell dan aksi modular yang dieksekusi berurutan dalam satu job adalah",
            "options": [
              "Good First Issue Label",
              "steps & run",
              "Matrix + Cache + Concurrency",
              "LICENSE File"
            ],
            "a": 1,
            "explain": "steps & run digunakan untuk daftar perintah shell dan aksi modular yang dieksekusi berurutan dalam satu job."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `.github/workflows/*.yml` pada topik GitHub Actions Dasar di GitHub?",
            "options": [
              "aturan pelindung modern untuk mengunci cabang main dari push langsung dan penghapusan paksa",
              "lokasi berkas YAML yang mendefinisikan alur otomatisasi CI/CD GitHub Actions",
              "menyensor otomatis nilai rahasia menjadi *** apabila tak sengaja tercetak di konsol runner",
              "menonaktifkan pemrosesan Jekyll bawaan agar folder berawalan garis bawah (_next/assets) tidak hilang"
            ],
            "a": 1,
            "explain": ".github/workflows/*.yml berperan untuk lokasi berkas YAML yang mendefinisikan alur otomatisasi CI/CD GitHub Actions."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks GitHub berikut agar dapat menentukan pemicu event repositori yang menjalankan workflow otomatis:",
            "code": "___:\n  push:\n    branches: [main]",
            "accept": [
              "on"
            ],
            "explain": "Gunakan on untuk menentukan pemicu event repositori yang menjalankan workflow otomatis."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks GitHub berikut agar dapat memilih lingkungan mesin virtual runner tempat job dieksekusi:",
            "code": "jobs:\n  test:\n    ___: ubuntu-latest",
            "accept": [
              "runs-on"
            ],
            "explain": "Gunakan runs-on untuk memilih lingkungan mesin virtual runner tempat job dieksekusi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `actions/checkout@v4` pada topik GitHub Actions Dasar di GitHub?",
            "options": [
              "langkah standar untuk mengkloning kode repositori ke dalam workspace runner",
              "menjalankan workflow berkala seperti pemindaian keamanan malam atau pembersihan cache",
              "format standar hasil pemindaian keamanan yang ditampilkan langsung di tab Security Code Scanning",
              "membagikan pratinjau aplikasi yang berjalan di dalam Codespace melalui URL HTTPS terautentikasi"
            ],
            "a": 0,
            "explain": "actions/checkout@v4 berperan untuk langkah standar untuk mengkloning kode repositori ke dalam workspace runner."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `steps & run` pada topik GitHub Actions Dasar di GitHub?",
            "options": [
              "membangun dan meng-cache dependensi terlebih dahulu agar pembukaan Codespace hanya butuh beberapa detik",
              "daftar perintah shell dan aksi modular yang dieksekusi berurutan dalam satu job",
              "memberikan akses hanya ke satu repositori tertentu bagi kontraktor tanpa akses tingkat organisasi",
              "menukar token OIDC GitHub menjadi kredensial sementara cloud tanpa menyimpan AWS_SECRET_ACCESS_KEY"
            ],
            "a": 1,
            "explain": "steps & run berperan untuk daftar perintah shell dan aksi modular yang dieksekusi berurutan dalam satu job."
          }
        ]
      },
      {
        "id": "github-5",
        "level": "Dasar",
        "title": "GitHub CLI (gh)",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada GitHub (GitHub CLI (gh)), perintah atau konsep yang berfungsi untuk membuat Pull Request baru langsung dari terminal tanpa membuka browser adalah",
            "options": [
              "gh pr create",
              "Issue Forms per Package",
              "@actions/core & @actions/exec",
              "Branch Signing Enforcement"
            ],
            "a": 0,
            "explain": "gh pr create digunakan untuk membuat Pull Request baru langsung dari terminal tanpa membuka browser."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (GitHub CLI (gh)), perintah atau konsep yang berfungsi untuk mengambil dan berpindah ke cabang sebuah Pull Request secara instan untuk pengujian lokal adalah",
            "options": [
              "Repository Archiving",
              "gh pr checkout",
              "Deployment Status API",
              "OIDC + Environments + Push Protection"
            ],
            "a": 1,
            "explain": "gh pr checkout digunakan untuk mengambil dan berpindah ke cabang sebuah Pull Request secara instan untuk pengujian lokal."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (GitHub CLI (gh)), perintah atau konsep yang berfungsi untuk melihat daftar Issue terbuka pada repositori aktif lewat baris perintah adalah",
            "options": [
              "Rulesets + CODEOWNERS + CI Checks",
              "Star & Watch",
              "gh issue list",
              "Closes #123"
            ],
            "a": 2,
            "explain": "gh issue list digunakan untuk melihat daftar Issue terbuka pada repositori aktif lewat baris perintah."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (GitHub CLI (gh)), perintah atau konsep yang berfungsi untuk memantau progres eksekusi workflow GitHub Actions secara langsung di terminal adalah",
            "options": [
              "Squash & Merge",
              ".github/workflows/*.yml",
              "gh issue list",
              "gh run watch"
            ],
            "a": 3,
            "explain": "gh run watch digunakan untuk memantau progres eksekusi workflow GitHub Actions secara langsung di terminal."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (GitHub CLI (gh)), perintah atau konsep yang berfungsi untuk mengautentikasi GitHub CLI dengan akun GitHub secara interaktif dan aman adalah",
            "options": [
              "gh auth login",
              "gh pr checkout",
              "CODEOWNERS",
              "GitHub Pages"
            ],
            "a": 0,
            "explain": "gh auth login digunakan untuk mengautentikasi GitHub CLI dengan akun GitHub secara interaktif dan aman."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks GitHub berikut agar dapat membuat Pull Request baru langsung dari terminal tanpa membuka browser:",
            "code": "gh ___ create --fill",
            "accept": [
              "pr"
            ],
            "explain": "Gunakan pr untuk membuat Pull Request baru langsung dari terminal tanpa membuka browser."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks GitHub berikut agar dapat mengambil dan berpindah ke cabang sebuah Pull Request secara instan untuk pengujian lokal:",
            "code": "gh pr ___ 42",
            "accept": [
              "checkout"
            ],
            "explain": "Gunakan checkout untuk mengambil dan berpindah ke cabang sebuah Pull Request secara instan untuk pengujian lokal."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `gh issue list` pada topik GitHub CLI (gh) di GitHub?",
            "options": [
              "integrasi bot terautentikasi dengan token berumur pendek yang jauh lebih aman daripada akun mesin",
              "memantau kecepatan penyelesaian PR, aktivitas kontributor, dan kesehatan repositori",
              "melihat daftar Issue terbuka pada repositori aktif lewat baris perintah",
              "menghancurkan runner segera setelah satu job tuntas agar lingkungan selalu bersih dan aman"
            ],
            "a": 2,
            "explain": "gh issue list berperan untuk melihat daftar Issue terbuka pada repositori aktif lewat baris perintah."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `gh run watch` pada topik GitHub CLI (gh) di GitHub?",
            "options": [
              "menjalankan job GitHub Actions pada mesin sendiri yang punya akses jaringan privat atau GPU khusus",
              "menetapkan permissions: {} di tingkat atas lalu hanya membuka izin per job yang membutuhkan",
              "memverifikasi HMAC-SHA256 payload webhook agar server penerima aman dari permintaan palsu",
              "memantau progres eksekusi workflow GitHub Actions secara langsung di terminal"
            ],
            "a": 3,
            "explain": "gh run watch berperan untuk memantau progres eksekusi workflow GitHub Actions secara langsung di terminal."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `gh auth login` pada topik GitHub CLI (gh) di GitHub?",
            "options": [
              "mengautentikasi GitHub CLI dengan akun GitHub secara interaktif dan aman",
              "menulis skrip otomasi JavaScript menggunakan Octokit terautentikasi langsung di dalam YAML workflow",
              "hanya menjalankan workflow backend bila file di folder api/ berubah agar menghemat menit CI",
              "menjaga integritas puluhan PR harian di monorepo tanpa saling merusak build"
            ],
            "a": 0,
            "explain": "gh auth login berperan untuk mengautentikasi GitHub CLI dengan akun GitHub secara interaktif dan aman."
          }
        ]
      },
      {
        "id": "github-6",
        "level": "Dasar",
        "title": "Branch Protection & Rulesets",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada GitHub (Branch Protection & Rulesets), perintah atau konsep yang berfungsi untuk aturan pelindung modern untuk mengunci cabang main dari push langsung dan penghapusan paksa adalah",
            "options": [
              "Repository",
              "Suggested Changes",
              "GitHub Projects",
              "Repository Rulesets"
            ],
            "a": 3,
            "explain": "Repository Rulesets digunakan untuk aturan pelindung modern untuk mengunci cabang main dari push langsung dan penghapusan paksa."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Branch Protection & Rulesets), perintah atau konsep yang berfungsi untuk mewajibkan seluruh pengujian CI lulus sebelum tombol Merge PR dapat ditekan adalah",
            "options": [
              "Required Status Checks",
              "Milestones",
              "gh pr create",
              "Required Approving Reviews"
            ],
            "a": 0,
            "explain": "Required Status Checks digunakan untuk mewajibkan seluruh pengujian CI lulus sebelum tombol Merge PR dapat ditekan."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Branch Protection & Rulesets), perintah atau konsep yang berfungsi untuk mensyaratkan persetujuan minimal satu atau lebih reviewer sebelum kode masuk ke main adalah",
            "options": [
              "Required Status Checks",
              "Required Approving Reviews",
              "GITHUB_TOKEN",
              "GitHub Releases"
            ],
            "a": 1,
            "explain": "Required Approving Reviews digunakan untuk mensyaratkan persetujuan minimal satu atau lebih reviewer sebelum kode masuk ke main."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Branch Protection & Rulesets), perintah atau konsep yang berfungsi untuk berkas di .github/CODEOWNERS yang otomatis menugaskan reviewer ahli berdasarkan folder yang diubah adalah",
            "options": [
              ".nojekyll",
              "Dependabot Security Updates",
              "CODEOWNERS",
              "concurrency: cancel-in-progress"
            ],
            "a": 2,
            "explain": "CODEOWNERS digunakan untuk berkas di .github/CODEOWNERS yang otomatis menugaskan reviewer ahli berdasarkan folder yang diubah."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Branch Protection & Rulesets), perintah atau konsep yang berfungsi untuk mewajibkan Squash atau Rebase merge agar grafik riwayat cabang utama tetap lurus adalah",
            "options": [
              "fail-fast: false",
              "Job Outputs",
              "docker/login-action",
              "Linear History Requirement"
            ],
            "a": 3,
            "explain": "Linear History Requirement digunakan untuk mewajibkan Squash atau Rebase merge agar grafik riwayat cabang utama tetap lurus."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Repository Rulesets` pada topik Branch Protection & Rulesets di GitHub?",
            "options": [
              "daftar periksa otomatis di deskripsi PR agar penulis menyertakan bukti tes dan tangkapan layar",
              "mewajibkan persetujuan manual dan batas cabang sebelum kredensial produksi dapat diakses",
              "kerentanan injeksi shell saat judul PR/Issue dimasukkan langsung ke blok run alih-alih lewat env",
              "aturan pelindung modern untuk mengunci cabang main dari push langsung dan penghapusan paksa"
            ],
            "a": 3,
            "explain": "Repository Rulesets berperan untuk aturan pelindung modern untuk mengunci cabang main dari push langsung dan penghapusan paksa."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Required Status Checks` pada topik Branch Protection & Rulesets di GitHub?",
            "options": [
              "mewajibkan seluruh pengujian CI lulus sebelum tombol Merge PR dapat ditekan",
              "celah kritis saat menjalankan kode tak tepercaya dari fork dengan akses penuh secrets repositori",
              "menghemat kuota rate limit API karena respons 304 Not Modified tidak dihitung pemakaian kuota",
              "memicu pipeline produksi otomatis ketika tag rilis baru v*.*.* diterbitkan"
            ],
            "a": 0,
            "explain": "Required Status Checks berperan untuk mewajibkan seluruh pengujian CI lulus sebelum tombol Merge PR dapat ditekan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Required Approving Reviews` pada topik Branch Protection & Rulesets di GitHub?",
            "options": [
              "membuka PR rilis khusus yang siap di-merge saat tim memutuskan menerbitkan versi baru",
              "mensyaratkan persetujuan minimal satu atau lebih reviewer sebelum kode masuk ke main",
              "memetakan kepemilikan review tiap paket dan direktori ke tim spesifik secara otomatis",
              "mengusulkan tambalan kode otomatis untuk peringatan kerentanan yang ditemukan CodeQL"
            ],
            "a": 1,
            "explain": "Required Approving Reviews berperan untuk mensyaratkan persetujuan minimal satu atau lebih reviewer sebelum kode masuk ke main."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `CODEOWNERS` pada topik Branch Protection & Rulesets di GitHub?",
            "options": [
              "membantu penulis merangkum perubahan besar PR secara jelas bagi reviewer",
              "mengemas alat CLI bahasa apa pun ke dalam Dockerfile agar portabel di runner Linux",
              "berkas di .github/CODEOWNERS yang otomatis menugaskan reviewer ahli berdasarkan folder yang diubah",
              "menjalankan aksi seperti /deploy-staging ketika anggota berwenang mengetik perintah di komentar PR"
            ],
            "a": 2,
            "explain": "CODEOWNERS berperan untuk berkas di .github/CODEOWNERS yang otomatis menugaskan reviewer ahli berdasarkan folder yang diubah."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Linear History Requirement` pada topik Branch Protection & Rulesets di GitHub?",
            "options": [
              "mencadangkan kode, Issues, dan Wiki secara berkala demi rencana keberlangsungan bisnis",
              "mengelola Issue lama tak aktif secara sopan tanpa menutup laporan bug valid terlalu cepat",
              "melindungi aplikasi dan rantai pasok CI/CD dari kerentanan pihak ketiga",
              "mewajibkan Squash atau Rebase merge agar grafik riwayat cabang utama tetap lurus"
            ],
            "a": 3,
            "explain": "Linear History Requirement berperan untuk mewajibkan Squash atau Rebase merge agar grafik riwayat cabang utama tetap lurus."
          }
        ]
      },
      {
        "id": "github-7",
        "level": "Dasar",
        "title": "GitHub Secrets & Environments",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada GitHub (GitHub Secrets & Environments), perintah atau konsep yang berfungsi untuk menyuntikkan kredensial terenkripsi ke workflow Actions tanpa menampilkannya di log adalah",
            "options": [
              "Deployment Environments",
              "Relative Base Path (./)",
              "${{ secrets.API_KEY }}",
              "Dependabot Alerts"
            ],
            "a": 2,
            "explain": "${{ secrets.API_KEY }} digunakan untuk menyuntikkan kredensial terenkripsi ke workflow Actions tanpa menampilkannya di log."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (GitHub Secrets & Environments), perintah atau konsep yang berfungsi untuk memisahkan rahasia staging dan produksi lengkap dengan aturan persetujuan manual reviewer adalah",
            "options": [
              "gh release create",
              "actions/cache",
              "retention-days",
              "Deployment Environments"
            ],
            "a": 3,
            "explain": "Deployment Environments digunakan untuk memisahkan rahasia staging dan produksi lengkap dengan aturan persetujuan manual reviewer."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (GitHub Secrets & Environments), perintah atau konsep yang berfungsi untuk menyensor otomatis nilai rahasia menjadi *** apabila tak sengaja tercetak di konsol runner adalah",
            "options": [
              "Automatic Log Masking",
              "GITHUB_STEP_SUMMARY",
              "schedule (cron)",
              "SARIF Report"
            ],
            "a": 0,
            "explain": "Automatic Log Masking digunakan untuk menyensor otomatis nilai rahasia menjadi *** apabila tak sengaja tercetak di konsol runner."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (GitHub Secrets & Environments), perintah atau konsep yang berfungsi untuk token sementara berjangka waktu otomatis yang disediakan tiap job untuk memanggil GitHub API adalah",
            "options": [
              "CodeQL",
              "GITHUB_TOKEN",
              "Prebuilds Codespaces",
              "Outside Collaborators"
            ],
            "a": 1,
            "explain": "GITHUB_TOKEN digunakan untuk token sementara berjangka waktu otomatis yang disediakan tiap job untuk memanggil GitHub API."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (GitHub Secrets & Environments), perintah atau konsep yang berfungsi untuk membatasi cakupan hak akses GITHUB_TOKEN sesuai prinsip hak istimewa minimal adalah",
            "options": [
              "Merge Queue",
              "id-token: write",
              "permissions: contents: read",
              "Actions Runner Controller (ARC)"
            ],
            "a": 2,
            "explain": "permissions: contents: read digunakan untuk membatasi cakupan hak akses GITHUB_TOKEN sesuai prinsip hak istimewa minimal."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks GitHub berikut agar dapat menyuntikkan kredensial terenkripsi ke workflow Actions tanpa menampilkannya di log:",
            "code": "env:\n  TOKEN: ${{ ___.DEPLOY_TOKEN }}",
            "accept": [
              "secrets"
            ],
            "explain": "Gunakan secrets untuk menyuntikkan kredensial terenkripsi ke workflow Actions tanpa menampilkannya di log."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Deployment Environments` pada topik GitHub Secrets & Environments di GitHub?",
            "options": [
              "toolkit resmi untuk membaca input, menetapkan output, dan menandai kegagalan job",
              "mewajibkan seluruh commit pada cabang produksi memiliki tanda tangan GPG/SSH terverifikasi",
              "menandai tugas ramah pemula agar kontributor baru mudah ikut berpartisipasi",
              "memisahkan rahasia staging dan produksi lengkap dengan aturan persetujuan manual reviewer"
            ],
            "a": 3,
            "explain": "Deployment Environments berperan untuk memisahkan rahasia staging dan produksi lengkap dengan aturan persetujuan manual reviewer."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Automatic Log Masking` pada topik GitHub Secrets & Environments di GitHub?",
            "options": [
              "menyensor otomatis nilai rahasia menjadi *** apabila tak sengaja tercetak di konsol runner",
              "melaporkan tautan Preview URL dan status deploy dari platform eksternal ke timeline PR",
              "standar keamanan modern bebas static key dan anti kebocoran kredensial",
              "halaman dokumentasi utama yang otomatis tampil di beranda repositori GitHub"
            ],
            "a": 0,
            "explain": "Automatic Log Masking berperan untuk menyensor otomatis nilai rahasia menjadi *** apabila tak sengaja tercetak di konsol runner."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `GITHUB_TOKEN` pada topik GitHub Secrets & Environments di GitHub?",
            "options": [
              "menandai repositori favorit dan mengikuti notifikasi aktivitas proyek",
              "token sementara berjangka waktu otomatis yang disediakan tiap job untuk memanggil GitHub API",
              "kata kunci di deskripsi PR yang otomatis menutup Issue terkait ketika PR di-merge",
              "menentukan pemicu event repositori yang menjalankan workflow otomatis"
            ],
            "a": 1,
            "explain": "GITHUB_TOKEN berperan untuk token sementara berjangka waktu otomatis yang disediakan tiap job untuk memanggil GitHub API."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `permissions: contents: read` pada topik GitHub Secrets & Environments di GitHub?",
            "options": [
              "lokasi berkas YAML yang mendefinisikan alur otomatisasi CI/CD GitHub Actions",
              "melihat daftar Issue terbuka pada repositori aktif lewat baris perintah",
              "membatasi cakupan hak akses GITHUB_TOKEN sesuai prinsip hak istimewa minimal",
              "mewajibkan Squash atau Rebase merge agar grafik riwayat cabang utama tetap lurus"
            ],
            "a": 2,
            "explain": "permissions: contents: read berperan untuk membatasi cakupan hak akses GITHUB_TOKEN sesuai prinsip hak istimewa minimal."
          }
        ]
      },
      {
        "id": "github-8",
        "level": "Dasar",
        "title": "GitHub Pages",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada GitHub (GitHub Pages), perintah atau konsep yang berfungsi untuk hosting situs web statis gratis (dokumentasi/portofolio/PWA) langsung dari repositori adalah",
            "options": [
              "Pin Action to Commit SHA",
              "GitHub Pages",
              "Package Visibility & Retention",
              "GitHub Codespaces"
            ],
            "a": 1,
            "explain": "GitHub Pages digunakan untuk hosting situs web statis gratis (dokumentasi/portofolio/PWA) langsung dari repositori."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (GitHub Pages), perintah atau konsep yang berfungsi untuk menerbitkan artefak hasil build Vite/Next/Astro ke GitHub Pages lewat GitHub Actions adalah",
            "options": [
              "devcontainer.json",
              "GitHub Apps",
              "actions/deploy-pages",
              "GitHub Insights & Pulse"
            ],
            "a": 2,
            "explain": "actions/deploy-pages digunakan untuk menerbitkan artefak hasil build Vite/Next/Astro ke GitHub Pages lewat GitHub Actions."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (GitHub Pages), perintah atau konsep yang berfungsi untuk menghubungkan domain sendiri ke GitHub Pages dengan sertifikat TLS Let’s Encrypt otomatis adalah",
            "options": [
              "Funding (.github/FUNDING.yml)",
              "Self-Hosted Runner",
              "Minimal Token Permissions",
              "Custom Domain + Enforce HTTPS"
            ],
            "a": 3,
            "explain": "Custom Domain + Enforce HTTPS digunakan untuk menghubungkan domain sendiri ke GitHub Pages dengan sertifikat TLS Let’s Encrypt otomatis."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (GitHub Pages), perintah atau konsep yang berfungsi untuk memastikan aset JS/CSS tetap termuat benar saat situs di-host pada subfolder /nama-repo/ adalah",
            "options": [
              "Relative Base Path (./)",
              "Script Injection (${{ github.event... }})",
              "actions/github-script",
              "Path Filters (paths:)"
            ],
            "a": 0,
            "explain": "Relative Base Path (./) digunakan untuk memastikan aset JS/CSS tetap termuat benar saat situs di-host pada subfolder /nama-repo/."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (GitHub Pages), perintah atau konsep yang berfungsi untuk menonaktifkan pemrosesan Jekyll bawaan agar folder berawalan garis bawah (_next/assets) tidak hilang adalah",
            "options": [
              "Tag-Triggered Deploy",
              ".nojekyll",
              "dorny/paths-filter",
              "Human-in-the-Loop Review"
            ],
            "a": 1,
            "explain": ".nojekyll digunakan untuk menonaktifkan pemrosesan Jekyll bawaan agar folder berawalan garis bawah (_next/assets) tidak hilang."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `GitHub Pages` pada topik GitHub Pages di GitHub?",
            "options": [
              "mengelompokkan pembaruan paket minor Dependabot menjadi satu PR mingguan agar tidak bising",
              "hosting situs web statis gratis (dokumentasi/portofolio/PWA) langsung dari repositori",
              "membuat salinan independen repositori orang lain ke akun sendiri untuk berkontribusi",
              "merangkum banyak commit PR menjadi satu commit rapi saat digabung ke cabang utama"
            ],
            "a": 1,
            "explain": "GitHub Pages berperan untuk hosting situs web statis gratis (dokumentasi/portofolio/PWA) langsung dari repositori."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `actions/deploy-pages` pada topik GitHub Pages di GitHub?",
            "options": [
              "menawarkan perbaikan kode langsung di komentar review agar bisa di-commit satu klik oleh penulis",
              "papan Kanban, tabel, dan roadmap interaktif yang tersinkron otomatis dengan Issues & PR",
              "menerbitkan artefak hasil build Vite/Next/Astro ke GitHub Pages lewat GitHub Actions",
              "mengambil dan berpindah ke cabang sebuah Pull Request secara instan untuk pengujian lokal"
            ],
            "a": 2,
            "explain": "actions/deploy-pages berperan untuk menerbitkan artefak hasil build Vite/Next/Astro ke GitHub Pages lewat GitHub Actions."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Custom Domain + Enforce HTTPS` pada topik GitHub Pages di GitHub?",
            "options": [
              "membuat Pull Request baru langsung dari terminal tanpa membuka browser",
              "mensyaratkan persetujuan minimal satu atau lebih reviewer sebelum kode masuk ke main",
              "membatasi cakupan hak akses GITHUB_TOKEN sesuai prinsip hak istimewa minimal",
              "menghubungkan domain sendiri ke GitHub Pages dengan sertifikat TLS Let’s Encrypt otomatis"
            ],
            "a": 3,
            "explain": "Custom Domain + Enforce HTTPS berperan untuk menghubungkan domain sendiri ke GitHub Pages dengan sertifikat TLS Let’s Encrypt otomatis."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Relative Base Path (./)` pada topik GitHub Pages di GitHub?",
            "options": [
              "memastikan aset JS/CSS tetap termuat benar saat situs di-host pada subfolder /nama-repo/",
              "token sementara berjangka waktu otomatis yang disediakan tiap job untuk memanggil GitHub API",
              "mengemas tag Git menjadi halaman rilis resmi lengkap dengan catatan perubahan dan lampiran biner",
              "memindai repositori secara berkelanjutan untuk menemukan API key atau token yang bocor"
            ],
            "a": 0,
            "explain": "Relative Base Path (./) berperan untuk memastikan aset JS/CSS tetap termuat benar saat situs di-host pada subfolder /nama-repo/."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `.nojekyll` pada topik GitHub Pages di GitHub?",
            "options": [
              "membuka Pull Request otomatis untuk menaikkan versi paket rentan ke versi aman",
              "menonaktifkan pemrosesan Jekyll bawaan agar folder berawalan garis bawah (_next/assets) tidak hilang",
              "membatalkan run CI lama pada PR yang sama otomatis ketika push baru masuk",
              "mengizinkan satu berkas workflow dipanggil ulang oleh repositori lain agar tidak duplikasi YAML"
            ],
            "a": 1,
            "explain": ".nojekyll berperan untuk menonaktifkan pemrosesan Jekyll bawaan agar folder berawalan garis bawah (_next/assets) tidak hilang."
          }
        ]
      },
      {
        "id": "github-9",
        "level": "Dasar",
        "title": "Releases & Changelog Otomatis",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada GitHub (Releases & Changelog Otomatis), perintah atau konsep yang berfungsi untuk mengemas tag Git menjadi halaman rilis resmi lengkap dengan catatan perubahan dan lampiran biner adalah",
            "options": [
              "GitHub Releases",
              "Artifact Attestations",
              "pull_request_target Pitfall",
              "Conditional Requests (ETag)"
            ],
            "a": 0,
            "explain": "GitHub Releases digunakan untuk mengemas tag Git menjadi halaman rilis resmi lengkap dengan catatan perubahan dan lampiran biner."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Releases & Changelog Otomatis), perintah atau konsep yang berfungsi untuk menyusun otomatis daftar PR yang di-merge dan kontributor baru sejak tag terakhir adalah",
            "options": [
              "GraphQL API v4",
              "Generate Release Notes",
              "Automated Release PR",
              "Granular CODEOWNERS"
            ],
            "a": 1,
            "explain": "Generate Release Notes digunakan untuk menyusun otomatis daftar PR yang di-merge dan kontributor baru sejak tag terakhir."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Releases & Changelog Otomatis), perintah atau konsep yang berfungsi untuk menandai versi beta/RC agar pengguna tahu rilis tersebut belum berstatus produksi stabil adalah",
            "options": [
              "Artifact Compression & Pruning",
              "PR Summary Generation",
              "Pre-release Flag",
              "Docker Container Action"
            ],
            "a": 2,
            "explain": "Pre-release Flag digunakan untuk menandai versi beta/RC agar pengguna tahu rilis tersebut belum berstatus produksi stabil."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Releases & Changelog Otomatis), perintah atau konsep yang berfungsi untuk melampirkan berkas installer (.zip, .exe, .AppImage) yang dapat diunduh langsung pengguna adalah",
            "options": [
              "Bundling Action (ncc/esbuild)",
              "Backup Metadata & Repo",
              "Stale Bot Kebijaksanaan",
              "Release Assets"
            ],
            "a": 3,
            "explain": "Release Assets digunakan untuk melampirkan berkas installer (.zip, .exe, .AppImage) yang dapat diunduh langsung pengguna."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Releases & Changelog Otomatis), perintah atau konsep yang berfungsi untuk membuat tag dan menerbitkan rilis GitHub baru secara otomatis dari pipeline CI adalah",
            "options": [
              "gh release create",
              "Good First Issue Label",
              "Matrix + Cache + Concurrency",
              "LICENSE File"
            ],
            "a": 0,
            "explain": "gh release create digunakan untuk membuat tag dan menerbitkan rilis GitHub baru secara otomatis dari pipeline CI."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `GitHub Releases` pada topik Releases & Changelog Otomatis di GitHub?",
            "options": [
              "mengemas tag Git menjadi halaman rilis resmi lengkap dengan catatan perubahan dan lampiran biner",
              "aturan pelindung modern untuk mengunci cabang main dari push langsung dan penghapusan paksa",
              "menyensor otomatis nilai rahasia menjadi *** apabila tak sengaja tercetak di konsol runner",
              "menonaktifkan pemrosesan Jekyll bawaan agar folder berawalan garis bawah (_next/assets) tidak hilang"
            ],
            "a": 0,
            "explain": "GitHub Releases berperan untuk mengemas tag Git menjadi halaman rilis resmi lengkap dengan catatan perubahan dan lampiran biner."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Generate Release Notes` pada topik Releases & Changelog Otomatis di GitHub?",
            "options": [
              "memastikan aset JS/CSS tetap termuat benar saat situs di-host pada subfolder /nama-repo/",
              "menyusun otomatis daftar PR yang di-merge dan kontributor baru sejak tag terakhir",
              "memberi peringatan otomatis saat ada kerentanan CVE pada dependensi package.json atau composer.json",
              "membiarkan seluruh kombinasi matrix selesai meski salah satu OS gagal agar diagnosa lengkap"
            ],
            "a": 1,
            "explain": "Generate Release Notes berperan untuk menyusun otomatis daftar PR yang di-merge dan kontributor baru sejak tag terakhir."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Pre-release Flag` pada topik Releases & Changelog Otomatis di GitHub?",
            "options": [
              "menyimpan folder dependensi atau hasil kompilasi antar eksekusi workflow untuk mempercepat CI",
              "mengatur lama penyimpanan artefak (mis. 7 hari) guna menghemat kuota penyimpanan Actions",
              "menandai versi beta/RC agar pengguna tahu rilis tersebut belum berstatus produksi stabil",
              "registri Docker/OCI terintegrasi GitHub untuk menyimpan dan mendistribusikan image container"
            ],
            "a": 2,
            "explain": "Pre-release Flag berperan untuk menandai versi beta/RC agar pengguna tahu rilis tersebut belum berstatus produksi stabil."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Release Assets` pada topik Releases & Changelog Otomatis di GitHub?",
            "options": [
              "menjalankan workflow berkala seperti pemindaian keamanan malam atau pembersihan cache",
              "format standar hasil pemindaian keamanan yang ditampilkan langsung di tab Security Code Scanning",
              "membagikan pratinjau aplikasi yang berjalan di dalam Codespace melalui URL HTTPS terautentikasi",
              "melampirkan berkas installer (.zip, .exe, .AppImage) yang dapat diunduh langsung pengguna"
            ],
            "a": 3,
            "explain": "Release Assets berperan untuk melampirkan berkas installer (.zip, .exe, .AppImage) yang dapat diunduh langsung pengguna."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `gh release create` pada topik Releases & Changelog Otomatis di GitHub?",
            "options": [
              "membuat tag dan menerbitkan rilis GitHub baru secara otomatis dari pipeline CI",
              "membangun dan meng-cache dependensi terlebih dahulu agar pembukaan Codespace hanya butuh beberapa detik",
              "memberikan akses hanya ke satu repositori tertentu bagi kontraktor tanpa akses tingkat organisasi",
              "menukar token OIDC GitHub menjadi kredensial sementara cloud tanpa menyimpan AWS_SECRET_ACCESS_KEY"
            ],
            "a": 0,
            "explain": "gh release create berperan untuk membuat tag dan menerbitkan rilis GitHub baru secara otomatis dari pipeline CI."
          }
        ]
      },
      {
        "id": "github-10",
        "level": "Dasar",
        "title": "Keamanan: Dependabot & Secret Scanning",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada GitHub (Keamanan: Dependabot & Secret Scanning), perintah atau konsep yang berfungsi untuk memberi peringatan otomatis saat ada kerentanan CVE pada dependensi package.json atau composer.json adalah",
            "options": [
              "Issue Forms per Package",
              "@actions/core & @actions/exec",
              "Branch Signing Enforcement",
              "Dependabot Alerts"
            ],
            "a": 3,
            "explain": "Dependabot Alerts digunakan untuk memberi peringatan otomatis saat ada kerentanan CVE pada dependensi package.json atau composer.json."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Keamanan: Dependabot & Secret Scanning), perintah atau konsep yang berfungsi untuk membuka Pull Request otomatis untuk menaikkan versi paket rentan ke versi aman adalah",
            "options": [
              "Dependabot Security Updates",
              "Repository Archiving",
              "Deployment Status API",
              "OIDC + Environments + Push Protection"
            ],
            "a": 0,
            "explain": "Dependabot Security Updates digunakan untuk membuka Pull Request otomatis untuk menaikkan versi paket rentan ke versi aman."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Keamanan: Dependabot & Secret Scanning), perintah atau konsep yang berfungsi untuk memindai repositori secara berkelanjutan untuk menemukan API key atau token yang bocor adalah",
            "options": [
              "Rulesets + CODEOWNERS + CI Checks",
              "Secret Scanning",
              "Star & Watch",
              "Closes #123"
            ],
            "a": 1,
            "explain": "Secret Scanning digunakan untuk memindai repositori secara berkelanjutan untuk menemukan API key atau token yang bocor."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Keamanan: Dependabot & Secret Scanning), perintah atau konsep yang berfungsi untuk memblokir git push secara proaktif sebelum kredensial rahasia sempat tercatat di GitHub adalah",
            "options": [
              "Squash & Merge",
              ".github/workflows/*.yml",
              "Push Protection",
              "gh issue list"
            ],
            "a": 2,
            "explain": "Push Protection digunakan untuk memblokir git push secara proaktif sebelum kredensial rahasia sempat tercatat di GitHub."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Keamanan: Dependabot & Secret Scanning), perintah atau konsep yang berfungsi untuk menyediakan panduan pelaporan kerentanan secara bertanggung jawab (private vulnerability reporting) adalah",
            "options": [
              "gh pr checkout",
              "CODEOWNERS",
              "GitHub Pages",
              "SECURITY.md"
            ],
            "a": 3,
            "explain": "SECURITY.md digunakan untuk menyediakan panduan pelaporan kerentanan secara bertanggung jawab (private vulnerability reporting)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Dependabot Alerts` pada topik Keamanan: Dependabot & Secret Scanning di GitHub?",
            "options": [
              "mengambil artefak dari job sebelumnya untuk dipakai pada tahap deployment",
              "menambahkan tombol pemicu manual lengkap dengan parameter input di tab Actions",
              "mesin analisis kode semantik GitHub yang mendeteksi celah SQLi, XSS, dan path traversal di PR",
              "memberi peringatan otomatis saat ada kerentanan CVE pada dependensi package.json atau composer.json"
            ],
            "a": 3,
            "explain": "Dependabot Alerts berperan untuk memberi peringatan otomatis saat ada kerentanan CVE pada dependensi package.json atau composer.json."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Dependabot Security Updates` pada topik Keamanan: Dependabot & Secret Scanning di GitHub?",
            "options": [
              "membuka Pull Request otomatis untuk menaikkan versi paket rentan ke versi aman",
              "mengatur visibilitas publik/privat serta penghapusan otomatis tag image lama",
              "lingkungan pengembangan cloud berbasis container siap pakai langsung dari browser atau VS Code",
              "menguji dan menggabungkan antrean PR secara berurutan agar cabang main yang sibuk tak pernah rusak"
            ],
            "a": 0,
            "explain": "Dependabot Security Updates berperan untuk membuka Pull Request otomatis untuk menaikkan versi paket rentan ke versi aman."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Secret Scanning` pada topik Keamanan: Dependabot & Secret Scanning di GitHub?",
            "options": [
              "integrasi bot terautentikasi dengan token berumur pendek yang jauh lebih aman daripada akun mesin",
              "memindai repositori secara berkelanjutan untuk menemukan API key atau token yang bocor",
              "memantau kecepatan penyelesaian PR, aktivitas kontributor, dan kesehatan repositori",
              "menghancurkan runner segera setelah satu job tuntas agar lingkungan selalu bersih dan aman"
            ],
            "a": 1,
            "explain": "Secret Scanning berperan untuk memindai repositori secara berkelanjutan untuk menemukan API key atau token yang bocor."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Push Protection` pada topik Keamanan: Dependabot & Secret Scanning di GitHub?",
            "options": [
              "menjalankan job GitHub Actions pada mesin sendiri yang punya akses jaringan privat atau GPU khusus",
              "menetapkan permissions: {} di tingkat atas lalu hanya membuka izin per job yang membutuhkan",
              "memblokir git push secara proaktif sebelum kredensial rahasia sempat tercatat di GitHub",
              "memverifikasi HMAC-SHA256 payload webhook agar server penerima aman dari permintaan palsu"
            ],
            "a": 2,
            "explain": "Push Protection berperan untuk memblokir git push secara proaktif sebelum kredensial rahasia sempat tercatat di GitHub."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `SECURITY.md` pada topik Keamanan: Dependabot & Secret Scanning di GitHub?",
            "options": [
              "menulis skrip otomasi JavaScript menggunakan Octokit terautentikasi langsung di dalam YAML workflow",
              "hanya menjalankan workflow backend bila file di folder api/ berubah agar menghemat menit CI",
              "menjaga integritas puluhan PR harian di monorepo tanpa saling merusak build",
              "menyediakan panduan pelaporan kerentanan secara bertanggung jawab (private vulnerability reporting)"
            ],
            "a": 3,
            "explain": "SECURITY.md berperan untuk menyediakan panduan pelaporan kerentanan secara bertanggung jawab (private vulnerability reporting)."
          }
        ]
      },
      {
        "id": "github-11",
        "level": "Menengah",
        "title": "Matrix Strategy & Caching di Actions",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada GitHub (Matrix Strategy & Caching di Actions), perintah atau konsep yang berfungsi untuk menjalankan job pengujian secara paralel lintas beberapa versi Node.js dan OS sekaligus adalah",
            "options": [
              "Repository",
              "Suggested Changes",
              "strategy.matrix",
              "GitHub Projects"
            ],
            "a": 2,
            "explain": "strategy.matrix digunakan untuk menjalankan job pengujian secara paralel lintas beberapa versi Node.js dan OS sekaligus."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Matrix Strategy & Caching di Actions), perintah atau konsep yang berfungsi untuk menyimpan folder dependensi atau hasil kompilasi antar eksekusi workflow untuk mempercepat CI adalah",
            "options": [
              "Milestones",
              "gh pr create",
              "Required Approving Reviews",
              "actions/cache"
            ],
            "a": 3,
            "explain": "actions/cache digunakan untuk menyimpan folder dependensi atau hasil kompilasi antar eksekusi workflow untuk mempercepat CI."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Matrix Strategy & Caching di Actions), perintah atau konsep yang berfungsi untuk membiarkan seluruh kombinasi matrix selesai meski salah satu OS gagal agar diagnosa lengkap adalah",
            "options": [
              "fail-fast: false",
              "Required Status Checks",
              "GITHUB_TOKEN",
              "GitHub Releases"
            ],
            "a": 0,
            "explain": "fail-fast: false digunakan untuk membiarkan seluruh kombinasi matrix selesai meski salah satu OS gagal agar diagnosa lengkap."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Matrix Strategy & Caching di Actions), perintah atau konsep yang berfungsi untuk membatalkan run CI lama pada PR yang sama otomatis ketika push baru masuk adalah",
            "options": [
              ".nojekyll",
              "concurrency: cancel-in-progress",
              "Dependabot Security Updates",
              "workflow_call"
            ],
            "a": 1,
            "explain": "concurrency: cancel-in-progress digunakan untuk membatalkan run CI lama pada PR yang sama otomatis ketika push baru masuk."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Matrix Strategy & Caching di Actions), perintah atau konsep yang berfungsi untuk menjadwalkan job deploy hanya berjalan setelah job lint dan test berhasil lulus adalah",
            "options": [
              "fail-fast: false",
              "Job Outputs",
              "needs: [lint, test]",
              "docker/login-action"
            ],
            "a": 2,
            "explain": "needs: [lint, test] digunakan untuk menjadwalkan job deploy hanya berjalan setelah job lint dan test berhasil lulus."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `strategy.matrix` pada topik Matrix Strategy & Caching di Actions di GitHub?",
            "options": [
              "daftar periksa otomatis di deskripsi PR agar penulis menyertakan bukti tes dan tangkapan layar",
              "mewajibkan persetujuan manual dan batas cabang sebelum kredensial produksi dapat diakses",
              "menjalankan job pengujian secara paralel lintas beberapa versi Node.js dan OS sekaligus",
              "kerentanan injeksi shell saat judul PR/Issue dimasukkan langsung ke blok run alih-alih lewat env"
            ],
            "a": 2,
            "explain": "strategy.matrix berperan untuk menjalankan job pengujian secara paralel lintas beberapa versi Node.js dan OS sekaligus."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `actions/cache` pada topik Matrix Strategy & Caching di Actions di GitHub?",
            "options": [
              "celah kritis saat menjalankan kode tak tepercaya dari fork dengan akses penuh secrets repositori",
              "menghemat kuota rate limit API karena respons 304 Not Modified tidak dihitung pemakaian kuota",
              "memicu pipeline produksi otomatis ketika tag rilis baru v*.*.* diterbitkan",
              "menyimpan folder dependensi atau hasil kompilasi antar eksekusi workflow untuk mempercepat CI"
            ],
            "a": 3,
            "explain": "actions/cache berperan untuk menyimpan folder dependensi atau hasil kompilasi antar eksekusi workflow untuk mempercepat CI."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `fail-fast: false` pada topik Matrix Strategy & Caching di Actions di GitHub?",
            "options": [
              "membiarkan seluruh kombinasi matrix selesai meski salah satu OS gagal agar diagnosa lengkap",
              "membuka PR rilis khusus yang siap di-merge saat tim memutuskan menerbitkan versi baru",
              "memetakan kepemilikan review tiap paket dan direktori ke tim spesifik secara otomatis",
              "mengusulkan tambalan kode otomatis untuk peringatan kerentanan yang ditemukan CodeQL"
            ],
            "a": 0,
            "explain": "fail-fast: false berperan untuk membiarkan seluruh kombinasi matrix selesai meski salah satu OS gagal agar diagnosa lengkap."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `concurrency: cancel-in-progress` pada topik Matrix Strategy & Caching di Actions di GitHub?",
            "options": [
              "membantu penulis merangkum perubahan besar PR secara jelas bagi reviewer",
              "membatalkan run CI lama pada PR yang sama otomatis ketika push baru masuk",
              "mengemas alat CLI bahasa apa pun ke dalam Dockerfile agar portabel di runner Linux",
              "menjalankan aksi seperti /deploy-staging ketika anggota berwenang mengetik perintah di komentar PR"
            ],
            "a": 1,
            "explain": "concurrency: cancel-in-progress berperan untuk membatalkan run CI lama pada PR yang sama otomatis ketika push baru masuk."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `needs: [lint, test]` pada topik Matrix Strategy & Caching di Actions di GitHub?",
            "options": [
              "mencadangkan kode, Issues, dan Wiki secara berkala demi rencana keberlangsungan bisnis",
              "mengelola Issue lama tak aktif secara sopan tanpa menutup laporan bug valid terlalu cepat",
              "menjadwalkan job deploy hanya berjalan setelah job lint dan test berhasil lulus",
              "melindungi aplikasi dan rantai pasok CI/CD dari kerentanan pihak ketiga"
            ],
            "a": 2,
            "explain": "needs: [lint, test] berperan untuk menjadwalkan job deploy hanya berjalan setelah job lint dan test berhasil lulus."
          }
        ]
      },
      {
        "id": "github-12",
        "level": "Menengah",
        "title": "Artifacts & Job Summaries",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada GitHub (Artifacts & Job Summaries), perintah atau konsep yang berfungsi untuk menyimpan hasil build, laporan coverage, atau screenshot Playwright gagal agar bisa diunduh adalah",
            "options": [
              "Deployment Environments",
              "actions/upload-artifact",
              "Relative Base Path (./)",
              "Dependabot Alerts"
            ],
            "a": 1,
            "explain": "actions/upload-artifact digunakan untuk menyimpan hasil build, laporan coverage, atau screenshot Playwright gagal agar bisa diunduh."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Artifacts & Job Summaries), perintah atau konsep yang berfungsi untuk mengambil artefak dari job sebelumnya untuk dipakai pada tahap deployment adalah",
            "options": [
              "gh release create",
              "actions/cache",
              "actions/download-artifact",
              "retention-days"
            ],
            "a": 2,
            "explain": "actions/download-artifact digunakan untuk mengambil artefak dari job sebelumnya untuk dipakai pada tahap deployment."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Artifacts & Job Summaries), perintah atau konsep yang berfungsi untuk menulis ringkasan Markdown tabel dan status langsung ke halaman utama ringkasan workflow adalah",
            "options": [
              "schedule (cron)",
              "SARIF Report",
              "Port Forwarding Codespace",
              "GITHUB_STEP_SUMMARY"
            ],
            "a": 3,
            "explain": "GITHUB_STEP_SUMMARY digunakan untuk menulis ringkasan Markdown tabel dan status langsung ke halaman utama ringkasan workflow."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Artifacts & Job Summaries), perintah atau konsep yang berfungsi untuk mengatur lama penyimpanan artefak (mis. 7 hari) guna menghemat kuota penyimpanan Actions adalah",
            "options": [
              "retention-days",
              "CodeQL",
              "Prebuilds Codespaces",
              "Outside Collaborators"
            ],
            "a": 0,
            "explain": "retention-days digunakan untuk mengatur lama penyimpanan artefak (mis. 7 hari) guna menghemat kuota penyimpanan Actions."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Artifacts & Job Summaries), perintah atau konsep yang berfungsi untuk meneruskan nilai string singkat (seperti tag versi) dari satu job ke job berikutnya adalah",
            "options": [
              "Merge Queue",
              "Job Outputs",
              "id-token: write",
              "Actions Runner Controller (ARC)"
            ],
            "a": 1,
            "explain": "Job Outputs digunakan untuk meneruskan nilai string singkat (seperti tag versi) dari satu job ke job berikutnya."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `actions/upload-artifact` pada topik Artifacts & Job Summaries di GitHub?",
            "options": [
              "menahan job E2E berat hingga PR keluar dari status Draft untuk efisiensi biaya runner",
              "menyimpan hasil build, laporan coverage, atau screenshot Playwright gagal agar bisa diunduh",
              "memberikan panduan arsitektur dan konvensi kode proyek agar saran AI konsisten",
              "mengemas dependensi JavaScript Action ke dist/ agar runner langsung mengeksekusi tanpa npm install"
            ],
            "a": 1,
            "explain": "actions/upload-artifact berperan untuk menyimpan hasil build, laporan coverage, atau screenshot Playwright gagal agar bisa diunduh."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `actions/download-artifact` pada topik Artifacts & Job Summaries di GitHub?",
            "options": [
              "toolkit resmi untuk membaca input, menetapkan output, dan menandai kegagalan job",
              "mewajibkan seluruh commit pada cabang produksi memiliki tanda tangan GPG/SSH terverifikasi",
              "mengambil artefak dari job sebelumnya untuk dipakai pada tahap deployment",
              "menandai tugas ramah pemula agar kontributor baru mudah ikut berpartisipasi"
            ],
            "a": 2,
            "explain": "actions/download-artifact berperan untuk mengambil artefak dari job sebelumnya untuk dipakai pada tahap deployment."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `GITHUB_STEP_SUMMARY` pada topik Artifacts & Job Summaries di GitHub?",
            "options": [
              "melaporkan tautan Preview URL dan status deploy dari platform eksternal ke timeline PR",
              "standar keamanan modern bebas static key dan anti kebocoran kredensial",
              "halaman dokumentasi utama yang otomatis tampil di beranda repositori GitHub",
              "menulis ringkasan Markdown tabel dan status langsung ke halaman utama ringkasan workflow"
            ],
            "a": 3,
            "explain": "GITHUB_STEP_SUMMARY berperan untuk menulis ringkasan Markdown tabel dan status langsung ke halaman utama ringkasan workflow."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `retention-days` pada topik Artifacts & Job Summaries di GitHub?",
            "options": [
              "mengatur lama penyimpanan artefak (mis. 7 hari) guna menghemat kuota penyimpanan Actions",
              "menandai repositori favorit dan mengikuti notifikasi aktivitas proyek",
              "kata kunci di deskripsi PR yang otomatis menutup Issue terkait ketika PR di-merge",
              "menentukan pemicu event repositori yang menjalankan workflow otomatis"
            ],
            "a": 0,
            "explain": "retention-days berperan untuk mengatur lama penyimpanan artefak (mis. 7 hari) guna menghemat kuota penyimpanan Actions."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Job Outputs` pada topik Artifacts & Job Summaries di GitHub?",
            "options": [
              "lokasi berkas YAML yang mendefinisikan alur otomatisasi CI/CD GitHub Actions",
              "meneruskan nilai string singkat (seperti tag versi) dari satu job ke job berikutnya",
              "melihat daftar Issue terbuka pada repositori aktif lewat baris perintah",
              "mewajibkan Squash atau Rebase merge agar grafik riwayat cabang utama tetap lurus"
            ],
            "a": 1,
            "explain": "Job Outputs berperan untuk meneruskan nilai string singkat (seperti tag versi) dari satu job ke job berikutnya."
          }
        ]
      },
      {
        "id": "github-13",
        "level": "Menengah",
        "title": "Reusable Workflows & Composite Actions",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada GitHub (Reusable Workflows & Composite Actions), perintah atau konsep yang berfungsi untuk mengizinkan satu berkas workflow dipanggil ulang oleh repositori lain agar tidak duplikasi YAML adalah",
            "options": [
              "workflow_call",
              "Pin Action to Commit SHA",
              "Package Visibility & Retention",
              "GitHub Codespaces"
            ],
            "a": 0,
            "explain": "workflow_call digunakan untuk mengizinkan satu berkas workflow dipanggil ulang oleh repositori lain agar tidak duplikasi YAML."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Reusable Workflows & Composite Actions), perintah atau konsep yang berfungsi untuk menggabungkan beberapa langkah berulang menjadi satu aksi lokal di .github/actions/ adalah",
            "options": [
              "devcontainer.json",
              "Composite Action",
              "GitHub Apps",
              "GitHub Insights & Pulse"
            ],
            "a": 1,
            "explain": "Composite Action digunakan untuk menggabungkan beberapa langkah berulang menjadi satu aksi lokal di .github/actions/."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Reusable Workflows & Composite Actions), perintah atau konsep yang berfungsi untuk mengunci aksi pihak ketiga ke hash commit 40 karakter penuh demi mencegah serangan supply-chain adalah",
            "options": [
              "Funding (.github/FUNDING.yml)",
              "Self-Hosted Runner",
              "Pin Action to Commit SHA",
              "Minimal Token Permissions"
            ],
            "a": 2,
            "explain": "Pin Action to Commit SHA digunakan untuk mengunci aksi pihak ketiga ke hash commit 40 karakter penuh demi mencegah serangan supply-chain."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Reusable Workflows & Composite Actions), perintah atau konsep yang berfungsi untuk menambahkan tombol pemicu manual lengkap dengan parameter input di tab Actions adalah",
            "options": [
              "Script Injection (${{ github.event... }})",
              "actions/github-script",
              "Path Filters (paths:)",
              "workflow_dispatch"
            ],
            "a": 3,
            "explain": "workflow_dispatch digunakan untuk menambahkan tombol pemicu manual lengkap dengan parameter input di tab Actions."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Reusable Workflows & Composite Actions), perintah atau konsep yang berfungsi untuk menjalankan workflow berkala seperti pemindaian keamanan malam atau pembersihan cache adalah",
            "options": [
              "schedule (cron)",
              "Tag-Triggered Deploy",
              "dorny/paths-filter",
              "Human-in-the-Loop Review"
            ],
            "a": 0,
            "explain": "schedule (cron) digunakan untuk menjalankan workflow berkala seperti pemindaian keamanan malam atau pembersihan cache."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `workflow_call` pada topik Reusable Workflows & Composite Actions di GitHub?",
            "options": [
              "mengizinkan satu berkas workflow dipanggil ulang oleh repositori lain agar tidak duplikasi YAML",
              "mengelompokkan pembaruan paket minor Dependabot menjadi satu PR mingguan agar tidak bising",
              "membuat salinan independen repositori orang lain ke akun sendiri untuk berkontribusi",
              "merangkum banyak commit PR menjadi satu commit rapi saat digabung ke cabang utama"
            ],
            "a": 0,
            "explain": "workflow_call berperan untuk mengizinkan satu berkas workflow dipanggil ulang oleh repositori lain agar tidak duplikasi YAML."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Composite Action` pada topik Reusable Workflows & Composite Actions di GitHub?",
            "options": [
              "menawarkan perbaikan kode langsung di komentar review agar bisa di-commit satu klik oleh penulis",
              "menggabungkan beberapa langkah berulang menjadi satu aksi lokal di .github/actions/",
              "papan Kanban, tabel, dan roadmap interaktif yang tersinkron otomatis dengan Issues & PR",
              "mengambil dan berpindah ke cabang sebuah Pull Request secara instan untuk pengujian lokal"
            ],
            "a": 1,
            "explain": "Composite Action berperan untuk menggabungkan beberapa langkah berulang menjadi satu aksi lokal di .github/actions/."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Pin Action to Commit SHA` pada topik Reusable Workflows & Composite Actions di GitHub?",
            "options": [
              "membuat Pull Request baru langsung dari terminal tanpa membuka browser",
              "mensyaratkan persetujuan minimal satu atau lebih reviewer sebelum kode masuk ke main",
              "mengunci aksi pihak ketiga ke hash commit 40 karakter penuh demi mencegah serangan supply-chain",
              "membatasi cakupan hak akses GITHUB_TOKEN sesuai prinsip hak istimewa minimal"
            ],
            "a": 2,
            "explain": "Pin Action to Commit SHA berperan untuk mengunci aksi pihak ketiga ke hash commit 40 karakter penuh demi mencegah serangan supply-chain."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `workflow_dispatch` pada topik Reusable Workflows & Composite Actions di GitHub?",
            "options": [
              "token sementara berjangka waktu otomatis yang disediakan tiap job untuk memanggil GitHub API",
              "mengemas tag Git menjadi halaman rilis resmi lengkap dengan catatan perubahan dan lampiran biner",
              "memindai repositori secara berkelanjutan untuk menemukan API key atau token yang bocor",
              "menambahkan tombol pemicu manual lengkap dengan parameter input di tab Actions"
            ],
            "a": 3,
            "explain": "workflow_dispatch berperan untuk menambahkan tombol pemicu manual lengkap dengan parameter input di tab Actions."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `schedule (cron)` pada topik Reusable Workflows & Composite Actions di GitHub?",
            "options": [
              "menjalankan workflow berkala seperti pemindaian keamanan malam atau pembersihan cache",
              "membuka Pull Request otomatis untuk menaikkan versi paket rentan ke versi aman",
              "membatalkan run CI lama pada PR yang sama otomatis ketika push baru masuk",
              "mengizinkan satu berkas workflow dipanggil ulang oleh repositori lain agar tidak duplikasi YAML"
            ],
            "a": 0,
            "explain": "schedule (cron) berperan untuk menjalankan workflow berkala seperti pemindaian keamanan malam atau pembersihan cache."
          }
        ]
      },
      {
        "id": "github-14",
        "level": "Menengah",
        "title": "GitHub Packages & Container Registry (GHCR)",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada GitHub (GitHub Packages & Container Registry (GHCR)), perintah atau konsep yang berfungsi untuk registri Docker/OCI terintegrasi GitHub untuk menyimpan dan mendistribusikan image container adalah",
            "options": [
              "Artifact Attestations",
              "pull_request_target Pitfall",
              "Conditional Requests (ETag)",
              "ghcr.io"
            ],
            "a": 3,
            "explain": "ghcr.io digunakan untuk registri Docker/OCI terintegrasi GitHub untuk menyimpan dan mendistribusikan image container."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (GitHub Packages & Container Registry (GHCR)), perintah atau konsep yang berfungsi untuk melakukan autentikasi aman ke GHCR di dalam workflow memakai GITHUB_TOKEN adalah",
            "options": [
              "docker/login-action",
              "GraphQL API v4",
              "Automated Release PR",
              "Granular CODEOWNERS"
            ],
            "a": 0,
            "explain": "docker/login-action digunakan untuk melakukan autentikasi aman ke GHCR di dalam workflow memakai GITHUB_TOKEN."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (GitHub Packages & Container Registry (GHCR)), perintah atau konsep yang berfungsi untuk membangun image Docker dengan cache BuildKit lalu mendorongnya otomatis ke GHCR adalah",
            "options": [
              "Artifact Compression & Pruning",
              "docker/build-push-action",
              "PR Summary Generation",
              "Docker Container Action"
            ],
            "a": 1,
            "explain": "docker/build-push-action digunakan untuk membangun image Docker dengan cache BuildKit lalu mendorongnya otomatis ke GHCR."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (GitHub Packages & Container Registry (GHCR)), perintah atau konsep yang berfungsi untuk izin eksplisit pada job Actions yang dibutuhkan untuk mengunggah image atau paket npm adalah",
            "options": [
              "Bundling Action (ncc/esbuild)",
              "Backup Metadata & Repo",
              "packages: write permission",
              "Stale Bot Kebijaksanaan"
            ],
            "a": 2,
            "explain": "packages: write permission digunakan untuk izin eksplisit pada job Actions yang dibutuhkan untuk mengunggah image atau paket npm."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (GitHub Packages & Container Registry (GHCR)), perintah atau konsep yang berfungsi untuk mengatur visibilitas publik/privat serta penghapusan otomatis tag image lama adalah",
            "options": [
              "Good First Issue Label",
              "Matrix + Cache + Concurrency",
              "LICENSE File",
              "Package Visibility & Retention"
            ],
            "a": 3,
            "explain": "Package Visibility & Retention digunakan untuk mengatur visibilitas publik/privat serta penghapusan otomatis tag image lama."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `ghcr.io` pada topik GitHub Packages & Container Registry (GHCR) di GitHub?",
            "options": [
              "aturan pelindung modern untuk mengunci cabang main dari push langsung dan penghapusan paksa",
              "menyensor otomatis nilai rahasia menjadi *** apabila tak sengaja tercetak di konsol runner",
              "menonaktifkan pemrosesan Jekyll bawaan agar folder berawalan garis bawah (_next/assets) tidak hilang",
              "registri Docker/OCI terintegrasi GitHub untuk menyimpan dan mendistribusikan image container"
            ],
            "a": 3,
            "explain": "ghcr.io berperan untuk registri Docker/OCI terintegrasi GitHub untuk menyimpan dan mendistribusikan image container."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `docker/login-action` pada topik GitHub Packages & Container Registry (GHCR) di GitHub?",
            "options": [
              "melakukan autentikasi aman ke GHCR di dalam workflow memakai GITHUB_TOKEN",
              "memastikan aset JS/CSS tetap termuat benar saat situs di-host pada subfolder /nama-repo/",
              "memberi peringatan otomatis saat ada kerentanan CVE pada dependensi package.json atau composer.json",
              "membiarkan seluruh kombinasi matrix selesai meski salah satu OS gagal agar diagnosa lengkap"
            ],
            "a": 0,
            "explain": "docker/login-action berperan untuk melakukan autentikasi aman ke GHCR di dalam workflow memakai GITHUB_TOKEN."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `docker/build-push-action` pada topik GitHub Packages & Container Registry (GHCR) di GitHub?",
            "options": [
              "menyimpan folder dependensi atau hasil kompilasi antar eksekusi workflow untuk mempercepat CI",
              "membangun image Docker dengan cache BuildKit lalu mendorongnya otomatis ke GHCR",
              "mengatur lama penyimpanan artefak (mis. 7 hari) guna menghemat kuota penyimpanan Actions",
              "registri Docker/OCI terintegrasi GitHub untuk menyimpan dan mendistribusikan image container"
            ],
            "a": 1,
            "explain": "docker/build-push-action berperan untuk membangun image Docker dengan cache BuildKit lalu mendorongnya otomatis ke GHCR."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `packages: write permission` pada topik GitHub Packages & Container Registry (GHCR) di GitHub?",
            "options": [
              "menjalankan workflow berkala seperti pemindaian keamanan malam atau pembersihan cache",
              "format standar hasil pemindaian keamanan yang ditampilkan langsung di tab Security Code Scanning",
              "izin eksplisit pada job Actions yang dibutuhkan untuk mengunggah image atau paket npm",
              "membagikan pratinjau aplikasi yang berjalan di dalam Codespace melalui URL HTTPS terautentikasi"
            ],
            "a": 2,
            "explain": "packages: write permission berperan untuk izin eksplisit pada job Actions yang dibutuhkan untuk mengunggah image atau paket npm."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Package Visibility & Retention` pada topik GitHub Packages & Container Registry (GHCR) di GitHub?",
            "options": [
              "membangun dan meng-cache dependensi terlebih dahulu agar pembukaan Codespace hanya butuh beberapa detik",
              "memberikan akses hanya ke satu repositori tertentu bagi kontraktor tanpa akses tingkat organisasi",
              "menukar token OIDC GitHub menjadi kredensial sementara cloud tanpa menyimpan AWS_SECRET_ACCESS_KEY",
              "mengatur visibilitas publik/privat serta penghapusan otomatis tag image lama"
            ],
            "a": 3,
            "explain": "Package Visibility & Retention berperan untuk mengatur visibilitas publik/privat serta penghapusan otomatis tag image lama."
          }
        ]
      },
      {
        "id": "github-15",
        "level": "Menengah",
        "title": "CodeQL & Static Security Analysis (SAST)",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada GitHub (CodeQL & Static Security Analysis (SAST)), perintah atau konsep yang berfungsi untuk mesin analisis kode semantik GitHub yang mendeteksi celah SQLi, XSS, dan path traversal di PR adalah",
            "options": [
              "Issue Forms per Package",
              "@actions/core & @actions/exec",
              "CodeQL",
              "Branch Signing Enforcement"
            ],
            "a": 2,
            "explain": "CodeQL digunakan untuk mesin analisis kode semantik GitHub yang mendeteksi celah SQLi, XSS, dan path traversal di PR."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (CodeQL & Static Security Analysis (SAST)), perintah atau konsep yang berfungsi untuk format standar hasil pemindaian keamanan yang ditampilkan langsung di tab Security Code Scanning adalah",
            "options": [
              "Repository Archiving",
              "Deployment Status API",
              "OIDC + Environments + Push Protection",
              "SARIF Report"
            ],
            "a": 3,
            "explain": "SARIF Report digunakan untuk format standar hasil pemindaian keamanan yang ditampilkan langsung di tab Security Code Scanning."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (CodeQL & Static Security Analysis (SAST)), perintah atau konsep yang berfungsi untuk memblokir PR yang memperkenalkan paket baru berisiko kerentanan tinggi atau lisensi terlarang adalah",
            "options": [
              "Dependency Review Action",
              "Rulesets + CODEOWNERS + CI Checks",
              "Star & Watch",
              "Closes #123"
            ],
            "a": 0,
            "explain": "Dependency Review Action digunakan untuk memblokir PR yang memperkenalkan paket baru berisiko kerentanan tinggi atau lisensi terlarang."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (CodeQL & Static Security Analysis (SAST)), perintah atau konsep yang berfungsi untuk ruang kerja privat untuk menambal kerentanan dan menerbitkan CVE sebelum dipublikasikan adalah",
            "options": [
              "Squash & Merge",
              "Security Advisories",
              ".github/workflows/*.yml",
              "gh issue list"
            ],
            "a": 1,
            "explain": "Security Advisories digunakan untuk ruang kerja privat untuk menambal kerentanan dan menerbitkan CVE sebelum dipublikasikan."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (CodeQL & Static Security Analysis (SAST)), perintah atau konsep yang berfungsi untuk menghasilkan daftar komponen perangkat lunak standar SPDX langsung dari Dependency Graph adalah",
            "options": [
              "gh pr checkout",
              "CODEOWNERS",
              "SBOM Export",
              "GitHub Pages"
            ],
            "a": 2,
            "explain": "SBOM Export digunakan untuk menghasilkan daftar komponen perangkat lunak standar SPDX langsung dari Dependency Graph."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `CodeQL` pada topik CodeQL & Static Security Analysis (SAST) di GitHub?",
            "options": [
              "mengambil artefak dari job sebelumnya untuk dipakai pada tahap deployment",
              "menambahkan tombol pemicu manual lengkap dengan parameter input di tab Actions",
              "mesin analisis kode semantik GitHub yang mendeteksi celah SQLi, XSS, dan path traversal di PR",
              "membangun dan meng-cache dependensi terlebih dahulu agar pembukaan Codespace hanya butuh beberapa detik"
            ],
            "a": 2,
            "explain": "CodeQL berperan untuk mesin analisis kode semantik GitHub yang mendeteksi celah SQLi, XSS, dan path traversal di PR."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `SARIF Report` pada topik CodeQL & Static Security Analysis (SAST) di GitHub?",
            "options": [
              "mengatur visibilitas publik/privat serta penghapusan otomatis tag image lama",
              "lingkungan pengembangan cloud berbasis container siap pakai langsung dari browser atau VS Code",
              "menguji dan menggabungkan antrean PR secara berurutan agar cabang main yang sibuk tak pernah rusak",
              "format standar hasil pemindaian keamanan yang ditampilkan langsung di tab Security Code Scanning"
            ],
            "a": 3,
            "explain": "SARIF Report berperan untuk format standar hasil pemindaian keamanan yang ditampilkan langsung di tab Security Code Scanning."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Dependency Review Action` pada topik CodeQL & Static Security Analysis (SAST) di GitHub?",
            "options": [
              "memblokir PR yang memperkenalkan paket baru berisiko kerentanan tinggi atau lisensi terlarang",
              "integrasi bot terautentikasi dengan token berumur pendek yang jauh lebih aman daripada akun mesin",
              "memantau kecepatan penyelesaian PR, aktivitas kontributor, dan kesehatan repositori",
              "menghancurkan runner segera setelah satu job tuntas agar lingkungan selalu bersih dan aman"
            ],
            "a": 0,
            "explain": "Dependency Review Action berperan untuk memblokir PR yang memperkenalkan paket baru berisiko kerentanan tinggi atau lisensi terlarang."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Security Advisories` pada topik CodeQL & Static Security Analysis (SAST) di GitHub?",
            "options": [
              "menjalankan job GitHub Actions pada mesin sendiri yang punya akses jaringan privat atau GPU khusus",
              "ruang kerja privat untuk menambal kerentanan dan menerbitkan CVE sebelum dipublikasikan",
              "menetapkan permissions: {} di tingkat atas lalu hanya membuka izin per job yang membutuhkan",
              "memverifikasi HMAC-SHA256 payload webhook agar server penerima aman dari permintaan palsu"
            ],
            "a": 1,
            "explain": "Security Advisories berperan untuk ruang kerja privat untuk menambal kerentanan dan menerbitkan CVE sebelum dipublikasikan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `SBOM Export` pada topik CodeQL & Static Security Analysis (SAST) di GitHub?",
            "options": [
              "menulis skrip otomasi JavaScript menggunakan Octokit terautentikasi langsung di dalam YAML workflow",
              "hanya menjalankan workflow backend bila file di folder api/ berubah agar menghemat menit CI",
              "menghasilkan daftar komponen perangkat lunak standar SPDX langsung dari Dependency Graph",
              "menjaga integritas puluhan PR harian di monorepo tanpa saling merusak build"
            ],
            "a": 2,
            "explain": "SBOM Export berperan untuk menghasilkan daftar komponen perangkat lunak standar SPDX langsung dari Dependency Graph."
          }
        ]
      },
      {
        "id": "github-16",
        "level": "Menengah",
        "title": "GitHub Codespaces & Dev Containers",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada GitHub (GitHub Codespaces & Dev Containers), perintah atau konsep yang berfungsi untuk mendefinisikan image, ekstensi VS Code, dan skrip setup agar lingkungan dev semua tim identik adalah",
            "options": [
              "Repository",
              "devcontainer.json",
              "Suggested Changes",
              "GitHub Projects"
            ],
            "a": 1,
            "explain": "devcontainer.json digunakan untuk mendefinisikan image, ekstensi VS Code, dan skrip setup agar lingkungan dev semua tim identik."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (GitHub Codespaces & Dev Containers), perintah atau konsep yang berfungsi untuk lingkungan pengembangan cloud berbasis container siap pakai langsung dari browser atau VS Code adalah",
            "options": [
              "Milestones",
              "gh pr create",
              "GitHub Codespaces",
              "Required Approving Reviews"
            ],
            "a": 2,
            "explain": "GitHub Codespaces digunakan untuk lingkungan pengembangan cloud berbasis container siap pakai langsung dari browser atau VS Code."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (GitHub Codespaces & Dev Containers), perintah atau konsep yang berfungsi untuk membangun dan meng-cache dependensi terlebih dahulu agar pembukaan Codespace hanya butuh beberapa detik adalah",
            "options": [
              "Required Status Checks",
              "GITHUB_TOKEN",
              "GitHub Releases",
              "Prebuilds Codespaces"
            ],
            "a": 3,
            "explain": "Prebuilds Codespaces digunakan untuk membangun dan meng-cache dependensi terlebih dahulu agar pembukaan Codespace hanya butuh beberapa detik."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (GitHub Codespaces & Dev Containers), perintah atau konsep yang berfungsi untuk membagikan pratinjau aplikasi yang berjalan di dalam Codespace melalui URL HTTPS terautentikasi adalah",
            "options": [
              "Port Forwarding Codespace",
              ".nojekyll",
              "Dependabot Security Updates",
              "concurrency: cancel-in-progress"
            ],
            "a": 0,
            "explain": "Port Forwarding Codespace digunakan untuk membagikan pratinjau aplikasi yang berjalan di dalam Codespace melalui URL HTTPS terautentikasi."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (GitHub Codespaces & Dev Containers), perintah atau konsep yang berfungsi untuk menghentikan Codespace diam otomatis agar kuota jam komputasi gratis tidak terbuang adalah",
            "options": [
              "fail-fast: false",
              "Idle Timeout & Retention",
              "Job Outputs",
              "docker/login-action"
            ],
            "a": 1,
            "explain": "Idle Timeout & Retention digunakan untuk menghentikan Codespace diam otomatis agar kuota jam komputasi gratis tidak terbuang."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `devcontainer.json` pada topik GitHub Codespaces & Dev Containers di GitHub?",
            "options": [
              "daftar periksa otomatis di deskripsi PR agar penulis menyertakan bukti tes dan tangkapan layar",
              "mendefinisikan image, ekstensi VS Code, dan skrip setup agar lingkungan dev semua tim identik",
              "mewajibkan persetujuan manual dan batas cabang sebelum kredensial produksi dapat diakses",
              "kerentanan injeksi shell saat judul PR/Issue dimasukkan langsung ke blok run alih-alih lewat env"
            ],
            "a": 1,
            "explain": "devcontainer.json berperan untuk mendefinisikan image, ekstensi VS Code, dan skrip setup agar lingkungan dev semua tim identik."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `GitHub Codespaces` pada topik GitHub Codespaces & Dev Containers di GitHub?",
            "options": [
              "celah kritis saat menjalankan kode tak tepercaya dari fork dengan akses penuh secrets repositori",
              "menghemat kuota rate limit API karena respons 304 Not Modified tidak dihitung pemakaian kuota",
              "lingkungan pengembangan cloud berbasis container siap pakai langsung dari browser atau VS Code",
              "memicu pipeline produksi otomatis ketika tag rilis baru v*.*.* diterbitkan"
            ],
            "a": 2,
            "explain": "GitHub Codespaces berperan untuk lingkungan pengembangan cloud berbasis container siap pakai langsung dari browser atau VS Code."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Prebuilds Codespaces` pada topik GitHub Codespaces & Dev Containers di GitHub?",
            "options": [
              "membuka PR rilis khusus yang siap di-merge saat tim memutuskan menerbitkan versi baru",
              "memetakan kepemilikan review tiap paket dan direktori ke tim spesifik secara otomatis",
              "mengusulkan tambalan kode otomatis untuk peringatan kerentanan yang ditemukan CodeQL",
              "membangun dan meng-cache dependensi terlebih dahulu agar pembukaan Codespace hanya butuh beberapa detik"
            ],
            "a": 3,
            "explain": "Prebuilds Codespaces berperan untuk membangun dan meng-cache dependensi terlebih dahulu agar pembukaan Codespace hanya butuh beberapa detik."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Port Forwarding Codespace` pada topik GitHub Codespaces & Dev Containers di GitHub?",
            "options": [
              "membagikan pratinjau aplikasi yang berjalan di dalam Codespace melalui URL HTTPS terautentikasi",
              "membantu penulis merangkum perubahan besar PR secara jelas bagi reviewer",
              "mengemas alat CLI bahasa apa pun ke dalam Dockerfile agar portabel di runner Linux",
              "menjalankan aksi seperti /deploy-staging ketika anggota berwenang mengetik perintah di komentar PR"
            ],
            "a": 0,
            "explain": "Port Forwarding Codespace berperan untuk membagikan pratinjau aplikasi yang berjalan di dalam Codespace melalui URL HTTPS terautentikasi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Idle Timeout & Retention` pada topik GitHub Codespaces & Dev Containers di GitHub?",
            "options": [
              "mencadangkan kode, Issues, dan Wiki secara berkala demi rencana keberlangsungan bisnis",
              "menghentikan Codespace diam otomatis agar kuota jam komputasi gratis tidak terbuang",
              "mengelola Issue lama tak aktif secara sopan tanpa menutup laporan bug valid terlalu cepat",
              "melindungi aplikasi dan rantai pasok CI/CD dari kerentanan pihak ketiga"
            ],
            "a": 1,
            "explain": "Idle Timeout & Retention berperan untuk menghentikan Codespace diam otomatis agar kuota jam komputasi gratis tidak terbuang."
          }
        ]
      },
      {
        "id": "github-17",
        "level": "Menengah",
        "title": "Organisasi, Teams & Manajemen Akses",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada GitHub (Organisasi, Teams & Manajemen Akses), perintah atau konsep yang berfungsi untuk mengelompokkan anggota organisasi (mis. @org/frontend) untuk izin repo dan mention review kolektif adalah",
            "options": [
              "GitHub Teams",
              "Deployment Environments",
              "Relative Base Path (./)",
              "Dependabot Alerts"
            ],
            "a": 0,
            "explain": "GitHub Teams digunakan untuk mengelompokkan anggota organisasi (mis. @org/frontend) untuk izin repo dan mention review kolektif."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Organisasi, Teams & Manajemen Akses), perintah atau konsep yang berfungsi untuk Personal Access Token modern dengan izin terbatas per repositori dan masa berlaku eksplisit adalah",
            "options": [
              "gh release create",
              "Fine-Grained PAT",
              "actions/cache",
              "retention-days"
            ],
            "a": 1,
            "explain": "Fine-Grained PAT digunakan untuk Personal Access Token modern dengan izin terbatas per repositori dan masa berlaku eksplisit."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Organisasi, Teams & Manajemen Akses), perintah atau konsep yang berfungsi untuk integrasi bot terautentikasi dengan token berumur pendek yang jauh lebih aman daripada akun mesin adalah",
            "options": [
              "GITHUB_STEP_SUMMARY",
              "schedule (cron)",
              "GitHub Apps",
              "SARIF Report"
            ],
            "a": 2,
            "explain": "GitHub Apps digunakan untuk integrasi bot terautentikasi dengan token berumur pendek yang jauh lebih aman daripada akun mesin."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Organisasi, Teams & Manajemen Akses), perintah atau konsep yang berfungsi untuk menguji dan menggabungkan antrean PR secara berurutan agar cabang main yang sibuk tak pernah rusak adalah",
            "options": [
              "CodeQL",
              "Prebuilds Codespaces",
              "Outside Collaborators",
              "Merge Queue"
            ],
            "a": 3,
            "explain": "Merge Queue digunakan untuk menguji dan menggabungkan antrean PR secara berurutan agar cabang main yang sibuk tak pernah rusak."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Organisasi, Teams & Manajemen Akses), perintah atau konsep yang berfungsi untuk memberikan akses hanya ke satu repositori tertentu bagi kontraktor tanpa akses tingkat organisasi adalah",
            "options": [
              "Outside Collaborators",
              "Merge Queue",
              "id-token: write",
              "Actions Runner Controller (ARC)"
            ],
            "a": 0,
            "explain": "Outside Collaborators digunakan untuk memberikan akses hanya ke satu repositori tertentu bagi kontraktor tanpa akses tingkat organisasi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `GitHub Teams` pada topik Organisasi, Teams & Manajemen Akses di GitHub?",
            "options": [
              "mengelompokkan anggota organisasi (mis. @org/frontend) untuk izin repo dan mention review kolektif",
              "menahan job E2E berat hingga PR keluar dari status Draft untuk efisiensi biaya runner",
              "memberikan panduan arsitektur dan konvensi kode proyek agar saran AI konsisten",
              "mengemas dependensi JavaScript Action ke dist/ agar runner langsung mengeksekusi tanpa npm install"
            ],
            "a": 0,
            "explain": "GitHub Teams berperan untuk mengelompokkan anggota organisasi (mis. @org/frontend) untuk izin repo dan mention review kolektif."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Fine-Grained PAT` pada topik Organisasi, Teams & Manajemen Akses di GitHub?",
            "options": [
              "toolkit resmi untuk membaca input, menetapkan output, dan menandai kegagalan job",
              "Personal Access Token modern dengan izin terbatas per repositori dan masa berlaku eksplisit",
              "mewajibkan seluruh commit pada cabang produksi memiliki tanda tangan GPG/SSH terverifikasi",
              "menandai tugas ramah pemula agar kontributor baru mudah ikut berpartisipasi"
            ],
            "a": 1,
            "explain": "Fine-Grained PAT berperan untuk Personal Access Token modern dengan izin terbatas per repositori dan masa berlaku eksplisit."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `GitHub Apps` pada topik Organisasi, Teams & Manajemen Akses di GitHub?",
            "options": [
              "melaporkan tautan Preview URL dan status deploy dari platform eksternal ke timeline PR",
              "standar keamanan modern bebas static key dan anti kebocoran kredensial",
              "integrasi bot terautentikasi dengan token berumur pendek yang jauh lebih aman daripada akun mesin",
              "halaman dokumentasi utama yang otomatis tampil di beranda repositori GitHub"
            ],
            "a": 2,
            "explain": "GitHub Apps berperan untuk integrasi bot terautentikasi dengan token berumur pendek yang jauh lebih aman daripada akun mesin."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Merge Queue` pada topik Organisasi, Teams & Manajemen Akses di GitHub?",
            "options": [
              "menandai repositori favorit dan mengikuti notifikasi aktivitas proyek",
              "kata kunci di deskripsi PR yang otomatis menutup Issue terkait ketika PR di-merge",
              "menentukan pemicu event repositori yang menjalankan workflow otomatis",
              "menguji dan menggabungkan antrean PR secara berurutan agar cabang main yang sibuk tak pernah rusak"
            ],
            "a": 3,
            "explain": "Merge Queue berperan untuk menguji dan menggabungkan antrean PR secara berurutan agar cabang main yang sibuk tak pernah rusak."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Outside Collaborators` pada topik Organisasi, Teams & Manajemen Akses di GitHub?",
            "options": [
              "memberikan akses hanya ke satu repositori tertentu bagi kontraktor tanpa akses tingkat organisasi",
              "lokasi berkas YAML yang mendefinisikan alur otomatisasi CI/CD GitHub Actions",
              "melihat daftar Issue terbuka pada repositori aktif lewat baris perintah",
              "mewajibkan Squash atau Rebase merge agar grafik riwayat cabang utama tetap lurus"
            ],
            "a": 0,
            "explain": "Outside Collaborators berperan untuk memberikan akses hanya ke satu repositori tertentu bagi kontraktor tanpa akses tingkat organisasi."
          }
        ]
      },
      {
        "id": "github-18",
        "level": "Menengah",
        "title": "GitHub Discussions, Wiki & Komunitas",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada GitHub (GitHub Discussions, Wiki & Komunitas), perintah atau konsep yang berfungsi untuk forum tanya-jawab dan RFC desain komunitas agar tab Issues tetap fokus pada pekerjaan teknis adalah",
            "options": [
              "Pin Action to Commit SHA",
              "Package Visibility & Retention",
              "GitHub Codespaces",
              "GitHub Discussions"
            ],
            "a": 3,
            "explain": "GitHub Discussions digunakan untuk forum tanya-jawab dan RFC desain komunitas agar tab Issues tetap fokus pada pekerjaan teknis."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (GitHub Discussions, Wiki & Komunitas), perintah atau konsep yang berfungsi untuk panduan tata cara setup proyek, standar kode, dan pengajuan PR bagi kontributor baru adalah",
            "options": [
              "CONTRIBUTING.md",
              "devcontainer.json",
              "GitHub Apps",
              "GitHub Insights & Pulse"
            ],
            "a": 0,
            "explain": "CONTRIBUTING.md digunakan untuk panduan tata cara setup proyek, standar kode, dan pengajuan PR bagi kontributor baru."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (GitHub Discussions, Wiki & Komunitas), perintah atau konsep yang berfungsi untuk daftar periksa otomatis di deskripsi PR agar penulis menyertakan bukti tes dan tangkapan layar adalah",
            "options": [
              "Funding (.github/FUNDING.yml)",
              "Pull Request Template",
              "Self-Hosted Runner",
              "Minimal Token Permissions"
            ],
            "a": 1,
            "explain": "Pull Request Template digunakan untuk daftar periksa otomatis di deskripsi PR agar penulis menyertakan bukti tes dan tangkapan layar."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (GitHub Discussions, Wiki & Komunitas), perintah atau konsep yang berfungsi untuk menampilkan tombol Sponsor bagi proyek open source yang menerima dukungan komunitas adalah",
            "options": [
              "Script Injection (${{ github.event... }})",
              "actions/github-script",
              "Funding (.github/FUNDING.yml)",
              "Path Filters (paths:)"
            ],
            "a": 2,
            "explain": "Funding (.github/FUNDING.yml) digunakan untuk menampilkan tombol Sponsor bagi proyek open source yang menerima dukungan komunitas."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (GitHub Discussions, Wiki & Komunitas), perintah atau konsep yang berfungsi untuk memantau kecepatan penyelesaian PR, aktivitas kontributor, dan kesehatan repositori adalah",
            "options": [
              "Tag-Triggered Deploy",
              "dorny/paths-filter",
              "Human-in-the-Loop Review",
              "GitHub Insights & Pulse"
            ],
            "a": 3,
            "explain": "GitHub Insights & Pulse digunakan untuk memantau kecepatan penyelesaian PR, aktivitas kontributor, dan kesehatan repositori."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `GitHub Discussions` pada topik GitHub Discussions, Wiki & Komunitas di GitHub?",
            "options": [
              "mengelompokkan pembaruan paket minor Dependabot menjadi satu PR mingguan agar tidak bising",
              "membuat salinan independen repositori orang lain ke akun sendiri untuk berkontribusi",
              "merangkum banyak commit PR menjadi satu commit rapi saat digabung ke cabang utama",
              "forum tanya-jawab dan RFC desain komunitas agar tab Issues tetap fokus pada pekerjaan teknis"
            ],
            "a": 3,
            "explain": "GitHub Discussions berperan untuk forum tanya-jawab dan RFC desain komunitas agar tab Issues tetap fokus pada pekerjaan teknis."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `CONTRIBUTING.md` pada topik GitHub Discussions, Wiki & Komunitas di GitHub?",
            "options": [
              "panduan tata cara setup proyek, standar kode, dan pengajuan PR bagi kontributor baru",
              "menawarkan perbaikan kode langsung di komentar review agar bisa di-commit satu klik oleh penulis",
              "papan Kanban, tabel, dan roadmap interaktif yang tersinkron otomatis dengan Issues & PR",
              "mengambil dan berpindah ke cabang sebuah Pull Request secara instan untuk pengujian lokal"
            ],
            "a": 0,
            "explain": "CONTRIBUTING.md berperan untuk panduan tata cara setup proyek, standar kode, dan pengajuan PR bagi kontributor baru."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Pull Request Template` pada topik GitHub Discussions, Wiki & Komunitas di GitHub?",
            "options": [
              "membuat Pull Request baru langsung dari terminal tanpa membuka browser",
              "daftar periksa otomatis di deskripsi PR agar penulis menyertakan bukti tes dan tangkapan layar",
              "mensyaratkan persetujuan minimal satu atau lebih reviewer sebelum kode masuk ke main",
              "membatasi cakupan hak akses GITHUB_TOKEN sesuai prinsip hak istimewa minimal"
            ],
            "a": 1,
            "explain": "Pull Request Template berperan untuk daftar periksa otomatis di deskripsi PR agar penulis menyertakan bukti tes dan tangkapan layar."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Funding (.github/FUNDING.yml)` pada topik GitHub Discussions, Wiki & Komunitas di GitHub?",
            "options": [
              "token sementara berjangka waktu otomatis yang disediakan tiap job untuk memanggil GitHub API",
              "mengemas tag Git menjadi halaman rilis resmi lengkap dengan catatan perubahan dan lampiran biner",
              "menampilkan tombol Sponsor bagi proyek open source yang menerima dukungan komunitas",
              "memindai repositori secara berkelanjutan untuk menemukan API key atau token yang bocor"
            ],
            "a": 2,
            "explain": "Funding (.github/FUNDING.yml) berperan untuk menampilkan tombol Sponsor bagi proyek open source yang menerima dukungan komunitas."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `GitHub Insights & Pulse` pada topik GitHub Discussions, Wiki & Komunitas di GitHub?",
            "options": [
              "membuka Pull Request otomatis untuk menaikkan versi paket rentan ke versi aman",
              "membatalkan run CI lama pada PR yang sama otomatis ketika push baru masuk",
              "mengizinkan satu berkas workflow dipanggil ulang oleh repositori lain agar tidak duplikasi YAML",
              "memantau kecepatan penyelesaian PR, aktivitas kontributor, dan kesehatan repositori"
            ],
            "a": 3,
            "explain": "GitHub Insights & Pulse berperan untuk memantau kecepatan penyelesaian PR, aktivitas kontributor, dan kesehatan repositori."
          }
        ]
      },
      {
        "id": "github-19",
        "level": "Menengah",
        "title": "OIDC Cloud Deploy Tanpa Static Keys",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada GitHub (OIDC Cloud Deploy Tanpa Static Keys), perintah atau konsep yang berfungsi untuk izin workflow untuk meminta token JWT OIDC berumur pendek dari GitHub guna autentikasi ke cloud adalah",
            "options": [
              "Artifact Attestations",
              "pull_request_target Pitfall",
              "id-token: write",
              "Conditional Requests (ETag)"
            ],
            "a": 2,
            "explain": "id-token: write digunakan untuk izin workflow untuk meminta token JWT OIDC berumur pendek dari GitHub guna autentikasi ke cloud."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (OIDC Cloud Deploy Tanpa Static Keys), perintah atau konsep yang berfungsi untuk menukar token OIDC GitHub menjadi kredensial sementara cloud tanpa menyimpan AWS_SECRET_ACCESS_KEY adalah",
            "options": [
              "GraphQL API v4",
              "Automated Release PR",
              "Granular CODEOWNERS",
              "Keyless AWS/GCP/Azure Auth"
            ],
            "a": 3,
            "explain": "Keyless AWS/GCP/Azure Auth digunakan untuk menukar token OIDC GitHub menjadi kredensial sementara cloud tanpa menyimpan AWS_SECRET_ACCESS_KEY."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (OIDC Cloud Deploy Tanpa Static Keys), perintah atau konsep yang berfungsi untuk membatasi peran cloud hanya dapat diasumsikan oleh cabang main atau environment production tertentu adalah",
            "options": [
              "Subject Claim Filtering",
              "Artifact Compression & Pruning",
              "PR Summary Generation",
              "Docker Container Action"
            ],
            "a": 0,
            "explain": "Subject Claim Filtering digunakan untuk membatasi peran cloud hanya dapat diasumsikan oleh cabang main atau environment production tertentu."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (OIDC Cloud Deploy Tanpa Static Keys), perintah atau konsep yang berfungsi untuk menghasilkan bukti kriptografis asal-usul (SLSA provenance) bahwa biner benar-benar dibangun oleh workflow resmi adalah",
            "options": [
              "Bundling Action (ncc/esbuild)",
              "Artifact Attestations",
              "Backup Metadata & Repo",
              "Stale Bot Kebijaksanaan"
            ],
            "a": 1,
            "explain": "Artifact Attestations digunakan untuk menghasilkan bukti kriptografis asal-usul (SLSA provenance) bahwa biner benar-benar dibangun oleh workflow resmi."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (OIDC Cloud Deploy Tanpa Static Keys), perintah atau konsep yang berfungsi untuk mewajibkan persetujuan manual dan batas cabang sebelum kredensial produksi dapat diakses adalah",
            "options": [
              "Good First Issue Label",
              "Matrix + Cache + Concurrency",
              "Environment Protection Rules",
              "LICENSE File"
            ],
            "a": 2,
            "explain": "Environment Protection Rules digunakan untuk mewajibkan persetujuan manual dan batas cabang sebelum kredensial produksi dapat diakses."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `id-token: write` pada topik OIDC Cloud Deploy Tanpa Static Keys di GitHub?",
            "options": [
              "aturan pelindung modern untuk mengunci cabang main dari push langsung dan penghapusan paksa",
              "menyensor otomatis nilai rahasia menjadi *** apabila tak sengaja tercetak di konsol runner",
              "izin workflow untuk meminta token JWT OIDC berumur pendek dari GitHub guna autentikasi ke cloud",
              "menonaktifkan pemrosesan Jekyll bawaan agar folder berawalan garis bawah (_next/assets) tidak hilang"
            ],
            "a": 2,
            "explain": "id-token: write berperan untuk izin workflow untuk meminta token JWT OIDC berumur pendek dari GitHub guna autentikasi ke cloud."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Keyless AWS/GCP/Azure Auth` pada topik OIDC Cloud Deploy Tanpa Static Keys di GitHub?",
            "options": [
              "memastikan aset JS/CSS tetap termuat benar saat situs di-host pada subfolder /nama-repo/",
              "memberi peringatan otomatis saat ada kerentanan CVE pada dependensi package.json atau composer.json",
              "membiarkan seluruh kombinasi matrix selesai meski salah satu OS gagal agar diagnosa lengkap",
              "menukar token OIDC GitHub menjadi kredensial sementara cloud tanpa menyimpan AWS_SECRET_ACCESS_KEY"
            ],
            "a": 3,
            "explain": "Keyless AWS/GCP/Azure Auth berperan untuk menukar token OIDC GitHub menjadi kredensial sementara cloud tanpa menyimpan AWS_SECRET_ACCESS_KEY."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Subject Claim Filtering` pada topik OIDC Cloud Deploy Tanpa Static Keys di GitHub?",
            "options": [
              "membatasi peran cloud hanya dapat diasumsikan oleh cabang main atau environment production tertentu",
              "menyimpan folder dependensi atau hasil kompilasi antar eksekusi workflow untuk mempercepat CI",
              "mengatur lama penyimpanan artefak (mis. 7 hari) guna menghemat kuota penyimpanan Actions",
              "registri Docker/OCI terintegrasi GitHub untuk menyimpan dan mendistribusikan image container"
            ],
            "a": 0,
            "explain": "Subject Claim Filtering berperan untuk membatasi peran cloud hanya dapat diasumsikan oleh cabang main atau environment production tertentu."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Artifact Attestations` pada topik OIDC Cloud Deploy Tanpa Static Keys di GitHub?",
            "options": [
              "menjalankan workflow berkala seperti pemindaian keamanan malam atau pembersihan cache",
              "menghasilkan bukti kriptografis asal-usul (SLSA provenance) bahwa biner benar-benar dibangun oleh workflow resmi",
              "format standar hasil pemindaian keamanan yang ditampilkan langsung di tab Security Code Scanning",
              "membagikan pratinjau aplikasi yang berjalan di dalam Codespace melalui URL HTTPS terautentikasi"
            ],
            "a": 1,
            "explain": "Artifact Attestations berperan untuk menghasilkan bukti kriptografis asal-usul (SLSA provenance) bahwa biner benar-benar dibangun oleh workflow resmi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Environment Protection Rules` pada topik OIDC Cloud Deploy Tanpa Static Keys di GitHub?",
            "options": [
              "membangun dan meng-cache dependensi terlebih dahulu agar pembukaan Codespace hanya butuh beberapa detik",
              "memberikan akses hanya ke satu repositori tertentu bagi kontraktor tanpa akses tingkat organisasi",
              "mewajibkan persetujuan manual dan batas cabang sebelum kredensial produksi dapat diakses",
              "menukar token OIDC GitHub menjadi kredensial sementara cloud tanpa menyimpan AWS_SECRET_ACCESS_KEY"
            ],
            "a": 2,
            "explain": "Environment Protection Rules berperan untuk mewajibkan persetujuan manual dan batas cabang sebelum kredensial produksi dapat diakses."
          }
        ]
      },
      {
        "id": "github-20",
        "level": "Menengah",
        "title": "Self-Hosted Runners & Skala CI",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada GitHub (Self-Hosted Runners & Skala CI), perintah atau konsep yang berfungsi untuk menjalankan job GitHub Actions pada mesin sendiri yang punya akses jaringan privat atau GPU khusus adalah",
            "options": [
              "Issue Forms per Package",
              "Self-Hosted Runner",
              "@actions/core & @actions/exec",
              "Branch Signing Enforcement"
            ],
            "a": 1,
            "explain": "Self-Hosted Runner digunakan untuk menjalankan job GitHub Actions pada mesin sendiri yang punya akses jaringan privat atau GPU khusus."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Self-Hosted Runners & Skala CI), perintah atau konsep yang berfungsi untuk menghancurkan runner segera setelah satu job tuntas agar lingkungan selalu bersih dan aman adalah",
            "options": [
              "Repository Archiving",
              "Deployment Status API",
              "Ephemeral Runner",
              "OIDC + Environments + Push Protection"
            ],
            "a": 2,
            "explain": "Ephemeral Runner digunakan untuk menghancurkan runner segera setelah satu job tuntas agar lingkungan selalu bersih dan aman."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Self-Hosted Runners & Skala CI), perintah atau konsep yang berfungsi untuk melakukan autoscaling runner GitHub Actions secara otomatis di atas klaster Kubernetes adalah",
            "options": [
              "Rulesets + CODEOWNERS + CI Checks",
              "Star & Watch",
              "Closes #123",
              "Actions Runner Controller (ARC)"
            ],
            "a": 3,
            "explain": "Actions Runner Controller (ARC) digunakan untuk melakukan autoscaling runner GitHub Actions secara otomatis di atas klaster Kubernetes."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Self-Hosted Runners & Skala CI), perintah atau konsep yang berfungsi untuk risiko eksekusi kode berbahaya dari PR fork publik pada infrastruktur internal perusahaan adalah",
            "options": [
              "Bahaya Self-Hosted di Repo Publik",
              "Squash & Merge",
              ".github/workflows/*.yml",
              "gh issue list"
            ],
            "a": 0,
            "explain": "Bahaya Self-Hosted di Repo Publik digunakan untuk risiko eksekusi kode berbahaya dari PR fork publik pada infrastruktur internal perusahaan."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Self-Hosted Runners & Skala CI), perintah atau konsep yang berfungsi untuk menargetkan job ke mesin spesifik memakai label seperti [self-hosted, linux, gpu] adalah",
            "options": [
              "gh pr checkout",
              "Runner Labels",
              "CODEOWNERS",
              "GitHub Pages"
            ],
            "a": 1,
            "explain": "Runner Labels digunakan untuk menargetkan job ke mesin spesifik memakai label seperti [self-hosted, linux, gpu]."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Self-Hosted Runner` pada topik Self-Hosted Runners & Skala CI di GitHub?",
            "options": [
              "mengambil artefak dari job sebelumnya untuk dipakai pada tahap deployment",
              "menjalankan job GitHub Actions pada mesin sendiri yang punya akses jaringan privat atau GPU khusus",
              "menambahkan tombol pemicu manual lengkap dengan parameter input di tab Actions",
              "mesin analisis kode semantik GitHub yang mendeteksi celah SQLi, XSS, dan path traversal di PR"
            ],
            "a": 1,
            "explain": "Self-Hosted Runner berperan untuk menjalankan job GitHub Actions pada mesin sendiri yang punya akses jaringan privat atau GPU khusus."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Ephemeral Runner` pada topik Self-Hosted Runners & Skala CI di GitHub?",
            "options": [
              "mengatur visibilitas publik/privat serta penghapusan otomatis tag image lama",
              "lingkungan pengembangan cloud berbasis container siap pakai langsung dari browser atau VS Code",
              "menghancurkan runner segera setelah satu job tuntas agar lingkungan selalu bersih dan aman",
              "menguji dan menggabungkan antrean PR secara berurutan agar cabang main yang sibuk tak pernah rusak"
            ],
            "a": 2,
            "explain": "Ephemeral Runner berperan untuk menghancurkan runner segera setelah satu job tuntas agar lingkungan selalu bersih dan aman."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Actions Runner Controller (ARC)` pada topik Self-Hosted Runners & Skala CI di GitHub?",
            "options": [
              "integrasi bot terautentikasi dengan token berumur pendek yang jauh lebih aman daripada akun mesin",
              "memantau kecepatan penyelesaian PR, aktivitas kontributor, dan kesehatan repositori",
              "menghancurkan runner segera setelah satu job tuntas agar lingkungan selalu bersih dan aman",
              "melakukan autoscaling runner GitHub Actions secara otomatis di atas klaster Kubernetes"
            ],
            "a": 3,
            "explain": "Actions Runner Controller (ARC) berperan untuk melakukan autoscaling runner GitHub Actions secara otomatis di atas klaster Kubernetes."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Bahaya Self-Hosted di Repo Publik` pada topik Self-Hosted Runners & Skala CI di GitHub?",
            "options": [
              "risiko eksekusi kode berbahaya dari PR fork publik pada infrastruktur internal perusahaan",
              "menjalankan job GitHub Actions pada mesin sendiri yang punya akses jaringan privat atau GPU khusus",
              "menetapkan permissions: {} di tingkat atas lalu hanya membuka izin per job yang membutuhkan",
              "memverifikasi HMAC-SHA256 payload webhook agar server penerima aman dari permintaan palsu"
            ],
            "a": 0,
            "explain": "Bahaya Self-Hosted di Repo Publik berperan untuk risiko eksekusi kode berbahaya dari PR fork publik pada infrastruktur internal perusahaan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Runner Labels` pada topik Self-Hosted Runners & Skala CI di GitHub?",
            "options": [
              "menulis skrip otomasi JavaScript menggunakan Octokit terautentikasi langsung di dalam YAML workflow",
              "menargetkan job ke mesin spesifik memakai label seperti [self-hosted, linux, gpu]",
              "hanya menjalankan workflow backend bila file di folder api/ berubah agar menghemat menit CI",
              "menjaga integritas puluhan PR harian di monorepo tanpa saling merusak build"
            ],
            "a": 1,
            "explain": "Runner Labels berperan untuk menargetkan job ke mesin spesifik memakai label seperti [self-hosted, linux, gpu]."
          }
        ]
      },
      {
        "id": "github-21",
        "level": "Advance",
        "title": "Keamanan Workflow Actions (Anti Pwn Request)",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada GitHub (Keamanan Workflow Actions (Anti Pwn Request)), perintah atau konsep yang berfungsi untuk celah kritis saat menjalankan kode tak tepercaya dari fork dengan akses penuh secrets repositori adalah",
            "options": [
              "pull_request_target Pitfall",
              "Repository",
              "Suggested Changes",
              "GitHub Projects"
            ],
            "a": 0,
            "explain": "pull_request_target Pitfall digunakan untuk celah kritis saat menjalankan kode tak tepercaya dari fork dengan akses penuh secrets repositori."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Keamanan Workflow Actions (Anti Pwn Request)), perintah atau konsep yang berfungsi untuk kerentanan injeksi shell saat judul PR/Issue dimasukkan langsung ke blok run alih-alih lewat env adalah",
            "options": [
              "Milestones",
              "Script Injection (${{ github.event... }})",
              "gh pr create",
              "Required Approving Reviews"
            ],
            "a": 1,
            "explain": "Script Injection (${{ github.event... }}) digunakan untuk kerentanan injeksi shell saat judul PR/Issue dimasukkan langsung ke blok run alih-alih lewat env."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Keamanan Workflow Actions (Anti Pwn Request)), perintah atau konsep yang berfungsi untuk menetapkan permissions: {} di tingkat atas lalu hanya membuka izin per job yang membutuhkan adalah",
            "options": [
              "Required Status Checks",
              "GITHUB_TOKEN",
              "Minimal Token Permissions",
              "GitHub Releases"
            ],
            "a": 2,
            "explain": "Minimal Token Permissions digunakan untuk menetapkan permissions: {} di tingkat atas lalu hanya membuka izin per job yang membutuhkan."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Keamanan Workflow Actions (Anti Pwn Request)), perintah atau konsep yang berfungsi untuk memantau dan membatasi koneksi jaringan keluar tak terduga selama proses build CI adalah",
            "options": [
              ".nojekyll",
              "Dependabot Security Updates",
              "concurrency: cancel-in-progress",
              "StepSecurity / Harden-Runner"
            ],
            "a": 3,
            "explain": "StepSecurity / Harden-Runner digunakan untuk memantau dan membatasi koneksi jaringan keluar tak terduga selama proses build CI."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Keamanan Workflow Actions (Anti Pwn Request)), perintah atau konsep yang berfungsi untuk memeriksa kode sumber aksi eksternal dan menguncinya ke commit SHA imutabel adalah",
            "options": [
              "Third-Party Action Audit",
              "fail-fast: false",
              "Job Outputs",
              "docker/login-action"
            ],
            "a": 0,
            "explain": "Third-Party Action Audit digunakan untuk memeriksa kode sumber aksi eksternal dan menguncinya ke commit SHA imutabel."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `pull_request_target Pitfall` pada topik Keamanan Workflow Actions (Anti Pwn Request) di GitHub?",
            "options": [
              "celah kritis saat menjalankan kode tak tepercaya dari fork dengan akses penuh secrets repositori",
              "daftar periksa otomatis di deskripsi PR agar penulis menyertakan bukti tes dan tangkapan layar",
              "mewajibkan persetujuan manual dan batas cabang sebelum kredensial produksi dapat diakses",
              "kerentanan injeksi shell saat judul PR/Issue dimasukkan langsung ke blok run alih-alih lewat env"
            ],
            "a": 0,
            "explain": "pull_request_target Pitfall berperan untuk celah kritis saat menjalankan kode tak tepercaya dari fork dengan akses penuh secrets repositori."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Script Injection (${{ github.event... }})` pada topik Keamanan Workflow Actions (Anti Pwn Request) di GitHub?",
            "options": [
              "celah kritis saat menjalankan kode tak tepercaya dari fork dengan akses penuh secrets repositori",
              "kerentanan injeksi shell saat judul PR/Issue dimasukkan langsung ke blok run alih-alih lewat env",
              "menghemat kuota rate limit API karena respons 304 Not Modified tidak dihitung pemakaian kuota",
              "memicu pipeline produksi otomatis ketika tag rilis baru v*.*.* diterbitkan"
            ],
            "a": 1,
            "explain": "Script Injection (${{ github.event... }}) berperan untuk kerentanan injeksi shell saat judul PR/Issue dimasukkan langsung ke blok run alih-alih lewat env."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Minimal Token Permissions` pada topik Keamanan Workflow Actions (Anti Pwn Request) di GitHub?",
            "options": [
              "membuka PR rilis khusus yang siap di-merge saat tim memutuskan menerbitkan versi baru",
              "memetakan kepemilikan review tiap paket dan direktori ke tim spesifik secara otomatis",
              "menetapkan permissions: {} di tingkat atas lalu hanya membuka izin per job yang membutuhkan",
              "mengusulkan tambalan kode otomatis untuk peringatan kerentanan yang ditemukan CodeQL"
            ],
            "a": 2,
            "explain": "Minimal Token Permissions berperan untuk menetapkan permissions: {} di tingkat atas lalu hanya membuka izin per job yang membutuhkan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `StepSecurity / Harden-Runner` pada topik Keamanan Workflow Actions (Anti Pwn Request) di GitHub?",
            "options": [
              "membantu penulis merangkum perubahan besar PR secara jelas bagi reviewer",
              "mengemas alat CLI bahasa apa pun ke dalam Dockerfile agar portabel di runner Linux",
              "menjalankan aksi seperti /deploy-staging ketika anggota berwenang mengetik perintah di komentar PR",
              "memantau dan membatasi koneksi jaringan keluar tak terduga selama proses build CI"
            ],
            "a": 3,
            "explain": "StepSecurity / Harden-Runner berperan untuk memantau dan membatasi koneksi jaringan keluar tak terduga selama proses build CI."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Third-Party Action Audit` pada topik Keamanan Workflow Actions (Anti Pwn Request) di GitHub?",
            "options": [
              "memeriksa kode sumber aksi eksternal dan menguncinya ke commit SHA imutabel",
              "mencadangkan kode, Issues, dan Wiki secara berkala demi rencana keberlangsungan bisnis",
              "mengelola Issue lama tak aktif secara sopan tanpa menutup laporan bug valid terlalu cepat",
              "melindungi aplikasi dan rantai pasok CI/CD dari kerentanan pihak ketiga"
            ],
            "a": 0,
            "explain": "Third-Party Action Audit berperan untuk memeriksa kode sumber aksi eksternal dan menguncinya ke commit SHA imutabel."
          }
        ]
      },
      {
        "id": "github-22",
        "level": "Advance",
        "title": "GitHub REST & GraphQL API",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada GitHub (GitHub REST & GraphQL API), perintah atau konsep yang berfungsi untuk pustaka klien resmi untuk berinteraksi dengan GitHub REST dan GraphQL API secara terketik adalah",
            "options": [
              "Deployment Environments",
              "Relative Base Path (./)",
              "Dependabot Alerts",
              "Octokit SDK"
            ],
            "a": 3,
            "explain": "Octokit SDK digunakan untuk pustaka klien resmi untuk berinteraksi dengan GitHub REST dan GraphQL API secara terketik."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (GitHub REST & GraphQL API), perintah atau konsep yang berfungsi untuk mengambil data bersarang (repo, PR, review, status) dalam satu panggilan query tanpa over-fetching adalah",
            "options": [
              "GraphQL API v4",
              "gh release create",
              "actions/cache",
              "retention-days"
            ],
            "a": 0,
            "explain": "GraphQL API v4 digunakan untuk mengambil data bersarang (repo, PR, review, status) dalam satu panggilan query tanpa over-fetching."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (GitHub REST & GraphQL API), perintah atau konsep yang berfungsi untuk menghemat kuota rate limit API karena respons 304 Not Modified tidak dihitung pemakaian kuota adalah",
            "options": [
              "GITHUB_STEP_SUMMARY",
              "Conditional Requests (ETag)",
              "schedule (cron)",
              "SARIF Report"
            ],
            "a": 1,
            "explain": "Conditional Requests (ETag) digunakan untuk menghemat kuota rate limit API karena respons 304 Not Modified tidak dihitung pemakaian kuota."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (GitHub REST & GraphQL API), perintah atau konsep yang berfungsi untuk menulis skrip otomasi JavaScript menggunakan Octokit terautentikasi langsung di dalam YAML workflow adalah",
            "options": [
              "CodeQL",
              "Prebuilds Codespaces",
              "actions/github-script",
              "Outside Collaborators"
            ],
            "a": 2,
            "explain": "actions/github-script digunakan untuk menulis skrip otomasi JavaScript menggunakan Octokit terautentikasi langsung di dalam YAML workflow."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (GitHub REST & GraphQL API), perintah atau konsep yang berfungsi untuk memverifikasi HMAC-SHA256 payload webhook agar server penerima aman dari permintaan palsu adalah",
            "options": [
              "Merge Queue",
              "id-token: write",
              "Actions Runner Controller (ARC)",
              "Webhook Signature (X-Hub-Signature-256)"
            ],
            "a": 3,
            "explain": "Webhook Signature (X-Hub-Signature-256) digunakan untuk memverifikasi HMAC-SHA256 payload webhook agar server penerima aman dari permintaan palsu."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Octokit SDK` pada topik GitHub REST & GraphQL API di GitHub?",
            "options": [
              "menahan job E2E berat hingga PR keluar dari status Draft untuk efisiensi biaya runner",
              "memberikan panduan arsitektur dan konvensi kode proyek agar saran AI konsisten",
              "mengemas dependensi JavaScript Action ke dist/ agar runner langsung mengeksekusi tanpa npm install",
              "pustaka klien resmi untuk berinteraksi dengan GitHub REST dan GraphQL API secara terketik"
            ],
            "a": 3,
            "explain": "Octokit SDK berperan untuk pustaka klien resmi untuk berinteraksi dengan GitHub REST dan GraphQL API secara terketik."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `GraphQL API v4` pada topik GitHub REST & GraphQL API di GitHub?",
            "options": [
              "mengambil data bersarang (repo, PR, review, status) dalam satu panggilan query tanpa over-fetching",
              "toolkit resmi untuk membaca input, menetapkan output, dan menandai kegagalan job",
              "mewajibkan seluruh commit pada cabang produksi memiliki tanda tangan GPG/SSH terverifikasi",
              "menandai tugas ramah pemula agar kontributor baru mudah ikut berpartisipasi"
            ],
            "a": 0,
            "explain": "GraphQL API v4 berperan untuk mengambil data bersarang (repo, PR, review, status) dalam satu panggilan query tanpa over-fetching."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Conditional Requests (ETag)` pada topik GitHub REST & GraphQL API di GitHub?",
            "options": [
              "melaporkan tautan Preview URL dan status deploy dari platform eksternal ke timeline PR",
              "menghemat kuota rate limit API karena respons 304 Not Modified tidak dihitung pemakaian kuota",
              "standar keamanan modern bebas static key dan anti kebocoran kredensial",
              "halaman dokumentasi utama yang otomatis tampil di beranda repositori GitHub"
            ],
            "a": 1,
            "explain": "Conditional Requests (ETag) berperan untuk menghemat kuota rate limit API karena respons 304 Not Modified tidak dihitung pemakaian kuota."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `actions/github-script` pada topik GitHub REST & GraphQL API di GitHub?",
            "options": [
              "menandai repositori favorit dan mengikuti notifikasi aktivitas proyek",
              "kata kunci di deskripsi PR yang otomatis menutup Issue terkait ketika PR di-merge",
              "menulis skrip otomasi JavaScript menggunakan Octokit terautentikasi langsung di dalam YAML workflow",
              "menentukan pemicu event repositori yang menjalankan workflow otomatis"
            ],
            "a": 2,
            "explain": "actions/github-script berperan untuk menulis skrip otomasi JavaScript menggunakan Octokit terautentikasi langsung di dalam YAML workflow."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Webhook Signature (X-Hub-Signature-256)` pada topik GitHub REST & GraphQL API di GitHub?",
            "options": [
              "lokasi berkas YAML yang mendefinisikan alur otomatisasi CI/CD GitHub Actions",
              "melihat daftar Issue terbuka pada repositori aktif lewat baris perintah",
              "mewajibkan Squash atau Rebase merge agar grafik riwayat cabang utama tetap lurus",
              "memverifikasi HMAC-SHA256 payload webhook agar server penerima aman dari permintaan palsu"
            ],
            "a": 3,
            "explain": "Webhook Signature (X-Hub-Signature-256) berperan untuk memverifikasi HMAC-SHA256 payload webhook agar server penerima aman dari permintaan palsu."
          }
        ]
      },
      {
        "id": "github-23",
        "level": "Advance",
        "title": "Automasi Rilis: Changesets & Release Please",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada GitHub (Automasi Rilis: Changesets & Release Please), perintah atau konsep yang berfungsi untuk otomatis menghitung versi SemVer baru dan memperbarui CHANGELOG.md berdasarkan Conventional Commits adalah",
            "options": [
              "Pin Action to Commit SHA",
              "Package Visibility & Retention",
              "Release Please / Semantic Release",
              "GitHub Codespaces"
            ],
            "a": 2,
            "explain": "Release Please / Semantic Release digunakan untuk otomatis menghitung versi SemVer baru dan memperbarui CHANGELOG.md berdasarkan Conventional Commits."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Automasi Rilis: Changesets & Release Please), perintah atau konsep yang berfungsi untuk mengelola catatan perubahan dan versi independen untuk banyak paket dalam satu repositori adalah",
            "options": [
              "devcontainer.json",
              "GitHub Apps",
              "GitHub Insights & Pulse",
              "Changesets (Monorepo)"
            ],
            "a": 3,
            "explain": "Changesets (Monorepo) digunakan untuk mengelola catatan perubahan dan versi independen untuk banyak paket dalam satu repositori."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Automasi Rilis: Changesets & Release Please), perintah atau konsep yang berfungsi untuk menerbitkan paket npm dari GitHub Actions disertai tanda bukti kriptografis sumber repositori adalah",
            "options": [
              "npm Provenance Publishing",
              "Funding (.github/FUNDING.yml)",
              "Self-Hosted Runner",
              "Minimal Token Permissions"
            ],
            "a": 0,
            "explain": "npm Provenance Publishing digunakan untuk menerbitkan paket npm dari GitHub Actions disertai tanda bukti kriptografis sumber repositori."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Automasi Rilis: Changesets & Release Please), perintah atau konsep yang berfungsi untuk membuka PR rilis khusus yang siap di-merge saat tim memutuskan menerbitkan versi baru adalah",
            "options": [
              "Script Injection (${{ github.event... }})",
              "Automated Release PR",
              "actions/github-script",
              "Path Filters (paths:)"
            ],
            "a": 1,
            "explain": "Automated Release PR digunakan untuk membuka PR rilis khusus yang siap di-merge saat tim memutuskan menerbitkan versi baru."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Automasi Rilis: Changesets & Release Please), perintah atau konsep yang berfungsi untuk memicu pipeline produksi otomatis ketika tag rilis baru v*.*.* diterbitkan adalah",
            "options": [
              "dorny/paths-filter",
              "Human-in-the-Loop Review",
              "Tag-Triggered Deploy",
              "GitHub Enterprise Importer (GEI)"
            ],
            "a": 2,
            "explain": "Tag-Triggered Deploy digunakan untuk memicu pipeline produksi otomatis ketika tag rilis baru v*.*.* diterbitkan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Release Please / Semantic Release` pada topik Automasi Rilis: Changesets & Release Please di GitHub?",
            "options": [
              "mengelompokkan pembaruan paket minor Dependabot menjadi satu PR mingguan agar tidak bising",
              "membuat salinan independen repositori orang lain ke akun sendiri untuk berkontribusi",
              "otomatis menghitung versi SemVer baru dan memperbarui CHANGELOG.md berdasarkan Conventional Commits",
              "merangkum banyak commit PR menjadi satu commit rapi saat digabung ke cabang utama"
            ],
            "a": 2,
            "explain": "Release Please / Semantic Release berperan untuk otomatis menghitung versi SemVer baru dan memperbarui CHANGELOG.md berdasarkan Conventional Commits."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Changesets (Monorepo)` pada topik Automasi Rilis: Changesets & Release Please di GitHub?",
            "options": [
              "menawarkan perbaikan kode langsung di komentar review agar bisa di-commit satu klik oleh penulis",
              "papan Kanban, tabel, dan roadmap interaktif yang tersinkron otomatis dengan Issues & PR",
              "mengambil dan berpindah ke cabang sebuah Pull Request secara instan untuk pengujian lokal",
              "mengelola catatan perubahan dan versi independen untuk banyak paket dalam satu repositori"
            ],
            "a": 3,
            "explain": "Changesets (Monorepo) berperan untuk mengelola catatan perubahan dan versi independen untuk banyak paket dalam satu repositori."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `npm Provenance Publishing` pada topik Automasi Rilis: Changesets & Release Please di GitHub?",
            "options": [
              "menerbitkan paket npm dari GitHub Actions disertai tanda bukti kriptografis sumber repositori",
              "membuat Pull Request baru langsung dari terminal tanpa membuka browser",
              "mensyaratkan persetujuan minimal satu atau lebih reviewer sebelum kode masuk ke main",
              "membatasi cakupan hak akses GITHUB_TOKEN sesuai prinsip hak istimewa minimal"
            ],
            "a": 0,
            "explain": "npm Provenance Publishing berperan untuk menerbitkan paket npm dari GitHub Actions disertai tanda bukti kriptografis sumber repositori."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Automated Release PR` pada topik Automasi Rilis: Changesets & Release Please di GitHub?",
            "options": [
              "token sementara berjangka waktu otomatis yang disediakan tiap job untuk memanggil GitHub API",
              "membuka PR rilis khusus yang siap di-merge saat tim memutuskan menerbitkan versi baru",
              "mengemas tag Git menjadi halaman rilis resmi lengkap dengan catatan perubahan dan lampiran biner",
              "memindai repositori secara berkelanjutan untuk menemukan API key atau token yang bocor"
            ],
            "a": 1,
            "explain": "Automated Release PR berperan untuk membuka PR rilis khusus yang siap di-merge saat tim memutuskan menerbitkan versi baru."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Tag-Triggered Deploy` pada topik Automasi Rilis: Changesets & Release Please di GitHub?",
            "options": [
              "membuka Pull Request otomatis untuk menaikkan versi paket rentan ke versi aman",
              "membatalkan run CI lama pada PR yang sama otomatis ketika push baru masuk",
              "memicu pipeline produksi otomatis ketika tag rilis baru v*.*.* diterbitkan",
              "mengizinkan satu berkas workflow dipanggil ulang oleh repositori lain agar tidak duplikasi YAML"
            ],
            "a": 2,
            "explain": "Tag-Triggered Deploy berperan untuk memicu pipeline produksi otomatis ketika tag rilis baru v*.*.* diterbitkan."
          }
        ]
      },
      {
        "id": "github-24",
        "level": "Advance",
        "title": "Optimasi Kecepatan & Biaya Actions",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada GitHub (Optimasi Kecepatan & Biaya Actions), perintah atau konsep yang berfungsi untuk hanya menjalankan workflow backend bila file di folder api/ berubah agar menghemat menit CI adalah",
            "options": [
              "Artifact Attestations",
              "Path Filters (paths:)",
              "pull_request_target Pitfall",
              "Conditional Requests (ETag)"
            ],
            "a": 1,
            "explain": "Path Filters (paths:) digunakan untuk hanya menjalankan workflow backend bila file di folder api/ berubah agar menghemat menit CI."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Optimasi Kecepatan & Biaya Actions), perintah atau konsep yang berfungsi untuk memanfaatkan cache npm/pnpm/Turborepo dan Docker GHA cache untuk memangkas durasi build adalah",
            "options": [
              "GraphQL API v4",
              "Automated Release PR",
              "Shared Build Cache",
              "Granular CODEOWNERS"
            ],
            "a": 2,
            "explain": "Shared Build Cache digunakan untuk memanfaatkan cache npm/pnpm/Turborepo dan Docker GHA cache untuk memangkas durasi build."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Optimasi Kecepatan & Biaya Actions), perintah atau konsep yang berfungsi untuk memasang timeout-minutes pada setiap job agar proses hang tidak menghabiskan kuota 6 jam default adalah",
            "options": [
              "Artifact Compression & Pruning",
              "PR Summary Generation",
              "Docker Container Action",
              "Timeout Minutes"
            ],
            "a": 3,
            "explain": "Timeout Minutes digunakan untuk memasang timeout-minutes pada setiap job agar proses hang tidak menghabiskan kuota 6 jam default."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Optimasi Kecepatan & Biaya Actions), perintah atau konsep yang berfungsi untuk menahan job E2E berat hingga PR keluar dari status Draft untuk efisiensi biaya runner adalah",
            "options": [
              "Draft PR Skip",
              "Bundling Action (ncc/esbuild)",
              "Backup Metadata & Repo",
              "Stale Bot Kebijaksanaan"
            ],
            "a": 0,
            "explain": "Draft PR Skip digunakan untuk menahan job E2E berat hingga PR keluar dari status Draft untuk efisiensi biaya runner."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Optimasi Kecepatan & Biaya Actions), perintah atau konsep yang berfungsi untuk memperkecil ukuran artefak uji dan memperpendek masa retensi agar tetap dalam batas gratis adalah",
            "options": [
              "Good First Issue Label",
              "Artifact Compression & Pruning",
              "Matrix + Cache + Concurrency",
              "LICENSE File"
            ],
            "a": 1,
            "explain": "Artifact Compression & Pruning digunakan untuk memperkecil ukuran artefak uji dan memperpendek masa retensi agar tetap dalam batas gratis."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Path Filters (paths:)` pada topik Optimasi Kecepatan & Biaya Actions di GitHub?",
            "options": [
              "aturan pelindung modern untuk mengunci cabang main dari push langsung dan penghapusan paksa",
              "hanya menjalankan workflow backend bila file di folder api/ berubah agar menghemat menit CI",
              "menyensor otomatis nilai rahasia menjadi *** apabila tak sengaja tercetak di konsol runner",
              "menonaktifkan pemrosesan Jekyll bawaan agar folder berawalan garis bawah (_next/assets) tidak hilang"
            ],
            "a": 1,
            "explain": "Path Filters (paths:) berperan untuk hanya menjalankan workflow backend bila file di folder api/ berubah agar menghemat menit CI."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Shared Build Cache` pada topik Optimasi Kecepatan & Biaya Actions di GitHub?",
            "options": [
              "memastikan aset JS/CSS tetap termuat benar saat situs di-host pada subfolder /nama-repo/",
              "memberi peringatan otomatis saat ada kerentanan CVE pada dependensi package.json atau composer.json",
              "memanfaatkan cache npm/pnpm/Turborepo dan Docker GHA cache untuk memangkas durasi build",
              "membiarkan seluruh kombinasi matrix selesai meski salah satu OS gagal agar diagnosa lengkap"
            ],
            "a": 2,
            "explain": "Shared Build Cache berperan untuk memanfaatkan cache npm/pnpm/Turborepo dan Docker GHA cache untuk memangkas durasi build."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Timeout Minutes` pada topik Optimasi Kecepatan & Biaya Actions di GitHub?",
            "options": [
              "menyimpan folder dependensi atau hasil kompilasi antar eksekusi workflow untuk mempercepat CI",
              "mengatur lama penyimpanan artefak (mis. 7 hari) guna menghemat kuota penyimpanan Actions",
              "registri Docker/OCI terintegrasi GitHub untuk menyimpan dan mendistribusikan image container",
              "memasang timeout-minutes pada setiap job agar proses hang tidak menghabiskan kuota 6 jam default"
            ],
            "a": 3,
            "explain": "Timeout Minutes berperan untuk memasang timeout-minutes pada setiap job agar proses hang tidak menghabiskan kuota 6 jam default."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Draft PR Skip` pada topik Optimasi Kecepatan & Biaya Actions di GitHub?",
            "options": [
              "menahan job E2E berat hingga PR keluar dari status Draft untuk efisiensi biaya runner",
              "menjalankan workflow berkala seperti pemindaian keamanan malam atau pembersihan cache",
              "format standar hasil pemindaian keamanan yang ditampilkan langsung di tab Security Code Scanning",
              "membagikan pratinjau aplikasi yang berjalan di dalam Codespace melalui URL HTTPS terautentikasi"
            ],
            "a": 0,
            "explain": "Draft PR Skip berperan untuk menahan job E2E berat hingga PR keluar dari status Draft untuk efisiensi biaya runner."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Artifact Compression & Pruning` pada topik Optimasi Kecepatan & Biaya Actions di GitHub?",
            "options": [
              "membangun dan meng-cache dependensi terlebih dahulu agar pembukaan Codespace hanya butuh beberapa detik",
              "memperkecil ukuran artefak uji dan memperpendek masa retensi agar tetap dalam batas gratis",
              "memberikan akses hanya ke satu repositori tertentu bagi kontraktor tanpa akses tingkat organisasi",
              "menukar token OIDC GitHub menjadi kredensial sementara cloud tanpa menyimpan AWS_SECRET_ACCESS_KEY"
            ],
            "a": 1,
            "explain": "Artifact Compression & Pruning berperan untuk memperkecil ukuran artefak uji dan memperpendek masa retensi agar tetap dalam batas gratis."
          }
        ]
      },
      {
        "id": "github-25",
        "level": "Advance",
        "title": "Monorepo Governance di GitHub",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada GitHub (Monorepo Governance di GitHub), perintah atau konsep yang berfungsi untuk memetakan kepemilikan review tiap paket dan direktori ke tim spesifik secara otomatis adalah",
            "options": [
              "Granular CODEOWNERS",
              "Issue Forms per Package",
              "@actions/core & @actions/exec",
              "Branch Signing Enforcement"
            ],
            "a": 0,
            "explain": "Granular CODEOWNERS digunakan untuk memetakan kepemilikan review tiap paket dan direktori ke tim spesifik secara otomatis."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Monorepo Governance di GitHub), perintah atau konsep yang berfungsi untuk mendeteksi layanan mana yang berubah dalam PR monorepo lalu menjalankan job secara selektif adalah",
            "options": [
              "Repository Archiving",
              "dorny/paths-filter",
              "Deployment Status API",
              "OIDC + Environments + Push Protection"
            ],
            "a": 1,
            "explain": "dorny/paths-filter digunakan untuk mendeteksi layanan mana yang berubah dalam PR monorepo lalu menjalankan job secara selektif."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Monorepo Governance di GitHub), perintah atau konsep yang berfungsi untuk menjaga integritas puluhan PR harian di monorepo tanpa saling merusak build adalah",
            "options": [
              "Rulesets + CODEOWNERS + CI Checks",
              "Star & Watch",
              "Merge Queue + Required Checks",
              "Closes #123"
            ],
            "a": 2,
            "explain": "Merge Queue + Required Checks digunakan untuk menjaga integritas puluhan PR harian di monorepo tanpa saling merusak build."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Monorepo Governance di GitHub), perintah atau konsep yang berfungsi untuk mengatur secara ketat hanya bot rilis tertentu yang boleh mendorong tag atau changelog adalah",
            "options": [
              "Squash & Merge",
              ".github/workflows/*.yml",
              "gh issue list",
              "Repository Rulesets Bypass"
            ],
            "a": 3,
            "explain": "Repository Rulesets Bypass digunakan untuk mengatur secara ketat hanya bot rilis tertentu yang boleh mendorong tag atau changelog."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Monorepo Governance di GitHub), perintah atau konsep yang berfungsi untuk menyediakan dropdown pilihan paket di formulir bug agar triase monorepo cepat adalah",
            "options": [
              "Issue Forms per Package",
              "gh pr checkout",
              "CODEOWNERS",
              "GitHub Pages"
            ],
            "a": 0,
            "explain": "Issue Forms per Package digunakan untuk menyediakan dropdown pilihan paket di formulir bug agar triase monorepo cepat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Granular CODEOWNERS` pada topik Monorepo Governance di GitHub di GitHub?",
            "options": [
              "memetakan kepemilikan review tiap paket dan direktori ke tim spesifik secara otomatis",
              "mengambil artefak dari job sebelumnya untuk dipakai pada tahap deployment",
              "menambahkan tombol pemicu manual lengkap dengan parameter input di tab Actions",
              "mesin analisis kode semantik GitHub yang mendeteksi celah SQLi, XSS, dan path traversal di PR"
            ],
            "a": 0,
            "explain": "Granular CODEOWNERS berperan untuk memetakan kepemilikan review tiap paket dan direktori ke tim spesifik secara otomatis."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `dorny/paths-filter` pada topik Monorepo Governance di GitHub di GitHub?",
            "options": [
              "mengatur visibilitas publik/privat serta penghapusan otomatis tag image lama",
              "mendeteksi layanan mana yang berubah dalam PR monorepo lalu menjalankan job secara selektif",
              "lingkungan pengembangan cloud berbasis container siap pakai langsung dari browser atau VS Code",
              "menguji dan menggabungkan antrean PR secara berurutan agar cabang main yang sibuk tak pernah rusak"
            ],
            "a": 1,
            "explain": "dorny/paths-filter berperan untuk mendeteksi layanan mana yang berubah dalam PR monorepo lalu menjalankan job secara selektif."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Merge Queue + Required Checks` pada topik Monorepo Governance di GitHub di GitHub?",
            "options": [
              "integrasi bot terautentikasi dengan token berumur pendek yang jauh lebih aman daripada akun mesin",
              "memantau kecepatan penyelesaian PR, aktivitas kontributor, dan kesehatan repositori",
              "menjaga integritas puluhan PR harian di monorepo tanpa saling merusak build",
              "menghancurkan runner segera setelah satu job tuntas agar lingkungan selalu bersih dan aman"
            ],
            "a": 2,
            "explain": "Merge Queue + Required Checks berperan untuk menjaga integritas puluhan PR harian di monorepo tanpa saling merusak build."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Repository Rulesets Bypass` pada topik Monorepo Governance di GitHub di GitHub?",
            "options": [
              "menjalankan job GitHub Actions pada mesin sendiri yang punya akses jaringan privat atau GPU khusus",
              "menetapkan permissions: {} di tingkat atas lalu hanya membuka izin per job yang membutuhkan",
              "memverifikasi HMAC-SHA256 payload webhook agar server penerima aman dari permintaan palsu",
              "mengatur secara ketat hanya bot rilis tertentu yang boleh mendorong tag atau changelog"
            ],
            "a": 3,
            "explain": "Repository Rulesets Bypass berperan untuk mengatur secara ketat hanya bot rilis tertentu yang boleh mendorong tag atau changelog."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Issue Forms per Package` pada topik Monorepo Governance di GitHub di GitHub?",
            "options": [
              "menyediakan dropdown pilihan paket di formulir bug agar triase monorepo cepat",
              "menulis skrip otomasi JavaScript menggunakan Octokit terautentikasi langsung di dalam YAML workflow",
              "hanya menjalankan workflow backend bila file di folder api/ berubah agar menghemat menit CI",
              "menjaga integritas puluhan PR harian di monorepo tanpa saling merusak build"
            ],
            "a": 0,
            "explain": "Issue Forms per Package berperan untuk menyediakan dropdown pilihan paket di formulir bug agar triase monorepo cepat."
          }
        ]
      },
      {
        "id": "github-26",
        "level": "Advance",
        "title": "GitHub Copilot & Review Terbantu AI",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada GitHub (GitHub Copilot & Review Terbantu AI), perintah atau konsep yang berfungsi untuk memberikan panduan arsitektur dan konvensi kode proyek agar saran AI konsisten adalah",
            "options": [
              "Repository",
              "Suggested Changes",
              "GitHub Projects",
              "Custom Instructions (.github/copilot-instructions.md)"
            ],
            "a": 3,
            "explain": "Custom Instructions (.github/copilot-instructions.md) digunakan untuk memberikan panduan arsitektur dan konvensi kode proyek agar saran AI konsisten."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (GitHub Copilot & Review Terbantu AI), perintah atau konsep yang berfungsi untuk membantu penulis merangkum perubahan besar PR secara jelas bagi reviewer adalah",
            "options": [
              "PR Summary Generation",
              "Milestones",
              "gh pr create",
              "Required Approving Reviews"
            ],
            "a": 0,
            "explain": "PR Summary Generation digunakan untuk membantu penulis merangkum perubahan besar PR secara jelas bagi reviewer."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (GitHub Copilot & Review Terbantu AI), perintah atau konsep yang berfungsi untuk mengusulkan tambalan kode otomatis untuk peringatan kerentanan yang ditemukan CodeQL adalah",
            "options": [
              "Required Status Checks",
              "Security Autofix",
              "GITHUB_TOKEN",
              "GitHub Releases"
            ],
            "a": 1,
            "explain": "Security Autofix digunakan untuk mengusulkan tambalan kode otomatis untuk peringatan kerentanan yang ditemukan CodeQL."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (GitHub Copilot & Review Terbantu AI), perintah atau konsep yang berfungsi untuk prinsip bahwa pengembang tetap wajib menguji dan memverifikasi setiap kode saran AI sebelum merge adalah",
            "options": [
              ".nojekyll",
              "Dependabot Security Updates",
              "Human-in-the-Loop Review",
              "concurrency: cancel-in-progress"
            ],
            "a": 2,
            "explain": "Human-in-the-Loop Review digunakan untuk prinsip bahwa pengembang tetap wajib menguji dan memverifikasi setiap kode saran AI sebelum merge."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (GitHub Copilot & Review Terbantu AI), perintah atau konsep yang berfungsi untuk memanfaatkan AI untuk memperluas kasus uji edge-case lalu memvalidasinya di CI adalah",
            "options": [
              "fail-fast: false",
              "Job Outputs",
              "docker/login-action",
              "Test Generation Workflow"
            ],
            "a": 3,
            "explain": "Test Generation Workflow digunakan untuk memanfaatkan AI untuk memperluas kasus uji edge-case lalu memvalidasinya di CI."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Custom Instructions (.github/copilot-instructions.md)` pada topik GitHub Copilot & Review Terbantu AI di GitHub?",
            "options": [
              "daftar periksa otomatis di deskripsi PR agar penulis menyertakan bukti tes dan tangkapan layar",
              "mewajibkan persetujuan manual dan batas cabang sebelum kredensial produksi dapat diakses",
              "kerentanan injeksi shell saat judul PR/Issue dimasukkan langsung ke blok run alih-alih lewat env",
              "memberikan panduan arsitektur dan konvensi kode proyek agar saran AI konsisten"
            ],
            "a": 3,
            "explain": "Custom Instructions (.github/copilot-instructions.md) berperan untuk memberikan panduan arsitektur dan konvensi kode proyek agar saran AI konsisten."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `PR Summary Generation` pada topik GitHub Copilot & Review Terbantu AI di GitHub?",
            "options": [
              "membantu penulis merangkum perubahan besar PR secara jelas bagi reviewer",
              "celah kritis saat menjalankan kode tak tepercaya dari fork dengan akses penuh secrets repositori",
              "menghemat kuota rate limit API karena respons 304 Not Modified tidak dihitung pemakaian kuota",
              "memicu pipeline produksi otomatis ketika tag rilis baru v*.*.* diterbitkan"
            ],
            "a": 0,
            "explain": "PR Summary Generation berperan untuk membantu penulis merangkum perubahan besar PR secara jelas bagi reviewer."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Security Autofix` pada topik GitHub Copilot & Review Terbantu AI di GitHub?",
            "options": [
              "membuka PR rilis khusus yang siap di-merge saat tim memutuskan menerbitkan versi baru",
              "mengusulkan tambalan kode otomatis untuk peringatan kerentanan yang ditemukan CodeQL",
              "memetakan kepemilikan review tiap paket dan direktori ke tim spesifik secara otomatis",
              "memelihara tag mayor bergerak sambil memublikasikan tag minor imutabel bagi pengguna"
            ],
            "a": 1,
            "explain": "Security Autofix berperan untuk mengusulkan tambalan kode otomatis untuk peringatan kerentanan yang ditemukan CodeQL."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Human-in-the-Loop Review` pada topik GitHub Copilot & Review Terbantu AI di GitHub?",
            "options": [
              "membantu penulis merangkum perubahan besar PR secara jelas bagi reviewer",
              "mengemas alat CLI bahasa apa pun ke dalam Dockerfile agar portabel di runner Linux",
              "prinsip bahwa pengembang tetap wajib menguji dan memverifikasi setiap kode saran AI sebelum merge",
              "menjalankan aksi seperti /deploy-staging ketika anggota berwenang mengetik perintah di komentar PR"
            ],
            "a": 2,
            "explain": "Human-in-the-Loop Review berperan untuk prinsip bahwa pengembang tetap wajib menguji dan memverifikasi setiap kode saran AI sebelum merge."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Test Generation Workflow` pada topik GitHub Copilot & Review Terbantu AI di GitHub?",
            "options": [
              "mencadangkan kode, Issues, dan Wiki secara berkala demi rencana keberlangsungan bisnis",
              "mengelola Issue lama tak aktif secara sopan tanpa menutup laporan bug valid terlalu cepat",
              "melindungi aplikasi dan rantai pasok CI/CD dari kerentanan pihak ketiga",
              "memanfaatkan AI untuk memperluas kasus uji edge-case lalu memvalidasinya di CI"
            ],
            "a": 3,
            "explain": "Test Generation Workflow berperan untuk memanfaatkan AI untuk memperluas kasus uji edge-case lalu memvalidasinya di CI."
          }
        ]
      },
      {
        "id": "github-27",
        "level": "Advance",
        "title": "Custom GitHub Actions (JS & Docker)",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada GitHub (Custom GitHub Actions (JS & Docker)), perintah atau konsep yang berfungsi untuk mendefinisikan nama, inputs, outputs, dan runtime sebuah Custom GitHub Action adalah",
            "options": [
              "Deployment Environments",
              "Relative Base Path (./)",
              "action.yml Metadata",
              "Dependabot Alerts"
            ],
            "a": 2,
            "explain": "action.yml Metadata digunakan untuk mendefinisikan nama, inputs, outputs, dan runtime sebuah Custom GitHub Action."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Custom GitHub Actions (JS & Docker)), perintah atau konsep yang berfungsi untuk toolkit resmi untuk membaca input, menetapkan output, dan menandai kegagalan job adalah",
            "options": [
              "gh release create",
              "actions/cache",
              "retention-days",
              "@actions/core & @actions/exec"
            ],
            "a": 3,
            "explain": "@actions/core & @actions/exec digunakan untuk toolkit resmi untuk membaca input, menetapkan output, dan menandai kegagalan job."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Custom GitHub Actions (JS & Docker)), perintah atau konsep yang berfungsi untuk mengemas dependensi JavaScript Action ke dist/ agar runner langsung mengeksekusi tanpa npm install adalah",
            "options": [
              "Bundling Action (ncc/esbuild)",
              "GITHUB_STEP_SUMMARY",
              "schedule (cron)",
              "SARIF Report"
            ],
            "a": 0,
            "explain": "Bundling Action (ncc/esbuild) digunakan untuk mengemas dependensi JavaScript Action ke dist/ agar runner langsung mengeksekusi tanpa npm install."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Custom GitHub Actions (JS & Docker)), perintah atau konsep yang berfungsi untuk mengemas alat CLI bahasa apa pun ke dalam Dockerfile agar portabel di runner Linux adalah",
            "options": [
              "CodeQL",
              "Docker Container Action",
              "Prebuilds Codespaces",
              "Outside Collaborators"
            ],
            "a": 1,
            "explain": "Docker Container Action digunakan untuk mengemas alat CLI bahasa apa pun ke dalam Dockerfile agar portabel di runner Linux."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Custom GitHub Actions (JS & Docker)), perintah atau konsep yang berfungsi untuk memelihara tag mayor bergerak sambil memublikasikan tag minor imutabel bagi pengguna adalah",
            "options": [
              "Merge Queue",
              "id-token: write",
              "Versioning Tag (v1 vs v1.2.3)",
              "Actions Runner Controller (ARC)"
            ],
            "a": 2,
            "explain": "Versioning Tag (v1 vs v1.2.3) digunakan untuk memelihara tag mayor bergerak sambil memublikasikan tag minor imutabel bagi pengguna."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `action.yml Metadata` pada topik Custom GitHub Actions (JS & Docker) di GitHub?",
            "options": [
              "menahan job E2E berat hingga PR keluar dari status Draft untuk efisiensi biaya runner",
              "memberikan panduan arsitektur dan konvensi kode proyek agar saran AI konsisten",
              "mendefinisikan nama, inputs, outputs, dan runtime sebuah Custom GitHub Action",
              "mengemas dependensi JavaScript Action ke dist/ agar runner langsung mengeksekusi tanpa npm install"
            ],
            "a": 2,
            "explain": "action.yml Metadata berperan untuk mendefinisikan nama, inputs, outputs, dan runtime sebuah Custom GitHub Action."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `@actions/core & @actions/exec` pada topik Custom GitHub Actions (JS & Docker) di GitHub?",
            "options": [
              "mewajibkan seluruh commit pada cabang produksi memiliki tanda tangan GPG/SSH terverifikasi",
              "menandai tugas ramah pemula agar kontributor baru mudah ikut berpartisipasi",
              "membuat pipeline GitHub Actions cepat, hemat biaya, dan teruji lintas platform",
              "toolkit resmi untuk membaca input, menetapkan output, dan menandai kegagalan job"
            ],
            "a": 3,
            "explain": "@actions/core & @actions/exec berperan untuk toolkit resmi untuk membaca input, menetapkan output, dan menandai kegagalan job."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Bundling Action (ncc/esbuild)` pada topik Custom GitHub Actions (JS & Docker) di GitHub?",
            "options": [
              "mengemas dependensi JavaScript Action ke dist/ agar runner langsung mengeksekusi tanpa npm install",
              "melaporkan tautan Preview URL dan status deploy dari platform eksternal ke timeline PR",
              "standar keamanan modern bebas static key dan anti kebocoran kredensial",
              "halaman dokumentasi utama yang otomatis tampil di beranda repositori GitHub"
            ],
            "a": 0,
            "explain": "Bundling Action (ncc/esbuild) berperan untuk mengemas dependensi JavaScript Action ke dist/ agar runner langsung mengeksekusi tanpa npm install."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Docker Container Action` pada topik Custom GitHub Actions (JS & Docker) di GitHub?",
            "options": [
              "menandai repositori favorit dan mengikuti notifikasi aktivitas proyek",
              "mengemas alat CLI bahasa apa pun ke dalam Dockerfile agar portabel di runner Linux",
              "kata kunci di deskripsi PR yang otomatis menutup Issue terkait ketika PR di-merge",
              "menentukan pemicu event repositori yang menjalankan workflow otomatis"
            ],
            "a": 1,
            "explain": "Docker Container Action berperan untuk mengemas alat CLI bahasa apa pun ke dalam Dockerfile agar portabel di runner Linux."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Versioning Tag (v1 vs v1.2.3)` pada topik Custom GitHub Actions (JS & Docker) di GitHub?",
            "options": [
              "lokasi berkas YAML yang mendefinisikan alur otomatisasi CI/CD GitHub Actions",
              "melihat daftar Issue terbuka pada repositori aktif lewat baris perintah",
              "memelihara tag mayor bergerak sambil memublikasikan tag minor imutabel bagi pengguna",
              "mewajibkan Squash atau Rebase merge agar grafik riwayat cabang utama tetap lurus"
            ],
            "a": 2,
            "explain": "Versioning Tag (v1 vs v1.2.3) berperan untuk memelihara tag mayor bergerak sambil memublikasikan tag minor imutabel bagi pengguna."
          }
        ]
      },
      {
        "id": "github-28",
        "level": "Advance",
        "title": "Compliance, Backup & Migrasi GitHub",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada GitHub (Compliance, Backup & Migrasi GitHub), perintah atau konsep yang berfungsi untuk memigrasikan repositori beserta riwayat PR dan Issues antar organisasi secara andal adalah",
            "options": [
              "Pin Action to Commit SHA",
              "GitHub Enterprise Importer (GEI)",
              "Package Visibility & Retention",
              "GitHub Codespaces"
            ],
            "a": 1,
            "explain": "GitHub Enterprise Importer (GEI) digunakan untuk memigrasikan repositori beserta riwayat PR dan Issues antar organisasi secara andal."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Compliance, Backup & Migrasi GitHub), perintah atau konsep yang berfungsi untuk dasbor terpusat untuk memantau cakupan Dependabot, CodeQL, dan Secret Scanning di semua repo adalah",
            "options": [
              "devcontainer.json",
              "GitHub Apps",
              "Organization Security Overview",
              "GitHub Insights & Pulse"
            ],
            "a": 2,
            "explain": "Organization Security Overview digunakan untuk dasbor terpusat untuk memantau cakupan Dependabot, CodeQL, dan Secret Scanning di semua repo."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Compliance, Backup & Migrasi GitHub), perintah atau konsep yang berfungsi untuk mengubah proyek usang menjadi read-only agar kode tetap dapat dirujuk tanpa menerima perubahan baru adalah",
            "options": [
              "Funding (.github/FUNDING.yml)",
              "Self-Hosted Runner",
              "Minimal Token Permissions",
              "Repository Archiving"
            ],
            "a": 3,
            "explain": "Repository Archiving digunakan untuk mengubah proyek usang menjadi read-only agar kode tetap dapat dirujuk tanpa menerima perubahan baru."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Compliance, Backup & Migrasi GitHub), perintah atau konsep yang berfungsi untuk mewajibkan seluruh commit pada cabang produksi memiliki tanda tangan GPG/SSH terverifikasi adalah",
            "options": [
              "Branch Signing Enforcement",
              "Script Injection (${{ github.event... }})",
              "actions/github-script",
              "Path Filters (paths:)"
            ],
            "a": 0,
            "explain": "Branch Signing Enforcement digunakan untuk mewajibkan seluruh commit pada cabang produksi memiliki tanda tangan GPG/SSH terverifikasi."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Compliance, Backup & Migrasi GitHub), perintah atau konsep yang berfungsi untuk mencadangkan kode, Issues, dan Wiki secara berkala demi rencana keberlangsungan bisnis adalah",
            "options": [
              "Tag-Triggered Deploy",
              "Backup Metadata & Repo",
              "dorny/paths-filter",
              "Human-in-the-Loop Review"
            ],
            "a": 1,
            "explain": "Backup Metadata & Repo digunakan untuk mencadangkan kode, Issues, dan Wiki secara berkala demi rencana keberlangsungan bisnis."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `GitHub Enterprise Importer (GEI)` pada topik Compliance, Backup & Migrasi GitHub di GitHub?",
            "options": [
              "mengelompokkan pembaruan paket minor Dependabot menjadi satu PR mingguan agar tidak bising",
              "memigrasikan repositori beserta riwayat PR dan Issues antar organisasi secara andal",
              "membuat salinan independen repositori orang lain ke akun sendiri untuk berkontribusi",
              "merangkum banyak commit PR menjadi satu commit rapi saat digabung ke cabang utama"
            ],
            "a": 1,
            "explain": "GitHub Enterprise Importer (GEI) berperan untuk memigrasikan repositori beserta riwayat PR dan Issues antar organisasi secara andal."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Organization Security Overview` pada topik Compliance, Backup & Migrasi GitHub di GitHub?",
            "options": [
              "menawarkan perbaikan kode langsung di komentar review agar bisa di-commit satu klik oleh penulis",
              "papan Kanban, tabel, dan roadmap interaktif yang tersinkron otomatis dengan Issues & PR",
              "dasbor terpusat untuk memantau cakupan Dependabot, CodeQL, dan Secret Scanning di semua repo",
              "mengambil dan berpindah ke cabang sebuah Pull Request secara instan untuk pengujian lokal"
            ],
            "a": 2,
            "explain": "Organization Security Overview berperan untuk dasbor terpusat untuk memantau cakupan Dependabot, CodeQL, dan Secret Scanning di semua repo."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Repository Archiving` pada topik Compliance, Backup & Migrasi GitHub di GitHub?",
            "options": [
              "membuat Pull Request baru langsung dari terminal tanpa membuka browser",
              "mensyaratkan persetujuan minimal satu atau lebih reviewer sebelum kode masuk ke main",
              "membatasi cakupan hak akses GITHUB_TOKEN sesuai prinsip hak istimewa minimal",
              "mengubah proyek usang menjadi read-only agar kode tetap dapat dirujuk tanpa menerima perubahan baru"
            ],
            "a": 3,
            "explain": "Repository Archiving berperan untuk mengubah proyek usang menjadi read-only agar kode tetap dapat dirujuk tanpa menerima perubahan baru."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Branch Signing Enforcement` pada topik Compliance, Backup & Migrasi GitHub di GitHub?",
            "options": [
              "mewajibkan seluruh commit pada cabang produksi memiliki tanda tangan GPG/SSH terverifikasi",
              "token sementara berjangka waktu otomatis yang disediakan tiap job untuk memanggil GitHub API",
              "mengemas tag Git menjadi halaman rilis resmi lengkap dengan catatan perubahan dan lampiran biner",
              "memindai repositori secara berkelanjutan untuk menemukan API key atau token yang bocor"
            ],
            "a": 0,
            "explain": "Branch Signing Enforcement berperan untuk mewajibkan seluruh commit pada cabang produksi memiliki tanda tangan GPG/SSH terverifikasi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Backup Metadata & Repo` pada topik Compliance, Backup & Migrasi GitHub di GitHub?",
            "options": [
              "membuka Pull Request otomatis untuk menaikkan versi paket rentan ke versi aman",
              "mencadangkan kode, Issues, dan Wiki secara berkala demi rencana keberlangsungan bisnis",
              "membatalkan run CI lama pada PR yang sama otomatis ketika push baru masuk",
              "mengizinkan satu berkas workflow dipanggil ulang oleh repositori lain agar tidak duplikasi YAML"
            ],
            "a": 1,
            "explain": "Backup Metadata & Repo berperan untuk mencadangkan kode, Issues, dan Wiki secara berkala demi rencana keberlangsungan bisnis."
          }
        ]
      },
      {
        "id": "github-29",
        "level": "Advance",
        "title": "ChatOps & Integrasi Ekosistem",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada GitHub (ChatOps & Integrasi Ekosistem), perintah atau konsep yang berfungsi untuk menjalankan aksi seperti /deploy-staging ketika anggota berwenang mengetik perintah di komentar PR adalah",
            "options": [
              "issue_comment Trigger",
              "Artifact Attestations",
              "pull_request_target Pitfall",
              "Conditional Requests (ETag)"
            ],
            "a": 0,
            "explain": "issue_comment Trigger digunakan untuk menjalankan aksi seperti /deploy-staging ketika anggota berwenang mengetik perintah di komentar PR."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (ChatOps & Integrasi Ekosistem), perintah atau konsep yang berfungsi untuk mengirim peringatan rilis produksi atau kegagalan CI cabang main secara instan ke kanal tim adalah",
            "options": [
              "GraphQL API v4",
              "Slack / Discord Notifications",
              "Automated Release PR",
              "Granular CODEOWNERS"
            ],
            "a": 1,
            "explain": "Slack / Discord Notifications digunakan untuk mengirim peringatan rilis produksi atau kegagalan CI cabang main secara instan ke kanal tim."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (ChatOps & Integrasi Ekosistem), perintah atau konsep yang berfungsi untuk menghubungkan ID tiket di judul PR agar status tugas berpindah otomatis saat kode di-merge adalah",
            "options": [
              "Artifact Compression & Pruning",
              "PR Summary Generation",
              "Linear / Jira Auto-Linking",
              "Docker Container Action"
            ],
            "a": 2,
            "explain": "Linear / Jira Auto-Linking digunakan untuk menghubungkan ID tiket di judul PR agar status tugas berpindah otomatis saat kode di-merge."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (ChatOps & Integrasi Ekosistem), perintah atau konsep yang berfungsi untuk menampilkan status kelulusan workflow CI terbaru secara transparan di halaman depan repo adalah",
            "options": [
              "Bundling Action (ncc/esbuild)",
              "Backup Metadata & Repo",
              "Stale Bot Kebijaksanaan",
              "Status Badges di README"
            ],
            "a": 3,
            "explain": "Status Badges di README digunakan untuk menampilkan status kelulusan workflow CI terbaru secara transparan di halaman depan repo."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (ChatOps & Integrasi Ekosistem), perintah atau konsep yang berfungsi untuk melaporkan tautan Preview URL dan status deploy dari platform eksternal ke timeline PR adalah",
            "options": [
              "Deployment Status API",
              "Good First Issue Label",
              "Matrix + Cache + Concurrency",
              "LICENSE File"
            ],
            "a": 0,
            "explain": "Deployment Status API digunakan untuk melaporkan tautan Preview URL dan status deploy dari platform eksternal ke timeline PR."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `issue_comment Trigger` pada topik ChatOps & Integrasi Ekosistem di GitHub?",
            "options": [
              "menjalankan aksi seperti /deploy-staging ketika anggota berwenang mengetik perintah di komentar PR",
              "aturan pelindung modern untuk mengunci cabang main dari push langsung dan penghapusan paksa",
              "menyensor otomatis nilai rahasia menjadi *** apabila tak sengaja tercetak di konsol runner",
              "menonaktifkan pemrosesan Jekyll bawaan agar folder berawalan garis bawah (_next/assets) tidak hilang"
            ],
            "a": 0,
            "explain": "issue_comment Trigger berperan untuk menjalankan aksi seperti /deploy-staging ketika anggota berwenang mengetik perintah di komentar PR."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Slack / Discord Notifications` pada topik ChatOps & Integrasi Ekosistem di GitHub?",
            "options": [
              "memastikan aset JS/CSS tetap termuat benar saat situs di-host pada subfolder /nama-repo/",
              "mengirim peringatan rilis produksi atau kegagalan CI cabang main secara instan ke kanal tim",
              "memberi peringatan otomatis saat ada kerentanan CVE pada dependensi package.json atau composer.json",
              "membiarkan seluruh kombinasi matrix selesai meski salah satu OS gagal agar diagnosa lengkap"
            ],
            "a": 1,
            "explain": "Slack / Discord Notifications berperan untuk mengirim peringatan rilis produksi atau kegagalan CI cabang main secara instan ke kanal tim."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Linear / Jira Auto-Linking` pada topik ChatOps & Integrasi Ekosistem di GitHub?",
            "options": [
              "menyimpan folder dependensi atau hasil kompilasi antar eksekusi workflow untuk mempercepat CI",
              "mengatur lama penyimpanan artefak (mis. 7 hari) guna menghemat kuota penyimpanan Actions",
              "menghubungkan ID tiket di judul PR agar status tugas berpindah otomatis saat kode di-merge",
              "registri Docker/OCI terintegrasi GitHub untuk menyimpan dan mendistribusikan image container"
            ],
            "a": 2,
            "explain": "Linear / Jira Auto-Linking berperan untuk menghubungkan ID tiket di judul PR agar status tugas berpindah otomatis saat kode di-merge."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Status Badges di README` pada topik ChatOps & Integrasi Ekosistem di GitHub?",
            "options": [
              "menjalankan workflow berkala seperti pemindaian keamanan malam atau pembersihan cache",
              "format standar hasil pemindaian keamanan yang ditampilkan langsung di tab Security Code Scanning",
              "membagikan pratinjau aplikasi yang berjalan di dalam Codespace melalui URL HTTPS terautentikasi",
              "menampilkan status kelulusan workflow CI terbaru secara transparan di halaman depan repo"
            ],
            "a": 3,
            "explain": "Status Badges di README berperan untuk menampilkan status kelulusan workflow CI terbaru secara transparan di halaman depan repo."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Deployment Status API` pada topik ChatOps & Integrasi Ekosistem di GitHub?",
            "options": [
              "melaporkan tautan Preview URL dan status deploy dari platform eksternal ke timeline PR",
              "membangun dan meng-cache dependensi terlebih dahulu agar pembukaan Codespace hanya butuh beberapa detik",
              "memberikan akses hanya ke satu repositori tertentu bagi kontraktor tanpa akses tingkat organisasi",
              "menukar token OIDC GitHub menjadi kredensial sementara cloud tanpa menyimpan AWS_SECRET_ACCESS_KEY"
            ],
            "a": 0,
            "explain": "Deployment Status API berperan untuk melaporkan tautan Preview URL dan status deploy dari platform eksternal ke timeline PR."
          }
        ]
      },
      {
        "id": "github-30",
        "level": "Advance",
        "title": "Open Source Maintainer Best Practices",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada GitHub (Open Source Maintainer Best Practices), perintah atau konsep yang berfungsi untuk menandai tugas ramah pemula agar kontributor baru mudah ikut berpartisipasi adalah",
            "options": [
              "Issue Forms per Package",
              "@actions/core & @actions/exec",
              "Branch Signing Enforcement",
              "Good First Issue Label"
            ],
            "a": 3,
            "explain": "Good First Issue Label digunakan untuk menandai tugas ramah pemula agar kontributor baru mudah ikut berpartisipasi."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Open Source Maintainer Best Practices), perintah atau konsep yang berfungsi untuk mengelola Issue lama tak aktif secara sopan tanpa menutup laporan bug valid terlalu cepat adalah",
            "options": [
              "Stale Bot Kebijaksanaan",
              "Repository Archiving",
              "Deployment Status API",
              "OIDC + Environments + Push Protection"
            ],
            "a": 0,
            "explain": "Stale Bot Kebijaksanaan digunakan untuk mengelola Issue lama tak aktif secara sopan tanpa menutup laporan bug valid terlalu cepat."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Open Source Maintainer Best Practices), perintah atau konsep yang berfungsi untuk menjelaskan peta jalan, pengelola proyek, dan proses pengambilan keputusan secara terbuka adalah",
            "options": [
              "Rulesets + CODEOWNERS + CI Checks",
              "Funding & Governance Doc",
              "Star & Watch",
              "Closes #123"
            ],
            "a": 1,
            "explain": "Funding & Governance Doc digunakan untuk menjelaskan peta jalan, pengelola proyek, dan proses pengambilan keputusan secara terbuka."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Open Source Maintainer Best Practices), perintah atau konsep yang berfungsi untuk mewajibkan contoh reproduksi minimal pada laporan bug agar perbaikan cepat terverifikasi adalah",
            "options": [
              "Squash & Merge",
              ".github/workflows/*.yml",
              "Reproducible Bug MRE",
              "gh issue list"
            ],
            "a": 2,
            "explain": "Reproducible Bug MRE digunakan untuk mewajibkan contoh reproduksi minimal pada laporan bug agar perbaikan cepat terverifikasi."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Open Source Maintainer Best Practices), perintah atau konsep yang berfungsi untuk mengelompokkan pembaruan paket minor Dependabot menjadi satu PR mingguan agar tidak bising adalah",
            "options": [
              "gh pr checkout",
              "CODEOWNERS",
              "GitHub Pages",
              "Automated Dependency Grouping"
            ],
            "a": 3,
            "explain": "Automated Dependency Grouping digunakan untuk mengelompokkan pembaruan paket minor Dependabot menjadi satu PR mingguan agar tidak bising."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Good First Issue Label` pada topik Open Source Maintainer Best Practices di GitHub?",
            "options": [
              "mengambil artefak dari job sebelumnya untuk dipakai pada tahap deployment",
              "menambahkan tombol pemicu manual lengkap dengan parameter input di tab Actions",
              "mesin analisis kode semantik GitHub yang mendeteksi celah SQLi, XSS, dan path traversal di PR",
              "menandai tugas ramah pemula agar kontributor baru mudah ikut berpartisipasi"
            ],
            "a": 3,
            "explain": "Good First Issue Label berperan untuk menandai tugas ramah pemula agar kontributor baru mudah ikut berpartisipasi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Stale Bot Kebijaksanaan` pada topik Open Source Maintainer Best Practices di GitHub?",
            "options": [
              "mengelola Issue lama tak aktif secara sopan tanpa menutup laporan bug valid terlalu cepat",
              "mengatur visibilitas publik/privat serta penghapusan otomatis tag image lama",
              "lingkungan pengembangan cloud berbasis container siap pakai langsung dari browser atau VS Code",
              "menguji dan menggabungkan antrean PR secara berurutan agar cabang main yang sibuk tak pernah rusak"
            ],
            "a": 0,
            "explain": "Stale Bot Kebijaksanaan berperan untuk mengelola Issue lama tak aktif secara sopan tanpa menutup laporan bug valid terlalu cepat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Funding & Governance Doc` pada topik Open Source Maintainer Best Practices di GitHub?",
            "options": [
              "integrasi bot terautentikasi dengan token berumur pendek yang jauh lebih aman daripada akun mesin",
              "menjelaskan peta jalan, pengelola proyek, dan proses pengambilan keputusan secara terbuka",
              "memantau kecepatan penyelesaian PR, aktivitas kontributor, dan kesehatan repositori",
              "menghancurkan runner segera setelah satu job tuntas agar lingkungan selalu bersih dan aman"
            ],
            "a": 1,
            "explain": "Funding & Governance Doc berperan untuk menjelaskan peta jalan, pengelola proyek, dan proses pengambilan keputusan secara terbuka."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Reproducible Bug MRE` pada topik Open Source Maintainer Best Practices di GitHub?",
            "options": [
              "menjalankan job GitHub Actions pada mesin sendiri yang punya akses jaringan privat atau GPU khusus",
              "menetapkan permissions: {} di tingkat atas lalu hanya membuka izin per job yang membutuhkan",
              "mewajibkan contoh reproduksi minimal pada laporan bug agar perbaikan cepat terverifikasi",
              "memverifikasi HMAC-SHA256 payload webhook agar server penerima aman dari permintaan palsu"
            ],
            "a": 2,
            "explain": "Reproducible Bug MRE berperan untuk mewajibkan contoh reproduksi minimal pada laporan bug agar perbaikan cepat terverifikasi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Automated Dependency Grouping` pada topik Open Source Maintainer Best Practices di GitHub?",
            "options": [
              "menulis skrip otomasi JavaScript menggunakan Octokit terautentikasi langsung di dalam YAML workflow",
              "hanya menjalankan workflow backend bila file di folder api/ berubah agar menghemat menit CI",
              "menjaga integritas puluhan PR harian di monorepo tanpa saling merusak build",
              "mengelompokkan pembaruan paket minor Dependabot menjadi satu PR mingguan agar tidak bising"
            ],
            "a": 3,
            "explain": "Automated Dependency Grouping berperan untuk mengelompokkan pembaruan paket minor Dependabot menjadi satu PR mingguan agar tidak bising."
          }
        ]
      },
      {
        "id": "github-31",
        "level": "Advance",
        "title": "Master Review GitHub",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada GitHub (Master Review GitHub), perintah atau konsep yang berfungsi untuk menjamin tidak ada kode rusak atau tanpa review yang masuk ke cabang utama adalah",
            "options": [
              "Repository",
              "Suggested Changes",
              "Rulesets + CODEOWNERS + CI Checks",
              "GitHub Projects"
            ],
            "a": 2,
            "explain": "Rulesets + CODEOWNERS + CI Checks digunakan untuk menjamin tidak ada kode rusak atau tanpa review yang masuk ke cabang utama."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Master Review GitHub), perintah atau konsep yang berfungsi untuk standar keamanan modern bebas static key dan anti kebocoran kredensial adalah",
            "options": [
              "Milestones",
              "gh pr create",
              "Required Approving Reviews",
              "OIDC + Environments + Push Protection"
            ],
            "a": 3,
            "explain": "OIDC + Environments + Push Protection digunakan untuk standar keamanan modern bebas static key dan anti kebocoran kredensial."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Master Review GitHub), perintah atau konsep yang berfungsi untuk membuat pipeline GitHub Actions cepat, hemat biaya, dan teruji lintas platform adalah",
            "options": [
              "Matrix + Cache + Concurrency",
              "Required Status Checks",
              "GITHUB_TOKEN",
              "GitHub Releases"
            ],
            "a": 0,
            "explain": "Matrix + Cache + Concurrency digunakan untuk membuat pipeline GitHub Actions cepat, hemat biaya, dan teruji lintas platform."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Master Review GitHub), perintah atau konsep yang berfungsi untuk melindungi aplikasi dan rantai pasok CI/CD dari kerentanan pihak ketiga adalah",
            "options": [
              ".nojekyll",
              "CodeQL + Dependabot + SHA Pinning",
              "Dependabot Security Updates",
              "concurrency: cancel-in-progress"
            ],
            "a": 1,
            "explain": "CodeQL + Dependabot + SHA Pinning digunakan untuk melindungi aplikasi dan rantai pasok CI/CD dari kerentanan pihak ketiga."
          },
          {
            "type": "mc",
            "q": "Pada GitHub (Master Review GitHub), perintah atau konsep yang berfungsi untuk meningkatkan produktivitas kolaborasi harian dan standarisasi lintas repositori adalah",
            "options": [
              "fail-fast: false",
              "Job Outputs",
              "gh CLI + Reusable Workflows",
              "docker/login-action"
            ],
            "a": 2,
            "explain": "gh CLI + Reusable Workflows digunakan untuk meningkatkan produktivitas kolaborasi harian dan standarisasi lintas repositori."
          }
        ]
      }
    ]
  }
];

export { CONTENT_GITHUB };
