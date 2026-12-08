package models

import (
	"fmt"
	"strings"
	"time"
)

// DocumentKind follows the classes of public information in UU 14/2008 (KIP),
// plus performance reports (SAKIP) and regulations.
type DocumentKind string

const (
	DocumentBerkala    DocumentKind = "berkala"
	DocumentSertaMerta DocumentKind = "serta_merta"
	DocumentSetiapSaat DocumentKind = "setiap_saat"
	DocumentSakip      DocumentKind = "sakip"
	DocumentRegulasi   DocumentKind = "regulasi"
	DocumentLainnya    DocumentKind = "lainnya"
)

var DocumentKinds = []DocumentKind{
	DocumentBerkala, DocumentSertaMerta, DocumentSetiapSaat, DocumentSakip, DocumentRegulasi, DocumentLainnya,
}

func (k DocumentKind) Label() string {
	switch k {
	case DocumentBerkala:
		return "Informasi Berkala"
	case DocumentSertaMerta:
		return "Informasi Serta Merta"
	case DocumentSetiapSaat:
		return "Informasi Setiap Saat"
	case DocumentSakip:
		return "SAKIP"
	case DocumentRegulasi:
		return "Regulasi"
	default:
		return "Lainnya"
	}
}

type Document struct {
	ID          int64        `json:"id"`
	Title       string       `json:"title"`
	Description *string      `json:"description"`
	Kind        DocumentKind `json:"kind"`
	Year        int64        `json:"year"`
	FilePath    string       `json:"-"`
	FileType    string       `json:"file_type"`
	FileSize    int64        `json:"file_size"`
	CreatedAt   time.Time    `json:"created_at"`
	UpdatedAt   time.Time    `json:"updated_at"`
}

// DownloadName names the saved file after the document, minus characters that break file paths.
func (d Document) DownloadName() string {
	title := strings.NewReplacer("/", "-", "\\", "-", "\"", "", ":", " -").Replace(d.Title)

	return fmt.Sprintf("%s.%s", title, d.FileType)
}
