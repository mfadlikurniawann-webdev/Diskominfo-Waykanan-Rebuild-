// Package rules wraps the framework's validation rules with Indonesian messages,
// since the site's visitors and editors read Indonesian.
package rules

import "go.laravel.com/validation/rule"

var (
	Required = rule.Required.Message(":Attribute wajib diisi.")
	Email    = rule.Email.Message(":Attribute harus berupa alamat email yang valid.")
	URL      = rule.URL.Message(":Attribute harus berupa tautan yang valid, diawali https://.")
	Image    = rule.Image.Message(":Attribute harus berupa gambar JPG, PNG, GIF, atau WebP.")
)

func Max(n int) rule.Check {
	return rule.Max(n).Message(":Attribute maksimal :max karakter.")
}

func Min(n int) rule.Check {
	return rule.Min(n).Message(":Attribute minimal :min karakter.")
}

func Between(min, max int64) rule.Check {
	return rule.Between(min, max).Message(":Attribute harus di antara :min dan :max.")
}

func MaxKB(kb int) rule.Check {
	return rule.Max(kb).Message("Ukuran :attribute maksimal :max KB.")
}

func Mimes(types ...string) rule.Check {
	return rule.Mimes(types...).Message("Format :attribute harus salah satu dari: :values.")
}

func In[T rule.Scalar](values ...T) rule.Check {
	return rule.In(values...).Message("Pilihan :attribute tidak valid.")
}

func Regex(pattern, message string) rule.Check {
	return rule.Regex(pattern).Message(message)
}
