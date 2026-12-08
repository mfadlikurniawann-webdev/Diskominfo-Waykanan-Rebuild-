package seeders

import (
	"context"

	"go.laravel.com/date"
	"go.laravel.com/model"

	"app/models"
)

func gallery(ctx context.Context) error {
	photos := []struct {
		file, title, caption, alt, takenOn string
	}{
		{
			file:    "gallery-2.jpg",
			title:   "Penandatanganan berita acara pelantikan pejabat",
			caption: "Pejabat yang dilantik menandatangani berita acara, disaksikan pimpinan daerah.",
			alt:     "Seorang pejabat berjas hitam dan berpeci menandatangani dokumen di meja, disaksikan pejabat lain yang berdiri di sampingnya.",
		},
		{
			file:    "gallery-1.jpg",
			title:   "Edukasi keamanan siber bagi perangkat daerah",
			caption: "Pemaparan materi “Apa itu Keamanan Siber?” di ruang rapat Pemerintah Kabupaten Way Kanan.",
			alt:     "Narasumber berbicara dengan mikrofon di depan layar bertuliskan Apa itu Keamanan Siber?, sementara peserta menyimak dari meja rapat.",
			takenOn: "2025-04-12",
		},
	}

	for _, p := range photos {
		exists, err := model.Query[models.GalleryItem]().WhereEq("title", p.title).Exists(ctx)
		if err != nil {
			return err
		}
		if exists {
			continue
		}

		image, err := storeMedia(ctx, p.file, "gallery")
		if err != nil {
			return err
		}

		item := models.GalleryItem{
			Kind:      models.GalleryPhoto,
			Title:     p.title,
			Caption:   &p.caption,
			ImagePath: image,
			AltText:   &p.alt,
		}
		if p.takenOn != "" {
			day, err := date.Parse(p.takenOn)
			if err != nil {
				return err
			}
			item.TakenOn = &day
		}

		if err := model.Create(ctx, &item); err != nil {
			return err
		}
	}

	return nil
}
