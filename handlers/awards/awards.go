package awards

import (
	"go.laravel.com/head"
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/web"

	"app/models"
)

func Index(r *web.Request) *web.Response {
	awards, err := model.Query[models.Award]().OrderByDesc("year").OrderByDesc("id").Get(r)
	if err != nil {
		return web.Fail(err)
	}

	head.Merge(r, head.Head{Title: "Penghargaan"})

	return inertia.Render("Profile/Awards", inertia.Props{"awards": awards})
}
