package models

import "time"

type Page struct {
	ID        int64     `json:"id"`
	Slug      string    `json:"slug"`
	Title     string    `json:"title"`
	Summary   *string   `json:"summary"`
	Body      string    `json:"body"`
	CreatedAt time.Time `json:"created_at"`
	UpdatedAt time.Time `json:"updated_at"`
}

// Profile pages shown under /profil, in menu order.
var ProfilePages = []string{"tentang", "visi-misi", "tugas-dan-fungsi", "struktur-organisasi"}

type Official struct {
	ID        int64     `json:"id"`
	Name      string    `json:"name"`
	Position  string    `json:"position"`
	NIP       *string   `json:"nip" db:"nip"`
	PhotoPath *string   `json:"photo_path"`
	Education *string   `json:"education"`
	Career    *string   `json:"career"`
	Trainings *string   `json:"trainings"`
	Sort      int64     `json:"sort" db:",default"`
	CreatedAt time.Time `json:"created_at"`
	UpdatedAt time.Time `json:"updated_at"`
}

type Award struct {
	ID          int64     `json:"id"`
	Title       string    `json:"title"`
	Giver       string    `json:"giver"`
	Year        int64     `json:"year"`
	Description *string   `json:"description"`
	CreatedAt   time.Time `json:"created_at"`
	UpdatedAt   time.Time `json:"updated_at"`
}
