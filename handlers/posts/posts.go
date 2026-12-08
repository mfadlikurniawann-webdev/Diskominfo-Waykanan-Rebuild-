package posts

import (
	"go.laravel.com/date"
	"go.laravel.com/head"
	"go.laravel.com/head/jsonld"
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/urls"
	"go.laravel.com/web"

	"app/models"
	"app/support/markdown"
)

type Filters struct {
	Kategori string `json:"kategori"`
	Q        string `json:"q"`
}

func Index(r *web.Request) *web.Response {
	filters, err := r.Query[Filters]()
	if err != nil {
		return web.Fail(err)
	}

	posts, err := model.Query[models.Post]().
		Scope(models.Published(date.Now(r))).
		With("category").
		When(filters.Kategori != "", func(q *model.Builder[models.Post]) *model.Builder[models.Post] {
			return q.WhereIn("category_id", model.Query[models.Category]().WhereEq("slug", filters.Kategori).Select("id"))
		}).
		When(filters.Q != "", func(q *model.Builder[models.Post]) *model.Builder[models.Post] {
			return q.WhereGroup(func(q *model.Builder[models.Post]) *model.Builder[models.Post] {
				return q.WhereLike("title", "%"+filters.Q+"%", false).OrWhereLike("body", "%"+filters.Q+"%", false)
			})
		}).
		Latest("published_at").
		OrderByDesc("id").
		Paginate(r, r.Page(9))
	if err != nil {
		return web.Fail(err)
	}

	categories, err := model.Query[models.Category]().OrderBy("name").Get(r)
	if err != nil {
		return web.Fail(err)
	}

	head.Merge(r, head.Head{Title: "Berita", Description: "Berita, pengumuman, dan artikel dari Diskominfosan Kabupaten Way Kanan."})

	return inertia.Render("News/Index", inertia.Props{
		"posts":      posts.Map(models.Post.Card).OnEachSide(1),
		"categories": categories,
		"filters":    filters,
	})
}

func Show(r *web.Request) *web.Response {
	now := date.Now(r)

	post, err := model.Query[models.Post]().
		Scope(models.Published(now)).
		With("category", "user").
		WhereEq("slug", r.PathValue("post")).
		First(r)
	if err != nil {
		return web.Fail(err)
	}

	related, err := model.Query[models.Post]().
		Scope(models.Published(now)).
		With("category").
		WhereEq("category_id", post.CategoryID).
		WhereNe("id", post.ID).
		Latest("published_at").
		Limit(3).
		Get(r)
	if err != nil {
		return web.Fail(err)
	}

	head.Merge(r, articleHead(r, post))

	author := ""
	if post.User != nil {
		author = post.User.Name
	}

	return inertia.Render("News/Show", inertia.Props{
		"post": map[string]any{
			"title":           post.Title,
			"slug":            post.Slug,
			"summary":         post.Summary(),
			"body_html":       markdown.HTML(post.Body),
			"cover_path":      post.CoverPath,
			"cover_caption":   post.CoverCaption,
			"published_at":    post.PublishedAt,
			"updated_at":      post.UpdatedAt,
			"category":        post.Category,
			"author":          author,
			"reading_minutes": markdown.ReadingMinutes(post.Body),
		},
		"related": models.Cards(related),
	})
}

func articleHead(r *web.Request, post models.Post) head.Head {
	url := urls.To(r, r.URL.Path)
	h := head.Head{
		Title:       post.Title,
		Description: post.Summary(),
		Type:        "article",
		Schemas: []head.Schema{
			jsonld.Article{
				Headline:      post.Title,
				Description:   post.Summary(),
				URL:           url,
				DatePublished: *post.PublishedAt,
				DateModified:  post.UpdatedAt,
			},
		},
	}
	if post.CoverPath != nil {
		h.Images = []head.Image{{URL: "/storage/" + *post.CoverPath, Alt: post.Title}}
	}

	return h
}
