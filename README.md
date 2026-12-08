# Situs Diskominfosan Kabupaten Way Kanan

Pembangunan ulang situs [diskominfo.waykanankab.go.id](https://diskominfo.waykanankab.go.id/) dengan **Laravel for Go** (rilis beta `go.laravel.com` v0.2), Inertia v3, React 19, TypeScript, dan Tailwind CSS v4. Terdiri atas situs publik dan panel admin untuk mengelola berita, dokumen, PPID, galeri, halaman profil, dan pesan masuk.

## Kenapa dibangun ulang

Hasil pemeriksaan situs lama (Next.js di balik WAF SafeLine) pada 8 Desember 2026:

| Temuan di situs lama | Akibatnya | Penanganan di versi ini |
| --- | --- | --- |
| Tautan telepon dan email di kaki halaman masih bawaan templat: `tel:0123456789` dan `mailto:info@apexa.com` | Warga yang menekan nomor atau email terhubung ke tujuan yang salah | Kontak diambil dari satu sumber (menu Pengaturan) dan dipakai di semua halaman |
| Halaman Kontak menampilkan label Alamat, Telp, dan E-mail tanpa isi | Warga tidak menemukan cara menghubungi dinas | Halaman kontak berisi alamat, telepon, email, jam layanan, tautan peta, dan formulir pesan |
| Menu Informasi Publik, Berita, dan Penghargaan mengarah ke beranda | Fitur ada di menu, tetapi tidak bisa dibuka | Setiap menu punya halaman sendiri |
| Tidak ada formulir permohonan informasi publik | Kewajiban layanan PPID (UU 14/2008) tidak terlayani secara daring | Formulir permohonan, nomor tiket, cek status, batas waktu 10 hari kerja, dan panel tindak lanjut untuk petugas |
| Judul dan deskripsi semua halaman sama: "SKPD Dinas Komunikasi, Informatika dan Statistik" (nama lama dinas) | Hasil pencarian Google dan pratinjau tautan WhatsApp tidak informatif | Judul, deskripsi, Open Graph, URL kanonik, dan JSON-LD per halaman, dirender di server |
| Tautan Sitemap di kaki halaman menghasilkan 404, tidak ada `sitemap.xml` | Mesin pencari sulit menemukan semua halaman | `sitemap.xml`, `robots.txt`, dan umpan RSS berita |
| Isi halaman dirender di peramban. Pemeriksa teks tidak menemukan isi pada beberapa halaman berita, dan permintaan otomatis (curl) ditolak 403 | Isi lambat tampil di ponsel murah dan rawan tidak terbaca oleh perayap | Server-side rendering (Inertia SSR). HTML sudah berisi teks sebelum JavaScript jalan |
| Halaman detail berita menampilkan judul berita lain (2024) di atas artikel, plus penghitung "Dilihat 29 Kali" | Membingungkan, dan angka kecil justru mengesankan situs sepi | Halaman berita hanya berisi artikelnya. Penghitung kunjungan dihapus |
| Berita yang sama terbit dua kali (ID 933 dan 937) | Daftar berita berulang | Slug unik divalidasi di panel admin |
| Halaman Profil Pimpinan kosong; halaman Visi Misi menulis "MISI" tanpa isi misi | Informasi profil tidak tersedia | Halaman profil, struktur, tugas dan fungsi, profil pejabat, dan penghargaan dapat diubah dari panel admin |
| Tautan X/Twitter mengarah ke `twitter.com` (bukan akun dinas); salah ketik "Foto kegitan", "Kematagan" | Kesan tidak terurus | Tautan media sosial hanya tampil bila diisi |

## Arah desain

Situs pemerintah harus terlihat bisa dipercaya dan cepat dipakai, bukan seperti templat. Gaya visualnya mengikuti situs layanan modern (navigasi pil melayang, judul besar dua warna, kartu bersudut lembut, panel gelap), tetapi semua unsurnya diturunkan dari identitas dinas sendiri:

- **Logo asli tetap dipakai** (`public/images/logo*.png`, juga favicon dan gambar bagikan). Palet warna diambil langsung dari logo: biru `#006db1` dan cyan `#00ade6` untuk antarmuka, merah `#8f181b` dan kuning `#edbc1b` hanya sebagai aksen kecil, seperti di logonya.
- **Motif blok bertangga** dari logo (`Blocks.tsx`) dipakai sebagai hiasan di beranda, kartu layanan, panel PPID, dan gambar pengganti berita tanpa foto. Tidak ada ilustrasi stok.
- **Media asli dari situs lama**: foto sampul delapan berita, dua foto galeri, dan logo tautan layanan (SP4N-LAPOR!, SiCantik, SIPD, KPK WBS, OSS) ikut dibawa. Foto berita dan galeri dimasukkan lewat seeder (`database/seeders/media`).
- **Tugas lebih dulu.** Beranda dibuka dengan pencarian dan pintasan, lalu kartu layanan (permohonan informasi paling menonjol), baru berita.
- **Tanda situs resmi** di bagian paling atas, dengan penjelasan cara memastikan domain `.go.id`.
- **Tipografi**: Plus Jakarta Sans, judul besar dengan klausa kedua berwarna lebih pucat atau gradasi biru-cyan. Animasi muncul-saat-digulir hanya aktif di peramban yang mendukung dan dimatikan bila pengguna memilih gerak dikurangi.
- **Aksesibilitas**: tautan lompat ke isi, cincin fokus kuning yang jelas, label pada setiap isian, ringkasan kesalahan yang menunjuk ke isian, teks alternatif wajib untuk foto galeri, video YouTube baru dimuat setelah diklik (tanpa cookie pihak ketiga sebelumnya).
- **Data pribadi**: formulir PPID tidak meminta NIK atau foto KTP. Status permohonan hanya bisa dicek dengan nomor tiket dan email yang cocok.

## Fitur

**Situs publik**: beranda, berita (kategori, pencarian, RSS, bagikan), profil (tentang, visi/tujuan/sasaran, tugas dan fungsi, struktur, pimpinan, penghargaan), dokumen publik (filter kategori/tahun), SAKIP, PPID (daftar informasi berkala/serta merta/setiap saat), permohonan informasi dan cek status, galeri foto/video, kontak, pencarian situs, peta situs.

**Panel admin** (`/admin`): dasbor (permohonan yang mendekati atau melewati batas waktu, pesan belum dibaca), berita dengan draf dan jadwal terbit (WIB), unggah dokumen (disimpan di disk privat, diunduh lewat aplikasi), galeri, pimpinan, penghargaan, halaman profil (Markdown), pengaturan identitas dan kontak, pesan masuk, tindak lanjut permohonan informasi.

## Menjalankan secara lokal

Kebutuhan: Go 1.27 atau lebih baru (dengan `GOTOOLCHAIN=auto`, Go yang lebih lama akan mengunduh 1.27 sendiri), Node.js 22, npm.

```sh
cp .env.example .env
go run . key:generate
# isi ADMIN_EMAIL dan ADMIN_PASSWORD (minimal 12 karakter) di .env
go run . migrate
go run . db:seed
npm install
npm run dev
```

Buka `http://127.0.0.1:8000`. Panel admin ada di `http://127.0.0.1:8000/admin`.

Bila CLI `laravel` sudah terpasang, `laravel dev` menggantikan `npm run dev`, dan `laravel <perintah>` menggantikan `go run . <perintah>`.

### Perintah yang sering dipakai

| Perintah | Kegunaan |
| --- | --- |
| `go run . admin:create` | Membuat atau memperbarui akun admin secara interaktif |
| `go run . route:list` | Daftar rute |
| `go run . migrate:fresh --seed` | Mengulang basis data lokal dari awal |
| `go test ./...` | Tes fitur (publik, PPID, kontak, admin, unggah dokumen) |
| `go vet ./...` | Pemeriksaan kode Go |
| `npm run types:check` | Pemeriksaan tipe TypeScript |
| `npm run check` | Lint dan format frontend |

## Deploy

1. Buat basis data PostgreSQL dan isi `DATABASE_URL=postgres://…` di `.env` produksi. SQLite hanya untuk pengembangan.
2. Set `APP_ENV=production`, `APP_DEBUG=false`, `APP_URL=https://diskominfo.waykanankab.go.id`, `APP_KEY` baru, dan `INERTIA_SSR=true`.
3. Bangun aset dan biner:
   ```sh
   npm ci
   npm run build:ssr
   go build -o diskominfo .
   ```
4. Jalankan migrasi: `./diskominfo migrate --force`, lalu buat admin dengan `./diskominfo admin:create`.
5. Jalankan dua proses (misalnya lewat systemd): `./diskominfo` untuk web dan `node bootstrap/ssr/app.js` untuk SSR.
6. Pastikan folder `storage/app/public` dan `storage/app/documents` ada di penyimpanan yang dicadangkan. Berkas dokumen tidak disajikan langsung dari folder publik.

Panduan lengkap: [laravel.com/go/docs/deployment](https://laravel.com/go/docs/deployment).

## Yang perlu dicek sebelum terbit

Isi awal (seeder) diambil dari situs lama dan sumber publik. Beberapa bagian perlu dicocokkan dengan dokumen resmi:

- **Tugas dan Fungsi** serta **Struktur Organisasi** ditulis ringkas berdasarkan nomenklatur dinas. Cocokkan dengan Peraturan Bupati tentang kedudukan, susunan organisasi, tugas, dan fungsi dinas.
- **Nama resmi dinas**: situs lama masih memakai "Informatika dan Statistik", sedangkan berita terbaru memakai "Informatika dan Persandian". Situs ini memakai yang terakhir.
- **Pejabat**: data Kepala Dinas diambil dari profil di situs lama. Nama Sekretaris dan Kabid TIK diambil dari pemberitaan; pastikan masih menjabat.
- **Jam layanan dan WhatsApp** sengaja dikosongkan karena tidak tercantum di situs lama. Isi dari menu Pengaturan.
- **Dokumen dan penghargaan** masih kosong. Situs lama memuat 19 dokumen SAKIP (LKjIP 2024 dan 2025, Renstra 2025-2029, Rencana Aksi, Cascading, Pohon Kinerja, Perjanjian Kinerja, SK IKU, SOP, laporan kinerja triwulan, dan lainnya). File PDF-nya tidak ikut disimpan di repositori; unggah dari menu Dokumen di panel admin dengan jenis "SAKIP".
- **Galeri** baru berisi dua foto dari situs lama. Tambahkan dokumentasi kegiatan lain dari panel admin.
- **Foto pejabat** belum ada; unggah dari menu Pimpinan.
- **Hari libur nasional** belum dihitung dalam batas waktu 10 hari kerja (baru akhir pekan). Petugas perlu memperhatikannya saat cuti bersama.

## Struktur proyek

```
bootstrap/app.go          rangkaian aplikasi: driver basis data, middleware, disk, metadata head
routes/web.go             semua rute publik dan admin
handlers/                 satu paket per sumber daya (posts, documents, ppid, admin*, ...)
models/                   model dan aturan domain (status berita, tiket PPID, hari kerja)
rules/                    aturan validasi dengan pesan berbahasa Indonesia
support/markdown/         Markdown ke HTML yang aman untuk isi berita dan halaman
database/                 migrasi, seeder, factory
resources/js/pages/       halaman Inertia (React)
resources/js/components/  komponen bersama (formulir, tabel, navigasi)
tests/feature/            tes fitur HTTP
```
