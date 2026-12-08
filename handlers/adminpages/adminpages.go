package adminpages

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

type PageForm struct {
	Title   string  `json:"title"`
	Summary *string `json:"summary"`
	Body    string  `json:"body"`
}

func (f *PageForm) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Title, rules.Required, rules.Max(160)).Label("judul"),
		rule.Field(&f.Summary, rules.Max(300)).Label("ringkasan"),
		rule.Field(&f.Body, rules.Required).Label("isi halaman"),
	)
}

func Index(r *web.Request) *web.Response {
	pages, err := model.Query[models.Page]().OrderBy("id").Get(r)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Admin/Pages/Index", inertia.Props{"pages": pages})
}

func Edit(r *web.Request) *web.Response {
	page, err := model.FromRoute[models.Page](r, "page")
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Admin/Pages/Form", inertia.Props{"page": page})
}

func Update(r *web.Request) *web.Response {
	page, err := model.FromRoute[models.Page](r, "page")
	if err != nil {
		return web.Fail(err)
	}

	input, err := r.Validate[PageForm]()
	if err != nil {
		return web.Fail(err)
	}

	if err := model.Update(r, &page, db.Values{"title": input.Title, "summary": input.Summary, "body": input.Body}); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", "Halaman diperbarui.")

	return web.Redirect("/admin/halaman")
}
