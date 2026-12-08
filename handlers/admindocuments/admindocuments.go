package admindocuments

import (
	"fmt"

	"go.laravel.com/date"
	"go.laravel.com/db"
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/storage"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"

	"app/actions"
	"app/handlers/documents"
	"app/models"
	"app/rules"
)

var fileTypes = []string{"pdf", "doc", "docx", "xls", "xlsx", "ppt", "pptx", "odt", "ods", "csv", "zip", "jpg", "png"}

type DocumentForm struct {
	Title       string              `json:"title"`
	Description *string             `json:"description"`
	Kind        models.DocumentKind `json:"kind"`
	Year        int64               `json:"year"`
	File        *web.Upload         `json:"file"`
}

func (f *DocumentForm) Rules(r *web.Request) (validation.Rules, error) {
	creating := r.PathValue("document") == ""
	thisYear := int64(date.Now(r).Year())

	return validation.For(f,
		rule.Field(&f.Title, rules.Required, rules.Max(200)).Label("judul"),
		rule.Field(&f.Description, rules.Max(1000)).Label("keterangan"),
		rule.Field(&f.Kind, rules.Required, rules.In(models.DocumentKinds...)).Label("kategori"),
		rule.Field(&f.Year, rules.Required, rules.Between(2000, thisYear+1)).Label("tahun"),
		rule.Field(&f.File, rule.When(creating, rules.Required), rules.Mimes(fileTypes...), rules.MaxKB(20480)).Label("berkas"),
	), nil
}

func Index(r *web.Request) *web.Response {
	filters, err := r.Query[documents.Filters]()
	if err != nil {
		return web.Fail(err)
	}

	list, err := model.Query[models.Document]().
		When(filters.Kategori != "", func(q *model.Builder[models.Document]) *model.Builder[models.Document] {
			return q.WhereEq("kind", filters.Kategori)
		}).
		When(filters.Q != "", func(q *model.Builder[models.Document]) *model.Builder[models.Document] {
			return q.WhereLike("title", "%"+filters.Q+"%", false)
		}).
		Latest("created_at").
		OrderByDesc("id").
		Paginate(r, r.Page(20))
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Admin/Documents/Index", inertia.Props{
		"documents": list.OnEachSide(1),
		"kinds":     documents.KindOptions(),
		"filters":   filters,
	})
}

func Create(r *web.Request) *web.Response {
	return inertia.Render("Admin/Documents/Form", inertia.Props{"document": nil, "kinds": documents.KindOptions()})
}

func Store(r *web.Request) *web.Response {
	input, err := r.Validate[DocumentForm]()
	if err != nil {
		return web.Fail(err)
	}

	path, err := input.File.Store(r, storage.Use("documents"), fmt.Sprint(input.Year))
	if err != nil {
		return web.Fail(err)
	}

	document := models.Document{
		Title: input.Title, Description: input.Description, Kind: input.Kind, Year: input.Year,
		FilePath: path, FileType: input.File.Extension(), FileSize: input.File.Size,
	}
	if err := model.Create(r, &document); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", "Dokumen diunggah.")

	return web.Redirect("/admin/dokumen")
}

func Edit(r *web.Request) *web.Response {
	document, err := model.FromRoute[models.Document](r, "document")
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Admin/Documents/Form", inertia.Props{"document": document, "kinds": documents.KindOptions()})
}

func Update(r *web.Request) *web.Response {
	document, err := model.FromRoute[models.Document](r, "document")
	if err != nil {
		return web.Fail(err)
	}

	input, err := r.Validate[DocumentForm]()
	if err != nil {
		return web.Fail(err)
	}

	values := db.Values{"title": input.Title, "description": input.Description, "kind": input.Kind, "year": input.Year}
	if input.File != nil {
		path, err := actions.ReplaceFile(r, storage.Use("documents"), &document.FilePath, input.File, fmt.Sprint(input.Year), false)
		if err != nil {
			return web.Fail(err)
		}
		values["file_path"] = *path
		values["file_type"] = input.File.Extension()
		values["file_size"] = input.File.Size
	}

	if err := model.Update(r, &document, values); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", "Perubahan disimpan.")

	return web.Redirect("/admin/dokumen")
}

func Destroy(r *web.Request) *web.Response {
	document, err := model.FromRoute[models.Document](r, "document")
	if err != nil {
		return web.Fail(err)
	}

	if err := model.Delete(r, &document); err != nil {
		return web.Fail(err)
	}
	if err := actions.DeleteFile(r, storage.Use("documents"), &document.FilePath); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", "Dokumen dihapus.")

	return web.Redirect("/admin/dokumen")
}
