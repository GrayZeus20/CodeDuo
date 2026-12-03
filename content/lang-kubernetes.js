/* CodeDuo — blok konten: topik "Kubernetes".
 * 1 topik (kubernetes) × 31 pelajaran (10 Dasar, 10 Menengah, 11 Advance). Total 305 soal.
 * Engine di content.js (barrel) & app.js. Format tipe soal: mc | fill | arrange.
 * ESM murni: dipakai Vite (browser) & Node (test).
 */
'use strict';

const CONTENT_KUBERNETES = [
  {
    "id": "kubernetes",
    "name": "Kubernetes",
    "icon": "☸️",
    "color": "#326ce5",
    "desc": "Orkestrasi container: Pod, Deployment, Service, Ingress, dan GitOps",
    "lessons": [
      {
        "id": "kubernetes-1",
        "level": "Dasar",
        "title": "Pengenalan Kubernetes & Arsitektur Klaster",
        "exercises": [
          {
            "type": "arrange",
            "q": "Susun alur dasar menerapkan manifest aplikasi ke Kubernetes:",
            "blocks": [
              "kubectl config current-context",
              "kubectl apply -f deployment.yaml",
              "kubectl get pods",
              "kubectl logs deploy/web"
            ],
            "explain": "Cek konteks klaster, terapkan YAML, verifikasi Pod berjalan, lalu periksa log."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Pengenalan Kubernetes & Arsitektur Klaster), perintah atau konsep yang berfungsi untuk mengelola status global klaster, penjadwalan, dan API server adalah",
            "options": [
              "Control Plane",
              "kubectl describe pod",
              "kubectl rollout undo",
              "kube-system"
            ],
            "a": 0,
            "explain": "Control Plane digunakan untuk mengelola status global klaster, penjadwalan, dan API server."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Pengenalan Kubernetes & Arsitektur Klaster), perintah atau konsep yang berfungsi untuk mesin fisik atau virtual tempat Pod aplikasi dijalankan adalah",
            "options": [
              "RollingUpdate",
              "Worker Node",
              "Namespace",
              "kubectl get pods -l"
            ],
            "a": 1,
            "explain": "Worker Node digunakan untuk mesin fisik atau virtual tempat Pod aplikasi dijalankan."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Pengenalan Kubernetes & Arsitektur Klaster), perintah atau konsep yang berfungsi untuk pintu masuk utama seluruh permintaan REST dan perintah kubectl adalah",
            "options": [
              "Annotations",
              "Volume Mount Secret",
              "kube-apiserver",
              "livenessProbe"
            ],
            "a": 2,
            "explain": "kube-apiserver digunakan untuk pintu masuk utama seluruh permintaan REST dan perintah kubectl."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Pengenalan Kubernetes & Arsitektur Klaster), perintah atau konsep yang berfungsi untuk penyimpanan key-value terdistribusi tempat seluruh konfigurasi klaster tersimpan adalah",
            "options": [
              "--dry-run=client -o yaml",
              "resources.limits",
              "Gateway API",
              "etcd"
            ],
            "a": 3,
            "explain": "etcd digunakan untuk penyimpanan key-value terdistribusi tempat seluruh konfigurasi klaster tersimpan."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Pengenalan Kubernetes & Arsitektur Klaster), perintah atau konsep yang berfungsi untuk agen di setiap node yang memastikan container di dalam Pod tetap sehat adalah",
            "options": [
              "kubelet",
              "cert-manager",
              "ReclaimPolicy Retain",
              "Job"
            ],
            "a": 0,
            "explain": "kubelet digunakan untuk agen di setiap node yang memastikan container di dalam Pod tetap sehat."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Kubernetes berikut agar dapat mengelola status global klaster, penjadwalan, dan API server:",
            "code": "kubectl cluster-___",
            "accept": [
              "info"
            ],
            "explain": "Gunakan info untuk mengelola status global klaster, penjadwalan, dan API server."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Kubernetes berikut agar dapat mesin fisik atau virtual tempat Pod aplikasi dijalankan:",
            "code": "kubectl get ___",
            "accept": [
              "nodes",
              "node"
            ],
            "explain": "Gunakan nodes untuk mesin fisik atau virtual tempat Pod aplikasi dijalankan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `kube-apiserver` pada topik Pengenalan Kubernetes & Arsitektur Klaster di Kubernetes?",
            "options": [
              "mekanisme penahan penghapusan objek agar controller sempat membersihkan resource cloud luar",
              "menarik metrik /metrics secara berkala dari Pod dan komponen klaster Kubernetes",
              "pintu masuk utama seluruh permintaan REST dan perintah kubectl",
              "mengontrol kecepatan penggantian Pod selama RollingUpdate agar kapasitas tetap terjaga"
            ],
            "a": 2,
            "explain": "kube-apiserver berperan untuk pintu masuk utama seluruh permintaan REST dan perintah kubectl."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `etcd` pada topik Pengenalan Kubernetes & Arsitektur Klaster di Kubernetes?",
            "options": [
              "controller pengiriman progresif yang mengotomatiskan promosi atau rollback Canary berdasarkan metrik",
              "target batas kehilangan data maksimum dan waktu pemulihan layanan saat bencana",
              "galat saat klaster gagal menarik image akibat nama tag salah atau imagePullSecrets hilang",
              "penyimpanan key-value terdistribusi tempat seluruh konfigurasi klaster tersimpan"
            ],
            "a": 3,
            "explain": "etcd berperan untuk penyimpanan key-value terdistribusi tempat seluruh konfigurasi klaster tersimpan."
          }
        ]
      },
      {
        "id": "kubernetes-2",
        "level": "Dasar",
        "title": "Pod & Siklus Hidup Container",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Kubernetes (Pod & Siklus Hidup Container), perintah atau konsep yang berfungsi untuk unit terkecil yang dapat dijadwalkan Kubernetes berisi satu atau lebih container adalah",
            "options": [
              "Secret",
              "kubectl port-forward",
              "resources.requests",
              "Pod"
            ],
            "a": 3,
            "explain": "Pod digunakan untuk unit terkecil yang dapat dijadwalkan Kubernetes berisi satu atau lebih container."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Pod & Siklus Hidup Container), perintah atau konsep yang berfungsi untuk status saat container berulang kali gagal start dan menunggu jeda restart adalah",
            "options": [
              "CrashLoopBackOff",
              "failureThreshold",
              "Ingress Controller",
              "ReadWriteOnce (RWO)"
            ],
            "a": 0,
            "explain": "CrashLoopBackOff digunakan untuk status saat container berulang kali gagal start dan menunggu jeda restart."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Pod & Siklus Hidup Container), perintah atau konsep yang berfungsi untuk menampilkan detail lengkap event penjadwalan dan penyebab error sebuah Pod adalah",
            "options": [
              "StorageClass",
              "kubectl describe pod",
              "Stable Network Identity",
              "Metrics Server"
            ],
            "a": 1,
            "explain": "kubectl describe pod digunakan untuk menampilkan detail lengkap event penjadwalan dan penyebab error sebuah Pod."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Pod & Siklus Hidup Container), perintah atau konsep yang berfungsi untuk alamat jaringan bersama di mana container dalam satu Pod berkomunikasi via localhost adalah",
            "options": [
              "HorizontalPodAutoscaler (HPA)",
              "values.yaml",
              "Shared Pod IP",
              "Strategic Merge Patch"
            ],
            "a": 2,
            "explain": "Shared Pod IP digunakan untuk alamat jaringan bersama di mana container dalam satu Pod berkomunikasi via localhost."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Pod & Siklus Hidup Container), perintah atau konsep yang berfungsi untuk container persiapan yang harus tuntas sebelum container utama Pod mulai berjalan adalah",
            "options": [
              "configMapGenerator",
              "NetworkPolicy",
              "podAntiAffinity",
              "Init Container"
            ],
            "a": 3,
            "explain": "Init Container digunakan untuk container persiapan yang harus tuntas sebelum container utama Pod mulai berjalan."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Kubernetes berikut agar dapat unit terkecil yang dapat dijadwalkan Kubernetes berisi satu atau lebih container:",
            "code": "kubectl get ___",
            "accept": [
              "pods",
              "po"
            ],
            "explain": "Gunakan pods untuk unit terkecil yang dapat dijadwalkan Kubernetes berisi satu atau lebih container."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `CrashLoopBackOff` pada topik Pod & Siklus Hidup Container di Kubernetes?",
            "options": [
              "status saat container berulang kali gagal start dan menunggu jeda restart",
              "alat pencadangan dan migrasi manifest klaster beserta snapshot PersistentVolume",
              "memetakan rincian biaya cloud secara akurat per namespace, Deployment, atau tim",
              "berpindah antar klaster dev, staging, dan produksi secara aman lewat konfigurasi konteks"
            ],
            "a": 0,
            "explain": "CrashLoopBackOff berperan untuk status saat container berulang kali gagal start dan menunggu jeda restart."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Kubernetes berikut agar dapat menampilkan detail lengkap event penjadwalan dan penyebab error sebuah Pod:",
            "code": "kubectl ___ pod web-1",
            "accept": [
              "describe"
            ],
            "explain": "Gunakan describe untuk menampilkan detail lengkap event penjadwalan dan penyebab error sebuah Pod."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Shared Pod IP` pada topik Pod & Siklus Hidup Container di Kubernetes?",
            "options": [
              "pintu masuk utama seluruh permintaan REST dan perintah kubectl",
              "container persiapan yang harus tuntas sebelum container utama Pod mulai berjalan",
              "alamat jaringan bersama di mana container dalam satu Pod berkomunikasi via localhost",
              "membuka port statis (30000–32767) di setiap node untuk akses dari luar klaster"
            ],
            "a": 2,
            "explain": "Shared Pod IP berperan untuk alamat jaringan bersama di mana container dalam satu Pod berkomunikasi via localhost."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Init Container` pada topik Pod & Siklus Hidup Container di Kubernetes?",
            "options": [
              "tipe Service default yang hanya bisa diakses secara internal di dalam klaster",
              "membatasi total penggunaan CPU, memori, dan jumlah objek dalam satu namespace",
              "seleksi label berbasis operator himpunan seperti In, NotIn, dan Exists",
              "container persiapan yang harus tuntas sebelum container utama Pod mulai berjalan"
            ],
            "a": 3,
            "explain": "Init Container berperan untuk container persiapan yang harus tuntas sebelum container utama Pod mulai berjalan."
          }
        ]
      },
      {
        "id": "kubernetes-3",
        "level": "Dasar",
        "title": "Deployment & ReplicaSet",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Kubernetes (Deployment & ReplicaSet), perintah atau konsep yang berfungsi untuk mengelola pembaruan deklaratif dan jumlah replika Pod secara otomatis adalah",
            "options": [
              "volumeClaimTemplates",
              "ttlSecondsAfterFinished",
              "Deployment",
              "helm upgrade --install"
            ],
            "a": 2,
            "explain": "Deployment digunakan untuk mengelola pembaruan deklaratif dan jumlah replika Pod secara otomatis."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Deployment & ReplicaSet), perintah atau konsep yang berfungsi untuk memastikan jumlah salinan Pod aktif selalu sesuai field replicas yang diinginkan adalah",
            "options": [
              "Helm Chart",
              "kubectl apply -k",
              "kubectl auth can-i",
              "ReplicaSet"
            ],
            "a": 3,
            "explain": "ReplicaSet digunakan untuk memastikan jumlah salinan Pod aktif selalu sesuai field replicas yang diinginkan."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Deployment & ReplicaSet), perintah atau konsep yang berfungsi untuk mengubah jumlah replika Deployment secara cepat lewat CLI adalah",
            "options": [
              "kubectl scale",
              "Least Privilege RBAC",
              "nodeSelector",
              "Drift Detection"
            ],
            "a": 0,
            "explain": "kubectl scale digunakan untuk mengubah jumlah replika Deployment secara cepat lewat CLI."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Deployment & ReplicaSet), perintah atau konsep yang berfungsi untuk strategi pembaruan default yang mengganti Pod lama bertahap tanpa downtime adalah",
            "options": [
              "Argo CD",
              "RollingUpdate",
              "Pod Security Admission",
              "mTLS Otomatis"
            ],
            "a": 1,
            "explain": "RollingUpdate digunakan untuk strategi pembaruan default yang mengganti Pod lama bertahap tanpa downtime."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Deployment & ReplicaSet), perintah atau konsep yang berfungsi untuk mengembalikan Deployment ke revisi sebelumnya saat rilis baru bermasalah adalah",
            "options": [
              "Informer & Watch Cache",
              "ServiceMonitor",
              "kubectl rollout undo",
              "Shadow Traffic (Mirroring)"
            ],
            "a": 2,
            "explain": "kubectl rollout undo digunakan untuk mengembalikan Deployment ke revisi sebelumnya saat rilis baru bermasalah."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Kubernetes berikut agar dapat mengelola pembaruan deklaratif dan jumlah replika Pod secara otomatis:",
            "code": "kind: ___\nmetadata:\n  name: web",
            "accept": [
              "Deployment"
            ],
            "explain": "Gunakan Deployment untuk mengelola pembaruan deklaratif dan jumlah replika Pod secara otomatis."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `ReplicaSet` pada topik Deployment & ReplicaSet di Kubernetes?",
            "options": [
              "menampilkan detail lengkap event penjadwalan dan penyebab error sebuah Pod",
              "mengembalikan Deployment ke revisi sebelumnya saat rilis baru bermasalah",
              "namespace bawaan tempat komponen inti Kubernetes seperti CoreDNS berjalan",
              "memastikan jumlah salinan Pod aktif selalu sesuai field replicas yang diinginkan"
            ],
            "a": 3,
            "explain": "ReplicaSet berperan untuk memastikan jumlah salinan Pod aktif selalu sesuai field replicas yang diinginkan."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Kubernetes berikut agar dapat mengubah jumlah replika Deployment secara cepat lewat CLI:",
            "code": "kubectl ___ deploy/web --replicas=3",
            "accept": [
              "scale"
            ],
            "explain": "Gunakan scale untuk mengubah jumlah replika Deployment secara cepat lewat CLI."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `RollingUpdate` pada topik Deployment & ReplicaSet di Kubernetes?",
            "options": [
              "memasang isi Secret sebagai berkas read-only di dalam direktori container",
              "strategi pembaruan default yang mengganti Pod lama bertahap tanpa downtime",
              "mendeteksi aplikasi yang macet/deadlock agar kubelet me-restart container otomatis",
              "satuan alokasi CPU Kubernetes di mana 500m setara dengan setengah core"
            ],
            "a": 1,
            "explain": "RollingUpdate berperan untuk strategi pembaruan default yang mengganti Pod lama bertahap tanpa downtime."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Kubernetes berikut agar dapat mengembalikan Deployment ke revisi sebelumnya saat rilis baru bermasalah:",
            "code": "kubectl rollout ___ deploy/web",
            "accept": [
              "undo"
            ],
            "explain": "Gunakan undo untuk mengembalikan Deployment ke revisi sebelumnya saat rilis baru bermasalah."
          }
        ]
      },
      {
        "id": "kubernetes-4",
        "level": "Dasar",
        "title": "Service & Service Discovery",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Kubernetes (Service & Service Discovery), perintah atau konsep yang berfungsi untuk tipe Service default yang hanya bisa diakses secara internal di dalam klaster adalah",
            "options": [
              "namespaceSelector",
              "ClusterIP",
              "GitOps",
              "allowPrivilegeEscalation: false"
            ],
            "a": 1,
            "explain": "ClusterIP digunakan untuk tipe Service default yang hanya bisa diakses secara internal di dalam klaster."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Service & Service Discovery), perintah atau konsep yang berfungsi untuk membuka port statis (30000–32767) di setiap node untuk akses dari luar klaster adalah",
            "options": [
              "readOnlyRootFilesystem",
              "Finalizer",
              "NodePort",
              "Prometheus Scraping"
            ],
            "a": 2,
            "explain": "NodePort digunakan untuk membuka port statis (30000–32767) di setiap node untuk akses dari luar klaster."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Service & Service Discovery), perintah atau konsep yang berfungsi untuk menyediakan penyeimbang beban eksternal otomatis pada penyedia cloud adalah",
            "options": [
              "Ambient / Sidecarless Mesh",
              "Argo Rollouts",
              "RPO & RTO",
              "LoadBalancer"
            ],
            "a": 3,
            "explain": "LoadBalancer digunakan untuk menyediakan penyeimbang beban eksternal otomatis pada penyedia cloud."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Service & Service Discovery), perintah atau konsep yang berfungsi untuk layanan DNS internal yang menerjemahkan nama Service menjadi alamat IP klaster adalah",
            "options": [
              "CoreDNS",
              "Multi-AZ Cluster",
              "Scale-to-Zero Staging",
              "Cluster Federation"
            ],
            "a": 0,
            "explain": "CoreDNS digunakan untuk layanan DNS internal yang menerjemahkan nama Service menjadi alamat IP klaster."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Service & Service Discovery), perintah atau konsep yang berfungsi untuk mencocokkan label Pod target agar trafik Service diteruskan ke endpoint yang tepat adalah",
            "options": [
              "kubeconfig Context",
              "selector",
              "HPA + Right-Sizing",
              "kubelet"
            ],
            "a": 1,
            "explain": "selector digunakan untuk mencocokkan label Pod target agar trafik Service diteruskan ke endpoint yang tepat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `ClusterIP` pada topik Service & Service Discovery di Kubernetes?",
            "options": [
              "pasangan key-value terindeks untuk memilih dan mengelompokkan objek Kubernetes",
              "tipe Service default yang hanya bisa diakses secara internal di dalam klaster",
              "menyuntikkan seluruh pasangan kunci dari ConfigMap atau Secret sebagai ENV container",
              "menghasilkan kerangka manifest YAML tanpa benar-benar membuat objek di klaster"
            ],
            "a": 1,
            "explain": "ClusterIP berperan untuk tipe Service default yang hanya bisa diakses secara internal di dalam klaster."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `NodePort` pada topik Service & Service Discovery di Kubernetes?",
            "options": [
              "meneruskan port lokal laptop langsung ke Pod atau Service klaster tanpa expose publik",
              "jaminan minimum CPU dan memori yang dipakai kube-scheduler memilih node",
              "membuka port statis (30000–32767) di setiap node untuk akses dari luar klaster",
              "mengotomatiskan penerbitan dan perpanjangan sertifikat TLS Let’s Encrypt di klaster"
            ],
            "a": 2,
            "explain": "NodePort berperan untuk membuka port statis (30000–32767) di setiap node untuk akses dari luar klaster."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `LoadBalancer` pada topik Service & Service Discovery di Kubernetes?",
            "options": [
              "komponen proxy seperti NGINX atau Traefik yang mengeksekusi aturan objek Ingress",
              "mode akses volume yang dapat dipasang baca-tulis oleh satu node sekaligus",
              "menjalankan tepat satu salinan Pod agen (mis. collector log/metrik) di setiap node klaster",
              "menyediakan penyeimbang beban eksternal otomatis pada penyedia cloud"
            ],
            "a": 3,
            "explain": "LoadBalancer berperan untuk menyediakan penyeimbang beban eksternal otomatis pada penyedia cloud."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `CoreDNS` pada topik Service & Service Discovery di Kubernetes?",
            "options": [
              "layanan DNS internal yang menerjemahkan nama Service menjadi alamat IP klaster",
              "mempertahankan hostname tetap bagi tiap replika meski Pod dijadwalkan ulang",
              "komponen pengumpul metrik resource dasar yang dibutuhkan HPA dan kubectl top",
              "mengembalikan rilis aplikasi Helm ke nomor revisi sebelumnya secara instan"
            ],
            "a": 0,
            "explain": "CoreDNS berperan untuk layanan DNS internal yang menerjemahkan nama Service menjadi alamat IP klaster."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Kubernetes berikut agar dapat mencocokkan label Pod target agar trafik Service diteruskan ke endpoint yang tepat:",
            "code": "spec:\n  ___:\n    app: api",
            "accept": [
              "selector"
            ],
            "explain": "Gunakan selector untuk mencocokkan label Pod target agar trafik Service diteruskan ke endpoint yang tepat."
          }
        ]
      },
      {
        "id": "kubernetes-5",
        "level": "Dasar",
        "title": "Namespace & Isolasi Lingkungan",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Kubernetes (Namespace & Isolasi Lingkungan), perintah atau konsep yang berfungsi untuk memisahkan sumber daya klaster secara logis seperti staging dan production adalah",
            "options": [
              "Namespace",
              "kube-state-metrics",
              "Velero",
              "Kubecost / OpenCost"
            ],
            "a": 0,
            "explain": "Namespace digunakan untuk memisahkan sumber daya klaster secara logis seperti staging dan production."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Namespace & Isolasi Lingkungan), perintah atau konsep yang berfungsi untuk namespace bawaan tempat komponen inti Kubernetes seperti CoreDNS berjalan adalah",
            "options": [
              "Karpenter",
              "kube-system",
              "kubectl get events --sort-by",
              "RBAC + NetworkPolicy + Non-Root"
            ],
            "a": 1,
            "explain": "kube-system digunakan untuk namespace bawaan tempat komponen inti Kubernetes seperti CoreDNS berjalan."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Namespace & Isolasi Lingkungan), perintah atau konsep yang berfungsi untuk membatasi total penggunaan CPU, memori, dan jumlah objek dalam satu namespace adalah",
            "options": [
              "Deployment + Probes + PDB",
              "kube-apiserver",
              "ResourceQuota",
              "Init Container"
            ],
            "a": 2,
            "explain": "ResourceQuota digunakan untuk membatasi total penggunaan CPU, memori, dan jumlah objek dalam satu namespace."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Namespace & Isolasi Lingkungan), perintah atau konsep yang berfungsi untuk menetapkan batas permintaan dan limit resource default untuk tiap container di namespace adalah",
            "options": [
              "Shared Pod IP",
              "ClusterIP",
              "ResourceQuota",
              "LimitRange"
            ],
            "a": 3,
            "explain": "LimitRange digunakan untuk menetapkan batas permintaan dan limit resource default untuk tiap container di namespace."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Namespace & Isolasi Lingkungan), perintah atau konsep yang berfungsi untuk format alamat lintas namespace svc.namespace.svc.cluster.local adalah",
            "options": [
              "FQDN Service",
              "kube-system",
              "matchLabels",
              "kubectl apply -f"
            ],
            "a": 0,
            "explain": "FQDN Service digunakan untuk format alamat lintas namespace svc.namespace.svc.cluster.local."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Kubernetes berikut agar dapat memisahkan sumber daya klaster secara logis seperti staging dan production:",
            "code": "kubectl get pods ___ staging",
            "accept": [
              "-n",
              "--namespace"
            ],
            "explain": "Gunakan -n untuk memisahkan sumber daya klaster secara logis seperti staging dan production."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `kube-system` pada topik Namespace & Isolasi Lingkungan di Kubernetes?",
            "options": [
              "membersihkan otomatis objek Job yang sudah selesai agar etcd tetap rapi",
              "namespace bawaan tempat komponen inti Kubernetes seperti CoreDNS berjalan",
              "memasang rilis baru atau memperbarui rilis Helm yang sudah ada secara idempoten",
              "membuat ConfigMap dengan akhiran hash otomatis agar Pod restart saat isi berubah"
            ],
            "a": 1,
            "explain": "kube-system berperan untuk namespace bawaan tempat komponen inti Kubernetes seperti CoreDNS berjalan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `ResourceQuota` pada topik Namespace & Isolasi Lingkungan di Kubernetes?",
            "options": [
              "menerapkan direktori Kustomize langsung menggunakan dukungan bawaan kubectl",
              "menguji apakah pengguna atau ServiceAccount tertentu memiliki hak melakukan aksi spesifik",
              "membatasi total penggunaan CPU, memori, dan jumlah objek dalam satu namespace",
              "menolak penjadwalan Pod sembarangan pada node khusus kecuali Pod membawa izin toleration"
            ],
            "a": 2,
            "explain": "ResourceQuota berperan untuk membatasi total penggunaan CPU, memori, dan jumlah objek dalam satu namespace."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `LimitRange` pada topik Namespace & Isolasi Lingkungan di Kubernetes?",
            "options": [
              "menempatkan Pod pada node yang memiliki label perangkat keras tertentu (mis. SSD/GPU)",
              "mendeteksi perubahan manual di klaster yang menyimpang dari manifest di repositori",
              "mesin kebijakan admission yang memvalidasi setiap manifest sebelum diterima API server",
              "menetapkan batas permintaan dan limit resource default untuk tiap container di namespace"
            ],
            "a": 3,
            "explain": "LimitRange berperan untuk menetapkan batas permintaan dan limit resource default untuk tiap container di namespace."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `FQDN Service` pada topik Namespace & Isolasi Lingkungan di Kubernetes?",
            "options": [
              "format alamat lintas namespace svc.namespace.svc.cluster.local",
              "penegakan standar keamanan bawaan (Privileged, Baseline, Restricted) pada tingkat namespace",
              "mengenkripsi dan mengautentikasi seluruh komunikasi antar layanan di dalam klaster secara transparan",
              "agen pengumpul log ringan DaemonSet yang mengirim log container ke penyimpanan terpusat"
            ],
            "a": 0,
            "explain": "FQDN Service berperan untuk format alamat lintas namespace svc.namespace.svc.cluster.local."
          }
        ]
      },
      {
        "id": "kubernetes-6",
        "level": "Dasar",
        "title": "Labels, Selectors & Annotations",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Kubernetes (Labels, Selectors & Annotations), perintah atau konsep yang berfungsi untuk pasangan key-value terindeks untuk memilih dan mengelompokkan objek Kubernetes adalah",
            "options": [
              "Control Plane",
              "kubectl describe pod",
              "kubectl rollout undo",
              "Labels"
            ],
            "a": 3,
            "explain": "Labels digunakan untuk pasangan key-value terindeks untuk memilih dan mengelompokkan objek Kubernetes."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Labels, Selectors & Annotations), perintah atau konsep yang berfungsi untuk metadata non-pengenal seperti catatan rilis atau konfigurasi Ingress controller adalah",
            "options": [
              "Annotations",
              "RollingUpdate",
              "Namespace",
              "kubectl get pods -l"
            ],
            "a": 0,
            "explain": "Annotations digunakan untuk metadata non-pengenal seperti catatan rilis atau konfigurasi Ingress controller."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Labels, Selectors & Annotations), perintah atau konsep yang berfungsi untuk menyaring daftar Pod berdasarkan pencocokan label tertentu adalah",
            "options": [
              "Annotations",
              "kubectl get pods -l",
              "Volume Mount Secret",
              "livenessProbe"
            ],
            "a": 1,
            "explain": "kubectl get pods -l digunakan untuk menyaring daftar Pod berdasarkan pencocokan label tertentu."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Labels, Selectors & Annotations), perintah atau konsep yang berfungsi untuk mendefinisikan pasangan label wajib pada spec selector Deployment adalah",
            "options": [
              "--dry-run=client -o yaml",
              "resources.limits",
              "matchLabels",
              "Gateway API"
            ],
            "a": 2,
            "explain": "matchLabels digunakan untuk mendefinisikan pasangan label wajib pada spec selector Deployment."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Labels, Selectors & Annotations), perintah atau konsep yang berfungsi untuk seleksi label berbasis operator himpunan seperti In, NotIn, dan Exists adalah",
            "options": [
              "cert-manager",
              "ReclaimPolicy Retain",
              "Job",
              "matchExpressions"
            ],
            "a": 3,
            "explain": "matchExpressions digunakan untuk seleksi label berbasis operator himpunan seperti In, NotIn, dan Exists."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Labels` pada topik Labels, Selectors & Annotations di Kubernetes?",
            "options": [
              "mendefinisikan izin akses lintas seluruh namespace atau objek tingkat klaster seperti Node",
              "membatasi koneksi keluar Pod agar hanya bisa menghubungi database atau domain sah",
              "agen sinkronisasi deklaratif yang otomatis menyelaraskan klaster dengan commit Git",
              "pasangan key-value terindeks untuk memilih dan mengelompokkan objek Kubernetes"
            ],
            "a": 3,
            "explain": "Labels berperan untuk pasangan key-value terindeks untuk memilih dan mengelompokkan objek Kubernetes."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Annotations` pada topik Labels, Selectors & Annotations di Kubernetes?",
            "options": [
              "metadata non-pengenal seperti catatan rilis atau konfigurasi Ingress controller",
              "menjadikan repositori Git sebagai satu-satunya sumber kebenaran status klaster",
              "menutup celah peningkatan hak akses proses anak di dalam container",
              "mengurangi beban API server dengan memantau perubahan objek melalui event streaming"
            ],
            "a": 0,
            "explain": "Annotations berperan untuk metadata non-pengenal seperti catatan rilis atau konfigurasi Ingress controller."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Kubernetes berikut agar dapat menyaring daftar Pod berdasarkan pencocokan label tertentu:",
            "code": "kubectl get pods ___ app=web",
            "accept": [
              "-l",
              "--selector"
            ],
            "explain": "Gunakan -l untuk menyaring daftar Pod berdasarkan pencocokan label tertentu."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `matchLabels` pada topik Labels, Selectors & Annotations di Kubernetes?",
            "options": [
              "controller pengiriman progresif yang mengotomatiskan promosi atau rollback Canary berdasarkan metrik",
              "target batas kehilangan data maksimum dan waktu pemulihan layanan saat bencana",
              "mendefinisikan pasangan label wajib pada spec selector Deployment",
              "galat saat klaster gagal menarik image akibat nama tag salah atau imagePullSecrets hilang"
            ],
            "a": 2,
            "explain": "matchLabels berperan untuk mendefinisikan pasangan label wajib pada spec selector Deployment."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `matchExpressions` pada topik Labels, Selectors & Annotations di Kubernetes?",
            "options": [
              "menurunkan replika lingkungan pengembangan di luar jam kerja untuk menghemat tagihan",
              "mendistribusikan aplikasi ke beberapa wilayah geografis demi latensi rendah dan redundansi",
              "menjamin setiap perubahan klaster teraudit, konsisten, dan mudah di-rollback via Git",
              "seleksi label berbasis operator himpunan seperti In, NotIn, dan Exists"
            ],
            "a": 3,
            "explain": "matchExpressions berperan untuk seleksi label berbasis operator himpunan seperti In, NotIn, dan Exists."
          }
        ]
      },
      {
        "id": "kubernetes-7",
        "level": "Dasar",
        "title": "ConfigMap & Secrets",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Kubernetes (ConfigMap & Secrets), perintah atau konsep yang berfungsi untuk menyimpan konfigurasi non-sensitif terpisah dari image container adalah",
            "options": [
              "Secret",
              "kubectl port-forward",
              "ConfigMap",
              "resources.requests"
            ],
            "a": 2,
            "explain": "ConfigMap digunakan untuk menyimpan konfigurasi non-sensitif terpisah dari image container."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (ConfigMap & Secrets), perintah atau konsep yang berfungsi untuk menyimpan data sensitif seperti token API dan sertifikat TLS terenkripsi di etcd adalah",
            "options": [
              "failureThreshold",
              "Ingress Controller",
              "ReadWriteOnce (RWO)",
              "Secret"
            ],
            "a": 3,
            "explain": "Secret digunakan untuk menyimpan data sensitif seperti token API dan sertifikat TLS terenkripsi di etcd."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (ConfigMap & Secrets), perintah atau konsep yang berfungsi untuk menyuntikkan seluruh pasangan kunci dari ConfigMap atau Secret sebagai ENV container adalah",
            "options": [
              "envFrom",
              "StorageClass",
              "Stable Network Identity",
              "Metrics Server"
            ],
            "a": 0,
            "explain": "envFrom digunakan untuk menyuntikkan seluruh pasangan kunci dari ConfigMap atau Secret sebagai ENV container."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (ConfigMap & Secrets), perintah atau konsep yang berfungsi untuk memasang isi Secret sebagai berkas read-only di dalam direktori container adalah",
            "options": [
              "HorizontalPodAutoscaler (HPA)",
              "Volume Mount Secret",
              "values.yaml",
              "Strategic Merge Patch"
            ],
            "a": 1,
            "explain": "Volume Mount Secret digunakan untuk memasang isi Secret sebagai berkas read-only di dalam direktori container."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (ConfigMap & Secrets), perintah atau konsep yang berfungsi untuk menyinkronkan rahasia dari Vault atau AWS Secrets Manager ke Kubernetes Secret adalah",
            "options": [
              "configMapGenerator",
              "NetworkPolicy",
              "External Secrets Operator",
              "podAntiAffinity"
            ],
            "a": 2,
            "explain": "External Secrets Operator digunakan untuk menyinkronkan rahasia dari Vault atau AWS Secrets Manager ke Kubernetes Secret."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Kubernetes berikut agar dapat menyimpan konfigurasi non-sensitif terpisah dari image container:",
            "code": "kubectl create ___ app-cfg --from-literal=MODE=prod",
            "accept": [
              "configmap",
              "cm"
            ],
            "explain": "Gunakan configmap untuk menyimpan konfigurasi non-sensitif terpisah dari image container."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Kubernetes berikut agar dapat menyimpan data sensitif seperti token API dan sertifikat TLS terenkripsi di etcd:",
            "code": "kind: ___\ntype: Opaque",
            "accept": [
              "Secret"
            ],
            "explain": "Gunakan Secret untuk menyimpan data sensitif seperti token API dan sertifikat TLS terenkripsi di etcd."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `envFrom` pada topik ConfigMap & Secrets di Kubernetes?",
            "options": [
              "menyuntikkan seluruh pasangan kunci dari ConfigMap atau Secret sebagai ENV container",
              "mengurutkan kronologi kejadian klaster terbaru guna mempercepat analisis akar masalah",
              "pertahanan berlapis untuk mengisolasi izin, jaringan, dan hak akses proses container",
              "penyimpanan key-value terdistribusi tempat seluruh konfigurasi klaster tersimpan"
            ],
            "a": 0,
            "explain": "envFrom berperan untuk menyuntikkan seluruh pasangan kunci dari ConfigMap atau Secret sebagai ENV container."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Volume Mount Secret` pada topik ConfigMap & Secrets di Kubernetes?",
            "options": [
              "pintu masuk utama seluruh permintaan REST dan perintah kubectl",
              "memasang isi Secret sebagai berkas read-only di dalam direktori container",
              "container persiapan yang harus tuntas sebelum container utama Pod mulai berjalan",
              "membuka port statis (30000–32767) di setiap node untuk akses dari luar klaster"
            ],
            "a": 1,
            "explain": "Volume Mount Secret berperan untuk memasang isi Secret sebagai berkas read-only di dalam direktori container."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `External Secrets Operator` pada topik ConfigMap & Secrets di Kubernetes?",
            "options": [
              "tipe Service default yang hanya bisa diakses secara internal di dalam klaster",
              "membatasi total penggunaan CPU, memori, dan jumlah objek dalam satu namespace",
              "menyinkronkan rahasia dari Vault atau AWS Secrets Manager ke Kubernetes Secret",
              "seleksi label berbasis operator himpunan seperti In, NotIn, dan Exists"
            ],
            "a": 2,
            "explain": "External Secrets Operator berperan untuk menyinkronkan rahasia dari Vault atau AWS Secrets Manager ke Kubernetes Secret."
          }
        ]
      },
      {
        "id": "kubernetes-8",
        "level": "Dasar",
        "title": "kubectl & Deklaratif YAML",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Kubernetes (kubectl & Deklaratif YAML), perintah atau konsep yang berfungsi untuk menerapkan atau memperbarui konfigurasi objek secara deklaratif dari berkas YAML adalah",
            "options": [
              "volumeClaimTemplates",
              "kubectl apply -f",
              "ttlSecondsAfterFinished",
              "helm upgrade --install"
            ],
            "a": 1,
            "explain": "kubectl apply -f digunakan untuk menerapkan atau memperbarui konfigurasi objek secara deklaratif dari berkas YAML."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (kubectl & Deklaratif YAML), perintah atau konsep yang berfungsi untuk memantau aliran log stdout container di dalam Pod secara langsung adalah",
            "options": [
              "Helm Chart",
              "kubectl apply -k",
              "kubectl logs -f",
              "kubectl auth can-i"
            ],
            "a": 2,
            "explain": "kubectl logs -f digunakan untuk memantau aliran log stdout container di dalam Pod secara langsung."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (kubectl & Deklaratif YAML), perintah atau konsep yang berfungsi untuk membuka sesi shell interaktif ke dalam container Pod untuk debugging adalah",
            "options": [
              "Least Privilege RBAC",
              "nodeSelector",
              "Drift Detection",
              "kubectl exec -it"
            ],
            "a": 3,
            "explain": "kubectl exec -it digunakan untuk membuka sesi shell interaktif ke dalam container Pod untuk debugging."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (kubectl & Deklaratif YAML), perintah atau konsep yang berfungsi untuk meneruskan port lokal laptop langsung ke Pod atau Service klaster tanpa expose publik adalah",
            "options": [
              "kubectl port-forward",
              "Argo CD",
              "Pod Security Admission",
              "mTLS Otomatis"
            ],
            "a": 0,
            "explain": "kubectl port-forward digunakan untuk meneruskan port lokal laptop langsung ke Pod atau Service klaster tanpa expose publik."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (kubectl & Deklaratif YAML), perintah atau konsep yang berfungsi untuk menghasilkan kerangka manifest YAML tanpa benar-benar membuat objek di klaster adalah",
            "options": [
              "Informer & Watch Cache",
              "--dry-run=client -o yaml",
              "ServiceMonitor",
              "Shadow Traffic (Mirroring)"
            ],
            "a": 1,
            "explain": "--dry-run=client -o yaml digunakan untuk menghasilkan kerangka manifest YAML tanpa benar-benar membuat objek di klaster."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Kubernetes berikut agar dapat menerapkan atau memperbarui konfigurasi objek secara deklaratif dari berkas YAML:",
            "code": "kubectl ___ -f app.yaml",
            "accept": [
              "apply"
            ],
            "explain": "Gunakan apply untuk menerapkan atau memperbarui konfigurasi objek secara deklaratif dari berkas YAML."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Kubernetes berikut agar dapat memantau aliran log stdout container di dalam Pod secara langsung:",
            "code": "kubectl ___ -f web-1",
            "accept": [
              "logs"
            ],
            "explain": "Gunakan logs untuk memantau aliran log stdout container di dalam Pod secara langsung."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Kubernetes berikut agar dapat membuka sesi shell interaktif ke dalam container Pod untuk debugging:",
            "code": "kubectl ___ -it web-1 -- sh",
            "accept": [
              "exec"
            ],
            "explain": "Gunakan exec untuk membuka sesi shell interaktif ke dalam container Pod untuk debugging."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `kubectl port-forward` pada topik kubectl & Deklaratif YAML di Kubernetes?",
            "options": [
              "meneruskan port lokal laptop langsung ke Pod atau Service klaster tanpa expose publik",
              "memasang isi Secret sebagai berkas read-only di dalam direktori container",
              "mendeteksi aplikasi yang macet/deadlock agar kubelet me-restart container otomatis",
              "satuan alokasi CPU Kubernetes di mana 500m setara dengan setengah core"
            ],
            "a": 0,
            "explain": "kubectl port-forward berperan untuk meneruskan port lokal laptop langsung ke Pod atau Service klaster tanpa expose publik."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `--dry-run=client -o yaml` pada topik kubectl & Deklaratif YAML di Kubernetes?",
            "options": [
              "batas maksimum CPU dan memori yang tidak boleh dilampaui container",
              "menghasilkan kerangka manifest YAML tanpa benar-benar membuat objek di klaster",
              "standar perutean modern penerus Ingress dengan pemisahan peran infrastruktur dan aplikasi",
              "mengelola beban kerja stateful seperti database dengan nama Pod dan penyimpanan stabil"
            ],
            "a": 1,
            "explain": "--dry-run=client -o yaml berperan untuk menghasilkan kerangka manifest YAML tanpa benar-benar membuat objek di klaster."
          }
        ]
      },
      {
        "id": "kubernetes-9",
        "level": "Dasar",
        "title": "Probes: Liveness, Readiness & Startup",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Kubernetes (Probes: Liveness, Readiness & Startup), perintah atau konsep yang berfungsi untuk mendeteksi aplikasi yang macet/deadlock agar kubelet me-restart container otomatis adalah",
            "options": [
              "livenessProbe",
              "namespaceSelector",
              "GitOps",
              "allowPrivilegeEscalation: false"
            ],
            "a": 0,
            "explain": "livenessProbe digunakan untuk mendeteksi aplikasi yang macet/deadlock agar kubelet me-restart container otomatis."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Probes: Liveness, Readiness & Startup), perintah atau konsep yang berfungsi untuk menentukan apakah Pod sudah siap menerima trafik dari Service atau harus dikeluarkan dulu adalah",
            "options": [
              "readOnlyRootFilesystem",
              "readinessProbe",
              "Finalizer",
              "Prometheus Scraping"
            ],
            "a": 1,
            "explain": "readinessProbe digunakan untuk menentukan apakah Pod sudah siap menerima trafik dari Service atau harus dikeluarkan dulu."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Probes: Liveness, Readiness & Startup), perintah atau konsep yang berfungsi untuk memberi waktu inisialisasi lebih lama bagi aplikasi lambat sebelum liveness aktif adalah",
            "options": [
              "Ambient / Sidecarless Mesh",
              "Argo Rollouts",
              "startupProbe",
              "RPO & RTO"
            ],
            "a": 2,
            "explain": "startupProbe digunakan untuk memberi waktu inisialisasi lebih lama bagi aplikasi lambat sebelum liveness aktif."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Probes: Liveness, Readiness & Startup), perintah atau konsep yang berfungsi untuk memeriksa kesehatan container dengan mengirim permintaan HTTP ke endpoint seperti /healthz adalah",
            "options": [
              "Multi-AZ Cluster",
              "Scale-to-Zero Staging",
              "Cluster Federation",
              "httpGet probe"
            ],
            "a": 3,
            "explain": "httpGet probe digunakan untuk memeriksa kesehatan container dengan mengirim permintaan HTTP ke endpoint seperti /healthz."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Probes: Liveness, Readiness & Startup), perintah atau konsep yang berfungsi untuk jumlah kegagalan beruntun sebelum probe menandai container tidak sehat adalah",
            "options": [
              "failureThreshold",
              "kubeconfig Context",
              "HPA + Right-Sizing",
              "kubelet"
            ],
            "a": 0,
            "explain": "failureThreshold digunakan untuk jumlah kegagalan beruntun sebelum probe menandai container tidak sehat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `livenessProbe` pada topik Probes: Liveness, Readiness & Startup di Kubernetes?",
            "options": [
              "mendeteksi aplikasi yang macet/deadlock agar kubelet me-restart container otomatis",
              "pasangan key-value terindeks untuk memilih dan mengelompokkan objek Kubernetes",
              "menyuntikkan seluruh pasangan kunci dari ConfigMap atau Secret sebagai ENV container",
              "menghasilkan kerangka manifest YAML tanpa benar-benar membuat objek di klaster"
            ],
            "a": 0,
            "explain": "livenessProbe berperan untuk mendeteksi aplikasi yang macet/deadlock agar kubelet me-restart container otomatis."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `readinessProbe` pada topik Probes: Liveness, Readiness & Startup di Kubernetes?",
            "options": [
              "meneruskan port lokal laptop langsung ke Pod atau Service klaster tanpa expose publik",
              "menentukan apakah Pod sudah siap menerima trafik dari Service atau harus dikeluarkan dulu",
              "jaminan minimum CPU dan memori yang dipakai kube-scheduler memilih node",
              "mengotomatiskan penerbitan dan perpanjangan sertifikat TLS Let’s Encrypt di klaster"
            ],
            "a": 1,
            "explain": "readinessProbe berperan untuk menentukan apakah Pod sudah siap menerima trafik dari Service atau harus dikeluarkan dulu."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `startupProbe` pada topik Probes: Liveness, Readiness & Startup di Kubernetes?",
            "options": [
              "komponen proxy seperti NGINX atau Traefik yang mengeksekusi aturan objek Ingress",
              "mode akses volume yang dapat dipasang baca-tulis oleh satu node sekaligus",
              "memberi waktu inisialisasi lebih lama bagi aplikasi lambat sebelum liveness aktif",
              "menjalankan tepat satu salinan Pod agen (mis. collector log/metrik) di setiap node klaster"
            ],
            "a": 2,
            "explain": "startupProbe berperan untuk memberi waktu inisialisasi lebih lama bagi aplikasi lambat sebelum liveness aktif."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `httpGet probe` pada topik Probes: Liveness, Readiness & Startup di Kubernetes?",
            "options": [
              "mempertahankan hostname tetap bagi tiap replika meski Pod dijadwalkan ulang",
              "komponen pengumpul metrik resource dasar yang dibutuhkan HPA dan kubectl top",
              "mengembalikan rilis aplikasi Helm ke nomor revisi sebelumnya secara instan",
              "memeriksa kesehatan container dengan mengirim permintaan HTTP ke endpoint seperti /healthz"
            ],
            "a": 3,
            "explain": "httpGet probe berperan untuk memeriksa kesehatan container dengan mengirim permintaan HTTP ke endpoint seperti /healthz."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `failureThreshold` pada topik Probes: Liveness, Readiness & Startup di Kubernetes?",
            "options": [
              "jumlah kegagalan beruntun sebelum probe menandai container tidak sehat",
              "berkas parameter konfigurasi untuk mengganti variabel lingkungan pada Helm Chart",
              "menimpa hanya field tertentu dari manifest dasar tanpa menyalin seluruh file YAML",
              "memblokir seluruh trafik masuk ke Pod kecuali yang secara eksplisit diizinkan aturan"
            ],
            "a": 0,
            "explain": "failureThreshold berperan untuk jumlah kegagalan beruntun sebelum probe menandai container tidak sehat."
          }
        ]
      },
      {
        "id": "kubernetes-10",
        "level": "Dasar",
        "title": "Requests & Limits Resource",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Kubernetes (Requests & Limits Resource), perintah atau konsep yang berfungsi untuk jaminan minimum CPU dan memori yang dipakai kube-scheduler memilih node adalah",
            "options": [
              "kube-state-metrics",
              "Velero",
              "Kubecost / OpenCost",
              "resources.requests"
            ],
            "a": 3,
            "explain": "resources.requests digunakan untuk jaminan minimum CPU dan memori yang dipakai kube-scheduler memilih node."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Requests & Limits Resource), perintah atau konsep yang berfungsi untuk batas maksimum CPU dan memori yang tidak boleh dilampaui container adalah",
            "options": [
              "resources.limits",
              "Karpenter",
              "kubectl get events --sort-by",
              "RBAC + NetworkPolicy + Non-Root"
            ],
            "a": 0,
            "explain": "resources.limits digunakan untuk batas maksimum CPU dan memori yang tidak boleh dilampaui container."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Requests & Limits Resource), perintah atau konsep yang berfungsi untuk satuan alokasi CPU Kubernetes di mana 500m setara dengan setengah core adalah",
            "options": [
              "Deployment + Probes + PDB",
              "Millicore (500m)",
              "kube-apiserver",
              "Init Container"
            ],
            "a": 1,
            "explain": "Millicore (500m) digunakan untuk satuan alokasi CPU Kubernetes di mana 500m setara dengan setengah core."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Requests & Limits Resource), perintah atau konsep yang berfungsi untuk penghentian paksa container oleh kernel saat pemakaian RAM melewati batas limit memori adalah",
            "options": [
              "Shared Pod IP",
              "ClusterIP",
              "OOMKilled",
              "ResourceQuota"
            ],
            "a": 2,
            "explain": "OOMKilled digunakan untuk penghentian paksa container oleh kernel saat pemakaian RAM melewati batas limit memori."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Requests & Limits Resource), perintah atau konsep yang berfungsi untuk kelas prioritas tertinggi saat nilai requests dan limits CPU/RAM disetel identik adalah",
            "options": [
              "kube-system",
              "matchLabels",
              "kubectl apply -f",
              "QoS Guaranteed"
            ],
            "a": 3,
            "explain": "QoS Guaranteed digunakan untuk kelas prioritas tertinggi saat nilai requests dan limits CPU/RAM disetel identik."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `resources.requests` pada topik Requests & Limits Resource di Kubernetes?",
            "options": [
              "permintaan ruang penyimpanan dengan ukuran dan mode akses tertentu oleh aplikasi",
              "memulai dan menghentikan Pod StatefulSet secara berurutan (db-0, db-1, db-2)",
              "menambah atau mengurangi jumlah replika Pod otomatis sesuai beban CPU/memori",
              "jaminan minimum CPU dan memori yang dipakai kube-scheduler memilih node"
            ],
            "a": 3,
            "explain": "resources.requests berperan untuk jaminan minimum CPU dan memori yang dipakai kube-scheduler memilih node."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `resources.limits` pada topik Requests & Limits Resource di Kubernetes?",
            "options": [
              "batas maksimum CPU dan memori yang tidak boleh dilampaui container",
              "membersihkan otomatis objek Job yang sudah selesai agar etcd tetap rapi",
              "memasang rilis baru atau memperbarui rilis Helm yang sudah ada secara idempoten",
              "membuat ConfigMap dengan akhiran hash otomatis agar Pod restart saat isi berubah"
            ],
            "a": 0,
            "explain": "resources.limits berperan untuk batas maksimum CPU dan memori yang tidak boleh dilampaui container."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Millicore (500m)` pada topik Requests & Limits Resource di Kubernetes?",
            "options": [
              "menerapkan direktori Kustomize langsung menggunakan dukungan bawaan kubectl",
              "satuan alokasi CPU Kubernetes di mana 500m setara dengan setengah core",
              "menguji apakah pengguna atau ServiceAccount tertentu memiliki hak melakukan aksi spesifik",
              "menolak penjadwalan Pod sembarangan pada node khusus kecuali Pod membawa izin toleration"
            ],
            "a": 1,
            "explain": "Millicore (500m) berperan untuk satuan alokasi CPU Kubernetes di mana 500m setara dengan setengah core."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `OOMKilled` pada topik Requests & Limits Resource di Kubernetes?",
            "options": [
              "menempatkan Pod pada node yang memiliki label perangkat keras tertentu (mis. SSD/GPU)",
              "mendeteksi perubahan manual di klaster yang menyimpang dari manifest di repositori",
              "penghentian paksa container oleh kernel saat pemakaian RAM melewati batas limit memori",
              "mesin kebijakan admission yang memvalidasi setiap manifest sebelum diterima API server"
            ],
            "a": 2,
            "explain": "OOMKilled berperan untuk penghentian paksa container oleh kernel saat pemakaian RAM melewati batas limit memori."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `QoS Guaranteed` pada topik Requests & Limits Resource di Kubernetes?",
            "options": [
              "penegakan standar keamanan bawaan (Privileged, Baseline, Restricted) pada tingkat namespace",
              "mengenkripsi dan mengautentikasi seluruh komunikasi antar layanan di dalam klaster secara transparan",
              "agen pengumpul log ringan DaemonSet yang mengirim log container ke penyimpanan terpusat",
              "kelas prioritas tertinggi saat nilai requests dan limits CPU/RAM disetel identik"
            ],
            "a": 3,
            "explain": "QoS Guaranteed berperan untuk kelas prioritas tertinggi saat nilai requests dan limits CPU/RAM disetel identik."
          }
        ]
      },
      {
        "id": "kubernetes-11",
        "level": "Menengah",
        "title": "Ingress & Gateway API",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Kubernetes (Ingress & Gateway API), perintah atau konsep yang berfungsi untuk mengatur perutean HTTP/HTTPS berbasis host domain dan path menuju berbagai Service adalah",
            "options": [
              "Control Plane",
              "kubectl describe pod",
              "Ingress",
              "kubectl rollout undo"
            ],
            "a": 2,
            "explain": "Ingress digunakan untuk mengatur perutean HTTP/HTTPS berbasis host domain dan path menuju berbagai Service."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Ingress & Gateway API), perintah atau konsep yang berfungsi untuk komponen proxy seperti NGINX atau Traefik yang mengeksekusi aturan objek Ingress adalah",
            "options": [
              "RollingUpdate",
              "Namespace",
              "kubectl get pods -l",
              "Ingress Controller"
            ],
            "a": 3,
            "explain": "Ingress Controller digunakan untuk komponen proxy seperti NGINX atau Traefik yang mengeksekusi aturan objek Ingress."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Ingress & Gateway API), perintah atau konsep yang berfungsi untuk mengotomatiskan penerbitan dan perpanjangan sertifikat TLS Let’s Encrypt di klaster adalah",
            "options": [
              "cert-manager",
              "Annotations",
              "Volume Mount Secret",
              "livenessProbe"
            ],
            "a": 0,
            "explain": "cert-manager digunakan untuk mengotomatiskan penerbitan dan perpanjangan sertifikat TLS Let’s Encrypt di klaster."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Ingress & Gateway API), perintah atau konsep yang berfungsi untuk standar perutean modern penerus Ingress dengan pemisahan peran infrastruktur dan aplikasi adalah",
            "options": [
              "--dry-run=client -o yaml",
              "Gateway API",
              "resources.limits",
              "StatefulSet"
            ],
            "a": 1,
            "explain": "Gateway API digunakan untuk standar perutean modern penerus Ingress dengan pemisahan peran infrastruktur dan aplikasi."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Ingress & Gateway API), perintah atau konsep yang berfungsi untuk mencocokkan rute URL berdasarkan awalan jalur seperti /api adalah",
            "options": [
              "cert-manager",
              "ReclaimPolicy Retain",
              "PathType Prefix",
              "Job"
            ],
            "a": 2,
            "explain": "PathType Prefix digunakan untuk mencocokkan rute URL berdasarkan awalan jalur seperti /api."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Kubernetes berikut agar dapat mengatur perutean HTTP/HTTPS berbasis host domain dan path menuju berbagai Service:",
            "code": "kind: ___\nmetadata:\n  name: web-ingress",
            "accept": [
              "Ingress"
            ],
            "explain": "Gunakan Ingress untuk mengatur perutean HTTP/HTTPS berbasis host domain dan path menuju berbagai Service."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Ingress Controller` pada topik Ingress & Gateway API di Kubernetes?",
            "options": [
              "menjadikan repositori Git sebagai satu-satunya sumber kebenaran status klaster",
              "menutup celah peningkatan hak akses proses anak di dalam container",
              "mengurangi beban API server dengan memantau perubahan objek melalui event streaming",
              "komponen proxy seperti NGINX atau Traefik yang mengeksekusi aturan objek Ingress"
            ],
            "a": 3,
            "explain": "Ingress Controller berperan untuk komponen proxy seperti NGINX atau Traefik yang mengeksekusi aturan objek Ingress."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `cert-manager` pada topik Ingress & Gateway API di Kubernetes?",
            "options": [
              "mengotomatiskan penerbitan dan perpanjangan sertifikat TLS Let’s Encrypt di klaster",
              "mekanisme penahan penghapusan objek agar controller sempat membersihkan resource cloud luar",
              "menarik metrik /metrics secara berkala dari Pod dan komponen klaster Kubernetes",
              "mengontrol kecepatan penggantian Pod selama RollingUpdate agar kapasitas tetap terjaga"
            ],
            "a": 0,
            "explain": "cert-manager berperan untuk mengotomatiskan penerbitan dan perpanjangan sertifikat TLS Let’s Encrypt di klaster."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Gateway API` pada topik Ingress & Gateway API di Kubernetes?",
            "options": [
              "controller pengiriman progresif yang mengotomatiskan promosi atau rollback Canary berdasarkan metrik",
              "standar perutean modern penerus Ingress dengan pemisahan peran infrastruktur dan aplikasi",
              "target batas kehilangan data maksimum dan waktu pemulihan layanan saat bencana",
              "galat saat klaster gagal menarik image akibat nama tag salah atau imagePullSecrets hilang"
            ],
            "a": 1,
            "explain": "Gateway API berperan untuk standar perutean modern penerus Ingress dengan pemisahan peran infrastruktur dan aplikasi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `PathType Prefix` pada topik Ingress & Gateway API di Kubernetes?",
            "options": [
              "menurunkan replika lingkungan pengembangan di luar jam kerja untuk menghemat tagihan",
              "mendistribusikan aplikasi ke beberapa wilayah geografis demi latensi rendah dan redundansi",
              "mencocokkan rute URL berdasarkan awalan jalur seperti /api",
              "menjamin setiap perubahan klaster teraudit, konsisten, dan mudah di-rollback via Git"
            ],
            "a": 2,
            "explain": "PathType Prefix berperan untuk mencocokkan rute URL berdasarkan awalan jalur seperti /api."
          }
        ]
      },
      {
        "id": "kubernetes-12",
        "level": "Menengah",
        "title": "PersistentVolume & PVC",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Kubernetes (PersistentVolume & PVC), perintah atau konsep yang berfungsi untuk sumber daya penyimpanan persisten tingkat klaster yang bertahan melebihi usia Pod adalah",
            "options": [
              "Secret",
              "PersistentVolume (PV)",
              "kubectl port-forward",
              "resources.requests"
            ],
            "a": 1,
            "explain": "PersistentVolume (PV) digunakan untuk sumber daya penyimpanan persisten tingkat klaster yang bertahan melebihi usia Pod."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (PersistentVolume & PVC), perintah atau konsep yang berfungsi untuk permintaan ruang penyimpanan dengan ukuran dan mode akses tertentu oleh aplikasi adalah",
            "options": [
              "failureThreshold",
              "Ingress Controller",
              "PersistentVolumeClaim (PVC)",
              "ReadWriteOnce (RWO)"
            ],
            "a": 2,
            "explain": "PersistentVolumeClaim (PVC) digunakan untuk permintaan ruang penyimpanan dengan ukuran dan mode akses tertentu oleh aplikasi."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (PersistentVolume & PVC), perintah atau konsep yang berfungsi untuk menyediakan provisi volume penyimpanan secara dinamis otomatis di cloud adalah",
            "options": [
              "Stable Network Identity",
              "Metrics Server",
              "helm rollback",
              "StorageClass"
            ],
            "a": 3,
            "explain": "StorageClass digunakan untuk menyediakan provisi volume penyimpanan secara dinamis otomatis di cloud."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (PersistentVolume & PVC), perintah atau konsep yang berfungsi untuk mode akses volume yang dapat dipasang baca-tulis oleh satu node sekaligus adalah",
            "options": [
              "ReadWriteOnce (RWO)",
              "HorizontalPodAutoscaler (HPA)",
              "values.yaml",
              "Strategic Merge Patch"
            ],
            "a": 0,
            "explain": "ReadWriteOnce (RWO) digunakan untuk mode akses volume yang dapat dipasang baca-tulis oleh satu node sekaligus."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (PersistentVolume & PVC), perintah atau konsep yang berfungsi untuk menjaga data volume fisik tetap aman tidak terhapus walau PVC dihapus adalah",
            "options": [
              "configMapGenerator",
              "ReclaimPolicy Retain",
              "NetworkPolicy",
              "podAntiAffinity"
            ],
            "a": 1,
            "explain": "ReclaimPolicy Retain digunakan untuk menjaga data volume fisik tetap aman tidak terhapus walau PVC dihapus."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `PersistentVolume (PV)` pada topik PersistentVolume & PVC di Kubernetes?",
            "options": [
              "proxy jaringan ringan yang mencegat trafik masuk/keluar Pod untuk telemetri dan keamanan",
              "sumber daya penyimpanan persisten tingkat klaster yang bertahan melebihi usia Pod",
              "menjalankan dua lingkungan identik lalu memindahkan seluruh trafik sekaligus ke versi baru",
              "menyebar Control Plane dan Worker Node lintas beberapa Availability Zone cloud"
            ],
            "a": 1,
            "explain": "PersistentVolume (PV) berperan untuk sumber daya penyimpanan persisten tingkat klaster yang bertahan melebihi usia Pod."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Kubernetes berikut agar dapat permintaan ruang penyimpanan dengan ukuran dan mode akses tertentu oleh aplikasi:",
            "code": "kind: ___\nspec:\n  accessModes: [ReadWriteOnce]",
            "accept": [
              "PersistentVolumeClaim"
            ],
            "explain": "Gunakan PersistentVolumeClaim untuk permintaan ruang penyimpanan dengan ukuran dan mode akses tertentu oleh aplikasi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `StorageClass` pada topik PersistentVolume & PVC di Kubernetes?",
            "options": [
              "mengurutkan kronologi kejadian klaster terbaru guna mempercepat analisis akar masalah",
              "pertahanan berlapis untuk mengisolasi izin, jaringan, dan hak akses proses container",
              "penyimpanan key-value terdistribusi tempat seluruh konfigurasi klaster tersimpan",
              "menyediakan provisi volume penyimpanan secara dinamis otomatis di cloud"
            ],
            "a": 3,
            "explain": "StorageClass berperan untuk menyediakan provisi volume penyimpanan secara dinamis otomatis di cloud."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `ReadWriteOnce (RWO)` pada topik PersistentVolume & PVC di Kubernetes?",
            "options": [
              "mode akses volume yang dapat dipasang baca-tulis oleh satu node sekaligus",
              "pintu masuk utama seluruh permintaan REST dan perintah kubectl",
              "container persiapan yang harus tuntas sebelum container utama Pod mulai berjalan",
              "membuka port statis (30000–32767) di setiap node untuk akses dari luar klaster"
            ],
            "a": 0,
            "explain": "ReadWriteOnce (RWO) berperan untuk mode akses volume yang dapat dipasang baca-tulis oleh satu node sekaligus."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `ReclaimPolicy Retain` pada topik PersistentVolume & PVC di Kubernetes?",
            "options": [
              "tipe Service default yang hanya bisa diakses secara internal di dalam klaster",
              "menjaga data volume fisik tetap aman tidak terhapus walau PVC dihapus",
              "membatasi total penggunaan CPU, memori, dan jumlah objek dalam satu namespace",
              "seleksi label berbasis operator himpunan seperti In, NotIn, dan Exists"
            ],
            "a": 1,
            "explain": "ReclaimPolicy Retain berperan untuk menjaga data volume fisik tetap aman tidak terhapus walau PVC dihapus."
          }
        ]
      },
      {
        "id": "kubernetes-13",
        "level": "Menengah",
        "title": "StatefulSet & Aplikasi Stateful",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Kubernetes (StatefulSet & Aplikasi Stateful), perintah atau konsep yang berfungsi untuk mengelola beban kerja stateful seperti database dengan nama Pod dan penyimpanan stabil adalah",
            "options": [
              "StatefulSet",
              "volumeClaimTemplates",
              "ttlSecondsAfterFinished",
              "helm upgrade --install"
            ],
            "a": 0,
            "explain": "StatefulSet digunakan untuk mengelola beban kerja stateful seperti database dengan nama Pod dan penyimpanan stabil."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (StatefulSet & Aplikasi Stateful), perintah atau konsep yang berfungsi untuk memberikan catatan DNS unik langsung ke setiap Pod individual di StatefulSet adalah",
            "options": [
              "Helm Chart",
              "Headless Service (clusterIP: None)",
              "kubectl apply -k",
              "kubectl auth can-i"
            ],
            "a": 1,
            "explain": "Headless Service (clusterIP: None) digunakan untuk memberikan catatan DNS unik langsung ke setiap Pod individual di StatefulSet."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (StatefulSet & Aplikasi Stateful), perintah atau konsep yang berfungsi untuk membuat PVC terpisah secara otomatis untuk setiap replika Pod pada StatefulSet adalah",
            "options": [
              "Least Privilege RBAC",
              "nodeSelector",
              "volumeClaimTemplates",
              "Drift Detection"
            ],
            "a": 2,
            "explain": "volumeClaimTemplates digunakan untuk membuat PVC terpisah secara otomatis untuk setiap replika Pod pada StatefulSet."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (StatefulSet & Aplikasi Stateful), perintah atau konsep yang berfungsi untuk memulai dan menghentikan Pod StatefulSet secara berurutan (db-0, db-1, db-2) adalah",
            "options": [
              "Argo CD",
              "Pod Security Admission",
              "mTLS Otomatis",
              "Ordered Deployment"
            ],
            "a": 3,
            "explain": "Ordered Deployment digunakan untuk memulai dan menghentikan Pod StatefulSet secara berurutan (db-0, db-1, db-2)."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (StatefulSet & Aplikasi Stateful), perintah atau konsep yang berfungsi untuk mempertahankan hostname tetap bagi tiap replika meski Pod dijadwalkan ulang adalah",
            "options": [
              "Stable Network Identity",
              "Informer & Watch Cache",
              "ServiceMonitor",
              "Shadow Traffic (Mirroring)"
            ],
            "a": 0,
            "explain": "Stable Network Identity digunakan untuk mempertahankan hostname tetap bagi tiap replika meski Pod dijadwalkan ulang."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `StatefulSet` pada topik StatefulSet & Aplikasi Stateful di Kubernetes?",
            "options": [
              "mengelola beban kerja stateful seperti database dengan nama Pod dan penyimpanan stabil",
              "mengarahkan pengguna secara geografis menuju klaster regional terdekat yang sehat",
              "mesin fisik atau virtual tempat Pod aplikasi dijalankan",
              "alamat jaringan bersama di mana container dalam satu Pod berkomunikasi via localhost"
            ],
            "a": 0,
            "explain": "StatefulSet berperan untuk mengelola beban kerja stateful seperti database dengan nama Pod dan penyimpanan stabil."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Headless Service (clusterIP: None)` pada topik StatefulSet & Aplikasi Stateful di Kubernetes?",
            "options": [
              "menampilkan detail lengkap event penjadwalan dan penyebab error sebuah Pod",
              "memberikan catatan DNS unik langsung ke setiap Pod individual di StatefulSet",
              "mengembalikan Deployment ke revisi sebelumnya saat rilis baru bermasalah",
              "namespace bawaan tempat komponen inti Kubernetes seperti CoreDNS berjalan"
            ],
            "a": 1,
            "explain": "Headless Service (clusterIP: None) berperan untuk memberikan catatan DNS unik langsung ke setiap Pod individual di StatefulSet."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `volumeClaimTemplates` pada topik StatefulSet & Aplikasi Stateful di Kubernetes?",
            "options": [
              "memisahkan sumber daya klaster secara logis seperti staging dan production",
              "menyaring daftar Pod berdasarkan pencocokan label tertentu",
              "membuat PVC terpisah secara otomatis untuk setiap replika Pod pada StatefulSet",
              "menyinkronkan rahasia dari Vault atau AWS Secrets Manager ke Kubernetes Secret"
            ],
            "a": 2,
            "explain": "volumeClaimTemplates berperan untuk membuat PVC terpisah secara otomatis untuk setiap replika Pod pada StatefulSet."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Ordered Deployment` pada topik StatefulSet & Aplikasi Stateful di Kubernetes?",
            "options": [
              "memasang isi Secret sebagai berkas read-only di dalam direktori container",
              "mendeteksi aplikasi yang macet/deadlock agar kubelet me-restart container otomatis",
              "satuan alokasi CPU Kubernetes di mana 500m setara dengan setengah core",
              "memulai dan menghentikan Pod StatefulSet secara berurutan (db-0, db-1, db-2)"
            ],
            "a": 3,
            "explain": "Ordered Deployment berperan untuk memulai dan menghentikan Pod StatefulSet secara berurutan (db-0, db-1, db-2)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Stable Network Identity` pada topik StatefulSet & Aplikasi Stateful di Kubernetes?",
            "options": [
              "mempertahankan hostname tetap bagi tiap replika meski Pod dijadwalkan ulang",
              "batas maksimum CPU dan memori yang tidak boleh dilampaui container",
              "standar perutean modern penerus Ingress dengan pemisahan peran infrastruktur dan aplikasi",
              "mengelola beban kerja stateful seperti database dengan nama Pod dan penyimpanan stabil"
            ],
            "a": 0,
            "explain": "Stable Network Identity berperan untuk mempertahankan hostname tetap bagi tiap replika meski Pod dijadwalkan ulang."
          }
        ]
      },
      {
        "id": "kubernetes-14",
        "level": "Menengah",
        "title": "DaemonSet, Job & CronJob",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Kubernetes (DaemonSet, Job & CronJob), perintah atau konsep yang berfungsi untuk menjalankan tepat satu salinan Pod agen (mis. collector log/metrik) di setiap node klaster adalah",
            "options": [
              "namespaceSelector",
              "GitOps",
              "allowPrivilegeEscalation: false",
              "DaemonSet"
            ],
            "a": 3,
            "explain": "DaemonSet digunakan untuk menjalankan tepat satu salinan Pod agen (mis. collector log/metrik) di setiap node klaster."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (DaemonSet, Job & CronJob), perintah atau konsep yang berfungsi untuk menjalankan tugas batch hingga tuntas sekali lalu berhenti dengan status Completed adalah",
            "options": [
              "Job",
              "readOnlyRootFilesystem",
              "Finalizer",
              "Prometheus Scraping"
            ],
            "a": 0,
            "explain": "Job digunakan untuk menjalankan tugas batch hingga tuntas sekali lalu berhenti dengan status Completed."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (DaemonSet, Job & CronJob), perintah atau konsep yang berfungsi untuk menjadwalkan eksekusi Job secara berkala memakai format ekspresi cron adalah",
            "options": [
              "Ambient / Sidecarless Mesh",
              "CronJob",
              "Argo Rollouts",
              "RPO & RTO"
            ],
            "a": 1,
            "explain": "CronJob digunakan untuk menjadwalkan eksekusi Job secara berkala memakai format ekspresi cron."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (DaemonSet, Job & CronJob), perintah atau konsep yang berfungsi untuk membatasi jumlah percobaan ulang maksimum saat Job mengalami kegagalan adalah",
            "options": [
              "Multi-AZ Cluster",
              "Scale-to-Zero Staging",
              "backoffLimit",
              "Cluster Federation"
            ],
            "a": 2,
            "explain": "backoffLimit digunakan untuk membatasi jumlah percobaan ulang maksimum saat Job mengalami kegagalan."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (DaemonSet, Job & CronJob), perintah atau konsep yang berfungsi untuk membersihkan otomatis objek Job yang sudah selesai agar etcd tetap rapi adalah",
            "options": [
              "kubeconfig Context",
              "HPA + Right-Sizing",
              "kubelet",
              "ttlSecondsAfterFinished"
            ],
            "a": 3,
            "explain": "ttlSecondsAfterFinished digunakan untuk membersihkan otomatis objek Job yang sudah selesai agar etcd tetap rapi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `DaemonSet` pada topik DaemonSet, Job & CronJob di Kubernetes?",
            "options": [
              "pasangan key-value terindeks untuk memilih dan mengelompokkan objek Kubernetes",
              "menyuntikkan seluruh pasangan kunci dari ConfigMap atau Secret sebagai ENV container",
              "menghasilkan kerangka manifest YAML tanpa benar-benar membuat objek di klaster",
              "menjalankan tepat satu salinan Pod agen (mis. collector log/metrik) di setiap node klaster"
            ],
            "a": 3,
            "explain": "DaemonSet berperan untuk menjalankan tepat satu salinan Pod agen (mis. collector log/metrik) di setiap node klaster."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Kubernetes berikut agar dapat menjalankan tugas batch hingga tuntas sekali lalu berhenti dengan status Completed:",
            "code": "kind: ___\nspec:\n  completions: 1",
            "accept": [
              "Job"
            ],
            "explain": "Gunakan Job untuk menjalankan tugas batch hingga tuntas sekali lalu berhenti dengan status Completed."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Kubernetes berikut agar dapat menjadwalkan eksekusi Job secara berkala memakai format ekspresi cron:",
            "code": "kind: ___\nspec:\n  schedule: \"0 2 * * *\"",
            "accept": [
              "CronJob"
            ],
            "explain": "Gunakan CronJob untuk menjadwalkan eksekusi Job secara berkala memakai format ekspresi cron."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `backoffLimit` pada topik DaemonSet, Job & CronJob di Kubernetes?",
            "options": [
              "mempertahankan hostname tetap bagi tiap replika meski Pod dijadwalkan ulang",
              "komponen pengumpul metrik resource dasar yang dibutuhkan HPA dan kubectl top",
              "membatasi jumlah percobaan ulang maksimum saat Job mengalami kegagalan",
              "mengembalikan rilis aplikasi Helm ke nomor revisi sebelumnya secara instan"
            ],
            "a": 2,
            "explain": "backoffLimit berperan untuk membatasi jumlah percobaan ulang maksimum saat Job mengalami kegagalan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `ttlSecondsAfterFinished` pada topik DaemonSet, Job & CronJob di Kubernetes?",
            "options": [
              "berkas parameter konfigurasi untuk mengganti variabel lingkungan pada Helm Chart",
              "menimpa hanya field tertentu dari manifest dasar tanpa menyalin seluruh file YAML",
              "memblokir seluruh trafik masuk ke Pod kecuali yang secara eksplisit diizinkan aturan",
              "membersihkan otomatis objek Job yang sudah selesai agar etcd tetap rapi"
            ],
            "a": 3,
            "explain": "ttlSecondsAfterFinished berperan untuk membersihkan otomatis objek Job yang sudah selesai agar etcd tetap rapi."
          }
        ]
      },
      {
        "id": "kubernetes-15",
        "level": "Menengah",
        "title": "Autoscaling: HPA & VPA",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Kubernetes (Autoscaling: HPA & VPA), perintah atau konsep yang berfungsi untuk menambah atau mengurangi jumlah replika Pod otomatis sesuai beban CPU/memori adalah",
            "options": [
              "kube-state-metrics",
              "Velero",
              "HorizontalPodAutoscaler (HPA)",
              "Kubecost / OpenCost"
            ],
            "a": 2,
            "explain": "HorizontalPodAutoscaler (HPA) digunakan untuk menambah atau mengurangi jumlah replika Pod otomatis sesuai beban CPU/memori."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Autoscaling: HPA & VPA), perintah atau konsep yang berfungsi untuk komponen pengumpul metrik resource dasar yang dibutuhkan HPA dan kubectl top adalah",
            "options": [
              "Karpenter",
              "kubectl get events --sort-by",
              "RBAC + NetworkPolicy + Non-Root",
              "Metrics Server"
            ],
            "a": 3,
            "explain": "Metrics Server digunakan untuk komponen pengumpul metrik resource dasar yang dibutuhkan HPA dan kubectl top."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Autoscaling: HPA & VPA), perintah atau konsep yang berfungsi untuk menyesuaikan ukuran requests dan limits CPU/RAM container secara otomatis adalah",
            "options": [
              "VerticalPodAutoscaler (VPA)",
              "Deployment + Probes + PDB",
              "kube-apiserver",
              "Init Container"
            ],
            "a": 0,
            "explain": "VerticalPodAutoscaler (VPA) digunakan untuk menyesuaikan ukuran requests dan limits CPU/RAM container secara otomatis."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Autoscaling: HPA & VPA), perintah atau konsep yang berfungsi untuk menambah atau mengurangi jumlah Worker Node cloud saat Pod tertahan status Pending adalah",
            "options": [
              "Shared Pod IP",
              "Cluster Autoscaler",
              "ClusterIP",
              "ResourceQuota"
            ],
            "a": 1,
            "explain": "Cluster Autoscaler digunakan untuk menambah atau mengurangi jumlah Worker Node cloud saat Pod tertahan status Pending."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Autoscaling: HPA & VPA), perintah atau konsep yang berfungsi untuk melakukan autoscaling berbasis event antrean seperti Kafka, RabbitMQ, atau HTTP hingga nol adalah",
            "options": [
              "kube-system",
              "matchLabels",
              "KEDA",
              "kubectl apply -f"
            ],
            "a": 2,
            "explain": "KEDA digunakan untuk melakukan autoscaling berbasis event antrean seperti Kafka, RabbitMQ, atau HTTP hingga nol."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `HorizontalPodAutoscaler (HPA)` pada topik Autoscaling: HPA & VPA di Kubernetes?",
            "options": [
              "permintaan ruang penyimpanan dengan ukuran dan mode akses tertentu oleh aplikasi",
              "memulai dan menghentikan Pod StatefulSet secara berurutan (db-0, db-1, db-2)",
              "menambah atau mengurangi jumlah replika Pod otomatis sesuai beban CPU/memori",
              "berkas parameter konfigurasi untuk mengganti variabel lingkungan pada Helm Chart"
            ],
            "a": 2,
            "explain": "HorizontalPodAutoscaler (HPA) berperan untuk menambah atau mengurangi jumlah replika Pod otomatis sesuai beban CPU/memori."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Metrics Server` pada topik Autoscaling: HPA & VPA di Kubernetes?",
            "options": [
              "membersihkan otomatis objek Job yang sudah selesai agar etcd tetap rapi",
              "memasang rilis baru atau memperbarui rilis Helm yang sudah ada secara idempoten",
              "membuat ConfigMap dengan akhiran hash otomatis agar Pod restart saat isi berubah",
              "komponen pengumpul metrik resource dasar yang dibutuhkan HPA dan kubectl top"
            ],
            "a": 3,
            "explain": "Metrics Server berperan untuk komponen pengumpul metrik resource dasar yang dibutuhkan HPA dan kubectl top."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `VerticalPodAutoscaler (VPA)` pada topik Autoscaling: HPA & VPA di Kubernetes?",
            "options": [
              "menyesuaikan ukuran requests dan limits CPU/RAM container secara otomatis",
              "menerapkan direktori Kustomize langsung menggunakan dukungan bawaan kubectl",
              "menguji apakah pengguna atau ServiceAccount tertentu memiliki hak melakukan aksi spesifik",
              "menolak penjadwalan Pod sembarangan pada node khusus kecuali Pod membawa izin toleration"
            ],
            "a": 0,
            "explain": "VerticalPodAutoscaler (VPA) berperan untuk menyesuaikan ukuran requests dan limits CPU/RAM container secara otomatis."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Cluster Autoscaler` pada topik Autoscaling: HPA & VPA di Kubernetes?",
            "options": [
              "menempatkan Pod pada node yang memiliki label perangkat keras tertentu (mis. SSD/GPU)",
              "menambah atau mengurangi jumlah Worker Node cloud saat Pod tertahan status Pending",
              "mendeteksi perubahan manual di klaster yang menyimpang dari manifest di repositori",
              "mesin kebijakan admission yang memvalidasi setiap manifest sebelum diterima API server"
            ],
            "a": 1,
            "explain": "Cluster Autoscaler berperan untuk menambah atau mengurangi jumlah Worker Node cloud saat Pod tertahan status Pending."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `KEDA` pada topik Autoscaling: HPA & VPA di Kubernetes?",
            "options": [
              "penegakan standar keamanan bawaan (Privileged, Baseline, Restricted) pada tingkat namespace",
              "mengenkripsi dan mengautentikasi seluruh komunikasi antar layanan di dalam klaster secara transparan",
              "melakukan autoscaling berbasis event antrean seperti Kafka, RabbitMQ, atau HTTP hingga nol",
              "agen pengumpul log ringan DaemonSet yang mengirim log container ke penyimpanan terpusat"
            ],
            "a": 2,
            "explain": "KEDA berperan untuk melakukan autoscaling berbasis event antrean seperti Kafka, RabbitMQ, atau HTTP hingga nol."
          }
        ]
      },
      {
        "id": "kubernetes-16",
        "level": "Menengah",
        "title": "Helm Package Manager",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Kubernetes (Helm Package Manager), perintah atau konsep yang berfungsi untuk paket kumpulan template manifest Kubernetes yang bisa dikustomisasi lewat values.yaml adalah",
            "options": [
              "Control Plane",
              "Helm Chart",
              "kubectl describe pod",
              "kubectl rollout undo"
            ],
            "a": 1,
            "explain": "Helm Chart digunakan untuk paket kumpulan template manifest Kubernetes yang bisa dikustomisasi lewat values.yaml."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Helm Package Manager), perintah atau konsep yang berfungsi untuk memasang rilis baru atau memperbarui rilis Helm yang sudah ada secara idempoten adalah",
            "options": [
              "RollingUpdate",
              "Namespace",
              "helm upgrade --install",
              "kubectl get pods -l"
            ],
            "a": 2,
            "explain": "helm upgrade --install digunakan untuk memasang rilis baru atau memperbarui rilis Helm yang sudah ada secara idempoten."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Helm Package Manager), perintah atau konsep yang berfungsi untuk berkas parameter konfigurasi untuk mengganti variabel lingkungan pada Helm Chart adalah",
            "options": [
              "Annotations",
              "Volume Mount Secret",
              "livenessProbe",
              "values.yaml"
            ],
            "a": 3,
            "explain": "values.yaml digunakan untuk berkas parameter konfigurasi untuk mengganti variabel lingkungan pada Helm Chart."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Helm Package Manager), perintah atau konsep yang berfungsi untuk mengembalikan rilis aplikasi Helm ke nomor revisi sebelumnya secara instan adalah",
            "options": [
              "helm rollback",
              "--dry-run=client -o yaml",
              "resources.limits",
              "Gateway API"
            ],
            "a": 0,
            "explain": "helm rollback digunakan untuk mengembalikan rilis aplikasi Helm ke nomor revisi sebelumnya secara instan."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Helm Package Manager), perintah atau konsep yang berfungsi untuk merender hasil YAML akhir secara lokal untuk diaudit sebelum dikirim ke klaster adalah",
            "options": [
              "cert-manager",
              "helm template",
              "ReclaimPolicy Retain",
              "Job"
            ],
            "a": 1,
            "explain": "helm template digunakan untuk merender hasil YAML akhir secara lokal untuk diaudit sebelum dikirim ke klaster."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Helm Chart` pada topik Helm Package Manager di Kubernetes?",
            "options": [
              "mendefinisikan izin akses lintas seluruh namespace atau objek tingkat klaster seperti Node",
              "paket kumpulan template manifest Kubernetes yang bisa dikustomisasi lewat values.yaml",
              "membatasi koneksi keluar Pod agar hanya bisa menghubungi database atau domain sah",
              "agen sinkronisasi deklaratif yang otomatis menyelaraskan klaster dengan commit Git"
            ],
            "a": 1,
            "explain": "Helm Chart berperan untuk paket kumpulan template manifest Kubernetes yang bisa dikustomisasi lewat values.yaml."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Kubernetes berikut agar dapat memasang rilis baru atau memperbarui rilis Helm yang sudah ada secara idempoten:",
            "code": "helm ___ --install web ./chart",
            "accept": [
              "upgrade"
            ],
            "explain": "Gunakan upgrade untuk memasang rilis baru atau memperbarui rilis Helm yang sudah ada secara idempoten."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `values.yaml` pada topik Helm Package Manager di Kubernetes?",
            "options": [
              "mekanisme penahan penghapusan objek agar controller sempat membersihkan resource cloud luar",
              "menarik metrik /metrics secara berkala dari Pod dan komponen klaster Kubernetes",
              "mengontrol kecepatan penggantian Pod selama RollingUpdate agar kapasitas tetap terjaga",
              "berkas parameter konfigurasi untuk mengganti variabel lingkungan pada Helm Chart"
            ],
            "a": 3,
            "explain": "values.yaml berperan untuk berkas parameter konfigurasi untuk mengganti variabel lingkungan pada Helm Chart."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Kubernetes berikut agar dapat mengembalikan rilis aplikasi Helm ke nomor revisi sebelumnya secara instan:",
            "code": "helm ___ web 1",
            "accept": [
              "rollback"
            ],
            "explain": "Gunakan rollback untuk mengembalikan rilis aplikasi Helm ke nomor revisi sebelumnya secara instan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `helm template` pada topik Helm Package Manager di Kubernetes?",
            "options": [
              "menurunkan replika lingkungan pengembangan di luar jam kerja untuk menghemat tagihan",
              "merender hasil YAML akhir secara lokal untuk diaudit sebelum dikirim ke klaster",
              "mendistribusikan aplikasi ke beberapa wilayah geografis demi latensi rendah dan redundansi",
              "menjamin setiap perubahan klaster teraudit, konsisten, dan mudah di-rollback via Git"
            ],
            "a": 1,
            "explain": "helm template berperan untuk merender hasil YAML akhir secara lokal untuk diaudit sebelum dikirim ke klaster."
          }
        ]
      },
      {
        "id": "kubernetes-17",
        "level": "Menengah",
        "title": "Kustomize & Manajemen Manifest",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Kubernetes (Kustomize & Manajemen Manifest), perintah atau konsep yang berfungsi untuk menggabungkan dan menambal manifest dasar tanpa sintaks template rumit adalah",
            "options": [
              "kustomization.yaml",
              "Secret",
              "kubectl port-forward",
              "resources.requests"
            ],
            "a": 0,
            "explain": "kustomization.yaml digunakan untuk menggabungkan dan menambal manifest dasar tanpa sintaks template rumit."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Kustomize & Manajemen Manifest), perintah atau konsep yang berfungsi untuk memisahkan manifest inti dari penyesuaian khusus lingkungan dev, staging, dan prod adalah",
            "options": [
              "failureThreshold",
              "Base & Overlays",
              "Ingress Controller",
              "ReadWriteOnce (RWO)"
            ],
            "a": 1,
            "explain": "Base & Overlays digunakan untuk memisahkan manifest inti dari penyesuaian khusus lingkungan dev, staging, dan prod."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Kustomize & Manajemen Manifest), perintah atau konsep yang berfungsi untuk menerapkan direktori Kustomize langsung menggunakan dukungan bawaan kubectl adalah",
            "options": [
              "StorageClass",
              "Stable Network Identity",
              "kubectl apply -k",
              "Metrics Server"
            ],
            "a": 2,
            "explain": "kubectl apply -k digunakan untuk menerapkan direktori Kustomize langsung menggunakan dukungan bawaan kubectl."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Kustomize & Manajemen Manifest), perintah atau konsep yang berfungsi untuk membuat ConfigMap dengan akhiran hash otomatis agar Pod restart saat isi berubah adalah",
            "options": [
              "HorizontalPodAutoscaler (HPA)",
              "values.yaml",
              "Strategic Merge Patch",
              "configMapGenerator"
            ],
            "a": 3,
            "explain": "configMapGenerator digunakan untuk membuat ConfigMap dengan akhiran hash otomatis agar Pod restart saat isi berubah."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Kustomize & Manajemen Manifest), perintah atau konsep yang berfungsi untuk menimpa hanya field tertentu dari manifest dasar tanpa menyalin seluruh file YAML adalah",
            "options": [
              "Strategic Merge Patch",
              "configMapGenerator",
              "NetworkPolicy",
              "podAntiAffinity"
            ],
            "a": 0,
            "explain": "Strategic Merge Patch digunakan untuk menimpa hanya field tertentu dari manifest dasar tanpa menyalin seluruh file YAML."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `kustomization.yaml` pada topik Kustomize & Manajemen Manifest di Kubernetes?",
            "options": [
              "menggabungkan dan menambal manifest dasar tanpa sintaks template rumit",
              "proxy jaringan ringan yang mencegat trafik masuk/keluar Pod untuk telemetri dan keamanan",
              "menjalankan dua lingkungan identik lalu memindahkan seluruh trafik sekaligus ke versi baru",
              "menyebar Control Plane dan Worker Node lintas beberapa Availability Zone cloud"
            ],
            "a": 0,
            "explain": "kustomization.yaml berperan untuk menggabungkan dan menambal manifest dasar tanpa sintaks template rumit."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Base & Overlays` pada topik Kustomize & Manajemen Manifest di Kubernetes?",
            "options": [
              "alat pencadangan dan migrasi manifest klaster beserta snapshot PersistentVolume",
              "memisahkan manifest inti dari penyesuaian khusus lingkungan dev, staging, dan prod",
              "memetakan rincian biaya cloud secara akurat per namespace, Deployment, atau tim",
              "berpindah antar klaster dev, staging, dan produksi secara aman lewat konfigurasi konteks"
            ],
            "a": 1,
            "explain": "Base & Overlays berperan untuk memisahkan manifest inti dari penyesuaian khusus lingkungan dev, staging, dan prod."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Kubernetes berikut agar dapat menerapkan direktori Kustomize langsung menggunakan dukungan bawaan kubectl:",
            "code": "kubectl apply ___ overlays/prod",
            "accept": [
              "-k"
            ],
            "explain": "Gunakan -k untuk menerapkan direktori Kustomize langsung menggunakan dukungan bawaan kubectl."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `configMapGenerator` pada topik Kustomize & Manajemen Manifest di Kubernetes?",
            "options": [
              "pintu masuk utama seluruh permintaan REST dan perintah kubectl",
              "container persiapan yang harus tuntas sebelum container utama Pod mulai berjalan",
              "membuka port statis (30000–32767) di setiap node untuk akses dari luar klaster",
              "membuat ConfigMap dengan akhiran hash otomatis agar Pod restart saat isi berubah"
            ],
            "a": 3,
            "explain": "configMapGenerator berperan untuk membuat ConfigMap dengan akhiran hash otomatis agar Pod restart saat isi berubah."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Strategic Merge Patch` pada topik Kustomize & Manajemen Manifest di Kubernetes?",
            "options": [
              "menimpa hanya field tertentu dari manifest dasar tanpa menyalin seluruh file YAML",
              "tipe Service default yang hanya bisa diakses secara internal di dalam klaster",
              "membatasi total penggunaan CPU, memori, dan jumlah objek dalam satu namespace",
              "seleksi label berbasis operator himpunan seperti In, NotIn, dan Exists"
            ],
            "a": 0,
            "explain": "Strategic Merge Patch berperan untuk menimpa hanya field tertentu dari manifest dasar tanpa menyalin seluruh file YAML."
          }
        ]
      },
      {
        "id": "kubernetes-18",
        "level": "Menengah",
        "title": "RBAC & ServiceAccount",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Kubernetes (RBAC & ServiceAccount), perintah atau konsep yang berfungsi untuk identitas khusus bagi proses di dalam Pod saat mengakses Kubernetes API adalah",
            "options": [
              "volumeClaimTemplates",
              "ttlSecondsAfterFinished",
              "helm upgrade --install",
              "ServiceAccount"
            ],
            "a": 3,
            "explain": "ServiceAccount digunakan untuk identitas khusus bagi proses di dalam Pod saat mengakses Kubernetes API."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (RBAC & ServiceAccount), perintah atau konsep yang berfungsi untuk mengatur izin akses sumber daya terbatas di dalam satu namespace tertentu adalah",
            "options": [
              "Role & RoleBinding",
              "Helm Chart",
              "kubectl apply -k",
              "kubectl auth can-i"
            ],
            "a": 0,
            "explain": "Role & RoleBinding digunakan untuk mengatur izin akses sumber daya terbatas di dalam satu namespace tertentu."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (RBAC & ServiceAccount), perintah atau konsep yang berfungsi untuk mendefinisikan izin akses lintas seluruh namespace atau objek tingkat klaster seperti Node adalah",
            "options": [
              "Least Privilege RBAC",
              "ClusterRole",
              "nodeSelector",
              "Drift Detection"
            ],
            "a": 1,
            "explain": "ClusterRole digunakan untuk mendefinisikan izin akses lintas seluruh namespace atau objek tingkat klaster seperti Node."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (RBAC & ServiceAccount), perintah atau konsep yang berfungsi untuk hanya memberikan verb minimal (get/list) yang benar-benar diperlukan oleh aplikasi adalah",
            "options": [
              "Argo CD",
              "Pod Security Admission",
              "Least Privilege RBAC",
              "mTLS Otomatis"
            ],
            "a": 2,
            "explain": "Least Privilege RBAC digunakan untuk hanya memberikan verb minimal (get/list) yang benar-benar diperlukan oleh aplikasi."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (RBAC & ServiceAccount), perintah atau konsep yang berfungsi untuk menguji apakah pengguna atau ServiceAccount tertentu memiliki hak melakukan aksi spesifik adalah",
            "options": [
              "Informer & Watch Cache",
              "ServiceMonitor",
              "Shadow Traffic (Mirroring)",
              "kubectl auth can-i"
            ],
            "a": 3,
            "explain": "kubectl auth can-i digunakan untuk menguji apakah pengguna atau ServiceAccount tertentu memiliki hak melakukan aksi spesifik."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `ServiceAccount` pada topik RBAC & ServiceAccount di Kubernetes?",
            "options": [
              "mengarahkan pengguna secara geografis menuju klaster regional terdekat yang sehat",
              "mesin fisik atau virtual tempat Pod aplikasi dijalankan",
              "alamat jaringan bersama di mana container dalam satu Pod berkomunikasi via localhost",
              "identitas khusus bagi proses di dalam Pod saat mengakses Kubernetes API"
            ],
            "a": 3,
            "explain": "ServiceAccount berperan untuk identitas khusus bagi proses di dalam Pod saat mengakses Kubernetes API."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Role & RoleBinding` pada topik RBAC & ServiceAccount di Kubernetes?",
            "options": [
              "mengatur izin akses sumber daya terbatas di dalam satu namespace tertentu",
              "menampilkan detail lengkap event penjadwalan dan penyebab error sebuah Pod",
              "mengembalikan Deployment ke revisi sebelumnya saat rilis baru bermasalah",
              "namespace bawaan tempat komponen inti Kubernetes seperti CoreDNS berjalan"
            ],
            "a": 0,
            "explain": "Role & RoleBinding berperan untuk mengatur izin akses sumber daya terbatas di dalam satu namespace tertentu."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `ClusterRole` pada topik RBAC & ServiceAccount di Kubernetes?",
            "options": [
              "memisahkan sumber daya klaster secara logis seperti staging dan production",
              "mendefinisikan izin akses lintas seluruh namespace atau objek tingkat klaster seperti Node",
              "menyaring daftar Pod berdasarkan pencocokan label tertentu",
              "menyinkronkan rahasia dari Vault atau AWS Secrets Manager ke Kubernetes Secret"
            ],
            "a": 1,
            "explain": "ClusterRole berperan untuk mendefinisikan izin akses lintas seluruh namespace atau objek tingkat klaster seperti Node."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Least Privilege RBAC` pada topik RBAC & ServiceAccount di Kubernetes?",
            "options": [
              "memasang isi Secret sebagai berkas read-only di dalam direktori container",
              "mendeteksi aplikasi yang macet/deadlock agar kubelet me-restart container otomatis",
              "hanya memberikan verb minimal (get/list) yang benar-benar diperlukan oleh aplikasi",
              "satuan alokasi CPU Kubernetes di mana 500m setara dengan setengah core"
            ],
            "a": 2,
            "explain": "Least Privilege RBAC berperan untuk hanya memberikan verb minimal (get/list) yang benar-benar diperlukan oleh aplikasi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `kubectl auth can-i` pada topik RBAC & ServiceAccount di Kubernetes?",
            "options": [
              "batas maksimum CPU dan memori yang tidak boleh dilampaui container",
              "standar perutean modern penerus Ingress dengan pemisahan peran infrastruktur dan aplikasi",
              "mengelola beban kerja stateful seperti database dengan nama Pod dan penyimpanan stabil",
              "menguji apakah pengguna atau ServiceAccount tertentu memiliki hak melakukan aksi spesifik"
            ],
            "a": 3,
            "explain": "kubectl auth can-i berperan untuk menguji apakah pengguna atau ServiceAccount tertentu memiliki hak melakukan aksi spesifik."
          }
        ]
      },
      {
        "id": "kubernetes-19",
        "level": "Menengah",
        "title": "NetworkPolicy & Keamanan Jaringan",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Kubernetes (NetworkPolicy & Keamanan Jaringan), perintah atau konsep yang berfungsi untuk firewall deklaratif tingkat Pod yang membatasi trafik ingress dan egress antar layanan adalah",
            "options": [
              "namespaceSelector",
              "GitOps",
              "NetworkPolicy",
              "allowPrivilegeEscalation: false"
            ],
            "a": 2,
            "explain": "NetworkPolicy digunakan untuk firewall deklaratif tingkat Pod yang membatasi trafik ingress dan egress antar layanan."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (NetworkPolicy & Keamanan Jaringan), perintah atau konsep yang berfungsi untuk memblokir seluruh trafik masuk ke Pod kecuali yang secara eksplisit diizinkan aturan adalah",
            "options": [
              "readOnlyRootFilesystem",
              "Finalizer",
              "Prometheus Scraping",
              "Default Deny Ingress"
            ],
            "a": 3,
            "explain": "Default Deny Ingress digunakan untuk memblokir seluruh trafik masuk ke Pod kecuali yang secara eksplisit diizinkan aturan."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (NetworkPolicy & Keamanan Jaringan), perintah atau konsep yang berfungsi untuk implementasi jaringan klaster yang menegakkan aturan NetworkPolicy di kernel adalah",
            "options": [
              "CNI Plugin (Calico/Cilium)",
              "Ambient / Sidecarless Mesh",
              "Argo Rollouts",
              "RPO & RTO"
            ],
            "a": 0,
            "explain": "CNI Plugin (Calico/Cilium) digunakan untuk implementasi jaringan klaster yang menegakkan aturan NetworkPolicy di kernel."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (NetworkPolicy & Keamanan Jaringan), perintah atau konsep yang berfungsi untuk mengizinkan koneksi hanya dari Pod yang berasal dari namespace berlabel tertentu adalah",
            "options": [
              "Multi-AZ Cluster",
              "namespaceSelector",
              "Scale-to-Zero Staging",
              "Cluster Federation"
            ],
            "a": 1,
            "explain": "namespaceSelector digunakan untuk mengizinkan koneksi hanya dari Pod yang berasal dari namespace berlabel tertentu."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (NetworkPolicy & Keamanan Jaringan), perintah atau konsep yang berfungsi untuk membatasi koneksi keluar Pod agar hanya bisa menghubungi database atau domain sah adalah",
            "options": [
              "kubeconfig Context",
              "HPA + Right-Sizing",
              "Egress Restriction",
              "kubelet"
            ],
            "a": 2,
            "explain": "Egress Restriction digunakan untuk membatasi koneksi keluar Pod agar hanya bisa menghubungi database atau domain sah."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `NetworkPolicy` pada topik NetworkPolicy & Keamanan Jaringan di Kubernetes?",
            "options": [
              "pasangan key-value terindeks untuk memilih dan mengelompokkan objek Kubernetes",
              "menyuntikkan seluruh pasangan kunci dari ConfigMap atau Secret sebagai ENV container",
              "firewall deklaratif tingkat Pod yang membatasi trafik ingress dan egress antar layanan",
              "menghasilkan kerangka manifest YAML tanpa benar-benar membuat objek di klaster"
            ],
            "a": 2,
            "explain": "NetworkPolicy berperan untuk firewall deklaratif tingkat Pod yang membatasi trafik ingress dan egress antar layanan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Default Deny Ingress` pada topik NetworkPolicy & Keamanan Jaringan di Kubernetes?",
            "options": [
              "meneruskan port lokal laptop langsung ke Pod atau Service klaster tanpa expose publik",
              "jaminan minimum CPU dan memori yang dipakai kube-scheduler memilih node",
              "mengotomatiskan penerbitan dan perpanjangan sertifikat TLS Let’s Encrypt di klaster",
              "memblokir seluruh trafik masuk ke Pod kecuali yang secara eksplisit diizinkan aturan"
            ],
            "a": 3,
            "explain": "Default Deny Ingress berperan untuk memblokir seluruh trafik masuk ke Pod kecuali yang secara eksplisit diizinkan aturan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `CNI Plugin (Calico/Cilium)` pada topik NetworkPolicy & Keamanan Jaringan di Kubernetes?",
            "options": [
              "implementasi jaringan klaster yang menegakkan aturan NetworkPolicy di kernel",
              "komponen proxy seperti NGINX atau Traefik yang mengeksekusi aturan objek Ingress",
              "mode akses volume yang dapat dipasang baca-tulis oleh satu node sekaligus",
              "menjalankan tepat satu salinan Pod agen (mis. collector log/metrik) di setiap node klaster"
            ],
            "a": 0,
            "explain": "CNI Plugin (Calico/Cilium) berperan untuk implementasi jaringan klaster yang menegakkan aturan NetworkPolicy di kernel."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `namespaceSelector` pada topik NetworkPolicy & Keamanan Jaringan di Kubernetes?",
            "options": [
              "mempertahankan hostname tetap bagi tiap replika meski Pod dijadwalkan ulang",
              "mengizinkan koneksi hanya dari Pod yang berasal dari namespace berlabel tertentu",
              "komponen pengumpul metrik resource dasar yang dibutuhkan HPA dan kubectl top",
              "mengembalikan rilis aplikasi Helm ke nomor revisi sebelumnya secara instan"
            ],
            "a": 1,
            "explain": "namespaceSelector berperan untuk mengizinkan koneksi hanya dari Pod yang berasal dari namespace berlabel tertentu."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Egress Restriction` pada topik NetworkPolicy & Keamanan Jaringan di Kubernetes?",
            "options": [
              "berkas parameter konfigurasi untuk mengganti variabel lingkungan pada Helm Chart",
              "menimpa hanya field tertentu dari manifest dasar tanpa menyalin seluruh file YAML",
              "membatasi koneksi keluar Pod agar hanya bisa menghubungi database atau domain sah",
              "memblokir seluruh trafik masuk ke Pod kecuali yang secara eksplisit diizinkan aturan"
            ],
            "a": 2,
            "explain": "Egress Restriction berperan untuk membatasi koneksi keluar Pod agar hanya bisa menghubungi database atau domain sah."
          }
        ]
      },
      {
        "id": "kubernetes-20",
        "level": "Menengah",
        "title": "Scheduling: Affinity, Taints & Tolerations",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Kubernetes (Scheduling: Affinity, Taints & Tolerations), perintah atau konsep yang berfungsi untuk menempatkan Pod pada node yang memiliki label perangkat keras tertentu (mis. SSD/GPU) adalah",
            "options": [
              "kube-state-metrics",
              "nodeSelector",
              "Velero",
              "Kubecost / OpenCost"
            ],
            "a": 1,
            "explain": "nodeSelector digunakan untuk menempatkan Pod pada node yang memiliki label perangkat keras tertentu (mis. SSD/GPU)."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Scheduling: Affinity, Taints & Tolerations), perintah atau konsep yang berfungsi untuk menolak penjadwalan Pod sembarangan pada node khusus kecuali Pod membawa izin toleration adalah",
            "options": [
              "Karpenter",
              "kubectl get events --sort-by",
              "Taint & Toleration",
              "RBAC + NetworkPolicy + Non-Root"
            ],
            "a": 2,
            "explain": "Taint & Toleration digunakan untuk menolak penjadwalan Pod sembarangan pada node khusus kecuali Pod membawa izin toleration."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Scheduling: Affinity, Taints & Tolerations), perintah atau konsep yang berfungsi untuk menyebar replika Pod ke node atau zona ketersediaan berbeda demi high availability adalah",
            "options": [
              "Deployment + Probes + PDB",
              "kube-apiserver",
              "Init Container",
              "podAntiAffinity"
            ],
            "a": 3,
            "explain": "podAntiAffinity digunakan untuk menyebar replika Pod ke node atau zona ketersediaan berbeda demi high availability."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Scheduling: Affinity, Taints & Tolerations), perintah atau konsep yang berfungsi untuk menjamin jumlah minimum Pod tetap aktif selama pemeliharaan atau pengurasan node adalah",
            "options": [
              "PodDisruptionBudget (PDB)",
              "Shared Pod IP",
              "ClusterIP",
              "ResourceQuota"
            ],
            "a": 0,
            "explain": "PodDisruptionBudget (PDB) digunakan untuk menjamin jumlah minimum Pod tetap aktif selama pemeliharaan atau pengurasan node."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Scheduling: Affinity, Taints & Tolerations), perintah atau konsep yang berfungsi untuk mengosongkan Pod dari sebuah node secara aman sebelum upgrade OS atau perawatan adalah",
            "options": [
              "kube-system",
              "kubectl drain",
              "matchLabels",
              "kubectl apply -f"
            ],
            "a": 1,
            "explain": "kubectl drain digunakan untuk mengosongkan Pod dari sebuah node secara aman sebelum upgrade OS atau perawatan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `nodeSelector` pada topik Scheduling: Affinity, Taints & Tolerations di Kubernetes?",
            "options": [
              "permintaan ruang penyimpanan dengan ukuran dan mode akses tertentu oleh aplikasi",
              "menempatkan Pod pada node yang memiliki label perangkat keras tertentu (mis. SSD/GPU)",
              "memulai dan menghentikan Pod StatefulSet secara berurutan (db-0, db-1, db-2)",
              "menambah atau mengurangi jumlah replika Pod otomatis sesuai beban CPU/memori"
            ],
            "a": 1,
            "explain": "nodeSelector berperan untuk menempatkan Pod pada node yang memiliki label perangkat keras tertentu (mis. SSD/GPU)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Taint & Toleration` pada topik Scheduling: Affinity, Taints & Tolerations di Kubernetes?",
            "options": [
              "membersihkan otomatis objek Job yang sudah selesai agar etcd tetap rapi",
              "memasang rilis baru atau memperbarui rilis Helm yang sudah ada secara idempoten",
              "menolak penjadwalan Pod sembarangan pada node khusus kecuali Pod membawa izin toleration",
              "membuat ConfigMap dengan akhiran hash otomatis agar Pod restart saat isi berubah"
            ],
            "a": 2,
            "explain": "Taint & Toleration berperan untuk menolak penjadwalan Pod sembarangan pada node khusus kecuali Pod membawa izin toleration."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `podAntiAffinity` pada topik Scheduling: Affinity, Taints & Tolerations di Kubernetes?",
            "options": [
              "menerapkan direktori Kustomize langsung menggunakan dukungan bawaan kubectl",
              "menguji apakah pengguna atau ServiceAccount tertentu memiliki hak melakukan aksi spesifik",
              "menolak penjadwalan Pod sembarangan pada node khusus kecuali Pod membawa izin toleration",
              "menyebar replika Pod ke node atau zona ketersediaan berbeda demi high availability"
            ],
            "a": 3,
            "explain": "podAntiAffinity berperan untuk menyebar replika Pod ke node atau zona ketersediaan berbeda demi high availability."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `PodDisruptionBudget (PDB)` pada topik Scheduling: Affinity, Taints & Tolerations di Kubernetes?",
            "options": [
              "menjamin jumlah minimum Pod tetap aktif selama pemeliharaan atau pengurasan node",
              "menempatkan Pod pada node yang memiliki label perangkat keras tertentu (mis. SSD/GPU)",
              "mendeteksi perubahan manual di klaster yang menyimpang dari manifest di repositori",
              "mesin kebijakan admission yang memvalidasi setiap manifest sebelum diterima API server"
            ],
            "a": 0,
            "explain": "PodDisruptionBudget (PDB) berperan untuk menjamin jumlah minimum Pod tetap aktif selama pemeliharaan atau pengurasan node."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `kubectl drain` pada topik Scheduling: Affinity, Taints & Tolerations di Kubernetes?",
            "options": [
              "penegakan standar keamanan bawaan (Privileged, Baseline, Restricted) pada tingkat namespace",
              "mengosongkan Pod dari sebuah node secara aman sebelum upgrade OS atau perawatan",
              "mengenkripsi dan mengautentikasi seluruh komunikasi antar layanan di dalam klaster secara transparan",
              "agen pengumpul log ringan DaemonSet yang mengirim log container ke penyimpanan terpusat"
            ],
            "a": 1,
            "explain": "kubectl drain berperan untuk mengosongkan Pod dari sebuah node secara aman sebelum upgrade OS atau perawatan."
          }
        ]
      },
      {
        "id": "kubernetes-21",
        "level": "Advance",
        "title": "GitOps dengan Argo CD & Flux",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Kubernetes (GitOps dengan Argo CD & Flux), perintah atau konsep yang berfungsi untuk menjadikan repositori Git sebagai satu-satunya sumber kebenaran status klaster adalah",
            "options": [
              "GitOps",
              "Control Plane",
              "kubectl describe pod",
              "kubectl rollout undo"
            ],
            "a": 0,
            "explain": "GitOps digunakan untuk menjadikan repositori Git sebagai satu-satunya sumber kebenaran status klaster."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (GitOps dengan Argo CD & Flux), perintah atau konsep yang berfungsi untuk agen sinkronisasi deklaratif yang otomatis menyelaraskan klaster dengan commit Git adalah",
            "options": [
              "RollingUpdate",
              "Argo CD",
              "Namespace",
              "kubectl get pods -l"
            ],
            "a": 1,
            "explain": "Argo CD digunakan untuk agen sinkronisasi deklaratif yang otomatis menyelaraskan klaster dengan commit Git."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (GitOps dengan Argo CD & Flux), perintah atau konsep yang berfungsi untuk mendeteksi perubahan manual di klaster yang menyimpang dari manifest di repositori adalah",
            "options": [
              "Annotations",
              "Volume Mount Secret",
              "Drift Detection",
              "livenessProbe"
            ],
            "a": 2,
            "explain": "Drift Detection digunakan untuk mendeteksi perubahan manual di klaster yang menyimpang dari manifest di repositori."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (GitOps dengan Argo CD & Flux), perintah atau konsep yang berfungsi untuk mengembalikan konfigurasi klaster otomatis sesuai Git bila terjadi perubahan manual adalah",
            "options": [
              "--dry-run=client -o yaml",
              "resources.limits",
              "Gateway API",
              "Self-Heal Sync"
            ],
            "a": 3,
            "explain": "Self-Heal Sync digunakan untuk mengembalikan konfigurasi klaster otomatis sesuai Git bila terjadi perubahan manual."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (GitOps dengan Argo CD & Flux), perintah atau konsep yang berfungsi untuk mengelola puluhan layanan mikro secara hierarkis lewat satu aplikasi induk GitOps adalah",
            "options": [
              "App of Apps Pattern",
              "cert-manager",
              "ReclaimPolicy Retain",
              "Job"
            ],
            "a": 0,
            "explain": "App of Apps Pattern digunakan untuk mengelola puluhan layanan mikro secara hierarkis lewat satu aplikasi induk GitOps."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `GitOps` pada topik GitOps dengan Argo CD & Flux di Kubernetes?",
            "options": [
              "menjadikan repositori Git sebagai satu-satunya sumber kebenaran status klaster",
              "mendefinisikan izin akses lintas seluruh namespace atau objek tingkat klaster seperti Node",
              "membatasi koneksi keluar Pod agar hanya bisa menghubungi database atau domain sah",
              "agen sinkronisasi deklaratif yang otomatis menyelaraskan klaster dengan commit Git"
            ],
            "a": 0,
            "explain": "GitOps berperan untuk menjadikan repositori Git sebagai satu-satunya sumber kebenaran status klaster."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Argo CD` pada topik GitOps dengan Argo CD & Flux di Kubernetes?",
            "options": [
              "menjadikan repositori Git sebagai satu-satunya sumber kebenaran status klaster",
              "agen sinkronisasi deklaratif yang otomatis menyelaraskan klaster dengan commit Git",
              "menutup celah peningkatan hak akses proses anak di dalam container",
              "mengurangi beban API server dengan memantau perubahan objek melalui event streaming"
            ],
            "a": 1,
            "explain": "Argo CD berperan untuk agen sinkronisasi deklaratif yang otomatis menyelaraskan klaster dengan commit Git."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Drift Detection` pada topik GitOps dengan Argo CD & Flux di Kubernetes?",
            "options": [
              "mekanisme penahan penghapusan objek agar controller sempat membersihkan resource cloud luar",
              "menarik metrik /metrics secara berkala dari Pod dan komponen klaster Kubernetes",
              "mendeteksi perubahan manual di klaster yang menyimpang dari manifest di repositori",
              "mengontrol kecepatan penggantian Pod selama RollingUpdate agar kapasitas tetap terjaga"
            ],
            "a": 2,
            "explain": "Drift Detection berperan untuk mendeteksi perubahan manual di klaster yang menyimpang dari manifest di repositori."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Self-Heal Sync` pada topik GitOps dengan Argo CD & Flux di Kubernetes?",
            "options": [
              "controller pengiriman progresif yang mengotomatiskan promosi atau rollback Canary berdasarkan metrik",
              "target batas kehilangan data maksimum dan waktu pemulihan layanan saat bencana",
              "galat saat klaster gagal menarik image akibat nama tag salah atau imagePullSecrets hilang",
              "mengembalikan konfigurasi klaster otomatis sesuai Git bila terjadi perubahan manual"
            ],
            "a": 3,
            "explain": "Self-Heal Sync berperan untuk mengembalikan konfigurasi klaster otomatis sesuai Git bila terjadi perubahan manual."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `App of Apps Pattern` pada topik GitOps dengan Argo CD & Flux di Kubernetes?",
            "options": [
              "mengelola puluhan layanan mikro secara hierarkis lewat satu aplikasi induk GitOps",
              "menurunkan replika lingkungan pengembangan di luar jam kerja untuk menghemat tagihan",
              "mendistribusikan aplikasi ke beberapa wilayah geografis demi latensi rendah dan redundansi",
              "menjamin setiap perubahan klaster teraudit, konsisten, dan mudah di-rollback via Git"
            ],
            "a": 0,
            "explain": "App of Apps Pattern berperan untuk mengelola puluhan layanan mikro secara hierarkis lewat satu aplikasi induk GitOps."
          }
        ]
      },
      {
        "id": "kubernetes-22",
        "level": "Advance",
        "title": "Pod Security Standards & Hardening",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Kubernetes (Pod Security Standards & Hardening), perintah atau konsep yang berfungsi untuk memaksa container ditolak berjalan jika image mencoba menggunakan UID 0 (root) adalah",
            "options": [
              "Secret",
              "kubectl port-forward",
              "resources.requests",
              "securityContext.runAsNonRoot"
            ],
            "a": 3,
            "explain": "securityContext.runAsNonRoot digunakan untuk memaksa container ditolak berjalan jika image mencoba menggunakan UID 0 (root)."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Pod Security Standards & Hardening), perintah atau konsep yang berfungsi untuk mencegah proses aplikasi menulis atau menanam malware di sistem file root container adalah",
            "options": [
              "readOnlyRootFilesystem",
              "failureThreshold",
              "Ingress Controller",
              "ReadWriteOnce (RWO)"
            ],
            "a": 0,
            "explain": "readOnlyRootFilesystem digunakan untuk mencegah proses aplikasi menulis atau menanam malware di sistem file root container."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Pod Security Standards & Hardening), perintah atau konsep yang berfungsi untuk menutup celah peningkatan hak akses proses anak di dalam container adalah",
            "options": [
              "StorageClass",
              "allowPrivilegeEscalation: false",
              "Stable Network Identity",
              "Metrics Server"
            ],
            "a": 1,
            "explain": "allowPrivilegeEscalation: false digunakan untuk menutup celah peningkatan hak akses proses anak di dalam container."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Pod Security Standards & Hardening), perintah atau konsep yang berfungsi untuk penegakan standar keamanan bawaan (Privileged, Baseline, Restricted) pada tingkat namespace adalah",
            "options": [
              "HorizontalPodAutoscaler (HPA)",
              "values.yaml",
              "Pod Security Admission",
              "Strategic Merge Patch"
            ],
            "a": 2,
            "explain": "Pod Security Admission digunakan untuk penegakan standar keamanan bawaan (Privileged, Baseline, Restricted) pada tingkat namespace."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Pod Security Standards & Hardening), perintah atau konsep yang berfungsi untuk mesin kebijakan admission yang memvalidasi setiap manifest sebelum diterima API server adalah",
            "options": [
              "configMapGenerator",
              "NetworkPolicy",
              "podAntiAffinity",
              "Kyverno / OPA Gatekeeper"
            ],
            "a": 3,
            "explain": "Kyverno / OPA Gatekeeper digunakan untuk mesin kebijakan admission yang memvalidasi setiap manifest sebelum diterima API server."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `securityContext.runAsNonRoot` pada topik Pod Security Standards & Hardening di Kubernetes?",
            "options": [
              "proxy jaringan ringan yang mencegat trafik masuk/keluar Pod untuk telemetri dan keamanan",
              "menjalankan dua lingkungan identik lalu memindahkan seluruh trafik sekaligus ke versi baru",
              "menyebar Control Plane dan Worker Node lintas beberapa Availability Zone cloud",
              "memaksa container ditolak berjalan jika image mencoba menggunakan UID 0 (root)"
            ],
            "a": 3,
            "explain": "securityContext.runAsNonRoot berperan untuk memaksa container ditolak berjalan jika image mencoba menggunakan UID 0 (root)."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `readOnlyRootFilesystem` pada topik Pod Security Standards & Hardening di Kubernetes?",
            "options": [
              "mencegah proses aplikasi menulis atau menanam malware di sistem file root container",
              "alat pencadangan dan migrasi manifest klaster beserta snapshot PersistentVolume",
              "memetakan rincian biaya cloud secara akurat per namespace, Deployment, atau tim",
              "berpindah antar klaster dev, staging, dan produksi secara aman lewat konfigurasi konteks"
            ],
            "a": 0,
            "explain": "readOnlyRootFilesystem berperan untuk mencegah proses aplikasi menulis atau menanam malware di sistem file root container."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `allowPrivilegeEscalation: false` pada topik Pod Security Standards & Hardening di Kubernetes?",
            "options": [
              "mengurutkan kronologi kejadian klaster terbaru guna mempercepat analisis akar masalah",
              "menutup celah peningkatan hak akses proses anak di dalam container",
              "pertahanan berlapis untuk mengisolasi izin, jaringan, dan hak akses proses container",
              "penyimpanan key-value terdistribusi tempat seluruh konfigurasi klaster tersimpan"
            ],
            "a": 1,
            "explain": "allowPrivilegeEscalation: false berperan untuk menutup celah peningkatan hak akses proses anak di dalam container."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Pod Security Admission` pada topik Pod Security Standards & Hardening di Kubernetes?",
            "options": [
              "pintu masuk utama seluruh permintaan REST dan perintah kubectl",
              "container persiapan yang harus tuntas sebelum container utama Pod mulai berjalan",
              "penegakan standar keamanan bawaan (Privileged, Baseline, Restricted) pada tingkat namespace",
              "membuka port statis (30000–32767) di setiap node untuk akses dari luar klaster"
            ],
            "a": 2,
            "explain": "Pod Security Admission berperan untuk penegakan standar keamanan bawaan (Privileged, Baseline, Restricted) pada tingkat namespace."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Kyverno / OPA Gatekeeper` pada topik Pod Security Standards & Hardening di Kubernetes?",
            "options": [
              "tipe Service default yang hanya bisa diakses secara internal di dalam klaster",
              "membatasi total penggunaan CPU, memori, dan jumlah objek dalam satu namespace",
              "seleksi label berbasis operator himpunan seperti In, NotIn, dan Exists",
              "mesin kebijakan admission yang memvalidasi setiap manifest sebelum diterima API server"
            ],
            "a": 3,
            "explain": "Kyverno / OPA Gatekeeper berperan untuk mesin kebijakan admission yang memvalidasi setiap manifest sebelum diterima API server."
          }
        ]
      },
      {
        "id": "kubernetes-23",
        "level": "Advance",
        "title": "Custom Resource Definitions (CRD) & Operator",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Kubernetes (Custom Resource Definitions (CRD) & Operator), perintah atau konsep yang berfungsi untuk memperluas API Kubernetes dengan jenis objek domain baru seperti Database atau Certificate adalah",
            "options": [
              "volumeClaimTemplates",
              "ttlSecondsAfterFinished",
              "CustomResourceDefinition (CRD)",
              "helm upgrade --install"
            ],
            "a": 2,
            "explain": "CustomResourceDefinition (CRD) digunakan untuk memperluas API Kubernetes dengan jenis objek domain baru seperti Database atau Certificate."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Custom Resource Definitions (CRD) & Operator), perintah atau konsep yang berfungsi untuk mengemas pengetahuan operasional manusia (backup/failover) ke dalam controller otomatis adalah",
            "options": [
              "Helm Chart",
              "kubectl apply -k",
              "kubectl auth can-i",
              "Operator Pattern"
            ],
            "a": 3,
            "explain": "Operator Pattern digunakan untuk mengemas pengetahuan operasional manusia (backup/failover) ke dalam controller otomatis."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Custom Resource Definitions (CRD) & Operator), perintah atau konsep yang berfungsi untuk siklus pemantauan berkelanjutan yang menyamakan status aktual dengan desired state adalah",
            "options": [
              "Reconciliation Loop",
              "Least Privilege RBAC",
              "nodeSelector",
              "Drift Detection"
            ],
            "a": 0,
            "explain": "Reconciliation Loop digunakan untuk siklus pemantauan berkelanjutan yang menyamakan status aktual dengan desired state."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Custom Resource Definitions (CRD) & Operator), perintah atau konsep yang berfungsi untuk mekanisme penahan penghapusan objek agar controller sempat membersihkan resource cloud luar adalah",
            "options": [
              "Argo CD",
              "Finalizer",
              "Pod Security Admission",
              "mTLS Otomatis"
            ],
            "a": 1,
            "explain": "Finalizer digunakan untuk mekanisme penahan penghapusan objek agar controller sempat membersihkan resource cloud luar."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Custom Resource Definitions (CRD) & Operator), perintah atau konsep yang berfungsi untuk mengurangi beban API server dengan memantau perubahan objek melalui event streaming adalah",
            "options": [
              "ServiceMonitor",
              "Shadow Traffic (Mirroring)",
              "Informer & Watch Cache",
              "Right-Sizing Requests"
            ],
            "a": 2,
            "explain": "Informer & Watch Cache digunakan untuk mengurangi beban API server dengan memantau perubahan objek melalui event streaming."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `CustomResourceDefinition (CRD)` pada topik Custom Resource Definitions (CRD) & Operator di Kubernetes?",
            "options": [
              "mengarahkan pengguna secara geografis menuju klaster regional terdekat yang sehat",
              "mesin fisik atau virtual tempat Pod aplikasi dijalankan",
              "memperluas API Kubernetes dengan jenis objek domain baru seperti Database atau Certificate",
              "alamat jaringan bersama di mana container dalam satu Pod berkomunikasi via localhost"
            ],
            "a": 2,
            "explain": "CustomResourceDefinition (CRD) berperan untuk memperluas API Kubernetes dengan jenis objek domain baru seperti Database atau Certificate."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Operator Pattern` pada topik Custom Resource Definitions (CRD) & Operator di Kubernetes?",
            "options": [
              "menampilkan detail lengkap event penjadwalan dan penyebab error sebuah Pod",
              "mengembalikan Deployment ke revisi sebelumnya saat rilis baru bermasalah",
              "namespace bawaan tempat komponen inti Kubernetes seperti CoreDNS berjalan",
              "mengemas pengetahuan operasional manusia (backup/failover) ke dalam controller otomatis"
            ],
            "a": 3,
            "explain": "Operator Pattern berperan untuk mengemas pengetahuan operasional manusia (backup/failover) ke dalam controller otomatis."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Reconciliation Loop` pada topik Custom Resource Definitions (CRD) & Operator di Kubernetes?",
            "options": [
              "siklus pemantauan berkelanjutan yang menyamakan status aktual dengan desired state",
              "memisahkan sumber daya klaster secara logis seperti staging dan production",
              "menyaring daftar Pod berdasarkan pencocokan label tertentu",
              "menyinkronkan rahasia dari Vault atau AWS Secrets Manager ke Kubernetes Secret"
            ],
            "a": 0,
            "explain": "Reconciliation Loop berperan untuk siklus pemantauan berkelanjutan yang menyamakan status aktual dengan desired state."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Finalizer` pada topik Custom Resource Definitions (CRD) & Operator di Kubernetes?",
            "options": [
              "memasang isi Secret sebagai berkas read-only di dalam direktori container",
              "mekanisme penahan penghapusan objek agar controller sempat membersihkan resource cloud luar",
              "mendeteksi aplikasi yang macet/deadlock agar kubelet me-restart container otomatis",
              "satuan alokasi CPU Kubernetes di mana 500m setara dengan setengah core"
            ],
            "a": 1,
            "explain": "Finalizer berperan untuk mekanisme penahan penghapusan objek agar controller sempat membersihkan resource cloud luar."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Informer & Watch Cache` pada topik Custom Resource Definitions (CRD) & Operator di Kubernetes?",
            "options": [
              "batas maksimum CPU dan memori yang tidak boleh dilampaui container",
              "standar perutean modern penerus Ingress dengan pemisahan peran infrastruktur dan aplikasi",
              "mengurangi beban API server dengan memantau perubahan objek melalui event streaming",
              "mengelola beban kerja stateful seperti database dengan nama Pod dan penyimpanan stabil"
            ],
            "a": 2,
            "explain": "Informer & Watch Cache berperan untuk mengurangi beban API server dengan memantau perubahan objek melalui event streaming."
          }
        ]
      },
      {
        "id": "kubernetes-24",
        "level": "Advance",
        "title": "Service Mesh (Istio & Linkerd)",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Kubernetes (Service Mesh (Istio & Linkerd)), perintah atau konsep yang berfungsi untuk mengenkripsi dan mengautentikasi seluruh komunikasi antar layanan di dalam klaster secara transparan adalah",
            "options": [
              "namespaceSelector",
              "mTLS Otomatis",
              "GitOps",
              "allowPrivilegeEscalation: false"
            ],
            "a": 1,
            "explain": "mTLS Otomatis digunakan untuk mengenkripsi dan mengautentikasi seluruh komunikasi antar layanan di dalam klaster secara transparan."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Service Mesh (Istio & Linkerd)), perintah atau konsep yang berfungsi untuk mengarahkan persentase kecil trafik (mis. 5%) ke versi baru sebelum rilis penuh adalah",
            "options": [
              "readOnlyRootFilesystem",
              "Finalizer",
              "Canary Traffic Splitting",
              "Prometheus Scraping"
            ],
            "a": 2,
            "explain": "Canary Traffic Splitting digunakan untuk mengarahkan persentase kecil trafik (mis. 5%) ke versi baru sebelum rilis penuh."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Service Mesh (Istio & Linkerd)), perintah atau konsep yang berfungsi untuk memutus sementara panggilan ke layanan yang sedang gagal agar tidak memicu kegagalan berantai adalah",
            "options": [
              "Ambient / Sidecarless Mesh",
              "Argo Rollouts",
              "RPO & RTO",
              "Circuit Breaker Mesh"
            ],
            "a": 3,
            "explain": "Circuit Breaker Mesh digunakan untuk memutus sementara panggilan ke layanan yang sedang gagal agar tidak memicu kegagalan berantai."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Service Mesh (Istio & Linkerd)), perintah atau konsep yang berfungsi untuk proxy jaringan ringan yang mencegat trafik masuk/keluar Pod untuk telemetri dan keamanan adalah",
            "options": [
              "Sidecar Proxy (Envoy)",
              "Multi-AZ Cluster",
              "Scale-to-Zero Staging",
              "Cluster Federation"
            ],
            "a": 0,
            "explain": "Sidecar Proxy (Envoy) digunakan untuk proxy jaringan ringan yang mencegat trafik masuk/keluar Pod untuk telemetri dan keamanan."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Service Mesh (Istio & Linkerd)), perintah atau konsep yang berfungsi untuk arsitektur mesh modern yang menurunkan konsumsi RAM tanpa menyuntikkan sidecar per Pod adalah",
            "options": [
              "kubeconfig Context",
              "Ambient / Sidecarless Mesh",
              "HPA + Right-Sizing",
              "kubelet"
            ],
            "a": 1,
            "explain": "Ambient / Sidecarless Mesh digunakan untuk arsitektur mesh modern yang menurunkan konsumsi RAM tanpa menyuntikkan sidecar per Pod."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `mTLS Otomatis` pada topik Service Mesh (Istio & Linkerd) di Kubernetes?",
            "options": [
              "pasangan key-value terindeks untuk memilih dan mengelompokkan objek Kubernetes",
              "mengenkripsi dan mengautentikasi seluruh komunikasi antar layanan di dalam klaster secara transparan",
              "menyuntikkan seluruh pasangan kunci dari ConfigMap atau Secret sebagai ENV container",
              "menghasilkan kerangka manifest YAML tanpa benar-benar membuat objek di klaster"
            ],
            "a": 1,
            "explain": "mTLS Otomatis berperan untuk mengenkripsi dan mengautentikasi seluruh komunikasi antar layanan di dalam klaster secara transparan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Canary Traffic Splitting` pada topik Service Mesh (Istio & Linkerd) di Kubernetes?",
            "options": [
              "meneruskan port lokal laptop langsung ke Pod atau Service klaster tanpa expose publik",
              "jaminan minimum CPU dan memori yang dipakai kube-scheduler memilih node",
              "mengarahkan persentase kecil trafik (mis. 5%) ke versi baru sebelum rilis penuh",
              "mengotomatiskan penerbitan dan perpanjangan sertifikat TLS Let’s Encrypt di klaster"
            ],
            "a": 2,
            "explain": "Canary Traffic Splitting berperan untuk mengarahkan persentase kecil trafik (mis. 5%) ke versi baru sebelum rilis penuh."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Circuit Breaker Mesh` pada topik Service Mesh (Istio & Linkerd) di Kubernetes?",
            "options": [
              "komponen proxy seperti NGINX atau Traefik yang mengeksekusi aturan objek Ingress",
              "mode akses volume yang dapat dipasang baca-tulis oleh satu node sekaligus",
              "menjalankan tepat satu salinan Pod agen (mis. collector log/metrik) di setiap node klaster",
              "memutus sementara panggilan ke layanan yang sedang gagal agar tidak memicu kegagalan berantai"
            ],
            "a": 3,
            "explain": "Circuit Breaker Mesh berperan untuk memutus sementara panggilan ke layanan yang sedang gagal agar tidak memicu kegagalan berantai."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Sidecar Proxy (Envoy)` pada topik Service Mesh (Istio & Linkerd) di Kubernetes?",
            "options": [
              "proxy jaringan ringan yang mencegat trafik masuk/keluar Pod untuk telemetri dan keamanan",
              "mempertahankan hostname tetap bagi tiap replika meski Pod dijadwalkan ulang",
              "komponen pengumpul metrik resource dasar yang dibutuhkan HPA dan kubectl top",
              "mengembalikan rilis aplikasi Helm ke nomor revisi sebelumnya secara instan"
            ],
            "a": 0,
            "explain": "Sidecar Proxy (Envoy) berperan untuk proxy jaringan ringan yang mencegat trafik masuk/keluar Pod untuk telemetri dan keamanan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Ambient / Sidecarless Mesh` pada topik Service Mesh (Istio & Linkerd) di Kubernetes?",
            "options": [
              "berkas parameter konfigurasi untuk mengganti variabel lingkungan pada Helm Chart",
              "arsitektur mesh modern yang menurunkan konsumsi RAM tanpa menyuntikkan sidecar per Pod",
              "menimpa hanya field tertentu dari manifest dasar tanpa menyalin seluruh file YAML",
              "memblokir seluruh trafik masuk ke Pod kecuali yang secara eksplisit diizinkan aturan"
            ],
            "a": 1,
            "explain": "Ambient / Sidecarless Mesh berperan untuk arsitektur mesh modern yang menurunkan konsumsi RAM tanpa menyuntikkan sidecar per Pod."
          }
        ]
      },
      {
        "id": "kubernetes-25",
        "level": "Advance",
        "title": "Observabilitas: Prometheus, Loki & Tempo",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Kubernetes (Observabilitas: Prometheus, Loki & Tempo), perintah atau konsep yang berfungsi untuk menarik metrik /metrics secara berkala dari Pod dan komponen klaster Kubernetes adalah",
            "options": [
              "Prometheus Scraping",
              "kube-state-metrics",
              "Velero",
              "Kubecost / OpenCost"
            ],
            "a": 0,
            "explain": "Prometheus Scraping digunakan untuk menarik metrik /metrics secara berkala dari Pod dan komponen klaster Kubernetes."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Observabilitas: Prometheus, Loki & Tempo), perintah atau konsep yang berfungsi untuk CRD Prometheus Operator untuk menemukan target scraping layanan secara dinamis adalah",
            "options": [
              "Karpenter",
              "ServiceMonitor",
              "kubectl get events --sort-by",
              "RBAC + NetworkPolicy + Non-Root"
            ],
            "a": 1,
            "explain": "ServiceMonitor digunakan untuk CRD Prometheus Operator untuk menemukan target scraping layanan secara dinamis."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Observabilitas: Prometheus, Loki & Tempo), perintah atau konsep yang berfungsi untuk agen pengumpul log ringan DaemonSet yang mengirim log container ke penyimpanan terpusat adalah",
            "options": [
              "Deployment + Probes + PDB",
              "kube-apiserver",
              "Fluent Bit / Promtail",
              "Init Container"
            ],
            "a": 2,
            "explain": "Fluent Bit / Promtail digunakan untuk agen pengumpul log ringan DaemonSet yang mengirim log container ke penyimpanan terpusat."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Observabilitas: Prometheus, Loki & Tempo), perintah atau konsep yang berfungsi untuk menerima, memproses, dan mengekspor trace, metrik, serta log lintas bahasa adalah",
            "options": [
              "Shared Pod IP",
              "ClusterIP",
              "ResourceQuota",
              "OpenTelemetry Collector"
            ],
            "a": 3,
            "explain": "OpenTelemetry Collector digunakan untuk menerima, memproses, dan mengekspor trace, metrik, serta log lintas bahasa."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Observabilitas: Prometheus, Loki & Tempo), perintah atau konsep yang berfungsi untuk mengekspos metrik status objek klaster seperti jumlah Deployment gagal atau Pod Pending adalah",
            "options": [
              "kube-state-metrics",
              "kube-system",
              "matchLabels",
              "kubectl apply -f"
            ],
            "a": 0,
            "explain": "kube-state-metrics digunakan untuk mengekspos metrik status objek klaster seperti jumlah Deployment gagal atau Pod Pending."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Prometheus Scraping` pada topik Observabilitas: Prometheus, Loki & Tempo di Kubernetes?",
            "options": [
              "menarik metrik /metrics secara berkala dari Pod dan komponen klaster Kubernetes",
              "permintaan ruang penyimpanan dengan ukuran dan mode akses tertentu oleh aplikasi",
              "memulai dan menghentikan Pod StatefulSet secara berurutan (db-0, db-1, db-2)",
              "menambah atau mengurangi jumlah replika Pod otomatis sesuai beban CPU/memori"
            ],
            "a": 0,
            "explain": "Prometheus Scraping berperan untuk menarik metrik /metrics secara berkala dari Pod dan komponen klaster Kubernetes."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `ServiceMonitor` pada topik Observabilitas: Prometheus, Loki & Tempo di Kubernetes?",
            "options": [
              "membersihkan otomatis objek Job yang sudah selesai agar etcd tetap rapi",
              "CRD Prometheus Operator untuk menemukan target scraping layanan secara dinamis",
              "memasang rilis baru atau memperbarui rilis Helm yang sudah ada secara idempoten",
              "membuat ConfigMap dengan akhiran hash otomatis agar Pod restart saat isi berubah"
            ],
            "a": 1,
            "explain": "ServiceMonitor berperan untuk CRD Prometheus Operator untuk menemukan target scraping layanan secara dinamis."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Fluent Bit / Promtail` pada topik Observabilitas: Prometheus, Loki & Tempo di Kubernetes?",
            "options": [
              "menerapkan direktori Kustomize langsung menggunakan dukungan bawaan kubectl",
              "menguji apakah pengguna atau ServiceAccount tertentu memiliki hak melakukan aksi spesifik",
              "agen pengumpul log ringan DaemonSet yang mengirim log container ke penyimpanan terpusat",
              "menolak penjadwalan Pod sembarangan pada node khusus kecuali Pod membawa izin toleration"
            ],
            "a": 2,
            "explain": "Fluent Bit / Promtail berperan untuk agen pengumpul log ringan DaemonSet yang mengirim log container ke penyimpanan terpusat."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `OpenTelemetry Collector` pada topik Observabilitas: Prometheus, Loki & Tempo di Kubernetes?",
            "options": [
              "menempatkan Pod pada node yang memiliki label perangkat keras tertentu (mis. SSD/GPU)",
              "mendeteksi perubahan manual di klaster yang menyimpang dari manifest di repositori",
              "mesin kebijakan admission yang memvalidasi setiap manifest sebelum diterima API server",
              "menerima, memproses, dan mengekspor trace, metrik, serta log lintas bahasa"
            ],
            "a": 3,
            "explain": "OpenTelemetry Collector berperan untuk menerima, memproses, dan mengekspor trace, metrik, serta log lintas bahasa."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `kube-state-metrics` pada topik Observabilitas: Prometheus, Loki & Tempo di Kubernetes?",
            "options": [
              "mengekspos metrik status objek klaster seperti jumlah Deployment gagal atau Pod Pending",
              "penegakan standar keamanan bawaan (Privileged, Baseline, Restricted) pada tingkat namespace",
              "mengenkripsi dan mengautentikasi seluruh komunikasi antar layanan di dalam klaster secara transparan",
              "agen pengumpul log ringan DaemonSet yang mengirim log container ke penyimpanan terpusat"
            ],
            "a": 0,
            "explain": "kube-state-metrics berperan untuk mengekspos metrik status objek klaster seperti jumlah Deployment gagal atau Pod Pending."
          }
        ]
      },
      {
        "id": "kubernetes-26",
        "level": "Advance",
        "title": "Strategi Deployment: Blue-Green & Canary",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Kubernetes (Strategi Deployment: Blue-Green & Canary), perintah atau konsep yang berfungsi untuk menjalankan dua lingkungan identik lalu memindahkan seluruh trafik sekaligus ke versi baru adalah",
            "options": [
              "Control Plane",
              "kubectl describe pod",
              "kubectl rollout undo",
              "Blue-Green Deployment"
            ],
            "a": 3,
            "explain": "Blue-Green Deployment digunakan untuk menjalankan dua lingkungan identik lalu memindahkan seluruh trafik sekaligus ke versi baru."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Strategi Deployment: Blue-Green & Canary), perintah atau konsep yang berfungsi untuk controller pengiriman progresif yang mengotomatiskan promosi atau rollback Canary berdasarkan metrik adalah",
            "options": [
              "Argo Rollouts",
              "RollingUpdate",
              "Namespace",
              "kubectl get pods -l"
            ],
            "a": 0,
            "explain": "Argo Rollouts digunakan untuk controller pengiriman progresif yang mengotomatiskan promosi atau rollback Canary berdasarkan metrik."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Strategi Deployment: Blue-Green & Canary), perintah atau konsep yang berfungsi untuk mengontrol kecepatan penggantian Pod selama RollingUpdate agar kapasitas tetap terjaga adalah",
            "options": [
              "Annotations",
              "maxUnavailable & maxSurge",
              "Volume Mount Secret",
              "livenessProbe"
            ],
            "a": 1,
            "explain": "maxUnavailable & maxSurge digunakan untuk mengontrol kecepatan penggantian Pod selama RollingUpdate agar kapasitas tetap terjaga."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Strategi Deployment: Blue-Green & Canary), perintah atau konsep yang berfungsi untuk menyalin trafik produksi ke versi baru secara senyap untuk pengujian beban tanpa berdampak ke user adalah",
            "options": [
              "--dry-run=client -o yaml",
              "resources.limits",
              "Shadow Traffic (Mirroring)",
              "Gateway API"
            ],
            "a": 2,
            "explain": "Shadow Traffic (Mirroring) digunakan untuk menyalin trafik produksi ke versi baru secara senyap untuk pengujian beban tanpa berdampak ke user."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Strategi Deployment: Blue-Green & Canary), perintah atau konsep yang berfungsi untuk membatalkan rilis otomatis ketika tingkat error 5xx melewati ambang batas SLA adalah",
            "options": [
              "cert-manager",
              "ReclaimPolicy Retain",
              "Job",
              "Automated Rollback"
            ],
            "a": 3,
            "explain": "Automated Rollback digunakan untuk membatalkan rilis otomatis ketika tingkat error 5xx melewati ambang batas SLA."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Blue-Green Deployment` pada topik Strategi Deployment: Blue-Green & Canary di Kubernetes?",
            "options": [
              "mendefinisikan izin akses lintas seluruh namespace atau objek tingkat klaster seperti Node",
              "membatasi koneksi keluar Pod agar hanya bisa menghubungi database atau domain sah",
              "agen sinkronisasi deklaratif yang otomatis menyelaraskan klaster dengan commit Git",
              "menjalankan dua lingkungan identik lalu memindahkan seluruh trafik sekaligus ke versi baru"
            ],
            "a": 3,
            "explain": "Blue-Green Deployment berperan untuk menjalankan dua lingkungan identik lalu memindahkan seluruh trafik sekaligus ke versi baru."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Argo Rollouts` pada topik Strategi Deployment: Blue-Green & Canary di Kubernetes?",
            "options": [
              "controller pengiriman progresif yang mengotomatiskan promosi atau rollback Canary berdasarkan metrik",
              "menjadikan repositori Git sebagai satu-satunya sumber kebenaran status klaster",
              "menutup celah peningkatan hak akses proses anak di dalam container",
              "mengurangi beban API server dengan memantau perubahan objek melalui event streaming"
            ],
            "a": 0,
            "explain": "Argo Rollouts berperan untuk controller pengiriman progresif yang mengotomatiskan promosi atau rollback Canary berdasarkan metrik."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `maxUnavailable & maxSurge` pada topik Strategi Deployment: Blue-Green & Canary di Kubernetes?",
            "options": [
              "mekanisme penahan penghapusan objek agar controller sempat membersihkan resource cloud luar",
              "mengontrol kecepatan penggantian Pod selama RollingUpdate agar kapasitas tetap terjaga",
              "menarik metrik /metrics secara berkala dari Pod dan komponen klaster Kubernetes",
              "menguji ketangguhan klaster dengan menyimulasikan matinya Pod atau node secara terkendali"
            ],
            "a": 1,
            "explain": "maxUnavailable & maxSurge berperan untuk mengontrol kecepatan penggantian Pod selama RollingUpdate agar kapasitas tetap terjaga."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Shadow Traffic (Mirroring)` pada topik Strategi Deployment: Blue-Green & Canary di Kubernetes?",
            "options": [
              "controller pengiriman progresif yang mengotomatiskan promosi atau rollback Canary berdasarkan metrik",
              "target batas kehilangan data maksimum dan waktu pemulihan layanan saat bencana",
              "menyalin trafik produksi ke versi baru secara senyap untuk pengujian beban tanpa berdampak ke user",
              "galat saat klaster gagal menarik image akibat nama tag salah atau imagePullSecrets hilang"
            ],
            "a": 2,
            "explain": "Shadow Traffic (Mirroring) berperan untuk menyalin trafik produksi ke versi baru secara senyap untuk pengujian beban tanpa berdampak ke user."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Automated Rollback` pada topik Strategi Deployment: Blue-Green & Canary di Kubernetes?",
            "options": [
              "menurunkan replika lingkungan pengembangan di luar jam kerja untuk menghemat tagihan",
              "mendistribusikan aplikasi ke beberapa wilayah geografis demi latensi rendah dan redundansi",
              "menjamin setiap perubahan klaster teraudit, konsisten, dan mudah di-rollback via Git",
              "membatalkan rilis otomatis ketika tingkat error 5xx melewati ambang batas SLA"
            ],
            "a": 3,
            "explain": "Automated Rollback berperan untuk membatalkan rilis otomatis ketika tingkat error 5xx melewati ambang batas SLA."
          }
        ]
      },
      {
        "id": "kubernetes-27",
        "level": "Advance",
        "title": "Backup, Disaster Recovery & Velero",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Kubernetes (Backup, Disaster Recovery & Velero), perintah atau konsep yang berfungsi untuk mencadangkan basis data inti klaster untuk pemulihan total saat terjadi kegagalan parah adalah",
            "options": [
              "Secret",
              "kubectl port-forward",
              "etcd Snapshot",
              "resources.requests"
            ],
            "a": 2,
            "explain": "etcd Snapshot digunakan untuk mencadangkan basis data inti klaster untuk pemulihan total saat terjadi kegagalan parah."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Backup, Disaster Recovery & Velero), perintah atau konsep yang berfungsi untuk alat pencadangan dan migrasi manifest klaster beserta snapshot PersistentVolume adalah",
            "options": [
              "failureThreshold",
              "Ingress Controller",
              "ReadWriteOnce (RWO)",
              "Velero"
            ],
            "a": 3,
            "explain": "Velero digunakan untuk alat pencadangan dan migrasi manifest klaster beserta snapshot PersistentVolume."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Backup, Disaster Recovery & Velero), perintah atau konsep yang berfungsi untuk menyebar Control Plane dan Worker Node lintas beberapa Availability Zone cloud adalah",
            "options": [
              "Multi-AZ Cluster",
              "StorageClass",
              "Stable Network Identity",
              "Metrics Server"
            ],
            "a": 0,
            "explain": "Multi-AZ Cluster digunakan untuk menyebar Control Plane dan Worker Node lintas beberapa Availability Zone cloud."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Backup, Disaster Recovery & Velero), perintah atau konsep yang berfungsi untuk target batas kehilangan data maksimum dan waktu pemulihan layanan saat bencana adalah",
            "options": [
              "HorizontalPodAutoscaler (HPA)",
              "RPO & RTO",
              "values.yaml",
              "Strategic Merge Patch"
            ],
            "a": 1,
            "explain": "RPO & RTO digunakan untuk target batas kehilangan data maksimum dan waktu pemulihan layanan saat bencana."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Backup, Disaster Recovery & Velero), perintah atau konsep yang berfungsi untuk menguji ketangguhan klaster dengan menyimulasikan matinya Pod atau node secara terkendali adalah",
            "options": [
              "configMapGenerator",
              "NetworkPolicy",
              "Chaos Engineering",
              "podAntiAffinity"
            ],
            "a": 2,
            "explain": "Chaos Engineering digunakan untuk menguji ketangguhan klaster dengan menyimulasikan matinya Pod atau node secara terkendali."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `etcd Snapshot` pada topik Backup, Disaster Recovery & Velero di Kubernetes?",
            "options": [
              "proxy jaringan ringan yang mencegat trafik masuk/keluar Pod untuk telemetri dan keamanan",
              "menjalankan dua lingkungan identik lalu memindahkan seluruh trafik sekaligus ke versi baru",
              "mencadangkan basis data inti klaster untuk pemulihan total saat terjadi kegagalan parah",
              "menyebar Control Plane dan Worker Node lintas beberapa Availability Zone cloud"
            ],
            "a": 2,
            "explain": "etcd Snapshot berperan untuk mencadangkan basis data inti klaster untuk pemulihan total saat terjadi kegagalan parah."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Velero` pada topik Backup, Disaster Recovery & Velero di Kubernetes?",
            "options": [
              "memetakan rincian biaya cloud secara akurat per namespace, Deployment, atau tim",
              "berpindah antar klaster dev, staging, dan produksi secara aman lewat konfigurasi konteks",
              "menjaga performa saat lonjakan trafik sekaligus efisiensi biaya infrastruktur cloud",
              "alat pencadangan dan migrasi manifest klaster beserta snapshot PersistentVolume"
            ],
            "a": 3,
            "explain": "Velero berperan untuk alat pencadangan dan migrasi manifest klaster beserta snapshot PersistentVolume."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Multi-AZ Cluster` pada topik Backup, Disaster Recovery & Velero di Kubernetes?",
            "options": [
              "menyebar Control Plane dan Worker Node lintas beberapa Availability Zone cloud",
              "mengurutkan kronologi kejadian klaster terbaru guna mempercepat analisis akar masalah",
              "pertahanan berlapis untuk mengisolasi izin, jaringan, dan hak akses proses container",
              "penyimpanan key-value terdistribusi tempat seluruh konfigurasi klaster tersimpan"
            ],
            "a": 0,
            "explain": "Multi-AZ Cluster berperan untuk menyebar Control Plane dan Worker Node lintas beberapa Availability Zone cloud."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `RPO & RTO` pada topik Backup, Disaster Recovery & Velero di Kubernetes?",
            "options": [
              "pintu masuk utama seluruh permintaan REST dan perintah kubectl",
              "target batas kehilangan data maksimum dan waktu pemulihan layanan saat bencana",
              "container persiapan yang harus tuntas sebelum container utama Pod mulai berjalan",
              "membuka port statis (30000–32767) di setiap node untuk akses dari luar klaster"
            ],
            "a": 1,
            "explain": "RPO & RTO berperan untuk target batas kehilangan data maksimum dan waktu pemulihan layanan saat bencana."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Chaos Engineering` pada topik Backup, Disaster Recovery & Velero di Kubernetes?",
            "options": [
              "tipe Service default yang hanya bisa diakses secara internal di dalam klaster",
              "membatasi total penggunaan CPU, memori, dan jumlah objek dalam satu namespace",
              "menguji ketangguhan klaster dengan menyimulasikan matinya Pod atau node secara terkendali",
              "seleksi label berbasis operator himpunan seperti In, NotIn, dan Exists"
            ],
            "a": 2,
            "explain": "Chaos Engineering berperan untuk menguji ketangguhan klaster dengan menyimulasikan matinya Pod atau node secara terkendali."
          }
        ]
      },
      {
        "id": "kubernetes-28",
        "level": "Advance",
        "title": "Optimasi Biaya (FinOps) di Kubernetes",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Kubernetes (Optimasi Biaya (FinOps) di Kubernetes), perintah atau konsep yang berfungsi untuk menyesuaikan requests CPU/RAM dengan pemakaian aktual agar tidak membayar kapasitas menganggur adalah",
            "options": [
              "volumeClaimTemplates",
              "Right-Sizing Requests",
              "ttlSecondsAfterFinished",
              "helm upgrade --install"
            ],
            "a": 1,
            "explain": "Right-Sizing Requests digunakan untuk menyesuaikan requests CPU/RAM dengan pemakaian aktual agar tidak membayar kapasitas menganggur."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Optimasi Biaya (FinOps) di Kubernetes), perintah atau konsep yang berfungsi untuk menjalankan beban kerja stateless toleran interupsi pada node cloud berdiskon tinggi adalah",
            "options": [
              "Helm Chart",
              "kubectl apply -k",
              "Spot / Preemptible Nodes",
              "kubectl auth can-i"
            ],
            "a": 2,
            "explain": "Spot / Preemptible Nodes digunakan untuk menjalankan beban kerja stateless toleran interupsi pada node cloud berdiskon tinggi."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Optimasi Biaya (FinOps) di Kubernetes), perintah atau konsep yang berfungsi untuk provisioner node pintar yang memilih tipe instance cloud paling efisien dalam hitungan detik adalah",
            "options": [
              "Least Privilege RBAC",
              "nodeSelector",
              "Drift Detection",
              "Karpenter"
            ],
            "a": 3,
            "explain": "Karpenter digunakan untuk provisioner node pintar yang memilih tipe instance cloud paling efisien dalam hitungan detik."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Optimasi Biaya (FinOps) di Kubernetes), perintah atau konsep yang berfungsi untuk memetakan rincian biaya cloud secara akurat per namespace, Deployment, atau tim adalah",
            "options": [
              "Kubecost / OpenCost",
              "Argo CD",
              "Pod Security Admission",
              "mTLS Otomatis"
            ],
            "a": 0,
            "explain": "Kubecost / OpenCost digunakan untuk memetakan rincian biaya cloud secara akurat per namespace, Deployment, atau tim."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Optimasi Biaya (FinOps) di Kubernetes), perintah atau konsep yang berfungsi untuk menurunkan replika lingkungan pengembangan di luar jam kerja untuk menghemat tagihan adalah",
            "options": [
              "Informer & Watch Cache",
              "Scale-to-Zero Staging",
              "ServiceMonitor",
              "Shadow Traffic (Mirroring)"
            ],
            "a": 1,
            "explain": "Scale-to-Zero Staging digunakan untuk menurunkan replika lingkungan pengembangan di luar jam kerja untuk menghemat tagihan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Right-Sizing Requests` pada topik Optimasi Biaya (FinOps) di Kubernetes di Kubernetes?",
            "options": [
              "mengarahkan pengguna secara geografis menuju klaster regional terdekat yang sehat",
              "menyesuaikan requests CPU/RAM dengan pemakaian aktual agar tidak membayar kapasitas menganggur",
              "mesin fisik atau virtual tempat Pod aplikasi dijalankan",
              "alamat jaringan bersama di mana container dalam satu Pod berkomunikasi via localhost"
            ],
            "a": 1,
            "explain": "Right-Sizing Requests berperan untuk menyesuaikan requests CPU/RAM dengan pemakaian aktual agar tidak membayar kapasitas menganggur."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Spot / Preemptible Nodes` pada topik Optimasi Biaya (FinOps) di Kubernetes di Kubernetes?",
            "options": [
              "menampilkan detail lengkap event penjadwalan dan penyebab error sebuah Pod",
              "mengembalikan Deployment ke revisi sebelumnya saat rilis baru bermasalah",
              "menjalankan beban kerja stateless toleran interupsi pada node cloud berdiskon tinggi",
              "namespace bawaan tempat komponen inti Kubernetes seperti CoreDNS berjalan"
            ],
            "a": 2,
            "explain": "Spot / Preemptible Nodes berperan untuk menjalankan beban kerja stateless toleran interupsi pada node cloud berdiskon tinggi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Karpenter` pada topik Optimasi Biaya (FinOps) di Kubernetes di Kubernetes?",
            "options": [
              "memisahkan sumber daya klaster secara logis seperti staging dan production",
              "menyaring daftar Pod berdasarkan pencocokan label tertentu",
              "menyinkronkan rahasia dari Vault atau AWS Secrets Manager ke Kubernetes Secret",
              "provisioner node pintar yang memilih tipe instance cloud paling efisien dalam hitungan detik"
            ],
            "a": 3,
            "explain": "Karpenter berperan untuk provisioner node pintar yang memilih tipe instance cloud paling efisien dalam hitungan detik."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Kubecost / OpenCost` pada topik Optimasi Biaya (FinOps) di Kubernetes di Kubernetes?",
            "options": [
              "memetakan rincian biaya cloud secara akurat per namespace, Deployment, atau tim",
              "memasang isi Secret sebagai berkas read-only di dalam direktori container",
              "mendeteksi aplikasi yang macet/deadlock agar kubelet me-restart container otomatis",
              "satuan alokasi CPU Kubernetes di mana 500m setara dengan setengah core"
            ],
            "a": 0,
            "explain": "Kubecost / OpenCost berperan untuk memetakan rincian biaya cloud secara akurat per namespace, Deployment, atau tim."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Scale-to-Zero Staging` pada topik Optimasi Biaya (FinOps) di Kubernetes di Kubernetes?",
            "options": [
              "batas maksimum CPU dan memori yang tidak boleh dilampaui container",
              "menurunkan replika lingkungan pengembangan di luar jam kerja untuk menghemat tagihan",
              "standar perutean modern penerus Ingress dengan pemisahan peran infrastruktur dan aplikasi",
              "mengelola beban kerja stateful seperti database dengan nama Pod dan penyimpanan stabil"
            ],
            "a": 1,
            "explain": "Scale-to-Zero Staging berperan untuk menurunkan replika lingkungan pengembangan di luar jam kerja untuk menghemat tagihan."
          }
        ]
      },
      {
        "id": "kubernetes-29",
        "level": "Advance",
        "title": "Troubleshooting Klaster Produksi",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Kubernetes (Troubleshooting Klaster Produksi), perintah atau konsep yang berfungsi untuk galat saat klaster gagal menarik image akibat nama tag salah atau imagePullSecrets hilang adalah",
            "options": [
              "ImagePullBackOff",
              "namespaceSelector",
              "GitOps",
              "allowPrivilegeEscalation: false"
            ],
            "a": 0,
            "explain": "ImagePullBackOff digunakan untuk galat saat klaster gagal menarik image akibat nama tag salah atau imagePullSecrets hilang."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Troubleshooting Klaster Produksi), perintah atau konsep yang berfungsi untuk kondisi Pod belum bisa dijadwalkan karena kekurangan CPU/RAM atau ketidakcocokan taint/affinity adalah",
            "options": [
              "readOnlyRootFilesystem",
              "Pod Pending",
              "Finalizer",
              "Prometheus Scraping"
            ],
            "a": 1,
            "explain": "Pod Pending digunakan untuk kondisi Pod belum bisa dijadwalkan karena kekurangan CPU/RAM atau ketidakcocokan taint/affinity."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Troubleshooting Klaster Produksi), perintah atau konsep yang berfungsi untuk menempelkan ephemeral debug container ke Pod distroless yang tidak memiliki shell bawaan adalah",
            "options": [
              "Ambient / Sidecarless Mesh",
              "Argo Rollouts",
              "kubectl debug",
              "RPO & RTO"
            ],
            "a": 2,
            "explain": "kubectl debug digunakan untuk menempelkan ephemeral debug container ke Pod distroless yang tidak memiliki shell bawaan."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Troubleshooting Klaster Produksi), perintah atau konsep yang berfungsi untuk melihat konsumsi CPU dan memori real-time untuk menemukan Pod penyebab bottleneck adalah",
            "options": [
              "Multi-AZ Cluster",
              "Scale-to-Zero Staging",
              "Cluster Federation",
              "kubectl top pods"
            ],
            "a": 3,
            "explain": "kubectl top pods digunakan untuk melihat konsumsi CPU dan memori real-time untuk menemukan Pod penyebab bottleneck."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Troubleshooting Klaster Produksi), perintah atau konsep yang berfungsi untuk mengurutkan kronologi kejadian klaster terbaru guna mempercepat analisis akar masalah adalah",
            "options": [
              "kubectl get events --sort-by",
              "kubeconfig Context",
              "HPA + Right-Sizing",
              "kubelet"
            ],
            "a": 0,
            "explain": "kubectl get events --sort-by digunakan untuk mengurutkan kronologi kejadian klaster terbaru guna mempercepat analisis akar masalah."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `ImagePullBackOff` pada topik Troubleshooting Klaster Produksi di Kubernetes?",
            "options": [
              "galat saat klaster gagal menarik image akibat nama tag salah atau imagePullSecrets hilang",
              "pasangan key-value terindeks untuk memilih dan mengelompokkan objek Kubernetes",
              "menyuntikkan seluruh pasangan kunci dari ConfigMap atau Secret sebagai ENV container",
              "menghasilkan kerangka manifest YAML tanpa benar-benar membuat objek di klaster"
            ],
            "a": 0,
            "explain": "ImagePullBackOff berperan untuk galat saat klaster gagal menarik image akibat nama tag salah atau imagePullSecrets hilang."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Pod Pending` pada topik Troubleshooting Klaster Produksi di Kubernetes?",
            "options": [
              "meneruskan port lokal laptop langsung ke Pod atau Service klaster tanpa expose publik",
              "kondisi Pod belum bisa dijadwalkan karena kekurangan CPU/RAM atau ketidakcocokan taint/affinity",
              "jaminan minimum CPU dan memori yang dipakai kube-scheduler memilih node",
              "mengotomatiskan penerbitan dan perpanjangan sertifikat TLS Let’s Encrypt di klaster"
            ],
            "a": 1,
            "explain": "Pod Pending berperan untuk kondisi Pod belum bisa dijadwalkan karena kekurangan CPU/RAM atau ketidakcocokan taint/affinity."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `kubectl debug` pada topik Troubleshooting Klaster Produksi di Kubernetes?",
            "options": [
              "komponen proxy seperti NGINX atau Traefik yang mengeksekusi aturan objek Ingress",
              "mode akses volume yang dapat dipasang baca-tulis oleh satu node sekaligus",
              "menempelkan ephemeral debug container ke Pod distroless yang tidak memiliki shell bawaan",
              "menjalankan tepat satu salinan Pod agen (mis. collector log/metrik) di setiap node klaster"
            ],
            "a": 2,
            "explain": "kubectl debug berperan untuk menempelkan ephemeral debug container ke Pod distroless yang tidak memiliki shell bawaan."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `kubectl top pods` pada topik Troubleshooting Klaster Produksi di Kubernetes?",
            "options": [
              "mempertahankan hostname tetap bagi tiap replika meski Pod dijadwalkan ulang",
              "komponen pengumpul metrik resource dasar yang dibutuhkan HPA dan kubectl top",
              "mengembalikan rilis aplikasi Helm ke nomor revisi sebelumnya secara instan",
              "melihat konsumsi CPU dan memori real-time untuk menemukan Pod penyebab bottleneck"
            ],
            "a": 3,
            "explain": "kubectl top pods berperan untuk melihat konsumsi CPU dan memori real-time untuk menemukan Pod penyebab bottleneck."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `kubectl get events --sort-by` pada topik Troubleshooting Klaster Produksi di Kubernetes?",
            "options": [
              "mengurutkan kronologi kejadian klaster terbaru guna mempercepat analisis akar masalah",
              "berkas parameter konfigurasi untuk mengganti variabel lingkungan pada Helm Chart",
              "menimpa hanya field tertentu dari manifest dasar tanpa menyalin seluruh file YAML",
              "memblokir seluruh trafik masuk ke Pod kecuali yang secara eksplisit diizinkan aturan"
            ],
            "a": 0,
            "explain": "kubectl get events --sort-by berperan untuk mengurutkan kronologi kejadian klaster terbaru guna mempercepat analisis akar masalah."
          }
        ]
      },
      {
        "id": "kubernetes-30",
        "level": "Advance",
        "title": "Multi-Cluster & Hybrid Kubernetes",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Kubernetes (Multi-Cluster & Hybrid Kubernetes), perintah atau konsep yang berfungsi untuk berpindah antar klaster dev, staging, dan produksi secara aman lewat konfigurasi konteks adalah",
            "options": [
              "kube-state-metrics",
              "Velero",
              "Kubecost / OpenCost",
              "kubeconfig Context"
            ],
            "a": 3,
            "explain": "kubeconfig Context digunakan untuk berpindah antar klaster dev, staging, dan produksi secara aman lewat konfigurasi konteks."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Multi-Cluster & Hybrid Kubernetes), perintah atau konsep yang berfungsi untuk mendistribusikan aplikasi ke beberapa wilayah geografis demi latensi rendah dan redundansi adalah",
            "options": [
              "Cluster Federation",
              "Karpenter",
              "kubectl get events --sort-by",
              "RBAC + NetworkPolicy + Non-Root"
            ],
            "a": 0,
            "explain": "Cluster Federation digunakan untuk mendistribusikan aplikasi ke beberapa wilayah geografis demi latensi rendah dan redundansi."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Multi-Cluster & Hybrid Kubernetes), perintah atau konsep yang berfungsi untuk distribusi Kubernetes ringan untuk pengembangan lokal, edge IoT, dan pipeline CI adalah",
            "options": [
              "Deployment + Probes + PDB",
              "k3s / kind / minikube",
              "kube-apiserver",
              "Init Container"
            ],
            "a": 1,
            "explain": "k3s / kind / minikube digunakan untuk distribusi Kubernetes ringan untuk pengembangan lokal, edge IoT, dan pipeline CI."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Multi-Cluster & Hybrid Kubernetes), perintah atau konsep yang berfungsi untuk layanan cloud di mana penyedia mengelola ketersediaan Control Plane secara penuh adalah",
            "options": [
              "Shared Pod IP",
              "ClusterIP",
              "Managed K8s (EKS/GKE/AKS)",
              "ResourceQuota"
            ],
            "a": 2,
            "explain": "Managed K8s (EKS/GKE/AKS) digunakan untuk layanan cloud di mana penyedia mengelola ketersediaan Control Plane secara penuh."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Multi-Cluster & Hybrid Kubernetes), perintah atau konsep yang berfungsi untuk mengarahkan pengguna secara geografis menuju klaster regional terdekat yang sehat adalah",
            "options": [
              "kube-system",
              "matchLabels",
              "kubectl apply -f",
              "Global Load Balancing"
            ],
            "a": 3,
            "explain": "Global Load Balancing digunakan untuk mengarahkan pengguna secara geografis menuju klaster regional terdekat yang sehat."
          },
          {
            "type": "fill",
            "q": "Lengkapi sintaks Kubernetes berikut agar dapat berpindah antar klaster dev, staging, dan produksi secara aman lewat konfigurasi konteks:",
            "code": "kubectl config ___-context prod",
            "accept": [
              "use"
            ],
            "explain": "Gunakan use untuk berpindah antar klaster dev, staging, dan produksi secara aman lewat konfigurasi konteks."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Cluster Federation` pada topik Multi-Cluster & Hybrid Kubernetes di Kubernetes?",
            "options": [
              "mendistribusikan aplikasi ke beberapa wilayah geografis demi latensi rendah dan redundansi",
              "membersihkan otomatis objek Job yang sudah selesai agar etcd tetap rapi",
              "memasang rilis baru atau memperbarui rilis Helm yang sudah ada secara idempoten",
              "membuat ConfigMap dengan akhiran hash otomatis agar Pod restart saat isi berubah"
            ],
            "a": 0,
            "explain": "Cluster Federation berperan untuk mendistribusikan aplikasi ke beberapa wilayah geografis demi latensi rendah dan redundansi."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `k3s / kind / minikube` pada topik Multi-Cluster & Hybrid Kubernetes di Kubernetes?",
            "options": [
              "menerapkan direktori Kustomize langsung menggunakan dukungan bawaan kubectl",
              "distribusi Kubernetes ringan untuk pengembangan lokal, edge IoT, dan pipeline CI",
              "menguji apakah pengguna atau ServiceAccount tertentu memiliki hak melakukan aksi spesifik",
              "menolak penjadwalan Pod sembarangan pada node khusus kecuali Pod membawa izin toleration"
            ],
            "a": 1,
            "explain": "k3s / kind / minikube berperan untuk distribusi Kubernetes ringan untuk pengembangan lokal, edge IoT, dan pipeline CI."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Managed K8s (EKS/GKE/AKS)` pada topik Multi-Cluster & Hybrid Kubernetes di Kubernetes?",
            "options": [
              "menempatkan Pod pada node yang memiliki label perangkat keras tertentu (mis. SSD/GPU)",
              "mendeteksi perubahan manual di klaster yang menyimpang dari manifest di repositori",
              "layanan cloud di mana penyedia mengelola ketersediaan Control Plane secara penuh",
              "mesin kebijakan admission yang memvalidasi setiap manifest sebelum diterima API server"
            ],
            "a": 2,
            "explain": "Managed K8s (EKS/GKE/AKS) berperan untuk layanan cloud di mana penyedia mengelola ketersediaan Control Plane secara penuh."
          },
          {
            "type": "mc",
            "q": "Apa fungsi utama dari `Global Load Balancing` pada topik Multi-Cluster & Hybrid Kubernetes di Kubernetes?",
            "options": [
              "penegakan standar keamanan bawaan (Privileged, Baseline, Restricted) pada tingkat namespace",
              "mengenkripsi dan mengautentikasi seluruh komunikasi antar layanan di dalam klaster secara transparan",
              "agen pengumpul log ringan DaemonSet yang mengirim log container ke penyimpanan terpusat",
              "mengarahkan pengguna secara geografis menuju klaster regional terdekat yang sehat"
            ],
            "a": 3,
            "explain": "Global Load Balancing berperan untuk mengarahkan pengguna secara geografis menuju klaster regional terdekat yang sehat."
          }
        ]
      },
      {
        "id": "kubernetes-31",
        "level": "Advance",
        "title": "Master Review Kubernetes",
        "exercises": [
          {
            "type": "mc",
            "q": "Pada Kubernetes (Master Review Kubernetes), perintah atau konsep yang berfungsi untuk kombinasi wajib agar pembaruan aplikasi berlangsung zero-downtime dan tahan gangguan node adalah",
            "options": [
              "Control Plane",
              "kubectl describe pod",
              "Deployment + Probes + PDB",
              "kubectl rollout undo"
            ],
            "a": 2,
            "explain": "Deployment + Probes + PDB digunakan untuk kombinasi wajib agar pembaruan aplikasi berlangsung zero-downtime dan tahan gangguan node."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Master Review Kubernetes), perintah atau konsep yang berfungsi untuk pertahanan berlapis untuk mengisolasi izin, jaringan, dan hak akses proses container adalah",
            "options": [
              "RollingUpdate",
              "Namespace",
              "kubectl get pods -l",
              "RBAC + NetworkPolicy + Non-Root"
            ],
            "a": 3,
            "explain": "RBAC + NetworkPolicy + Non-Root digunakan untuk pertahanan berlapis untuk mengisolasi izin, jaringan, dan hak akses proses container."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Master Review Kubernetes), perintah atau konsep yang berfungsi untuk menjaga performa saat lonjakan trafik sekaligus efisiensi biaya infrastruktur cloud adalah",
            "options": [
              "HPA + Right-Sizing",
              "Annotations",
              "Volume Mount Secret",
              "livenessProbe"
            ],
            "a": 0,
            "explain": "HPA + Right-Sizing digunakan untuk menjaga performa saat lonjakan trafik sekaligus efisiensi biaya infrastruktur cloud."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Master Review Kubernetes), perintah atau konsep yang berfungsi untuk menjamin setiap perubahan klaster teraudit, konsisten, dan mudah di-rollback via Git adalah",
            "options": [
              "--dry-run=client -o yaml",
              "GitOps + Helm/Kustomize",
              "resources.limits",
              "Gateway API"
            ],
            "a": 1,
            "explain": "GitOps + Helm/Kustomize digunakan untuk menjamin setiap perubahan klaster teraudit, konsisten, dan mudah di-rollback via Git."
          },
          {
            "type": "mc",
            "q": "Pada Kubernetes (Master Review Kubernetes), perintah atau konsep yang berfungsi untuk pola standar mengelola data persisten dan pemulihan bencana di klaster produksi adalah",
            "options": [
              "cert-manager",
              "ReclaimPolicy Retain",
              "StatefulSet + PVC + Backup",
              "Job"
            ],
            "a": 2,
            "explain": "StatefulSet + PVC + Backup digunakan untuk pola standar mengelola data persisten dan pemulihan bencana di klaster produksi."
          }
        ]
      }
    ]
  }
];

export { CONTENT_KUBERNETES };
