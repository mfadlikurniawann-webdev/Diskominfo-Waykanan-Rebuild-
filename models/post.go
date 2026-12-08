package models

import (
	"context"
	"fmt"
	"time"

	"go.laravel.com/model"
	"go.laravel.com/str"

	"app/support/markdown"
)

type Category struct {
	ID        int64     `json:"id"`
	Name      string    `json:"name"`
	Slug      string    `json:"slug"`
	CreatedAt time.Time `json:"created_at"`
	UpdatedAt time.Time `json:"updated_at"`
}

type PostStatus string

const (
	PostDraft     PostStatus = "draft"
	PostPublished PostStatus = "published"
)

type Post struct {
	ID           int64      `json:"id"`
	CategoryID   int64      `json:"category_id"`
	UserID       *int64     `json:"user_id"`
	Title        string     `json:"title"`
	Slug         string     `json:"slug"`
	Excerpt      *string    `json:"excerpt"`
	Body         string     `json:"body"`
	CoverPath    *string    `json:"cover_path"`
	CoverCaption *string    `json:"cover_caption"`
	Status       PostStatus `json:"status" db:",default"`
	PublishedAt  *time.Time `json:"published_at"`
	CreatedAt    time.Time  `json:"created_at"`
	UpdatedAt    time.Time  `json:"updated_at"`

	Category *Category `json:"category,omitzero" model:"belongs_to"`
	User     *User     `json:"user,omitzero" model:"belongs_to"`
}

// Published keeps drafts and posts scheduled for later out of public pages.
func Published(now time.Time) func(*model.Builder[Post]) *model.Builder[Post] {
	return func(q *model.Builder[Post]) *model.Builder[Post] {
		return q.WhereEq("status", PostPublished).WhereNotNull("published_at").WhereLe("published_at", now)
	}
}

func (p *Post) Creating(ctx context.Context) error {
	if p.Slug == "" {
		slug, err := uniquePostSlug(ctx, p.Title)
		if err != nil {
			return err
		}
		p.Slug = slug
	}

	return nil
}

// Summary falls back to the opening of the body so lists never show an empty teaser.
func (p Post) Summary() string {
	if p.Excerpt != nil && *p.Excerpt != "" {
		return *p.Excerpt
	}

	return str.Words(markdown.Plain(p.Body), 32)
}

func uniquePostSlug(ctx context.Context, title string) (string, error) {
	base := str.Slug(str.ASCII(title))
	if base == "" {
		base = "berita"
	}
	if len(base) > 180 {
		base = base[:180]
	}

	slug := base
	for i := 2; ; i++ {
		taken, err := model.Query[Post]().WhereEq("slug", slug).Exists(ctx)
		if err != nil {
			return "", err
		}
		if !taken {
			return slug, nil
		}
		slug = fmt.Sprintf("%s-%d", base, i)
	}
}

// PostCard is what lists need from a post, without shipping the full body to the browser.
type PostCard struct {
	ID          int64      `json:"id"`
	Title       string     `json:"title"`
	Slug        string     `json:"slug"`
	Summary     string     `json:"summary"`
	CoverPath   *string    `json:"cover_path"`
	PublishedAt *time.Time `json:"published_at"`
	Category    *Category  `json:"category"`
}

func (p Post) Card() PostCard {
	return PostCard{
		ID:          p.ID,
		Title:       p.Title,
		Slug:        p.Slug,
		Summary:     p.Summary(),
		CoverPath:   p.CoverPath,
		PublishedAt: p.PublishedAt,
		Category:    p.Category,
	}
}

func Cards(posts []Post) []PostCard {
	cards := make([]PostCard, len(posts))
	for i, post := range posts {
		cards[i] = post.Card()
	}

	return cards
}
