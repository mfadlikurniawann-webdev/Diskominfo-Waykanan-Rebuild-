package models

import (
	"time"

	"go.laravel.com/date"
)

type GalleryKind string

const (
	GalleryPhoto GalleryKind = "foto"
	GalleryVideo GalleryKind = "video"
)

type GalleryItem struct {
	ID        int64       `json:"id"`
	Kind      GalleryKind `json:"kind"`
	Title     string      `json:"title"`
	Caption   *string     `json:"caption"`
	ImagePath *string     `json:"image_path"`
	AltText   *string     `json:"alt_text"`
	YouTubeID *string     `json:"youtube_id" db:"youtube_id"`
	TakenOn   *date.Date  `json:"taken_on"`
	CreatedAt time.Time   `json:"created_at"`
	UpdatedAt time.Time   `json:"updated_at"`
}
