package migrations

import "go.laravel.com/db"

var All = []db.Migration{
	{Name: "0001_01_01_000000_create_users_table", Run: createUsersTable},
	{Name: "0001_01_01_000001_create_cache_table", Run: createCacheTable},
	{Name: "0001_01_01_000002_create_jobs_table", Run: createJobsTable},
	{Name: "2026_12_08_000001_create_settings_table", Run: createSettingsTable},
	{Name: "2026_12_08_000002_create_categories_table", Run: createCategoriesTable},
	{Name: "2026_12_08_000003_create_posts_table", Run: createPostsTable},
	{Name: "2026_12_08_000004_create_documents_table", Run: createDocumentsTable},
	{Name: "2026_12_08_000005_create_gallery_items_table", Run: createGalleryItemsTable},
	{Name: "2026_12_08_000006_create_awards_table", Run: createAwardsTable},
	{Name: "2026_12_08_000007_create_officials_table", Run: createOfficialsTable},
	{Name: "2026_12_08_000008_create_pages_table", Run: createPagesTable},
	{Name: "2026_12_08_000009_create_messages_table", Run: createMessagesTable},
	{Name: "2026_12_08_000010_create_information_requests_table", Run: createInformationRequestsTable},
}
