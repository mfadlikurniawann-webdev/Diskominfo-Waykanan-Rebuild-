package sitemap

import (
	"encoding/xml"
	"time"

	"go.laravel.com/date"
	"go.laravel.com/model"
	"go.laravel.com/urls"
	"go.laravel.com/web"

	"app/models"
)

type urlset struct {
	XMLName xml.Name `xml:"urlset"`
	Xmlns   string   `xml:"xmlns,attr"`
	URLs    []entry  `xml:"url"`
}

type entry struct {
	Loc     string `xml:"loc"`
	LastMod string `xml:"lastmod,omitempty"`
}

var staticPaths = []string{
	"/", "/berita", "/profil/pimpinan", "/profil/penghargaan", "/dokumen", "/sakip",
	"/ppid", "/ppid/permohonan", "/galeri", "/kontak",
}

func Show(r *web.Request) *web.Response {
	posts, err := model.Query[models.Post]().Scope(models.Published(date.Now(r))).Latest("published_at").Get(r)
	if err != nil {
		return web.Fail(err)
	}

	set := urlset{Xmlns: "http://www.sitemaps.org/schemas/sitemap/0.9"}
	for _, path := range staticPaths {
		set.URLs = append(set.URLs, entry{Loc: urls.To(r, path)})
	}
	for _, slug := range models.ProfilePages {
		set.URLs = append(set.URLs, entry{Loc: urls.To(r, "/profil/"+slug)})
	}
	for _, post := range posts {
		set.URLs = append(set.URLs, entry{Loc: urls.To(r, "/berita/"+post.Slug), LastMod: post.UpdatedAt.Format(time.DateOnly)})
	}

	body, err := xml.MarshalIndent(set, "", "  ")
	if err != nil {
		return web.Fail(err)
	}

	return web.Text(xml.Header+string(body)).WithHeader("Content-Type", "application/xml; charset=utf-8")
}
