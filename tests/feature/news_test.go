package feature_test

import (
	"testing"

	"app/database/factories"
	"app/models"
	"app/tests"
)

func TestTheHomePageListsPublishedNews(t *testing.T) {
	client := tests.New(t)
	post := client.Create(factories.Post.State(factories.Published))
	client.Create(factories.Post, func(p *models.Post) { p.Title = "Draf rahasia" })

	client.Get("/").
		AssertOK().
		AssertInertia("Home").
		AssertProp("latest.0.title", post.Title).
		AssertDontSee("Draf rahasia")
}

func TestPublishedNewsCanBeRead(t *testing.T) {
	client := tests.New(t)
	post := client.Create(factories.Post.State(factories.Published), func(p *models.Post) {
		p.Body = "## Latar belakang\n\nPelatihan **literasi digital** untuk aparatur kampung."
	})

	client.Get("/berita/"+post.Slug).
		AssertOK().
		AssertInertia("News/Show").
		AssertProp("post.title", post.Title).
		AssertProp("post.body_html", "<h2>Latar belakang</h2>\n<p>Pelatihan <strong>literasi digital</strong> untuk aparatur kampung.</p>\n")
}

func TestDraftsAndScheduledNewsStayHidden(t *testing.T) {
	client := tests.New(t)
	draft := client.Create(factories.Post)
	scheduled := client.Create(factories.Post.State(factories.Scheduled))

	client.Get("/berita/" + draft.Slug).AssertNotFound()
	client.Get("/berita/" + scheduled.Slug).AssertNotFound()
	client.Get("/berita").AssertOK().AssertInertia("News/Index").AssertProp("posts.total", 0)
}

func TestTheNewsFeedOnlyCarriesPublishedNews(t *testing.T) {
	client := tests.New(t)
	post := client.Create(factories.Post.State(factories.Published))
	draft := client.Create(factories.Post)

	client.Get("/berita/feed.xml").
		AssertOK().
		AssertHeaderContains("Content-Type", "xml").
		AssertSee(post.Title).
		AssertDontSee(draft.Title)
}

func TestSearchFindsNewsAndDocuments(t *testing.T) {
	client := tests.New(t)
	client.Create(factories.Post.State(factories.Published), func(p *models.Post) { p.Title = "Pelatihan literasi digital" })
	client.Create(factories.Document, func(d *models.Document) { d.Title = "Modul literasi digital 2026" })

	client.Get("/cari?q=literasi").
		AssertOK().
		AssertInertia("Search").
		AssertProp("posts.0.title", "Pelatihan literasi digital").
		AssertProp("documents.0.title", "Modul literasi digital 2026")
}
