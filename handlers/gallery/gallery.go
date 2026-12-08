package gallery

import (
	"go.laravel.com/head"
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/web"

	"app/models"
)

type Filters struct {
	Jenis models.GalleryKind `json:"jenis"`
}

func Index(r *web.Request) *web.Response {
	filters, err := r.Query[Filters]()
	if err != nil {
		return web.Fail(err)
	}
	if filters.Jenis != models.GalleryVideo {
		filters.Jenis = models.GalleryPhoto
	}

	items, err := model.Query[models.GalleryItem]().
		WhereEq("kind", filters.Jenis).
		Latest("taken_on").
		OrderByDesc("id").
		Paginate(r, r.Page(12))
	if err != nil {
		return web.Fail(err)
	}

	head.Merge(r, head.Head{Title: "Galeri", Description: "Foto dan video kegiatan Diskominfosan Kabupaten Way Kanan."})

	return inertia.Render("Gallery/Index", inertia.Props{
		"items":   items.OnEachSide(1),
		"filters": filters,
	})
}
