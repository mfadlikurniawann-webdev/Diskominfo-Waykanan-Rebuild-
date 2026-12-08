package ppid

import (
	"go.laravel.com/db"
	"go.laravel.com/head"
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/web"

	"app/models"
	"app/support/markdown"
)

func Index(r *web.Request) *web.Response {
	page, err := model.Query[models.Page]().WhereEq("slug", "ppid").First(r)
	if err != nil && !db.IsNotFound(err) {
		return web.Fail(err)
	}

	documents, err := model.Query[models.Document]().
		WhereIn("kind", []models.DocumentKind{models.DocumentBerkala, models.DocumentSertaMerta, models.DocumentSetiapSaat}).
		OrderByDesc("year").
		OrderBy("title").
		Get(r)
	if err != nil {
		return web.Fail(err)
	}

	head.Merge(r, head.Head{
		Title:       "PPID — Layanan Informasi Publik",
		Description: "Daftar informasi publik dan permohonan informasi sesuai UU No. 14 Tahun 2008 tentang Keterbukaan Informasi Publik.",
	})

	return inertia.Render("Ppid/Index", inertia.Props{
		"intro_html": markdown.HTML(page.Body),
		"documents":  documents,
	})
}
