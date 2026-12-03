/* CodeDuo — blok konten: topik "Docker".
 * 1 topik (docker) × 31 pelajaran (10 Dasar, 10 Menengah, 11 Advance). Total 305 soal.
 * Engine di content.js (barrel) & app.js. Format tipe soal: mc | fill | arrange.
 * ESM murni: dipakai Vite (browser) & Node (test).
 */
'use strict';

const CONTENT_DOCKER = [
  {
    "id": "docker",
    "name": "Docker",
    "icon": "🐳",
    "color": "#2496ed",
    "desc": "Container, Dockerfile, Compose, volume, dan deploy produksi",
    "lessons": [
      {
        "id": "docker-1",
        "level": "Dasar",
        "title": "Pengenalan Docker & Container",
        "exercises": [
          {
            "type": "arrange",
            "q": "Susun alur dasar menjalankan aplikasi pertama dengan Docker:",
            "blocks": [
              "docker pull nginx:alpine",
              "docker run -d -p 8080:80 nginx:alpine",
              "docker ps",
              "docker stop <id>"
            ],
            "explain": "Urutan standar: unduh image, jalankan container, pantau status, lalu hentikan bila selesai."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Pengenalan Docker & Container), perintah atau konsep yang berfungsi untuk menjalankan aplikasi terisolasi dengan kernel host bersama adalah",
            "options": [
              "Container",
              "docker stop",
              "CMD",
              "EXPOSE"
            ],
            "a": 0,
            "explain": "Container digunakan untuk menjalankan aplikasi terisolasi dengan kernel host bersama."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Pengenalan Docker & Container), perintah atau konsep yang berfungsi untuk cetakan read-only berisi sistem file dan dependensi aplikasi adalah",
            "options": [
              "RUN",
              "Image",
              "-p 8080:80",
              "docker inspect"
            ],
            "a": 1,
            "explain": "Image digunakan untuk cetakan read-only berisi sistem file dan dependensi aplikasi."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Pengenalan Docker & Container), perintah atau konsep yang berfungsi untuk daemon latar belakang yang membangun dan menjalankan container adalah",
            "options": [
              "docker logs -f",
              "tmpfs mount",
              "Docker Engine",
              "bridge network"
            ],
            "a": 2,
            "explain": "Docker Engine digunakan untuk daemon latar belakang yang membangun dan menjalankan container."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Pengenalan Docker & Container), perintah atau konsep yang berfungsi untuk registri publik default untuk mengunduh dan berbagi image adalah",
            "options": [
              "--build-arg",
              "Dangling Image",
              "docker compose down",
              "Docker Hub"
            ],
            "a": 3,
            "explain": "Docker Hub digunakan untuk registri publik default untuk mengunduh dan berbagi image."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Pengenalan Docker & Container), perintah atau konsep yang berfungsi untuk virtualisasi penuh yang memuat OS tamu terpisah sehingga lebih berat adalah",
            "options": [
              "Virtual Machine",
              "docker compose up -d",
              "start_period",
              "Copy-on-Write"
            ],
            "a": 0,
            "explain": "Virtual Machine digunakan untuk virtualisasi penuh yang memuat OS tamu terpisah sehingga lebih berat."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat menjalankan aplikasi terisolasi dengan kernel host bersama:",
            "code": "# Jalankan container uji\ndocker ___ hello-world",
            "accept": [
              "run"
            ],
            "explain": "Gunakan run untuk menjalankan aplikasi terisolasi dengan kernel host bersama."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat cetakan read-only berisi sistem file dan dependensi aplikasi:",
            "code": "# Lihat daftar image lokal\ndocker ___",
            "accept": [
              "images",
              "image ls"
            ],
            "explain": "Gunakan images untuk cetakan read-only berisi sistem file dan dependensi aplikasi."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat daemon latar belakang yang membangun dan menjalankan container:",
            "code": "# Cek versi engine terpasang\ndocker ___",
            "accept": [
              "version",
              "--version",
              "-v"
            ],
            "explain": "Gunakan version untuk daemon latar belakang yang membangun dan menjalankan container."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat registri publik default untuk mengunduh dan berbagi image:",
            "code": "# Unduh image dari registri\ndocker ___ nginx:alpine",
            "accept": [
              "pull"
            ],
            "explain": "Gunakan pull untuk registri publik default untuk mengunduh dan berbagi image."
          }
        ]
      },
      {
        "id": "docker-2",
        "level": "Dasar",
        "title": "Menjalankan & Mengelola Container",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Docker (Menjalankan & Mengelola Container), perintah atau konsep yang berfungsi untuk menjalankan container di latar belakang (detached mode) adalah",
            "options": [
              "Bind Mount",
              "-e KEY=VAL",
              "docker system prune",
              "docker run -d"
            ],
            "a": 3,
            "explain": "docker run -d digunakan untuk menjalankan container di latar belakang (detached mode)."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Menjalankan & Mengelola Container), perintah atau konsep yang berfungsi untuk menampilkan seluruh container termasuk yang sudah berhenti adalah",
            "options": [
              "docker ps -a",
              "docker network ls",
              "services:",
              "restart: unless-stopped"
            ],
            "a": 0,
            "explain": "docker ps -a digunakan untuk menampilkan seluruh container termasuk yang sudah berhenti."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Menjalankan & Mengelola Container), perintah atau konsep yang berfungsi untuk mengirim sinyal SIGTERM agar container berhenti dengan rapi adalah",
            "options": [
              "service_healthy",
              "docker stop",
              "--target",
              "Exec Form [\"cmd\", \"arg\"]"
            ],
            "a": 1,
            "explain": "docker stop digunakan untuk mengirim sinyal SIGTERM agar container berhenti dengan rapi."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Menjalankan & Mengelola Container), perintah atau konsep yang berfungsi untuk menghapus container yang sudah berhenti dari sistem adalah",
            "options": [
              "ENTRYPOINT",
              "env_file:",
              "docker rm",
              "GHCR (ghcr.io)"
            ],
            "a": 2,
            "explain": "docker rm digunakan untuk menghapus container yang sudah berhenti dari sistem."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Menjalankan & Mengelola Container), perintah atau konsep yang berfungsi untuk menghapus container otomatis segera setelah prosesnya selesai adalah",
            "options": [
              "Image Digest (sha256)",
              "--memory / -m",
              "docker scout / trivy",
              "--rm"
            ],
            "a": 3,
            "explain": "--rm digunakan untuk menghapus container otomatis segera setelah prosesnya selesai."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat menjalankan container di latar belakang (detached mode):",
            "code": "docker run ___ -p 3000:3000 myapp",
            "accept": [
              "-d",
              "--detach"
            ],
            "explain": "Gunakan -d untuk menjalankan container di latar belakang (detached mode)."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat menampilkan seluruh container termasuk yang sudah berhenti:",
            "code": "docker ___ -a",
            "accept": [
              "ps"
            ],
            "explain": "Gunakan ps untuk menampilkan seluruh container termasuk yang sudah berhenti."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat mengirim sinyal SIGTERM agar container berhenti dengan rapi:",
            "code": "docker ___ web-app",
            "accept": [
              "stop"
            ],
            "explain": "Gunakan stop untuk mengirim sinyal SIGTERM agar container berhenti dengan rapi."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat menghapus container yang sudah berhenti dari sistem:",
            "code": "docker ___ web-app",
            "accept": [
              "rm"
            ],
            "explain": "Gunakan rm untuk menghapus container yang sudah berhenti dari sistem."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `--rm` pada topik Menjalankan & Mengelola Container di Docker?",
            "options": [
              "membangun image dari Dockerfile sambil memberi nama dan tag",
              "alamat bind agar server di dalam container bisa diakses dari luar container",
              "menampilkan daftar proses yang sedang berjalan di dalam container",
              "menghapus container otomatis segera setelah prosesnya selesai"
            ],
            "a": 3,
            "explain": "--rm berperan untuk menghapus container otomatis segera setelah prosesnya selesai."
          }
        ]
      },
      {
        "id": "docker-3",
        "level": "Dasar",
        "title": "Dockerfile Dasar",
        "exercises": [
          {
            "type": "arrange",
            "q": "Susun urutan instruksi Dockerfile Node.js yang optimal untuk cache layer:",
            "blocks": [
              "FROM node:20-alpine",
              "WORKDIR /app",
              "COPY package*.json ./",
              "RUN npm ci",
              "COPY . .",
              "CMD [\"node\", \"index.js\"]"
            ],
            "explain": "Salin package.json dan jalankan npm ci sebelum COPY . . agar layer dependensi ter-cache."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Dockerfile Dasar), perintah atau konsep yang berfungsi untuk menentukan base image awal sebagai fondasi lapisan image adalah",
            "options": [
              "Distroless / Alpine",
              "DOCKER_BUILDKIT=1",
              "FROM",
              "profiles:"
            ],
            "a": 2,
            "explain": "FROM digunakan untuk menentukan base image awal sebagai fondasi lapisan image."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Dockerfile Dasar), perintah atau konsep yang berfungsi untuk menetapkan direktori kerja aktif untuk instruksi berikutnya adalah",
            "options": [
              "top-level volumes:",
              "Semantic Tag (v1.2.0)",
              "docker events",
              "WORKDIR"
            ],
            "a": 3,
            "explain": "WORKDIR digunakan untuk menetapkan direktori kerja aktif untuk instruksi berikutnya."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Dockerfile Dasar), perintah atau konsep yang berfungsi untuk menyalin berkas dari host lokal ke dalam sistem file image adalah",
            "options": [
              "COPY",
              "docker cp",
              "USER non-root",
              "Manifest List"
            ],
            "a": 0,
            "explain": "COPY digunakan untuk menyalin berkas dari host lokal ke dalam sistem file image."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Dockerfile Dasar), perintah atau konsep yang berfungsi untuk mengeksekusi perintah shell saat proses build image berlangsung adalah",
            "options": [
              "--platform",
              "RUN",
              "cAdvisor / Prometheus",
              "RUN --mount=type=secret"
            ],
            "a": 1,
            "explain": "RUN digunakan untuk mengeksekusi perintah shell saat proses build image berlangsung."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Dockerfile Dasar), perintah atau konsep yang berfungsi untuk menentukan perintah default saat container mulai dijalankan adalah",
            "options": [
              "Reverse Proxy (Traefik/Nginx)",
              "Git SHA Tagging",
              "CMD",
              "OCI Standard"
            ],
            "a": 2,
            "explain": "CMD digunakan untuk menentukan perintah default saat container mulai dijalankan."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat menentukan base image awal sebagai fondasi lapisan image:",
            "code": "___ node:20-alpine\nWORKDIR /app",
            "accept": [
              "FROM"
            ],
            "explain": "Gunakan FROM untuk menentukan base image awal sebagai fondasi lapisan image."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat menetapkan direktori kerja aktif untuk instruksi berikutnya:",
            "code": "FROM node:20-alpine\n___ /app",
            "accept": [
              "WORKDIR"
            ],
            "explain": "Gunakan WORKDIR untuk menetapkan direktori kerja aktif untuk instruksi berikutnya."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat menyalin berkas dari host lokal ke dalam sistem file image:",
            "code": "___ package*.json ./",
            "accept": [
              "COPY"
            ],
            "explain": "Gunakan COPY untuk menyalin berkas dari host lokal ke dalam sistem file image."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat mengeksekusi perintah shell saat proses build image berlangsung:",
            "code": "___ npm ci --omit=dev",
            "accept": [
              "RUN"
            ],
            "explain": "Gunakan RUN untuk mengeksekusi perintah shell saat proses build image berlangsung."
          }
        ]
      },
      {
        "id": "docker-4",
        "level": "Dasar",
        "title": "Build Image & Tagging",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Docker (Build Image & Tagging), perintah atau konsep yang berfungsi untuk membangun image dari Dockerfile sambil memberi nama dan tag adalah",
            "options": [
              "deploy.resources.limits",
              "docker build -t",
              "docker buildx build",
              "stdout & stderr"
            ],
            "a": 1,
            "explain": "docker build -t digunakan untuk membangun image dari Dockerfile sambil memberi nama dan tag."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Build Image & Tagging), perintah atau konsep yang berfungsi untuk mengecualikan folder seperti node_modules dari build context adalah",
            "options": [
              "fluentd / loki driver",
              "docker network inspect",
              ".dockerignore",
              "Registry Cache (--cache-from)"
            ],
            "a": 2,
            "explain": ".dockerignore digunakan untuk mengecualikan folder seperti node_modules dari build context."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Build Image & Tagging), perintah atau konsep yang berfungsi untuk memberi alias nama repositori atau versi baru pada image lokal adalah",
            "options": [
              "seccomp profile",
              "Replica Set / Scale",
              "Zombie Process",
              "docker tag"
            ],
            "a": 3,
            "explain": "docker tag digunakan untuk memberi alias nama repositori atau versi baru pada image lokal."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Build Image & Tagging), perintah atau konsep yang berfungsi untuk menghapus image lokal yang tidak lagi dipakai container adalah",
            "options": [
              "docker rmi",
              "stop_grace_period",
              "Writable Container Layer",
              "Init Container"
            ],
            "a": 0,
            "explain": "docker rmi digunakan untuk menghapus image lokal yang tidak lagi dipakai container."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Build Image & Tagging), perintah atau konsep yang berfungsi untuk memaksa Docker membangun ulang semua layer tanpa cache lama adalah",
            "options": [
              "Sidecar Pattern",
              "--no-cache",
              "Exec Form CMD + --init",
              "docker run -d"
            ],
            "a": 1,
            "explain": "--no-cache digunakan untuk memaksa Docker membangun ulang semua layer tanpa cache lama."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat membangun image dari Dockerfile sambil memberi nama dan tag:",
            "code": "docker build ___ api:1.0 .",
            "accept": [
              "-t",
              "--tag"
            ],
            "explain": "Gunakan -t untuk membangun image dari Dockerfile sambil memberi nama dan tag."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat mengecualikan folder seperti node_modules dari build context:",
            "code": "# Abaikan file sensitif di .dockerignore\nnode_modules\n___",
            "accept": [
              ".env"
            ],
            "explain": "Gunakan .env untuk mengecualikan folder seperti node_modules dari build context."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat memberi alias nama repositori atau versi baru pada image lokal:",
            "code": "docker ___ api:1.0 user/api:1.0",
            "accept": [
              "tag"
            ],
            "explain": "Gunakan tag untuk memberi alias nama repositori atau versi baru pada image lokal."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat menghapus image lokal yang tidak lagi dipakai container:",
            "code": "docker ___ api:1.0",
            "accept": [
              "rmi"
            ],
            "explain": "Gunakan rmi untuk menghapus image lokal yang tidak lagi dipakai container."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `--no-cache` pada topik Build Image & Tagging di Docker?",
            "options": [
              "menghubungkan berkas .env ke layanan tertentu di dalam compose.yaml",
              "memaksa Docker membangun ulang semua layer tanpa cache lama",
              "registri container milik GitHub yang terintegrasi erat dengan GitHub Actions",
              "membatasi jatah core CPU maksimum agar satu container tidak memonopoli host"
            ],
            "a": 1,
            "explain": "--no-cache berperan untuk memaksa Docker membangun ulang semua layer tanpa cache lama."
          }
        ]
      },
      {
        "id": "docker-5",
        "level": "Dasar",
        "title": "Port Mapping & Expose",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Docker (Port Mapping & Expose), perintah atau konsep yang berfungsi untuk memetakan port 8080 di host menuju port 80 di dalam container adalah",
            "options": [
              "-p 8080:80",
              "Rolling Update",
              "SIGTERM",
              "Read-Only Base Layer"
            ],
            "a": 0,
            "explain": "-p 8080:80 digunakan untuk memetakan port 8080 di host menuju port 80 di dalam container."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Port Mapping & Expose), perintah atau konsep yang berfungsi untuk mendokumentasikan port jaringan yang didengarkan aplikasi di Dockerfile adalah",
            "options": [
              "Layer Squashing",
              "EXPOSE",
              "COPY --chown",
              "Named Volume + Healthcheck"
            ],
            "a": 1,
            "explain": "EXPOSE digunakan untuk mendokumentasikan port jaringan yang didengarkan aplikasi di Dockerfile."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Port Mapping & Expose), perintah atau konsep yang berfungsi untuk alamat bind agar server di dalam container bisa diakses dari luar container adalah",
            "options": [
              "Multi-Stage + Non-Root",
              "Docker Hub",
              "0.0.0.0",
              "FROM"
            ],
            "a": 2,
            "explain": "0.0.0.0 digunakan untuk alamat bind agar server di dalam container bisa diakses dari luar container."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Port Mapping & Expose), perintah atau konsep yang berfungsi untuk melihat pemetaan port aktif pada container yang sedang berjalan adalah",
            "options": [
              "--rm",
              ".dockerignore",
              "Named Volume",
              "docker port"
            ],
            "a": 3,
            "explain": "docker port digunakan untuk melihat pemetaan port aktif pada container yang sedang berjalan."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Port Mapping & Expose), perintah atau konsep yang berfungsi untuk membatasi akses port hanya dari localhost host demi keamanan adalah",
            "options": [
              "127.0.0.1:8080:80",
              "0.0.0.0",
              "docker top",
              "ARG"
            ],
            "a": 0,
            "explain": "127.0.0.1:8080:80 digunakan untuk membatasi akses port hanya dari localhost host demi keamanan."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat memetakan port 8080 di host menuju port 80 di dalam container:",
            "code": "docker run -d ___ 8080:80 nginx",
            "accept": [
              "-p",
              "--publish"
            ],
            "explain": "Gunakan -p untuk memetakan port 8080 di host menuju port 80 di dalam container."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat mendokumentasikan port jaringan yang didengarkan aplikasi di Dockerfile:",
            "code": "___ 3000",
            "accept": [
              "EXPOSE"
            ],
            "explain": "Gunakan EXPOSE untuk mendokumentasikan port jaringan yang didengarkan aplikasi di Dockerfile."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `0.0.0.0` pada topik Port Mapping & Expose di Docker?",
            "options": [
              "penandaan versi eksplisit yang lebih aman dan dapat direproduksi dibanding tag latest",
              "memantau aliran kejadian siklus hidup daemon Docker secara real-time",
              "alamat bind agar server di dalam container bisa diakses dari luar container",
              "memasang sistem file root container dalam mode baca-saja untuk mencegah modifikasi berbahaya"
            ],
            "a": 2,
            "explain": "0.0.0.0 berperan untuk alamat bind agar server di dalam container bisa diakses dari luar container."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat melihat pemetaan port aktif pada container yang sedang berjalan:",
            "code": "docker ___ web-app",
            "accept": [
              "port"
            ],
            "explain": "Gunakan port untuk melihat pemetaan port aktif pada container yang sedang berjalan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `127.0.0.1:8080:80` pada topik Port Mapping & Expose di Docker?",
            "options": [
              "membatasi akses port hanya dari localhost host demi keamanan",
              "mengumpulkan metrik performa container untuk dashboard pemantauan produksi",
              "menyediakan token privat sementara saat build tanpa meninggalkan jejak di layer image",
              "menjalankan daemon Docker terisolasi di dalam job runner CI untuk build image"
            ],
            "a": 0,
            "explain": "127.0.0.1:8080:80 berperan untuk membatasi akses port hanya dari localhost host demi keamanan."
          }
        ]
      },
      {
        "id": "docker-6",
        "level": "Dasar",
        "title": "Exec, Logs & Inspeksi Container",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Docker (Exec, Logs & Inspeksi Container), perintah atau konsep yang berfungsi untuk membuka sesi shell interaktif di dalam container yang sedang berjalan adalah",
            "options": [
              "Image",
              "docker rm",
              "docker build -t",
              "docker exec -it"
            ],
            "a": 3,
            "explain": "docker exec -it digunakan untuk membuka sesi shell interaktif di dalam container yang sedang berjalan."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Exec, Logs & Inspeksi Container), perintah atau konsep yang berfungsi untuk memantau keluaran stdout/stderr container secara real-time adalah",
            "options": [
              "docker logs -f",
              "CMD",
              "EXPOSE",
              "docker stats"
            ],
            "a": 0,
            "explain": "docker logs -f digunakan untuk memantau keluaran stdout/stderr container secara real-time."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Exec, Logs & Inspeksi Container), perintah atau konsep yang berfungsi untuk menampilkan metadata lengkap konfigurasi JSON container atau image adalah",
            "options": [
              "docker volume ls",
              "docker inspect",
              "DNS internal Docker",
              "docker builder prune"
            ],
            "a": 1,
            "explain": "docker inspect digunakan untuk menampilkan metadata lengkap konfigurasi JSON container atau image."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Exec, Logs & Inspeksi Container), perintah atau konsep yang berfungsi untuk memantau penggunaan CPU, RAM, dan jaringan container secara langsung adalah",
            "options": [
              "bridge network",
              "docker system df",
              "docker stats",
              "docker compose logs -f"
            ],
            "a": 2,
            "explain": "docker stats digunakan untuk memantau penggunaan CPU, RAM, dan jaringan container secara langsung."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Exec, Logs & Inspeksi Container), perintah atau konsep yang berfungsi untuk menampilkan daftar proses yang sedang berjalan di dalam container adalah",
            "options": [
              "docker compose down",
              "FROM ... AS builder",
              "RUN --mount=type=cache",
              "docker top"
            ],
            "a": 3,
            "explain": "docker top digunakan untuk menampilkan daftar proses yang sedang berjalan di dalam container."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat membuka sesi shell interaktif di dalam container yang sedang berjalan:",
            "code": "docker ___ -it web-app sh",
            "accept": [
              "exec"
            ],
            "explain": "Gunakan exec untuk membuka sesi shell interaktif di dalam container yang sedang berjalan."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat memantau keluaran stdout/stderr container secara real-time:",
            "code": "docker ___ -f web-app",
            "accept": [
              "logs"
            ],
            "explain": "Gunakan logs untuk memantau keluaran stdout/stderr container secara real-time."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat menampilkan metadata lengkap konfigurasi JSON container atau image:",
            "code": "docker ___ web-app",
            "accept": [
              "inspect"
            ],
            "explain": "Gunakan inspect untuk menampilkan metadata lengkap konfigurasi JSON container atau image."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat memantau penggunaan CPU, RAM, dan jaringan container secara langsung:",
            "code": "docker ___",
            "accept": [
              "stats"
            ],
            "explain": "Gunakan stats untuk memantau penggunaan CPU, RAM, dan jaringan container secara langsung."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `docker top` pada topik Exec, Logs & Inspeksi Container di Docker?",
            "options": [
              "lapisan tipis paling atas tempat perubahan berkas sementara container disimpan",
              "container tugas singkat yang menjalankan migrasi database sebelum aplikasi utama menyala",
              "mempercepat instalasi dependensi di CI/CD tanpa membengkakkan ukuran image akhir",
              "menampilkan daftar proses yang sedang berjalan di dalam container"
            ],
            "a": 3,
            "explain": "docker top berperan untuk menampilkan daftar proses yang sedang berjalan di dalam container."
          }
        ]
      },
      {
        "id": "docker-7",
        "level": "Dasar",
        "title": "Volume & Persistensi Data",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Docker (Volume & Persistensi Data), perintah atau konsep yang berfungsi untuk penyimpanan persisten yang dikelola langsung oleh Docker agar data tidak hilang adalah",
            "options": [
              "-v pgdata:/var/lib/postgresql/data",
              "--build-arg",
              "Named Volume",
              "Dangling Image"
            ],
            "a": 2,
            "explain": "Named Volume digunakan untuk penyimpanan persisten yang dikelola langsung oleh Docker agar data tidak hilang."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Volume & Persistensi Data), perintah atau konsep yang berfungsi untuk menghubungkan folder lokal host langsung ke container untuk live reload adalah",
            "options": [
              "docker system prune",
              "docker compose up -d",
              "start_period",
              "Bind Mount"
            ],
            "a": 3,
            "explain": "Bind Mount digunakan untuk menghubungkan folder lokal host langsung ke container untuk live reload."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Volume & Persistensi Data), perintah atau konsep yang berfungsi untuk memasang volume bernama ke direktori data database di container adalah",
            "options": [
              "-v pgdata:/var/lib/postgresql/data",
              "restart: unless-stopped",
              "Build Context",
              "Shell Form"
            ],
            "a": 0,
            "explain": "-v pgdata:/var/lib/postgresql/data digunakan untuk memasang volume bernama ke direktori data database di container."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Volume & Persistensi Data), perintah atau konsep yang berfungsi untuk menyimpan data sementara hanya di memori RAM host tanpa menulis ke disk adalah",
            "options": [
              "Exec Form [\"cmd\", \"arg\"]",
              "tmpfs mount",
              "compose.override.yaml",
              "Exit Code 137"
            ],
            "a": 1,
            "explain": "tmpfs mount digunakan untuk menyimpan data sementara hanya di memori RAM host tanpa menulis ke disk."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Volume & Persistensi Data), perintah atau konsep yang berfungsi untuk mendaftar seluruh volume yang tersimpan di host Docker adalah",
            "options": [
              "GHCR (ghcr.io)",
              "--cpus",
              "docker volume ls",
              "Docker Secrets"
            ],
            "a": 2,
            "explain": "docker volume ls digunakan untuk mendaftar seluruh volume yang tersimpan di host Docker."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat penyimpanan persisten yang dikelola langsung oleh Docker agar data tidak hilang:",
            "code": "docker volume ___ pgdata",
            "accept": [
              "create"
            ],
            "explain": "Gunakan create untuk penyimpanan persisten yang dikelola langsung oleh Docker agar data tidak hilang."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat menghubungkan folder lokal host langsung ke container untuk live reload:",
            "code": "docker run -v $(pwd):/app ___",
            "accept": [
              "node:20-alpine"
            ],
            "explain": "Gunakan node:20-alpine untuk menghubungkan folder lokal host langsung ke container untuk live reload."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat memasang volume bernama ke direktori data database di container:",
            "code": "docker run ___ pgdata:/data app",
            "accept": [
              "-v",
              "--volume"
            ],
            "explain": "Gunakan -v untuk memasang volume bernama ke direktori data database di container."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `tmpfs mount` pada topik Volume & Persistensi Data di Docker?",
            "options": [
              "daemon latar belakang yang membangun dan menjalankan container",
              "menyimpan data sementara hanya di memori RAM host tanpa menulis ke disk",
              "menghapus container otomatis segera setelah prosesnya selesai",
              "mengecualikan folder seperti node_modules dari build context"
            ],
            "a": 1,
            "explain": "tmpfs mount berperan untuk menyimpan data sementara hanya di memori RAM host tanpa menulis ke disk."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat mendaftar seluruh volume yang tersimpan di host Docker:",
            "code": "docker ___ ls",
            "accept": [
              "volume"
            ],
            "explain": "Gunakan volume untuk mendaftar seluruh volume yang tersimpan di host Docker."
          }
        ]
      },
      {
        "id": "docker-8",
        "level": "Dasar",
        "title": "Environment Variables & ARG",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Docker (Environment Variables & ARG), perintah atau konsep yang berfungsi untuk menetapkan variabel lingkungan yang tersedia saat build maupun runtime adalah",
            "options": [
              "Image Size Reduction",
              "ENV",
              "ENTRYPOINT",
              "env_file:"
            ],
            "a": 1,
            "explain": "ENV digunakan untuk menetapkan variabel lingkungan yang tersedia saat build maupun runtime."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Environment Variables & ARG), perintah atau konsep yang berfungsi untuk mendefinisikan variabel argumen yang hanya berlaku saat proses docker build adalah",
            "options": [
              "profiles:",
              "Image Digest (sha256)",
              "ARG",
              "--memory / -m"
            ],
            "a": 2,
            "explain": "ARG digunakan untuk mendefinisikan variabel argumen yang hanya berlaku saat proses docker build."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Environment Variables & ARG), perintah atau konsep yang berfungsi untuk memuat banyak variabel lingkungan sekaligus dari berkas .env saat run adalah",
            "options": [
              "docker events",
              "--read-only",
              "QEMU Emulation",
              "--env-file"
            ],
            "a": 3,
            "explain": "--env-file digunakan untuk memuat banyak variabel lingkungan sekaligus dari berkas .env saat run."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Environment Variables & ARG), perintah atau konsep yang berfungsi untuk menyuntikkan satu variabel lingkungan langsung lewat CLI saat run adalah",
            "options": [
              "-e KEY=VAL",
              "Manifest List",
              "docker logs --tail",
              "--mount=type=ssh"
            ],
            "a": 0,
            "explain": "-e KEY=VAL digunakan untuk menyuntikkan satu variabel lingkungan langsung lewat CLI saat run."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Environment Variables & ARG), perintah atau konsep yang berfungsi untuk mengirim nilai untuk instruksi ARG saat menjalankan perintah docker build adalah",
            "options": [
              "RUN --mount=type=secret",
              "--build-arg",
              "Docker-in-Docker (DinD)",
              "Zero-Downtime Deployment"
            ],
            "a": 1,
            "explain": "--build-arg digunakan untuk mengirim nilai untuk instruksi ARG saat menjalankan perintah docker build."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat menetapkan variabel lingkungan yang tersedia saat build maupun runtime:",
            "code": "___ NODE_ENV=production",
            "accept": [
              "ENV"
            ],
            "explain": "Gunakan ENV untuk menetapkan variabel lingkungan yang tersedia saat build maupun runtime."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat mendefinisikan variabel argumen yang hanya berlaku saat proses docker build:",
            "code": "___ APP_VERSION=1.0.0",
            "accept": [
              "ARG"
            ],
            "explain": "Gunakan ARG untuk mendefinisikan variabel argumen yang hanya berlaku saat proses docker build."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat memuat banyak variabel lingkungan sekaligus dari berkas .env saat run:",
            "code": "docker run ___ .env myapp",
            "accept": [
              "--env-file"
            ],
            "explain": "Gunakan --env-file untuk memuat banyak variabel lingkungan sekaligus dari berkas .env saat run."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat menyuntikkan satu variabel lingkungan langsung lewat CLI saat run:",
            "code": "docker run ___ PORT=4000 myapp",
            "accept": [
              "-e",
              "--env"
            ],
            "explain": "Gunakan -e untuk menyuntikkan satu variabel lingkungan langsung lewat CLI saat run."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `--build-arg` pada topik Environment Variables & ARG di Docker?",
            "options": [
              "image tanpa tag (<none>) sisa hasil rebuild yang memakan ruang disk",
              "mengirim nilai untuk instruksi ARG saat menjalankan perintah docker build",
              "menghentikan dan menghapus container serta jaringan buatan Compose",
              "memberi nama tahap build agar artefak kompilasi bisa disalin ke tahap akhir"
            ],
            "a": 1,
            "explain": "--build-arg berperan untuk mengirim nilai untuk instruksi ARG saat menjalankan perintah docker build."
          }
        ]
      },
      {
        "id": "docker-9",
        "level": "Dasar",
        "title": "Docker Networking Dasar",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Docker (Docker Networking Dasar), perintah atau konsep yang berfungsi untuk jaringan default yang menghubungkan container di host yang sama adalah",
            "options": [
              "bridge network",
              "--pids-limit",
              "--platform",
              "cAdvisor / Prometheus"
            ],
            "a": 0,
            "explain": "bridge network digunakan untuk jaringan default yang menghubungkan container di host yang sama."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Docker Networking Dasar), perintah atau konsep yang berfungsi untuk mengizinkan container saling memanggil memakai nama layanan pada custom bridge adalah",
            "options": [
              "stdout & stderr",
              "DNS internal Docker",
              "Reverse Proxy (Traefik/Nginx)",
              "Git SHA Tagging"
            ],
            "a": 1,
            "explain": "DNS internal Docker digunakan untuk mengizinkan container saling memanggil memakai nama layanan pada custom bridge."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Docker Networking Dasar), perintah atau konsep yang berfungsi untuk berbagi stack jaringan host langsung tanpa isolasi NAT port adalah",
            "options": [
              "Registry Cache (--cache-from)",
              "Service Discovery",
              "--network host",
              "Connection Draining"
            ],
            "a": 2,
            "explain": "--network host digunakan untuk berbagi stack jaringan host langsung tanpa isolasi NAT port."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Docker Networking Dasar), perintah atau konsep yang berfungsi untuk mematikan seluruh antarmuka jaringan container demi isolasi penuh adalah",
            "options": [
              "Zombie Process",
              "Scratch Image",
              "12-Factor App",
              "--network none"
            ],
            "a": 3,
            "explain": "--network none digunakan untuk mematikan seluruh antarmuka jaringan container demi isolasi penuh."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Docker Networking Dasar), perintah atau konsep yang berfungsi untuk menampilkan daftar seluruh jaringan yang terdaftar di Docker adalah",
            "options": [
              "docker network ls",
              "Init Container",
              "BuildKit Cache Mount",
              "docker ps -a"
            ],
            "a": 0,
            "explain": "docker network ls digunakan untuk menampilkan daftar seluruh jaringan yang terdaftar di Docker."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat jaringan default yang menghubungkan container di host yang sama:",
            "code": "docker network ___ app-net",
            "accept": [
              "create"
            ],
            "explain": "Gunakan create untuk jaringan default yang menghubungkan container di host yang sama."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `DNS internal Docker` pada topik Docker Networking Dasar di Docker?",
            "options": [
              "menyuntikkan satu variabel lingkungan langsung lewat CLI saat run",
              "mengizinkan container saling memanggil memakai nama layanan pada custom bridge",
              "menghapus container mati, jaringan tak terpakai, dan dangling image sekaligus",
              "membangun dan menjalankan seluruh layanan Compose di latar belakang"
            ],
            "a": 1,
            "explain": "DNS internal Docker berperan untuk mengizinkan container saling memanggil memakai nama layanan pada custom bridge."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `--network host` pada topik Docker Networking Dasar di Docker?",
            "options": [
              "bagian utama di compose.yaml yang mendaftar tiap container layanan",
              "menghidupkan ulang container otomatis bila crash kecuali dihentikan manual",
              "berbagi stack jaringan host langsung tanpa isolasi NAT port",
              "direktori berkas yang dikirim CLI ke Docker daemon saat proses build dimulai"
            ],
            "a": 2,
            "explain": "--network host berperan untuk berbagi stack jaringan host langsung tanpa isolasi NAT port."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `--network none` pada topik Docker Networking Dasar di Docker?",
            "options": [
              "memilih tahap build tertentu pada multi-stage Dockerfile saat menjalankan docker build",
              "menjalankan proses langsung sebagai PID 1 tanpa shell perantara agar sinyal diteruskan",
              "berkas tambahan yang otomatis digabungkan Compose untuk setelan lokal pengembangan",
              "mematikan seluruh antarmuka jaringan container demi isolasi penuh"
            ],
            "a": 3,
            "explain": "--network none berperan untuk mematikan seluruh antarmuka jaringan container demi isolasi penuh."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat menampilkan daftar seluruh jaringan yang terdaftar di Docker:",
            "code": "docker ___ ls",
            "accept": [
              "network"
            ],
            "explain": "Gunakan network untuk menampilkan daftar seluruh jaringan yang terdaftar di Docker."
          }
        ]
      },
      {
        "id": "docker-10",
        "level": "Dasar",
        "title": "Membersihkan Resource (Prune)",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Docker (Membersihkan Resource (Prune)), perintah atau konsep yang berfungsi untuk menghapus container mati, jaringan tak terpakai, dan dangling image sekaligus adalah",
            "options": [
              "Container Orchestrator",
              "stop_grace_period",
              "Writable Container Layer",
              "docker system prune"
            ],
            "a": 3,
            "explain": "docker system prune digunakan untuk menghapus container mati, jaringan tak terpakai, dan dangling image sekaligus."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Membersihkan Resource (Prune)), perintah atau konsep yang berfungsi untuk image tanpa tag (<none>) sisa hasil rebuild yang memakan ruang disk adalah",
            "options": [
              "Dangling Image",
              "Read-Only Base Layer",
              "Sidecar Pattern",
              "Exec Form CMD + --init"
            ],
            "a": 0,
            "explain": "Dangling Image digunakan untuk image tanpa tag (<none>) sisa hasil rebuild yang memakan ruang disk."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Membersihkan Resource (Prune)), perintah atau konsep yang berfungsi untuk melihat rincian penggunaan ruang disk oleh image, container, dan volume adalah",
            "options": [
              "Named Volume + Healthcheck",
              "docker system df",
              "Virtual Machine",
              "WORKDIR"
            ],
            "a": 1,
            "explain": "docker system df digunakan untuk melihat rincian penggunaan ruang disk oleh image, container, dan volume."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Membersihkan Resource (Prune)), perintah atau konsep yang berfungsi untuk membersihkan cache build BuildKit yang menumpuk di disk adalah",
            "options": [
              "FROM",
              "docker tag",
              "docker builder prune",
              "127.0.0.1:8080:80"
            ],
            "a": 2,
            "explain": "docker builder prune digunakan untuk membersihkan cache build BuildKit yang menumpuk di disk."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Membersihkan Resource (Prune)), perintah atau konsep yang berfungsi untuk menghapus semua container berstatus exited secara massal adalah",
            "options": [
              "docker port",
              "Named Volume",
              "--env-file",
              "docker container prune"
            ],
            "a": 3,
            "explain": "docker container prune digunakan untuk menghapus semua container berstatus exited secara massal."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat menghapus container mati, jaringan tak terpakai, dan dangling image sekaligus:",
            "code": "docker system ___",
            "accept": [
              "prune"
            ],
            "explain": "Gunakan prune untuk menghapus container mati, jaringan tak terpakai, dan dangling image sekaligus."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Dangling Image` pada topik Membersihkan Resource (Prune) di Docker?",
            "options": [
              "image tanpa tag (<none>) sisa hasil rebuild yang memakan ruang disk",
              "mengaktifkan mesin build modern dengan eksekusi paralel dan cache mount",
              "mengaktifkan layanan opsional (seperti adminer/debug) hanya saat diminta",
              "sidik jari kriptografis imutabel yang menjamin isi image persis sama di setiap deploy"
            ],
            "a": 0,
            "explain": "Dangling Image berperan untuk image tanpa tag (<none>) sisa hasil rebuild yang memakan ruang disk."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat melihat rincian penggunaan ruang disk oleh image, container, dan volume:",
            "code": "docker system ___",
            "accept": [
              "df"
            ],
            "explain": "Gunakan df untuk melihat rincian penggunaan ruang disk oleh image, container, dan volume."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat membersihkan cache build BuildKit yang menumpuk di disk:",
            "code": "docker builder ___",
            "accept": [
              "prune"
            ],
            "explain": "Gunakan prune untuk membersihkan cache build BuildKit yang menumpuk di disk."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `docker container prune` pada topik Membersihkan Resource (Prune) di Docker?",
            "options": [
              "mengumpulkan metrik performa container untuk dashboard pemantauan produksi",
              "menyediakan token privat sementara saat build tanpa meninggalkan jejak di layer image",
              "menjalankan daemon Docker terisolasi di dalam job runner CI untuk build image",
              "menghapus semua container berstatus exited secara massal"
            ],
            "a": 3,
            "explain": "docker container prune berperan untuk menghapus semua container berstatus exited secara massal."
          }
        ]
      },
      {
        "id": "docker-11",
        "level": "Menengah",
        "title": "Docker Compose Dasar",
        "exercises": [
          {
            "type": "arrange",
            "q": "Susun struktur minimal berkas compose.yaml:",
            "blocks": [
              "services:",
              "  api:",
              "    build: .",
              "    ports:",
              "      - \"3000:3000\""
            ],
            "explain": "Layanan dideklarasikan di bawah kunci services dengan konfigurasi build dan pemetaan port."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Docker Compose Dasar), perintah atau konsep yang berfungsi untuk berkas deklaratif YAML untuk mendefinisikan aplikasi multi-container adalah",
            "options": [
              "Docker Engine",
              "--rm",
              "compose.yaml",
              ".dockerignore"
            ],
            "a": 2,
            "explain": "compose.yaml digunakan untuk berkas deklaratif YAML untuk mendefinisikan aplikasi multi-container."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Docker Compose Dasar), perintah atau konsep yang berfungsi untuk bagian utama di compose.yaml yang mendaftar tiap container layanan adalah",
            "options": [
              "docker build -t",
              "0.0.0.0",
              "docker top",
              "services:"
            ],
            "a": 3,
            "explain": "services: digunakan untuk bagian utama di compose.yaml yang mendaftar tiap container layanan."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Docker Compose Dasar), perintah atau konsep yang berfungsi untuk membangun dan menjalankan seluruh layanan Compose di latar belakang adalah",
            "options": [
              "docker compose up -d",
              "docker stats",
              "ENV",
              "--network host"
            ],
            "a": 0,
            "explain": "docker compose up -d digunakan untuk membangun dan menjalankan seluruh layanan Compose di latar belakang."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Docker Compose Dasar), perintah atau konsep yang berfungsi untuk menghentikan dan menghapus container serta jaringan buatan Compose adalah",
            "options": [
              "DNS internal Docker",
              "docker compose down",
              "docker builder prune",
              "HEALTHCHECK"
            ],
            "a": 1,
            "explain": "docker compose down digunakan untuk menghentikan dan menghapus container serta jaringan buatan Compose."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Docker Compose Dasar), perintah atau konsep yang berfungsi untuk menggabungkan dan memantau log dari semua layanan Compose sekaligus adalah",
            "options": [
              "COPY --from=builder",
              "Gabung perintah RUN &&",
              "docker compose logs -f",
              "top-level volumes:"
            ],
            "a": 2,
            "explain": "docker compose logs -f digunakan untuk menggabungkan dan memantau log dari semua layanan Compose sekaligus."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat berkas deklaratif YAML untuk mendefinisikan aplikasi multi-container:",
            "code": "docker ___ up -d",
            "accept": [
              "compose"
            ],
            "explain": "Gunakan compose untuk berkas deklaratif YAML untuk mendefinisikan aplikasi multi-container."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat bagian utama di compose.yaml yang mendaftar tiap container layanan:",
            "code": "___:\n  web:\n    image: nginx:alpine",
            "accept": [
              "services"
            ],
            "explain": "Gunakan services untuk bagian utama di compose.yaml yang mendaftar tiap container layanan."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat membangun dan menjalankan seluruh layanan Compose di latar belakang:",
            "code": "docker compose ___ -d",
            "accept": [
              "up"
            ],
            "explain": "Gunakan up untuk membangun dan menjalankan seluruh layanan Compose di latar belakang."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat menghentikan dan menghapus container serta jaringan buatan Compose:",
            "code": "docker compose ___",
            "accept": [
              "down"
            ],
            "explain": "Gunakan down untuk menghentikan dan menghapus container serta jaringan buatan Compose."
          }
        ]
      },
      {
        "id": "docker-12",
        "level": "Menengah",
        "title": "Depends On & Healthcheck",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Docker (Depends On & Healthcheck), perintah atau konsep yang berfungsi untuk memeriksa secara berkala apakah proses aplikasi di dalam container benar-benar sehat adalah",
            "options": [
              "tmpfs mount",
              "HEALTHCHECK",
              "bridge network",
              "docker system df"
            ],
            "a": 1,
            "explain": "HEALTHCHECK digunakan untuk memeriksa secara berkala apakah proses aplikasi di dalam container benar-benar sehat."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Depends On & Healthcheck), perintah atau konsep yang berfungsi untuk mengatur urutan start antar layanan di Docker Compose adalah",
            "options": [
              "Dangling Image",
              "docker compose down",
              "depends_on",
              "FROM ... AS builder"
            ],
            "a": 2,
            "explain": "depends_on digunakan untuk mengatur urutan start antar layanan di Docker Compose."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Depends On & Healthcheck), perintah atau konsep yang berfungsi untuk kondisi Compose agar layanan menunggu database lolos healthcheck dulu adalah",
            "options": [
              "start_period",
              "Copy-on-Write",
              "PID 1 Signal Handling",
              "service_healthy"
            ],
            "a": 3,
            "explain": "service_healthy digunakan untuk kondisi Compose agar layanan menunggu database lolos healthcheck dulu."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Depends On & Healthcheck), perintah atau konsep yang berfungsi untuk menghidupkan ulang container otomatis bila crash kecuali dihentikan manual adalah",
            "options": [
              "restart: unless-stopped",
              "Shell Form",
              "internal: true",
              "Exit Code 1"
            ],
            "a": 0,
            "explain": "restart: unless-stopped digunakan untuk menghidupkan ulang container otomatis bila crash kecuali dihentikan manual."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Depends On & Healthcheck), perintah atau konsep yang berfungsi untuk waktu tenggang inisialisasi sebelum kegagalan healthcheck mulai dihitung adalah",
            "options": [
              "Exit Code 137",
              "start_period",
              "OOM Killer",
              "--cap-drop=ALL"
            ],
            "a": 1,
            "explain": "start_period digunakan untuk waktu tenggang inisialisasi sebelum kegagalan healthcheck mulai dihitung."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat memeriksa secara berkala apakah proses aplikasi di dalam container benar-benar sehat:",
            "code": "___ --interval=30s CMD curl -f http://localhost/health || exit 1",
            "accept": [
              "HEALTHCHECK"
            ],
            "explain": "Gunakan HEALTHCHECK untuk memeriksa secara berkala apakah proses aplikasi di dalam container benar-benar sehat."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat mengatur urutan start antar layanan di Docker Compose:",
            "code": "___:\n  db:\n    condition: service_healthy",
            "accept": [
              "depends_on"
            ],
            "explain": "Gunakan depends_on untuk mengatur urutan start antar layanan di Docker Compose."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `service_healthy` pada topik Depends On & Healthcheck di Docker?",
            "options": [
              "mengatur kepemilikan file langsung saat menyalin tanpa membuat layer chmod tambahan",
              "menjaga keamanan data database sekaligus memastikan layanan siap menerima trafik",
              "registri publik default untuk mengunduh dan berbagi image",
              "kondisi Compose agar layanan menunggu database lolos healthcheck dulu"
            ],
            "a": 3,
            "explain": "service_healthy berperan untuk kondisi Compose agar layanan menunggu database lolos healthcheck dulu."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `restart: unless-stopped` pada topik Depends On & Healthcheck di Docker?",
            "options": [
              "menghidupkan ulang container otomatis bila crash kecuali dihentikan manual",
              "daemon latar belakang yang membangun dan menjalankan container",
              "menghapus container otomatis segera setelah prosesnya selesai",
              "mengecualikan folder seperti node_modules dari build context"
            ],
            "a": 0,
            "explain": "restart: unless-stopped berperan untuk menghidupkan ulang container otomatis bila crash kecuali dihentikan manual."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `start_period` pada topik Depends On & Healthcheck di Docker?",
            "options": [
              "membangun image dari Dockerfile sambil memberi nama dan tag",
              "waktu tenggang inisialisasi sebelum kegagalan healthcheck mulai dihitung",
              "alamat bind agar server di dalam container bisa diakses dari luar container",
              "menampilkan daftar proses yang sedang berjalan di dalam container"
            ],
            "a": 1,
            "explain": "start_period berperan untuk waktu tenggang inisialisasi sebelum kegagalan healthcheck mulai dihitung."
          }
        ]
      },
      {
        "id": "docker-13",
        "level": "Menengah",
        "title": "Multi-Stage Build",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Docker (Multi-Stage Build), perintah atau konsep yang berfungsi untuk memberi nama tahap build agar artefak kompilasi bisa disalin ke tahap akhir adalah",
            "options": [
              "FROM ... AS builder",
              "--target",
              "Exec Form [\"cmd\", \"arg\"]",
              "compose.override.yaml"
            ],
            "a": 0,
            "explain": "FROM ... AS builder digunakan untuk memberi nama tahap build agar artefak kompilasi bisa disalin ke tahap akhir."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Multi-Stage Build), perintah atau konsep yang berfungsi untuk menyalin hanya hasil build bersih dari tahap sebelumnya ke image produksi adalah",
            "options": [
              "env_file:",
              "COPY --from=builder",
              "GHCR (ghcr.io)",
              "--cpus"
            ],
            "a": 1,
            "explain": "COPY --from=builder digunakan untuk menyalin hanya hasil build bersih dari tahap sebelumnya ke image produksi."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Multi-Stage Build), perintah atau konsep yang berfungsi untuk base image ultra-ringan untuk memperkecil ukuran dan permukaan serangan produksi adalah",
            "options": [
              "--memory / -m",
              "docker scout / trivy",
              "Distroless / Alpine",
              "buildx bake"
            ],
            "a": 2,
            "explain": "Distroless / Alpine digunakan untuk base image ultra-ringan untuk memperkecil ukuran dan permukaan serangan produksi."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Multi-Stage Build), perintah atau konsep yang berfungsi untuk membuang compiler dan devDependencies agar ukuran image produksi jauh lebih kecil adalah",
            "options": [
              "QEMU Emulation",
              "overlay network",
              "SBOM (Software Bill of Materials)",
              "Image Size Reduction"
            ],
            "a": 3,
            "explain": "Image Size Reduction digunakan untuk membuang compiler dan devDependencies agar ukuran image produksi jauh lebih kecil."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Multi-Stage Build), perintah atau konsep yang berfungsi untuk memilih tahap build tertentu pada multi-stage Dockerfile saat menjalankan docker build adalah",
            "options": [
              "--target",
              "--mount=type=ssh",
              "Ephemeral Test Container",
              "tini / --init"
            ],
            "a": 0,
            "explain": "--target digunakan untuk memilih tahap build tertentu pada multi-stage Dockerfile saat menjalankan docker build."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat memberi nama tahap build agar artefak kompilasi bisa disalin ke tahap akhir:",
            "code": "FROM node:20-alpine ___ builder",
            "accept": [
              "AS",
              "as"
            ],
            "explain": "Gunakan AS untuk memberi nama tahap build agar artefak kompilasi bisa disalin ke tahap akhir."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat menyalin hanya hasil build bersih dari tahap sebelumnya ke image produksi:",
            "code": "COPY ___ /app/dist ./dist",
            "accept": [
              "--from=builder"
            ],
            "explain": "Gunakan --from=builder untuk menyalin hanya hasil build bersih dari tahap sebelumnya ke image produksi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Distroless / Alpine` pada topik Multi-Stage Build di Docker?",
            "options": [
              "memetakan port 8080 di host menuju port 80 di dalam container",
              "menampilkan metadata lengkap konfigurasi JSON container atau image",
              "base image ultra-ringan untuk memperkecil ukuran dan permukaan serangan produksi",
              "mendaftar seluruh volume yang tersimpan di host Docker"
            ],
            "a": 2,
            "explain": "Distroless / Alpine berperan untuk base image ultra-ringan untuk memperkecil ukuran dan permukaan serangan produksi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Image Size Reduction` pada topik Multi-Stage Build di Docker?",
            "options": [
              "menyimpan data sementara hanya di memori RAM host tanpa menulis ke disk",
              "jaringan default yang menghubungkan container di host yang sama",
              "melihat rincian penggunaan ruang disk oleh image, container, dan volume",
              "membuang compiler dan devDependencies agar ukuran image produksi jauh lebih kecil"
            ],
            "a": 3,
            "explain": "Image Size Reduction berperan untuk membuang compiler dan devDependencies agar ukuran image produksi jauh lebih kecil."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `--target` pada topik Multi-Stage Build di Docker?",
            "options": [
              "memilih tahap build tertentu pada multi-stage Dockerfile saat menjalankan docker build",
              "image tanpa tag (<none>) sisa hasil rebuild yang memakan ruang disk",
              "menghentikan dan menghapus container serta jaringan buatan Compose",
              "memberi nama tahap build agar artefak kompilasi bisa disalin ke tahap akhir"
            ],
            "a": 0,
            "explain": "--target berperan untuk memilih tahap build tertentu pada multi-stage Dockerfile saat menjalankan docker build."
          }
        ]
      },
      {
        "id": "docker-14",
        "level": "Menengah",
        "title": "Layer Caching & Optimasi Build",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Docker (Layer Caching & Optimasi Build), perintah atau konsep yang berfungsi untuk direktori berkas yang dikirim CLI ke Docker daemon saat proses build dimulai adalah",
            "options": [
              "USER non-root",
              "Manifest List",
              "docker logs --tail",
              "Build Context"
            ],
            "a": 3,
            "explain": "Build Context digunakan untuk direktori berkas yang dikirim CLI ke Docker daemon saat proses build dimulai."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Layer Caching & Optimasi Build), perintah atau konsep yang berfungsi untuk mekanisme berbagi layer read-only antar container dan hanya menyalin file yang diubah adalah",
            "options": [
              "Copy-on-Write",
              "cAdvisor / Prometheus",
              "RUN --mount=type=secret",
              "Docker-in-Docker (DinD)"
            ],
            "a": 0,
            "explain": "Copy-on-Write digunakan untuk mekanisme berbagi layer read-only antar container dan hanya menyalin file yang diubah."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Layer Caching & Optimasi Build), perintah atau konsep yang berfungsi untuk mempertahankan cache manajer paket BuildKit lintas build agar instalasi super cepat adalah",
            "options": [
              "Git SHA Tagging",
              "RUN --mount=type=cache",
              "OCI Standard",
              "overlay2"
            ],
            "a": 1,
            "explain": "RUN --mount=type=cache digunakan untuk mempertahankan cache manajer paket BuildKit lintas build agar instalasi super cepat."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Layer Caching & Optimasi Build), perintah atau konsep yang berfungsi untuk mengurangi jumlah layer image dengan merangkai instalasi dan pembersihan dalam satu RUN adalah",
            "options": [
              "Connection Draining",
              "Chiseled / Slim Image",
              "Gabung perintah RUN &&",
              "Immutable Infrastructure"
            ],
            "a": 2,
            "explain": "Gabung perintah RUN && digunakan untuk mengurangi jumlah layer image dengan merangkai instalasi dan pembersihan dalam satu RUN."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Layer Caching & Optimasi Build), perintah atau konsep yang berfungsi untuk mengaktifkan mesin build modern dengan eksekusi paralel dan cache mount adalah",
            "options": [
              "12-Factor App",
              "Container",
              "docker stop",
              "DOCKER_BUILDKIT=1"
            ],
            "a": 3,
            "explain": "DOCKER_BUILDKIT=1 digunakan untuk mengaktifkan mesin build modern dengan eksekusi paralel dan cache mount."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Build Context` pada topik Layer Caching & Optimasi Build di Docker?",
            "options": [
              "membuka sesi shell interaktif di dalam container yang sedang berjalan",
              "memasang volume bernama ke direktori data database di container",
              "mengirim nilai untuk instruksi ARG saat menjalankan perintah docker build",
              "direktori berkas yang dikirim CLI ke Docker daemon saat proses build dimulai"
            ],
            "a": 3,
            "explain": "Build Context berperan untuk direktori berkas yang dikirim CLI ke Docker daemon saat proses build dimulai."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Copy-on-Write` pada topik Layer Caching & Optimasi Build di Docker?",
            "options": [
              "mekanisme berbagi layer read-only antar container dan hanya menyalin file yang diubah",
              "menyuntikkan satu variabel lingkungan langsung lewat CLI saat run",
              "menghapus container mati, jaringan tak terpakai, dan dangling image sekaligus",
              "membangun dan menjalankan seluruh layanan Compose di latar belakang"
            ],
            "a": 0,
            "explain": "Copy-on-Write berperan untuk mekanisme berbagi layer read-only antar container dan hanya menyalin file yang diubah."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat mempertahankan cache manajer paket BuildKit lintas build agar instalasi super cepat:",
            "code": "RUN ___=type=cache,target=/root/.npm npm ci",
            "accept": [
              "--mount"
            ],
            "explain": "Gunakan --mount untuk mempertahankan cache manajer paket BuildKit lintas build agar instalasi super cepat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Gabung perintah RUN &&` pada topik Layer Caching & Optimasi Build di Docker?",
            "options": [
              "memilih tahap build tertentu pada multi-stage Dockerfile saat menjalankan docker build",
              "menjalankan proses langsung sebagai PID 1 tanpa shell perantara agar sinyal diteruskan",
              "mengurangi jumlah layer image dengan merangkai instalasi dan pembersihan dalam satu RUN",
              "berkas tambahan yang otomatis digabungkan Compose untuk setelan lokal pengembangan"
            ],
            "a": 2,
            "explain": "Gabung perintah RUN && berperan untuk mengurangi jumlah layer image dengan merangkai instalasi dan pembersihan dalam satu RUN."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `DOCKER_BUILDKIT=1` pada topik Layer Caching & Optimasi Build di Docker?",
            "options": [
              "menghubungkan berkas .env ke layanan tertentu di dalam compose.yaml",
              "registri container milik GitHub yang terintegrasi erat dengan GitHub Actions",
              "membatasi jatah core CPU maksimum agar satu container tidak memonopoli host",
              "mengaktifkan mesin build modern dengan eksekusi paralel dan cache mount"
            ],
            "a": 3,
            "explain": "DOCKER_BUILDKIT=1 berperan untuk mengaktifkan mesin build modern dengan eksekusi paralel dan cache mount."
          }
        ]
      },
      {
        "id": "docker-15",
        "level": "Menengah",
        "title": "ENTRYPOINT vs CMD",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Docker (ENTRYPOINT vs CMD), perintah atau konsep yang berfungsi untuk menetapkan executable utama container yang tidak mudah tertimpa argumen run adalah",
            "options": [
              "Replica Set / Scale",
              "Zombie Process",
              "ENTRYPOINT",
              "Scratch Image"
            ],
            "a": 2,
            "explain": "ENTRYPOINT digunakan untuk menetapkan executable utama container yang tidak mudah tertimpa argumen run."
          },
          {
            "type": "mc",
            "q": "Pada Docker (ENTRYPOINT vs CMD), perintah atau konsep yang berfungsi untuk menjalankan proses langsung sebagai PID 1 tanpa shell perantara agar sinyal diteruskan adalah",
            "options": [
              "Writable Container Layer",
              "Init Container",
              "BuildKit Cache Mount",
              "Exec Form [\"cmd\", \"arg\"]"
            ],
            "a": 3,
            "explain": "Exec Form [\"cmd\", \"arg\"] digunakan untuk menjalankan proses langsung sebagai PID 1 tanpa shell perantara agar sinyal diteruskan."
          },
          {
            "type": "mc",
            "q": "Pada Docker (ENTRYPOINT vs CMD), perintah atau konsep yang berfungsi untuk menjalankan perintah dibungkus /bin/sh -c sehingga mendukung ekspansi variabel lingkungan adalah",
            "options": [
              "Shell Form",
              "Exec Form CMD + --init",
              "docker run -d",
              "COPY"
            ],
            "a": 0,
            "explain": "Shell Form digunakan untuk menjalankan perintah dibungkus /bin/sh -c sehingga mendukung ekspansi variabel lingkungan."
          },
          {
            "type": "mc",
            "q": "Pada Docker (ENTRYPOINT vs CMD), perintah atau konsep yang berfungsi untuk penerusan sinyal SIGTERM langsung ke proses aplikasi agar shutdown cepat tanpa tunggu 10 detik adalah",
            "options": [
              "WORKDIR",
              "PID 1 Signal Handling",
              "docker rmi",
              "docker exec -it"
            ],
            "a": 1,
            "explain": "PID 1 Signal Handling digunakan untuk penerusan sinyal SIGTERM langsung ke proses aplikasi agar shutdown cepat tanpa tunggu 10 detik."
          },
          {
            "type": "mc",
            "q": "Pada Docker (ENTRYPOINT vs CMD), perintah atau konsep yang berfungsi untuk menjadikan ENTRYPOINT sebagai perintah tetap dan CMD sebagai argumen default yang bisa diubah adalah",
            "options": [
              "127.0.0.1:8080:80",
              "Bind Mount",
              "Kombinasi ENTRYPOINT + CMD",
              "-e KEY=VAL"
            ],
            "a": 2,
            "explain": "Kombinasi ENTRYPOINT + CMD digunakan untuk menjadikan ENTRYPOINT sebagai perintah tetap dan CMD sebagai argumen default yang bisa diubah."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat menetapkan executable utama container yang tidak mudah tertimpa argumen run:",
            "code": "___ [\"node\", \"server.js\"]",
            "accept": [
              "ENTRYPOINT"
            ],
            "explain": "Gunakan ENTRYPOINT untuk menetapkan executable utama container yang tidak mudah tertimpa argumen run."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat menjalankan proses langsung sebagai PID 1 tanpa shell perantara agar sinyal diteruskan:",
            "code": "CMD [___, \"app.js\"]",
            "accept": [
              "\"node\""
            ],
            "explain": "Gunakan \"node\" untuk menjalankan proses langsung sebagai PID 1 tanpa shell perantara agar sinyal diteruskan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Shell Form` pada topik ENTRYPOINT vs CMD di Docker?",
            "options": [
              "menjalankan perintah dibungkus /bin/sh -c sehingga mendukung ekspansi variabel lingkungan",
              "penandaan versi eksplisit yang lebih aman dan dapat direproduksi dibanding tag latest",
              "memantau aliran kejadian siklus hidup daemon Docker secara real-time",
              "memasang sistem file root container dalam mode baca-saja untuk mencegah modifikasi berbahaya"
            ],
            "a": 0,
            "explain": "Shell Form berperan untuk menjalankan perintah dibungkus /bin/sh -c sehingga mendukung ekspansi variabel lingkungan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `PID 1 Signal Handling` pada topik ENTRYPOINT vs CMD di Docker?",
            "options": [
              "menjalankan proses aplikasi sebagai pengguna biasa di Dockerfile agar tidak memegang hak root",
              "penerusan sinyal SIGTERM langsung ke proses aplikasi agar shutdown cepat tanpa tunggu 10 detik",
              "indeks multi-arsitektur di registri agar host otomatis menarik image sesuai CPU-nya",
              "menampilkan hanya N baris log terakhir agar pembacaan cepat pada container aktif"
            ],
            "a": 1,
            "explain": "PID 1 Signal Handling berperan untuk penerusan sinyal SIGTERM langsung ke proses aplikasi agar shutdown cepat tanpa tunggu 10 detik."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Kombinasi ENTRYPOINT + CMD` pada topik ENTRYPOINT vs CMD di Docker?",
            "options": [
              "mengumpulkan metrik performa container untuk dashboard pemantauan produksi",
              "menyediakan token privat sementara saat build tanpa meninggalkan jejak di layer image",
              "menjadikan ENTRYPOINT sebagai perintah tetap dan CMD sebagai argumen default yang bisa diubah",
              "menjalankan daemon Docker terisolasi di dalam job runner CI untuk build image"
            ],
            "a": 2,
            "explain": "Kombinasi ENTRYPOINT + CMD berperan untuk menjadikan ENTRYPOINT sebagai perintah tetap dan CMD sebagai argumen default yang bisa diubah."
          }
        ]
      },
      {
        "id": "docker-16",
        "level": "Menengah",
        "title": "Compose Volumes, Networks & Profiles",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Docker (Compose Volumes, Networks & Profiles), perintah atau konsep yang berfungsi untuk mendeklarasikan named volume bersama yang dapat dipasang ke beberapa layanan Compose adalah",
            "options": [
              "Docker Hub",
              "top-level volumes:",
              "FROM",
              "docker tag"
            ],
            "a": 1,
            "explain": "top-level volumes: digunakan untuk mendeklarasikan named volume bersama yang dapat dipasang ke beberapa layanan Compose."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Compose Volumes, Networks & Profiles), perintah atau konsep yang berfungsi untuk mengaktifkan layanan opsional (seperti adminer/debug) hanya saat diminta adalah",
            "options": [
              ".dockerignore",
              "docker port",
              "profiles:",
              "Named Volume"
            ],
            "a": 2,
            "explain": "profiles: digunakan untuk mengaktifkan layanan opsional (seperti adminer/debug) hanya saat diminta."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Compose Volumes, Networks & Profiles), perintah atau konsep yang berfungsi untuk menghubungkan berkas .env ke layanan tertentu di dalam compose.yaml adalah",
            "options": [
              "docker top",
              "ARG",
              "--network none",
              "env_file:"
            ],
            "a": 3,
            "explain": "env_file: digunakan untuk menghubungkan berkas .env ke layanan tertentu di dalam compose.yaml."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Compose Volumes, Networks & Profiles), perintah atau konsep yang berfungsi untuk berkas tambahan yang otomatis digabungkan Compose untuk setelan lokal pengembangan adalah",
            "options": [
              "compose.override.yaml",
              "--network host",
              "docker container prune",
              "depends_on"
            ],
            "a": 0,
            "explain": "compose.override.yaml digunakan untuk berkas tambahan yang otomatis digabungkan Compose untuk setelan lokal pengembangan."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Compose Volumes, Networks & Profiles), perintah atau konsep yang berfungsi untuk mengisolasi jaringan Compose agar container database tidak memiliki akses internet keluar adalah",
            "options": [
              "HEALTHCHECK",
              "internal: true",
              "Distroless / Alpine",
              "DOCKER_BUILDKIT=1"
            ],
            "a": 1,
            "explain": "internal: true digunakan untuk mengisolasi jaringan Compose agar container database tidak memiliki akses internet keluar."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `top-level volumes:` pada topik Compose Volumes, Networks & Profiles di Docker?",
            "options": [
              "melihat daftar berkas yang ditambah, diubah, atau dihapus di sistem file container",
              "mendeklarasikan named volume bersama yang dapat dipasang ke beberapa layanan Compose",
              "membatasi jumlah proses/thread di container untuk mencegah fork bomb",
              "menentukan arsitektur target CPU dan OS saat build atau menjalankan container"
            ],
            "a": 1,
            "explain": "top-level volumes: berperan untuk mendeklarasikan named volume bersama yang dapat dipasang ke beberapa layanan Compose."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat mengaktifkan layanan opsional (seperti adminer/debug) hanya saat diminta:",
            "code": "docker compose ___ debug up",
            "accept": [
              "--profile"
            ],
            "explain": "Gunakan --profile untuk mengaktifkan layanan opsional (seperti adminer/debug) hanya saat diminta."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat menghubungkan berkas .env ke layanan tertentu di dalam compose.yaml:",
            "code": "___:\n  - .env.production",
            "accept": [
              "env_file"
            ],
            "explain": "Gunakan env_file untuk menghubungkan berkas .env ke layanan tertentu di dalam compose.yaml."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `compose.override.yaml` pada topik Compose Volumes, Networks & Profiles di Docker?",
            "options": [
              "berkas tambahan yang otomatis digabungkan Compose untuk setelan lokal pengembangan",
              "menjaga jumlah salinan container aktif tetap sesuai target meski ada node gagal",
              "proses anak yang sudah selesai tetapi statusnya belum dipanen oleh PID 1",
              "image kosong 0 byte yang ideal untuk menjalankan binary statis seperti Go atau Rust"
            ],
            "a": 0,
            "explain": "compose.override.yaml berperan untuk berkas tambahan yang otomatis digabungkan Compose untuk setelan lokal pengembangan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `internal: true` pada topik Compose Volumes, Networks & Profiles di Docker?",
            "options": [
              "lapisan tipis paling atas tempat perubahan berkas sementara container disimpan",
              "mengisolasi jaringan Compose agar container database tidak memiliki akses internet keluar",
              "container tugas singkat yang menjalankan migrasi database sebelum aplikasi utama menyala",
              "mempercepat instalasi dependensi di CI/CD tanpa membengkakkan ukuran image akhir"
            ],
            "a": 1,
            "explain": "internal: true berperan untuk mengisolasi jaringan Compose agar container database tidak memiliki akses internet keluar."
          }
        ]
      },
      {
        "id": "docker-17",
        "level": "Menengah",
        "title": "Container Registry & Push",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Docker (Container Registry & Push), perintah atau konsep yang berfungsi untuk mengautentikasi CLI Docker ke registri seperti Docker Hub atau GHCR adalah",
            "options": [
              "docker login",
              "docker volume ls",
              "DNS internal Docker",
              "docker builder prune"
            ],
            "a": 0,
            "explain": "docker login digunakan untuk mengautentikasi CLI Docker ke registri seperti Docker Hub atau GHCR."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Container Registry & Push), perintah atau konsep yang berfungsi untuk mengunggah image lokal ber-tag ke registri jarak jauh adalah",
            "options": [
              "docker system df",
              "docker push",
              "docker compose logs -f",
              "COPY --from=builder"
            ],
            "a": 1,
            "explain": "docker push digunakan untuk mengunggah image lokal ber-tag ke registri jarak jauh."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Container Registry & Push), perintah atau konsep yang berfungsi untuk penandaan versi eksplisit yang lebih aman dan dapat direproduksi dibanding tag latest adalah",
            "options": [
              "FROM ... AS builder",
              "RUN --mount=type=cache",
              "Semantic Tag (v1.2.0)",
              "Kombinasi ENTRYPOINT + CMD"
            ],
            "a": 2,
            "explain": "Semantic Tag (v1.2.0) digunakan untuk penandaan versi eksplisit yang lebih aman dan dapat direproduksi dibanding tag latest."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Container Registry & Push), perintah atau konsep yang berfungsi untuk sidik jari kriptografis imutabel yang menjamin isi image persis sama di setiap deploy adalah",
            "options": [
              "PID 1 Signal Handling",
              "docker login",
              "docker diff",
              "Image Digest (sha256)"
            ],
            "a": 3,
            "explain": "Image Digest (sha256) digunakan untuk sidik jari kriptografis imutabel yang menjamin isi image persis sama di setiap deploy."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Container Registry & Push), perintah atau konsep yang berfungsi untuk registri container milik GitHub yang terintegrasi erat dengan GitHub Actions adalah",
            "options": [
              "GHCR (ghcr.io)",
              "Exit Code 1",
              "deploy.resources.limits",
              "docker buildx build"
            ],
            "a": 0,
            "explain": "GHCR (ghcr.io) digunakan untuk registri container milik GitHub yang terintegrasi erat dengan GitHub Actions."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat mengautentikasi CLI Docker ke registri seperti Docker Hub atau GHCR:",
            "code": "docker ___ ghcr.io",
            "accept": [
              "login"
            ],
            "explain": "Gunakan login untuk mengautentikasi CLI Docker ke registri seperti Docker Hub atau GHCR."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat mengunggah image lokal ber-tag ke registri jarak jauh:",
            "code": "docker ___ user/app:1.2.0",
            "accept": [
              "push"
            ],
            "explain": "Gunakan push untuk mengunggah image lokal ber-tag ke registri jarak jauh."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Semantic Tag (v1.2.0)` pada topik Container Registry & Push di Docker?",
            "options": [
              "mengatur kepemilikan file langsung saat menyalin tanpa membuat layer chmod tambahan",
              "menjaga keamanan data database sekaligus memastikan layanan siap menerima trafik",
              "penandaan versi eksplisit yang lebih aman dan dapat direproduksi dibanding tag latest",
              "registri publik default untuk mengunduh dan berbagi image"
            ],
            "a": 2,
            "explain": "Semantic Tag (v1.2.0) berperan untuk penandaan versi eksplisit yang lebih aman dan dapat direproduksi dibanding tag latest."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Image Digest (sha256)` pada topik Container Registry & Push di Docker?",
            "options": [
              "daemon latar belakang yang membangun dan menjalankan container",
              "menghapus container otomatis segera setelah prosesnya selesai",
              "mengecualikan folder seperti node_modules dari build context",
              "sidik jari kriptografis imutabel yang menjamin isi image persis sama di setiap deploy"
            ],
            "a": 3,
            "explain": "Image Digest (sha256) berperan untuk sidik jari kriptografis imutabel yang menjamin isi image persis sama di setiap deploy."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `GHCR (ghcr.io)` pada topik Container Registry & Push di Docker?",
            "options": [
              "registri container milik GitHub yang terintegrasi erat dengan GitHub Actions",
              "membangun image dari Dockerfile sambil memberi nama dan tag",
              "alamat bind agar server di dalam container bisa diakses dari luar container",
              "menampilkan daftar proses yang sedang berjalan di dalam container"
            ],
            "a": 0,
            "explain": "GHCR (ghcr.io) berperan untuk registri container milik GitHub yang terintegrasi erat dengan GitHub Actions."
          }
        ]
      },
      {
        "id": "docker-18",
        "level": "Menengah",
        "title": "Debugging & Troubleshooting Container",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Docker (Debugging & Troubleshooting Container), perintah atau konsep yang berfungsi untuk menandakan container dimatikan paksa (SIGKILL), sering akibat kehabisan RAM (OOMKilled) adalah",
            "options": [
              "Build Context",
              "Shell Form",
              "internal: true",
              "Exit Code 137"
            ],
            "a": 3,
            "explain": "Exit Code 137 digunakan untuk menandakan container dimatikan paksa (SIGKILL), sering akibat kehabisan RAM (OOMKilled)."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Debugging & Troubleshooting Container), perintah atau konsep yang berfungsi untuk menandakan aplikasi di dalam container berhenti karena galat runtime atau konfigurasi adalah",
            "options": [
              "Exit Code 1",
              "compose.override.yaml",
              "Exit Code 137",
              "OOM Killer"
            ],
            "a": 0,
            "explain": "Exit Code 1 digunakan untuk menandakan aplikasi di dalam container berhenti karena galat runtime atau konfigurasi."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Debugging & Troubleshooting Container), perintah atau konsep yang berfungsi untuk melihat daftar berkas yang ditambah, diubah, atau dihapus di sistem file container adalah",
            "options": [
              "--cpus",
              "docker diff",
              "Docker Secrets",
              "json-file max-size"
            ],
            "a": 1,
            "explain": "docker diff digunakan untuk melihat daftar berkas yang ditambah, diubah, atau dihapus di sistem file container."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Debugging & Troubleshooting Container), perintah atau konsep yang berfungsi untuk menyalin berkas dua arah antara host lokal dan container untuk inspeksi cepat adalah",
            "options": [
              "buildx bake",
              "macvlan",
              "docker cp",
              "Cosign Image Signing"
            ],
            "a": 2,
            "explain": "docker cp digunakan untuk menyalin berkas dua arah antara host lokal dan container untuk inspeksi cepat."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Debugging & Troubleshooting Container), perintah atau konsep yang berfungsi untuk memantau aliran kejadian siklus hidup daemon Docker secara real-time adalah",
            "options": [
              "SBOM (Software Bill of Materials)",
              "Rolling Update",
              "SIGTERM",
              "docker events"
            ],
            "a": 3,
            "explain": "docker events digunakan untuk memantau aliran kejadian siklus hidup daemon Docker secara real-time."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Exit Code 137` pada topik Debugging & Troubleshooting Container di Docker?",
            "options": [
              "pintu masuk tunggal yang menangani routing, rate-limit, dan autentikasi antar layanan",
              "cetakan read-only berisi sistem file dan dependensi aplikasi",
              "menghapus container yang sudah berhenti dari sistem",
              "menandakan container dimatikan paksa (SIGKILL), sering akibat kehabisan RAM (OOMKilled)"
            ],
            "a": 3,
            "explain": "Exit Code 137 berperan untuk menandakan container dimatikan paksa (SIGKILL), sering akibat kehabisan RAM (OOMKilled)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Exit Code 1` pada topik Debugging & Troubleshooting Container di Docker?",
            "options": [
              "menandakan aplikasi di dalam container berhenti karena galat runtime atau konfigurasi",
              "mengirim sinyal SIGTERM agar container berhenti dengan rapi",
              "menentukan perintah default saat container mulai dijalankan",
              "mendokumentasikan port jaringan yang didengarkan aplikasi di Dockerfile"
            ],
            "a": 0,
            "explain": "Exit Code 1 berperan untuk menandakan aplikasi di dalam container berhenti karena galat runtime atau konfigurasi."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat melihat daftar berkas yang ditambah, diubah, atau dihapus di sistem file container:",
            "code": "docker ___ web-app",
            "accept": [
              "diff"
            ],
            "explain": "Gunakan diff untuk melihat daftar berkas yang ditambah, diubah, atau dihapus di sistem file container."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat menyalin berkas dua arah antara host lokal dan container untuk inspeksi cepat:",
            "code": "docker ___ web-app:/var/log/app.log ./",
            "accept": [
              "cp"
            ],
            "explain": "Gunakan cp untuk menyalin berkas dua arah antara host lokal dan container untuk inspeksi cepat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `docker events` pada topik Debugging & Troubleshooting Container di Docker?",
            "options": [
              "image tanpa tag (<none>) sisa hasil rebuild yang memakan ruang disk",
              "menghentikan dan menghapus container serta jaringan buatan Compose",
              "memberi nama tahap build agar artefak kompilasi bisa disalin ke tahap akhir",
              "memantau aliran kejadian siklus hidup daemon Docker secara real-time"
            ],
            "a": 3,
            "explain": "docker events berperan untuk memantau aliran kejadian siklus hidup daemon Docker secara real-time."
          }
        ]
      },
      {
        "id": "docker-19",
        "level": "Menengah",
        "title": "Resource Limits (CPU & Memori)",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Docker (Resource Limits (CPU & Memori)), perintah atau konsep yang berfungsi untuk membatasi kapasitas maksimum RAM yang boleh dipakai sebuah container adalah",
            "options": [
              "--read-only",
              "QEMU Emulation",
              "--memory / -m",
              "overlay network"
            ],
            "a": 2,
            "explain": "--memory / -m digunakan untuk membatasi kapasitas maksimum RAM yang boleh dipakai sebuah container."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Resource Limits (CPU & Memori)), perintah atau konsep yang berfungsi untuk membatasi jatah core CPU maksimum agar satu container tidak memonopoli host adalah",
            "options": [
              "docker logs --tail",
              "--mount=type=ssh",
              "Ephemeral Test Container",
              "--cpus"
            ],
            "a": 3,
            "explain": "--cpus digunakan untuk membatasi jatah core CPU maksimum agar satu container tidak memonopoli host."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Resource Limits (CPU & Memori)), perintah atau konsep yang berfungsi untuk mekanisme kernel Linux yang menghentikan proses container saat melewati batas memori adalah",
            "options": [
              "OOM Killer",
              "Docker-in-Docker (DinD)",
              "Zero-Downtime Deployment",
              "Bind Mount Delegated/Cached"
            ],
            "a": 0,
            "explain": "OOM Killer digunakan untuk mekanisme kernel Linux yang menghentikan proses container saat melewati batas memori."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Resource Limits (CPU & Memori)), perintah atau konsep yang berfungsi untuk deklarasi batas CPU dan memori per layanan di dalam compose.yaml adalah",
            "options": [
              "overlay2",
              "deploy.resources.limits",
              "Pin Base Image Digest",
              "API Gateway Container"
            ],
            "a": 1,
            "explain": "deploy.resources.limits digunakan untuk deklarasi batas CPU dan memori per layanan di dalam compose.yaml."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Resource Limits (CPU & Memori)), perintah atau konsep yang berfungsi untuk membatasi jumlah proses/thread di container untuk mencegah fork bomb adalah",
            "options": [
              "Immutable Infrastructure",
              "Image",
              "--pids-limit",
              "docker rm"
            ],
            "a": 2,
            "explain": "--pids-limit digunakan untuk membatasi jumlah proses/thread di container untuk mencegah fork bomb."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat membatasi kapasitas maksimum RAM yang boleh dipakai sebuah container:",
            "code": "docker run ___ 512m myapp",
            "accept": [
              "-m",
              "--memory"
            ],
            "explain": "Gunakan -m untuk membatasi kapasitas maksimum RAM yang boleh dipakai sebuah container."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat membatasi jatah core CPU maksimum agar satu container tidak memonopoli host:",
            "code": "docker run ___ 1.5 myapp",
            "accept": [
              "--cpus"
            ],
            "explain": "Gunakan --cpus untuk membatasi jatah core CPU maksimum agar satu container tidak memonopoli host."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `OOM Killer` pada topik Resource Limits (CPU & Memori) di Docker?",
            "options": [
              "mekanisme kernel Linux yang menghentikan proses container saat melewati batas memori",
              "bagian utama di compose.yaml yang mendaftar tiap container layanan",
              "menghidupkan ulang container otomatis bila crash kecuali dihentikan manual",
              "direktori berkas yang dikirim CLI ke Docker daemon saat proses build dimulai"
            ],
            "a": 0,
            "explain": "OOM Killer berperan untuk mekanisme kernel Linux yang menghentikan proses container saat melewati batas memori."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `deploy.resources.limits` pada topik Resource Limits (CPU & Memori) di Docker?",
            "options": [
              "memilih tahap build tertentu pada multi-stage Dockerfile saat menjalankan docker build",
              "deklarasi batas CPU dan memori per layanan di dalam compose.yaml",
              "menjalankan proses langsung sebagai PID 1 tanpa shell perantara agar sinyal diteruskan",
              "berkas tambahan yang otomatis digabungkan Compose untuk setelan lokal pengembangan"
            ],
            "a": 1,
            "explain": "deploy.resources.limits berperan untuk deklarasi batas CPU dan memori per layanan di dalam compose.yaml."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `--pids-limit` pada topik Resource Limits (CPU & Memori) di Docker?",
            "options": [
              "menghubungkan berkas .env ke layanan tertentu di dalam compose.yaml",
              "registri container milik GitHub yang terintegrasi erat dengan GitHub Actions",
              "membatasi jumlah proses/thread di container untuk mencegah fork bomb",
              "membatasi jatah core CPU maksimum agar satu container tidak memonopoli host"
            ],
            "a": 2,
            "explain": "--pids-limit berperan untuk membatasi jumlah proses/thread di container untuk mencegah fork bomb."
          }
        ]
      },
      {
        "id": "docker-20",
        "level": "Menengah",
        "title": "Keamanan Container Dasar",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Docker (Keamanan Container Dasar), perintah atau konsep yang berfungsi untuk menjalankan proses aplikasi sebagai pengguna biasa di Dockerfile agar tidak memegang hak root adalah",
            "options": [
              "Service Discovery",
              "USER non-root",
              "Connection Draining",
              "Chiseled / Slim Image"
            ],
            "a": 1,
            "explain": "USER non-root digunakan untuk menjalankan proses aplikasi sebagai pengguna biasa di Dockerfile agar tidak memegang hak root."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Keamanan Container Dasar), perintah atau konsep yang berfungsi untuk memasang sistem file root container dalam mode baca-saja untuk mencegah modifikasi berbahaya adalah",
            "options": [
              "Scratch Image",
              "12-Factor App",
              "--read-only",
              "Container"
            ],
            "a": 2,
            "explain": "--read-only digunakan untuk memasang sistem file root container dalam mode baca-saja untuk mencegah modifikasi berbahaya."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Keamanan Container Dasar), perintah atau konsep yang berfungsi untuk memindai kerentanan CVE pada paket sistem dan dependensi di dalam image adalah",
            "options": [
              "BuildKit Cache Mount",
              "docker ps -a",
              "RUN",
              "docker scout / trivy"
            ],
            "a": 3,
            "explain": "docker scout / trivy digunakan untuk memindai kerentanan CVE pada paket sistem dan dependensi di dalam image."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Keamanan Container Dasar), perintah atau konsep yang berfungsi untuk menyuntikkan kredensial sensitif secara aman tanpa menanamkannya ke dalam layer image adalah",
            "options": [
              "Docker Secrets",
              "COPY",
              "--no-cache",
              "docker logs -f"
            ],
            "a": 0,
            "explain": "Docker Secrets digunakan untuk menyuntikkan kredensial sensitif secara aman tanpa menanamkannya ke dalam layer image."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Keamanan Container Dasar), perintah atau konsep yang berfungsi untuk mencabut seluruh Linux capabilities tambahan yang tidak diperlukan proses aplikasi adalah",
            "options": [
              "docker exec -it",
              "--cap-drop=ALL",
              "-v pgdata:/var/lib/postgresql/data",
              "--build-arg"
            ],
            "a": 1,
            "explain": "--cap-drop=ALL digunakan untuk mencabut seluruh Linux capabilities tambahan yang tidak diperlukan proses aplikasi."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat menjalankan proses aplikasi sebagai pengguna biasa di Dockerfile agar tidak memegang hak root:",
            "code": "___ node\nCMD [\"node\", \"server.js\"]",
            "accept": [
              "USER"
            ],
            "explain": "Gunakan USER untuk menjalankan proses aplikasi sebagai pengguna biasa di Dockerfile agar tidak memegang hak root."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `--read-only` pada topik Keamanan Container Dasar di Docker?",
            "options": [
              "mengaktifkan mesin build modern dengan eksekusi paralel dan cache mount",
              "mengaktifkan layanan opsional (seperti adminer/debug) hanya saat diminta",
              "memasang sistem file root container dalam mode baca-saja untuk mencegah modifikasi berbahaya",
              "sidik jari kriptografis imutabel yang menjamin isi image persis sama di setiap deploy"
            ],
            "a": 2,
            "explain": "--read-only berperan untuk memasang sistem file root container dalam mode baca-saja untuk mencegah modifikasi berbahaya."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `docker scout / trivy` pada topik Keamanan Container Dasar di Docker?",
            "options": [
              "penandaan versi eksplisit yang lebih aman dan dapat direproduksi dibanding tag latest",
              "memantau aliran kejadian siklus hidup daemon Docker secara real-time",
              "memasang sistem file root container dalam mode baca-saja untuk mencegah modifikasi berbahaya",
              "memindai kerentanan CVE pada paket sistem dan dependensi di dalam image"
            ],
            "a": 3,
            "explain": "docker scout / trivy berperan untuk memindai kerentanan CVE pada paket sistem dan dependensi di dalam image."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Docker Secrets` pada topik Keamanan Container Dasar di Docker?",
            "options": [
              "menyuntikkan kredensial sensitif secara aman tanpa menanamkannya ke dalam layer image",
              "menjalankan proses aplikasi sebagai pengguna biasa di Dockerfile agar tidak memegang hak root",
              "indeks multi-arsitektur di registri agar host otomatis menarik image sesuai CPU-nya",
              "menampilkan hanya N baris log terakhir agar pembacaan cepat pada container aktif"
            ],
            "a": 0,
            "explain": "Docker Secrets berperan untuk menyuntikkan kredensial sensitif secara aman tanpa menanamkannya ke dalam layer image."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `--cap-drop=ALL` pada topik Keamanan Container Dasar di Docker?",
            "options": [
              "mengumpulkan metrik performa container untuk dashboard pemantauan produksi",
              "mencabut seluruh Linux capabilities tambahan yang tidak diperlukan proses aplikasi",
              "menyediakan token privat sementara saat build tanpa meninggalkan jejak di layer image",
              "menjalankan daemon Docker terisolasi di dalam job runner CI untuk build image"
            ],
            "a": 1,
            "explain": "--cap-drop=ALL berperan untuk mencabut seluruh Linux capabilities tambahan yang tidak diperlukan proses aplikasi."
          }
        ]
      },
      {
        "id": "docker-21",
        "level": "Advance",
        "title": "Buildx & Multi-Platform Image",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Docker (Buildx & Multi-Platform Image), perintah atau konsep yang berfungsi untuk membangun image lintas arsitektur CPU seperti linux/amd64 dan linux/arm64 adalah",
            "options": [
              "docker buildx build",
              "Virtual Machine",
              "WORKDIR",
              "docker rmi"
            ],
            "a": 0,
            "explain": "docker buildx build digunakan untuk membangun image lintas arsitektur CPU seperti linux/amd64 dan linux/arm64."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Buildx & Multi-Platform Image), perintah atau konsep yang berfungsi untuk menentukan arsitektur target CPU dan OS saat build atau menjalankan container adalah",
            "options": [
              "docker tag",
              "--platform",
              "127.0.0.1:8080:80",
              "Bind Mount"
            ],
            "a": 1,
            "explain": "--platform digunakan untuk menentukan arsitektur target CPU dan OS saat build atau menjalankan container."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Buildx & Multi-Platform Image), perintah atau konsep yang berfungsi untuk indeks multi-arsitektur di registri agar host otomatis menarik image sesuai CPU-nya adalah",
            "options": [
              "Named Volume",
              "--env-file",
              "Manifest List",
              "docker network ls"
            ],
            "a": 2,
            "explain": "Manifest List digunakan untuk indeks multi-arsitektur di registri agar host otomatis menarik image sesuai CPU-nya."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Buildx & Multi-Platform Image), perintah atau konsep yang berfungsi untuk lapisan emulasi yang memungkinkan build image ARM64 di mesin x86_64 adalah",
            "options": [
              "--network none",
              "compose.yaml",
              "service_healthy",
              "QEMU Emulation"
            ],
            "a": 3,
            "explain": "QEMU Emulation digunakan untuk lapisan emulasi yang memungkinkan build image ARM64 di mesin x86_64."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Buildx & Multi-Platform Image), perintah atau konsep yang berfungsi untuk membangun banyak target image secara paralel lewat satu berkas konfigurasi HCL/Compose adalah",
            "options": [
              "buildx bake",
              "depends_on",
              "Image Size Reduction",
              "ENTRYPOINT"
            ],
            "a": 0,
            "explain": "buildx bake digunakan untuk membangun banyak target image secara paralel lewat satu berkas konfigurasi HCL/Compose."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat membangun image lintas arsitektur CPU seperti linux/amd64 dan linux/arm64:",
            "code": "docker ___ build --platform linux/amd64,linux/arm64 .",
            "accept": [
              "buildx"
            ],
            "explain": "Gunakan buildx untuk membangun image lintas arsitektur CPU seperti linux/amd64 dan linux/arm64."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat menentukan arsitektur target CPU dan OS saat build atau menjalankan container:",
            "code": "docker buildx build ___ linux/arm64 .",
            "accept": [
              "--platform"
            ],
            "explain": "Gunakan --platform untuk menentukan arsitektur target CPU dan OS saat build atau menjalankan container."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Manifest List` pada topik Buildx & Multi-Platform Image di Docker?",
            "options": [
              "memeriksa subnet, gateway, dan alamat IP setiap container pada jaringan",
              "memanfaatkan cache layer dari registri jarak jauh agar pipeline CI jauh lebih cepat",
              "indeks multi-arsitektur di registri agar host otomatis menarik image sesuai CPU-nya",
              "mekanisme otomatis menemukan alamat IP container yang dinamis di dalam klaster"
            ],
            "a": 2,
            "explain": "Manifest List berperan untuk indeks multi-arsitektur di registri agar host otomatis menarik image sesuai CPU-nya."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `QEMU Emulation` pada topik Buildx & Multi-Platform Image di Docker?",
            "options": [
              "menjaga jumlah salinan container aktif tetap sesuai target meski ada node gagal",
              "proses anak yang sudah selesai tetapi statusnya belum dipanen oleh PID 1",
              "image kosong 0 byte yang ideal untuk menjalankan binary statis seperti Go atau Rust",
              "lapisan emulasi yang memungkinkan build image ARM64 di mesin x86_64"
            ],
            "a": 3,
            "explain": "QEMU Emulation berperan untuk lapisan emulasi yang memungkinkan build image ARM64 di mesin x86_64."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `buildx bake` pada topik Buildx & Multi-Platform Image di Docker?",
            "options": [
              "membangun banyak target image secara paralel lewat satu berkas konfigurasi HCL/Compose",
              "lapisan tipis paling atas tempat perubahan berkas sementara container disimpan",
              "container tugas singkat yang menjalankan migrasi database sebelum aplikasi utama menyala",
              "mempercepat instalasi dependensi di CI/CD tanpa membengkakkan ukuran image akhir"
            ],
            "a": 0,
            "explain": "buildx bake berperan untuk membangun banyak target image secara paralel lewat satu berkas konfigurasi HCL/Compose."
          }
        ]
      },
      {
        "id": "docker-22",
        "level": "Advance",
        "title": "Logging Drivers & Observabilitas",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Docker (Logging Drivers & Observabilitas), perintah atau konsep yang berfungsi untuk membatasi ukuran berkas log JSON dengan rotasi agar disk host tidak penuh adalah",
            "options": [
              "ENV",
              "--network host",
              "docker container prune",
              "json-file max-size"
            ],
            "a": 3,
            "explain": "json-file max-size digunakan untuk membatasi ukuran berkas log JSON dengan rotasi agar disk host tidak penuh."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Logging Drivers & Observabilitas), perintah atau konsep yang berfungsi untuk mengirim aliran log container langsung ke agregator log terpusat adalah",
            "options": [
              "fluentd / loki driver",
              "docker builder prune",
              "HEALTHCHECK",
              "Distroless / Alpine"
            ],
            "a": 0,
            "explain": "fluentd / loki driver digunakan untuk mengirim aliran log container langsung ke agregator log terpusat."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Logging Drivers & Observabilitas), perintah atau konsep yang berfungsi untuk aliran keluaran standar yang harus dipakai aplikasi container alih-alih menulis file log lokal adalah",
            "options": [
              "COPY --from=builder",
              "stdout & stderr",
              "Gabung perintah RUN &&",
              "top-level volumes:"
            ],
            "a": 1,
            "explain": "stdout & stderr digunakan untuk aliran keluaran standar yang harus dipakai aplikasi container alih-alih menulis file log lokal."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Logging Drivers & Observabilitas), perintah atau konsep yang berfungsi untuk mengumpulkan metrik performa container untuk dashboard pemantauan produksi adalah",
            "options": [
              "Kombinasi ENTRYPOINT + CMD",
              "docker push",
              "cAdvisor / Prometheus",
              "docker cp"
            ],
            "a": 2,
            "explain": "cAdvisor / Prometheus digunakan untuk mengumpulkan metrik performa container untuk dashboard pemantauan produksi."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Logging Drivers & Observabilitas), perintah atau konsep yang berfungsi untuk menampilkan hanya N baris log terakhir agar pembacaan cepat pada container aktif adalah",
            "options": [
              "docker diff",
              "--pids-limit",
              "--platform",
              "docker logs --tail"
            ],
            "a": 3,
            "explain": "docker logs --tail digunakan untuk menampilkan hanya N baris log terakhir agar pembacaan cepat pada container aktif."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `json-file max-size` pada topik Logging Drivers & Observabilitas di Docker?",
            "options": [
              "menandatangani image secara kriptografis untuk memastikan keaslian sebelum deploy",
              "mengotomatiskan penjadwalan, penskalaan, dan pemulihan mandiri ratusan container",
              "batas waktu tunggu Compose sebelum mengirim SIGKILL ke container yang belum berhenti",
              "membatasi ukuran berkas log JSON dengan rotasi agar disk host tidak penuh"
            ],
            "a": 3,
            "explain": "json-file max-size berperan untuk membatasi ukuran berkas log JSON dengan rotasi agar disk host tidak penuh."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `fluentd / loki driver` pada topik Logging Drivers & Observabilitas di Docker?",
            "options": [
              "mengirim aliran log container langsung ke agregator log terpusat",
              "sinyal penghentian halus yang memberi kesempatan aplikasi menutup koneksi database",
              "lapisan bawah image yang dibagikan antar banyak container sehingga menghemat RAM/disk",
              "menjalankan container pendamping (seperti proxy log/TLS) berdampingan dengan aplikasi utama"
            ],
            "a": 0,
            "explain": "fluentd / loki driver berperan untuk mengirim aliran log container langsung ke agregator log terpusat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `stdout & stderr` pada topik Logging Drivers & Observabilitas di Docker?",
            "options": [
              "mengatur kepemilikan file langsung saat menyalin tanpa membuat layer chmod tambahan",
              "aliran keluaran standar yang harus dipakai aplikasi container alih-alih menulis file log lokal",
              "menjaga keamanan data database sekaligus memastikan layanan siap menerima trafik",
              "registri publik default untuk mengunduh dan berbagi image"
            ],
            "a": 1,
            "explain": "stdout & stderr berperan untuk aliran keluaran standar yang harus dipakai aplikasi container alih-alih menulis file log lokal."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `cAdvisor / Prometheus` pada topik Logging Drivers & Observabilitas di Docker?",
            "options": [
              "daemon latar belakang yang membangun dan menjalankan container",
              "menghapus container otomatis segera setelah prosesnya selesai",
              "mengumpulkan metrik performa container untuk dashboard pemantauan produksi",
              "mengecualikan folder seperti node_modules dari build context"
            ],
            "a": 2,
            "explain": "cAdvisor / Prometheus berperan untuk mengumpulkan metrik performa container untuk dashboard pemantauan produksi."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat menampilkan hanya N baris log terakhir agar pembacaan cepat pada container aktif:",
            "code": "docker logs ___ 100 api",
            "accept": [
              "--tail"
            ],
            "explain": "Gunakan --tail untuk menampilkan hanya N baris log terakhir agar pembacaan cepat pada container aktif."
          }
        ]
      },
      {
        "id": "docker-23",
        "level": "Advance",
        "title": "Networking Lanjut (Overlay & Macvlan)",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Docker (Networking Lanjut (Overlay & Macvlan)), perintah atau konsep yang berfungsi untuk jaringan virtual lintas banyak host fisik pada klaster Swarm adalah",
            "options": [
              "Copy-on-Write",
              "PID 1 Signal Handling",
              "overlay network",
              "docker login"
            ],
            "a": 2,
            "explain": "overlay network digunakan untuk jaringan virtual lintas banyak host fisik pada klaster Swarm."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Networking Lanjut (Overlay & Macvlan)), perintah atau konsep yang berfungsi untuk memberi alamat MAC fisik tersendiri agar container tampil sebagai perangkat terpisah di LAN adalah",
            "options": [
              "internal: true",
              "Exit Code 1",
              "deploy.resources.limits",
              "macvlan"
            ],
            "a": 3,
            "explain": "macvlan digunakan untuk memberi alamat MAC fisik tersendiri agar container tampil sebagai perangkat terpisah di LAN."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Networking Lanjut (Overlay & Macvlan)), perintah atau konsep yang berfungsi untuk memberi nama hostname tambahan bagi layanan di dalam jaringan Docker adalah",
            "options": [
              "network alias",
              "OOM Killer",
              "--cap-drop=ALL",
              "fluentd / loki driver"
            ],
            "a": 0,
            "explain": "network alias digunakan untuk memberi nama hostname tambahan bagi layanan di dalam jaringan Docker."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Networking Lanjut (Overlay & Macvlan)), perintah atau konsep yang berfungsi untuk memeriksa subnet, gateway, dan alamat IP setiap container pada jaringan adalah",
            "options": [
              "json-file max-size",
              "docker network inspect",
              "network alias",
              "seccomp profile"
            ],
            "a": 1,
            "explain": "docker network inspect digunakan untuk memeriksa subnet, gateway, dan alamat IP setiap container pada jaringan."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Networking Lanjut (Overlay & Macvlan)), perintah atau konsep yang berfungsi untuk mengarahkan trafik HTTPS berdasarkan domain menuju container internal yang sesuai adalah",
            "options": [
              "Cosign Image Signing",
              "Container Orchestrator",
              "Reverse Proxy (Traefik/Nginx)",
              "stop_grace_period"
            ],
            "a": 2,
            "explain": "Reverse Proxy (Traefik/Nginx) digunakan untuk mengarahkan trafik HTTPS berdasarkan domain menuju container internal yang sesuai."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `overlay network` pada topik Networking Lanjut (Overlay & Macvlan) di Docker?",
            "options": [
              "pintu masuk tunggal yang menangani routing, rate-limit, dan autentikasi antar layanan",
              "cetakan read-only berisi sistem file dan dependensi aplikasi",
              "jaringan virtual lintas banyak host fisik pada klaster Swarm",
              "menghapus container yang sudah berhenti dari sistem"
            ],
            "a": 2,
            "explain": "overlay network berperan untuk jaringan virtual lintas banyak host fisik pada klaster Swarm."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `macvlan` pada topik Networking Lanjut (Overlay & Macvlan) di Docker?",
            "options": [
              "mengirim sinyal SIGTERM agar container berhenti dengan rapi",
              "menentukan perintah default saat container mulai dijalankan",
              "mendokumentasikan port jaringan yang didengarkan aplikasi di Dockerfile",
              "memberi alamat MAC fisik tersendiri agar container tampil sebagai perangkat terpisah di LAN"
            ],
            "a": 3,
            "explain": "macvlan berperan untuk memberi alamat MAC fisik tersendiri agar container tampil sebagai perangkat terpisah di LAN."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `network alias` pada topik Networking Lanjut (Overlay & Macvlan) di Docker?",
            "options": [
              "memberi nama hostname tambahan bagi layanan di dalam jaringan Docker",
              "memetakan port 8080 di host menuju port 80 di dalam container",
              "menampilkan metadata lengkap konfigurasi JSON container atau image",
              "mendaftar seluruh volume yang tersimpan di host Docker"
            ],
            "a": 0,
            "explain": "network alias berperan untuk memberi nama hostname tambahan bagi layanan di dalam jaringan Docker."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat memeriksa subnet, gateway, dan alamat IP setiap container pada jaringan:",
            "code": "docker network ___ app-net",
            "accept": [
              "inspect"
            ],
            "explain": "Gunakan inspect untuk memeriksa subnet, gateway, dan alamat IP setiap container pada jaringan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Reverse Proxy (Traefik/Nginx)` pada topik Networking Lanjut (Overlay & Macvlan) di Docker?",
            "options": [
              "image tanpa tag (<none>) sisa hasil rebuild yang memakan ruang disk",
              "menghentikan dan menghapus container serta jaringan buatan Compose",
              "mengarahkan trafik HTTPS berdasarkan domain menuju container internal yang sesuai",
              "memberi nama tahap build agar artefak kompilasi bisa disalin ke tahap akhir"
            ],
            "a": 2,
            "explain": "Reverse Proxy (Traefik/Nginx) berperan untuk mengarahkan trafik HTTPS berdasarkan domain menuju container internal yang sesuai."
          }
        ]
      },
      {
        "id": "docker-24",
        "level": "Advance",
        "title": "Secret Mount & BuildKit Security",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Docker (Secret Mount & BuildKit Security), perintah atau konsep yang berfungsi untuk menyediakan token privat sementara saat build tanpa meninggalkan jejak di layer image adalah",
            "options": [
              "docker scout / trivy",
              "RUN --mount=type=secret",
              "buildx bake",
              "macvlan"
            ],
            "a": 1,
            "explain": "RUN --mount=type=secret digunakan untuk menyediakan token privat sementara saat build tanpa meninggalkan jejak di layer image."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Secret Mount & BuildKit Security), perintah atau konsep yang berfungsi untuk meneruskan agen SSH host saat build untuk mengkloning repositori privat secara aman adalah",
            "options": [
              "overlay network",
              "SBOM (Software Bill of Materials)",
              "--mount=type=ssh",
              "Rolling Update"
            ],
            "a": 2,
            "explain": "--mount=type=ssh digunakan untuk meneruskan agen SSH host saat build untuk mengkloning repositori privat secara aman."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Secret Mount & BuildKit Security), perintah atau konsep yang berfungsi untuk daftar inventaris lengkap seluruh paket dan pustaka di dalam sebuah image adalah",
            "options": [
              "Ephemeral Test Container",
              "tini / --init",
              "Layer Squashing",
              "SBOM (Software Bill of Materials)"
            ],
            "a": 3,
            "explain": "SBOM (Software Bill of Materials) digunakan untuk daftar inventaris lengkap seluruh paket dan pustaka di dalam sebuah image."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Secret Mount & BuildKit Security), perintah atau konsep yang berfungsi untuk menandatangani image secara kriptografis untuk memastikan keaslian sebelum deploy adalah",
            "options": [
              "Cosign Image Signing",
              "Bind Mount Delegated/Cached",
              "Dive Analysis",
              "Multi-Stage + Non-Root"
            ],
            "a": 0,
            "explain": "Cosign Image Signing digunakan untuk menandatangani image secara kriptografis untuk memastikan keaslian sebelum deploy."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Secret Mount & BuildKit Security), perintah atau konsep yang berfungsi untuk membatasi daftar system call kernel Linux yang boleh dipanggil oleh container adalah",
            "options": [
              "API Gateway Container",
              "seccomp profile",
              "Docker Engine",
              "--rm"
            ],
            "a": 1,
            "explain": "seccomp profile digunakan untuk membatasi daftar system call kernel Linux yang boleh dipanggil oleh container."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat menyediakan token privat sementara saat build tanpa meninggalkan jejak di layer image:",
            "code": "RUN --mount=type=___,id=npmrc npm ci",
            "accept": [
              "secret"
            ],
            "explain": "Gunakan secret untuk menyediakan token privat sementara saat build tanpa meninggalkan jejak di layer image."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `--mount=type=ssh` pada topik Secret Mount & BuildKit Security di Docker?",
            "options": [
              "menyuntikkan satu variabel lingkungan langsung lewat CLI saat run",
              "menghapus container mati, jaringan tak terpakai, dan dangling image sekaligus",
              "meneruskan agen SSH host saat build untuk mengkloning repositori privat secara aman",
              "membangun dan menjalankan seluruh layanan Compose di latar belakang"
            ],
            "a": 2,
            "explain": "--mount=type=ssh berperan untuk meneruskan agen SSH host saat build untuk mengkloning repositori privat secara aman."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `SBOM (Software Bill of Materials)` pada topik Secret Mount & BuildKit Security di Docker?",
            "options": [
              "bagian utama di compose.yaml yang mendaftar tiap container layanan",
              "menghidupkan ulang container otomatis bila crash kecuali dihentikan manual",
              "direktori berkas yang dikirim CLI ke Docker daemon saat proses build dimulai",
              "daftar inventaris lengkap seluruh paket dan pustaka di dalam sebuah image"
            ],
            "a": 3,
            "explain": "SBOM (Software Bill of Materials) berperan untuk daftar inventaris lengkap seluruh paket dan pustaka di dalam sebuah image."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Cosign Image Signing` pada topik Secret Mount & BuildKit Security di Docker?",
            "options": [
              "menandatangani image secara kriptografis untuk memastikan keaslian sebelum deploy",
              "memilih tahap build tertentu pada multi-stage Dockerfile saat menjalankan docker build",
              "menjalankan proses langsung sebagai PID 1 tanpa shell perantara agar sinyal diteruskan",
              "berkas tambahan yang otomatis digabungkan Compose untuk setelan lokal pengembangan"
            ],
            "a": 0,
            "explain": "Cosign Image Signing berperan untuk menandatangani image secara kriptografis untuk memastikan keaslian sebelum deploy."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `seccomp profile` pada topik Secret Mount & BuildKit Security di Docker?",
            "options": [
              "menghubungkan berkas .env ke layanan tertentu di dalam compose.yaml",
              "membatasi daftar system call kernel Linux yang boleh dipanggil oleh container",
              "registri container milik GitHub yang terintegrasi erat dengan GitHub Actions",
              "membatasi jatah core CPU maksimum agar satu container tidak memonopoli host"
            ],
            "a": 1,
            "explain": "seccomp profile berperan untuk membatasi daftar system call kernel Linux yang boleh dipanggil oleh container."
          }
        ]
      },
      {
        "id": "docker-25",
        "level": "Advance",
        "title": "Docker di CI/CD Pipeline",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Docker (Docker di CI/CD Pipeline), perintah atau konsep yang berfungsi untuk memanfaatkan cache layer dari registri jarak jauh agar pipeline CI jauh lebih cepat adalah",
            "options": [
              "Registry Cache (--cache-from)",
              "OCI Standard",
              "overlay2",
              "Pin Base Image Digest"
            ],
            "a": 0,
            "explain": "Registry Cache (--cache-from) digunakan untuk memanfaatkan cache layer dari registri jarak jauh agar pipeline CI jauh lebih cepat."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Docker di CI/CD Pipeline), perintah atau konsep yang berfungsi untuk menandai image produksi dengan hash commit Git untuk pelacakan rilis presisi adalah",
            "options": [
              "Chiseled / Slim Image",
              "Git SHA Tagging",
              "Immutable Infrastructure",
              "Image"
            ],
            "a": 1,
            "explain": "Git SHA Tagging digunakan untuk menandai image produksi dengan hash commit Git untuk pelacakan rilis presisi."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Docker di CI/CD Pipeline), perintah atau konsep yang berfungsi untuk menjalankan daemon Docker terisolasi di dalam job runner CI untuk build image adalah",
            "options": [
              "Container",
              "docker stop",
              "Docker-in-Docker (DinD)",
              "CMD"
            ],
            "a": 2,
            "explain": "Docker-in-Docker (DinD) digunakan untuk menjalankan daemon Docker terisolasi di dalam job runner CI untuk build image."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Docker di CI/CD Pipeline), perintah atau konsep yang berfungsi untuk menjalankan database sementara selama pengujian integrasi CI lalu menghancurkannya adalah",
            "options": [
              "RUN",
              "-p 8080:80",
              "docker inspect",
              "Ephemeral Test Container"
            ],
            "a": 3,
            "explain": "Ephemeral Test Container digunakan untuk menjalankan database sementara selama pengujian integrasi CI lalu menghancurkannya."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Docker di CI/CD Pipeline), perintah atau konsep yang berfungsi untuk mengganti container versi lama ke baru secara bertahap tanpa waktu henti adalah",
            "options": [
              "Rolling Update",
              "docker logs -f",
              "tmpfs mount",
              "bridge network"
            ],
            "a": 0,
            "explain": "Rolling Update digunakan untuk mengganti container versi lama ke baru secara bertahap tanpa waktu henti."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Registry Cache (--cache-from)` pada topik Docker di CI/CD Pipeline di Docker?",
            "options": [
              "memanfaatkan cache layer dari registri jarak jauh agar pipeline CI jauh lebih cepat",
              "mengatur urutan start antar layanan di Docker Compose",
              "membuang compiler dan devDependencies agar ukuran image produksi jauh lebih kecil",
              "menetapkan executable utama container yang tidak mudah tertimpa argumen run"
            ],
            "a": 0,
            "explain": "Registry Cache (--cache-from) berperan untuk memanfaatkan cache layer dari registri jarak jauh agar pipeline CI jauh lebih cepat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Git SHA Tagging` pada topik Docker di CI/CD Pipeline di Docker?",
            "options": [
              "mengaktifkan mesin build modern dengan eksekusi paralel dan cache mount",
              "menandai image produksi dengan hash commit Git untuk pelacakan rilis presisi",
              "mengaktifkan layanan opsional (seperti adminer/debug) hanya saat diminta",
              "sidik jari kriptografis imutabel yang menjamin isi image persis sama di setiap deploy"
            ],
            "a": 1,
            "explain": "Git SHA Tagging berperan untuk menandai image produksi dengan hash commit Git untuk pelacakan rilis presisi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Docker-in-Docker (DinD)` pada topik Docker di CI/CD Pipeline di Docker?",
            "options": [
              "penandaan versi eksplisit yang lebih aman dan dapat direproduksi dibanding tag latest",
              "memantau aliran kejadian siklus hidup daemon Docker secara real-time",
              "menjalankan daemon Docker terisolasi di dalam job runner CI untuk build image",
              "memasang sistem file root container dalam mode baca-saja untuk mencegah modifikasi berbahaya"
            ],
            "a": 2,
            "explain": "Docker-in-Docker (DinD) berperan untuk menjalankan daemon Docker terisolasi di dalam job runner CI untuk build image."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Ephemeral Test Container` pada topik Docker di CI/CD Pipeline di Docker?",
            "options": [
              "menjalankan proses aplikasi sebagai pengguna biasa di Dockerfile agar tidak memegang hak root",
              "indeks multi-arsitektur di registri agar host otomatis menarik image sesuai CPU-nya",
              "menampilkan hanya N baris log terakhir agar pembacaan cepat pada container aktif",
              "menjalankan database sementara selama pengujian integrasi CI lalu menghancurkannya"
            ],
            "a": 3,
            "explain": "Ephemeral Test Container berperan untuk menjalankan database sementara selama pengujian integrasi CI lalu menghancurkannya."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Rolling Update` pada topik Docker di CI/CD Pipeline di Docker?",
            "options": [
              "mengganti container versi lama ke baru secara bertahap tanpa waktu henti",
              "mengumpulkan metrik performa container untuk dashboard pemantauan produksi",
              "menyediakan token privat sementara saat build tanpa meninggalkan jejak di layer image",
              "menjalankan daemon Docker terisolasi di dalam job runner CI untuk build image"
            ],
            "a": 0,
            "explain": "Rolling Update berperan untuk mengganti container versi lama ke baru secara bertahap tanpa waktu henti."
          }
        ]
      },
      {
        "id": "docker-26",
        "level": "Advance",
        "title": "Orkestrasi: Swarm & Kubernetes",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Docker (Orkestrasi: Swarm & Kubernetes), perintah atau konsep yang berfungsi untuk mengotomatiskan penjadwalan, penskalaan, dan pemulihan mandiri ratusan container adalah",
            "options": [
              "docker run -d",
              "COPY",
              "--no-cache",
              "Container Orchestrator"
            ],
            "a": 3,
            "explain": "Container Orchestrator digunakan untuk mengotomatiskan penjadwalan, penskalaan, dan pemulihan mandiri ratusan container."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Orkestrasi: Swarm & Kubernetes), perintah atau konsep yang berfungsi untuk menjaga jumlah salinan container aktif tetap sesuai target meski ada node gagal adalah",
            "options": [
              "Replica Set / Scale",
              "docker rmi",
              "docker exec -it",
              "-v pgdata:/var/lib/postgresql/data"
            ],
            "a": 0,
            "explain": "Replica Set / Scale digunakan untuk menjaga jumlah salinan container aktif tetap sesuai target meski ada node gagal."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Orkestrasi: Swarm & Kubernetes), perintah atau konsep yang berfungsi untuk mekanisme otomatis menemukan alamat IP container yang dinamis di dalam klaster adalah",
            "options": [
              "Bind Mount",
              "Service Discovery",
              "-e KEY=VAL",
              "docker system prune"
            ],
            "a": 1,
            "explain": "Service Discovery digunakan untuk mekanisme otomatis menemukan alamat IP container yang dinamis di dalam klaster."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Orkestrasi: Swarm & Kubernetes), perintah atau konsep yang berfungsi untuk spesifikasi terbuka format image dan runtime sehingga image Docker berjalan di Kubernetes adalah",
            "options": [
              "docker network ls",
              "services:",
              "OCI Standard",
              "restart: unless-stopped"
            ],
            "a": 2,
            "explain": "OCI Standard digunakan untuk spesifikasi terbuka format image dan runtime sehingga image Docker berjalan di Kubernetes."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Orkestrasi: Swarm & Kubernetes), perintah atau konsep yang berfungsi untuk memastikan trafik baru dialihkan hanya setelah container versi baru berstatus sehat adalah",
            "options": [
              "service_healthy",
              "--target",
              "Exec Form [\"cmd\", \"arg\"]",
              "Zero-Downtime Deployment"
            ],
            "a": 3,
            "explain": "Zero-Downtime Deployment digunakan untuk memastikan trafik baru dialihkan hanya setelah container versi baru berstatus sehat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Container Orchestrator` pada topik Orkestrasi: Swarm & Kubernetes di Docker?",
            "options": [
              "melihat daftar berkas yang ditambah, diubah, atau dihapus di sistem file container",
              "membatasi jumlah proses/thread di container untuk mencegah fork bomb",
              "menentukan arsitektur target CPU dan OS saat build atau menjalankan container",
              "mengotomatiskan penjadwalan, penskalaan, dan pemulihan mandiri ratusan container"
            ],
            "a": 3,
            "explain": "Container Orchestrator berperan untuk mengotomatiskan penjadwalan, penskalaan, dan pemulihan mandiri ratusan container."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat menjaga jumlah salinan container aktif tetap sesuai target meski ada node gagal:",
            "code": "docker compose up -d ___ api=3",
            "accept": [
              "--scale"
            ],
            "explain": "Gunakan --scale untuk menjaga jumlah salinan container aktif tetap sesuai target meski ada node gagal."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Service Discovery` pada topik Orkestrasi: Swarm & Kubernetes di Docker?",
            "options": [
              "memeriksa subnet, gateway, dan alamat IP setiap container pada jaringan",
              "mekanisme otomatis menemukan alamat IP container yang dinamis di dalam klaster",
              "memanfaatkan cache layer dari registri jarak jauh agar pipeline CI jauh lebih cepat",
              "menyelesaikan permintaan HTTP yang sedang berjalan sebelum server container mati"
            ],
            "a": 1,
            "explain": "Service Discovery berperan untuk mekanisme otomatis menemukan alamat IP container yang dinamis di dalam klaster."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `OCI Standard` pada topik Orkestrasi: Swarm & Kubernetes di Docker?",
            "options": [
              "menjaga jumlah salinan container aktif tetap sesuai target meski ada node gagal",
              "proses anak yang sudah selesai tetapi statusnya belum dipanen oleh PID 1",
              "spesifikasi terbuka format image dan runtime sehingga image Docker berjalan di Kubernetes",
              "image kosong 0 byte yang ideal untuk menjalankan binary statis seperti Go atau Rust"
            ],
            "a": 2,
            "explain": "OCI Standard berperan untuk spesifikasi terbuka format image dan runtime sehingga image Docker berjalan di Kubernetes."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Zero-Downtime Deployment` pada topik Orkestrasi: Swarm & Kubernetes di Docker?",
            "options": [
              "lapisan tipis paling atas tempat perubahan berkas sementara container disimpan",
              "container tugas singkat yang menjalankan migrasi database sebelum aplikasi utama menyala",
              "mempercepat instalasi dependensi di CI/CD tanpa membengkakkan ukuran image akhir",
              "memastikan trafik baru dialihkan hanya setelah container versi baru berstatus sehat"
            ],
            "a": 3,
            "explain": "Zero-Downtime Deployment berperan untuk memastikan trafik baru dialihkan hanya setelah container versi baru berstatus sehat."
          }
        ]
      },
      {
        "id": "docker-27",
        "level": "Advance",
        "title": "Graceful Shutdown & Init Process",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Docker (Graceful Shutdown & Init Process), perintah atau konsep yang berfungsi untuk menyediakan proses init ringan sebagai PID 1 untuk membersihkan proses zombie dan meneruskan sinyal adalah",
            "options": [
              "ARG",
              "--network none",
              "tini / --init",
              "compose.yaml"
            ],
            "a": 2,
            "explain": "tini / --init digunakan untuk menyediakan proses init ringan sebagai PID 1 untuk membersihkan proses zombie dan meneruskan sinyal."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Graceful Shutdown & Init Process), perintah atau konsep yang berfungsi untuk sinyal penghentian halus yang memberi kesempatan aplikasi menutup koneksi database adalah",
            "options": [
              "docker container prune",
              "depends_on",
              "Image Size Reduction",
              "SIGTERM"
            ],
            "a": 3,
            "explain": "SIGTERM digunakan untuk sinyal penghentian halus yang memberi kesempatan aplikasi menutup koneksi database."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Graceful Shutdown & Init Process), perintah atau konsep yang berfungsi untuk batas waktu tunggu Compose sebelum mengirim SIGKILL ke container yang belum berhenti adalah",
            "options": [
              "stop_grace_period",
              "Distroless / Alpine",
              "DOCKER_BUILDKIT=1",
              "profiles:"
            ],
            "a": 0,
            "explain": "stop_grace_period digunakan untuk batas waktu tunggu Compose sebelum mengirim SIGKILL ke container yang belum berhenti."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Graceful Shutdown & Init Process), perintah atau konsep yang berfungsi untuk proses anak yang sudah selesai tetapi statusnya belum dipanen oleh PID 1 adalah",
            "options": [
              "top-level volumes:",
              "Zombie Process",
              "Semantic Tag (v1.2.0)",
              "docker events"
            ],
            "a": 1,
            "explain": "Zombie Process digunakan untuk proses anak yang sudah selesai tetapi statusnya belum dipanen oleh PID 1."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Graceful Shutdown & Init Process), perintah atau konsep yang berfungsi untuk menyelesaikan permintaan HTTP yang sedang berjalan sebelum server container mati adalah",
            "options": [
              "docker cp",
              "USER non-root",
              "Connection Draining",
              "Manifest List"
            ],
            "a": 2,
            "explain": "Connection Draining digunakan untuk menyelesaikan permintaan HTTP yang sedang berjalan sebelum server container mati."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat menyediakan proses init ringan sebagai PID 1 untuk membersihkan proses zombie dan meneruskan sinyal:",
            "code": "docker run ___ myapp",
            "accept": [
              "--init"
            ],
            "explain": "Gunakan --init untuk menyediakan proses init ringan sebagai PID 1 untuk membersihkan proses zombie dan meneruskan sinyal."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `SIGTERM` pada topik Graceful Shutdown & Init Process di Docker?",
            "options": [
              "lapisan bawah image yang dibagikan antar banyak container sehingga menghemat RAM/disk",
              "menjalankan container pendamping (seperti proxy log/TLS) berdampingan dengan aplikasi utama",
              "menjamin aplikasi menerima sinyal SIGTERM dengan bersih saat container dihentikan",
              "sinyal penghentian halus yang memberi kesempatan aplikasi menutup koneksi database"
            ],
            "a": 3,
            "explain": "SIGTERM berperan untuk sinyal penghentian halus yang memberi kesempatan aplikasi menutup koneksi database."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `stop_grace_period` pada topik Graceful Shutdown & Init Process di Docker?",
            "options": [
              "batas waktu tunggu Compose sebelum mengirim SIGKILL ke container yang belum berhenti",
              "mengatur kepemilikan file langsung saat menyalin tanpa membuat layer chmod tambahan",
              "menjaga keamanan data database sekaligus memastikan layanan siap menerima trafik",
              "registri publik default untuk mengunduh dan berbagi image"
            ],
            "a": 0,
            "explain": "stop_grace_period berperan untuk batas waktu tunggu Compose sebelum mengirim SIGKILL ke container yang belum berhenti."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Zombie Process` pada topik Graceful Shutdown & Init Process di Docker?",
            "options": [
              "daemon latar belakang yang membangun dan menjalankan container",
              "proses anak yang sudah selesai tetapi statusnya belum dipanen oleh PID 1",
              "menghapus container otomatis segera setelah prosesnya selesai",
              "mengecualikan folder seperti node_modules dari build context"
            ],
            "a": 1,
            "explain": "Zombie Process berperan untuk proses anak yang sudah selesai tetapi statusnya belum dipanen oleh PID 1."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Connection Draining` pada topik Graceful Shutdown & Init Process di Docker?",
            "options": [
              "membangun image dari Dockerfile sambil memberi nama dan tag",
              "alamat bind agar server di dalam container bisa diakses dari luar container",
              "menyelesaikan permintaan HTTP yang sedang berjalan sebelum server container mati",
              "menampilkan daftar proses yang sedang berjalan di dalam container"
            ],
            "a": 2,
            "explain": "Connection Draining berperan untuk menyelesaikan permintaan HTTP yang sedang berjalan sebelum server container mati."
          }
        ]
      },
      {
        "id": "docker-28",
        "level": "Advance",
        "title": "Storage Driver & Performa I/O",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Docker (Storage Driver & Performa I/O), perintah atau konsep yang berfungsi untuk storage driver modern default Docker Linux yang efisien memakai UnionFS adalah",
            "options": [
              "RUN --mount=type=cache",
              "overlay2",
              "Kombinasi ENTRYPOINT + CMD",
              "docker push"
            ],
            "a": 1,
            "explain": "overlay2 digunakan untuk storage driver modern default Docker Linux yang efisien memakai UnionFS."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Storage Driver & Performa I/O), perintah atau konsep yang berfungsi untuk mengurangi latensi sinkronisasi berkas host-container pada macOS dan Windows adalah",
            "options": [
              "docker login",
              "docker diff",
              "Bind Mount Delegated/Cached",
              "--pids-limit"
            ],
            "a": 2,
            "explain": "Bind Mount Delegated/Cached digunakan untuk mengurangi latensi sinkronisasi berkas host-container pada macOS dan Windows."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Storage Driver & Performa I/O), perintah atau konsep yang berfungsi untuk menggabungkan beberapa layer menjadi lebih ringkas untuk efisiensi distribusi adalah",
            "options": [
              "deploy.resources.limits",
              "docker buildx build",
              "stdout & stderr",
              "Layer Squashing"
            ],
            "a": 3,
            "explain": "Layer Squashing digunakan untuk menggabungkan beberapa layer menjadi lebih ringkas untuk efisiensi distribusi."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Storage Driver & Performa I/O), perintah atau konsep yang berfungsi untuk lapisan bawah image yang dibagikan antar banyak container sehingga menghemat RAM/disk adalah",
            "options": [
              "Read-Only Base Layer",
              "fluentd / loki driver",
              "docker network inspect",
              "Registry Cache (--cache-from)"
            ],
            "a": 0,
            "explain": "Read-Only Base Layer digunakan untuk lapisan bawah image yang dibagikan antar banyak container sehingga menghemat RAM/disk."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Storage Driver & Performa I/O), perintah atau konsep yang berfungsi untuk lapisan tipis paling atas tempat perubahan berkas sementara container disimpan adalah",
            "options": [
              "seccomp profile",
              "Writable Container Layer",
              "Replica Set / Scale",
              "Zombie Process"
            ],
            "a": 1,
            "explain": "Writable Container Layer digunakan untuk lapisan tipis paling atas tempat perubahan berkas sementara container disimpan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `overlay2` pada topik Storage Driver & Performa I/O di Docker?",
            "options": [
              "pintu masuk tunggal yang menangani routing, rate-limit, dan autentikasi antar layanan",
              "storage driver modern default Docker Linux yang efisien memakai UnionFS",
              "cetakan read-only berisi sistem file dan dependensi aplikasi",
              "menghapus container yang sudah berhenti dari sistem"
            ],
            "a": 1,
            "explain": "overlay2 berperan untuk storage driver modern default Docker Linux yang efisien memakai UnionFS."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Bind Mount Delegated/Cached` pada topik Storage Driver & Performa I/O di Docker?",
            "options": [
              "mengirim sinyal SIGTERM agar container berhenti dengan rapi",
              "menentukan perintah default saat container mulai dijalankan",
              "mengurangi latensi sinkronisasi berkas host-container pada macOS dan Windows",
              "mendokumentasikan port jaringan yang didengarkan aplikasi di Dockerfile"
            ],
            "a": 2,
            "explain": "Bind Mount Delegated/Cached berperan untuk mengurangi latensi sinkronisasi berkas host-container pada macOS dan Windows."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Layer Squashing` pada topik Storage Driver & Performa I/O di Docker?",
            "options": [
              "memetakan port 8080 di host menuju port 80 di dalam container",
              "menampilkan metadata lengkap konfigurasi JSON container atau image",
              "mendaftar seluruh volume yang tersimpan di host Docker",
              "menggabungkan beberapa layer menjadi lebih ringkas untuk efisiensi distribusi"
            ],
            "a": 3,
            "explain": "Layer Squashing berperan untuk menggabungkan beberapa layer menjadi lebih ringkas untuk efisiensi distribusi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Read-Only Base Layer` pada topik Storage Driver & Performa I/O di Docker?",
            "options": [
              "lapisan bawah image yang dibagikan antar banyak container sehingga menghemat RAM/disk",
              "menyimpan data sementara hanya di memori RAM host tanpa menulis ke disk",
              "jaringan default yang menghubungkan container di host yang sama",
              "melihat rincian penggunaan ruang disk oleh image, container, dan volume"
            ],
            "a": 0,
            "explain": "Read-Only Base Layer berperan untuk lapisan bawah image yang dibagikan antar banyak container sehingga menghemat RAM/disk."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Writable Container Layer` pada topik Storage Driver & Performa I/O di Docker?",
            "options": [
              "image tanpa tag (<none>) sisa hasil rebuild yang memakan ruang disk",
              "lapisan tipis paling atas tempat perubahan berkas sementara container disimpan",
              "menghentikan dan menghapus container serta jaringan buatan Compose",
              "memberi nama tahap build agar artefak kompilasi bisa disalin ke tahap akhir"
            ],
            "a": 1,
            "explain": "Writable Container Layer berperan untuk lapisan tipis paling atas tempat perubahan berkas sementara container disimpan."
          }
        ]
      },
      {
        "id": "docker-29",
        "level": "Advance",
        "title": "Optimasi Image Produksi",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Docker (Optimasi Image Produksi), perintah atau konsep yang berfungsi untuk image kosong 0 byte yang ideal untuk menjalankan binary statis seperti Go atau Rust adalah",
            "options": [
              "Scratch Image",
              "Docker Secrets",
              "json-file max-size",
              "network alias"
            ],
            "a": 0,
            "explain": "Scratch Image digunakan untuk image kosong 0 byte yang ideal untuk menjalankan binary statis seperti Go atau Rust."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Optimasi Image Produksi), perintah atau konsep yang berfungsi untuk varian image minimal tanpa tool shell tambahan untuk menekan risiko keamanan adalah",
            "options": [
              "macvlan",
              "Chiseled / Slim Image",
              "Cosign Image Signing",
              "Container Orchestrator"
            ],
            "a": 1,
            "explain": "Chiseled / Slim Image digunakan untuk varian image minimal tanpa tool shell tambahan untuk menekan risiko keamanan."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Optimasi Image Produksi), perintah atau konsep yang berfungsi untuk mengunci base image ke hash sha256 tertentu agar build tetap deterministik adalah",
            "options": [
              "Rolling Update",
              "SIGTERM",
              "Pin Base Image Digest",
              "Read-Only Base Layer"
            ],
            "a": 2,
            "explain": "Pin Base Image Digest digunakan untuk mengunci base image ke hash sha256 tertentu agar build tetap deterministik."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Optimasi Image Produksi), perintah atau konsep yang berfungsi untuk alat inspeksi isi tiap layer image untuk menemukan berkas besar yang terbuang sia-sia adalah",
            "options": [
              "Layer Squashing",
              "COPY --chown",
              "Named Volume + Healthcheck",
              "Dive Analysis"
            ],
            "a": 3,
            "explain": "Dive Analysis digunakan untuk alat inspeksi isi tiap layer image untuk menemukan berkas besar yang terbuang sia-sia."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Optimasi Image Produksi), perintah atau konsep yang berfungsi untuk mengatur kepemilikan file langsung saat menyalin tanpa membuat layer chmod tambahan adalah",
            "options": [
              "COPY --chown",
              "Multi-Stage + Non-Root",
              "Docker Hub",
              "FROM"
            ],
            "a": 0,
            "explain": "COPY --chown digunakan untuk mengatur kepemilikan file langsung saat menyalin tanpa membuat layer chmod tambahan."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat image kosong 0 byte yang ideal untuk menjalankan binary statis seperti Go atau Rust:",
            "code": "FROM ___\nCOPY --from=builder /app/bin /bin",
            "accept": [
              "scratch"
            ],
            "explain": "Gunakan scratch untuk image kosong 0 byte yang ideal untuk menjalankan binary statis seperti Go atau Rust."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Chiseled / Slim Image` pada topik Optimasi Image Produksi di Docker?",
            "options": [
              "menyuntikkan satu variabel lingkungan langsung lewat CLI saat run",
              "varian image minimal tanpa tool shell tambahan untuk menekan risiko keamanan",
              "menghapus container mati, jaringan tak terpakai, dan dangling image sekaligus",
              "membangun dan menjalankan seluruh layanan Compose di latar belakang"
            ],
            "a": 1,
            "explain": "Chiseled / Slim Image berperan untuk varian image minimal tanpa tool shell tambahan untuk menekan risiko keamanan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Pin Base Image Digest` pada topik Optimasi Image Produksi di Docker?",
            "options": [
              "bagian utama di compose.yaml yang mendaftar tiap container layanan",
              "menghidupkan ulang container otomatis bila crash kecuali dihentikan manual",
              "mengunci base image ke hash sha256 tertentu agar build tetap deterministik",
              "direktori berkas yang dikirim CLI ke Docker daemon saat proses build dimulai"
            ],
            "a": 2,
            "explain": "Pin Base Image Digest berperan untuk mengunci base image ke hash sha256 tertentu agar build tetap deterministik."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Dive Analysis` pada topik Optimasi Image Produksi di Docker?",
            "options": [
              "memilih tahap build tertentu pada multi-stage Dockerfile saat menjalankan docker build",
              "menjalankan proses langsung sebagai PID 1 tanpa shell perantara agar sinyal diteruskan",
              "berkas tambahan yang otomatis digabungkan Compose untuk setelan lokal pengembangan",
              "alat inspeksi isi tiap layer image untuk menemukan berkas besar yang terbuang sia-sia"
            ],
            "a": 3,
            "explain": "Dive Analysis berperan untuk alat inspeksi isi tiap layer image untuk menemukan berkas besar yang terbuang sia-sia."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Docker berikut agar dapat mengatur kepemilikan file langsung saat menyalin tanpa membuat layer chmod tambahan:",
            "code": "COPY ___=node:node . .",
            "accept": [
              "--chown"
            ],
            "explain": "Gunakan --chown untuk mengatur kepemilikan file langsung saat menyalin tanpa membuat layer chmod tambahan."
          }
        ]
      },
      {
        "id": "docker-30",
        "level": "Advance",
        "title": "Pola Arsitektur Microservices dengan Docker",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Docker (Pola Arsitektur Microservices dengan Docker), perintah atau konsep yang berfungsi untuk menjalankan container pendamping (seperti proxy log/TLS) berdampingan dengan aplikasi utama adalah",
            "options": [
              "Zero-Downtime Deployment",
              "Bind Mount Delegated/Cached",
              "Dive Analysis",
              "Sidecar Pattern"
            ],
            "a": 3,
            "explain": "Sidecar Pattern digunakan untuk menjalankan container pendamping (seperti proxy log/TLS) berdampingan dengan aplikasi utama."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Pola Arsitektur Microservices dengan Docker), perintah atau konsep yang berfungsi untuk container tugas singkat yang menjalankan migrasi database sebelum aplikasi utama menyala adalah",
            "options": [
              "Init Container",
              "Pin Base Image Digest",
              "API Gateway Container",
              "Docker Engine"
            ],
            "a": 0,
            "explain": "Init Container digunakan untuk container tugas singkat yang menjalankan migrasi database sebelum aplikasi utama menyala."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Pola Arsitektur Microservices dengan Docker), perintah atau konsep yang berfungsi untuk prinsip membangun aplikasi stateless dengan konfigurasi via ENV agar cocok di container adalah",
            "options": [
              "Image",
              "12-Factor App",
              "docker rm",
              "docker build -t"
            ],
            "a": 1,
            "explain": "12-Factor App digunakan untuk prinsip membangun aplikasi stateless dengan konfigurasi via ENV agar cocok di container."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Pola Arsitektur Microservices dengan Docker), perintah atau konsep yang berfungsi untuk mengganti container dengan image build baru alih-alih menambal server secara manual adalah",
            "options": [
              "CMD",
              "EXPOSE",
              "Immutable Infrastructure",
              "docker stats"
            ],
            "a": 2,
            "explain": "Immutable Infrastructure digunakan untuk mengganti container dengan image build baru alih-alih menambal server secara manual."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Pola Arsitektur Microservices dengan Docker), perintah atau konsep yang berfungsi untuk pintu masuk tunggal yang menangani routing, rate-limit, dan autentikasi antar layanan adalah",
            "options": [
              "docker inspect",
              "docker volume ls",
              "DNS internal Docker",
              "API Gateway Container"
            ],
            "a": 3,
            "explain": "API Gateway Container digunakan untuk pintu masuk tunggal yang menangani routing, rate-limit, dan autentikasi antar layanan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Sidecar Pattern` pada topik Pola Arsitektur Microservices dengan Docker di Docker?",
            "options": [
              "mengatur urutan start antar layanan di Docker Compose",
              "membuang compiler dan devDependencies agar ukuran image produksi jauh lebih kecil",
              "menetapkan executable utama container yang tidak mudah tertimpa argumen run",
              "menjalankan container pendamping (seperti proxy log/TLS) berdampingan dengan aplikasi utama"
            ],
            "a": 3,
            "explain": "Sidecar Pattern berperan untuk menjalankan container pendamping (seperti proxy log/TLS) berdampingan dengan aplikasi utama."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Init Container` pada topik Pola Arsitektur Microservices dengan Docker di Docker?",
            "options": [
              "container tugas singkat yang menjalankan migrasi database sebelum aplikasi utama menyala",
              "mengaktifkan mesin build modern dengan eksekusi paralel dan cache mount",
              "mengaktifkan layanan opsional (seperti adminer/debug) hanya saat diminta",
              "sidik jari kriptografis imutabel yang menjamin isi image persis sama di setiap deploy"
            ],
            "a": 0,
            "explain": "Init Container berperan untuk container tugas singkat yang menjalankan migrasi database sebelum aplikasi utama menyala."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `12-Factor App` pada topik Pola Arsitektur Microservices dengan Docker di Docker?",
            "options": [
              "penandaan versi eksplisit yang lebih aman dan dapat direproduksi dibanding tag latest",
              "prinsip membangun aplikasi stateless dengan konfigurasi via ENV agar cocok di container",
              "memantau aliran kejadian siklus hidup daemon Docker secara real-time",
              "memasang sistem file root container dalam mode baca-saja untuk mencegah modifikasi berbahaya"
            ],
            "a": 1,
            "explain": "12-Factor App berperan untuk prinsip membangun aplikasi stateless dengan konfigurasi via ENV agar cocok di container."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Immutable Infrastructure` pada topik Pola Arsitektur Microservices dengan Docker di Docker?",
            "options": [
              "menjalankan proses aplikasi sebagai pengguna biasa di Dockerfile agar tidak memegang hak root",
              "indeks multi-arsitektur di registri agar host otomatis menarik image sesuai CPU-nya",
              "mengganti container dengan image build baru alih-alih menambal server secara manual",
              "menampilkan hanya N baris log terakhir agar pembacaan cepat pada container aktif"
            ],
            "a": 2,
            "explain": "Immutable Infrastructure berperan untuk mengganti container dengan image build baru alih-alih menambal server secara manual."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `API Gateway Container` pada topik Pola Arsitektur Microservices dengan Docker di Docker?",
            "options": [
              "mengumpulkan metrik performa container untuk dashboard pemantauan produksi",
              "menyediakan token privat sementara saat build tanpa meninggalkan jejak di layer image",
              "menjalankan daemon Docker terisolasi di dalam job runner CI untuk build image",
              "pintu masuk tunggal yang menangani routing, rate-limit, dan autentikasi antar layanan"
            ],
            "a": 3,
            "explain": "API Gateway Container berperan untuk pintu masuk tunggal yang menangani routing, rate-limit, dan autentikasi antar layanan."
          }
        ]
      },
      {
        "id": "docker-31",
        "level": "Advance",
        "title": "Master Review Docker",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Docker (Master Review Docker), perintah atau konsep yang berfungsi untuk kombinasi praktik terbaik untuk menghasilkan image produksi yang kecil dan aman adalah",
            "options": [
              "docker ps -a",
              "RUN",
              "Multi-Stage + Non-Root",
              "-p 8080:80"
            ],
            "a": 2,
            "explain": "Multi-Stage + Non-Root digunakan untuk kombinasi praktik terbaik untuk menghasilkan image produksi yang kecil dan aman."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Master Review Docker), perintah atau konsep yang berfungsi untuk menjaga keamanan data database sekaligus memastikan layanan siap menerima trafik adalah",
            "options": [
              "--no-cache",
              "docker logs -f",
              "tmpfs mount",
              "Named Volume + Healthcheck"
            ],
            "a": 3,
            "explain": "Named Volume + Healthcheck digunakan untuk menjaga keamanan data database sekaligus memastikan layanan siap menerima trafik."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Master Review Docker), perintah atau konsep yang berfungsi untuk menjamin aplikasi menerima sinyal SIGTERM dengan bersih saat container dihentikan adalah",
            "options": [
              "Exec Form CMD + --init",
              "-v pgdata:/var/lib/postgresql/data",
              "--build-arg",
              "Dangling Image"
            ],
            "a": 0,
            "explain": "Exec Form CMD + --init digunakan untuk menjamin aplikasi menerima sinyal SIGTERM dengan bersih saat container dihentikan."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Master Review Docker), perintah atau konsep yang berfungsi untuk mempercepat instalasi dependensi di CI/CD tanpa membengkakkan ukuran image akhir adalah",
            "options": [
              "docker system prune",
              "BuildKit Cache Mount",
              "docker compose up -d",
              "start_period"
            ],
            "a": 1,
            "explain": "BuildKit Cache Mount digunakan untuk mempercepat instalasi dependensi di CI/CD tanpa membengkakkan ukuran image akhir."
          },
          {
            "type": "mc",
            "q": "Pada Docker (Master Review Docker), perintah atau konsep yang berfungsi untuk mencegah berkas lokal seperti .env dan node_modules ikut terkirim ke daemon build adalah",
            "options": [
              "restart: unless-stopped",
              "Build Context",
              ".dockerignore",
              "Shell Form"
            ],
            "a": 2,
            "explain": ".dockerignore digunakan untuk mencegah berkas lokal seperti .env dan node_modules ikut terkirim ke daemon build."
          }
        ]
      }
    ]
  }
];

export { CONTENT_DOCKER };
