package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func createPagesTable(ctx context.Context) error {
	return schema.Create(ctx, "pages", func(table *schema.Blueprint) {
		table.ID()
		table.String("slug").Length(80).Unique()
		table.String("title")
		table.Text("summary").Nullable()
		table.Text("body")
		table.Timestamps()
	})
}
