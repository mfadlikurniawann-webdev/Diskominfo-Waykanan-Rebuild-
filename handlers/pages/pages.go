package pages

import (
	"net/http"
	"slices"

	"go.laravel.com/head"
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/web"

	"app/models"
	"app/support/markdown"
)

func Show(r *web.Request) *web.Response {
	slug := r.PathValue("page")
	if !slices.Contains(models.ProfilePages, slug) {
		return web.Abort(http.StatusNotFound)
	}

	page, err := model.Query[models.Page]().WhereEq("slug", slug).First(r)
	if err != nil {
		return web.Fail(err)
	}

	description := markdown.Plain(page.Body)
	if page.Summary != nil {
		description = *page.Summary
	}
	head.Merge(r, head.Head{Title: page.Title, Description: description})

	return inertia.Render("Profile/Page", inertia.Props{
		"page": map[string]any{
			"slug":       page.Slug,
			"title":      page.Title,
			"summary":    page.Summary,
			"body_html":  markdown.HTML(page.Body),
			"updated_at": page.UpdatedAt,
		},
	})
}
