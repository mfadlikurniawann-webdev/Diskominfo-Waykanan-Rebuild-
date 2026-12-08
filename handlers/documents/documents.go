package documents

import (
	"slices"

	"go.laravel.com/head"
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/web"

	"app/models"
)

type Filters struct {
	Kategori string `json:"kategori"`
	Tahun    int64  `json:"tahun"`
	Q        string `json:"q"`
}

type KindOption struct {
	Value models.DocumentKind `json:"value"`
	Label string              `json:"label"`
}

func Index(r *web.Request) *web.Response {
	filters, err := r.Query[Filters]()
	if err != nil {
		return web.Fail(err)
	}

	documents, err := model.Query[models.Document]().
		When(filters.Kategori != "", func(q *model.Builder[models.Document]) *model.Builder[models.Document] {
			return q.WhereEq("kind", filters.Kategori)
		}).
		When(filters.Tahun != 0, func(q *model.Builder[models.Document]) *model.Builder[models.Document] {
			return q.WhereEq("year", filters.Tahun)
		}).
		When(filters.Q != "", func(q *model.Builder[models.Document]) *model.Builder[models.Document] {
			return q.WhereGroup(func(q *model.Builder[models.Document]) *model.Builder[models.Document] {
				return q.WhereLike("title", "%"+filters.Q+"%", false).OrWhereLike("description", "%"+filters.Q+"%", false)
			})
		}).
		OrderByDesc("year").
		Latest("created_at").
		OrderByDesc("id").
		Paginate(r, r.Page(15))
	if err != nil {
		return web.Fail(err)
	}

	years, err := Years(r)
	if err != nil {
		return web.Fail(err)
	}

	head.Merge(r, head.Head{Title: "Dokumen", Description: "Unduh dokumen publik, SAKIP, dan regulasi Diskominfosan Kabupaten Way Kanan."})

	return inertia.Render("Documents/Index", inertia.Props{
		"documents": documents.OnEachSide(1),
		"kinds":     KindOptions(),
		"years":     years,
		"filters":   filters,
	})
}

func KindOptions() []KindOption {
	options := make([]KindOption, len(models.DocumentKinds))
	for i, kind := range models.DocumentKinds {
		options[i] = KindOption{Value: kind, Label: kind.Label()}
	}

	return options
}

func Years(r *web.Request) ([]int64, error) {
	years, err := model.Query[models.Document]().OrderByDesc("year").Pluck[int64](r, "year")
	if err != nil {
		return nil, err
	}

	return slices.Compact(years), nil
}
