package models

import (
	"context"
	"encoding/json"
	"fmt"
	"time"

	"go.laravel.com/db"
	"go.laravel.com/model"
)

type Setting struct {
	ID        int64     `json:"id"`
	Key       string    `json:"key"`
	Value     string    `json:"value"`
	CreatedAt time.Time `json:"created_at"`
	UpdatedAt time.Time `json:"updated_at"`
}

// Site is the agency identity and contact information editable from the admin panel.
// Keeping it in one place fixes the old site, which showed four different agency names.
type Site struct {
	Name      string `json:"name"`
	ShortName string `json:"short_name"`
	Region    string `json:"region"`
	Tagline   string `json:"tagline"`
	Address   string `json:"address"`
	Phone     string `json:"phone"`
	WhatsApp  string `json:"whatsapp"`
	Email     string `json:"email"`
	Hours     string `json:"hours"`
	MapsURL   string `json:"maps_url"`
	Instagram string `json:"instagram"`
	Facebook  string `json:"facebook"`
	YouTube   string `json:"youtube"`
	X         string `json:"x"`
	SurveyURL string `json:"survey_url"`
	LaporURL  string `json:"lapor_url"`
}

func LoadSite(ctx context.Context) (Site, error) {
	settings, err := model.Query[Setting]().Get(ctx)
	if err != nil {
		return Site{}, err
	}

	values := make(map[string]string, len(settings))
	for _, setting := range settings {
		values[setting.Key] = setting.Value
	}

	encoded, err := json.Marshal(values)
	if err != nil {
		return Site{}, err
	}

	var site Site
	if err := json.Unmarshal(encoded, &site); err != nil {
		return Site{}, fmt.Errorf("decode site settings: %w", err)
	}

	return site, nil
}

func SaveSite(ctx context.Context, site Site) error {
	encoded, err := json.Marshal(site)
	if err != nil {
		return err
	}

	var values map[string]string
	if err := json.Unmarshal(encoded, &values); err != nil {
		return err
	}

	return db.Transaction(ctx, func(ctx context.Context) error {
		for key, value := range values {
			if _, _, err := model.UpdateOrCreate[Setting](ctx, db.Values{"key": key}, db.Values{"value": value}); err != nil {
				return fmt.Errorf("save setting %s: %w", key, err)
			}
		}

		return nil
	})
}
