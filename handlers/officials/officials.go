package officials

import (
	"go.laravel.com/head"
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/web"

	"app/models"
)

func Index(r *web.Request) *web.Response {
	officials, err := model.Query[models.Official]().OrderBy("sort").OrderBy("id").Get(r)
	if err != nil {
		return web.Fail(err)
	}

	head.Merge(r, head.Head{Title: "Profil Pimpinan", Description: "Kepala dinas, sekretaris, dan kepala bidang Diskominfosan Kabupaten Way Kanan."})

	return inertia.Render("Profile/Officials", inertia.Props{"officials": officials})
}
