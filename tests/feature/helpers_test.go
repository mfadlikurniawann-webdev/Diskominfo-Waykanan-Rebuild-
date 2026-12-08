package feature_test

import (
	"go.laravel.com/laraveltest"
	"go.laravel.com/model"

	"app/models"
)

func modelFirstDocument(client *laraveltest.Client) (models.Document, error) {
	return model.Query[models.Document]().OrderByDesc("id").First(client.Context())
}
