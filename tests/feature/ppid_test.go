package feature_test

import (
	"net/url"
	"testing"

	"go.laravel.com/db"

	"app/database/factories"
	"app/models"
	"app/tests"
)

func requestForm() url.Values {
	return url.Values{
		"name":      {"Siti Aminah"},
		"email":     {"Siti@Contoh.id"},
		"phone":     {"081234567890"},
		"address":   {"Jl. Jenderal Sudirman, Blambangan Umpu"},
		"details":   {"Laporan kinerja Diskominfosan tahun 2025"},
		"purpose":   {"Bahan penelitian skripsi"},
		"format":    {"salinan_digital"},
		"delivery":  {"email"},
		"agreement": {"1"},
	}
}

func TestResidentsCanRequestPublicInformation(t *testing.T) {
	client := tests.New(t)

	client.Post("/ppid/permohonan", requestForm()).
		AssertRedirect("/ppid/permohonan").
		AssertInertia("Ppid/RequestCreate").
		AssertFlash("submitted.email", "siti@contoh.id")

	client.AssertDatabaseHas("information_requests", db.Values{
		"email":  "siti@contoh.id",
		"status": string(models.RequestReceived),
	})
}

func TestAnInformationRequestNeedsTheRequiredFieldsInIndonesian(t *testing.T) {
	client := tests.New(t)

	client.Post("/ppid/permohonan", url.Values{"format": {"melihat"}}).
		AssertInvalid("name", "email", "details", "purpose", "delivery", "agreement").
		AssertInvalidMessage("name", "wajib diisi")

	client.AssertDatabaseCount("information_requests", 0)
}

func TestTheStatusPageNeedsTheTicketAndTheMatchingEmail(t *testing.T) {
	client := tests.New(t)
	request := client.Create(factories.InformationRequest)

	client.Get("/ppid/status?"+url.Values{"tiket": {request.Ticket}, "email": {"orang.lain@contoh.id"}}.Encode()).
		AssertOK().
		AssertProp("searched", true).
		AssertProp("result", nil)

	client.Get("/ppid/status?"+url.Values{"tiket": {request.Ticket}, "email": {request.Email}}.Encode()).
		AssertOK().
		AssertProp("result.ticket", request.Ticket).
		AssertProp("result.status", string(models.RequestReceived)).
		AssertPropMissing("result.phone")
}

func TestDueDatesSkipWeekends(t *testing.T) {
	friday := mustDate(t, "2026-12-04")

	due := models.AddWorkingDays(friday, 10)

	if got := due.Format("2006-01-02"); got != "2026-12-18" {
		t.Fatalf("due date = %s, want 2026-12-18", got)
	}
}
