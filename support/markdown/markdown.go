// Package markdown renders editor-written Markdown. Raw HTML and javascript: links
// are dropped by goldmark's safe defaults, so authors cannot inject scripts.
package markdown

import (
	"bytes"
	"strings"

	"github.com/yuin/goldmark"
	"github.com/yuin/goldmark/ast"
	"github.com/yuin/goldmark/extension"
	"github.com/yuin/goldmark/text"
)

var renderer = goldmark.New(goldmark.WithExtensions(extension.Table, extension.Linkify, extension.Strikethrough))

func HTML(source string) string {
	var out bytes.Buffer
	if err := renderer.Convert([]byte(source), &out); err != nil {
		return ""
	}

	return out.String()
}

func Plain(source string) string {
	src := []byte(source)
	doc := renderer.Parser().Parse(text.NewReader(src))

	var out strings.Builder
	_ = ast.Walk(doc, func(n ast.Node, entering bool) (ast.WalkStatus, error) {
		if !entering {
			if n.Type() == ast.TypeBlock {
				out.WriteByte(' ')
			}
			return ast.WalkContinue, nil
		}
		if t, ok := n.(*ast.Text); ok {
			out.Write(t.Segment.Value(src))
			if t.SoftLineBreak() || t.HardLineBreak() {
				out.WriteByte(' ')
			}
		}
		return ast.WalkContinue, nil
	})

	return strings.Join(strings.Fields(out.String()), " ")
}

// ReadingMinutes assumes about 200 words per minute for Indonesian prose.
func ReadingMinutes(source string) int {
	words := len(strings.Fields(Plain(source)))

	return max(1, (words+199)/200)
}
