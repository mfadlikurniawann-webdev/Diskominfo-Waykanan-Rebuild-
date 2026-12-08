package informationrequests

import (
	"go.laravel.com/head"
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/web"

	"app/models"
	"app/rules"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
)

var (
	Formats    = []string{"melihat", "salinan_cetak", "salinan_digital"}
	Deliveries = []string{"ambil_langsung", "email", "pos"}
)

type NewRequest struct {
	Name       string  `json:"name"`
	Email      string  `json:"email" transform:"lowercase"`
	Phone      string  `json:"phone"`
	Address    string  `json:"address"`
	Occupation *string `json:"occupation"`
	Details    string  `json:"details"`
	Purpose    string  `json:"purpose"`
	Format     string  `json:"format"`
	Delivery   string  `json:"delivery"`
	Agreement  bool    `json:"agreement"`
}

func (f *NewRequest) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Name, rules.Required, rules.Max(120)).Label("nama lengkap"),
		rule.Field(&f.Email, rules.Required, rules.Email, rules.Max(160)).Label("email"),
		rule.Field(&f.Phone, rules.Required, rules.Regex(`^[0-9+()\s-]{8,20}$`, "Nomor telepon hanya boleh berisi angka, spasi, +, atau -.")).Label("nomor telepon"),
		rule.Field(&f.Address, rules.Required, rules.Max(500)).Label("alamat"),
		rule.Field(&f.Occupation, rules.Max(120)).Label("pekerjaan"),
		rule.Field(&f.Details, rules.Required, rules.Min(20), rules.Max(3000)).Label("rincian informasi"),
		rule.Field(&f.Purpose, rules.Required, rules.Min(10), rules.Max(1000)).Label("tujuan penggunaan"),
		rule.Field(&f.Format, rules.Required, rules.In(Formats...)).Label("cara memperoleh"),
		rule.Field(&f.Delivery, rules.Required, rules.In(Deliveries...)).Label("cara pengiriman"),
		rule.Field(&f.Agreement, rule.Accepted.Message("Anda perlu menyetujui pernyataan ini.")).Label("pernyataan"),
	)
}

func Create(r *web.Request) *web.Response {
	head.Merge(r, head.Head{
		Title:       "Ajukan Permohonan Informasi",
		Description: "Formulir permohonan informasi publik PPID Diskominfosan Kabupaten Way Kanan.",
	})

	return inertia.Render("Ppid/RequestCreate", inertia.Props{"response_days": models.ResponseDays})
}

func Store(r *web.Request) *web.Response {
	form, err := r.Validate[NewRequest]()
	if err != nil {
		return web.Fail(err)
	}

	request := models.InformationRequest{
		Name:       form.Name,
		Email:      form.Email,
		Phone:      form.Phone,
		Address:    form.Address,
		Occupation: form.Occupation,
		Details:    form.Details,
		Purpose:    form.Purpose,
		Format:     form.Format,
		Delivery:   form.Delivery,
	}
	if err := model.Create(r, &request); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "submitted", map[string]any{
		"ticket": request.Ticket,
		"email":  request.Email,
		"due_at": request.DueAt(),
	})

	return web.Redirect("/ppid/permohonan")
}
