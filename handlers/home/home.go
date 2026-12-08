package home

import (
	"context"

	"go.laravel.com/date"
	"go.laravel.com/head"
	"go.laravel.com/head/jsonld"
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/task"
	"go.laravel.com/urls"
	"go.laravel.com/web"

	"app/models"
)

func Show(r *web.Request) *web.Response {
	now := date.Now(r)

	var (
		site          models.Site
		latest        []models.Post
		announcements []models.Post
		documents     []models.Document
		photos        []models.GalleryItem
	)

	err := task.Run(r,
		func(ctx context.Context) (err error) {
			site, err = models.LoadSite(ctx)
			return err
		},
		func(ctx context.Context) (err error) {
			latest, err = model.Query[models.Post]().
				Scope(models.Published(now)).
				With("category").
				Latest("published_at").
				Limit(5).
				Get(ctx)
			return err
		},
		func(ctx context.Context) (err error) {
			announcements, err = model.Query[models.Post]().
				Scope(models.Published(now)).
				WhereIn("category_id", model.Query[models.Category]().WhereEq("slug", "pengumuman").Select("id")).
				Latest("published_at").
				Limit(3).
				Get(ctx)
			return err
		},
		func(ctx context.Context) (err error) {
			documents, err = model.Query[models.Document]().Latest("created_at").Limit(5).Get(ctx)
			return err
		},
		func(ctx context.Context) (err error) {
			photos, err = model.Query[models.GalleryItem]().
				WhereEq("kind", models.GalleryPhoto).
				Latest("taken_on").
				Limit(4).
				Get(ctx)
			return err
		},
	)
	if err != nil {
		return web.Fail(err)
	}

	head.Merge(r, head.Head{
		Title:         site.Name + " " + site.Region,
		TitleTemplate: "%s",
		Schemas: []head.Schema{
			jsonld.Organization{
				Name:   site.Name + " " + site.Region,
				URL:    urls.To(r, "/"),
				SameAs: nonEmpty(site.Instagram, site.Facebook, site.YouTube, site.X),
			},
		},
	})

	return inertia.Render("Home", inertia.Props{
		"latest":        models.Cards(latest),
		"announcements": models.Cards(announcements),
		"documents":     documents,
		"photos":        photos,
	})
}

func nonEmpty(values ...string) []string {
	var out []string
	for _, v := range values {
		if v != "" {
			out = append(out, v)
		}
	}

	return out
}
