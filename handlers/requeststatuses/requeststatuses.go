package requeststatuses

import (
	"strings"

	"go.laravel.com/db"
	"go.laravel.com/head"
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/web"

	"app/models"
)

type Lookup struct {
	Tiket string `json:"tiket" transform:"uppercase"`
	Email string `json:"email" transform:"lowercase"`
}

// Index asks for the ticket and the email together, so a guessed ticket alone reveals nothing.
func Index(r *web.Request) *web.Response {
	lookup, err := r.Query[Lookup]()
	if err != nil {
		return web.Fail(err)
	}
	lookup.Tiket = strings.TrimSpace(lookup.Tiket)
	lookup.Email = strings.TrimSpace(lookup.Email)

	head.Merge(r, head.Head{Title: "Cek Status Permohonan", Robots: "noindex, follow"})

	props := inertia.Props{"lookup": lookup, "result": nil, "searched": false}
	if lookup.Tiket == "" || lookup.Email == "" {
		return inertia.Render("Ppid/RequestStatus", props)
	}

	request, err := model.Query[models.InformationRequest]().
		WhereEq("ticket", lookup.Tiket).
		WhereEq("email", lookup.Email).
		First(r)
	if err != nil && !db.IsNotFound(err) {
		return web.Fail(err)
	}

	props["searched"] = true
	if err == nil {
		props["result"] = map[string]any{
			"ticket":       request.Ticket,
			"status":       request.Status,
			"created_at":   request.CreatedAt,
			"due_at":       request.DueAt(),
			"response":     request.Response,
			"responded_at": request.RespondedAt,
		}
	}

	return inertia.Render("Ppid/RequestStatus", props)
}
