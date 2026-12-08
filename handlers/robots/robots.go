package robots

import (
	"go.laravel.com/urls"
	"go.laravel.com/web"
)

func Show(r *web.Request) *web.Response {
	body := "User-agent: *\nDisallow: /admin\nDisallow: /cari\n\nSitemap: " + urls.To(r, "/sitemap.xml") + "\n"

	return web.Text(body)
}
