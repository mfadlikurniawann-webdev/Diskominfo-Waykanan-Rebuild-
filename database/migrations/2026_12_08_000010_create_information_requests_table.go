package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func createInformationRequestsTable(ctx context.Context) error {
	return schema.Create(ctx, "information_requests", func(table *schema.Blueprint) {
		table.ID()
		table.String("ticket").Length(24).Unique()
		table.String("name")
		table.String("email")
		table.String("phone").Length(32)
		table.Text("address")
		table.String("occupation").Nullable()
		table.Text("details")
		table.Text("purpose")
		table.String("format").Length(24)
		table.String("delivery").Length(24)
		table.String("status").Length(16).Default("diterima")
		table.Text("response").Nullable()
		table.Timestamp("responded_at").Nullable()
		table.Timestamps()

		table.Index("status", "created_at")
	})
}
