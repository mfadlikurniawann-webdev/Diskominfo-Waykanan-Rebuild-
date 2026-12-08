package adminsettings

import (
	"go.laravel.com/inertia"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"

	"app/models"
	"app/rules"
)

type SiteForm models.Site

func (f *SiteForm) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Name, rules.Required, rules.Max(160)).Label("nama dinas"),
		rule.Field(&f.ShortName, rules.Required, rules.Max(40)).Label("singkatan"),
		rule.Field(&f.Region, rules.Required, rules.Max(80)).Label("wilayah"),
		rule.Field(&f.Tagline, rules.Max(200)).Label("deskripsi singkat"),
		rule.Field(&f.Address, rules.Required, rules.Max(300)).Label("alamat"),
		rule.Field(&f.Phone, rules.Max(30)).Label("telepon"),
		rule.Field(&f.WhatsApp, rules.Regex(`^62[0-9]{8,13}$`, "Tulis nomor WhatsApp dengan awalan 62, tanpa spasi. Contoh: 6281234567890.")).Label("WhatsApp"),
		rule.Field(&f.Email, rules.Required, rules.Email).Label("email"),
		rule.Field(&f.Hours, rules.Max(200)).Label("jam layanan"),
		rule.Field(&f.MapsURL, rules.URL).Label("tautan peta"),
		rule.Field(&f.Instagram, rules.URL).Label("Instagram"),
		rule.Field(&f.Facebook, rules.URL).Label("Facebook"),
		rule.Field(&f.YouTube, rules.URL).Label("YouTube"),
		rule.Field(&f.X, rules.URL).Label("X"),
		rule.Field(&f.SurveyURL, rules.URL).Label("tautan survei kepuasan"),
		rule.Field(&f.LaporURL, rules.URL).Label("tautan SP4N-LAPOR!"),
	)
}

func Edit(r *web.Request) *web.Response {
	return inertia.Render("Admin/Settings")
}

func Update(r *web.Request) *web.Response {
	input, err := r.Validate[SiteForm]()
	if err != nil {
		return web.Fail(err)
	}

	if err := models.SaveSite(r, models.Site(input)); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", "Pengaturan disimpan.")

	return web.Redirect("/admin/pengaturan")
}
