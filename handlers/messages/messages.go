package messages

import (
	"go.laravel.com/head"
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"

	"app/models"
	"app/rules"
)

type NewMessage struct {
	Name    string  `json:"name"`
	Email   string  `json:"email" transform:"lowercase"`
	Phone   *string `json:"phone"`
	Subject string  `json:"subject"`
	Body    string  `json:"body"`
	Website string  `json:"website"`
}

func (f *NewMessage) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Name, rules.Required, rules.Max(120)).Label("nama"),
		rule.Field(&f.Email, rules.Required, rules.Email, rules.Max(160)).Label("email"),
		rule.Field(&f.Phone, rules.Max(20)).Label("nomor telepon"),
		rule.Field(&f.Subject, rules.Required, rules.Max(160)).Label("perihal"),
		rule.Field(&f.Body, rules.Required, rules.Min(10), rules.Max(3000)).Label("pesan"),
	)
}

func Create(r *web.Request) *web.Response {
	head.Merge(r, head.Head{Title: "Kontak", Description: "Alamat, telepon, email, dan jam layanan Diskominfosan Kabupaten Way Kanan."})

	return inertia.Render("Contact")
}

func Store(r *web.Request) *web.Response {
	form, err := r.Validate[NewMessage]()
	if err != nil {
		return web.Fail(err)
	}

	// The hidden "website" field is a honeypot: people never see it, form bots fill it in...
	if form.Website == "" {
		message := models.Message{Name: form.Name, Email: form.Email, Phone: form.Phone, Subject: form.Subject, Body: form.Body}
		if err := model.Create(r, &message); err != nil {
			return web.Fail(err)
		}
	}

	inertia.Flash(r, "toast", "Pesan Anda sudah kami terima. Balasan dikirim ke email Anda dalam 1–3 hari kerja.")

	return web.Redirect("/kontak")
}
