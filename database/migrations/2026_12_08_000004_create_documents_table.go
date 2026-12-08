package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func createDocumentsTable(ctx context.Context) error {
	return schema.Create(ctx, "documents", func(table *schema.Blueprint) {
		table.ID()
		table.String("title")
		table.Text("description").Nullable()
		table.String("kind").Length(24)
		table.Integer("year")
		table.String("file_path")
		table.String("file_type").Length(16)
		table.BigInteger("file_size")
		table.Timestamps()

		table.Index("kind", "year")
	})
}
