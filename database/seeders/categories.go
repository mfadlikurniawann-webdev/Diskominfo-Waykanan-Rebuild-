package seeders

import (
	"context"

	"go.laravel.com/db"
	"go.laravel.com/model"

	"app/models"
)

func categories(ctx context.Context) error {
	for slug, name := range map[string]string{
		"berita":            "Berita",
		"pengumuman":        "Pengumuman",
		"artikel":           "Artikel",
		"kegiatan-pimpinan": "Kegiatan Pimpinan",
	} {
		if _, _, err := model.FirstOrCreate[models.Category](ctx, db.Values{"slug": slug}, db.Values{"name": name}); err != nil {
			return err
		}
	}

	return nil
}
