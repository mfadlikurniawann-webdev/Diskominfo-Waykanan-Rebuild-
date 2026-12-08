package search

import (
	"context"
	"strings"

	"go.laravel.com/date"
	"go.laravel.com/head"
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/task"
	"go.laravel.com/web"

	"app/models"
)

type Query struct {
	Q string `json:"q"`
}

func Index(r *web.Request) *web.Response {
	query, err := r.Query[Query]()
	if err != nil {
		return web.Fail(err)
	}
	term := strings.TrimSpace(query.Q)

	head.Merge(r, head.Head{Title: "Pencarian", Robots: "noindex, follow"})

	if len([]rune(term)) < 3 {
		return inertia.Render("Search", inertia.Props{"q": term, "posts": []models.PostCard{}, "documents": []models.Document{}, "pages": []models.Page{}})
	}

	pattern := "%" + term + "%"
	var (
		posts     []models.Post
		documents []models.Document
		pages     []models.Page
	)

	err = task.Run(r,
		func(ctx context.Context) (err error) {
			posts, err = model.Query[models.Post]().
				Scope(models.Published(date.Now(ctx))).
				With("category").
				WhereGroup(func(q *model.Builder[models.Post]) *model.Builder[models.Post] {
					return q.WhereLike("title", pattern, false).OrWhereLike("body", pattern, false)
				}).
				Latest("published_at").
				Limit(10).
				Get(ctx)
			return err
		},
		func(ctx context.Context) (err error) {
			documents, err = model.Query[models.Document]().
				WhereGroup(func(q *model.Builder[models.Document]) *model.Builder[models.Document] {
					return q.WhereLike("title", pattern, false).OrWhereLike("description", pattern, false)
				}).
				OrderByDesc("year").
				Limit(10).
				Get(ctx)
			return err
		},
		func(ctx context.Context) (err error) {
			pages, err = model.Query[models.Page]().
				WhereIn("slug", models.ProfilePages).
				WhereGroup(func(q *model.Builder[models.Page]) *model.Builder[models.Page] {
					return q.WhereLike("title", pattern, false).OrWhereLike("body", pattern, false)
				}).
				Get(ctx)
			return err
		},
	)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Search", inertia.Props{
		"q":         term,
		"posts":     models.Cards(posts),
		"documents": documents,
		"pages":     pages,
	})
}
