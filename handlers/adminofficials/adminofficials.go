package adminofficials

import (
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

type OfficialForm struct {
	Name        string      `json:"name"`
	Position    string      `json:"position"`
	NIP         *string     `json:"nip"`
	Photo       *web.Upload `json:"photo"`
	RemovePhoto bool        `json:"remove_photo"`
	Education   *string     `json:"education"`
	Career      *string     `json:"career"`
	Trainings   *string     `json:"trainings"`
	Sort        int64       `json:"sort"`
}

func (f *OfficialForm) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Name, rules.Required, rules.Max(160)).Label("nama"),
		rule.Field(&f.Position, rules.Required, rules.Max(160)).Label("jabatan"),
		rule.Field(&f.NIP, rules.Regex(`^[0-9 ]{18,21}$`, "NIP terdiri dari 18 digit angka.")).Label("NIP"),
		rule.Field(&f.Photo, rules.Image, rules.MaxKB(2048)).Label("foto"),
		rule.Field(&f.Education, rules.Max(3000)).Label("riwayat pendidikan"),
		rule.Field(&f.Career, rules.Max(5000)).Label("riwayat jabatan"),
		rule.Field(&f.Trainings, rules.Max(5000)).Label("diklat"),
		rule.Field(&f.Sort, rules.Between(0, 999)).Label("urutan"),
	)
}

func Index(r *web.Request) *web.Response {
	officials, err := model.Query[models.Official]().OrderBy("sort").OrderBy("id").Get(r)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Admin/Officials/Index", inertia.Props{"officials": officials})
}

func Create(r *web.Request) *web.Response {
	return inertia.Render("Admin/Officials/Form", inertia.Props{"official": nil})
}

func Store(r *web.Request) *web.Response {
	input, err := r.Validate[OfficialForm]()
	if err != nil {
		return web.Fail(err)
	}

	photo, err := actions.ReplaceFile(r, storage.Use("public"), nil, input.Photo, "officials", false)
	if err != nil {
		return web.Fail(err)
	}

	official := models.Official{
		Name: input.Name, Position: input.Position, NIP: input.NIP, PhotoPath: photo,
		Education: input.Education, Career: input.Career, Trainings: input.Trainings, Sort: input.Sort,
	}
	if err := model.Create(r, &official); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", "Profil pejabat disimpan.")

	return web.Redirect("/admin/pimpinan")
}

func Edit(r *web.Request) *web.Response {
	official, err := model.FromRoute[models.Official](r, "official")
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Admin/Officials/Form", inertia.Props{"official": official})
}

func Update(r *web.Request) *web.Response {
	official, err := model.FromRoute[models.Official](r, "official")
	if err != nil {
		return web.Fail(err)
	}

	input, err := r.Validate[OfficialForm]()
	if err != nil {
		return web.Fail(err)
	}

	photo, err := actions.ReplaceFile(r, storage.Use("public"), official.PhotoPath, input.Photo, "officials", input.RemovePhoto)
	if err != nil {
		return web.Fail(err)
	}

	if err := model.Update(r, &official, db.Values{
		"name": input.Name, "position": input.Position, "nip": input.NIP, "photo_path": photo,
		"education": input.Education, "career": input.Career, "trainings": input.Trainings, "sort": input.Sort,
	}); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", "Perubahan disimpan.")

	return web.Redirect("/admin/pimpinan")
}

func Destroy(r *web.Request) *web.Response {
	official, err := model.FromRoute[models.Official](r, "official")
	if err != nil {
		return web.Fail(err)
	}

	if err := model.Delete(r, &official); err != nil {
		return web.Fail(err)
	}
	if err := actions.DeleteFile(r, storage.Use("public"), official.PhotoPath); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", "Profil pejabat dihapus.")

	return web.Redirect("/admin/pimpinan")
}
