package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func createOfficialsTable(ctx context.Context) error {
	return schema.Create(ctx, "officials", func(table *schema.Blueprint) {
		table.ID()
		table.String("name")
		table.String("position")
		table.String("nip").Length(32).Nullable()
		table.String("photo_path").Nullable()
		table.Text("education").Nullable()
		table.Text("career").Nullable()
		table.Text("trainings").Nullable()
		table.Integer("sort").Default(0)
		table.Timestamps()
	})
}
