package feature_test

import (
	"fmt"
	"net/url"
	"testing"
	"time"

	"go.laravel.com/db"
	"go.laravel.com/laraveltest"
	"go.laravel.com/model"
	"go.laravel.com/webtest"

	"app/database/factories"
	"app/models"
	"app/tests"
)

func TestGuestsAreSentToTheLoginPage(t *testing.T) {
	client := tests.New(t)

	for _, path := range []string{"/admin", "/admin/berita", "/admin/permohonan", "/admin/pengaturan"} {
		client.WithoutRedirects().Get(path).AssertRedirect("/admin/masuk")
	}
}

func TestEditorsCanLogIn(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)

	client.Post("/admin/masuk", url.Values{"email": {user.Email}, "password": {"password"}}).
		AssertRedirect("/admin").
		AssertInertia("Admin/Dashboard")
}

func TestAWrongPasswordIsRejected(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)

	client.Post("/admin/masuk", url.Values{"email": {user.Email}, "password": {"salah-sandi"}}).
		AssertInvalidMessage("email", "tidak cocok")
}

func TestEditorsCanPublishNews(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)
	category := client.Create(factories.Category)

	client.ActingAs(&user).
		Post("/admin/berita", url.Values{
			"title":       {"Diskominfosan Gelar Pelatihan Keamanan Siber"},
			"category_id": {fmt.Sprint(category.ID)},
			"body":        {"Pelatihan diikuti operator dari 14 kecamatan."},
			"status":      {"published"},
		}).
		AssertRedirect("/admin/berita")

	client.AssertDatabaseHas("posts", db.Values{
		"slug":    "diskominfosan-gelar-pelatihan-keamanan-siber",
		"status":  string(models.PostPublished),
		"user_id": user.ID,
	})
	client.Get("/berita/diskominfosan-gelar-pelatihan-keamanan-siber").AssertOK()
}

func TestASlugCannotBeReused(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)
	existing := client.Create(factories.Post)

	client.ActingAs(&user).
		Post("/admin/berita", url.Values{
			"title":       {"Judul lain"},
			"slug":        {existing.Slug},
			"category_id": {fmt.Sprint(existing.CategoryID)},
			"body":        {"Isi."},
			"status":      {"draft"},
		}).
		AssertInvalidMessage("slug", "sudah dipakai")
}

func TestEditorsCanUploadADocumentThatVisitorsCanDownload(t *testing.T) {
	client := tests.New(t, laraveltest.FakeDisk("documents"))
	user := client.Create(factories.User)
	pdf := []byte("%PDF-1.4\n1 0 obj << /Type /Catalog >> endobj\ntrailer << /Root 1 0 R >>\n%%EOF\n")

	client.ActingAs(&user).
		Upload("/admin/dokumen", url.Values{
			"title": {"LKjIP 2025"},
			"kind":  {"sakip"},
			"year":  {"2025"},
		}, webtest.File{Field: "file", Name: "lkjip.pdf", Content: pdf}).
		AssertRedirect("/admin/dokumen")

	client.AssertDatabaseHas("documents", db.Values{"title": "LKjIP 2025", "file_type": "pdf"})

	document, err := modelFirstDocument(client)
	if err != nil {
		t.Fatal(err)
	}
	client.Disk("documents").AssertExists(document.FilePath)

	client.Get(fmt.Sprintf("/dokumen/%d/unduh", document.ID)).
		AssertOK().
		AssertDownload("LKjIP 2025.pdf")
	client.Get("/sakip").AssertOK().AssertProp("documents.0.title", "LKjIP 2025")
}

func TestADocumentMustBeAnAllowedFileType(t *testing.T) {
	client := tests.New(t, laraveltest.FakeDisk("documents"))
	user := client.Create(factories.User)

	client.ActingAs(&user).
		Upload("/admin/dokumen", url.Values{"title": {"Skrip"}, "kind": {"lainnya"}, "year": {"2025"}},
			webtest.File{Field: "file", Name: "skrip.exe", Content: []byte("MZ\x90\x00binary")}).
		AssertInvalid("file")

	client.AssertDatabaseCount("documents", 0)
}

func TestClosingARequestNeedsAnAnswer(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)
	request := client.Create(factories.InformationRequest)
	path := fmt.Sprintf("/admin/permohonan/%d", request.ID)

	client.ActingAs(&user).
		Put(path, url.Values{"status": {"selesai"}}).
		AssertInvalid("response")

	client.ActingAs(&user).
		Put(path, url.Values{"status": {"selesai"}, "response": {"Dokumen terlampir di email."}}).
		AssertRedirect(path)

	client.AssertDatabaseHas("information_requests", db.Values{"id": request.ID, "status": "selesai"})
}

// The admin forms submit through Inertia, which sends JSON with typed values rather than form text.
func TestTheNewsEditorAcceptsInertiaJSON(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)
	post := client.Create(factories.Post)

	client.ActingAs(&user).
		PutJSON(fmt.Sprintf("/admin/berita/%d", post.ID), map[string]any{
			"title":        "Judul yang diperbarui",
			"slug":         post.Slug,
			"category_id":  post.CategoryID,
			"body":         "Isi baru.",
			"status":       "published",
			"published_at": "2026-12-01T09:30",
			"remove_cover": false,
		}).
		AssertRedirect("/admin/berita")

	client.AssertDatabaseHas("posts", db.Values{"id": post.ID, "title": "Judul yang diperbarui", "status": "published"})

	updated, err := model.Find[models.Post](client.Context(), post.ID)
	if err != nil {
		t.Fatal(err)
	}
	if got := updated.PublishedAt.UTC().Format(time.RFC3339); got != "2026-12-01T02:30:00Z" {
		t.Fatalf("published_at = %s, want 09.30 WIB stored as 02.30 UTC", got)
	}
}

func TestSettingsCanBeUpdated(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)

	client.ActingAs(&user).
		PutJSON("/admin/pengaturan", map[string]any{
			"name":       "Dinas Komunikasi, Informatika dan Persandian",
			"short_name": "Diskominfosan",
			"region":     "Kabupaten Way Kanan",
			"address":    "Jl. Jenderal Sudirman",
			"email":      "diskominfo@waykanankab.go.id",
			"whatsapp":   "0812",
		}).
		AssertInvalidMessage("whatsapp", "awalan 62")

	client.ActingAs(&user).
		PutJSON("/admin/pengaturan", map[string]any{
			"name":       "Dinas Komunikasi, Informatika dan Persandian",
			"short_name": "Diskominfosan",
			"region":     "Kabupaten Way Kanan",
			"address":    "Jl. Jenderal Sudirman",
			"email":      "diskominfo@waykanankab.go.id",
			"hours":      "Senin–Kamis 07.30–16.00 WIB",
		}).
		AssertRedirect("/admin/pengaturan")

	client.Get("/kontak").AssertProp("site.hours", "Senin–Kamis 07.30–16.00 WIB")
}
