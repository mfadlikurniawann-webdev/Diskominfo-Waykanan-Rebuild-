package adminposts

import (
	"strconv"
	"time"

	"go.laravel.com/date"
	"go.laravel.com/db"
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/storage"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"

	"app/actions"
	"app/models"
	"app/rules"
)

// WIB is fixed at UTC+7; Indonesia has no daylight saving time.
var wib = time.FixedZone("WIB", 7*60*60)

const localLayout = "2006-01-02T15:04"

type PostForm struct {
	Title        string            `json:"title"`
	Slug         *string           `json:"slug"`
	CategoryID   int64             `json:"category_id"`
	Excerpt      *string           `json:"excerpt"`
	Body         string            `json:"body"`
	Cover        *web.Upload       `json:"cover"`
	CoverCaption *string           `json:"cover_caption"`
	RemoveCover  bool              `json:"remove_cover"`
	Status       models.PostStatus `json:"status"`
	PublishedAt  *string           `json:"published_at"`
}

func (f *PostForm) Rules(r *web.Request) (validation.Rules, error) {
	slugUnique := model.Unique[models.Post]("slug").Message("Slug sudah dipakai berita lain.")
	if id, err := strconv.ParseInt(r.PathValue("post"), 10, 64); err == nil {
		slugUnique = slugUnique.Ignore(id)
	}

	return validation.For(f,
		rule.Field(&f.Title, rules.Required, rules.Max(200)).Label("judul"),
		rule.Field(&f.Slug, rules.Max(190), rules.Regex(`^[a-z0-9]+(-[a-z0-9]+)*$`, "Slug hanya boleh huruf kecil, angka, dan tanda hubung."), slugUnique).Label("slug"),
		rule.Field(&f.CategoryID, rules.Required, model.Exists[models.Category]().Message("Kategori tidak ditemukan.")).Label("kategori"),
		rule.Field(&f.Excerpt, rules.Max(300)).Label("ringkasan"),
		rule.Field(&f.Body, rules.Required).Label("isi berita"),
		rule.Field(&f.Cover, rules.Image, rules.MaxKB(4096)).Label("foto sampul"),
		rule.Field(&f.CoverCaption, rules.Max(200)).Label("keterangan foto"),
		rule.Field(&f.Status, rules.Required, rules.In(models.PostDraft, models.PostPublished)).Label("status"),
		rule.Field(&f.PublishedAt, rule.DateFormat(localLayout).Message("Format waktu terbit tidak valid.")).Label("waktu terbit"),
	), nil
}

type Row struct {
	ID          int64             `json:"id"`
	Title       string            `json:"title"`
	Slug        string            `json:"slug"`
	Status      models.PostStatus `json:"status"`
	PublishedAt *time.Time        `json:"published_at"`
	UpdatedAt   time.Time         `json:"updated_at"`
	Category    *models.Category  `json:"category"`
}

type Filters struct {
	Status string `json:"status"`
	Q      string `json:"q"`
}

func Index(r *web.Request) *web.Response {
	filters, err := r.Query[Filters]()
	if err != nil {
		return web.Fail(err)
	}

	posts, err := model.Query[models.Post]().
		With("category").
		When(filters.Status != "", func(q *model.Builder[models.Post]) *model.Builder[models.Post] {
			return q.WhereEq("status", filters.Status)
		}).
		When(filters.Q != "", func(q *model.Builder[models.Post]) *model.Builder[models.Post] {
			return q.WhereLike("title", "%"+filters.Q+"%", false)
		}).
		Latest("updated_at").
		OrderByDesc("id").
		Paginate(r, r.Page(20))
	if err != nil {
		return web.Fail(err)
	}

	rows := posts.Map(func(p models.Post) Row {
		return Row{ID: p.ID, Title: p.Title, Slug: p.Slug, Status: p.Status, PublishedAt: p.PublishedAt, UpdatedAt: p.UpdatedAt, Category: p.Category}
	})

	return inertia.Render("Admin/Posts/Index", inertia.Props{"posts": rows.OnEachSide(1), "filters": filters})
}

func Create(r *web.Request) *web.Response {
	return form(r, nil)
}

func Store(r *web.Request) *web.Response {
	input, err := r.Validate[PostForm]()
	if err != nil {
		return web.Fail(err)
	}

	cover, err := actions.ReplaceFile(r, storage.Use("public"), nil, input.Cover, "covers", false)
	if err != nil {
		return web.Fail(err)
	}

	post := models.Post{
		CategoryID:   input.CategoryID,
		UserID:       &models.CurrentUser(r).ID,
		Title:        input.Title,
		Excerpt:      input.Excerpt,
		Body:         input.Body,
		CoverPath:    cover,
		CoverCaption: input.CoverCaption,
		Status:       input.Status,
		PublishedAt:  publishedAt(r, input),
	}
	if input.Slug != nil {
		post.Slug = *input.Slug
	}
	if err := model.Create(r, &post); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", "Berita disimpan.")

	return web.Redirect("/admin/berita")
}

func Edit(r *web.Request) *web.Response {
	post, err := model.FromRoute[models.Post](r, "post")
	if err != nil {
		return web.Fail(err)
	}

	return form(r, &post)
}

func Update(r *web.Request) *web.Response {
	post, err := model.FromRoute[models.Post](r, "post")
	if err != nil {
		return web.Fail(err)
	}

	input, err := r.Validate[PostForm]()
	if err != nil {
		return web.Fail(err)
	}

	cover, err := actions.ReplaceFile(r, storage.Use("public"), post.CoverPath, input.Cover, "covers", input.RemoveCover)
	if err != nil {
		return web.Fail(err)
	}

	slug := post.Slug
	if input.Slug != nil {
		slug = *input.Slug
	}

	if err := model.Update(r, &post, db.Values{
		"category_id":   input.CategoryID,
		"title":         input.Title,
		"slug":          slug,
		"excerpt":       input.Excerpt,
		"body":          input.Body,
		"cover_path":    cover,
		"cover_caption": input.CoverCaption,
		"status":        input.Status,
		"published_at":  publishedAt(r, input),
	}); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", "Perubahan disimpan.")

	return web.Redirect("/admin/berita")
}

func Destroy(r *web.Request) *web.Response {
	post, err := model.FromRoute[models.Post](r, "post")
	if err != nil {
		return web.Fail(err)
	}

	if err := model.Delete(r, &post); err != nil {
		return web.Fail(err)
	}
	if err := actions.DeleteFile(r, storage.Use("public"), post.CoverPath); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", "Berita dihapus.")

	return web.Redirect("/admin/berita")
}

func form(r *web.Request, post *models.Post) *web.Response {
	categories, err := model.Query[models.Category]().OrderBy("name").Get(r)
	if err != nil {
		return web.Fail(err)
	}

	props := inertia.Props{"categories": categories, "post": nil}
	if post != nil {
		local := ""
		if post.PublishedAt != nil {
			local = post.PublishedAt.In(wib).Format(localLayout)
		}
		props["post"] = map[string]any{
			"id": post.ID, "title": post.Title, "slug": post.Slug, "category_id": post.CategoryID,
			"excerpt": post.Excerpt, "body": post.Body, "cover_path": post.CoverPath,
			"cover_caption": post.CoverCaption, "status": post.Status, "published_at": local,
		}
	}

	return inertia.Render("Admin/Posts/Form", props)
}

// publishedAt fills in "now" when a post goes live without a chosen time.
func publishedAt(r *web.Request, input PostForm) *time.Time {
	if input.PublishedAt != nil && *input.PublishedAt != "" {
		if t, err := time.ParseInLocation(localLayout, *input.PublishedAt, wib); err == nil {
			utc := t.UTC()
			return &utc
		}
	}
	if input.Status == models.PostPublished {
		now := date.Now(r)
		return &now
	}

	return nil
}
