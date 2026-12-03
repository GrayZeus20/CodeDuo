/* CodeDuo — blok konten: topik "Git".
 * 1 topik (git) × 31 pelajaran (10 Dasar, 10 Menengah, 11 Advance). Total 305 soal.
 * Engine di content.js (barrel) & app.js. Format tipe soal: mc | fill | arrange.
 * ESM murni: dipakai Vite (browser) & Node (test).
 */
'use strict';

const CONTENT_GIT = [
  {
    "id": "git",
    "name": "Git",
    "icon": "🌿",
    "color": "#f05032",
    "desc": "Version control: commit, branch, merge, rebase, reflog, dan bisect",
    "lessons": [
      {
        "id": "git-1",
        "level": "Dasar",
        "title": "Pengenalan Git & Version Control",
        "exercises": [
          {
            "type": "arrange",
            "q": "Susun siklus dasar menyimpan perubahan pertama ke Git:",
            "blocks": [
              "git status",
              "git add src/app.js",
              "git commit -m \"feat: tambah fitur awal\"",
              "git log --oneline"
            ],
            "explain": "Periksa status, pilih file ke staging, simpan commit, lalu cek riwayat."
          },
          {
            "type": "mc",
            "q": "Pada Git (Pengenalan Git & Version Control), perintah atau konsep yang berfungsi untuk menginisialisasi repositori Git lokal baru di dalam direktori proyek adalah",
            "options": [
              "git init",
              "git log --oneline",
              "Detached HEAD",
              "git push -u origin"
            ],
            "a": 0,
            "explain": "git init digunakan untuk menginisialisasi repositori Git lokal baru di dalam direktori proyek."
          },
          {
            "type": "mc",
            "q": "Pada Git (Pengenalan Git & Version Control), perintah atau konsep yang berfungsi untuk menyalin seluruh repositori jarak jauh beserta riwayat commit-nya ke komputer lokal adalah",
            "options": [
              "git branch -d",
              "git clone",
              "git remote -v",
              "Global gitignore"
            ],
            "a": 1,
            "explain": "git clone digunakan untuk menyalin seluruh repositori jarak jauh beserta riwayat commit-nya ke komputer lokal."
          },
          {
            "type": "mc",
            "q": "Pada Git (Pengenalan Git & Version Control), perintah atau konsep yang berfungsi untuk memeriksa berkas yang dimodifikasi, di-stage, atau belum terlacak pada branch aktif adalah",
            "options": [
              "git rm --cached",
              "git reset --soft",
              "git status",
              "Annotated Tag (-a)"
            ],
            "a": 2,
            "explain": "git status digunakan untuk memeriksa berkas yang dimodifikasi, di-stage, atau belum terlacak pada branch aktif."
          },
          {
            "type": "mc",
            "q": "Pada Git (Pengenalan Git & Version Control), perintah atau konsep yang berfungsi untuk sistem kontrol versi di mana setiap pengembang memiliki salinan penuh riwayat repositori adalah",
            "options": [
              "git stash apply",
              "init.defaultBranch main",
              "git rebase --continue",
              "Distributed VCS"
            ],
            "a": 3,
            "explain": "Distributed VCS digunakan untuk sistem kontrol versi di mana setiap pengembang memiliki salinan penuh riwayat repositori."
          },
          {
            "type": "mc",
            "q": "Pada Git (Pengenalan Git & Version Control), perintah atau konsep yang berfungsi untuk membedakan perubahan mentah di folder kerja dari daftar perubahan yang siap di-commit adalah",
            "options": [
              "Working Tree vs Staging Area",
              "git pull --rebase",
              "drop",
              "HEAD@{2}"
            ],
            "a": 0,
            "explain": "Working Tree vs Staging Area digunakan untuk membedakan perubahan mentah di folder kerja dari daftar perubahan yang siap di-commit."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Git berikut agar dapat menginisialisasi repositori Git lokal baru di dalam direktori proyek:",
            "code": "git ___",
            "accept": [
              "init"
            ],
            "explain": "Gunakan init untuk menginisialisasi repositori Git lokal baru di dalam direktori proyek."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Git berikut agar dapat menyalin seluruh repositori jarak jauh beserta riwayat commit-nya ke komputer lokal:",
            "code": "git ___ https://github.com/user/repo.git",
            "accept": [
              "clone"
            ],
            "explain": "Gunakan clone untuk menyalin seluruh repositori jarak jauh beserta riwayat commit-nya ke komputer lokal."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Git berikut agar dapat memeriksa berkas yang dimodifikasi, di-stage, atau belum terlacak pada branch aktif:",
            "code": "git ___",
            "accept": [
              "status"
            ],
            "explain": "Gunakan status untuk memeriksa berkas yang dimodifikasi, di-stage, atau belum terlacak pada branch aktif."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Distributed VCS` pada topik Pengenalan Git & Version Control di Git?",
            "options": [
              "perintah tingkat rendah stabil untuk skrip otomasi seperti rev-parse, ls-tree, dan cat-file",
              "menambahkan catatan metadata ke commit tanpa mengubah hash SHA commit tersebut",
              "membuat salinan bare lengkap seluruh ref, cabang, dan tag untuk migrasi antar server Git",
              "sistem kontrol versi di mana setiap pengembang memiliki salinan penuh riwayat repositori"
            ],
            "a": 3,
            "explain": "Distributed VCS berperan untuk sistem kontrol versi di mana setiap pengembang memiliki salinan penuh riwayat repositori."
          }
        ]
      },
      {
        "id": "git-2",
        "level": "Dasar",
        "title": "Staging, Commit & Riwayat",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Git (Staging, Commit & Riwayat), perintah atau konsep yang berfungsi untuk memasukkan perubahan berkas ke staging area (index) sebelum di-commit adalah",
            "options": [
              "git restore --staged",
              "git stash -u",
              "git config --global user.name",
              "git add"
            ],
            "a": 3,
            "explain": "git add digunakan untuk memasukkan perubahan berkas ke staging area (index) sebelum di-commit."
          },
          {
            "type": "mc",
            "q": "Pada Git (Staging, Commit & Riwayat), perintah atau konsep yang berfungsi untuk merekam snapshot permanen dari staging area beserta pesan penjelasannya adalah",
            "options": [
              "git commit -m",
              "git describe --tags",
              "Golden Rule of Rebase",
              "git commit --amend"
            ],
            "a": 0,
            "explain": "git commit -m digunakan untuk merekam snapshot permanen dari staging area beserta pesan penjelasannya."
          },
          {
            "type": "mc",
            "q": "Pada Git (Staging, Commit & Riwayat), perintah atau konsep yang berfungsi untuk menampilkan ringkasan riwayat commit satu baris per commit secara ringkas adalah",
            "options": [
              "reword",
              "git log --oneline",
              "git add -p",
              "git blame"
            ],
            "a": 1,
            "explain": "git log --oneline digunakan untuk menampilkan ringkasan riwayat commit satu baris per commit secara ringkas."
          },
          {
            "type": "mc",
            "q": "Pada Git (Staging, Commit & Riwayat), perintah atau konsep yang berfungsi untuk membandingkan baris kode yang berubah di working tree sebelum di-stage adalah",
            "options": [
              "git bisect",
              "git worktree remove",
              "git diff",
              "Husky / Lefthook"
            ],
            "a": 2,
            "explain": "git diff digunakan untuk membandingkan baris kode yang berubah di working tree sebelum di-stage."
          },
          {
            "type": "mc",
            "q": "Pada Git (Staging, Commit & Riwayat), perintah atau konsep yang berfungsi untuk meninjau persis perubahan apa saja yang sudah masuk staging area sebelum commit adalah",
            "options": [
              "Conventional Commits",
              "Trunk-Based Development",
              "Verified Commit Badge",
              "git diff --staged"
            ],
            "a": 3,
            "explain": "git diff --staged digunakan untuk meninjau persis perubahan apa saja yang sudah masuk staging area sebelum commit."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Git berikut agar dapat memasukkan perubahan berkas ke staging area (index) sebelum di-commit:",
            "code": "git ___ index.html",
            "accept": [
              "add"
            ],
            "explain": "Gunakan add untuk memasukkan perubahan berkas ke staging area (index) sebelum di-commit."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Git berikut agar dapat merekam snapshot permanen dari staging area beserta pesan penjelasannya:",
            "code": "git ___ -m \"fix: perbaiki tombol\"",
            "accept": [
              "commit"
            ],
            "explain": "Gunakan commit untuk merekam snapshot permanen dari staging area beserta pesan penjelasannya."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Git berikut agar dapat menampilkan ringkasan riwayat commit satu baris per commit secara ringkas:",
            "code": "git ___ --oneline",
            "accept": [
              "log"
            ],
            "explain": "Gunakan log untuk menampilkan ringkasan riwayat commit satu baris per commit secara ringkas."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Git berikut agar dapat membandingkan baris kode yang berubah di working tree sebelum di-stage:",
            "code": "git ___",
            "accept": [
              "diff"
            ],
            "explain": "Gunakan diff untuk membandingkan baris kode yang berubah di working tree sebelum di-stage."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `git diff --staged` pada topik Staging, Commit & Riwayat di Git?",
            "options": [
              "menggabungkan riwayat perubahan dari cabang lain ke cabang yang sedang aktif",
              "mengunduh pembaruan metadata dan commit dari remote tanpa langsung mengubah working tree lokal",
              "melacak baris aturan .gitignore mana yang menyebabkan suatu berkas diabaikan",
              "meninjau persis perubahan apa saja yang sudah masuk staging area sebelum commit"
            ],
            "a": 3,
            "explain": "git diff --staged berperan untuk meninjau persis perubahan apa saja yang sudah masuk staging area sebelum commit."
          }
        ]
      },
      {
        "id": "git-3",
        "level": "Dasar",
        "title": "Branching & Switch",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Git (Branching & Switch), perintah atau konsep yang berfungsi untuk membuat cabang baru sekaligus langsung berpindah ke cabang tersebut adalah",
            "options": [
              "git format-patch",
              "git fsck --lost-found",
              "git switch -c",
              "git worktree list"
            ],
            "a": 2,
            "explain": "git switch -c digunakan untuk membuat cabang baru sekaligus langsung berpindah ke cabang tersebut."
          },
          {
            "type": "mc",
            "q": "Pada Git (Branching & Switch), perintah atau konsep yang berfungsi untuk menampilkan daftar cabang lokal dan menandai cabang yang sedang aktif adalah",
            "options": [
              "git worktree add",
              "pre-push Hook",
              "Pinned Submodule Commit",
              "git branch"
            ],
            "a": 3,
            "explain": "git branch digunakan untuk menampilkan daftar cabang lokal dan menandai cabang yang sedang aktif."
          },
          {
            "type": "mc",
            "q": "Pada Git (Branching & Switch), perintah atau konsep yang berfungsi untuk penunjuk khusus yang mengarah ke cabang atau commit yang sedang aktif di working tree adalah",
            "options": [
              "HEAD Pointer",
              "git subtree",
              "SSH Key Authentication",
              "Commit Object"
            ],
            "a": 0,
            "explain": "HEAD Pointer digunakan untuk penunjuk khusus yang mengarah ke cabang atau commit yang sedang aktif di working tree."
          },
          {
            "type": "mc",
            "q": "Pada Git (Branching & Switch), perintah atau konsep yang berfungsi untuk menghapus cabang lokal yang perubahannya sudah aman tergabung adalah",
            "options": [
              "Tree Object",
              "git branch -d",
              "Mencegah Repo Bloat",
              "git-filter-repo"
            ],
            "a": 1,
            "explain": "git branch -d digunakan untuk menghapus cabang lokal yang perubahannya sudah aman tergabung."
          },
          {
            "type": "mc",
            "q": "Pada Git (Branching & Switch), perintah atau konsep yang berfungsi untuk kondisi ketika HEAD menunjuk langsung ke hash commit tertentu, bukan ke nama cabang adalah",
            "options": [
              "Scalar",
              "git checkout --ours / --theirs",
              "Detached HEAD",
              "git status --porcelain"
            ],
            "a": 2,
            "explain": "Detached HEAD digunakan untuk kondisi ketika HEAD menunjuk langsung ke hash commit tertentu, bukan ke nama cabang."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Git berikut agar dapat membuat cabang baru sekaligus langsung berpindah ke cabang tersebut:",
            "code": "git ___ -c feat/login",
            "accept": [
              "switch"
            ],
            "explain": "Gunakan switch untuk membuat cabang baru sekaligus langsung berpindah ke cabang tersebut."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Git berikut agar dapat menampilkan daftar cabang lokal dan menandai cabang yang sedang aktif:",
            "code": "git ___",
            "accept": [
              "branch"
            ],
            "explain": "Gunakan branch untuk menampilkan daftar cabang lokal dan menandai cabang yang sedang aktif."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `HEAD Pointer` pada topik Branching & Switch di Git?",
            "options": [
              "penunjuk khusus yang mengarah ke cabang atau commit yang sedang aktif di working tree",
              "menampilkan daftar nama dan URL repositori jarak jauh yang terhubung",
              "daftar abaian lintas semua proyek di komputer (mis. .DS_Store atau Thumbs.db)",
              "mengatur ulang HEAD, staging, dan working tree secara total (hati-hati: perubahan belum commit hilang)"
            ],
            "a": 0,
            "explain": "HEAD Pointer berperan untuk penunjuk khusus yang mengarah ke cabang atau commit yang sedang aktif di working tree."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Git berikut agar dapat menghapus cabang lokal yang perubahannya sudah aman tergabung:",
            "code": "git branch ___ feat/login",
            "accept": [
              "-d"
            ],
            "explain": "Gunakan -d untuk menghapus cabang lokal yang perubahannya sudah aman tergabung."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Detached HEAD` pada topik Branching & Switch di Git?",
            "options": [
              "mengatur nama cabang bawaan saat menjalankan git init menjadi main",
              "melanjutkan proses rebase setelah konflik pada satu commit berhasil diselesaikan",
              "kondisi ketika HEAD menunjuk langsung ke hash commit tertentu, bukan ke nama cabang",
              "menyalin satu commit spesifik (mis. hotfix bug) dari cabang lain ke cabang aktif"
            ],
            "a": 2,
            "explain": "Detached HEAD berperan untuk kondisi ketika HEAD menunjuk langsung ke hash commit tertentu, bukan ke nama cabang."
          }
        ]
      },
      {
        "id": "git-4",
        "level": "Dasar",
        "title": "Merging & Menyelesaikan Konflik",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Git (Merging & Menyelesaikan Konflik), perintah atau konsep yang berfungsi untuk menggabungkan riwayat perubahan dari cabang lain ke cabang yang sedang aktif adalah",
            "options": [
              "Release Branch",
              "git merge",
              "Blob Object",
              "git lfs pull"
            ],
            "a": 1,
            "explain": "git merge digunakan untuk menggabungkan riwayat perubahan dari cabang lain ke cabang yang sedang aktif."
          },
          {
            "type": "mc",
            "q": "Pada Git (Merging & Menyelesaikan Konflik), perintah atau konsep yang berfungsi untuk penggabungan bersih dengan memajukan penunjuk cabang saat tidak ada commit baru di cabang utama adalah",
            "options": [
              "LFS Pointer File",
              "git maintenance start",
              "Fast-Forward Merge",
              "git config rerere.enabled true"
            ],
            "a": 2,
            "explain": "Fast-Forward Merge digunakan untuk penggabungan bersih dengan memajukan penunjuk cabang saat tidak ada commit baru di cabang utama."
          },
          {
            "type": "mc",
            "q": "Pada Git (Merging & Menyelesaikan Konflik), perintah atau konsep yang berfungsi untuk tanda <<<<<<<, =======, dan >>>>>>> yang menandai baris bentrok agar diselesaikan manual adalah",
            "options": [
              "Force Push Koordinasi",
              "Plumbing Commands",
              "git notes",
              "Merge Conflict Markers"
            ],
            "a": 3,
            "explain": "Merge Conflict Markers digunakan untuk tanda <<<<<<<, =======, dan >>>>>>> yang menandai baris bentrok agar diselesaikan manual."
          },
          {
            "type": "mc",
            "q": "Pada Git (Merging & Menyelesaikan Konflik), perintah atau konsep yang berfungsi untuk membatalkan proses penggabungan yang sedang konflik dan kembali ke kondisi sebelum merge adalah",
            "options": [
              "git merge --abort",
              "git shortlog -sn",
              "Orphan Branch (--orphan)",
              "Pesan Commit \"Mengapa\""
            ],
            "a": 0,
            "explain": "git merge --abort digunakan untuk membatalkan proses penggabungan yang sedang konflik dan kembali ke kondisi sebelum merge."
          },
          {
            "type": "mc",
            "q": "Pada Git (Merging & Menyelesaikan Konflik), perintah atau konsep yang berfungsi untuk commit penggabungan dengan dua induk saat kedua cabang sama-sama memiliki commit baru adalah",
            "options": [
              "Atomic Commits",
              "Three-Way Merge Commit",
              "Bisect + Blame",
              "Working Tree vs Staging Area"
            ],
            "a": 1,
            "explain": "Three-Way Merge Commit digunakan untuk commit penggabungan dengan dua induk saat kedua cabang sama-sama memiliki commit baru."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Git berikut agar dapat menggabungkan riwayat perubahan dari cabang lain ke cabang yang sedang aktif:",
            "code": "git ___ feat/login",
            "accept": [
              "merge"
            ],
            "explain": "Gunakan merge untuk menggabungkan riwayat perubahan dari cabang lain ke cabang yang sedang aktif."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Fast-Forward Merge` pada topik Merging & Menyelesaikan Konflik di Git?",
            "options": [
              "ikut menyimpan berkas baru yang belum terlacak (untracked) ke dalam stash",
              "menetapkan nama penulis yang melekat pada setiap commit di semua proyek lokal",
              "penggabungan bersih dengan memajukan penunjuk cabang saat tidak ada commit baru di cabang utama",
              "memperbarui cabang lokal di atas remote tanpa membuat merge commit tak perlu"
            ],
            "a": 2,
            "explain": "Fast-Forward Merge berperan untuk penggabungan bersih dengan memajukan penunjuk cabang saat tidak ada commit baru di cabang utama."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Merge Conflict Markers` pada topik Merging & Menyelesaikan Konflik di Git?",
            "options": [
              "larangan me-rebase cabang publik bersama yang sudah ditarik oleh pengembang lain",
              "memperbaiki pesan atau menambahkan file tertinggal ke commit paling terakhir",
              "mencatat setiap perpindahan HEAD lokal sehingga commit yang terhapus reset --hard masih bisa dipulihkan",
              "tanda <<<<<<<, =======, dan >>>>>>> yang menandai baris bentrok agar diselesaikan manual"
            ],
            "a": 3,
            "explain": "Merge Conflict Markers berperan untuk tanda <<<<<<<, =======, dan >>>>>>> yang menandai baris bentrok agar diselesaikan manual."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `git merge --abort` pada topik Merging & Menyelesaikan Konflik di Git?",
            "options": [
              "membatalkan proses penggabungan yang sedang konflik dan kembali ke kondisi sebelum merge",
              "memilih potongan baris (hunk) tertentu di dalam satu berkas untuk di-stage secara granular",
              "menampilkan hash commit, penulis, dan waktu perubahan terakhir tiap baris pada sebuah berkas",
              "berbagi satu repositori objek di antara semua worktree agar hemat ruang disk"
            ],
            "a": 0,
            "explain": "git merge --abort berperan untuk membatalkan proses penggabungan yang sedang konflik dan kembali ke kondisi sebelum merge."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Three-Way Merge Commit` pada topik Merging & Menyelesaikan Konflik di Git?",
            "options": [
              "menghapus folder worktree tambahan setelah pekerjaan cabang tersebut tuntas",
              "commit penggabungan dengan dua induk saat kedua cabang sama-sama memiliki commit baru",
              "pengelola Git hooks berbasis proyek agar seluruh anggota tim memakai aturan yang sama",
              "alur kerja ringkas: buat branch dari main, buka Pull Request, review, lalu deploy"
            ],
            "a": 1,
            "explain": "Three-Way Merge Commit berperan untuk commit penggabungan dengan dua induk saat kedua cabang sama-sama memiliki commit baru."
          }
        ]
      },
      {
        "id": "git-5",
        "level": "Dasar",
        "title": "Remote, Fetch, Pull & Push",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Git (Remote, Fetch, Pull & Push), perintah atau konsep yang berfungsi untuk menampilkan daftar nama dan URL repositori jarak jauh yang terhubung adalah",
            "options": [
              "git remote -v",
              "git mergetool",
              "git log --graph --all",
              "git merge-base"
            ],
            "a": 0,
            "explain": "git remote -v digunakan untuk menampilkan daftar nama dan URL repositori jarak jauh yang terhubung."
          },
          {
            "type": "mc",
            "q": "Pada Git (Remote, Fetch, Pull & Push), perintah atau konsep yang berfungsi untuk mengunggah commit lokal ke remote sekaligus menautkan cabang upstream default adalah",
            "options": [
              "git rebase --update-refs",
              "git push -u origin",
              "git archive",
              "Reflog + Worktree"
            ],
            "a": 1,
            "explain": "git push -u origin digunakan untuk mengunggah commit lokal ke remote sekaligus menautkan cabang upstream default."
          },
          {
            "type": "mc",
            "q": "Pada Git (Remote, Fetch, Pull & Push), perintah atau konsep yang berfungsi untuk mengunduh pembaruan metadata dan commit dari remote tanpa langsung mengubah working tree lokal adalah",
            "options": [
              "Revert Publik vs Rebase Lokal",
              "git status",
              "git fetch",
              "git diff --staged"
            ],
            "a": 2,
            "explain": "git fetch digunakan untuk mengunduh pembaruan metadata dan commit dari remote tanpa langsung mengubah working tree lokal."
          },
          {
            "type": "mc",
            "q": "Pada Git (Remote, Fetch, Pull & Push), perintah atau konsep yang berfungsi untuk menggabungkan git fetch dan merge/rebase untuk menyelaraskan cabang lokal dengan remote adalah",
            "options": [
              "git diff",
              "git merge",
              "git fetch",
              "git pull"
            ],
            "a": 3,
            "explain": "git pull digunakan untuk menggabungkan git fetch dan merge/rebase untuk menyelaraskan cabang lokal dengan remote."
          },
          {
            "type": "mc",
            "q": "Pada Git (Remote, Fetch, Pull & Push), perintah atau konsep yang berfungsi untuk remote-tracking branch yang mencatat posisi terakhir cabang main di server remote adalah",
            "options": [
              "origin/main",
              "git push -u origin",
              "Negation Pattern (!.env.example)",
              "git stash push -m"
            ],
            "a": 0,
            "explain": "origin/main digunakan untuk remote-tracking branch yang mencatat posisi terakhir cabang main di server remote."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Git berikut agar dapat menampilkan daftar nama dan URL repositori jarak jauh yang terhubung:",
            "code": "git ___ -v",
            "accept": [
              "remote"
            ],
            "explain": "Gunakan remote untuk menampilkan daftar nama dan URL repositori jarak jauh yang terhubung."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Git berikut agar dapat mengunggah commit lokal ke remote sekaligus menautkan cabang upstream default:",
            "code": "git ___ -u origin main",
            "accept": [
              "push"
            ],
            "explain": "Gunakan push untuk mengunggah commit lokal ke remote sekaligus menautkan cabang upstream default."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Git berikut agar dapat mengunduh pembaruan metadata dan commit dari remote tanpa langsung mengubah working tree lokal:",
            "code": "git ___ origin",
            "accept": [
              "fetch"
            ],
            "explain": "Gunakan fetch untuk mengunduh pembaruan metadata dan commit dari remote tanpa langsung mengubah working tree lokal."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Git berikut agar dapat menggabungkan git fetch dan merge/rebase untuk menyelaraskan cabang lokal dengan remote:",
            "code": "git ___ origin main",
            "accept": [
              "pull"
            ],
            "explain": "Gunakan pull untuk menggabungkan git fetch dan merge/rebase untuk menyelaraskan cabang lokal dengan remote."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `origin/main` pada topik Remote, Fetch, Pull & Push di Git?",
            "options": [
              "remote-tracking branch yang mencatat posisi terakhir cabang main di server remote",
              "menjaga kecepatan clone tetap kencang karena versi lama file biner tidak ikut terunduh semua",
              "alat modern cepat untuk menghapus berkas rahasia atau file besar dari seluruh riwayat commit",
              "menampilkan juga blok kode leluhur bersama (base) di antara ours dan theirs agar konflik lebih mudah dipahami"
            ],
            "a": 0,
            "explain": "origin/main berperan untuk remote-tracking branch yang mencatat posisi terakhir cabang main di server remote."
          }
        ]
      },
      {
        "id": "git-6",
        "level": "Dasar",
        "title": "File .gitignore & Kebersihan Repo",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Git (File .gitignore & Kebersihan Repo), perintah atau konsep yang berfungsi untuk daftar pola berkas/folder (seperti node_modules dan .env) agar tidak pernah terlacak Git adalah",
            "options": [
              "git init",
              "git log --oneline",
              "Detached HEAD",
              ".gitignore"
            ],
            "a": 3,
            "explain": ".gitignore digunakan untuk daftar pola berkas/folder (seperti node_modules dan .env) agar tidak pernah terlacak Git."
          },
          {
            "type": "mc",
            "q": "Pada Git (File .gitignore & Kebersihan Repo), perintah atau konsep yang berfungsi untuk menghentikan pelacakan berkas dari indeks Git tanpa menghapus berkas fisiknya di disk adalah",
            "options": [
              "git rm --cached",
              "git branch -d",
              "git remote -v",
              "Global gitignore"
            ],
            "a": 0,
            "explain": "git rm --cached digunakan untuk menghentikan pelacakan berkas dari indeks Git tanpa menghapus berkas fisiknya di disk."
          },
          {
            "type": "mc",
            "q": "Pada Git (File .gitignore & Kebersihan Repo), perintah atau konsep yang berfungsi untuk daftar abaian lintas semua proyek di komputer (mis. .DS_Store atau Thumbs.db) adalah",
            "options": [
              "git rm --cached",
              "Global gitignore",
              "git reset --soft",
              "Annotated Tag (-a)"
            ],
            "a": 1,
            "explain": "Global gitignore digunakan untuk daftar abaian lintas semua proyek di komputer (mis. .DS_Store atau Thumbs.db)."
          },
          {
            "type": "mc",
            "q": "Pada Git (File .gitignore & Kebersihan Repo), perintah atau konsep yang berfungsi untuk mengecualikan satu berkas contoh agar tetap terlacak meski pola .env.* diabaikan adalah",
            "options": [
              "git stash apply",
              "init.defaultBranch main",
              "Negation Pattern (!.env.example)",
              "git rebase --continue"
            ],
            "a": 2,
            "explain": "Negation Pattern (!.env.example) digunakan untuk mengecualikan satu berkas contoh agar tetap terlacak meski pola .env.* diabaikan."
          },
          {
            "type": "mc",
            "q": "Pada Git (File .gitignore & Kebersihan Repo), perintah atau konsep yang berfungsi untuk melacak baris aturan .gitignore mana yang menyebabkan suatu berkas diabaikan adalah",
            "options": [
              "git pull --rebase",
              "drop",
              "HEAD@{2}",
              "git check-ignore -v"
            ],
            "a": 3,
            "explain": "git check-ignore -v digunakan untuk melacak baris aturan .gitignore mana yang menyebabkan suatu berkas diabaikan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `.gitignore` pada topik File .gitignore & Kebersihan Repo di Git?",
            "options": [
              "menginisialisasi dan menarik isi submodule setelah melakukan clone standar",
              "menggabungkan seluruh commit cabang fitur menjadi satu commit bersih di cabang utama",
              "memetakan struktur direktori, nama berkas, izin file, dan referensi ke Blob atau Tree lain",
              "daftar pola berkas/folder (seperti node_modules dan .env) agar tidak pernah terlacak Git"
            ],
            "a": 3,
            "explain": ".gitignore berperan untuk daftar pola berkas/folder (seperti node_modules dan .env) agar tidak pernah terlacak Git."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Git berikut agar dapat menghentikan pelacakan berkas dari indeks Git tanpa menghapus berkas fisiknya di disk:",
            "code": "git rm ___ .env",
            "accept": [
              "--cached"
            ],
            "explain": "Gunakan --cached untuk menghentikan pelacakan berkas dari indeks Git tanpa menghapus berkas fisiknya di disk."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Global gitignore` pada topik File .gitignore & Kebersihan Repo di Git?",
            "options": [
              "menjadwalkan optimasi commit-graph dan prefetch otomatis di latar belakang pada repo besar",
              "daftar abaian lintas semua proyek di komputer (mis. .DS_Store atau Thumbs.db)",
              "mengingat cara penyelesaian konflik berulang lalu menerapkannya otomatis saat konflik sama muncul lagi",
              "mengambil hash commit pendek saat ini secara andal di dalam skrip build/CI"
            ],
            "a": 1,
            "explain": "Global gitignore berperan untuk daftar abaian lintas semua proyek di komputer (mis. .DS_Store atau Thumbs.db)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Negation Pattern (!.env.example)` pada topik File .gitignore & Kebersihan Repo di Git?",
            "options": [
              "perintah tingkat rendah stabil untuk skrip otomasi seperti rev-parse, ls-tree, dan cat-file",
              "menambahkan catatan metadata ke commit tanpa mengubah hash SHA commit tersebut",
              "mengecualikan satu berkas contoh agar tetap terlacak meski pola .env.* diabaikan",
              "membuat salinan bare lengkap seluruh ref, cabang, dan tag untuk migrasi antar server Git"
            ],
            "a": 2,
            "explain": "Negation Pattern (!.env.example) berperan untuk mengecualikan satu berkas contoh agar tetap terlacak meski pola .env.* diabaikan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `git check-ignore -v` pada topik File .gitignore & Kebersihan Repo di Git?",
            "options": [
              "membuat cabang baru tanpa riwayat leluhur sama sekali (mis. khusus gh-pages)",
              "menjelaskan alasan keputusan perubahan pada body commit, bukan sekadar mengulang diff",
              "mencegah kebocoran kredensial dan file sampah masuk ke riwayat repositori",
              "melacak baris aturan .gitignore mana yang menyebabkan suatu berkas diabaikan"
            ],
            "a": 3,
            "explain": "git check-ignore -v berperan untuk melacak baris aturan .gitignore mana yang menyebabkan suatu berkas diabaikan."
          }
        ]
      },
      {
        "id": "git-7",
        "level": "Dasar",
        "title": "Undo: Restore, Reset & Revert",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Git (Undo: Restore, Reset & Revert), perintah atau konsep yang berfungsi untuk membuang perubahan lokal yang belum di-commit pada berkas tertentu adalah",
            "options": [
              "git restore --staged",
              "git stash -u",
              "git restore",
              "git config --global user.name"
            ],
            "a": 2,
            "explain": "git restore digunakan untuk membuang perubahan lokal yang belum di-commit pada berkas tertentu."
          },
          {
            "type": "mc",
            "q": "Pada Git (Undo: Restore, Reset & Revert), perintah atau konsep yang berfungsi untuk mengeluarkan berkas dari staging area tanpa menghilangkan hasil suntingannya adalah",
            "options": [
              "git describe --tags",
              "Golden Rule of Rebase",
              "git commit --amend",
              "git restore --staged"
            ],
            "a": 3,
            "explain": "git restore --staged digunakan untuk mengeluarkan berkas dari staging area tanpa menghilangkan hasil suntingannya."
          },
          {
            "type": "mc",
            "q": "Pada Git (Undo: Restore, Reset & Revert), perintah atau konsep yang berfungsi untuk membuat commit baru yang membalikkan perubahan commit lama secara aman pada cabang publik adalah",
            "options": [
              "git revert",
              "reword",
              "git add -p",
              "git blame"
            ],
            "a": 0,
            "explain": "git revert digunakan untuk membuat commit baru yang membalikkan perubahan commit lama secara aman pada cabang publik."
          },
          {
            "type": "mc",
            "q": "Pada Git (Undo: Restore, Reset & Revert), perintah atau konsep yang berfungsi untuk memundurkan HEAD ke commit sebelumnya sambil mempertahankan perubahan tetap di staging area adalah",
            "options": [
              "git bisect",
              "git reset --soft",
              "git worktree remove",
              "Husky / Lefthook"
            ],
            "a": 1,
            "explain": "git reset --soft digunakan untuk memundurkan HEAD ke commit sebelumnya sambil mempertahankan perubahan tetap di staging area."
          },
          {
            "type": "mc",
            "q": "Pada Git (Undo: Restore, Reset & Revert), perintah atau konsep yang berfungsi untuk mengatur ulang HEAD, staging, dan working tree secara total (hati-hati: perubahan belum commit hilang) adalah",
            "options": [
              "Conventional Commits",
              "Trunk-Based Development",
              "git reset --hard",
              "Verified Commit Badge"
            ],
            "a": 2,
            "explain": "git reset --hard digunakan untuk mengatur ulang HEAD, staging, dan working tree secara total (hati-hati: perubahan belum commit hilang)."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Git berikut agar dapat membuang perubahan lokal yang belum di-commit pada berkas tertentu:",
            "code": "git ___ app.js",
            "accept": [
              "restore"
            ],
            "explain": "Gunakan restore untuk membuang perubahan lokal yang belum di-commit pada berkas tertentu."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Git berikut agar dapat mengeluarkan berkas dari staging area tanpa menghilangkan hasil suntingannya:",
            "code": "git restore ___ app.js",
            "accept": [
              "--staged"
            ],
            "explain": "Gunakan --staged untuk mengeluarkan berkas dari staging area tanpa menghilangkan hasil suntingannya."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Git berikut agar dapat membuat commit baru yang membalikkan perubahan commit lama secara aman pada cabang publik:",
            "code": "git ___ HEAD",
            "accept": [
              "revert"
            ],
            "explain": "Gunakan revert untuk membuat commit baru yang membalikkan perubahan commit lama secara aman pada cabang publik."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `git reset --soft` pada topik Undo: Restore, Reset & Revert di Git?",
            "options": [
              "memeriksa berkas yang dimodifikasi, di-stage, atau belum terlacak pada branch aktif",
              "memundurkan HEAD ke commit sebelumnya sambil mempertahankan perubahan tetap di staging area",
              "meninjau persis perubahan apa saja yang sudah masuk staging area sebelum commit",
              "penggabungan bersih dengan memajukan penunjuk cabang saat tidak ada commit baru di cabang utama"
            ],
            "a": 1,
            "explain": "git reset --soft berperan untuk memundurkan HEAD ke commit sebelumnya sambil mempertahankan perubahan tetap di staging area."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `git reset --hard` pada topik Undo: Restore, Reset & Revert di Git?",
            "options": [
              "menggabungkan riwayat perubahan dari cabang lain ke cabang yang sedang aktif",
              "mengunduh pembaruan metadata dan commit dari remote tanpa langsung mengubah working tree lokal",
              "mengatur ulang HEAD, staging, dan working tree secara total (hati-hati: perubahan belum commit hilang)",
              "melacak baris aturan .gitignore mana yang menyebabkan suatu berkas diabaikan"
            ],
            "a": 2,
            "explain": "git reset --hard berperan untuk mengatur ulang HEAD, staging, dan working tree secara total (hati-hati: perubahan belum commit hilang)."
          }
        ]
      },
      {
        "id": "git-8",
        "level": "Dasar",
        "title": "Menyimpan Sementara dengan git stash",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Git (Menyimpan Sementara dengan git stash), perintah atau konsep yang berfungsi untuk menyimpan perubahan belum selesai ke rak sementara beserta label catatan adalah",
            "options": [
              "git format-patch",
              "git stash push -m",
              "git fsck --lost-found",
              "git worktree list"
            ],
            "a": 1,
            "explain": "git stash push -m digunakan untuk menyimpan perubahan belum selesai ke rak sementara beserta label catatan."
          },
          {
            "type": "mc",
            "q": "Pada Git (Menyimpan Sementara dengan git stash), perintah atau konsep yang berfungsi untuk menerapkan kembali simpanan stash terbaru sekaligus menghapusnya dari daftar stash adalah",
            "options": [
              "git worktree add",
              "pre-push Hook",
              "git stash pop",
              "Pinned Submodule Commit"
            ],
            "a": 2,
            "explain": "git stash pop digunakan untuk menerapkan kembali simpanan stash terbaru sekaligus menghapusnya dari daftar stash."
          },
          {
            "type": "mc",
            "q": "Pada Git (Menyimpan Sementara dengan git stash), perintah atau konsep yang berfungsi untuk menampilkan seluruh daftar simpanan perubahan sementara yang tersimpan adalah",
            "options": [
              "git subtree",
              "SSH Key Authentication",
              "Commit Object",
              "git stash list"
            ],
            "a": 3,
            "explain": "git stash list digunakan untuk menampilkan seluruh daftar simpanan perubahan sementara yang tersimpan."
          },
          {
            "type": "mc",
            "q": "Pada Git (Menyimpan Sementara dengan git stash), perintah atau konsep yang berfungsi untuk ikut menyimpan berkas baru yang belum terlacak (untracked) ke dalam stash adalah",
            "options": [
              "git stash -u",
              "Tree Object",
              "Mencegah Repo Bloat",
              "git-filter-repo"
            ],
            "a": 0,
            "explain": "git stash -u digunakan untuk ikut menyimpan berkas baru yang belum terlacak (untracked) ke dalam stash."
          },
          {
            "type": "mc",
            "q": "Pada Git (Menyimpan Sementara dengan git stash), perintah atau konsep yang berfungsi untuk menerapkan perubahan dari stash tanpa menghapus entri stash tersebut dari daftar adalah",
            "options": [
              "Scalar",
              "git stash apply",
              "git checkout --ours / --theirs",
              "git status --porcelain"
            ],
            "a": 1,
            "explain": "git stash apply digunakan untuk menerapkan perubahan dari stash tanpa menghapus entri stash tersebut dari daftar."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Git berikut agar dapat menyimpan perubahan belum selesai ke rak sementara beserta label catatan:",
            "code": "git ___ push -m \"wip navbar\"",
            "accept": [
              "stash"
            ],
            "explain": "Gunakan stash untuk menyimpan perubahan belum selesai ke rak sementara beserta label catatan."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Git berikut agar dapat menerapkan kembali simpanan stash terbaru sekaligus menghapusnya dari daftar stash:",
            "code": "git stash ___",
            "accept": [
              "pop"
            ],
            "explain": "Gunakan pop untuk menerapkan kembali simpanan stash terbaru sekaligus menghapusnya dari daftar stash."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `git stash list` pada topik Menyimpan Sementara dengan git stash di Git?",
            "options": [
              "menampilkan daftar nama dan URL repositori jarak jauh yang terhubung",
              "daftar abaian lintas semua proyek di komputer (mis. .DS_Store atau Thumbs.db)",
              "mengatur ulang HEAD, staging, dan working tree secara total (hati-hati: perubahan belum commit hilang)",
              "menampilkan seluruh daftar simpanan perubahan sementara yang tersimpan"
            ],
            "a": 3,
            "explain": "git stash list berperan untuk menampilkan seluruh daftar simpanan perubahan sementara yang tersimpan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `git stash -u` pada topik Menyimpan Sementara dengan git stash di Git?",
            "options": [
              "ikut menyimpan berkas baru yang belum terlacak (untracked) ke dalam stash",
              "memundurkan HEAD ke commit sebelumnya sambil mempertahankan perubahan tetap di staging area",
              "tag rilis penuh yang menyimpan nama pembuat, tanggal, dan pesan rilis secara permanen",
              "mengatur konversi akhiran baris CRLF/LF lintas Windows dan Linux agar diff tidak kotor"
            ],
            "a": 0,
            "explain": "git stash -u berperan untuk ikut menyimpan berkas baru yang belum terlacak (untracked) ke dalam stash."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `git stash apply` pada topik Menyimpan Sementara dengan git stash di Git?",
            "options": [
              "mengatur nama cabang bawaan saat menjalankan git init menjadi main",
              "menerapkan perubahan dari stash tanpa menghapus entri stash tersebut dari daftar",
              "melanjutkan proses rebase setelah konflik pada satu commit berhasil diselesaikan",
              "menyalin satu commit spesifik (mis. hotfix bug) dari cabang lain ke cabang aktif"
            ],
            "a": 1,
            "explain": "git stash apply berperan untuk menerapkan perubahan dari stash tanpa menghapus entri stash tersebut dari daftar."
          }
        ]
      },
      {
        "id": "git-9",
        "level": "Dasar",
        "title": "Tagging & Penandaan Rilis",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Git (Tagging & Penandaan Rilis), perintah atau konsep yang berfungsi untuk tag rilis penuh yang menyimpan nama pembuat, tanggal, dan pesan rilis secara permanen adalah",
            "options": [
              "Annotated Tag (-a)",
              "Release Branch",
              "Blob Object",
              "git lfs pull"
            ],
            "a": 0,
            "explain": "Annotated Tag (-a) digunakan untuk tag rilis penuh yang menyimpan nama pembuat, tanggal, dan pesan rilis secara permanen."
          },
          {
            "type": "mc",
            "q": "Pada Git (Tagging & Penandaan Rilis), perintah atau konsep yang berfungsi untuk penunjuk sederhana ke satu hash commit tanpa metadata tambahan adalah",
            "options": [
              "LFS Pointer File",
              "Lightweight Tag",
              "git maintenance start",
              "git config rerere.enabled true"
            ],
            "a": 1,
            "explain": "Lightweight Tag digunakan untuk penunjuk sederhana ke satu hash commit tanpa metadata tambahan."
          },
          {
            "type": "mc",
            "q": "Pada Git (Tagging & Penandaan Rilis), perintah atau konsep yang berfungsi untuk mengunggah tag rilis lokal ke repositori remote karena git push biasa tidak mengirim tag adalah",
            "options": [
              "Force Push Koordinasi",
              "Plumbing Commands",
              "git push origin --tags",
              "git notes"
            ],
            "a": 2,
            "explain": "git push origin --tags digunakan untuk mengunggah tag rilis lokal ke repositori remote karena git push biasa tidak mengirim tag."
          },
          {
            "type": "mc",
            "q": "Pada Git (Tagging & Penandaan Rilis), perintah atau konsep yang berfungsi untuk konvensi penomoran rilis MAJOR.MINOR.PATCH yang dipasangkan dengan tag Git adalah",
            "options": [
              "git shortlog -sn",
              "Orphan Branch (--orphan)",
              "Pesan Commit \"Mengapa\"",
              "Semantic Versioning (v1.2.3)"
            ],
            "a": 3,
            "explain": "Semantic Versioning (v1.2.3) digunakan untuk konvensi penomoran rilis MAJOR.MINOR.PATCH yang dipasangkan dengan tag Git."
          },
          {
            "type": "mc",
            "q": "Pada Git (Tagging & Penandaan Rilis), perintah atau konsep yang berfungsi untuk menampilkan nama tag terdekat beserta jumlah commit sejak rilis tersebut adalah",
            "options": [
              "git describe --tags",
              "Atomic Commits",
              "Bisect + Blame",
              "Working Tree vs Staging Area"
            ],
            "a": 0,
            "explain": "git describe --tags digunakan untuk menampilkan nama tag terdekat beserta jumlah commit sejak rilis tersebut."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Git berikut agar dapat tag rilis penuh yang menyimpan nama pembuat, tanggal, dan pesan rilis secara permanen:",
            "code": "git tag ___ v1.0.0 -m \"Rilis perdana\"",
            "accept": [
              "-a"
            ],
            "explain": "Gunakan -a untuk tag rilis penuh yang menyimpan nama pembuat, tanggal, dan pesan rilis secara permanen."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Lightweight Tag` pada topik Tagging & Penandaan Rilis di Git?",
            "options": [
              "ikut menyimpan berkas baru yang belum terlacak (untracked) ke dalam stash",
              "penunjuk sederhana ke satu hash commit tanpa metadata tambahan",
              "menetapkan nama penulis yang melekat pada setiap commit di semua proyek lokal",
              "memperbarui cabang lokal di atas remote tanpa membuat merge commit tak perlu"
            ],
            "a": 1,
            "explain": "Lightweight Tag berperan untuk penunjuk sederhana ke satu hash commit tanpa metadata tambahan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `git push origin --tags` pada topik Tagging & Penandaan Rilis di Git?",
            "options": [
              "larangan me-rebase cabang publik bersama yang sudah ditarik oleh pengembang lain",
              "memperbaiki pesan atau menambahkan file tertinggal ke commit paling terakhir",
              "mengunggah tag rilis lokal ke repositori remote karena git push biasa tidak mengirim tag",
              "mencatat setiap perpindahan HEAD lokal sehingga commit yang terhapus reset --hard masih bisa dipulihkan"
            ],
            "a": 2,
            "explain": "git push origin --tags berperan untuk mengunggah tag rilis lokal ke repositori remote karena git push biasa tidak mengirim tag."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Semantic Versioning (v1.2.3)` pada topik Tagging & Penandaan Rilis di Git?",
            "options": [
              "memilih potongan baris (hunk) tertentu di dalam satu berkas untuk di-stage secara granular",
              "menampilkan hash commit, penulis, dan waktu perubahan terakhir tiap baris pada sebuah berkas",
              "berbagi satu repositori objek di antara semua worktree agar hemat ruang disk",
              "konvensi penomoran rilis MAJOR.MINOR.PATCH yang dipasangkan dengan tag Git"
            ],
            "a": 3,
            "explain": "Semantic Versioning (v1.2.3) berperan untuk konvensi penomoran rilis MAJOR.MINOR.PATCH yang dipasangkan dengan tag Git."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `git describe --tags` pada topik Tagging & Penandaan Rilis di Git?",
            "options": [
              "menampilkan nama tag terdekat beserta jumlah commit sejak rilis tersebut",
              "menghapus folder worktree tambahan setelah pekerjaan cabang tersebut tuntas",
              "pengelola Git hooks berbasis proyek agar seluruh anggota tim memakai aturan yang sama",
              "alur kerja ringkas: buat branch dari main, buka Pull Request, review, lalu deploy"
            ],
            "a": 0,
            "explain": "git describe --tags berperan untuk menampilkan nama tag terdekat beserta jumlah commit sejak rilis tersebut."
          }
        ]
      },
      {
        "id": "git-10",
        "level": "Dasar",
        "title": "Konfigurasi & Identitas Git",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Git (Konfigurasi & Identitas Git), perintah atau konsep yang berfungsi untuk menetapkan nama penulis yang melekat pada setiap commit di semua proyek lokal adalah",
            "options": [
              "git mergetool",
              "git log --graph --all",
              "git merge-base",
              "git config --global user.name"
            ],
            "a": 3,
            "explain": "git config --global user.name digunakan untuk menetapkan nama penulis yang melekat pada setiap commit di semua proyek lokal."
          },
          {
            "type": "mc",
            "q": "Pada Git (Konfigurasi & Identitas Git), perintah atau konsep yang berfungsi untuk mengatur nama cabang bawaan saat menjalankan git init menjadi main adalah",
            "options": [
              "init.defaultBranch main",
              "git rebase --update-refs",
              "git archive",
              "Reflog + Worktree"
            ],
            "a": 0,
            "explain": "init.defaultBranch main digunakan untuk mengatur nama cabang bawaan saat menjalankan git init menjadi main."
          },
          {
            "type": "mc",
            "q": "Pada Git (Konfigurasi & Identitas Git), perintah atau konsep yang berfungsi untuk mengatur konversi akhiran baris CRLF/LF lintas Windows dan Linux agar diff tidak kotor adalah",
            "options": [
              "Revert Publik vs Rebase Lokal",
              "core.autocrlf",
              "git status",
              "git diff --staged"
            ],
            "a": 1,
            "explain": "core.autocrlf digunakan untuk mengatur konversi akhiran baris CRLF/LF lintas Windows dan Linux agar diff tidak kotor."
          },
          {
            "type": "mc",
            "q": "Pada Git (Konfigurasi & Identitas Git), perintah atau konsep yang berfungsi untuk menampilkan semua setelan aktif beserta lokasi berkas konfigurasi asalnya adalah",
            "options": [
              "git diff",
              "git merge",
              "git config --list --show-origin",
              "git fetch"
            ],
            "a": 2,
            "explain": "git config --list --show-origin digunakan untuk menampilkan semua setelan aktif beserta lokasi berkas konfigurasi asalnya."
          },
          {
            "type": "mc",
            "q": "Pada Git (Konfigurasi & Identitas Git), perintah atau konsep yang berfungsi untuk membuat singkatan perintah kustom seperti git st untuk git status adalah",
            "options": [
              "git push -u origin",
              "Negation Pattern (!.env.example)",
              "git stash push -m",
              "Git Alias"
            ],
            "a": 3,
            "explain": "Git Alias digunakan untuk membuat singkatan perintah kustom seperti git st untuk git status."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Git berikut agar dapat menetapkan nama penulis yang melekat pada setiap commit di semua proyek lokal:",
            "code": "git ___ --global user.name \"Budi\"",
            "accept": [
              "config"
            ],
            "explain": "Gunakan config untuk menetapkan nama penulis yang melekat pada setiap commit di semua proyek lokal."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `init.defaultBranch main` pada topik Konfigurasi & Identitas Git di Git?",
            "options": [
              "mengatur nama cabang bawaan saat menjalankan git init menjadi main",
              "memindai objek dangling di .git/objects saat mencari perubahan yang terputus",
              "melihat seluruh direktori kerja aktif dan cabang yang terpasang padanya",
              "standar pesan terstruktur seperti feat:, fix:, dan refactor: untuk changelog otomatis"
            ],
            "a": 0,
            "explain": "init.defaultBranch main berperan untuk mengatur nama cabang bawaan saat menjalankan git init menjadi main."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `core.autocrlf` pada topik Konfigurasi & Identitas Git di Git?",
            "options": [
              "menjalankan unit test cepat sebelum commit diizinkan terunggah ke remote",
              "mengatur konversi akhiran baris CRLF/LF lintas Windows dan Linux agar diff tidak kotor",
              "memastikan proyek induk selalu mengacu pada hash commit stabil dari pustaka submodule",
              "menandatangani commit secara kriptografis (GPG/SSH) untuk membuktikan keaslian penulis"
            ],
            "a": 1,
            "explain": "core.autocrlf berperan untuk mengatur konversi akhiran baris CRLF/LF lintas Windows dan Linux agar diff tidak kotor."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `git config --list --show-origin` pada topik Konfigurasi & Identitas Git di Git?",
            "options": [
              "mengautentikasi push/pull ke remote secara aman tanpa mengetik kata sandi berulang kali",
              "menunjuk ke satu root Tree, commit induk, penulis, waktu, dan pesan commit",
              "menampilkan semua setelan aktif beserta lokasi berkas konfigurasi asalnya",
              "memindahkan berkas besar yang terlanjur masuk riwayat lama ke penyimpanan LFS"
            ],
            "a": 2,
            "explain": "git config --list --show-origin berperan untuk menampilkan semua setelan aktif beserta lokasi berkas konfigurasi asalnya."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Git Alias` pada topik Konfigurasi & Identitas Git di Git?",
            "options": [
              "menjaga kecepatan clone tetap kencang karena versi lama file biner tidak ikut terunduh semua",
              "alat modern cepat untuk menghapus berkas rahasia atau file besar dari seluruh riwayat commit",
              "menampilkan juga blok kode leluhur bersama (base) di antara ours dan theirs agar konflik lebih mudah dipahami",
              "membuat singkatan perintah kustom seperti git st untuk git status"
            ],
            "a": 3,
            "explain": "Git Alias berperan untuk membuat singkatan perintah kustom seperti git st untuk git status."
          }
        ]
      },
      {
        "id": "git-11",
        "level": "Menengah",
        "title": "Rebase & Riwayat Linear",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Git (Rebase & Riwayat Linear), perintah atau konsep yang berfungsi untuk memindahkan ulang commit cabang fitur di atas ujung terbaru cabang main agar riwayat rapi linear adalah",
            "options": [
              "git init",
              "git log --oneline",
              "git rebase main",
              "Detached HEAD"
            ],
            "a": 2,
            "explain": "git rebase main digunakan untuk memindahkan ulang commit cabang fitur di atas ujung terbaru cabang main agar riwayat rapi linear."
          },
          {
            "type": "mc",
            "q": "Pada Git (Rebase & Riwayat Linear), perintah atau konsep yang berfungsi untuk larangan me-rebase cabang publik bersama yang sudah ditarik oleh pengembang lain adalah",
            "options": [
              "git branch -d",
              "git remote -v",
              "Global gitignore",
              "Golden Rule of Rebase"
            ],
            "a": 3,
            "explain": "Golden Rule of Rebase digunakan untuk larangan me-rebase cabang publik bersama yang sudah ditarik oleh pengembang lain."
          },
          {
            "type": "mc",
            "q": "Pada Git (Rebase & Riwayat Linear), perintah atau konsep yang berfungsi untuk memperbarui cabang lokal di atas remote tanpa membuat merge commit tak perlu adalah",
            "options": [
              "git pull --rebase",
              "git rm --cached",
              "git reset --soft",
              "Annotated Tag (-a)"
            ],
            "a": 0,
            "explain": "git pull --rebase digunakan untuk memperbarui cabang lokal di atas remote tanpa membuat merge commit tak perlu."
          },
          {
            "type": "mc",
            "q": "Pada Git (Rebase & Riwayat Linear), perintah atau konsep yang berfungsi untuk melanjutkan proses rebase setelah konflik pada satu commit berhasil diselesaikan adalah",
            "options": [
              "git stash apply",
              "git rebase --continue",
              "init.defaultBranch main",
              "git cherry-pick"
            ],
            "a": 1,
            "explain": "git rebase --continue digunakan untuk melanjutkan proses rebase setelah konflik pada satu commit berhasil diselesaikan."
          },
          {
            "type": "mc",
            "q": "Pada Git (Rebase & Riwayat Linear), perintah atau konsep yang berfungsi untuk push paksa yang lebih aman karena gagal bila ada commit baru orang lain di remote adalah",
            "options": [
              "git pull --rebase",
              "drop",
              "git push --force-with-lease",
              "HEAD@{2}"
            ],
            "a": 2,
            "explain": "git push --force-with-lease digunakan untuk push paksa yang lebih aman karena gagal bila ada commit baru orang lain di remote."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Git berikut agar dapat memindahkan ulang commit cabang fitur di atas ujung terbaru cabang main agar riwayat rapi linear:",
            "code": "git ___ main",
            "accept": [
              "rebase"
            ],
            "explain": "Gunakan rebase untuk memindahkan ulang commit cabang fitur di atas ujung terbaru cabang main agar riwayat rapi linear."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Golden Rule of Rebase` pada topik Rebase & Riwayat Linear di Git?",
            "options": [
              "menyimpan isi mentah sebuah berkas terkompresi di .git/objects tanpa menyimpan nama file",
              "mengunduh berkas biner asli dari server LFS untuk cabang yang sedang aktif",
              "alat bawaan Git untuk mengelola monorepo berskala sangat besar dengan FSMonitor dan sparse-checkout",
              "larangan me-rebase cabang publik bersama yang sudah ditarik oleh pengembang lain"
            ],
            "a": 3,
            "explain": "Golden Rule of Rebase berperan untuk larangan me-rebase cabang publik bersama yang sudah ditarik oleh pengembang lain."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `git pull --rebase` pada topik Rebase & Riwayat Linear di Git?",
            "options": [
              "memperbarui cabang lokal di atas remote tanpa membuat merge commit tak perlu",
              "menjadwalkan optimasi commit-graph dan prefetch otomatis di latar belakang pada repo besar",
              "mengingat cara penyelesaian konflik berulang lalu menerapkannya otomatis saat konflik sama muncul lagi",
              "mengambil hash commit pendek saat ini secara andal di dalam skrip build/CI"
            ],
            "a": 0,
            "explain": "git pull --rebase berperan untuk memperbarui cabang lokal di atas remote tanpa membuat merge commit tak perlu."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `git rebase --continue` pada topik Rebase & Riwayat Linear di Git?",
            "options": [
              "perintah tingkat rendah stabil untuk skrip otomasi seperti rev-parse, ls-tree, dan cat-file",
              "melanjutkan proses rebase setelah konflik pada satu commit berhasil diselesaikan",
              "menambahkan catatan metadata ke commit tanpa mengubah hash SHA commit tersebut",
              "membuat salinan bare lengkap seluruh ref, cabang, dan tag untuk migrasi antar server Git"
            ],
            "a": 1,
            "explain": "git rebase --continue berperan untuk melanjutkan proses rebase setelah konflik pada satu commit berhasil diselesaikan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `git push --force-with-lease` pada topik Rebase & Riwayat Linear di Git?",
            "options": [
              "membuat cabang baru tanpa riwayat leluhur sama sekali (mis. khusus gh-pages)",
              "menjelaskan alasan keputusan perubahan pada body commit, bukan sekadar mengulang diff",
              "push paksa yang lebih aman karena gagal bila ada commit baru orang lain di remote",
              "mencegah kebocoran kredensial dan file sampah masuk ke riwayat repositori"
            ],
            "a": 2,
            "explain": "git push --force-with-lease berperan untuk push paksa yang lebih aman karena gagal bila ada commit baru orang lain di remote."
          }
        ]
      },
      {
        "id": "git-12",
        "level": "Menengah",
        "title": "Interactive Rebase & Squash",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Git (Interactive Rebase & Squash), perintah atau konsep yang berfungsi untuk mengedit, menggabungkan, atau mengurutkan ulang 3 commit terakhir secara interaktif adalah",
            "options": [
              "git restore --staged",
              "git rebase -i HEAD~3",
              "git stash -u",
              "git config --global user.name"
            ],
            "a": 1,
            "explain": "git rebase -i HEAD~3 digunakan untuk mengedit, menggabungkan, atau mengurutkan ulang 3 commit terakhir secara interaktif."
          },
          {
            "type": "mc",
            "q": "Pada Git (Interactive Rebase & Squash), perintah atau konsep yang berfungsi untuk menggabungkan beberapa commit kecil berantakan menjadi satu commit bersih bermakna adalah",
            "options": [
              "git describe --tags",
              "Golden Rule of Rebase",
              "squash / fixup",
              "git commit --amend"
            ],
            "a": 2,
            "explain": "squash / fixup digunakan untuk menggabungkan beberapa commit kecil berantakan menjadi satu commit bersih bermakna."
          },
          {
            "type": "mc",
            "q": "Pada Git (Interactive Rebase & Squash), perintah atau konsep yang berfungsi untuk mengubah pesan commit lama tanpa mengubah isi kode di dalamnya adalah",
            "options": [
              "git add -p",
              "git blame",
              "Shared .git Object Store",
              "reword"
            ],
            "a": 3,
            "explain": "reword digunakan untuk mengubah pesan commit lama tanpa mengubah isi kode di dalamnya."
          },
          {
            "type": "mc",
            "q": "Pada Git (Interactive Rebase & Squash), perintah atau konsep yang berfungsi untuk memperbaiki pesan atau menambahkan file tertinggal ke commit paling terakhir adalah",
            "options": [
              "git commit --amend",
              "git bisect",
              "git worktree remove",
              "Husky / Lefthook"
            ],
            "a": 0,
            "explain": "git commit --amend digunakan untuk memperbaiki pesan atau menambahkan file tertinggal ke commit paling terakhir."
          },
          {
            "type": "mc",
            "q": "Pada Git (Interactive Rebase & Squash), perintah atau konsep yang berfungsi untuk menghapus commit yang tidak diperlukan dari riwayat saat interactive rebase adalah",
            "options": [
              "Conventional Commits",
              "drop",
              "Trunk-Based Development",
              "Verified Commit Badge"
            ],
            "a": 1,
            "explain": "drop digunakan untuk menghapus commit yang tidak diperlukan dari riwayat saat interactive rebase."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Git berikut agar dapat mengedit, menggabungkan, atau mengurutkan ulang 3 commit terakhir secara interaktif:",
            "code": "git rebase ___ HEAD~3",
            "accept": [
              "-i"
            ],
            "explain": "Gunakan -i untuk mengedit, menggabungkan, atau mengurutkan ulang 3 commit terakhir secara interaktif."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `squash / fixup` pada topik Interactive Rebase & Squash di Git?",
            "options": [
              "memvisualisasikan topologi percabangan dan penggabungan repositori di terminal",
              "menemukan commit leluhur bersama terdekat antara dua cabang",
              "menggabungkan beberapa commit kecil berantakan menjadi satu commit bersih bermakna",
              "membuat tiap commit fokus pada satu perubahan logis utuh sehingga mudah di-review dan di-revert"
            ],
            "a": 2,
            "explain": "squash / fixup berperan untuk menggabungkan beberapa commit kecil berantakan menjadi satu commit bersih bermakna."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `reword` pada topik Interactive Rebase & Squash di Git?",
            "options": [
              "mengekspor kode bersih suatu tag/commit ke berkas .zip atau .tar.gz tanpa folder .git",
              "mengamankan pemulihan commit hilang sekaligus mendukung kerja paralel lintas cabang",
              "sistem kontrol versi di mana setiap pengembang memiliki salinan penuh riwayat repositori",
              "mengubah pesan commit lama tanpa mengubah isi kode di dalamnya"
            ],
            "a": 3,
            "explain": "reword berperan untuk mengubah pesan commit lama tanpa mengubah isi kode di dalamnya."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Git berikut agar dapat memperbaiki pesan atau menambahkan file tertinggal ke commit paling terakhir:",
            "code": "git commit ___",
            "accept": [
              "--amend"
            ],
            "explain": "Gunakan --amend untuk memperbaiki pesan atau menambahkan file tertinggal ke commit paling terakhir."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `drop` pada topik Interactive Rebase & Squash di Git?",
            "options": [
              "menggabungkan riwayat perubahan dari cabang lain ke cabang yang sedang aktif",
              "menghapus commit yang tidak diperlukan dari riwayat saat interactive rebase",
              "mengunduh pembaruan metadata dan commit dari remote tanpa langsung mengubah working tree lokal",
              "melacak baris aturan .gitignore mana yang menyebabkan suatu berkas diabaikan"
            ],
            "a": 1,
            "explain": "drop berperan untuk menghapus commit yang tidak diperlukan dari riwayat saat interactive rebase."
          }
        ]
      },
      {
        "id": "git-13",
        "level": "Menengah",
        "title": "Cherry-Pick & Patching",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Git (Cherry-Pick & Patching), perintah atau konsep yang berfungsi untuk menyalin satu commit spesifik (mis. hotfix bug) dari cabang lain ke cabang aktif adalah",
            "options": [
              "git cherry-pick",
              "git format-patch",
              "git fsck --lost-found",
              "git worktree list"
            ],
            "a": 0,
            "explain": "git cherry-pick digunakan untuk menyalin satu commit spesifik (mis. hotfix bug) dari cabang lain ke cabang aktif."
          },
          {
            "type": "mc",
            "q": "Pada Git (Cherry-Pick & Patching), perintah atau konsep yang berfungsi untuk menerapkan perubahan commit pilihan ke staging tanpa langsung membuat commit baru adalah",
            "options": [
              "git worktree add",
              "git cherry-pick -n",
              "pre-push Hook",
              "Pinned Submodule Commit"
            ],
            "a": 1,
            "explain": "git cherry-pick -n digunakan untuk menerapkan perubahan commit pilihan ke staging tanpa langsung membuat commit baru."
          },
          {
            "type": "mc",
            "q": "Pada Git (Cherry-Pick & Patching), perintah atau konsep yang berfungsi untuk mengekspor commit menjadi berkas .patch untuk dikirim via email atau review offline adalah",
            "options": [
              "git subtree",
              "SSH Key Authentication",
              "git format-patch",
              "Commit Object"
            ],
            "a": 2,
            "explain": "git format-patch digunakan untuk mengekspor commit menjadi berkas .patch untuk dikirim via email atau review offline."
          },
          {
            "type": "mc",
            "q": "Pada Git (Cherry-Pick & Patching), perintah atau konsep yang berfungsi untuk menerapkan berkas diff/patch ke working tree lokal adalah",
            "options": [
              "Tree Object",
              "Mencegah Repo Bloat",
              "git-filter-repo",
              "git apply"
            ],
            "a": 3,
            "explain": "git apply digunakan untuk menerapkan berkas diff/patch ke working tree lokal."
          },
          {
            "type": "mc",
            "q": "Pada Git (Cherry-Pick & Patching), perintah atau konsep yang berfungsi untuk memilih potongan baris (hunk) tertentu di dalam satu berkas untuk di-stage secara granular adalah",
            "options": [
              "git add -p",
              "Scalar",
              "git checkout --ours / --theirs",
              "git status --porcelain"
            ],
            "a": 0,
            "explain": "git add -p digunakan untuk memilih potongan baris (hunk) tertentu di dalam satu berkas untuk di-stage secara granular."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Git berikut agar dapat menyalin satu commit spesifik (mis. hotfix bug) dari cabang lain ke cabang aktif:",
            "code": "git ___ a1b2c3d",
            "accept": [
              "cherry-pick"
            ],
            "explain": "Gunakan cherry-pick untuk menyalin satu commit spesifik (mis. hotfix bug) dari cabang lain ke cabang aktif."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `git cherry-pick -n` pada topik Cherry-Pick & Patching di Git?",
            "options": [
              "menampilkan ringkasan riwayat commit satu baris per commit secara ringkas",
              "menerapkan perubahan commit pilihan ke staging tanpa langsung membuat commit baru",
              "kondisi ketika HEAD menunjuk langsung ke hash commit tertentu, bukan ke nama cabang",
              "mengunggah commit lokal ke remote sekaligus menautkan cabang upstream default"
            ],
            "a": 1,
            "explain": "git cherry-pick -n berperan untuk menerapkan perubahan commit pilihan ke staging tanpa langsung membuat commit baru."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `git format-patch` pada topik Cherry-Pick & Patching di Git?",
            "options": [
              "menampilkan daftar nama dan URL repositori jarak jauh yang terhubung",
              "daftar abaian lintas semua proyek di komputer (mis. .DS_Store atau Thumbs.db)",
              "mengekspor commit menjadi berkas .patch untuk dikirim via email atau review offline",
              "mengatur ulang HEAD, staging, dan working tree secara total (hati-hati: perubahan belum commit hilang)"
            ],
            "a": 2,
            "explain": "git format-patch berperan untuk mengekspor commit menjadi berkas .patch untuk dikirim via email atau review offline."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `git apply` pada topik Cherry-Pick & Patching di Git?",
            "options": [
              "memundurkan HEAD ke commit sebelumnya sambil mempertahankan perubahan tetap di staging area",
              "tag rilis penuh yang menyimpan nama pembuat, tanggal, dan pesan rilis secara permanen",
              "mengatur konversi akhiran baris CRLF/LF lintas Windows dan Linux agar diff tidak kotor",
              "menerapkan berkas diff/patch ke working tree lokal"
            ],
            "a": 3,
            "explain": "git apply berperan untuk menerapkan berkas diff/patch ke working tree lokal."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `git add -p` pada topik Cherry-Pick & Patching di Git?",
            "options": [
              "memilih potongan baris (hunk) tertentu di dalam satu berkas untuk di-stage secara granular",
              "mengatur nama cabang bawaan saat menjalankan git init menjadi main",
              "melanjutkan proses rebase setelah konflik pada satu commit berhasil diselesaikan",
              "menyalin satu commit spesifik (mis. hotfix bug) dari cabang lain ke cabang aktif"
            ],
            "a": 0,
            "explain": "git add -p berperan untuk memilih potongan baris (hunk) tertentu di dalam satu berkas untuk di-stage secara granular."
          }
        ]
      },
      {
        "id": "git-14",
        "level": "Menengah",
        "title": "Reflog: Penyelamat Commit Hilang",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Git (Reflog: Penyelamat Commit Hilang), perintah atau konsep yang berfungsi untuk mencatat setiap perpindahan HEAD lokal sehingga commit yang terhapus reset --hard masih bisa dipulihkan adalah",
            "options": [
              "Release Branch",
              "Blob Object",
              "git lfs pull",
              "git reflog"
            ],
            "a": 3,
            "explain": "git reflog digunakan untuk mencatat setiap perpindahan HEAD lokal sehingga commit yang terhapus reset --hard masih bisa dipulihkan."
          },
          {
            "type": "mc",
            "q": "Pada Git (Reflog: Penyelamat Commit Hilang), perintah atau konsep yang berfungsi untuk referensi posisi HEAD dua aksi sebelumnya di catatan reflog adalah",
            "options": [
              "HEAD@{2}",
              "LFS Pointer File",
              "git maintenance start",
              "git config rerere.enabled true"
            ],
            "a": 0,
            "explain": "HEAD@{2} digunakan untuk referensi posisi HEAD dua aksi sebelumnya di catatan reflog."
          },
          {
            "type": "mc",
            "q": "Pada Git (Reflog: Penyelamat Commit Hilang), perintah atau konsep yang berfungsi untuk membuat cabang baru dari hash commit yang ditemukan di reflog untuk menyelamatkan pekerjaan adalah",
            "options": [
              "Force Push Koordinasi",
              "Recovery Branch",
              "Plumbing Commands",
              "git notes"
            ],
            "a": 1,
            "explain": "Recovery Branch digunakan untuk membuat cabang baru dari hash commit yang ditemukan di reflog untuk menyelamatkan pekerjaan."
          },
          {
            "type": "mc",
            "q": "Pada Git (Reflog: Penyelamat Commit Hilang), perintah atau konsep yang berfungsi untuk pembersihan objek tak terjangkau setelah masa retensi reflog (default 90 hari) berakhir adalah",
            "options": [
              "git shortlog -sn",
              "Orphan Branch (--orphan)",
              "Garbage Collection (git gc)",
              "Pesan Commit \"Mengapa\""
            ],
            "a": 2,
            "explain": "Garbage Collection (git gc) digunakan untuk pembersihan objek tak terjangkau setelah masa retensi reflog (default 90 hari) berakhir."
          },
          {
            "type": "mc",
            "q": "Pada Git (Reflog: Penyelamat Commit Hilang), perintah atau konsep yang berfungsi untuk memindai objek dangling di .git/objects saat mencari perubahan yang terputus adalah",
            "options": [
              "Atomic Commits",
              "Bisect + Blame",
              "Working Tree vs Staging Area",
              "git fsck --lost-found"
            ],
            "a": 3,
            "explain": "git fsck --lost-found digunakan untuk memindai objek dangling di .git/objects saat mencari perubahan yang terputus."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Git berikut agar dapat mencatat setiap perpindahan HEAD lokal sehingga commit yang terhapus reset --hard masih bisa dipulihkan:",
            "code": "git ___",
            "accept": [
              "reflog"
            ],
            "explain": "Gunakan reflog untuk mencatat setiap perpindahan HEAD lokal sehingga commit yang terhapus reset --hard masih bisa dipulihkan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `HEAD@{2}` pada topik Reflog: Penyelamat Commit Hilang di Git?",
            "options": [
              "referensi posisi HEAD dua aksi sebelumnya di catatan reflog",
              "ikut menyimpan berkas baru yang belum terlacak (untracked) ke dalam stash",
              "menetapkan nama penulis yang melekat pada setiap commit di semua proyek lokal",
              "memperbarui cabang lokal di atas remote tanpa membuat merge commit tak perlu"
            ],
            "a": 0,
            "explain": "HEAD@{2} berperan untuk referensi posisi HEAD dua aksi sebelumnya di catatan reflog."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Recovery Branch` pada topik Reflog: Penyelamat Commit Hilang di Git?",
            "options": [
              "larangan me-rebase cabang publik bersama yang sudah ditarik oleh pengembang lain",
              "membuat cabang baru dari hash commit yang ditemukan di reflog untuk menyelamatkan pekerjaan",
              "memperbaiki pesan atau menambahkan file tertinggal ke commit paling terakhir",
              "mencatat setiap perpindahan HEAD lokal sehingga commit yang terhapus reset --hard masih bisa dipulihkan"
            ],
            "a": 1,
            "explain": "Recovery Branch berperan untuk membuat cabang baru dari hash commit yang ditemukan di reflog untuk menyelamatkan pekerjaan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Garbage Collection (git gc)` pada topik Reflog: Penyelamat Commit Hilang di Git?",
            "options": [
              "memilih potongan baris (hunk) tertentu di dalam satu berkas untuk di-stage secara granular",
              "menampilkan hash commit, penulis, dan waktu perubahan terakhir tiap baris pada sebuah berkas",
              "pembersihan objek tak terjangkau setelah masa retensi reflog (default 90 hari) berakhir",
              "berbagi satu repositori objek di antara semua worktree agar hemat ruang disk"
            ],
            "a": 2,
            "explain": "Garbage Collection (git gc) berperan untuk pembersihan objek tak terjangkau setelah masa retensi reflog (default 90 hari) berakhir."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `git fsck --lost-found` pada topik Reflog: Penyelamat Commit Hilang di Git?",
            "options": [
              "menghapus folder worktree tambahan setelah pekerjaan cabang tersebut tuntas",
              "pengelola Git hooks berbasis proyek agar seluruh anggota tim memakai aturan yang sama",
              "alur kerja ringkas: buat branch dari main, buka Pull Request, review, lalu deploy",
              "memindai objek dangling di .git/objects saat mencari perubahan yang terputus"
            ],
            "a": 3,
            "explain": "git fsck --lost-found berperan untuk memindai objek dangling di .git/objects saat mencari perubahan yang terputus."
          }
        ]
      },
      {
        "id": "git-15",
        "level": "Menengah",
        "title": "Investigasi Bug: Blame & Bisect",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Git (Investigasi Bug: Blame & Bisect), perintah atau konsep yang berfungsi untuk melakukan pencarian biner otomatis melintasi riwayat commit untuk menemukan commit penyebab bug adalah",
            "options": [
              "git mergetool",
              "git log --graph --all",
              "git bisect",
              "git merge-base"
            ],
            "a": 2,
            "explain": "git bisect digunakan untuk melakukan pencarian biner otomatis melintasi riwayat commit untuk menemukan commit penyebab bug."
          },
          {
            "type": "mc",
            "q": "Pada Git (Investigasi Bug: Blame & Bisect), perintah atau konsep yang berfungsi untuk menampilkan hash commit, penulis, dan waktu perubahan terakhir tiap baris pada sebuah berkas adalah",
            "options": [
              "git rebase --update-refs",
              "git archive",
              "Reflog + Worktree",
              "git blame"
            ],
            "a": 3,
            "explain": "git blame digunakan untuk menampilkan hash commit, penulis, dan waktu perubahan terakhir tiap baris pada sebuah berkas."
          },
          {
            "type": "mc",
            "q": "Pada Git (Investigasi Bug: Blame & Bisect), perintah atau konsep yang berfungsi untuk mencari riwayat commit yang menambahkan atau menghapus kemunculan teks kode tertentu (pickaxe) adalah",
            "options": [
              "git log -S \"kata\"",
              "Revert Publik vs Rebase Lokal",
              "git status",
              "git diff --staged"
            ],
            "a": 0,
            "explain": "git log -S \"kata\" digunakan untuk mencari riwayat commit yang menambahkan atau menghapus kemunculan teks kode tertentu (pickaxe)."
          },
          {
            "type": "mc",
            "q": "Pada Git (Investigasi Bug: Blame & Bisect), perintah atau konsep yang berfungsi untuk mengotomatiskan pencarian commit penyebab bug memakai skrip unit test adalah",
            "options": [
              "git diff",
              "git bisect run",
              "git merge",
              "git fetch"
            ],
            "a": 1,
            "explain": "git bisect run digunakan untuk mengotomatiskan pencarian commit penyebab bug memakai skrip unit test."
          },
          {
            "type": "mc",
            "q": "Pada Git (Investigasi Bug: Blame & Bisect), perintah atau konsep yang berfungsi untuk menampilkan metadata lengkap dan diff kode dari satu commit spesifik adalah",
            "options": [
              "git push -u origin",
              "Negation Pattern (!.env.example)",
              "git show <hash>",
              "git stash push -m"
            ],
            "a": 2,
            "explain": "git show <hash> digunakan untuk menampilkan metadata lengkap dan diff kode dari satu commit spesifik."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Git berikut agar dapat melakukan pencarian biner otomatis melintasi riwayat commit untuk menemukan commit penyebab bug:",
            "code": "git ___ start",
            "accept": [
              "bisect"
            ],
            "explain": "Gunakan bisect untuk melakukan pencarian biner otomatis melintasi riwayat commit untuk menemukan commit penyebab bug."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Git berikut agar dapat menampilkan hash commit, penulis, dan waktu perubahan terakhir tiap baris pada sebuah berkas:",
            "code": "git ___ src/store.js",
            "accept": [
              "blame"
            ],
            "explain": "Gunakan blame untuk menampilkan hash commit, penulis, dan waktu perubahan terakhir tiap baris pada sebuah berkas."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `git log -S \"kata\"` pada topik Investigasi Bug: Blame & Bisect di Git?",
            "options": [
              "mencari riwayat commit yang menambahkan atau menghapus kemunculan teks kode tertentu (pickaxe)",
              "menjalankan unit test cepat sebelum commit diizinkan terunggah ke remote",
              "memastikan proyek induk selalu mengacu pada hash commit stabil dari pustaka submodule",
              "menandatangani commit secara kriptografis (GPG/SSH) untuk membuktikan keaslian penulis"
            ],
            "a": 0,
            "explain": "git log -S \"kata\" berperan untuk mencari riwayat commit yang menambahkan atau menghapus kemunculan teks kode tertentu (pickaxe)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `git bisect run` pada topik Investigasi Bug: Blame & Bisect di Git?",
            "options": [
              "mengautentikasi push/pull ke remote secara aman tanpa mengetik kata sandi berulang kali",
              "mengotomatiskan pencarian commit penyebab bug memakai skrip unit test",
              "menunjuk ke satu root Tree, commit induk, penulis, waktu, dan pesan commit",
              "memindahkan berkas besar yang terlanjur masuk riwayat lama ke penyimpanan LFS"
            ],
            "a": 1,
            "explain": "git bisect run berperan untuk mengotomatiskan pencarian commit penyebab bug memakai skrip unit test."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `git show <hash>` pada topik Investigasi Bug: Blame & Bisect di Git?",
            "options": [
              "menjaga kecepatan clone tetap kencang karena versi lama file biner tidak ikut terunduh semua",
              "alat modern cepat untuk menghapus berkas rahasia atau file besar dari seluruh riwayat commit",
              "menampilkan metadata lengkap dan diff kode dari satu commit spesifik",
              "menampilkan juga blok kode leluhur bersama (base) di antara ours dan theirs agar konflik lebih mudah dipahami"
            ],
            "a": 2,
            "explain": "git show <hash> berperan untuk menampilkan metadata lengkap dan diff kode dari satu commit spesifik."
          }
        ]
      },
      {
        "id": "git-16",
        "level": "Menengah",
        "title": "Git Worktree (Banyak Branch Bersamaan)",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Git (Git Worktree (Banyak Branch Bersamaan)), perintah atau konsep yang berfungsi untuk membuka cabang lain di folder terpisah secara paralel tanpa harus stash atau switch adalah",
            "options": [
              "git init",
              "git worktree add",
              "git log --oneline",
              "Detached HEAD"
            ],
            "a": 1,
            "explain": "git worktree add digunakan untuk membuka cabang lain di folder terpisah secara paralel tanpa harus stash atau switch."
          },
          {
            "type": "mc",
            "q": "Pada Git (Git Worktree (Banyak Branch Bersamaan)), perintah atau konsep yang berfungsi untuk melihat seluruh direktori kerja aktif dan cabang yang terpasang padanya adalah",
            "options": [
              "git branch -d",
              "git remote -v",
              "git worktree list",
              "Global gitignore"
            ],
            "a": 2,
            "explain": "git worktree list digunakan untuk melihat seluruh direktori kerja aktif dan cabang yang terpasang padanya."
          },
          {
            "type": "mc",
            "q": "Pada Git (Git Worktree (Banyak Branch Bersamaan)), perintah atau konsep yang berfungsi untuk menghapus folder worktree tambahan setelah pekerjaan cabang tersebut tuntas adalah",
            "options": [
              "git rm --cached",
              "git reset --soft",
              "Annotated Tag (-a)",
              "git worktree remove"
            ],
            "a": 3,
            "explain": "git worktree remove digunakan untuk menghapus folder worktree tambahan setelah pekerjaan cabang tersebut tuntas."
          },
          {
            "type": "mc",
            "q": "Pada Git (Git Worktree (Banyak Branch Bersamaan)), perintah atau konsep yang berfungsi untuk berbagi satu repositori objek di antara semua worktree agar hemat ruang disk adalah",
            "options": [
              "Shared .git Object Store",
              "git stash apply",
              "init.defaultBranch main",
              "git rebase --continue"
            ],
            "a": 0,
            "explain": "Shared .git Object Store digunakan untuk berbagi satu repositori objek di antara semua worktree agar hemat ruang disk."
          },
          {
            "type": "mc",
            "q": "Pada Git (Git Worktree (Banyak Branch Bersamaan)), perintah atau konsep yang berfungsi untuk menjalankan pengujian di satu worktree sembari menulis fitur di worktree lain adalah",
            "options": [
              "git pull --rebase",
              "Parallel Build & Review",
              "drop",
              "HEAD@{2}"
            ],
            "a": 1,
            "explain": "Parallel Build & Review digunakan untuk menjalankan pengujian di satu worktree sembari menulis fitur di worktree lain."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Git berikut agar dapat membuka cabang lain di folder terpisah secara paralel tanpa harus stash atau switch:",
            "code": "git ___ add ../hotfix main",
            "accept": [
              "worktree"
            ],
            "explain": "Gunakan worktree untuk membuka cabang lain di folder terpisah secara paralel tanpa harus stash atau switch."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `git worktree list` pada topik Git Worktree (Banyak Branch Bersamaan) di Git?",
            "options": [
              "menyimpan isi mentah sebuah berkas terkompresi di .git/objects tanpa menyimpan nama file",
              "mengunduh berkas biner asli dari server LFS untuk cabang yang sedang aktif",
              "melihat seluruh direktori kerja aktif dan cabang yang terpasang padanya",
              "alat bawaan Git untuk mengelola monorepo berskala sangat besar dengan FSMonitor dan sparse-checkout"
            ],
            "a": 2,
            "explain": "git worktree list berperan untuk melihat seluruh direktori kerja aktif dan cabang yang terpasang padanya."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `git worktree remove` pada topik Git Worktree (Banyak Branch Bersamaan) di Git?",
            "options": [
              "menjadwalkan optimasi commit-graph dan prefetch otomatis di latar belakang pada repo besar",
              "mengingat cara penyelesaian konflik berulang lalu menerapkannya otomatis saat konflik sama muncul lagi",
              "mengambil hash commit pendek saat ini secara andal di dalam skrip build/CI",
              "menghapus folder worktree tambahan setelah pekerjaan cabang tersebut tuntas"
            ],
            "a": 3,
            "explain": "git worktree remove berperan untuk menghapus folder worktree tambahan setelah pekerjaan cabang tersebut tuntas."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Shared .git Object Store` pada topik Git Worktree (Banyak Branch Bersamaan) di Git?",
            "options": [
              "berbagi satu repositori objek di antara semua worktree agar hemat ruang disk",
              "perintah tingkat rendah stabil untuk skrip otomasi seperti rev-parse, ls-tree, dan cat-file",
              "menambahkan catatan metadata ke commit tanpa mengubah hash SHA commit tersebut",
              "membuat salinan bare lengkap seluruh ref, cabang, dan tag untuk migrasi antar server Git"
            ],
            "a": 0,
            "explain": "Shared .git Object Store berperan untuk berbagi satu repositori objek di antara semua worktree agar hemat ruang disk."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Parallel Build & Review` pada topik Git Worktree (Banyak Branch Bersamaan) di Git?",
            "options": [
              "membuat cabang baru tanpa riwayat leluhur sama sekali (mis. khusus gh-pages)",
              "menjalankan pengujian di satu worktree sembari menulis fitur di worktree lain",
              "menjelaskan alasan keputusan perubahan pada body commit, bukan sekadar mengulang diff",
              "mencegah kebocoran kredensial dan file sampah masuk ke riwayat repositori"
            ],
            "a": 1,
            "explain": "Parallel Build & Review berperan untuk menjalankan pengujian di satu worktree sembari menulis fitur di worktree lain."
          }
        ]
      },
      {
        "id": "git-17",
        "level": "Menengah",
        "title": "Git Hooks & Otomasi Lokal",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Git (Git Hooks & Otomasi Lokal), perintah atau konsep yang berfungsi untuk skrip yang berjalan otomatis sebelum commit dibuat untuk mengecek linter atau kebocoran rahasia adalah",
            "options": [
              "pre-commit Hook",
              "git restore --staged",
              "git stash -u",
              "git config --global user.name"
            ],
            "a": 0,
            "explain": "pre-commit Hook digunakan untuk skrip yang berjalan otomatis sebelum commit dibuat untuk mengecek linter atau kebocoran rahasia."
          },
          {
            "type": "mc",
            "q": "Pada Git (Git Hooks & Otomasi Lokal), perintah atau konsep yang berfungsi untuk memvalidasi format pesan commit (seperti Conventional Commits) sebelum diterima adalah",
            "options": [
              "git describe --tags",
              "commit-msg Hook",
              "Golden Rule of Rebase",
              "git commit --amend"
            ],
            "a": 1,
            "explain": "commit-msg Hook digunakan untuk memvalidasi format pesan commit (seperti Conventional Commits) sebelum diterima."
          },
          {
            "type": "mc",
            "q": "Pada Git (Git Hooks & Otomasi Lokal), perintah atau konsep yang berfungsi untuk menjalankan unit test cepat sebelum commit diizinkan terunggah ke remote adalah",
            "options": [
              "reword",
              "git add -p",
              "pre-push Hook",
              "git blame"
            ],
            "a": 2,
            "explain": "pre-push Hook digunakan untuk menjalankan unit test cepat sebelum commit diizinkan terunggah ke remote."
          },
          {
            "type": "mc",
            "q": "Pada Git (Git Hooks & Otomasi Lokal), perintah atau konsep yang berfungsi untuk standar pesan terstruktur seperti feat:, fix:, dan refactor: untuk changelog otomatis adalah",
            "options": [
              "git bisect",
              "git worktree remove",
              "Husky / Lefthook",
              "Conventional Commits"
            ],
            "a": 3,
            "explain": "Conventional Commits digunakan untuk standar pesan terstruktur seperti feat:, fix:, dan refactor: untuk changelog otomatis."
          },
          {
            "type": "mc",
            "q": "Pada Git (Git Hooks & Otomasi Lokal), perintah atau konsep yang berfungsi untuk pengelola Git hooks berbasis proyek agar seluruh anggota tim memakai aturan yang sama adalah",
            "options": [
              "Husky / Lefthook",
              "Conventional Commits",
              "Trunk-Based Development",
              "Verified Commit Badge"
            ],
            "a": 0,
            "explain": "Husky / Lefthook digunakan untuk pengelola Git hooks berbasis proyek agar seluruh anggota tim memakai aturan yang sama."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `pre-commit Hook` pada topik Git Hooks & Otomasi Lokal di Git?",
            "options": [
              "skrip yang berjalan otomatis sebelum commit dibuat untuk mengecek linter atau kebocoran rahasia",
              "menolak push di sisi server secara otomatis bila terdeteksi kebocoran kredensial",
              "perintah ramah manusia sehari-hari seperti status, switch, commit, dan log",
              "merangkum jumlah kontribusi commit per pengembang secara cepat"
            ],
            "a": 0,
            "explain": "pre-commit Hook berperan untuk skrip yang berjalan otomatis sebelum commit dibuat untuk mengecek linter atau kebocoran rahasia."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `commit-msg Hook` pada topik Git Hooks & Otomasi Lokal di Git?",
            "options": [
              "memvisualisasikan topologi percabangan dan penggabungan repositori di terminal",
              "memvalidasi format pesan commit (seperti Conventional Commits) sebelum diterima",
              "menemukan commit leluhur bersama terdekat antara dua cabang",
              "membuat tiap commit fokus pada satu perubahan logis utuh sehingga mudah di-review dan di-revert"
            ],
            "a": 1,
            "explain": "commit-msg Hook berperan untuk memvalidasi format pesan commit (seperti Conventional Commits) sebelum diterima."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `pre-push Hook` pada topik Git Hooks & Otomasi Lokal di Git?",
            "options": [
              "mengekspor kode bersih suatu tag/commit ke berkas .zip atau .tar.gz tanpa folder .git",
              "mengamankan pemulihan commit hilang sekaligus mendukung kerja paralel lintas cabang",
              "menjalankan unit test cepat sebelum commit diizinkan terunggah ke remote",
              "sistem kontrol versi di mana setiap pengembang memiliki salinan penuh riwayat repositori"
            ],
            "a": 2,
            "explain": "pre-push Hook berperan untuk menjalankan unit test cepat sebelum commit diizinkan terunggah ke remote."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Conventional Commits` pada topik Git Hooks & Otomasi Lokal di Git?",
            "options": [
              "memeriksa berkas yang dimodifikasi, di-stage, atau belum terlacak pada branch aktif",
              "meninjau persis perubahan apa saja yang sudah masuk staging area sebelum commit",
              "penggabungan bersih dengan memajukan penunjuk cabang saat tidak ada commit baru di cabang utama",
              "standar pesan terstruktur seperti feat:, fix:, dan refactor: untuk changelog otomatis"
            ],
            "a": 3,
            "explain": "Conventional Commits berperan untuk standar pesan terstruktur seperti feat:, fix:, dan refactor: untuk changelog otomatis."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Husky / Lefthook` pada topik Git Hooks & Otomasi Lokal di Git?",
            "options": [
              "pengelola Git hooks berbasis proyek agar seluruh anggota tim memakai aturan yang sama",
              "menggabungkan riwayat perubahan dari cabang lain ke cabang yang sedang aktif",
              "mengunduh pembaruan metadata dan commit dari remote tanpa langsung mengubah working tree lokal",
              "melacak baris aturan .gitignore mana yang menyebabkan suatu berkas diabaikan"
            ],
            "a": 0,
            "explain": "Husky / Lefthook berperan untuk pengelola Git hooks berbasis proyek agar seluruh anggota tim memakai aturan yang sama."
          }
        ]
      },
      {
        "id": "git-18",
        "level": "Menengah",
        "title": "Submodules & Subtree",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Git (Submodules & Subtree), perintah atau konsep yang berfungsi untuk menyematkan repositori Git eksternal pada commit tertentu di dalam proyek induk adalah",
            "options": [
              "git format-patch",
              "git fsck --lost-found",
              "git worktree list",
              "git submodule add"
            ],
            "a": 3,
            "explain": "git submodule add digunakan untuk menyematkan repositori Git eksternal pada commit tertentu di dalam proyek induk."
          },
          {
            "type": "mc",
            "q": "Pada Git (Submodules & Subtree), perintah atau konsep yang berfungsi untuk mengkloning proyek induk sekaligus langsung mengisi seluruh repositori submodule di dalamnya adalah",
            "options": [
              "git clone --recurse-submodules",
              "git worktree add",
              "pre-push Hook",
              "Pinned Submodule Commit"
            ],
            "a": 0,
            "explain": "git clone --recurse-submodules digunakan untuk mengkloning proyek induk sekaligus langsung mengisi seluruh repositori submodule di dalamnya."
          },
          {
            "type": "mc",
            "q": "Pada Git (Submodules & Subtree), perintah atau konsep yang berfungsi untuk menginisialisasi dan menarik isi submodule setelah melakukan clone standar adalah",
            "options": [
              "git subtree",
              "git submodule update --init",
              "SSH Key Authentication",
              "Commit Object"
            ],
            "a": 1,
            "explain": "git submodule update --init digunakan untuk menginisialisasi dan menarik isi submodule setelah melakukan clone standar."
          },
          {
            "type": "mc",
            "q": "Pada Git (Submodules & Subtree), perintah atau konsep yang berfungsi untuk menggabungkan repositori lain ke subdirektori tanpa mewajibkan pengguna memakai perintah submodule adalah",
            "options": [
              "Tree Object",
              "Mencegah Repo Bloat",
              "git subtree",
              "git-filter-repo"
            ],
            "a": 2,
            "explain": "git subtree digunakan untuk menggabungkan repositori lain ke subdirektori tanpa mewajibkan pengguna memakai perintah submodule."
          },
          {
            "type": "mc",
            "q": "Pada Git (Submodules & Subtree), perintah atau konsep yang berfungsi untuk memastikan proyek induk selalu mengacu pada hash commit stabil dari pustaka submodule adalah",
            "options": [
              "Scalar",
              "git checkout --ours / --theirs",
              "git status --porcelain",
              "Pinned Submodule Commit"
            ],
            "a": 3,
            "explain": "Pinned Submodule Commit digunakan untuk memastikan proyek induk selalu mengacu pada hash commit stabil dari pustaka submodule."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `git submodule add` pada topik Submodules & Subtree di Git?",
            "options": [
              "menyelaraskan cabang fitur secara berkala agar konflik besar tidak menumpuk di akhir",
              "menyalin seluruh repositori jarak jauh beserta riwayat commit-nya ke komputer lokal",
              "membandingkan baris kode yang berubah di working tree sebelum di-stage",
              "menyematkan repositori Git eksternal pada commit tertentu di dalam proyek induk"
            ],
            "a": 3,
            "explain": "git submodule add berperan untuk menyematkan repositori Git eksternal pada commit tertentu di dalam proyek induk."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `git clone --recurse-submodules` pada topik Submodules & Subtree di Git?",
            "options": [
              "mengkloning proyek induk sekaligus langsung mengisi seluruh repositori submodule di dalamnya",
              "menampilkan ringkasan riwayat commit satu baris per commit secara ringkas",
              "kondisi ketika HEAD menunjuk langsung ke hash commit tertentu, bukan ke nama cabang",
              "mengunggah commit lokal ke remote sekaligus menautkan cabang upstream default"
            ],
            "a": 0,
            "explain": "git clone --recurse-submodules berperan untuk mengkloning proyek induk sekaligus langsung mengisi seluruh repositori submodule di dalamnya."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `git submodule update --init` pada topik Submodules & Subtree di Git?",
            "options": [
              "menampilkan daftar nama dan URL repositori jarak jauh yang terhubung",
              "menginisialisasi dan menarik isi submodule setelah melakukan clone standar",
              "daftar abaian lintas semua proyek di komputer (mis. .DS_Store atau Thumbs.db)",
              "mengatur ulang HEAD, staging, dan working tree secara total (hati-hati: perubahan belum commit hilang)"
            ],
            "a": 1,
            "explain": "git submodule update --init berperan untuk menginisialisasi dan menarik isi submodule setelah melakukan clone standar."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `git subtree` pada topik Submodules & Subtree di Git?",
            "options": [
              "memundurkan HEAD ke commit sebelumnya sambil mempertahankan perubahan tetap di staging area",
              "tag rilis penuh yang menyimpan nama pembuat, tanggal, dan pesan rilis secara permanen",
              "menggabungkan repositori lain ke subdirektori tanpa mewajibkan pengguna memakai perintah submodule",
              "mengatur konversi akhiran baris CRLF/LF lintas Windows dan Linux agar diff tidak kotor"
            ],
            "a": 2,
            "explain": "git subtree berperan untuk menggabungkan repositori lain ke subdirektori tanpa mewajibkan pengguna memakai perintah submodule."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Pinned Submodule Commit` pada topik Submodules & Subtree di Git?",
            "options": [
              "mengatur nama cabang bawaan saat menjalankan git init menjadi main",
              "melanjutkan proses rebase setelah konflik pada satu commit berhasil diselesaikan",
              "menyalin satu commit spesifik (mis. hotfix bug) dari cabang lain ke cabang aktif",
              "memastikan proyek induk selalu mengacu pada hash commit stabil dari pustaka submodule"
            ],
            "a": 3,
            "explain": "Pinned Submodule Commit berperan untuk memastikan proyek induk selalu mengacu pada hash commit stabil dari pustaka submodule."
          }
        ]
      },
      {
        "id": "git-19",
        "level": "Menengah",
        "title": "Strategi Branching Tim",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Git (Strategi Branching Tim), perintah atau konsep yang berfungsi untuk berkolaborasi dengan cabang fitur berumur sangat pendek yang cepat di-merge ke main adalah",
            "options": [
              "Release Branch",
              "Blob Object",
              "Trunk-Based Development",
              "git lfs pull"
            ],
            "a": 2,
            "explain": "Trunk-Based Development digunakan untuk berkolaborasi dengan cabang fitur berumur sangat pendek yang cepat di-merge ke main."
          },
          {
            "type": "mc",
            "q": "Pada Git (Strategi Branching Tim), perintah atau konsep yang berfungsi untuk alur kerja ringkas: buat branch dari main, buka Pull Request, review, lalu deploy adalah",
            "options": [
              "LFS Pointer File",
              "git maintenance start",
              "git config rerere.enabled true",
              "GitHub Flow"
            ],
            "a": 3,
            "explain": "GitHub Flow digunakan untuk alur kerja ringkas: buat branch dari main, buka Pull Request, review, lalu deploy."
          },
          {
            "type": "mc",
            "q": "Pada Git (Strategi Branching Tim), perintah atau konsep yang berfungsi untuk alur bercabang main, develop, release, dan hotfix yang cocok untuk produk rilis terjadwal adalah",
            "options": [
              "Git Flow",
              "Force Push Koordinasi",
              "Plumbing Commands",
              "git notes"
            ],
            "a": 0,
            "explain": "Git Flow digunakan untuk alur bercabang main, develop, release, dan hotfix yang cocok untuk produk rilis terjadwal."
          },
          {
            "type": "mc",
            "q": "Pada Git (Strategi Branching Tim), perintah atau konsep yang berfungsi untuk cabang stabilisasi khusus sebelum penandaan versi produksi adalah",
            "options": [
              "git shortlog -sn",
              "Release Branch",
              "Orphan Branch (--orphan)",
              "Pesan Commit \"Mengapa\""
            ],
            "a": 1,
            "explain": "Release Branch digunakan untuk cabang stabilisasi khusus sebelum penandaan versi produksi."
          },
          {
            "type": "mc",
            "q": "Pada Git (Strategi Branching Tim), perintah atau konsep yang berfungsi untuk menggabungkan seluruh commit cabang fitur menjadi satu commit bersih di cabang utama adalah",
            "options": [
              "Atomic Commits",
              "Bisect + Blame",
              "Squash and Merge",
              "Working Tree vs Staging Area"
            ],
            "a": 2,
            "explain": "Squash and Merge digunakan untuk menggabungkan seluruh commit cabang fitur menjadi satu commit bersih di cabang utama."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Trunk-Based Development` pada topik Strategi Branching Tim di Git?",
            "options": [
              "daftar pola berkas/folder (seperti node_modules dan .env) agar tidak pernah terlacak Git",
              "membuat commit baru yang membalikkan perubahan commit lama secara aman pada cabang publik",
              "berkolaborasi dengan cabang fitur berumur sangat pendek yang cepat di-merge ke main",
              "menerapkan perubahan dari stash tanpa menghapus entri stash tersebut dari daftar"
            ],
            "a": 2,
            "explain": "Trunk-Based Development berperan untuk berkolaborasi dengan cabang fitur berumur sangat pendek yang cepat di-merge ke main."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `GitHub Flow` pada topik Strategi Branching Tim di Git?",
            "options": [
              "ikut menyimpan berkas baru yang belum terlacak (untracked) ke dalam stash",
              "menetapkan nama penulis yang melekat pada setiap commit di semua proyek lokal",
              "memperbarui cabang lokal di atas remote tanpa membuat merge commit tak perlu",
              "alur kerja ringkas: buat branch dari main, buka Pull Request, review, lalu deploy"
            ],
            "a": 3,
            "explain": "GitHub Flow berperan untuk alur kerja ringkas: buat branch dari main, buka Pull Request, review, lalu deploy."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Git Flow` pada topik Strategi Branching Tim di Git?",
            "options": [
              "alur bercabang main, develop, release, dan hotfix yang cocok untuk produk rilis terjadwal",
              "larangan me-rebase cabang publik bersama yang sudah ditarik oleh pengembang lain",
              "memperbaiki pesan atau menambahkan file tertinggal ke commit paling terakhir",
              "mencatat setiap perpindahan HEAD lokal sehingga commit yang terhapus reset --hard masih bisa dipulihkan"
            ],
            "a": 0,
            "explain": "Git Flow berperan untuk alur bercabang main, develop, release, dan hotfix yang cocok untuk produk rilis terjadwal."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Release Branch` pada topik Strategi Branching Tim di Git?",
            "options": [
              "memilih potongan baris (hunk) tertentu di dalam satu berkas untuk di-stage secara granular",
              "cabang stabilisasi khusus sebelum penandaan versi produksi",
              "menampilkan hash commit, penulis, dan waktu perubahan terakhir tiap baris pada sebuah berkas",
              "berbagi satu repositori objek di antara semua worktree agar hemat ruang disk"
            ],
            "a": 1,
            "explain": "Release Branch berperan untuk cabang stabilisasi khusus sebelum penandaan versi produksi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Squash and Merge` pada topik Strategi Branching Tim di Git?",
            "options": [
              "menghapus folder worktree tambahan setelah pekerjaan cabang tersebut tuntas",
              "pengelola Git hooks berbasis proyek agar seluruh anggota tim memakai aturan yang sama",
              "menggabungkan seluruh commit cabang fitur menjadi satu commit bersih di cabang utama",
              "alur kerja ringkas: buat branch dari main, buka Pull Request, review, lalu deploy"
            ],
            "a": 2,
            "explain": "Squash and Merge berperan untuk menggabungkan seluruh commit cabang fitur menjadi satu commit bersih di cabang utama."
          }
        ]
      },
      {
        "id": "git-20",
        "level": "Menengah",
        "title": "SSH Keys & Commit Signing",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Git (SSH Keys & Commit Signing), perintah atau konsep yang berfungsi untuk mengautentikasi push/pull ke remote secara aman tanpa mengetik kata sandi berulang kali adalah",
            "options": [
              "git mergetool",
              "SSH Key Authentication",
              "git log --graph --all",
              "git merge-base"
            ],
            "a": 1,
            "explain": "SSH Key Authentication digunakan untuk mengautentikasi push/pull ke remote secara aman tanpa mengetik kata sandi berulang kali."
          },
          {
            "type": "mc",
            "q": "Pada Git (SSH Keys & Commit Signing), perintah atau konsep yang berfungsi untuk menandatangani commit secara kriptografis (GPG/SSH) untuk membuktikan keaslian penulis adalah",
            "options": [
              "git rebase --update-refs",
              "git archive",
              "git commit -S",
              "Reflog + Worktree"
            ],
            "a": 2,
            "explain": "git commit -S digunakan untuk menandatangani commit secara kriptografis (GPG/SSH) untuk membuktikan keaslian penulis."
          },
          {
            "type": "mc",
            "q": "Pada Git (SSH Keys & Commit Signing), perintah atau konsep yang berfungsi untuk penanda bahwa tanda tangan kriptografis commit cocok dengan kunci publik pemilik akun adalah",
            "options": [
              "Revert Publik vs Rebase Lokal",
              "git status",
              "git diff --staged",
              "Verified Commit Badge"
            ],
            "a": 3,
            "explain": "Verified Commit Badge digunakan untuk penanda bahwa tanda tangan kriptografis commit cocok dengan kunci publik pemilik akun."
          },
          {
            "type": "mc",
            "q": "Pada Git (SSH Keys & Commit Signing), perintah atau konsep yang berfungsi untuk menyimpan kunci privat terdekripsi di memori sesi agar tidak perlu memasukkan passphrase tiap push adalah",
            "options": [
              "ssh-agent",
              "git diff",
              "git merge",
              "git fetch"
            ],
            "a": 0,
            "explain": "ssh-agent digunakan untuk menyimpan kunci privat terdekripsi di memori sesi agar tidak perlu memasukkan passphrase tiap push."
          },
          {
            "type": "mc",
            "q": "Pada Git (SSH Keys & Commit Signing), perintah atau konsep yang berfungsi untuk mengatur perlakuan akhiran baris (text=auto), diff khusus, dan file biner di tingkat repositori adalah",
            "options": [
              "git push -u origin",
              ".gitattributes",
              "Negation Pattern (!.env.example)",
              "git stash push -m"
            ],
            "a": 1,
            "explain": ".gitattributes digunakan untuk mengatur perlakuan akhiran baris (text=auto), diff khusus, dan file biner di tingkat repositori."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `SSH Key Authentication` pada topik SSH Keys & Commit Signing di Git?",
            "options": [
              "menggabungkan beberapa commit kecil berantakan menjadi satu commit bersih bermakna",
              "mengautentikasi push/pull ke remote secara aman tanpa mengetik kata sandi berulang kali",
              "menerapkan berkas diff/patch ke working tree lokal",
              "melakukan pencarian biner otomatis melintasi riwayat commit untuk menemukan commit penyebab bug"
            ],
            "a": 1,
            "explain": "SSH Key Authentication berperan untuk mengautentikasi push/pull ke remote secara aman tanpa mengetik kata sandi berulang kali."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `git commit -S` pada topik SSH Keys & Commit Signing di Git?",
            "options": [
              "memindai objek dangling di .git/objects saat mencari perubahan yang terputus",
              "melihat seluruh direktori kerja aktif dan cabang yang terpasang padanya",
              "menandatangani commit secara kriptografis (GPG/SSH) untuk membuktikan keaslian penulis",
              "standar pesan terstruktur seperti feat:, fix:, dan refactor: untuk changelog otomatis"
            ],
            "a": 2,
            "explain": "git commit -S berperan untuk menandatangani commit secara kriptografis (GPG/SSH) untuk membuktikan keaslian penulis."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Verified Commit Badge` pada topik SSH Keys & Commit Signing di Git?",
            "options": [
              "menjalankan unit test cepat sebelum commit diizinkan terunggah ke remote",
              "memastikan proyek induk selalu mengacu pada hash commit stabil dari pustaka submodule",
              "menandatangani commit secara kriptografis (GPG/SSH) untuk membuktikan keaslian penulis",
              "penanda bahwa tanda tangan kriptografis commit cocok dengan kunci publik pemilik akun"
            ],
            "a": 3,
            "explain": "Verified Commit Badge berperan untuk penanda bahwa tanda tangan kriptografis commit cocok dengan kunci publik pemilik akun."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `ssh-agent` pada topik SSH Keys & Commit Signing di Git?",
            "options": [
              "menyimpan kunci privat terdekripsi di memori sesi agar tidak perlu memasukkan passphrase tiap push",
              "mengautentikasi push/pull ke remote secara aman tanpa mengetik kata sandi berulang kali",
              "menunjuk ke satu root Tree, commit induk, penulis, waktu, dan pesan commit",
              "memindahkan berkas besar yang terlanjur masuk riwayat lama ke penyimpanan LFS"
            ],
            "a": 0,
            "explain": "ssh-agent berperan untuk menyimpan kunci privat terdekripsi di memori sesi agar tidak perlu memasukkan passphrase tiap push."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `.gitattributes` pada topik SSH Keys & Commit Signing di Git?",
            "options": [
              "menjaga kecepatan clone tetap kencang karena versi lama file biner tidak ikut terunduh semua",
              "mengatur perlakuan akhiran baris (text=auto), diff khusus, dan file biner di tingkat repositori",
              "alat modern cepat untuk menghapus berkas rahasia atau file besar dari seluruh riwayat commit",
              "menampilkan juga blok kode leluhur bersama (base) di antara ours dan theirs agar konflik lebih mudah dipahami"
            ],
            "a": 1,
            "explain": ".gitattributes berperan untuk mengatur perlakuan akhiran baris (text=auto), diff khusus, dan file biner di tingkat repositori."
          }
        ]
      },
      {
        "id": "git-21",
        "level": "Advance",
        "title": "Internal Git: Objects, Blob, Tree & Commit",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Git (Internal Git: Objects, Blob, Tree & Commit), perintah atau konsep yang berfungsi untuk menyimpan isi mentah sebuah berkas terkompresi di .git/objects tanpa menyimpan nama file adalah",
            "options": [
              "Blob Object",
              "git init",
              "git log --oneline",
              "Detached HEAD"
            ],
            "a": 0,
            "explain": "Blob Object digunakan untuk menyimpan isi mentah sebuah berkas terkompresi di .git/objects tanpa menyimpan nama file."
          },
          {
            "type": "mc",
            "q": "Pada Git (Internal Git: Objects, Blob, Tree & Commit), perintah atau konsep yang berfungsi untuk memetakan struktur direktori, nama berkas, izin file, dan referensi ke Blob atau Tree lain adalah",
            "options": [
              "git branch -d",
              "Tree Object",
              "git remote -v",
              "Global gitignore"
            ],
            "a": 1,
            "explain": "Tree Object digunakan untuk memetakan struktur direktori, nama berkas, izin file, dan referensi ke Blob atau Tree lain."
          },
          {
            "type": "mc",
            "q": "Pada Git (Internal Git: Objects, Blob, Tree & Commit), perintah atau konsep yang berfungsi untuk menunjuk ke satu root Tree, commit induk, penulis, waktu, dan pesan commit adalah",
            "options": [
              "git rm --cached",
              "git reset --soft",
              "Commit Object",
              "Annotated Tag (-a)"
            ],
            "a": 2,
            "explain": "Commit Object digunakan untuk menunjuk ke satu root Tree, commit induk, penulis, waktu, dan pesan commit."
          },
          {
            "type": "mc",
            "q": "Pada Git (Internal Git: Objects, Blob, Tree & Commit), perintah atau konsep yang berfungsi untuk mengidentifikasi setiap objek secara unik dari hash isinya sehingga integritas riwayat terjamin adalah",
            "options": [
              "git stash apply",
              "init.defaultBranch main",
              "git rebase --continue",
              "Content-Addressable Hash (SHA-1/256)"
            ],
            "a": 3,
            "explain": "Content-Addressable Hash (SHA-1/256) digunakan untuk mengidentifikasi setiap objek secara unik dari hash isinya sehingga integritas riwayat terjamin."
          },
          {
            "type": "mc",
            "q": "Pada Git (Internal Git: Objects, Blob, Tree & Commit), perintah atau konsep yang berfungsi untuk mengompresi banyak objek Git memakai delta compression agar ukuran repositori jauh lebih kecil adalah",
            "options": [
              "Packfile (.pack/.idx)",
              "git pull --rebase",
              "drop",
              "HEAD@{2}"
            ],
            "a": 0,
            "explain": "Packfile (.pack/.idx) digunakan untuk mengompresi banyak objek Git memakai delta compression agar ukuran repositori jauh lebih kecil."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Blob Object` pada topik Internal Git: Objects, Blob, Tree & Commit di Git?",
            "options": [
              "menyimpan isi mentah sebuah berkas terkompresi di .git/objects tanpa menyimpan nama file",
              "menginisialisasi dan menarik isi submodule setelah melakukan clone standar",
              "menggabungkan seluruh commit cabang fitur menjadi satu commit bersih di cabang utama",
              "memetakan struktur direktori, nama berkas, izin file, dan referensi ke Blob atau Tree lain"
            ],
            "a": 0,
            "explain": "Blob Object berperan untuk menyimpan isi mentah sebuah berkas terkompresi di .git/objects tanpa menyimpan nama file."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Tree Object` pada topik Internal Git: Objects, Blob, Tree & Commit di Git?",
            "options": [
              "menyimpan isi mentah sebuah berkas terkompresi di .git/objects tanpa menyimpan nama file",
              "memetakan struktur direktori, nama berkas, izin file, dan referensi ke Blob atau Tree lain",
              "mengunduh berkas biner asli dari server LFS untuk cabang yang sedang aktif",
              "alat bawaan Git untuk mengelola monorepo berskala sangat besar dengan FSMonitor dan sparse-checkout"
            ],
            "a": 1,
            "explain": "Tree Object berperan untuk memetakan struktur direktori, nama berkas, izin file, dan referensi ke Blob atau Tree lain."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Commit Object` pada topik Internal Git: Objects, Blob, Tree & Commit di Git?",
            "options": [
              "menjadwalkan optimasi commit-graph dan prefetch otomatis di latar belakang pada repo besar",
              "mengingat cara penyelesaian konflik berulang lalu menerapkannya otomatis saat konflik sama muncul lagi",
              "menunjuk ke satu root Tree, commit induk, penulis, waktu, dan pesan commit",
              "mengambil hash commit pendek saat ini secara andal di dalam skrip build/CI"
            ],
            "a": 2,
            "explain": "Commit Object berperan untuk menunjuk ke satu root Tree, commit induk, penulis, waktu, dan pesan commit."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Content-Addressable Hash (SHA-1/256)` pada topik Internal Git: Objects, Blob, Tree & Commit di Git?",
            "options": [
              "perintah tingkat rendah stabil untuk skrip otomasi seperti rev-parse, ls-tree, dan cat-file",
              "menambahkan catatan metadata ke commit tanpa mengubah hash SHA commit tersebut",
              "membuat salinan bare lengkap seluruh ref, cabang, dan tag untuk migrasi antar server Git",
              "mengidentifikasi setiap objek secara unik dari hash isinya sehingga integritas riwayat terjamin"
            ],
            "a": 3,
            "explain": "Content-Addressable Hash (SHA-1/256) berperan untuk mengidentifikasi setiap objek secara unik dari hash isinya sehingga integritas riwayat terjamin."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Packfile (.pack/.idx)` pada topik Internal Git: Objects, Blob, Tree & Commit di Git?",
            "options": [
              "mengompresi banyak objek Git memakai delta compression agar ukuran repositori jauh lebih kecil",
              "membuat cabang baru tanpa riwayat leluhur sama sekali (mis. khusus gh-pages)",
              "menjelaskan alasan keputusan perubahan pada body commit, bukan sekadar mengulang diff",
              "mencegah kebocoran kredensial dan file sampah masuk ke riwayat repositori"
            ],
            "a": 0,
            "explain": "Packfile (.pack/.idx) berperan untuk mengompresi banyak objek Git memakai delta compression agar ukuran repositori jauh lebih kecil."
          }
        ]
      },
      {
        "id": "git-22",
        "level": "Advance",
        "title": "Git LFS (Large File Storage)",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Git (Git LFS (Large File Storage)), perintah atau konsep yang berfungsi untuk mengganti berkas biner besar (video/aset 3D/model ML) di repo dengan pointer teks ringan adalah",
            "options": [
              "git restore --staged",
              "git stash -u",
              "git config --global user.name",
              "git lfs track"
            ],
            "a": 3,
            "explain": "git lfs track digunakan untuk mengganti berkas biner besar (video/aset 3D/model ML) di repo dengan pointer teks ringan."
          },
          {
            "type": "mc",
            "q": "Pada Git (Git LFS (Large File Storage)), perintah atau konsep yang berfungsi untuk berkas teks kecil berisi hash SHA-256 dan ukuran yang tersimpan di riwayat Git utama adalah",
            "options": [
              "LFS Pointer File",
              "git describe --tags",
              "Golden Rule of Rebase",
              "git commit --amend"
            ],
            "a": 0,
            "explain": "LFS Pointer File digunakan untuk berkas teks kecil berisi hash SHA-256 dan ukuran yang tersimpan di riwayat Git utama."
          },
          {
            "type": "mc",
            "q": "Pada Git (Git LFS (Large File Storage)), perintah atau konsep yang berfungsi untuk mengunduh berkas biner asli dari server LFS untuk cabang yang sedang aktif adalah",
            "options": [
              "reword",
              "git lfs pull",
              "git add -p",
              "git blame"
            ],
            "a": 1,
            "explain": "git lfs pull digunakan untuk mengunduh berkas biner asli dari server LFS untuk cabang yang sedang aktif."
          },
          {
            "type": "mc",
            "q": "Pada Git (Git LFS (Large File Storage)), perintah atau konsep yang berfungsi untuk menjaga kecepatan clone tetap kencang karena versi lama file biner tidak ikut terunduh semua adalah",
            "options": [
              "git bisect",
              "git worktree remove",
              "Mencegah Repo Bloat",
              "Husky / Lefthook"
            ],
            "a": 2,
            "explain": "Mencegah Repo Bloat digunakan untuk menjaga kecepatan clone tetap kencang karena versi lama file biner tidak ikut terunduh semua."
          },
          {
            "type": "mc",
            "q": "Pada Git (Git LFS (Large File Storage)), perintah atau konsep yang berfungsi untuk memindahkan berkas besar yang terlanjur masuk riwayat lama ke penyimpanan LFS adalah",
            "options": [
              "Conventional Commits",
              "Trunk-Based Development",
              "Verified Commit Badge",
              "git lfs migrate"
            ],
            "a": 3,
            "explain": "git lfs migrate digunakan untuk memindahkan berkas besar yang terlanjur masuk riwayat lama ke penyimpanan LFS."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Git berikut agar dapat mengganti berkas biner besar (video/aset 3D/model ML) di repo dengan pointer teks ringan:",
            "code": "git lfs ___ \"*.psd\"",
            "accept": [
              "track"
            ],
            "explain": "Gunakan track untuk mengganti berkas biner besar (video/aset 3D/model ML) di repo dengan pointer teks ringan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `LFS Pointer File` pada topik Git LFS (Large File Storage) di Git?",
            "options": [
              "berkas teks kecil berisi hash SHA-256 dan ukuran yang tersimpan di riwayat Git utama",
              "memvisualisasikan topologi percabangan dan penggabungan repositori di terminal",
              "menemukan commit leluhur bersama terdekat antara dua cabang",
              "membuat tiap commit fokus pada satu perubahan logis utuh sehingga mudah di-review dan di-revert"
            ],
            "a": 0,
            "explain": "LFS Pointer File berperan untuk berkas teks kecil berisi hash SHA-256 dan ukuran yang tersimpan di riwayat Git utama."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `git lfs pull` pada topik Git LFS (Large File Storage) di Git?",
            "options": [
              "mengekspor kode bersih suatu tag/commit ke berkas .zip atau .tar.gz tanpa folder .git",
              "mengunduh berkas biner asli dari server LFS untuk cabang yang sedang aktif",
              "mengamankan pemulihan commit hilang sekaligus mendukung kerja paralel lintas cabang",
              "sistem kontrol versi di mana setiap pengembang memiliki salinan penuh riwayat repositori"
            ],
            "a": 1,
            "explain": "git lfs pull berperan untuk mengunduh berkas biner asli dari server LFS untuk cabang yang sedang aktif."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Mencegah Repo Bloat` pada topik Git LFS (Large File Storage) di Git?",
            "options": [
              "memeriksa berkas yang dimodifikasi, di-stage, atau belum terlacak pada branch aktif",
              "meninjau persis perubahan apa saja yang sudah masuk staging area sebelum commit",
              "menjaga kecepatan clone tetap kencang karena versi lama file biner tidak ikut terunduh semua",
              "penggabungan bersih dengan memajukan penunjuk cabang saat tidak ada commit baru di cabang utama"
            ],
            "a": 2,
            "explain": "Mencegah Repo Bloat berperan untuk menjaga kecepatan clone tetap kencang karena versi lama file biner tidak ikut terunduh semua."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `git lfs migrate` pada topik Git LFS (Large File Storage) di Git?",
            "options": [
              "menggabungkan riwayat perubahan dari cabang lain ke cabang yang sedang aktif",
              "mengunduh pembaruan metadata dan commit dari remote tanpa langsung mengubah working tree lokal",
              "melacak baris aturan .gitignore mana yang menyebabkan suatu berkas diabaikan",
              "memindahkan berkas besar yang terlanjur masuk riwayat lama ke penyimpanan LFS"
            ],
            "a": 3,
            "explain": "git lfs migrate berperan untuk memindahkan berkas besar yang terlanjur masuk riwayat lama ke penyimpanan LFS."
          }
        ]
      },
      {
        "id": "git-23",
        "level": "Advance",
        "title": "Sparse Checkout & Partial Clone",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Git (Sparse Checkout & Partial Clone), perintah atau konsep yang berfungsi untuk melakukan partial clone tanpa mengunduh isi berkas lama hingga benar-benar dibutuhkan adalah",
            "options": [
              "git format-patch",
              "git fsck --lost-found",
              "git clone --filter=blob:none",
              "git worktree list"
            ],
            "a": 2,
            "explain": "git clone --filter=blob:none digunakan untuk melakukan partial clone tanpa mengunduh isi berkas lama hingga benar-benar dibutuhkan."
          },
          {
            "type": "mc",
            "q": "Pada Git (Sparse Checkout & Partial Clone), perintah atau konsep yang berfungsi untuk hanya memunculkan subfolder tertentu dari monorepo raksasa di working tree lokal adalah",
            "options": [
              "git worktree add",
              "pre-push Hook",
              "Pinned Submodule Commit",
              "git sparse-checkout"
            ],
            "a": 3,
            "explain": "git sparse-checkout digunakan untuk hanya memunculkan subfolder tertentu dari monorepo raksasa di working tree lokal."
          },
          {
            "type": "mc",
            "q": "Pada Git (Sparse Checkout & Partial Clone), perintah atau konsep yang berfungsi untuk hanya mengunduh 1 commit terbaru agar proses clone di pipeline CI sangat cepat adalah",
            "options": [
              "Shallow Clone (--depth 1)",
              "git subtree",
              "SSH Key Authentication",
              "Commit Object"
            ],
            "a": 0,
            "explain": "Shallow Clone (--depth 1) digunakan untuk hanya mengunduh 1 commit terbaru agar proses clone di pipeline CI sangat cepat."
          },
          {
            "type": "mc",
            "q": "Pada Git (Sparse Checkout & Partial Clone), perintah atau konsep yang berfungsi untuk menjadwalkan optimasi commit-graph dan prefetch otomatis di latar belakang pada repo besar adalah",
            "options": [
              "Tree Object",
              "git maintenance start",
              "Mencegah Repo Bloat",
              "git-filter-repo"
            ],
            "a": 1,
            "explain": "git maintenance start digunakan untuk menjadwalkan optimasi commit-graph dan prefetch otomatis di latar belakang pada repo besar."
          },
          {
            "type": "mc",
            "q": "Pada Git (Sparse Checkout & Partial Clone), perintah atau konsep yang berfungsi untuk alat bawaan Git untuk mengelola monorepo berskala sangat besar dengan FSMonitor dan sparse-checkout adalah",
            "options": [
              "git checkout --ours / --theirs",
              "git status --porcelain",
              "Scalar",
              "git rebase --onto"
            ],
            "a": 2,
            "explain": "Scalar digunakan untuk alat bawaan Git untuk mengelola monorepo berskala sangat besar dengan FSMonitor dan sparse-checkout."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `git clone --filter=blob:none` pada topik Sparse Checkout & Partial Clone di Git?",
            "options": [
              "menyelaraskan cabang fitur secara berkala agar konflik besar tidak menumpuk di akhir",
              "menyalin seluruh repositori jarak jauh beserta riwayat commit-nya ke komputer lokal",
              "melakukan partial clone tanpa mengunduh isi berkas lama hingga benar-benar dibutuhkan",
              "membandingkan baris kode yang berubah di working tree sebelum di-stage"
            ],
            "a": 2,
            "explain": "git clone --filter=blob:none berperan untuk melakukan partial clone tanpa mengunduh isi berkas lama hingga benar-benar dibutuhkan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `git sparse-checkout` pada topik Sparse Checkout & Partial Clone di Git?",
            "options": [
              "menampilkan ringkasan riwayat commit satu baris per commit secara ringkas",
              "kondisi ketika HEAD menunjuk langsung ke hash commit tertentu, bukan ke nama cabang",
              "mengunggah commit lokal ke remote sekaligus menautkan cabang upstream default",
              "hanya memunculkan subfolder tertentu dari monorepo raksasa di working tree lokal"
            ],
            "a": 3,
            "explain": "git sparse-checkout berperan untuk hanya memunculkan subfolder tertentu dari monorepo raksasa di working tree lokal."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Git berikut agar dapat hanya mengunduh 1 commit terbaru agar proses clone di pipeline CI sangat cepat:",
            "code": "git clone ___ 1 https://github.com/org/repo.git",
            "accept": [
              "--depth"
            ],
            "explain": "Gunakan --depth untuk hanya mengunduh 1 commit terbaru agar proses clone di pipeline CI sangat cepat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `git maintenance start` pada topik Sparse Checkout & Partial Clone di Git?",
            "options": [
              "memundurkan HEAD ke commit sebelumnya sambil mempertahankan perubahan tetap di staging area",
              "menjadwalkan optimasi commit-graph dan prefetch otomatis di latar belakang pada repo besar",
              "tag rilis penuh yang menyimpan nama pembuat, tanggal, dan pesan rilis secara permanen",
              "mengatur konversi akhiran baris CRLF/LF lintas Windows dan Linux agar diff tidak kotor"
            ],
            "a": 1,
            "explain": "git maintenance start berperan untuk menjadwalkan optimasi commit-graph dan prefetch otomatis di latar belakang pada repo besar."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Scalar` pada topik Sparse Checkout & Partial Clone di Git?",
            "options": [
              "mengatur nama cabang bawaan saat menjalankan git init menjadi main",
              "melanjutkan proses rebase setelah konflik pada satu commit berhasil diselesaikan",
              "alat bawaan Git untuk mengelola monorepo berskala sangat besar dengan FSMonitor dan sparse-checkout",
              "menyalin satu commit spesifik (mis. hotfix bug) dari cabang lain ke cabang aktif"
            ],
            "a": 2,
            "explain": "Scalar berperan untuk alat bawaan Git untuk mengelola monorepo berskala sangat besar dengan FSMonitor dan sparse-checkout."
          }
        ]
      },
      {
        "id": "git-24",
        "level": "Advance",
        "title": "Membersihkan Rahasia & Riwayat (filter-repo)",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Git (Membersihkan Rahasia & Riwayat (filter-repo)), perintah atau konsep yang berfungsi untuk alat modern cepat untuk menghapus berkas rahasia atau file besar dari seluruh riwayat commit adalah",
            "options": [
              "Release Branch",
              "git-filter-repo",
              "Blob Object",
              "git lfs pull"
            ],
            "a": 1,
            "explain": "git-filter-repo digunakan untuk alat modern cepat untuk menghapus berkas rahasia atau file besar dari seluruh riwayat commit."
          },
          {
            "type": "mc",
            "q": "Pada Git (Membersihkan Rahasia & Riwayat (filter-repo)), perintah atau konsep yang berfungsi untuk langkah pertama yang wajib dilakukan segera setelah API key terlanjur di-push ke remote adalah",
            "options": [
              "LFS Pointer File",
              "git maintenance start",
              "Secret Rotation Wajib",
              "git config rerere.enabled true"
            ],
            "a": 2,
            "explain": "Secret Rotation Wajib digunakan untuk langkah pertama yang wajib dilakukan segera setelah API key terlanjur di-push ke remote."
          },
          {
            "type": "mc",
            "q": "Pada Git (Membersihkan Rahasia & Riwayat (filter-repo)), perintah atau konsep yang berfungsi untuk pemindai otomatis untuk mendeteksi token, private key, dan password sebelum masuk commit adalah",
            "options": [
              "Force Push Koordinasi",
              "Plumbing Commands",
              "git notes",
              "Gitleaks / TruffleHog"
            ],
            "a": 3,
            "explain": "Gitleaks / TruffleHog digunakan untuk pemindai otomatis untuk mendeteksi token, private key, dan password sebelum masuk commit."
          },
          {
            "type": "mc",
            "q": "Pada Git (Membersihkan Rahasia & Riwayat (filter-repo)), perintah atau konsep yang berfungsi untuk menolak push di sisi server secara otomatis bila terdeteksi kebocoran kredensial adalah",
            "options": [
              "Pre-Receive Hook Server",
              "git shortlog -sn",
              "Orphan Branch (--orphan)",
              "Pesan Commit \"Mengapa\""
            ],
            "a": 0,
            "explain": "Pre-Receive Hook Server digunakan untuk menolak push di sisi server secara otomatis bila terdeteksi kebocoran kredensial."
          },
          {
            "type": "mc",
            "q": "Pada Git (Membersihkan Rahasia & Riwayat (filter-repo)), perintah atau konsep yang berfungsi untuk meminta seluruh tim melakukan re-clone atau reset setelah penulisan ulang riwayat darurat adalah",
            "options": [
              "Atomic Commits",
              "Force Push Koordinasi",
              "Bisect + Blame",
              "Working Tree vs Staging Area"
            ],
            "a": 1,
            "explain": "Force Push Koordinasi digunakan untuk meminta seluruh tim melakukan re-clone atau reset setelah penulisan ulang riwayat darurat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `git-filter-repo` pada topik Membersihkan Rahasia & Riwayat (filter-repo) di Git?",
            "options": [
              "daftar pola berkas/folder (seperti node_modules dan .env) agar tidak pernah terlacak Git",
              "alat modern cepat untuk menghapus berkas rahasia atau file besar dari seluruh riwayat commit",
              "membuat commit baru yang membalikkan perubahan commit lama secara aman pada cabang publik",
              "menerapkan perubahan dari stash tanpa menghapus entri stash tersebut dari daftar"
            ],
            "a": 1,
            "explain": "git-filter-repo berperan untuk alat modern cepat untuk menghapus berkas rahasia atau file besar dari seluruh riwayat commit."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Secret Rotation Wajib` pada topik Membersihkan Rahasia & Riwayat (filter-repo) di Git?",
            "options": [
              "ikut menyimpan berkas baru yang belum terlacak (untracked) ke dalam stash",
              "menetapkan nama penulis yang melekat pada setiap commit di semua proyek lokal",
              "langkah pertama yang wajib dilakukan segera setelah API key terlanjur di-push ke remote",
              "memperbarui cabang lokal di atas remote tanpa membuat merge commit tak perlu"
            ],
            "a": 2,
            "explain": "Secret Rotation Wajib berperan untuk langkah pertama yang wajib dilakukan segera setelah API key terlanjur di-push ke remote."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Gitleaks / TruffleHog` pada topik Membersihkan Rahasia & Riwayat (filter-repo) di Git?",
            "options": [
              "larangan me-rebase cabang publik bersama yang sudah ditarik oleh pengembang lain",
              "memperbaiki pesan atau menambahkan file tertinggal ke commit paling terakhir",
              "mencatat setiap perpindahan HEAD lokal sehingga commit yang terhapus reset --hard masih bisa dipulihkan",
              "pemindai otomatis untuk mendeteksi token, private key, dan password sebelum masuk commit"
            ],
            "a": 3,
            "explain": "Gitleaks / TruffleHog berperan untuk pemindai otomatis untuk mendeteksi token, private key, dan password sebelum masuk commit."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Pre-Receive Hook Server` pada topik Membersihkan Rahasia & Riwayat (filter-repo) di Git?",
            "options": [
              "menolak push di sisi server secara otomatis bila terdeteksi kebocoran kredensial",
              "memilih potongan baris (hunk) tertentu di dalam satu berkas untuk di-stage secara granular",
              "menampilkan hash commit, penulis, dan waktu perubahan terakhir tiap baris pada sebuah berkas",
              "berbagi satu repositori objek di antara semua worktree agar hemat ruang disk"
            ],
            "a": 0,
            "explain": "Pre-Receive Hook Server berperan untuk menolak push di sisi server secara otomatis bila terdeteksi kebocoran kredensial."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Force Push Koordinasi` pada topik Membersihkan Rahasia & Riwayat (filter-repo) di Git?",
            "options": [
              "menghapus folder worktree tambahan setelah pekerjaan cabang tersebut tuntas",
              "meminta seluruh tim melakukan re-clone atau reset setelah penulisan ulang riwayat darurat",
              "pengelola Git hooks berbasis proyek agar seluruh anggota tim memakai aturan yang sama",
              "alur kerja ringkas: buat branch dari main, buka Pull Request, review, lalu deploy"
            ],
            "a": 1,
            "explain": "Force Push Koordinasi berperan untuk meminta seluruh tim melakukan re-clone atau reset setelah penulisan ulang riwayat darurat."
          }
        ]
      },
      {
        "id": "git-25",
        "level": "Advance",
        "title": "Konflik Lanjut: Rerere & Merge Drivers",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Git (Konflik Lanjut: Rerere & Merge Drivers), perintah atau konsep yang berfungsi untuk mengingat cara penyelesaian konflik berulang lalu menerapkannya otomatis saat konflik sama muncul lagi adalah",
            "options": [
              "git config rerere.enabled true",
              "git mergetool",
              "git log --graph --all",
              "git merge-base"
            ],
            "a": 0,
            "explain": "git config rerere.enabled true digunakan untuk mengingat cara penyelesaian konflik berulang lalu menerapkannya otomatis saat konflik sama muncul lagi."
          },
          {
            "type": "mc",
            "q": "Pada Git (Konflik Lanjut: Rerere & Merge Drivers), perintah atau konsep yang berfungsi untuk memilih langsung versi berkas dari cabang saat ini atau cabang masuk saat resolusi konflik adalah",
            "options": [
              "git rebase --update-refs",
              "git checkout --ours / --theirs",
              "git archive",
              "Reflog + Worktree"
            ],
            "a": 1,
            "explain": "git checkout --ours / --theirs digunakan untuk memilih langsung versi berkas dari cabang saat ini atau cabang masuk saat resolusi konflik."
          },
          {
            "type": "mc",
            "q": "Pada Git (Konflik Lanjut: Rerere & Merge Drivers), perintah atau konsep yang berfungsi untuk menampilkan juga blok kode leluhur bersama (base) di antara ours dan theirs agar konflik lebih mudah dipahami adalah",
            "options": [
              "Revert Publik vs Rebase Lokal",
              "git status",
              "diff3 Conflict Style",
              "git diff --staged"
            ],
            "a": 2,
            "explain": "diff3 Conflict Style digunakan untuk menampilkan juga blok kode leluhur bersama (base) di antara ours dan theirs agar konflik lebih mudah dipahami."
          },
          {
            "type": "mc",
            "q": "Pada Git (Konflik Lanjut: Rerere & Merge Drivers), perintah atau konsep yang berfungsi untuk menentukan strategi penggabungan otomatis untuk berkas tertentu seperti lockfile atau changelog adalah",
            "options": [
              "git diff",
              "git merge",
              "git fetch",
              "Custom Merge Driver"
            ],
            "a": 3,
            "explain": "Custom Merge Driver digunakan untuk menentukan strategi penggabungan otomatis untuk berkas tertentu seperti lockfile atau changelog."
          },
          {
            "type": "mc",
            "q": "Pada Git (Konflik Lanjut: Rerere & Merge Drivers), perintah atau konsep yang berfungsi untuk meluncurkan antarmuka visual 3-arah untuk menyelesaikan konflik rumit secara akurat adalah",
            "options": [
              "git mergetool",
              "git push -u origin",
              "Negation Pattern (!.env.example)",
              "git stash push -m"
            ],
            "a": 0,
            "explain": "git mergetool digunakan untuk meluncurkan antarmuka visual 3-arah untuk menyelesaikan konflik rumit secara akurat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `git config rerere.enabled true` pada topik Konflik Lanjut: Rerere & Merge Drivers di Git?",
            "options": [
              "mengingat cara penyelesaian konflik berulang lalu menerapkannya otomatis saat konflik sama muncul lagi",
              "menggabungkan beberapa commit kecil berantakan menjadi satu commit bersih bermakna",
              "menerapkan berkas diff/patch ke working tree lokal",
              "melakukan pencarian biner otomatis melintasi riwayat commit untuk menemukan commit penyebab bug"
            ],
            "a": 0,
            "explain": "git config rerere.enabled true berperan untuk mengingat cara penyelesaian konflik berulang lalu menerapkannya otomatis saat konflik sama muncul lagi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `git checkout --ours / --theirs` pada topik Konflik Lanjut: Rerere & Merge Drivers di Git?",
            "options": [
              "memindai objek dangling di .git/objects saat mencari perubahan yang terputus",
              "memilih langsung versi berkas dari cabang saat ini atau cabang masuk saat resolusi konflik",
              "melihat seluruh direktori kerja aktif dan cabang yang terpasang padanya",
              "standar pesan terstruktur seperti feat:, fix:, dan refactor: untuk changelog otomatis"
            ],
            "a": 1,
            "explain": "git checkout --ours / --theirs berperan untuk memilih langsung versi berkas dari cabang saat ini atau cabang masuk saat resolusi konflik."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `diff3 Conflict Style` pada topik Konflik Lanjut: Rerere & Merge Drivers di Git?",
            "options": [
              "menjalankan unit test cepat sebelum commit diizinkan terunggah ke remote",
              "memastikan proyek induk selalu mengacu pada hash commit stabil dari pustaka submodule",
              "menampilkan juga blok kode leluhur bersama (base) di antara ours dan theirs agar konflik lebih mudah dipahami",
              "menandatangani commit secara kriptografis (GPG/SSH) untuk membuktikan keaslian penulis"
            ],
            "a": 2,
            "explain": "diff3 Conflict Style berperan untuk menampilkan juga blok kode leluhur bersama (base) di antara ours dan theirs agar konflik lebih mudah dipahami."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Custom Merge Driver` pada topik Konflik Lanjut: Rerere & Merge Drivers di Git?",
            "options": [
              "mengautentikasi push/pull ke remote secara aman tanpa mengetik kata sandi berulang kali",
              "menunjuk ke satu root Tree, commit induk, penulis, waktu, dan pesan commit",
              "memindahkan berkas besar yang terlanjur masuk riwayat lama ke penyimpanan LFS",
              "menentukan strategi penggabungan otomatis untuk berkas tertentu seperti lockfile atau changelog"
            ],
            "a": 3,
            "explain": "Custom Merge Driver berperan untuk menentukan strategi penggabungan otomatis untuk berkas tertentu seperti lockfile atau changelog."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `git mergetool` pada topik Konflik Lanjut: Rerere & Merge Drivers di Git?",
            "options": [
              "meluncurkan antarmuka visual 3-arah untuk menyelesaikan konflik rumit secara akurat",
              "menjaga kecepatan clone tetap kencang karena versi lama file biner tidak ikut terunduh semua",
              "alat modern cepat untuk menghapus berkas rahasia atau file besar dari seluruh riwayat commit",
              "menampilkan juga blok kode leluhur bersama (base) di antara ours dan theirs agar konflik lebih mudah dipahami"
            ],
            "a": 0,
            "explain": "git mergetool berperan untuk meluncurkan antarmuka visual 3-arah untuk menyelesaikan konflik rumit secara akurat."
          }
        ]
      },
      {
        "id": "git-26",
        "level": "Advance",
        "title": "Plumbing vs Porcelain Commands",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Git (Plumbing vs Porcelain Commands), perintah atau konsep yang berfungsi untuk perintah ramah manusia sehari-hari seperti status, switch, commit, dan log adalah",
            "options": [
              "git init",
              "git log --oneline",
              "Detached HEAD",
              "Porcelain Commands"
            ],
            "a": 3,
            "explain": "Porcelain Commands digunakan untuk perintah ramah manusia sehari-hari seperti status, switch, commit, dan log."
          },
          {
            "type": "mc",
            "q": "Pada Git (Plumbing vs Porcelain Commands), perintah atau konsep yang berfungsi untuk perintah tingkat rendah stabil untuk skrip otomasi seperti rev-parse, ls-tree, dan cat-file adalah",
            "options": [
              "Plumbing Commands",
              "git branch -d",
              "git remote -v",
              "Global gitignore"
            ],
            "a": 0,
            "explain": "Plumbing Commands digunakan untuk perintah tingkat rendah stabil untuk skrip otomasi seperti rev-parse, ls-tree, dan cat-file."
          },
          {
            "type": "mc",
            "q": "Pada Git (Plumbing vs Porcelain Commands), perintah atau konsep yang berfungsi untuk mengambil hash commit pendek saat ini secara andal di dalam skrip build/CI adalah",
            "options": [
              "git rm --cached",
              "git rev-parse --short HEAD",
              "git reset --soft",
              "Annotated Tag (-a)"
            ],
            "a": 1,
            "explain": "git rev-parse --short HEAD digunakan untuk mengambil hash commit pendek saat ini secara andal di dalam skrip build/CI."
          },
          {
            "type": "mc",
            "q": "Pada Git (Plumbing vs Porcelain Commands), perintah atau konsep yang berfungsi untuk menghasilkan keluaran status ringkas yang stabil untuk diparsing otomatis oleh skrip adalah",
            "options": [
              "git stash apply",
              "init.defaultBranch main",
              "git status --porcelain",
              "git rebase --continue"
            ],
            "a": 2,
            "explain": "git status --porcelain digunakan untuk menghasilkan keluaran status ringkas yang stabil untuk diparsing otomatis oleh skrip."
          },
          {
            "type": "mc",
            "q": "Pada Git (Plumbing vs Porcelain Commands), perintah atau konsep yang berfungsi untuk menginspeksi isi mentah objek Blob, Tree, atau Commit langsung dari database Git adalah",
            "options": [
              "git pull --rebase",
              "drop",
              "HEAD@{2}",
              "git cat-file -p"
            ],
            "a": 3,
            "explain": "git cat-file -p digunakan untuk menginspeksi isi mentah objek Blob, Tree, atau Commit langsung dari database Git."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Porcelain Commands` pada topik Plumbing vs Porcelain Commands di Git?",
            "options": [
              "menginisialisasi dan menarik isi submodule setelah melakukan clone standar",
              "menggabungkan seluruh commit cabang fitur menjadi satu commit bersih di cabang utama",
              "memetakan struktur direktori, nama berkas, izin file, dan referensi ke Blob atau Tree lain",
              "perintah ramah manusia sehari-hari seperti status, switch, commit, dan log"
            ],
            "a": 3,
            "explain": "Porcelain Commands berperan untuk perintah ramah manusia sehari-hari seperti status, switch, commit, dan log."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Plumbing Commands` pada topik Plumbing vs Porcelain Commands di Git?",
            "options": [
              "perintah tingkat rendah stabil untuk skrip otomasi seperti rev-parse, ls-tree, dan cat-file",
              "menyimpan isi mentah sebuah berkas terkompresi di .git/objects tanpa menyimpan nama file",
              "mengunduh berkas biner asli dari server LFS untuk cabang yang sedang aktif",
              "alat bawaan Git untuk mengelola monorepo berskala sangat besar dengan FSMonitor dan sparse-checkout"
            ],
            "a": 0,
            "explain": "Plumbing Commands berperan untuk perintah tingkat rendah stabil untuk skrip otomasi seperti rev-parse, ls-tree, dan cat-file."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `git rev-parse --short HEAD` pada topik Plumbing vs Porcelain Commands di Git?",
            "options": [
              "menjadwalkan optimasi commit-graph dan prefetch otomatis di latar belakang pada repo besar",
              "mengambil hash commit pendek saat ini secara andal di dalam skrip build/CI",
              "mengingat cara penyelesaian konflik berulang lalu menerapkannya otomatis saat konflik sama muncul lagi",
              "menghapus berkas dan direktori tak terlacak (untracked) untuk membersihkan workspace lokal"
            ],
            "a": 1,
            "explain": "git rev-parse --short HEAD berperan untuk mengambil hash commit pendek saat ini secara andal di dalam skrip build/CI."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `git status --porcelain` pada topik Plumbing vs Porcelain Commands di Git?",
            "options": [
              "perintah tingkat rendah stabil untuk skrip otomasi seperti rev-parse, ls-tree, dan cat-file",
              "menambahkan catatan metadata ke commit tanpa mengubah hash SHA commit tersebut",
              "menghasilkan keluaran status ringkas yang stabil untuk diparsing otomatis oleh skrip",
              "membuat salinan bare lengkap seluruh ref, cabang, dan tag untuk migrasi antar server Git"
            ],
            "a": 2,
            "explain": "git status --porcelain berperan untuk menghasilkan keluaran status ringkas yang stabil untuk diparsing otomatis oleh skrip."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `git cat-file -p` pada topik Plumbing vs Porcelain Commands di Git?",
            "options": [
              "membuat cabang baru tanpa riwayat leluhur sama sekali (mis. khusus gh-pages)",
              "menjelaskan alasan keputusan perubahan pada body commit, bukan sekadar mengulang diff",
              "mencegah kebocoran kredensial dan file sampah masuk ke riwayat repositori",
              "menginspeksi isi mentah objek Blob, Tree, atau Commit langsung dari database Git"
            ],
            "a": 3,
            "explain": "git cat-file -p berperan untuk menginspeksi isi mentah objek Blob, Tree, atau Commit langsung dari database Git."
          }
        ]
      },
      {
        "id": "git-27",
        "level": "Advance",
        "title": "Git Notes, Range-Diff & Review Lanjut",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Git (Git Notes, Range-Diff & Review Lanjut), perintah atau konsep yang berfungsi untuk membandingkan dua versi seri commit sebelum dan sesudah rebase untuk mempermudah code review adalah",
            "options": [
              "git restore --staged",
              "git stash -u",
              "git range-diff",
              "git config --global user.name"
            ],
            "a": 2,
            "explain": "git range-diff digunakan untuk membandingkan dua versi seri commit sebelum dan sesudah rebase untuk mempermudah code review."
          },
          {
            "type": "mc",
            "q": "Pada Git (Git Notes, Range-Diff & Review Lanjut), perintah atau konsep yang berfungsi untuk memvisualisasikan topologi percabangan dan penggabungan repositori di terminal adalah",
            "options": [
              "git describe --tags",
              "Golden Rule of Rebase",
              "git commit --amend",
              "git log --graph --all"
            ],
            "a": 3,
            "explain": "git log --graph --all digunakan untuk memvisualisasikan topologi percabangan dan penggabungan repositori di terminal."
          },
          {
            "type": "mc",
            "q": "Pada Git (Git Notes, Range-Diff & Review Lanjut), perintah atau konsep yang berfungsi untuk merangkum jumlah kontribusi commit per pengembang secara cepat adalah",
            "options": [
              "git shortlog -sn",
              "reword",
              "git add -p",
              "git blame"
            ],
            "a": 0,
            "explain": "git shortlog -sn digunakan untuk merangkum jumlah kontribusi commit per pengembang secara cepat."
          },
          {
            "type": "mc",
            "q": "Pada Git (Git Notes, Range-Diff & Review Lanjut), perintah atau konsep yang berfungsi untuk menambahkan catatan metadata ke commit tanpa mengubah hash SHA commit tersebut adalah",
            "options": [
              "git bisect",
              "git notes",
              "git worktree remove",
              "Husky / Lefthook"
            ],
            "a": 1,
            "explain": "git notes digunakan untuk menambahkan catatan metadata ke commit tanpa mengubah hash SHA commit tersebut."
          },
          {
            "type": "mc",
            "q": "Pada Git (Git Notes, Range-Diff & Review Lanjut), perintah atau konsep yang berfungsi untuk menghapus berkas dan direktori tak terlacak (untracked) untuk membersihkan workspace lokal adalah",
            "options": [
              "Conventional Commits",
              "Trunk-Based Development",
              "git clean -fd",
              "Verified Commit Badge"
            ],
            "a": 2,
            "explain": "git clean -fd digunakan untuk menghapus berkas dan direktori tak terlacak (untracked) untuk membersihkan workspace lokal."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `git range-diff` pada topik Git Notes, Range-Diff & Review Lanjut di Git?",
            "options": [
              "menolak push di sisi server secara otomatis bila terdeteksi kebocoran kredensial",
              "perintah ramah manusia sehari-hari seperti status, switch, commit, dan log",
              "membandingkan dua versi seri commit sebelum dan sesudah rebase untuk mempermudah code review",
              "merangkum jumlah kontribusi commit per pengembang secara cepat"
            ],
            "a": 2,
            "explain": "git range-diff berperan untuk membandingkan dua versi seri commit sebelum dan sesudah rebase untuk mempermudah code review."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `git log --graph --all` pada topik Git Notes, Range-Diff & Review Lanjut di Git?",
            "options": [
              "menemukan commit leluhur bersama terdekat antara dua cabang",
              "membuat tiap commit fokus pada satu perubahan logis utuh sehingga mudah di-review dan di-revert",
              "melacak akar masalah regresi secara sistematis dalam waktu logaritmik O(log N)",
              "memvisualisasikan topologi percabangan dan penggabungan repositori di terminal"
            ],
            "a": 3,
            "explain": "git log --graph --all berperan untuk memvisualisasikan topologi percabangan dan penggabungan repositori di terminal."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `git shortlog -sn` pada topik Git Notes, Range-Diff & Review Lanjut di Git?",
            "options": [
              "merangkum jumlah kontribusi commit per pengembang secara cepat",
              "mengekspor kode bersih suatu tag/commit ke berkas .zip atau .tar.gz tanpa folder .git",
              "mengamankan pemulihan commit hilang sekaligus mendukung kerja paralel lintas cabang",
              "sistem kontrol versi di mana setiap pengembang memiliki salinan penuh riwayat repositori"
            ],
            "a": 0,
            "explain": "git shortlog -sn berperan untuk merangkum jumlah kontribusi commit per pengembang secara cepat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `git notes` pada topik Git Notes, Range-Diff & Review Lanjut di Git?",
            "options": [
              "memeriksa berkas yang dimodifikasi, di-stage, atau belum terlacak pada branch aktif",
              "menambahkan catatan metadata ke commit tanpa mengubah hash SHA commit tersebut",
              "meninjau persis perubahan apa saja yang sudah masuk staging area sebelum commit",
              "penggabungan bersih dengan memajukan penunjuk cabang saat tidak ada commit baru di cabang utama"
            ],
            "a": 1,
            "explain": "git notes berperan untuk menambahkan catatan metadata ke commit tanpa mengubah hash SHA commit tersebut."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `git clean -fd` pada topik Git Notes, Range-Diff & Review Lanjut di Git?",
            "options": [
              "menggabungkan riwayat perubahan dari cabang lain ke cabang yang sedang aktif",
              "mengunduh pembaruan metadata dan commit dari remote tanpa langsung mengubah working tree lokal",
              "menghapus berkas dan direktori tak terlacak (untracked) untuk membersihkan workspace lokal",
              "melacak baris aturan .gitignore mana yang menyebabkan suatu berkas diabaikan"
            ],
            "a": 2,
            "explain": "git clean -fd berperan untuk menghapus berkas dan direktori tak terlacak (untracked) untuk membersihkan workspace lokal."
          }
        ]
      },
      {
        "id": "git-28",
        "level": "Advance",
        "title": "Rebase --onto & Manipulasi Cabang Kompleks",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Git (Rebase --onto & Manipulasi Cabang Kompleks), perintah atau konsep yang berfungsi untuk memindahkan rentang commit spesifik dari satu cabang induk ke cabang dasar lain yang berbeda adalah",
            "options": [
              "git format-patch",
              "git rebase --onto",
              "git fsck --lost-found",
              "git worktree list"
            ],
            "a": 1,
            "explain": "git rebase --onto digunakan untuk memindahkan rentang commit spesifik dari satu cabang induk ke cabang dasar lain yang berbeda."
          },
          {
            "type": "mc",
            "q": "Pada Git (Rebase --onto & Manipulasi Cabang Kompleks), perintah atau konsep yang berfungsi untuk memecah fitur besar menjadi rangkaian PR kecil berurutan yang saling bergantung agar review cepat adalah",
            "options": [
              "git worktree add",
              "pre-push Hook",
              "Stacked Branches",
              "Pinned Submodule Commit"
            ],
            "a": 2,
            "explain": "Stacked Branches digunakan untuk memecah fitur besar menjadi rangkaian PR kecil berurutan yang saling bergantung agar review cepat."
          },
          {
            "type": "mc",
            "q": "Pada Git (Rebase --onto & Manipulasi Cabang Kompleks), perintah atau konsep yang berfungsi untuk memperbarui otomatis semua penunjuk cabang bertumpuk (stacked) saat cabang dasar di-rebase adalah",
            "options": [
              "git subtree",
              "SSH Key Authentication",
              "Commit Object",
              "git rebase --update-refs"
            ],
            "a": 3,
            "explain": "git rebase --update-refs digunakan untuk memperbarui otomatis semua penunjuk cabang bertumpuk (stacked) saat cabang dasar di-rebase."
          },
          {
            "type": "mc",
            "q": "Pada Git (Rebase --onto & Manipulasi Cabang Kompleks), perintah atau konsep yang berfungsi untuk menemukan commit leluhur bersama terdekat antara dua cabang adalah",
            "options": [
              "git merge-base",
              "Tree Object",
              "Mencegah Repo Bloat",
              "git-filter-repo"
            ],
            "a": 0,
            "explain": "git merge-base digunakan untuk menemukan commit leluhur bersama terdekat antara dua cabang."
          },
          {
            "type": "mc",
            "q": "Pada Git (Rebase --onto & Manipulasi Cabang Kompleks), perintah atau konsep yang berfungsi untuk membuat cabang baru tanpa riwayat leluhur sama sekali (mis. khusus gh-pages) adalah",
            "options": [
              "Scalar",
              "Orphan Branch (--orphan)",
              "git checkout --ours / --theirs",
              "git status --porcelain"
            ],
            "a": 1,
            "explain": "Orphan Branch (--orphan) digunakan untuk membuat cabang baru tanpa riwayat leluhur sama sekali (mis. khusus gh-pages)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `git rebase --onto` pada topik Rebase --onto & Manipulasi Cabang Kompleks di Git?",
            "options": [
              "menyelaraskan cabang fitur secara berkala agar konflik besar tidak menumpuk di akhir",
              "memindahkan rentang commit spesifik dari satu cabang induk ke cabang dasar lain yang berbeda",
              "menyalin seluruh repositori jarak jauh beserta riwayat commit-nya ke komputer lokal",
              "membandingkan baris kode yang berubah di working tree sebelum di-stage"
            ],
            "a": 1,
            "explain": "git rebase --onto berperan untuk memindahkan rentang commit spesifik dari satu cabang induk ke cabang dasar lain yang berbeda."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Stacked Branches` pada topik Rebase --onto & Manipulasi Cabang Kompleks di Git?",
            "options": [
              "menampilkan ringkasan riwayat commit satu baris per commit secara ringkas",
              "kondisi ketika HEAD menunjuk langsung ke hash commit tertentu, bukan ke nama cabang",
              "memecah fitur besar menjadi rangkaian PR kecil berurutan yang saling bergantung agar review cepat",
              "mengunggah commit lokal ke remote sekaligus menautkan cabang upstream default"
            ],
            "a": 2,
            "explain": "Stacked Branches berperan untuk memecah fitur besar menjadi rangkaian PR kecil berurutan yang saling bergantung agar review cepat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `git rebase --update-refs` pada topik Rebase --onto & Manipulasi Cabang Kompleks di Git?",
            "options": [
              "menampilkan daftar nama dan URL repositori jarak jauh yang terhubung",
              "daftar abaian lintas semua proyek di komputer (mis. .DS_Store atau Thumbs.db)",
              "mengatur ulang HEAD, staging, dan working tree secara total (hati-hati: perubahan belum commit hilang)",
              "memperbarui otomatis semua penunjuk cabang bertumpuk (stacked) saat cabang dasar di-rebase"
            ],
            "a": 3,
            "explain": "git rebase --update-refs berperan untuk memperbarui otomatis semua penunjuk cabang bertumpuk (stacked) saat cabang dasar di-rebase."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `git merge-base` pada topik Rebase --onto & Manipulasi Cabang Kompleks di Git?",
            "options": [
              "menemukan commit leluhur bersama terdekat antara dua cabang",
              "memundurkan HEAD ke commit sebelumnya sambil mempertahankan perubahan tetap di staging area",
              "tag rilis penuh yang menyimpan nama pembuat, tanggal, dan pesan rilis secara permanen",
              "mengatur konversi akhiran baris CRLF/LF lintas Windows dan Linux agar diff tidak kotor"
            ],
            "a": 0,
            "explain": "git merge-base berperan untuk menemukan commit leluhur bersama terdekat antara dua cabang."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Orphan Branch (--orphan)` pada topik Rebase --onto & Manipulasi Cabang Kompleks di Git?",
            "options": [
              "mengatur nama cabang bawaan saat menjalankan git init menjadi main",
              "membuat cabang baru tanpa riwayat leluhur sama sekali (mis. khusus gh-pages)",
              "melanjutkan proses rebase setelah konflik pada satu commit berhasil diselesaikan",
              "menyalin satu commit spesifik (mis. hotfix bug) dari cabang lain ke cabang aktif"
            ],
            "a": 1,
            "explain": "Orphan Branch (--orphan) berperan untuk membuat cabang baru tanpa riwayat leluhur sama sekali (mis. khusus gh-pages)."
          }
        ]
      },
      {
        "id": "git-29",
        "level": "Advance",
        "title": "Backup, Mirroring & Migrasi Repositori",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Git (Backup, Mirroring & Migrasi Repositori), perintah atau konsep yang berfungsi untuk membuat salinan bare lengkap seluruh ref, cabang, dan tag untuk migrasi antar server Git adalah",
            "options": [
              "git clone --mirror",
              "Release Branch",
              "Blob Object",
              "git lfs pull"
            ],
            "a": 0,
            "explain": "git clone --mirror digunakan untuk membuat salinan bare lengkap seluruh ref, cabang, dan tag untuk migrasi antar server Git."
          },
          {
            "type": "mc",
            "q": "Pada Git (Backup, Mirroring & Migrasi Repositori), perintah atau konsep yang berfungsi untuk mengemas repositori beserta riwayatnya menjadi satu berkas arsip untuk transfer offline/air-gapped adalah",
            "options": [
              "LFS Pointer File",
              "git bundle create",
              "git maintenance start",
              "git config rerere.enabled true"
            ],
            "a": 1,
            "explain": "git bundle create digunakan untuk mengemas repositori beserta riwayatnya menjadi satu berkas arsip untuk transfer offline/air-gapped."
          },
          {
            "type": "mc",
            "q": "Pada Git (Backup, Mirroring & Migrasi Repositori), perintah atau konsep yang berfungsi untuk menautkan lebih dari satu remote (mis. GitHub dan GitLab) untuk cadangan ganda adalah",
            "options": [
              "Force Push Koordinasi",
              "Plumbing Commands",
              "Multi-Remote Push",
              "git notes"
            ],
            "a": 2,
            "explain": "Multi-Remote Push digunakan untuk menautkan lebih dari satu remote (mis. GitHub dan GitLab) untuk cadangan ganda."
          },
          {
            "type": "mc",
            "q": "Pada Git (Backup, Mirroring & Migrasi Repositori), perintah atau konsep yang berfungsi untuk menghapus referensi remote-tracking cabang lokal yang sudah dihapus di server remote adalah",
            "options": [
              "git shortlog -sn",
              "Orphan Branch (--orphan)",
              "Pesan Commit \"Mengapa\"",
              "git remote prune origin"
            ],
            "a": 3,
            "explain": "git remote prune origin digunakan untuk menghapus referensi remote-tracking cabang lokal yang sudah dihapus di server remote."
          },
          {
            "type": "mc",
            "q": "Pada Git (Backup, Mirroring & Migrasi Repositori), perintah atau konsep yang berfungsi untuk mengekspor kode bersih suatu tag/commit ke berkas .zip atau .tar.gz tanpa folder .git adalah",
            "options": [
              "git archive",
              "Atomic Commits",
              "Bisect + Blame",
              "Working Tree vs Staging Area"
            ],
            "a": 0,
            "explain": "git archive digunakan untuk mengekspor kode bersih suatu tag/commit ke berkas .zip atau .tar.gz tanpa folder .git."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `git clone --mirror` pada topik Backup, Mirroring & Migrasi Repositori di Git?",
            "options": [
              "membuat salinan bare lengkap seluruh ref, cabang, dan tag untuk migrasi antar server Git",
              "daftar pola berkas/folder (seperti node_modules dan .env) agar tidak pernah terlacak Git",
              "membuat commit baru yang membalikkan perubahan commit lama secara aman pada cabang publik",
              "menerapkan perubahan dari stash tanpa menghapus entri stash tersebut dari daftar"
            ],
            "a": 0,
            "explain": "git clone --mirror berperan untuk membuat salinan bare lengkap seluruh ref, cabang, dan tag untuk migrasi antar server Git."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `git bundle create` pada topik Backup, Mirroring & Migrasi Repositori di Git?",
            "options": [
              "ikut menyimpan berkas baru yang belum terlacak (untracked) ke dalam stash",
              "mengemas repositori beserta riwayatnya menjadi satu berkas arsip untuk transfer offline/air-gapped",
              "menetapkan nama penulis yang melekat pada setiap commit di semua proyek lokal",
              "memperbarui cabang lokal di atas remote tanpa membuat merge commit tak perlu"
            ],
            "a": 1,
            "explain": "git bundle create berperan untuk mengemas repositori beserta riwayatnya menjadi satu berkas arsip untuk transfer offline/air-gapped."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Multi-Remote Push` pada topik Backup, Mirroring & Migrasi Repositori di Git?",
            "options": [
              "larangan me-rebase cabang publik bersama yang sudah ditarik oleh pengembang lain",
              "memperbaiki pesan atau menambahkan file tertinggal ke commit paling terakhir",
              "menautkan lebih dari satu remote (mis. GitHub dan GitLab) untuk cadangan ganda",
              "mencatat setiap perpindahan HEAD lokal sehingga commit yang terhapus reset --hard masih bisa dipulihkan"
            ],
            "a": 2,
            "explain": "Multi-Remote Push berperan untuk menautkan lebih dari satu remote (mis. GitHub dan GitLab) untuk cadangan ganda."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `git remote prune origin` pada topik Backup, Mirroring & Migrasi Repositori di Git?",
            "options": [
              "memilih potongan baris (hunk) tertentu di dalam satu berkas untuk di-stage secara granular",
              "menampilkan hash commit, penulis, dan waktu perubahan terakhir tiap baris pada sebuah berkas",
              "berbagi satu repositori objek di antara semua worktree agar hemat ruang disk",
              "menghapus referensi remote-tracking cabang lokal yang sudah dihapus di server remote"
            ],
            "a": 3,
            "explain": "git remote prune origin berperan untuk menghapus referensi remote-tracking cabang lokal yang sudah dihapus di server remote."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `git archive` pada topik Backup, Mirroring & Migrasi Repositori di Git?",
            "options": [
              "mengekspor kode bersih suatu tag/commit ke berkas .zip atau .tar.gz tanpa folder .git",
              "menghapus folder worktree tambahan setelah pekerjaan cabang tersebut tuntas",
              "pengelola Git hooks berbasis proyek agar seluruh anggota tim memakai aturan yang sama",
              "alur kerja ringkas: buat branch dari main, buka Pull Request, review, lalu deploy"
            ],
            "a": 0,
            "explain": "git archive berperan untuk mengekspor kode bersih suatu tag/commit ke berkas .zip atau .tar.gz tanpa folder .git."
          }
        ]
      },
      {
        "id": "git-30",
        "level": "Advance",
        "title": "Kebiasaan Kerja Git Profesional",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Git (Kebiasaan Kerja Git Profesional), perintah atau konsep yang berfungsi untuk membuat tiap commit fokus pada satu perubahan logis utuh sehingga mudah di-review dan di-revert adalah",
            "options": [
              "git mergetool",
              "git log --graph --all",
              "git merge-base",
              "Atomic Commits"
            ],
            "a": 3,
            "explain": "Atomic Commits digunakan untuk membuat tiap commit fokus pada satu perubahan logis utuh sehingga mudah di-review dan di-revert."
          },
          {
            "type": "mc",
            "q": "Pada Git (Kebiasaan Kerja Git Profesional), perintah atau konsep yang berfungsi untuk menjelaskan alasan keputusan perubahan pada body commit, bukan sekadar mengulang diff adalah",
            "options": [
              "Pesan Commit \"Mengapa\"",
              "git rebase --update-refs",
              "git archive",
              "Reflog + Worktree"
            ],
            "a": 0,
            "explain": "Pesan Commit \"Mengapa\" digunakan untuk menjelaskan alasan keputusan perubahan pada body commit, bukan sekadar mengulang diff."
          },
          {
            "type": "mc",
            "q": "Pada Git (Kebiasaan Kerja Git Profesional), perintah atau konsep yang berfungsi untuk menjaga repositori tetap ramping dengan mengecualikan dist/, coverage/, dan binary sementara adalah",
            "options": [
              "Revert Publik vs Rebase Lokal",
              "Jangan Commit Artefak Build",
              "git status",
              "git diff --staged"
            ],
            "a": 1,
            "explain": "Jangan Commit Artefak Build digunakan untuk menjaga repositori tetap ramping dengan mengecualikan dist/, coverage/, dan binary sementara."
          },
          {
            "type": "mc",
            "q": "Pada Git (Kebiasaan Kerja Git Profesional), perintah atau konsep yang berfungsi untuk selalu memeriksa git status dan git diff --staged agar file tak sengaja tidak ikut terunggah adalah",
            "options": [
              "git diff",
              "git merge",
              "Verifikasi Sebelum Push",
              "git fetch"
            ],
            "a": 2,
            "explain": "Verifikasi Sebelum Push digunakan untuk selalu memeriksa git status dan git diff --staged agar file tak sengaja tidak ikut terunggah."
          },
          {
            "type": "mc",
            "q": "Pada Git (Kebiasaan Kerja Git Profesional), perintah atau konsep yang berfungsi untuk menyelaraskan cabang fitur secara berkala agar konflik besar tidak menumpuk di akhir adalah",
            "options": [
              "git push -u origin",
              "Negation Pattern (!.env.example)",
              "git stash push -m",
              "Pull Rutin dari Main"
            ],
            "a": 3,
            "explain": "Pull Rutin dari Main digunakan untuk menyelaraskan cabang fitur secara berkala agar konflik besar tidak menumpuk di akhir."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Atomic Commits` pada topik Kebiasaan Kerja Git Profesional di Git?",
            "options": [
              "menggabungkan beberapa commit kecil berantakan menjadi satu commit bersih bermakna",
              "menerapkan berkas diff/patch ke working tree lokal",
              "melakukan pencarian biner otomatis melintasi riwayat commit untuk menemukan commit penyebab bug",
              "membuat tiap commit fokus pada satu perubahan logis utuh sehingga mudah di-review dan di-revert"
            ],
            "a": 3,
            "explain": "Atomic Commits berperan untuk membuat tiap commit fokus pada satu perubahan logis utuh sehingga mudah di-review dan di-revert."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Pesan Commit \"Mengapa\"` pada topik Kebiasaan Kerja Git Profesional di Git?",
            "options": [
              "menjelaskan alasan keputusan perubahan pada body commit, bukan sekadar mengulang diff",
              "memindai objek dangling di .git/objects saat mencari perubahan yang terputus",
              "melihat seluruh direktori kerja aktif dan cabang yang terpasang padanya",
              "standar pesan terstruktur seperti feat:, fix:, dan refactor: untuk changelog otomatis"
            ],
            "a": 0,
            "explain": "Pesan Commit \"Mengapa\" berperan untuk menjelaskan alasan keputusan perubahan pada body commit, bukan sekadar mengulang diff."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Jangan Commit Artefak Build` pada topik Kebiasaan Kerja Git Profesional di Git?",
            "options": [
              "menjalankan unit test cepat sebelum commit diizinkan terunggah ke remote",
              "menjaga repositori tetap ramping dengan mengecualikan dist/, coverage/, dan binary sementara",
              "memastikan proyek induk selalu mengacu pada hash commit stabil dari pustaka submodule",
              "menandatangani commit secara kriptografis (GPG/SSH) untuk membuktikan keaslian penulis"
            ],
            "a": 1,
            "explain": "Jangan Commit Artefak Build berperan untuk menjaga repositori tetap ramping dengan mengecualikan dist/, coverage/, dan binary sementara."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Verifikasi Sebelum Push` pada topik Kebiasaan Kerja Git Profesional di Git?",
            "options": [
              "mengautentikasi push/pull ke remote secara aman tanpa mengetik kata sandi berulang kali",
              "menunjuk ke satu root Tree, commit induk, penulis, waktu, dan pesan commit",
              "selalu memeriksa git status dan git diff --staged agar file tak sengaja tidak ikut terunggah",
              "memindahkan berkas besar yang terlanjur masuk riwayat lama ke penyimpanan LFS"
            ],
            "a": 2,
            "explain": "Verifikasi Sebelum Push berperan untuk selalu memeriksa git status dan git diff --staged agar file tak sengaja tidak ikut terunggah."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Pull Rutin dari Main` pada topik Kebiasaan Kerja Git Profesional di Git?",
            "options": [
              "menjaga kecepatan clone tetap kencang karena versi lama file biner tidak ikut terunduh semua",
              "alat modern cepat untuk menghapus berkas rahasia atau file besar dari seluruh riwayat commit",
              "menampilkan juga blok kode leluhur bersama (base) di antara ours dan theirs agar konflik lebih mudah dipahami",
              "menyelaraskan cabang fitur secara berkala agar konflik besar tidak menumpuk di akhir"
            ],
            "a": 3,
            "explain": "Pull Rutin dari Main berperan untuk menyelaraskan cabang fitur secara berkala agar konflik besar tidak menumpuk di akhir."
          }
        ]
      },
      {
        "id": "git-31",
        "level": "Advance",
        "title": "Master Review Git",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Git (Master Review Git), perintah atau konsep yang berfungsi untuk memakai revert untuk membatalkan commit bersama dan rebase hanya untuk merapikan cabang lokal adalah",
            "options": [
              "git init",
              "git log --oneline",
              "Revert Publik vs Rebase Lokal",
              "Detached HEAD"
            ],
            "a": 2,
            "explain": "Revert Publik vs Rebase Lokal digunakan untuk memakai revert untuk membatalkan commit bersama dan rebase hanya untuk merapikan cabang lokal."
          },
          {
            "type": "mc",
            "q": "Pada Git (Master Review Git), perintah atau konsep yang berfungsi untuk mengamankan pemulihan commit hilang sekaligus mendukung kerja paralel lintas cabang adalah",
            "options": [
              "git branch -d",
              "git remote -v",
              "Global gitignore",
              "Reflog + Worktree"
            ],
            "a": 3,
            "explain": "Reflog + Worktree digunakan untuk mengamankan pemulihan commit hilang sekaligus mendukung kerja paralel lintas cabang."
          },
          {
            "type": "mc",
            "q": "Pada Git (Master Review Git), perintah atau konsep yang berfungsi untuk melacak akar masalah regresi secara sistematis dalam waktu logaritmik O(log N) adalah",
            "options": [
              "Bisect + Blame",
              "git rm --cached",
              "git reset --soft",
              "Annotated Tag (-a)"
            ],
            "a": 0,
            "explain": "Bisect + Blame digunakan untuk melacak akar masalah regresi secara sistematis dalam waktu logaritmik O(log N)."
          },
          {
            "type": "mc",
            "q": "Pada Git (Master Review Git), perintah atau konsep yang berfungsi untuk mencegah kebocoran kredensial dan file sampah masuk ke riwayat repositori adalah",
            "options": [
              "git stash apply",
              ".gitignore + Gitleaks",
              "init.defaultBranch main",
              "git rebase --continue"
            ],
            "a": 1,
            "explain": ".gitignore + Gitleaks digunakan untuk mencegah kebocoran kredensial dan file sampah masuk ke riwayat repositori."
          },
          {
            "type": "mc",
            "q": "Pada Git (Master Review Git), perintah atau konsep yang berfungsi untuk menjaga riwayat mudah dibaca manusia dan mempercepat eksekusi pipeline otomatisasi adalah",
            "options": [
              "git pull --rebase",
              "drop",
              "Atomic Commit + Shallow CI",
              "HEAD@{2}"
            ],
            "a": 2,
            "explain": "Atomic Commit + Shallow CI digunakan untuk menjaga riwayat mudah dibaca manusia dan mempercepat eksekusi pipeline otomatisasi."
          }
        ]
      }
    ]
  }
];

export { CONTENT_GIT };
