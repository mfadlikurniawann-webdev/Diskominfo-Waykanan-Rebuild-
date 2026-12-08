package documentfiles

import (
	"go.laravel.com/model"
	"go.laravel.com/storage"
	"go.laravel.com/web"

	"app/models"
)

func Show(r *web.Request) *web.Response {
	document, err := model.FromRoute[models.Document](r, "document")
	if err != nil {
		return web.Fail(err)
	}

	return web.DiskDownload(storage.Use("documents"), document.FilePath, document.DownloadName())
}
