package seeders

import (
	"context"
	"errors"
	"os"

	"go.laravel.com/db"
	"go.laravel.com/hash"
	"go.laravel.com/model"

	"app/models"
)

// admin creates the first editor account from ADMIN_EMAIL and ADMIN_PASSWORD,
// so no default password ever ships with the code.
func admin(ctx context.Context) error {
	email := os.Getenv("ADMIN_EMAIL")
	password := os.Getenv("ADMIN_PASSWORD")
	if email == "" || len(password) < 12 {
		return errors.New("set ADMIN_EMAIL and ADMIN_PASSWORD (min. 12 characters) in .env before seeding")
	}

	hashed, err := hash.Make(ctx, password)
	if err != nil {
		return err
	}

	_, _, err = model.UpdateOrCreate[models.User](ctx,
		db.Values{"email": email},
		db.Values{"name": "Admin Website", "password": hashed},
	)

	return err
}
