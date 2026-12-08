package factories

import (
	"go.laravel.com/factory"

	"app/models"
)

var Category = factory.New(func(fake *factory.Faker) models.Category {
	slug := fake.Unique().Slug()
	return models.Category{Name: slug, Slug: slug}
})

// Post makes a draft post in a category of its own.
var Post = factory.New(func(fake *factory.Faker) models.Post {
	return models.Post{
		Title:  fake.Sentence(),
		Body:   fake.Paragraphs(3),
		Status: models.PostDraft,
	}
}).For("category", Category)

func Published(fake *factory.Faker, post *models.Post) {
	post.Status = models.PostPublished
	post.PublishedAt = new(fake.Now().AddDate(0, 0, -1))
}

func Scheduled(fake *factory.Faker, post *models.Post) {
	post.Status = models.PostPublished
	post.PublishedAt = new(fake.Now().AddDate(0, 0, 3))
}

var Document = factory.New(func(fake *factory.Faker) models.Document {
	return models.Document{
		Title:    fake.Sentence(),
		Kind:     models.DocumentBerkala,
		Year:     int64(fake.Now().Year()),
		FilePath: "2026/" + fake.Unique().Slug() + ".pdf",
		FileType: "pdf",
		FileSize: 2048,
	}
})

var InformationRequest = factory.New(func(fake *factory.Faker) models.InformationRequest {
	return models.InformationRequest{
		Name:     fake.Name(),
		Email:    fake.Unique().Email(),
		Phone:    "081234567890",
		Address:  fake.StreetAddress(),
		Details:  fake.Sentence(),
		Purpose:  fake.Sentence(),
		Format:   "salinan_digital",
		Delivery: "email",
	}
})
