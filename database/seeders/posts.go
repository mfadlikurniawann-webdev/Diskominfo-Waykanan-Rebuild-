package seeders

import (
	"context"
	"time"

	"go.laravel.com/model"

	"app/models"
)

type postSeed struct {
	category, title, cover, published, excerpt, body string
}

// Articles carried over from the old site; the duplicate "literasi digital di era AI" post is kept once.
func posts(ctx context.Context) error {
	author, err := model.Query[models.User]().OrderBy("id").First(ctx)
	if err != nil {
		return err
	}

	categories, err := model.Query[models.Category]().Get(ctx)
	if err != nil {
		return err
	}
	categoryID := map[string]int64{}
	for _, c := range categories {
		categoryID[c.Slug] = c.ID
	}

	wib := time.FixedZone("WIB", 7*60*60)
	for _, p := range seededPosts {
		published, err := time.ParseInLocation("2006-01-02 15:04", p.published, wib)
		if err != nil {
			return err
		}

		post := models.Post{
			CategoryID:  categoryID[p.category],
			UserID:      &author.ID,
			Title:       p.title,
			Body:        p.body,
			Status:      models.PostPublished,
			PublishedAt: new(published.UTC()),
		}
		if p.excerpt != "" {
			post.Excerpt = &p.excerpt
		}

		exists, err := model.Query[models.Post]().WhereEq("title", p.title).Exists(ctx)
		if err != nil {
			return err
		}
		if exists {
			continue
		}

		if p.cover != "" {
			if post.CoverPath, err = storeMedia(ctx, p.cover, "covers"); err != nil {
				return err
			}
		}
		if err := model.Create(ctx, &post); err != nil {
			return err
		}
	}

	return nil
}

var seededPosts = []postSeed{
	{
		category:  "kegiatan-pimpinan",
		title:     "Kadis Kominfosan Yusron Lutfi Tampil pada Nomor Benchrest 25 Meter Porprov X Lampung 2026",
		cover:     "news-1154.jpg",
		published: "2026-11-21 15:00",
		excerpt:   "Kepala Diskominfosan Way Kanan menempati peringkat keenam dari 23 peserta nomor 25 meter Benchrest Heavy Rifle di Lapangan Tembak Sukarame.",
		body: `**BANDAR LAMPUNG** – Kepala Dinas Komunikasi, Informatika dan Persandian Kabupaten Way Kanan, Yusron Lutfi, S.H., M.M., turut ambil bagian dalam cabang olahraga menembak pada Pekan Olahraga Provinsi (Porprov) Lampung ke-X Tahun 2026. Ia berlaga pada nomor 25 meter Benchrest Heavy Rifle (HR) WRABF Individu di Lapangan Tembak Sukarame, Bandar Lampung, Sabtu (21/11/2026).

Berdasarkan hasil resmi pertandingan, Yusron Lutfi mencatatkan total 719 poin dari tiga target dan menempati peringkat keenam dari 23 peserta.

Ia bersyukur atas hasil tersebut. Meski masih tergolong pemula di nomor ini, ia menilai hasilnya cukup baik dan menjadi pengalaman untuk terus belajar.

> “Alhamdulillah, meskipun saya masih pemula dan belum memiliki banyak pengalaman di nomor ini, hasil yang diperoleh tidak begitu buruk. Bagi saya, ini menjadi pengalaman yang baik sekaligus motivasi untuk terus belajar dan meningkatkan kemampuan,” ujar Yusron Lutfi.

Keikutsertaannya juga menjadi bentuk dukungan terhadap perkembangan olahraga daerah, sekaligus ruang membangun kebersamaan dan sportivitas antarpeserta dari kabupaten dan kota se-Provinsi Lampung.

Cabang olahraga menembak Porprov X Lampung 2026 berlangsung pada 18–22 November 2026 di Bandar Lampung.

*Foto: KONI Way Kanan*`,
	},
	{
		category:  "berita",
		title:     "Diskominfosan Way Kanan Gelar Desk dan Monitoring Website OPD, Dorong Pemutakhiran Informasi Publik",
		cover:     "news-954.jpg",
		published: "2026-10-14 09:00",
		excerpt:   "Selama tiga hari, admin dan operator situs web OPD mendapat pendampingan untuk memeriksa kondisi situs dan memperbarui konten.",
		body: `**WAY KANAN** – Dinas Komunikasi, Informatika dan Persandian (Kominfosan) Kabupaten Way Kanan menggelar Desk dan Monitoring Pengelolaan serta Pemutakhiran Website Subdomain OPD Tahun 2026 selama tiga hari, 13–15 Oktober 2026. Kegiatan ini bertujuan meningkatkan kualitas pengelolaan situs web Organisasi Perangkat Daerah (OPD) sebagai media resmi penyampaian informasi kepada masyarakat.

Pembukaan kegiatan dilakukan oleh Kepala Dinas Kominfosan, Yusron Lutfi, yang diwakili Sekretaris Dinas, Joni Hariansyah, didampingi Kepala Bidang Teknologi Informasi dan Komunikasi, Heri Apriadi, serta Admin Website Kabupaten Way Kanan, Fitria Wulandari. Peserta kegiatan adalah admin dan operator situs web subdomain OPD di lingkungan Pemerintah Kabupaten Way Kanan.

Joni Hariansyah menyampaikan bahwa desk dan monitoring menjadi upaya untuk mengetahui kondisi pengelolaan situs web masing-masing OPD, mengidentifikasi kendala yang dihadapi admin, serta memberikan pendampingan dalam pengisian dan pemutakhiran konten.

Ia menegaskan bahwa situs web OPD merupakan media resmi pemerintah. Karena itu, informasi yang dipublikasikan perlu dikelola dengan baik, akurat, informatif, dan diperbarui secara berkala.

Selama tiga hari, kegiatan mencakup:

- pemeriksaan kondisi situs web,
- identifikasi kendala teknis maupun pengelolaan konten,
- pendampingan sesuai kebutuhan setiap OPD.

Hasil pemeriksaan dicatat sebagai bahan tindak lanjut perbaikan. Dinas Kominfosan mendorong agar pengelolaan situs web tidak hanya berorientasi pada ketersediaan halaman, tetapi juga pada kelengkapan informasi, kualitas konten, ketepatan informasi, serta konsistensi pembaruan.`,
	},
	{
		category:  "berita",
		title:     "Diskominfo Way Kanan Terus Berkreasi dan Berinovasi Tingkatkan Literasi Digital Masyarakat di Era AI",
		cover:     "news-937.jpg",
		published: "2026-10-13 10:00",
		body:      `Dinas Komunikasi dan Informatika (Diskominfo) Kabupaten Way Kanan menyatakan komitmennya untuk terus berkreasi dan berinovasi dalam meningkatkan literasi digital masyarakat, seiring makin luasnya pemanfaatan kecerdasan buatan (AI) dalam kehidupan sehari-hari.`,
	},
	{
		category:  "artikel",
		title:     "Memanfaatkan AI secara Produktif: Panduan Sederhana, Etika, dan Literasi Digital untuk Masyarakat",
		cover:     "news-934.jpg",
		published: "2026-10-13 08:00",
		excerpt:   "AI bisa membantu pekerjaan kantor, belajar, dan usaha kecil, asalkan hasilnya tetap diperiksa. Panduan singkat memakai AI secara bijak.",
		body: `Kecerdasan buatan atau *artificial intelligence* (AI) kini bukan lagi teknologi yang hanya ada di laboratorium atau perusahaan besar. Teknologi ini sudah hadir dalam layanan sehari-hari, mulai dari fitur pencarian, penerjemahan bahasa, penyuntingan tulisan, hingga aplikasi percakapan yang mampu menjawab pertanyaan.

## Memahami AI secara sederhana

AI merujuk pada sistem komputer yang dirancang untuk meniru sebagian kemampuan manusia, seperti memahami bahasa, mengenali pola, meringkas informasi, atau menghasilkan teks dan gambar. AI bukan mesin yang selalu benar. Keluarannya bisa keliru, tidak lengkap, atau terdengar meyakinkan padahal tidak akurat. Karena itu, posisikan AI sebagai alat bantu, bukan sumber kebenaran tunggal.

## Pemanfaatan AI untuk kegiatan produktif

**1. Pekerjaan administrasi dan perkantoran.** AI dapat membantu menyusun kerangka laporan, merapikan tata bahasa, meringkas dokumen panjang, atau membuat daftar agenda.

**2. Pendidikan dan peningkatan keterampilan.** Pelajar dapat memakai AI untuk memahami konsep sulit atau membuat latihan soal. Hasilnya tetap perlu dicek dengan buku, jurnal, atau penjelasan guru.

**3. Usaha mikro, kecil, dan menengah.** Pelaku usaha dapat menyusun deskripsi produk, draf promosi, atau jadwal konten media sosial dengan bantuan AI.

**4. Kreativitas dan komunikasi publik.** AI dapat dipakai untuk mencari ide atau menyusun kerangka naskah. Sentuhan akhir tetap memerlukan penilaian manusia.`,
	},
	{
		category:  "artikel",
		title:     "Optimasi Tim Digital untuk Publikasi Kegiatan OPD: Kompetensi, Alur Kerja, dan Tata Kelola Informasi",
		cover:     "news-932.jpg",
		published: "2026-10-11 14:00",
		body:      `Publikasi kegiatan Organisasi Perangkat Daerah (OPD) menjadi bagian penting dalam penyampaian informasi kepada masyarakat. Melalui kanal digital, kegiatan, program, dan layanan pemerintah dapat diketahui publik dengan lebih cepat.`,
	},
	{
		category:  "kegiatan-pimpinan",
		title:     "Kepala Dinas Kominfo Way Kanan Yusron Lutfi Edukasi Bahaya Berita Hoaks di Sejumlah SMA",
		cover:     "news-931.jpg",
		published: "2026-10-11 11:00",
		body:      `**WAY KANAN** – Kepala Dinas Komunikasi dan Informatika Kabupaten Way Kanan, Yusron Lutfi, didampingi Kepala Bidang Statistik, melakukan kunjungan kerja ke sejumlah sekolah menengah atas (SMA) untuk mengedukasi pelajar tentang bahaya berita hoaks.`,
	},
	{
		category:  "berita",
		title:     "Dirjen Wayan Toni Tegaskan Pejabat Baru Wajib Pastikan Layanan Digital Aman dan Andal",
		cover:     "news-930.jpg",
		published: "2026-10-11 09:00",
		body:      `Direktur Jenderal (Dirjen) Wayan Toni mengingatkan bahwa pejabat yang baru dilantik harus memastikan layanan digital yang dikelola instansinya aman dan andal.`,
	},
	{
		category:  "artikel",
		title:     "Pentingnya Literasi Digital agar Masyarakat Terhindar dari Hoaks dan Penipuan",
		cover:     "news-914.jpg",
		published: "2026-10-11 08:00",
		body:      `Literasi digital bukan lagi sekadar kemampuan mengoperasikan gawai, melainkan kecakapan untuk memilah, memverifikasi, dan memanfaatkan informasi secara bertanggung jawab.`,
	},
}
