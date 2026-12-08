package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func createGalleryItemsTable(ctx context.Context) error {
	return schema.Create(ctx, "gallery_items", func(table *schema.Blueprint) {
		table.ID()
		table.String("kind").Length(8)
		table.String("title")
		table.Text("caption").Nullable()
		table.String("image_path").Nullable()
		table.String("alt_text").Nullable()
		table.String("youtube_id").Length(32).Nullable()
		table.Date("taken_on").Nullable()
		table.Timestamps()

		table.Index("kind", "taken_on")
	})
}
