package seeders

import (
	"context"

	"go.laravel.com/db"
	"go.laravel.com/model"

	"app/models"
)

type pageSeed struct {
	slug, title, summary, body string
}

func pages(ctx context.Context) error {
	for _, p := range []pageSeed{
		{"tentang", "Tentang Dinas", "Siapa kami dan layanan apa yang kami kelola untuk Pemerintah Kabupaten Way Kanan.", tentang},
		{"visi-misi", "Visi, Tujuan, dan Sasaran", "Arah pembangunan daerah yang menjadi pijakan kerja dinas.", visiMisi},
		{"tugas-dan-fungsi", "Tugas dan Fungsi", "Urusan pemerintahan yang menjadi kewenangan dinas.", tugasFungsi},
		{"struktur-organisasi", "Struktur Organisasi", "Sekretariat dan bidang-bidang di lingkungan dinas.", struktur},
		{"ppid", "Pejabat Pengelola Informasi dan Dokumentasi", "", ppidIntro},
	} {
		values := db.Values{"title": p.title, "body": p.body}
		if p.summary != "" {
			values["summary"] = p.summary
		}
		if _, _, err := model.FirstOrCreate[models.Page](ctx, db.Values{"slug": p.slug}, values); err != nil {
			return err
		}
	}

	return nil
}

const tentang = `Dinas Komunikasi, Informatika dan Persandian (Diskominfosan) Kabupaten Way Kanan adalah perangkat daerah yang mengurus komunikasi publik, teknologi informasi, statistik sektoral, dan persandian di lingkungan Pemerintah Kabupaten Way Kanan.

Sehari-hari, pekerjaan kami terlihat dalam hal-hal berikut:

- **Informasi publik.** Mengelola situs dan media sosial pemerintah daerah, meliput kegiatan, dan menjalankan layanan PPID.
- **Infrastruktur digital.** Menyediakan jaringan, pusat data, dan pembinaan situs web seluruh organisasi perangkat daerah (OPD).
- **Data.** Menghimpun statistik sektoral sebagai bagian dari Satu Data Way Kanan.
- **Keamanan informasi.** Mengamankan informasi pemerintah dan mendampingi penerapan tanda tangan elektronik.

Kantor kami berada di Komplek Perkantoran Pemda KM 2, Blambangan Umpu. Alamat lengkap, telepon, dan email ada di halaman [Kontak](/kontak).`

const visiMisi = `## Visi

**Way Kanan Unggul dan Sejahtera**

## Tujuan

1. Meningkatkan keterbukaan informasi publik.
2. Meningkatkan kematangan domain Sistem Pemerintahan Berbasis Elektronik (SPBE).
3. Meningkatkan kualitas pengelolaan data.
4. Meningkatkan akuntabilitas instansi pemerintah.
5. Meningkatkan kinerja organisasi.

## Sasaran

1. Meningkatnya pelayanan informasi publik.
2. Meningkatnya sistem keamanan informasi.
3. Meningkatnya kualitas domain kebijakan internal.
4. Meningkatnya kualitas domain tata kelola SPBE.
5. Meningkatnya kualitas manajemen SPBE.
6. Meningkatnya kualitas domain layanan SPBE.
7. Meningkatnya pemenuhan data bagi Satu Data Way Kanan.
8. Meningkatnya kualitas SAKIP.
9. Meningkatnya kualitas aparatur sipil negara.
10. Meningkatnya penyelenggaraan administrasi umum.`

const tugasFungsi = `Dinas membantu Bupati melaksanakan urusan pemerintahan di bidang komunikasi dan informatika, statistik, dan persandian yang menjadi kewenangan daerah, serta tugas pembantuan yang diberikan kepada daerah.

Untuk menjalankan tugas tersebut, dinas menyelenggarakan fungsi:

1. Perumusan kebijakan di bidang komunikasi dan informatika, statistik, dan persandian.
2. Pelaksanaan kebijakan di bidang-bidang tersebut.
3. Evaluasi dan pelaporan pelaksanaan kebijakan.
4. Pelaksanaan administrasi dinas.
5. Fungsi lain yang diberikan oleh Bupati sesuai tugas dan fungsinya.

Rincian lengkap mengacu pada Peraturan Bupati Way Kanan tentang kedudukan, susunan organisasi, tugas dan fungsi, serta tata kerja perangkat daerah.`

const struktur = `Dinas dipimpin oleh seorang Kepala Dinas yang dibantu oleh Sekretaris dan para Kepala Bidang.

| Unit | Lingkup kerja |
| --- | --- |
| Sekretariat | Umum dan kepegawaian, perencanaan, keuangan |
| Bidang Informasi dan Komunikasi Publik | Peliputan, publikasi, pengelolaan media, layanan PPID |
| Bidang Teknologi Informasi dan Komunikasi | Infrastruktur jaringan, aplikasi, situs web OPD, tata kelola SPBE |
| Bidang Statistik | Statistik sektoral dan Satu Data Way Kanan |
| Bidang Persandian | Keamanan informasi dan sertifikat elektronik |

Nama pejabat yang sedang menjabat ada di halaman [Profil Pimpinan](/profil/pimpinan).`

const ppidIntro = `Setiap orang berhak memperoleh informasi publik sesuai Undang-Undang Nomor 14 Tahun 2008 tentang Keterbukaan Informasi Publik. Di Diskominfosan, hak itu dilayani oleh Pejabat Pengelola Informasi dan Dokumentasi (PPID).

**Informasi yang dikecualikan.** Sebagian informasi tidak dapat dibuka karena dapat membahayakan keamanan, melanggar perlindungan data pribadi, atau mengganggu proses hukum (Pasal 17 UU 14/2008). Bila permohonan Anda termasuk di dalamnya, PPID akan menjawab secara tertulis beserta alasannya.

**Keberatan.** Jika permohonan ditolak atau tidak dijawab dalam batas waktu, Anda dapat mengajukan keberatan kepada atasan PPID dalam 30 hari kerja, lalu ke Komisi Informasi Provinsi Lampung bila belum puas.`
