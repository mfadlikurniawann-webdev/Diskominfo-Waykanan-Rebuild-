package actions

import (
	"context"

	"go.laravel.com/storage"
	"go.laravel.com/web"
)

// ReplaceFile stores a new upload on the disk and removes the file it replaces.
// With no upload and remove unset, the current path is kept.
func ReplaceFile(ctx context.Context, disk *storage.Disk, current *string, upload *web.Upload, directory string, remove bool) (*string, error) {
	if upload == nil && !remove {
		return current, nil
	}

	var next *string
	if upload != nil {
		path, err := upload.Store(ctx, disk, directory)
		if err != nil {
			return current, err
		}
		next = &path
	}

	if current != nil && *current != "" {
		if err := disk.Delete(ctx, *current); err != nil {
			return next, err
		}
	}

	return next, nil
}

func DeleteFile(ctx context.Context, disk *storage.Disk, path *string) error {
	if path == nil || *path == "" {
		return nil
	}

	return disk.Delete(ctx, *path)
}
