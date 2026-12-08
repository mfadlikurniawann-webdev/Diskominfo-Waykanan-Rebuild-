package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func createAwardsTable(ctx context.Context) error {
	return schema.Create(ctx, "awards", func(table *schema.Blueprint) {
		table.ID()
		table.String("title")
		table.String("giver")
		table.Integer("year")
		table.Text("description").Nullable()
		table.Timestamps()
	})
}
