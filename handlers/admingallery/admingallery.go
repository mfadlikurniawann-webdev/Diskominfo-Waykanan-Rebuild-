package admingallery

import (
	"context"
	"net/url"
	"regexp"
	"strings"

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

type ItemForm struct {
	Kind       models.GalleryKind `json:"kind"`
	Title      string             `json:"title"`
	Caption    *string            `json:"caption"`
	Image      *web.Upload        `json:"image"`
	AltText    *string            `json:"alt_text"`
	YouTubeURL *string            `json:"youtube_url"`
	TakenOn    *string            `json:"taken_on"`
}

func (f *ItemForm) Rules(r *web.Request) (validation.Rules, error) {
	photo := f.Kind == models.GalleryPhoto
	creating := r.PathValue("item") == ""

	return validation.For(f,
		rule.Field(&f.Kind, rules.Required, rules.In(models.GalleryPhoto, models.GalleryVideo)).Label("jenis"),
		rule.Field(&f.Title, rules.Required, rules.Max(200)).Label("judul"),
		rule.Field(&f.Caption, rules.Max(1000)).Label("keterangan"),
		rule.Field(&f.Image, rule.When(photo && creating, rules.Required), rules.Image, rules.MaxKB(4096)).Label("foto"),
		rule.Field(&f.AltText, rule.When(photo, rules.Required.Message("Tulis deskripsi singkat isi foto untuk pembaca layar.")), rules.Max(250)).Label("teks alternatif"),
		rule.Field(&f.YouTubeURL, rule.When(!photo, rules.Required), rule.Func(validYouTube)).Label("tautan YouTube"),
		rule.Field(&f.TakenOn, rule.DateFormat("2006-01-02").Message("Format tanggal tidak valid.")).Label("tanggal"),
	), nil
}

func Index(r *web.Request) *web.Response {
	items, err := model.Query[models.GalleryItem]().Latest("created_at").OrderByDesc("id").Paginate(r, r.Page(24))
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Admin/Gallery/Index", inertia.Props{"items": items.OnEachSide(1)})
}

func Create(r *web.Request) *web.Response {
	return inertia.Render("Admin/Gallery/Form", inertia.Props{"item": nil})
}

func Store(r *web.Request) *web.Response {
	input, err := r.Validate[ItemForm]()
	if err != nil {
		return web.Fail(err)
	}

	item := models.GalleryItem{Kind: input.Kind, Title: input.Title, Caption: input.Caption, TakenOn: takenOn(input.TakenOn)}
	if input.Kind == models.GalleryPhoto {
		item.ImagePath, err = actions.ReplaceFile(r, storage.Use("public"), nil, input.Image, "gallery", false)
		if err != nil {
			return web.Fail(err)
		}
		item.AltText = input.AltText
	} else {
		id := youTubeID(*input.YouTubeURL)
		item.YouTubeID = &id
	}

	if err := model.Create(r, &item); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", "Item galeri disimpan.")

	return web.Redirect("/admin/galeri")
}

func Edit(r *web.Request) *web.Response {
	item, err := model.FromRoute[models.GalleryItem](r, "item")
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Admin/Gallery/Form", inertia.Props{"item": item})
}

func Update(r *web.Request) *web.Response {
	item, err := model.FromRoute[models.GalleryItem](r, "item")
	if err != nil {
		return web.Fail(err)
	}

	input, err := r.Validate[ItemForm]()
	if err != nil {
		return web.Fail(err)
	}

	values := db.Values{"kind": input.Kind, "title": input.Title, "caption": input.Caption, "taken_on": takenOn(input.TakenOn)}
	if input.Kind == models.GalleryPhoto {
		path, err := actions.ReplaceFile(r, storage.Use("public"), item.ImagePath, input.Image, "gallery", false)
		if err != nil {
			return web.Fail(err)
		}
		values["image_path"] = path
		values["alt_text"] = input.AltText
		values["youtube_id"] = nil
	} else {
		if err := actions.DeleteFile(r, storage.Use("public"), item.ImagePath); err != nil {
			return web.Fail(err)
		}
		values["image_path"] = nil
		values["alt_text"] = nil
		values["youtube_id"] = youTubeID(*input.YouTubeURL)
	}

	if err := model.Update(r, &item, values); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", "Perubahan disimpan.")

	return web.Redirect("/admin/galeri")
}

func Destroy(r *web.Request) *web.Response {
	item, err := model.FromRoute[models.GalleryItem](r, "item")
	if err != nil {
		return web.Fail(err)
	}

	if err := model.Delete(r, &item); err != nil {
		return web.Fail(err)
	}
	if err := actions.DeleteFile(r, storage.Use("public"), item.ImagePath); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", "Item galeri dihapus.")

	return web.Redirect("/admin/galeri")
}

func takenOn(value *string) *date.Date {
	if value == nil || *value == "" {
		return nil
	}
	d, err := date.Parse(*value)
	if err != nil {
		return nil
	}

	return &d
}

var videoID = regexp.MustCompile(`^[A-Za-z0-9_-]{11}$`)

func validYouTube(_ context.Context, field validation.Field) error {
	if field.Empty() {
		return nil
	}

	var raw string
	switch v := field.Value.(type) {
	case string:
		raw = v
	case *string:
		raw = *v
	}
	if !videoID.MatchString(youTubeID(raw)) {
		return field.Fail("Tautan YouTube tidak dikenali. Contoh: https://www.youtube.com/watch?v=xxxxxxxxxxx")
	}

	return nil
}

func youTubeID(raw string) string {
	u, err := url.Parse(strings.TrimSpace(raw))
	if err != nil {
		return ""
	}

	switch {
	case u.Host == "youtu.be":
		return strings.Trim(u.Path, "/")
	case u.Query().Get("v") != "":
		return u.Query().Get("v")
	default:
		parts := strings.Split(strings.Trim(u.Path, "/"), "/")
		return parts[len(parts)-1]
	}
}
