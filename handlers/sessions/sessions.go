package sessions

import (
	"errors"
	"net/http"

	"go.laravel.com/auth"
	"go.laravel.com/head"
	"go.laravel.com/inertia"
	"go.laravel.com/rate"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"

	"app/rules"
)

type Login struct {
	Email    string `json:"email" transform:"lowercase"`
	Password string `json:"password"`
	Remember bool   `json:"remember"`
}

func (f *Login) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Email, rules.Required, rules.Email).Label("email"),
		rule.Field(&f.Password, rules.Required).Label("kata sandi"),
	)
}

func Create(r *web.Request) *web.Response {
	head.Merge(r, head.Head{Title: "Masuk Admin"})

	return inertia.Render("Admin/Login")
}

func Store(r *web.Request) *web.Response {
	form, err := r.Validate[Login]()
	if err != nil {
		return web.Fail(err)
	}

	limit := rate.PerMinute(5)
	key := "login:" + form.Email + "|" + r.IP()

	if _, err := rate.Check(r, key, limit); err != nil {
		if tooMany, ok := errors.AsType[*rate.TooManyAttemptsError](err); ok {
			return web.Fail(tooMany.On("email", "Terlalu banyak percobaan masuk. Coba lagi dalam satu menit."))
		}

		return web.Fail(err)
	}

	if err := auth.Attempt(r, form.Email, form.Password, form.Remember); err != nil {
		if web.StatusOf(err) != http.StatusUnprocessableEntity {
			return web.Fail(err)
		}
		_ = rate.Hit(r, key, limit)

		return web.Invalid("email", "Email atau kata sandi tidak cocok.")
	}

	_ = rate.Clear(r, key)

	return auth.RedirectIntendedRoute("dashboard")
}

func Destroy(r *web.Request) *web.Response {
	if err := auth.Logout(r); err != nil {
		return web.Fail(err)
	}

	inertia.ClearHistory(r)

	return web.Redirect("/admin/masuk")
}
