/* CodeDuo — guidebooks.js: Panduan materi ringkas ala Duolingo Unit Guidebook.
 * Disajikan bite-sized: konsep kunci, contoh kode singkat, dan tips praktis Bibit.
 */
'use strict';

export const TOPIC_GUIDES = {
  html: {
    title: 'Panduan HTML',
    summary: 'HTML adalah kerangka struktur setiap halaman web menggunakan elemen tag.',
    keyPoints: [
      'Struktur inti dokumen selalu diawali <!doctype html>, <html>, <head> (metadata), dan <body> (tampilan).',
      'Elemen teks berjenjang dari <h1> (judul utama) sampai <h6>, serta <p> untuk paragraf.',
      'Link memakai tag <a href="...">, gambar memakai <img src="..." alt="..."> untuk aksesibilitas.',
    ],
    snippet: `<!-- Contoh Struktur Dasar -->
<h1>Halo Dunia</h1>
<p>Belajar koding bareng <a href="#/">Bibit</a>.</p>
<img src="robot.png" alt="Bibit si robot">`,
    bibitTip: 'Jangan lupa tag penutup dan selalu isi atribut alt pada gambar!',
  },

  css: {
    title: 'Panduan CSS',
    summary: 'CSS mengatur warna, tipografi, dan tata letak halaman agar menarik dan responsif.',
    keyPoints: [
      'Selector menargetkan elemen HTML (tag, .class, atau #id) lalu mengisi deklarasi property: value.',
      'Box Model terdiri dari content, padding (jarak dalam), border, dan margin (jarak luar).',
      'Flexbox (display: flex) mempermudah perataan elemen horizontal maupun vertikal.',
    ],
    snippet: `/* Contoh Flexbox & Styling */
.kartu {
  display: flex;
  justify-content: space-between;
  padding: 16px;
  background-color: #f0fdf4;
  border-radius: 12px;
}`,
    bibitTip: 'Gunakan class ketimbang id untuk kemudahan dipakai ulang!',
  },

  js: {
    title: 'Panduan JavaScript',
    summary: 'JavaScript memberi logika, perhitungan, dan interaktivitas dinamis pada program.',
    keyPoints: [
      'Gunakan const untuk variabel tetap, let untuk variabel yang nilainya bisa berubah.',
      'Tipe data dasar: string, number, boolean, array [], dan object {}.',
      'Fungsi mengolah input (parameter) dan mengembalikan hasil lewat kata kunci return.',
    ],
    snippet: `// Fungsi & Logika Sederhana
const sapa = (nama) => {
  if (!nama) return 'Halo teman!';
  return \`Halo, \${nama}! Siap ngoding?\`;
};`,
    bibitTip: 'Selalu periksa nilai return agar fungsi tidak menghasilkan undefined!',
  },

  ds: {
    title: 'Panduan Struktur Data',
    summary: 'Struktur data membantu menyimpan dan memproses kumpulan informasi secara efisien.',
    keyPoints: [
      'Array [] menyimpan daftar berurutan. Manipulasi populer: .map(), .filter(), dan .reduce().',
      'Object {} menyimpan pasangan key-value untuk data terstruktur.',
      'Set menyimpan nilai unik tanpa duplikat; Map menyimpan kunci bertipe apa saja.',
    ],
    snippet: `// Transformasi Array
const angka = [1, 2, 3, 4, 5];
const genap = angka.filter((n) => n % 2 === 0);
const kuadrat = genap.map((n) => n * n); // [4, 16]`,
    bibitTip: '.map() membuat array baru, sedangkan .forEach() hanya menjalankan iterasi!',
  },

  sql: {
    title: 'Panduan SQL',
    summary: 'SQL adalah bahasa standar untuk membaca, menyaring, dan mengelola data di database.',
    keyPoints: [
      'SELECT memilih kolom yang ingin diambil, FROM menentukan nama tabel.',
      'WHERE menyaring baris berdasarkan kondisi spesifik.',
      'ORDER BY mengurutkan data (ASC / DESC), LIMIT membatasi jumlah baris hasil.',
    ],
    snippet: `-- Ambil user aktif berumur di atas 18
SELECT nama, email 
FROM users 
WHERE status = 'aktif' AND umur >= 18 
ORDER BY nama ASC 
LIMIT 10;`,
    bibitTip: 'Hati-hati saat UPDATE atau DELETE, jangan sampai lupa klausa WHERE!',
  },

  db: {
    title: 'Panduan Database',
    summary: 'Desain database relasional memastikan integritas, hubungan antar data, dan performa tinggi.',
    keyPoints: [
      'Primary Key (PK) mengidentifikasi tiap baris secara unik; Foreign Key (FK) menghubungkan antar tabel.',
      'JOIN (INNER, LEFT) menggabungkan kolom dari dua tabel atau lebih berdasarkan kunci relasi.',
      'Index mempercepat pencarian data, namun menambah sedikit overhead saat insert/update.',
    ],
    snippet: `-- Relasi antar tabel dengan JOIN
SELECT pesanan.id, users.nama 
FROM pesanan 
INNER JOIN users ON pesanan.user_id = users.id;`,
    bibitTip: 'Pasang Foreign Key untuk mencegah data yatim piatu (orphan records)!',
  },

  api: {
    title: 'Panduan API & Fetch',
    summary: 'API menjembatani pertukaran data antara klien (browser) dengan server lewat HTTP.',
    keyPoints: [
      'fetch(url) mengembalikan Promise yang diselesaikan dengan async / await.',
      'Data umumnya dipertukarkan dalam format JSON via response.json().',
      'Selalu bungkus panggilan jaringan dengan try...catch untuk menangani kegagalan koneksi.',
    ],
    snippet: `// Mengambil Data dengan async/await
async function ambilData(url) {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error('Gagal mengambil data');
    return await res.json();
  } catch (err) {
    console.error(err);
  }
}`,
    bibitTip: 'Jangan lupa kata kunci await saat memanggil res.json()!',
  },

  ts: {
    title: 'Panduan TypeScript',
    summary: 'TypeScript menambahkan sistem pengetikan statis di atas JavaScript untuk mencegah bug sedini mungkin.',
    keyPoints: [
      'Tipe dasar: string, number, boolean, string[], dan union type (string | number).',
      'Gunakan interface atau type untuk mendefinisikan bentuk objek data secara ketat.',
      'Tanda tanya (?) menandai properti opsional yang boleh kosong.',
    ],
    snippet: `// Definisi Tipe & Interface
interface Murid {
  id: number;
  nama: string;
  skor?: number;
}

function hitung(m: Murid): string {
  return \`\${m.nama}: \${m.skor ?? 0} poin\`;
}`,
    bibitTip: 'Hindari memakai tipe any sebisa mungkin agar proteksi tipe tetap maksimal!',
  },

  rest: {
    title: 'Panduan REST API',
    summary: 'REST adalah standar arsitektur endpoint menggunakan metode HTTP untuk operasi CRUD.',
    keyPoints: [
      'Metode HTTP: GET (baca), POST (buat baru), PUT/PATCH (ubah), DELETE (hapus).',
      'Status code: 200 (OK), 201 (Created), 400 (Bad Request), 404 (Not Found), 500 (Server Error).',
      'Header Content-Type: application/json memberitahu format body data yang dikirim.',
    ],
    snippet: `// Mengirim Data Baru (POST)
await fetch('/api/murid', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ nama: 'Budi', level: 1 }),
});`,
    bibitTip: 'GET dipakai murni untuk membaca data tanpa mengubah status di server!',
  },

  web: {
    title: 'Panduan Blok Web',
    summary: 'Blok Web menggabungkan komponen, state, event listener, dan siklus hidup aplikasi modern.',
    keyPoints: [
      'Komponen memecah antarmuka menjadi bagian-bagian kecil yang dapat dipakai ulang.',
      'State menyimpan data dinamis yang otomatis memperbarui tampilan saat berubah.',
      'Event listener (seperti onClick atau onSubmit) menghubungkan interaksi user dengan fungsi logika.',
    ],
    snippet: `// Pola Komponen & State Sederhana
function TombolSuka({ awal = 0 }) {
  let suka = awal;
  const klik = () => {
    suka += 1;
    console.log('Total suka:', suka);
  };
  return { suka, klik };
}`,
    bibitTip: 'Pecah komponen besar menjadi bagian kecil agar mudah diuji dan dirawat!',
  },

  docker: {
    title: 'Panduan Docker',
    summary: 'Docker mengemas aplikasi beserta seluruh dependensinya ke dalam container terisolasi agar berjalan konsisten di laptop maupun server produksi.',
    keyPoints: [
      'Dockerfile mendefinisikan langkah build image (FROM, WORKDIR, COPY, RUN, CMD) secara berlapis (layered).',
      'Gunakan Named Volume untuk menyimpan data database secara persisten dan Docker Compose untuk mengatur banyak layanan sekaligus.',
      'Di produksi, terapkan Multi-Stage Build, .dockerignore, serta USER non-root agar image kecil dan aman.',
    ],
    snippet: `# Dockerfile Produksi Minimal
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
USER node
CMD ["node", "server.js"]`,
    bibitTip: 'Salin package.json dan install dependensi sebelum COPY . . supaya cache layer tidak terbuang!',
  },

  nodejs: {
    title: 'Panduan Node.js',
    summary: 'Node.js menjalankan JavaScript di sisi server berbasis mesin V8 dan Event Loop non-blocking untuk membangun API, CLI, dan layanan real-time.',
    keyPoints: [
      'Gunakan modul standar dengan awalan node: (seperti node:fs/promises dan node:http) serta ESM ("type": "module").',
      'Jaga Event Loop tetap responsif: pakai stream.pipeline() untuk berkas besar dan Worker Threads untuk komputasi CPU berat.',
      'Tangani sinyal SIGTERM untuk graceful shutdown dan gunakan node --test untuk pengujian unit bawaan.',
    ],
    snippet: `// Server HTTP Native Node.js
import http from 'node:http';

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ ok: true, url: req.url }));
});

server.listen(3000);`,
    bibitTip: 'Jangan jalankan operasi sinkron berat (seperti readFileSync) di dalam handler request server!',
  },

  bun: {
    title: 'Panduan Bun',
    summary: 'Bun adalah runtime JavaScript/TypeScript all-in-one super cepat berbasis JavaScriptCore yang menyatukan runtime, package manager, bundler, dan test runner.',
    keyPoints: [
      'Jalankan berkas .ts/.tsx dan .env langsung dengan bun run tanpa konfigurasi transpiler terpisah.',
      'Manfaatkan API native berkecepatan tinggi: Bun.serve() untuk HTTP/WebSocket, Bun.file() untuk I/O, bun:sqlite untuk database lokal, dan bun:test untuk pengujian.',
      'Gunakan bun build --compile untuk mengemas aplikasi TypeScript menjadi satu biner mandiri siap deploy.',
    ],
    snippet: `// Server HTTP & JSON dengan Bun.serve()
Bun.serve({
  port: 3000,
  routes: {
    '/api/health': () => Response.json({ status: 'ok', runtime: 'bun' }),
  },
  fetch() {
    return new Response('Halo dari Bun!');
  },
});`,
    bibitTip: 'Bun memuat berkas .env secara otomatis dan mendukung sebagian besar API Node.js secara langsung!',
  },

  kubernetes: {
    title: 'Panduan Kubernetes',
    summary: 'Kubernetes mengotomatiskan deployment, penskalaan (autoscaling), dan pemulihan mandiri aplikasi berbasis container lintas banyak server.',
    keyPoints: [
      'Deployment mengelola replika Pod secara deklaratif, sedangkan Service memberi alamat jaringan stabil di dalam klaster.',
      'Pisahkan konfigurasi ke ConfigMap/Secret dan selalu pasang readinessProbe, livenessProbe, serta batas requests/limits.',
      'Gunakan Ingress/Gateway API untuk routing HTTPS serta Helm/Kustomize & GitOps untuk manajemen rilis.',
    ],
    snippet: `# Deployment Minimal Kubernetes
apiVersion: apps/v1
kind: Deployment
metadata:
  name: web-api
spec:
  replicas: 2
  selector:
    matchLabels: { app: web-api }
  template:
    metadata: { labels: { app: web-api } }
    spec:
      containers:
        - name: api
          image: ghcr.io/org/api:1.0.0`,
    bibitTip: 'Jangan pernah pakai tag :latest di manifest produksi — kunci ke versi semantik atau digest!',
  },

  cloudflare: {
    title: 'Panduan Cloudflare',
    summary: 'Cloudflare mempercepat dan melindungi situs web melalui jaringan Edge global, DNS, WAF, Workers, D1, R2, dan Cloudflare Tunnel.',
    keyPoints: [
      'Aktifkan SSL mode Full (Strict) dan gunakan Cloudflare Tunnel agar server origin tidak perlu membuka port publik.',
      'Workers menjalankan JavaScript/TypeScript di V8 Isolates edge berlatensi mikrodetik bersama KV, D1 (SQLite), dan R2 (tanpa biaya egress).',
      'Gunakan Wrangler CLI dan Miniflare untuk pengujian lokal sebelum deploy ke jaringan edge global.',
    ],
    snippet: `// Cloudflare Module Worker
export default {
  async fetch(request, env, ctx) {
    const val = await env.CACHE.get('hello');
    return Response.json({ ok: true, val });
  },
};`,
    bibitTip: 'Simpan rahasia lokal di .dev.vars (gitignored) dan produksi via npx wrangler secret put!',
  },

  vercel: {
    title: 'Panduan Vercel',
    summary: 'Vercel adalah Frontend Cloud untuk men-deploy aplikasi web modern dengan Preview URL otomatis, Edge Middleware, ISR, dan Serverless Functions.',
    keyPoints: [
      'Setiap Pull Request otomatis menghasilkan Preview URL HTTPS terisolasi sebelum di-merge ke produksi.',
      'Manfaatkan ISR & On-Demand Revalidation agar halaman cepat seperti statis namun datanya selalu segar.',
      'Gunakan Instant Rollback dan Skew Protection untuk menjaga stabilitas pengguna saat rilis baru.',
    ],
    snippet: `// vercel.json — SPA Fallback & Header Keamanan
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }],
  "headers": [
    { "source": "/(.*)", "headers": [{ "key": "X-Content-Type-Options", "value": "nosniff" }] }
  ]
}`,
    bibitTip: 'Pisahkan Environment Variables antara Development, Preview, dan Production agar database produksi aman!',
  },

  netlify: {
    title: 'Panduan Netlify',
    summary: 'Netlify menyediakan Atomic Deploys, Continuous Deployment dari Git, netlify.toml, Functions, Edge Functions (Deno), Forms, dan Blobs.',
    keyPoints: [
      'Deklarasikan perintah build, direktori publish, redirects SPA, dan headers di dalam berkas netlify.toml.',
      'Gunakan Netlify Functions untuk API backend, Edge Functions untuk personalisasi di edge, dan Netlify Blobs untuk penyimpanan.',
      'Manfaatkan Secrets Scanner bawaan dan Cache-Tag on-demand purge untuk rilis aman & cepat.',
    ],
    snippet: `# netlify.toml — Build & SPA Routing
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200`,
    bibitTip: 'Taruh aturan redirect spesifik (seperti /api/*) di atas wildcard /* agar tidak tertelan SPA fallback!',
  },

  git: {
    title: 'Panduan Git',
    summary: 'Git adalah sistem kontrol versi terdistribusi untuk melacak riwayat kode, bekerja paralel di cabang (branch), dan berkolaborasi aman.',
    keyPoints: [
      'Pahami alur tiga area: Working Tree → Staging Area (git add) → Repository (git commit).',
      'Gunakan git revert untuk membatalkan commit pada cabang publik bersama; simpan git rebase untuk merapikan cabang lokal.',
      'Jika salah reset atau kehilangan commit, git reflog adalah penyelamat utama untuk memulihkan riwayat lokal.',
    ],
    snippet: `# Alur Kerja Cabang Fitur yang Bersih
git switch -c feat/pencarian
git add src/search.js
git commit -m "feat: tambah pencarian topik"
git push -u origin feat/pencarian`,
    bibitTip: 'Selalu cek git status dan .gitignore sebelum commit agar file .env tidak pernah bocor ke riwayat!',
  },

  github: {
    title: 'Panduan GitHub',
    summary: 'GitHub menyatukan hosting repositori Git, Pull Request code review, Issues, GitHub Actions CI/CD, GHCR, dan fitur keamanan Dependabot/CodeQL.',
    keyPoints: [
      'Lindungi cabang main dengan Repository Rulesets, Required Status Checks, dan berkas CODEOWNERS.',
      'Otomatiskan lint, test, build, dan deploy menggunakan berkas YAML di .github/workflows/ dengan izin GITHUB_TOKEN minimal.',
      'Aktifkan Dependabot, Secret Scanning, dan Push Protection serta gunakan OIDC agar bebas menyimpan static cloud keys.',
    ],
    snippet: `# .github/workflows/ci.yml
name: CI
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci && npm test`,
    bibitTip: 'Kunci GitHub Action pihak ketiga ke commit SHA penuh dan hindari menulis input PR mentah langsung di blok run!',
  },

  gitlab: {
    title: 'Panduan GitLab',
    summary: 'GitLab adalah platform DevSecOps terpadu yang menggabungkan Git, Merge Request, .gitlab-ci.yml, Container Registry, dan pemindaian keamanan.',
    keyPoints: [
      'Susun pipeline di .gitlab-ci.yml menggunakan stages, cache berbasis lockfile, artifacts, rules, dan DAG needs untuk eksekusi paralel cepat.',
      'Gunakan Merge Trains, Approval Rules, Protected Environments, dan Resource Groups untuk deployment produksi yang aman.',
      'Manfaatkan GitLab Container Registry ($CI_REGISTRY_IMAGE), CI/CD Components, dan GitLab Agent for Kubernetes.',
    ],
    snippet: `# .gitlab-ci.yml Ringkas
stages: [test, build]
test_app:
  image: node:20-alpine
  stage: test
  script:
    - npm ci
    - npm test`,
    bibitTip: 'Aktifkan Protected & Masked pada variabel rahasia CI/CD agar token produksi tidak pernah muncul di log job!',
  },
};
