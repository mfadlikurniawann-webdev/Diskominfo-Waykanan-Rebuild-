package adminmessages

import (
	"go.laravel.com/date"
	"go.laravel.com/db"
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/web"

	"app/models"
)

func Index(r *web.Request) *web.Response {
	messages, err := model.Query[models.Message]().Latest("created_at").OrderByDesc("id").Paginate(r, r.Page(25))
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Admin/Messages/Index", inertia.Props{"messages": messages.OnEachSide(1)})
}

func Show(r *web.Request) *web.Response {
	message, err := model.FromRoute[models.Message](r, "message")
	if err != nil {
		return web.Fail(err)
	}

	if message.ReadAt == nil {
		if err := model.Update(r, &message, db.Values{"read_at": date.Now(r)}); err != nil {
			return web.Fail(err)
		}
	}

	return inertia.Render("Admin/Messages/Show", inertia.Props{"message": message})
}

func Destroy(r *web.Request) *web.Response {
	message, err := model.FromRoute[models.Message](r, "message")
	if err != nil {
		return web.Fail(err)
	}

	if err := model.Delete(r, &message); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", "Pesan dihapus.")

	return web.Redirect("/admin/pesan")
}
