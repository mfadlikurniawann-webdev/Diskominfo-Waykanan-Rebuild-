package models

import (
	"context"
	"crypto/rand"
	"fmt"
	"math/big"
	"time"

	"go.laravel.com/date"
)

type Message struct {
	ID        int64      `json:"id"`
	Name      string     `json:"name"`
	Email     string     `json:"email"`
	Phone     *string    `json:"phone"`
	Subject   string     `json:"subject"`
	Body      string     `json:"body"`
	ReadAt    *time.Time `json:"read_at"`
	CreatedAt time.Time  `json:"created_at"`
	UpdatedAt time.Time  `json:"updated_at"`
}

type RequestStatus string

const (
	RequestReceived   RequestStatus = "diterima"
	RequestProcessing RequestStatus = "diproses"
	RequestFulfilled  RequestStatus = "selesai"
	RequestRejected   RequestStatus = "ditolak"
)

var RequestStatuses = []RequestStatus{RequestReceived, RequestProcessing, RequestFulfilled, RequestRejected}

type InformationRequest struct {
	ID          int64         `json:"id"`
	Ticket      string        `json:"ticket"`
	Name        string        `json:"name"`
	Email       string        `json:"email"`
	Phone       string        `json:"phone"`
	Address     string        `json:"address"`
	Occupation  *string       `json:"occupation"`
	Details     string        `json:"details"`
	Purpose     string        `json:"purpose"`
	Format      string        `json:"format"`
	Delivery    string        `json:"delivery"`
	Status      RequestStatus `json:"status" db:",default"`
	Response    *string       `json:"response"`
	RespondedAt *time.Time    `json:"responded_at"`
	CreatedAt   time.Time     `json:"created_at"`
	UpdatedAt   time.Time     `json:"updated_at"`
}

// ResponseDays is the answer deadline in working days set by UU 14/2008 article 22(7).
const ResponseDays = 10

func (r *InformationRequest) Creating(ctx context.Context) error {
	if r.Ticket == "" {
		r.Ticket = fmt.Sprintf("PPID-%d-%s", date.Now(ctx).Year(), randomCode(6))
	}

	return nil
}

func (r InformationRequest) DueAt() time.Time {
	return AddWorkingDays(r.CreatedAt, ResponseDays)
}

func (r InformationRequest) IsOpen() bool {
	return r.Status == RequestReceived || r.Status == RequestProcessing
}

// AddWorkingDays skips weekends only; national holidays still need a manual check...
func AddWorkingDays(from time.Time, days int) time.Time {
	t := from
	for days > 0 {
		t = t.AddDate(0, 0, 1)
		if date.IsWeekday(t) {
			days--
		}
	}

	return t
}

func randomCode(n int) string {
	const alphabet = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"

	code := make([]byte, n)
	for i := range code {
		index, _ := rand.Int(rand.Reader, big.NewInt(int64(len(alphabet))))
		code[i] = alphabet[index.Int64()]
	}

	return string(code)
}
