package newsfeed

import (
	"encoding/xml"
	"time"

	"go.laravel.com/date"
	"go.laravel.com/model"
	"go.laravel.com/urls"
	"go.laravel.com/web"

	"app/models"
)

type rss struct {
	XMLName xml.Name `xml:"rss"`
	Version string   `xml:"version,attr"`
	Channel channel  `xml:"channel"`
}

type channel struct {
	Title       string `xml:"title"`
	Link        string `xml:"link"`
	Description string `xml:"description"`
	Language    string `xml:"language"`
	Items       []item `xml:"item"`
}

type item struct {
	Title       string `xml:"title"`
	Link        string `xml:"link"`
	GUID        string `xml:"guid"`
	Description string `xml:"description"`
	Category    string `xml:"category,omitempty"`
	PubDate     string `xml:"pubDate"`
}

func Show(r *web.Request) *web.Response {
	site, err := models.LoadSite(r)
	if err != nil {
		return web.Fail(err)
	}

	posts, err := model.Query[models.Post]().
		Scope(models.Published(date.Now(r))).
		With("category").
		Latest("published_at").
		Limit(30).
		Get(r)
	if err != nil {
		return web.Fail(err)
	}

	feed := rss{Version: "2.0", Channel: channel{
		Title:       "Berita " + site.ShortName + " " + site.Region,
		Link:        urls.To(r, "/berita"),
		Description: site.Tagline,
		Language:    "id",
	}}
	for _, post := range posts {
		link := urls.To(r, "/berita/"+post.Slug)
		entry := item{Title: post.Title, Link: link, GUID: link, Description: post.Summary(), PubDate: post.PublishedAt.Format(time.RFC1123Z)}
		if post.Category != nil {
			entry.Category = post.Category.Name
		}
		feed.Channel.Items = append(feed.Channel.Items, entry)
	}

	body, err := xml.MarshalIndent(feed, "", "  ")
	if err != nil {
		return web.Fail(err)
	}

	return web.Text(xml.Header+string(body)).WithHeader("Content-Type", "application/rss+xml; charset=utf-8")
}
