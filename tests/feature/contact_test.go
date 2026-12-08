package feature_test

import (
	"net/url"
	"testing"
	"time"

	"go.laravel.com/db"

	"app/tests"
)

func mustDate(t *testing.T, value string) time.Time {
	t.Helper()
	parsed, err := time.Parse("2006-01-02", value)
	if err != nil {
		t.Fatal(err)
	}
	return parsed
}

func contactForm() url.Values {
	return url.Values{
		"name":    {"Budi Santoso"},
		"email":   {"budi@contoh.id"},
		"subject": {"Jadwal pelatihan"},
		"body":    {"Kapan pelatihan literasi digital berikutnya dibuka?"},
	}
}

func TestVisitorsCanSendAMessage(t *testing.T) {
	client := tests.New(t)

	client.Post("/kontak", contactForm()).AssertRedirect("/kontak")

	client.AssertDatabaseHas("messages", db.Values{"email": "budi@contoh.id", "subject": "Jadwal pelatihan"})
}

func TestMessagesFromBotsAreDropped(t *testing.T) {
	client := tests.New(t)
	form := contactForm()
	form.Set("website", "https://spam.example")

	client.Post("/kontak", form).AssertRedirect("/kontak")

	client.AssertDatabaseCount("messages", 0)
}
