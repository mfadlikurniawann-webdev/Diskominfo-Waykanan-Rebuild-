package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func createMessagesTable(ctx context.Context) error {
	return schema.Create(ctx, "messages", func(table *schema.Blueprint) {
		table.ID()
		table.String("name")
		table.String("email")
		table.String("phone").Length(32).Nullable()
		table.String("subject")
		table.Text("body")
		table.Timestamp("read_at").Nullable()
		table.Timestamps()
	})
}
