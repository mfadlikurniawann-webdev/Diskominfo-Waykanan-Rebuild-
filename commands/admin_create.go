package commands

import (
	"context"
	"errors"
	"net/mail"
	"strings"

	"go.laravel.com/console"
	"go.laravel.com/db"
	"go.laravel.com/hash"
	"go.laravel.com/model"

	"app/models"
)

// AdminCreate adds an editor account interactively, so passwords never land in shell history.
type AdminCreate struct{}

func (*AdminCreate) Name() string        { return "admin:create" }
func (*AdminCreate) Description() string { return "Create or reset an admin panel account" }

func (*AdminCreate) Run(ctx context.Context, c *console.Console) error {
	name, err := c.Ask(ctx, "Nama", console.Required())
	if err != nil {
		return err
	}

	email, err := c.Ask(ctx, "Email", console.Required(), console.Validate(func(answer string) error {
		if _, err := mail.ParseAddress(answer); err != nil {
			return errors.New("alamat email tidak valid")
		}
		return nil
	}))
	if err != nil {
		return err
	}

	password, err := c.Secret(ctx, "Kata sandi (min. 12 karakter)", console.Required(), console.Validate(func(answer string) error {
		if len(answer) < 12 {
			return errors.New("kata sandi minimal 12 karakter")
		}
		return nil
	}))
	if err != nil {
		return err
	}

	hashed, err := hash.Make(ctx, password)
	if err != nil {
		return err
	}

	_, created, err := model.UpdateOrCreate[models.User](ctx,
		db.Values{"email": strings.ToLower(strings.TrimSpace(email))},
		db.Values{"name": name, "password": hashed},
	)
	if err != nil {
		return err
	}

	if created {
		c.Successf("Akun %s dibuat.", email)
	} else {
		c.Successf("Kata sandi akun %s diperbarui.", email)
	}

	return nil
}
