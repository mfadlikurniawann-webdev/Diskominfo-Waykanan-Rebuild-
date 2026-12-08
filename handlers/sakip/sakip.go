package sakip

import (
	"go.laravel.com/head"
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/web"

	"app/models"
)

func Index(r *web.Request) *web.Response {
	documents, err := model.Query[models.Document]().
		WhereEq("kind", models.DocumentSakip).
		OrderByDesc("year").
		OrderBy("title").
		Get(r)
	if err != nil {
		return web.Fail(err)
	}

	head.Merge(r, head.Head{
		Title:       "SAKIP",
		Description: "Dokumen Sistem Akuntabilitas Kinerja Instansi Pemerintah: Renstra, Renja, IKU, Perjanjian Kinerja, dan LKjIP.",
	})

	return inertia.Render("Documents/Sakip", inertia.Props{"documents": documents})
}
