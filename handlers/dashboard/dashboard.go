package dashboard

import (
	"context"
	"time"

	"go.laravel.com/date"
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/task"
	"go.laravel.com/web"

	"app/models"
)

type OpenRequest struct {
	ID        int64                `json:"id"`
	Ticket    string               `json:"ticket"`
	Name      string               `json:"name"`
	Status    models.RequestStatus `json:"status"`
	CreatedAt time.Time            `json:"created_at"`
	DueAt     time.Time            `json:"due_at"`
	Overdue   bool                 `json:"overdue"`
}

func Show(r *web.Request) *web.Response {
	now := date.Now(r)

	var (
		published, drafts, documents, unread int
		messages                             []models.Message
		requests                             []models.InformationRequest
	)

	err := task.Run(r,
		func(ctx context.Context) (err error) {
			published, err = model.Query[models.Post]().Scope(models.Published(now)).Count(ctx)
			return err
		},
		func(ctx context.Context) (err error) {
			drafts, err = model.Query[models.Post]().WhereEq("status", models.PostDraft).Count(ctx)
			return err
		},
		func(ctx context.Context) (err error) {
			documents, err = model.Query[models.Document]().Count(ctx)
			return err
		},
		func(ctx context.Context) (err error) {
			unread, err = model.Query[models.Message]().WhereNull("read_at").Count(ctx)
			return err
		},
		func(ctx context.Context) (err error) {
			messages, err = model.Query[models.Message]().WhereNull("read_at").Latest("created_at").Limit(5).Get(ctx)
			return err
		},
		func(ctx context.Context) (err error) {
			requests, err = model.Query[models.InformationRequest]().
				WhereIn("status", []models.RequestStatus{models.RequestReceived, models.RequestProcessing}).
				OrderBy("created_at").
				Get(ctx)
			return err
		},
	)
	if err != nil {
		return web.Fail(err)
	}

	open := make([]OpenRequest, len(requests))
	overdue := 0
	for i, request := range requests {
		due := request.DueAt()
		open[i] = OpenRequest{
			ID: request.ID, Ticket: request.Ticket, Name: request.Name, Status: request.Status,
			CreatedAt: request.CreatedAt, DueAt: due, Overdue: now.After(due),
		}
		if open[i].Overdue {
			overdue++
		}
	}

	return inertia.Render("Admin/Dashboard", inertia.Props{
		"stats": map[string]int{
			"published": published, "drafts": drafts, "documents": documents,
			"unread": unread, "open_requests": len(open), "overdue_requests": overdue,
		},
		"messages": messages,
		"requests": open,
	})
}
