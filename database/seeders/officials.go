package seeders

import (
	"context"

	"go.laravel.com/db"
	"go.laravel.com/model"

	"app/models"
)

func officials(ctx context.Context) error {
	_, _, err := model.FirstOrCreate[models.Official](ctx,
		db.Values{"name": "Yusron Lutfi, S.H., M.M."},
		db.Values{
			"position": "Kepala Dinas",
			"nip":      "19720916 200003 1 004",
			"sort":     1,
			"education": `SD Negeri 1 Kotabumi Tengah, Lampung Utara
SMP Negeri 5 Kotabumi, Lampung Utara
SMA Muhammadiyah Sewon, Bantul, Yogyakarta
S1 Universitas Islam Indonesia, Yogyakarta
S2 Universitas Bandar Lampung, Bandar Lampung`,
			"career": `2021 — Sekretaris DPRD Kabupaten Way Kanan
2019 — Kepala Dinas Perhubungan Kabupaten Way Kanan
2018 — Kepala Bagian Perlengkapan Sekretariat Daerah Kabupaten Way Kanan
2017 — Kepala Bagian Persidangan, Perundang-undangan, Penganggaran dan Pengawasan Sekretariat DPRD
2014 — Kepala Bagian Risalah dan Persidangan Sekretariat DPRD
2014 — Plt. Kepala Bagian Hukum Sekretariat Daerah
2014 — Kepala Subbagian Bantuan Hukum dan HAM, Bagian Hukum Sekretariat Daerah
2012 — Kepala Bagian Tata Usaha RSUD Zainal Abidin Pagar Alam
2008 — Kepala Subbagian Risalah, Bagian Risalah dan Persidangan Sekretariat DPRD
2004 — Pj. Kepala Subbagian Bantuan Hukum, Bagian Hukum Sekretariat Daerah`,
			"trainings": `Pelatihan Kepemimpinan Nasional Tingkat II Angkatan XXI (2019)
Diklat Kepemimpinan Tingkat III Angkatan II
Diklat Kepemimpinan Tingkat IV Angkatan I
Diklat Teknis Fungsional Khusus Kepegawaian Angkatan I
Bimtek Penetapan Besaran Tunjangan Daerah Pejabat Eselon Berdasarkan Analisis Jabatan`,
		},
	)
	if err != nil {
		return err
	}

	for i, o := range []struct{ name, position string }{
		{"Joni Hariansyah", "Sekretaris Dinas"},
		{"Heri Apriadi", "Kepala Bidang Teknologi Informasi dan Komunikasi"},
	} {
		if _, _, err := model.FirstOrCreate[models.Official](ctx, db.Values{"name": o.name}, db.Values{"position": o.position, "sort": i + 2}); err != nil {
			return err
		}
	}

	return nil
}
