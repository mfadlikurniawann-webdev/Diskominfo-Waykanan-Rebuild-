package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func createPostsTable(ctx context.Context) error {
	return schema.Create(ctx, "posts", func(table *schema.Blueprint) {
		table.ID()
		table.ForeignID("category_id").Constrained().RestrictOnDelete()
		table.ForeignID("user_id").Nullable().References("users").NullOnDelete()
		table.String("title")
		table.String("slug").Unique()
		table.Text("excerpt").Nullable()
		table.Text("body")
		table.String("cover_path").Nullable()
		table.String("cover_caption").Nullable()
		table.String("status").Length(16).Default("draft")
		table.Timestamp("published_at").Nullable()
		table.Timestamps()

		table.Index("status", "published_at")
	})
}
