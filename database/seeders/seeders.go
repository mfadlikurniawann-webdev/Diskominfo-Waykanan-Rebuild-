package seeders

import laravel "go.laravel.com"

var All = []laravel.Seeder{
	{Name: "settings", Run: settings, WithoutEvents: true},
	{Name: "admin", Run: admin, WithoutEvents: true},
	{Name: "categories", Run: categories, WithoutEvents: true},
	{Name: "pages", Run: pages, WithoutEvents: true},
	{Name: "officials", Run: officials, WithoutEvents: true},
	{Name: "posts", Run: posts, WithoutEvents: true},
	{Name: "gallery", Run: gallery, WithoutEvents: true},
}
