package bootstrap

import (
	"net/http"

	laravel "go.laravel.com"
	"go.laravel.com/auth"
	"go.laravel.com/config"
	"go.laravel.com/db"
	"go.laravel.com/db/postgres"
	"go.laravel.com/db/sqlite"
	"go.laravel.com/head"
	"go.laravel.com/inertia"
	"go.laravel.com/web"

	"app/commands"
	"app/database/migrations"
	"app/database/schema"
	"app/database/seeders"
	"app/jobs"
	"app/listeners"
	"app/models"
	"app/resources"
	"app/routes"
	"app/services"
)

func Options() laravel.Options {
	return laravel.Options{
		Routes: laravel.Routes{
			Web:      routes.Web,
			API:      routes.API,
			Channels: routes.Channels,
			Health:   "/up",
		},
		Middleware: func(m *laravel.Middleware, cfg *config.Config) {
			m.Web.Append(auth.Session[models.User]{})

			m.Web.Append(inertia.Middleware{
				Share:          share,
				ErrorPage:      "Error",
				EncryptHistory: true,
			})
		},
		Configure: configure,
		Errors:    web.Errors{Respond: finishError},
		Head: head.Config{
			Defaults: head.Head{
				Description: "Informasi resmi, layanan informasi publik (PPID), dan dokumen Dinas Komunikasi, Informatika dan Persandian Kabupaten Way Kanan.",
				Canonical:   head.CurrentURL("page", "kategori", "jenis", "tahun"),
				Type:        "website",
				ThemeColors: []head.ThemeColor{{Color: "#006db1"}},
				Images:      []head.Image{{URL: "/images/logo-512.png", Alt: "Logo Kabupaten Way Kanan", Width: 512, Height: 512}},
				Feeds:       []head.Feed{{Href: "/berita/feed.xml", Type: "application/rss+xml", Title: "Berita Diskominfosan Way Kanan"}},
				Meta:        map[string]string{"og:locale": "id_ID"},
			},
			Errors: func(status int) head.Head {
				if status == http.StatusNotFound {
					return head.Head{Robots: "noindex, follow", Description: "Halaman yang Anda cari tidak ditemukan."}
				}

				return head.Head{Robots: "noindex, follow"}
			},
		},
		Views: resources.Views,

		Drivers:    []db.Driver{sqlite.Driver, postgres.Driver},
		Migrations: migrations.All,
		Schema:     schema.Dumps,
		Seeders:    seeders.All,

		Commands:  commands.All,
		Schedule:  commands.Schedule,
		Listeners: listeners.All,
		Jobs:      jobs.All,

		Services: laravel.BuildServices(services.New),
	}
}

// Documents stay off the public disk so downloads go through a handler
// that serves them under their human-readable title.
func configure(cfg *config.Config, env *config.Env) {
	cfg.Filesystems.Disks["documents"] = config.LocalDisk{Root: "storage/app/documents"}
}

func share(r *web.Request) (inertia.Props, error) {
	site, err := models.LoadSite(r)
	if err != nil {
		return nil, err
	}

	head.Merge(r, head.Head{SiteName: site.ShortName + " " + site.Region})

	var user any
	if current := models.CurrentUser(r); current != nil {
		user = map[string]any{"id": current.ID, "name": current.Name, "email": current.Email}
	}

	return inertia.Props{
		"site":      site,
		"auth.user": user,
		"status":    r.Session().Get("status"),
	}, nil
}

func finishError(r *web.Request, res *web.Response, err error) *web.Response {
	if res.Status == 419 && r.Header.Get("X-Inertia") != "" {
		return web.Back().
			WithStatus(http.StatusSeeOther).
			With("status", "Halaman sudah kedaluwarsa. Silakan kirim ulang formulir.")
	}

	return res
}
