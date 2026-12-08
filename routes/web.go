package routes

import (
	"net/http"

	"go.laravel.com/auth"
	"go.laravel.com/config"
	"go.laravel.com/head"
	"go.laravel.com/middleware"
	"go.laravel.com/routing"
	"go.laravel.com/web"

	"app/handlers/adminawards"
	"app/handlers/admindocuments"
	"app/handlers/admingallery"
	"app/handlers/adminmessages"
	"app/handlers/adminofficials"
	"app/handlers/adminpages"
	"app/handlers/adminposts"
	"app/handlers/adminrequests"
	"app/handlers/adminsettings"
	"app/handlers/awards"
	"app/handlers/dashboard"
	"app/handlers/documentfiles"
	"app/handlers/documents"
	"app/handlers/gallery"
	"app/handlers/home"
	"app/handlers/informationrequests"
	"app/handlers/messages"
	"app/handlers/newsfeed"
	"app/handlers/officials"
	"app/handlers/pages"
	"app/handlers/posts"
	"app/handlers/ppid"
	"app/handlers/requeststatuses"
	"app/handlers/robots"
	"app/handlers/sakip"
	"app/handlers/search"
	"app/handlers/sessions"
	"app/handlers/sitemap"
)

func Web(route *routing.Router, cfg *config.Config) {
	public(route)
	admin(route)

	route.Fallback(func(*web.Request) *web.Response {
		return web.Abort(http.StatusNotFound)
	})
}

func public(route *routing.Router) {
	route.Get("/", home.Show).Name("home")

	route.Get("/berita", posts.Index).Name("posts.index")
	route.Get("/berita/feed.xml", newsfeed.Show).Name("posts.feed")
	route.Get("/berita/{post}", posts.Show).Name("posts.show")

	route.Get("/profil", func(*web.Request) *web.Response { return web.Redirect("/profil/tentang") })
	route.Get("/profil/pimpinan", officials.Index).Name("officials.index")
	route.Get("/profil/penghargaan", awards.Index).Name("awards.index")
	route.Get("/profil/{page}", pages.Show).Name("pages.show")

	route.Get("/dokumen", documents.Index).Name("documents.index")
	route.Get("/dokumen/{document}/unduh", documentfiles.Show).Name("documents.download")
	route.Get("/sakip", sakip.Index).Name("sakip.index")

	route.Get("/ppid", ppid.Index).Name("ppid.index")
	route.Get("/ppid/permohonan", informationrequests.Create).Name("ppid.requests.create")
	route.Post("/ppid/permohonan", informationrequests.Store).
		Middleware(middleware.ThrottlePerHour(10).WithBucket("ppid-requests")).
		Name("ppid.requests.store")
	route.Get("/ppid/status", requeststatuses.Index).
		Middleware(middleware.ThrottlePerMinute(20).WithBucket("ppid-status")).
		Name("ppid.status")

	route.Get("/galeri", gallery.Index).Name("gallery.index")

	route.Get("/kontak", messages.Create).Name("contact")
	route.Post("/kontak", messages.Store).
		Middleware(middleware.ThrottlePerHour(10).WithBucket("contact")).
		Name("contact.store")

	route.Get("/cari", search.Index).Name("search")
	route.Get("/sitemap.xml", sitemap.Show).Name("sitemap")
	route.Get("/robots.txt", robots.Show).Name("robots")
}

func admin(route *routing.Router) {
	area := route.Prefix("/admin").WithHead(head.Head{Robots: "noindex, nofollow", TitleTemplate: "%s · Admin"})

	area.Middleware(auth.RedirectIfAuthenticated{}).Group(func(route *routing.Router) {
		route.Get("/masuk", sessions.Create).Name("login")
		route.Post("/masuk", sessions.Store)
	})

	area.Middleware(auth.Authenticate{}).Group(func(route *routing.Router) {
		route.Get("/", dashboard.Show).Name("dashboard")
		route.Post("/keluar", sessions.Destroy).Name("logout")

		route.Resource("berita", routing.Resource{
			Index: adminposts.Index, Create: adminposts.Create, Store: adminposts.Store,
			Edit: adminposts.Edit, Update: adminposts.Update, Destroy: adminposts.Destroy,
			Parameter: "post",
		})

		route.Limits(web.Limits{Uploads: 24 << 20}).Resource("dokumen", routing.Resource{
			Index: admindocuments.Index, Create: admindocuments.Create, Store: admindocuments.Store,
			Edit: admindocuments.Edit, Update: admindocuments.Update, Destroy: admindocuments.Destroy,
			Parameter: "document",
		})

		route.Resource("galeri", routing.Resource{
			Index: admingallery.Index, Create: admingallery.Create, Store: admingallery.Store,
			Edit: admingallery.Edit, Update: admingallery.Update, Destroy: admingallery.Destroy,
			Parameter: "item",
		})

		route.Resource("penghargaan", routing.Resource{
			Index: adminawards.Index, Create: adminawards.Create, Store: adminawards.Store,
			Edit: adminawards.Edit, Update: adminawards.Update, Destroy: adminawards.Destroy,
			Parameter: "award",
		})

		route.Resource("pimpinan", routing.Resource{
			Index: adminofficials.Index, Create: adminofficials.Create, Store: adminofficials.Store,
			Edit: adminofficials.Edit, Update: adminofficials.Update, Destroy: adminofficials.Destroy,
			Parameter: "official",
		})

		route.Resource("halaman", routing.Resource{
			Index: adminpages.Index, Edit: adminpages.Edit, Update: adminpages.Update,
			Parameter: "page",
		})

		route.Get("/pengaturan", adminsettings.Edit).Name("settings.edit")
		route.Put("/pengaturan", adminsettings.Update).Name("settings.update")

		route.Resource("pesan", routing.Resource{
			Index: adminmessages.Index, Show: adminmessages.Show, Destroy: adminmessages.Destroy,
			Parameter: "message",
		})

		route.Resource("permohonan", routing.Resource{
			Index: adminrequests.Index, Show: adminrequests.Show, Update: adminrequests.Update,
			Parameter: "request",
		})
	})
}
