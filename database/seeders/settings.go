package seeders

import (
	"context"

	"app/models"
)

func settings(ctx context.Context) error {
	return models.SaveSite(ctx, models.Site{
		Name:      "Dinas Komunikasi, Informatika dan Persandian",
		ShortName: "Diskominfosan",
		Region:    "Kabupaten Way Kanan",
		Tagline:   "Informasi publik, layanan TIK, statistik sektoral, dan persandian Pemerintah Kabupaten Way Kanan.",
		Address:   "Jalan Sultan Nawawi Nomor 39, Komplek Perkantoran Pemda KM 2, Blambangan Umpu, Kabupaten Way Kanan, Lampung 34564",
		Phone:     "0813-6754-9293",
		Email:     "diskominfo@waykanankab.go.id",
		MapsURL:   "https://www.google.com/maps/search/?api=1&query=Komplek+Perkantoran+Pemda+Way+Kanan+Blambangan+Umpu",
		Instagram: "https://www.instagram.com/kominfo_waykanankab",
		Facebook:  "https://www.facebook.com/Kominfo-WayKanan-899239020215870/",
		YouTube:   "https://www.youtube.com/@ProkopimWayKanan",
		SurveyURL: "https://skm.go.id/share/instansi/738aab72-4393-455b-a25c-4e01ca76dae7/1",
		LaporURL:  "https://www.lapor.go.id/instansi/pemerintah-kabupaten-way-kanan",
	})
}
