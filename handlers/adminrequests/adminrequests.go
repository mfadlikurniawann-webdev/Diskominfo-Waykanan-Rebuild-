package adminrequests

import (
	"fmt"
	"time"

	"go.laravel.com/date"
	"go.laravel.com/db"
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"

	"app/models"
	"app/rules"
)

type Filters struct {
	Status string `json:"status"`
}

type Row struct {
	models.InformationRequest
	DueAt   time.Time `json:"due_at"`
	Overdue bool      `json:"overdue"`
}

type StatusForm struct {
	Status   models.RequestStatus `json:"status"`
	Response *string              `json:"response"`
}

func (f *StatusForm) Rules() validation.Rules {
	closing := f.Status == models.RequestFulfilled || f.Status == models.RequestRejected

	return validation.For(f,
		rule.Field(&f.Status, rules.Required, rules.In(models.RequestStatuses...)).Label("status"),
		rule.Field(&f.Response,
			rule.When(closing, rules.Required.Message("Tulis jawaban atau alasan penolakan sebelum menutup permohonan.")),
			rules.Max(5000),
		).Label("jawaban"),
	)
}

func Index(r *web.Request) *web.Response {
	filters, err := r.Query[Filters]()
	if err != nil {
		return web.Fail(err)
	}

	requests, err := model.Query[models.InformationRequest]().
		When(filters.Status != "", func(q *model.Builder[models.InformationRequest]) *model.Builder[models.InformationRequest] {
			return q.WhereEq("status", filters.Status)
		}).
		Latest("created_at").
		OrderByDesc("id").
		Paginate(r, r.Page(25))
	if err != nil {
		return web.Fail(err)
	}

	now := date.Now(r)
	rows := requests.Map(func(req models.InformationRequest) Row { return row(req, now) })

	return inertia.Render("Admin/Requests/Index", inertia.Props{
		"requests": rows.OnEachSide(1),
		"filters":  filters,
		"statuses": models.RequestStatuses,
	})
}

func Show(r *web.Request) *web.Response {
	request, err := model.FromRoute[models.InformationRequest](r, "request")
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Admin/Requests/Show", inertia.Props{
		"request":  row(request, date.Now(r)),
		"statuses": models.RequestStatuses,
	})
}

func Update(r *web.Request) *web.Response {
	request, err := model.FromRoute[models.InformationRequest](r, "request")
	if err != nil {
		return web.Fail(err)
	}

	input, err := r.Validate[StatusForm]()
	if err != nil {
		return web.Fail(err)
	}

	values := db.Values{"status": input.Status, "response": input.Response}
	switch {
	case input.Status == models.RequestFulfilled || input.Status == models.RequestRejected:
		if request.RespondedAt == nil {
			values["responded_at"] = date.Now(r)
		}
	default:
		values["responded_at"] = nil
	}

	if err := model.Update(r, &request, values); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", "Status permohonan "+request.Ticket+" diperbarui.")

	return web.Redirect(fmt.Sprintf("/admin/permohonan/%d", request.ID))
}

func row(request models.InformationRequest, now time.Time) Row {
	due := request.DueAt()

	return Row{InformationRequest: request, DueAt: due, Overdue: request.IsOpen() && now.After(due)}
}
