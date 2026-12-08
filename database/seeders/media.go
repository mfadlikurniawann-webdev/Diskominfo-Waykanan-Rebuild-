package seeders

import (
	"context"
	"embed"
	"path"

	"go.laravel.com/storage"
)

// Photos taken from the old site, so a fresh install shows the agency's own pictures.
//
//go:embed media/*.jpg
var media embed.FS

// storeMedia copies an embedded photo to the public disk and returns its storage path.
func storeMedia(ctx context.Context, name, directory string) (*string, error) {
	contents, err := media.ReadFile("media/" + name)
	if err != nil {
		return nil, err
	}

	target := path.Join(directory, "seed-"+name)
	if err := storage.Use("public").Put(ctx, target, contents); err != nil {
		return nil, err
	}

	return &target, nil
}
