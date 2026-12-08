package adminawards

import (
	"go.laravel.com/db"
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"

	"app/models"
	"app/rules"
)

type AwardForm struct {
	Title       string  `json:"title"`
	Giver       string  `json:"giver"`
	Year        int64   `json:"year"`
	Description *string `json:"description"`
}

func (f *AwardForm) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Title, rules.Required, rules.Max(200)).Label("nama penghargaan"),
		rule.Field(&f.Giver, rules.Required, rules.Max(200)).Label("pemberi"),
		rule.Field(&f.Year, rules.Required, rules.Between(1999, 2100)).Label("tahun"),
		rule.Field(&f.Description, rules.Max(1000)).Label("keterangan"),
	)
}

func Index(r *web.Request) *web.Response {
	awards, err := model.Query[models.Award]().OrderByDesc("year").OrderByDesc("id").Get(r)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Admin/Awards/Index", inertia.Props{"awards": awards})
}

func Create(r *web.Request) *web.Response {
	return inertia.Render("Admin/Awards/Form", inertia.Props{"award": nil})
}

func Store(r *web.Request) *web.Response {
	input, err := r.Validate[AwardForm]()
	if err != nil {
		return web.Fail(err)
	}

	award := models.Award{Title: input.Title, Giver: input.Giver, Year: input.Year, Description: input.Description}
	if err := model.Create(r, &award); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", "Penghargaan disimpan.")

	return web.Redirect("/admin/penghargaan")
}

func Edit(r *web.Request) *web.Response {
	award, err := model.FromRoute[models.Award](r, "award")
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Admin/Awards/Form", inertia.Props{"award": award})
}

func Update(r *web.Request) *web.Response {
	award, err := model.FromRoute[models.Award](r, "award")
	if err != nil {
		return web.Fail(err)
	}

	input, err := r.Validate[AwardForm]()
	if err != nil {
		return web.Fail(err)
	}

	if err := model.Update(r, &award, db.Values{
		"title": input.Title, "giver": input.Giver, "year": input.Year, "description": input.Description,
	}); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", "Perubahan disimpan.")

	return web.Redirect("/admin/penghargaan")
}

func Destroy(r *web.Request) *web.Response {
	award, err := model.FromRoute[models.Award](r, "award")
	if err != nil {
		return web.Fail(err)
	}

	if err := model.Delete(r, &award); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", "Penghargaan dihapus.")

	return web.Redirect("/admin/penghargaan")
}
