export default function MarkdownHint() {
    return (
        <details className="mt-1">
            <summary className="cursor-pointer">Ditulis dengan Markdown. Lihat cara memformat teks.</summary>
            <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 border border-line bg-paper p-3 font-mono text-xs text-ink">
                <dt>## Subjudul</dt>
                <dd className="font-sans text-muted">Subjudul bagian</dd>
                <dt>**tebal**</dt>
                <dd className="font-sans text-muted">Teks tebal</dd>
                <dt>*miring*</dt>
                <dd className="font-sans text-muted">Teks miring</dd>
                <dt>- butir</dt>
                <dd className="font-sans text-muted">Daftar berbutir</dd>
                <dt>1. butir</dt>
                <dd className="font-sans text-muted">Daftar bernomor</dd>
                <dt>[teks](https://…)</dt>
                <dd className="font-sans text-muted">Tautan</dd>
                <dt>&gt; kutipan</dt>
                <dd className="font-sans text-muted">Kutipan</dd>
                <dt>| A | B |</dt>
                <dd className="font-sans text-muted">Tabel (baris kedua: | --- | --- |)</dd>
            </dl>
        </details>
    );
}
