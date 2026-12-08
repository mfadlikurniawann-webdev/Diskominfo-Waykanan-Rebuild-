import { Form, Link } from '@inertiajs/react';
import DocumentTable from '@/components/DocumentTable';
import Icon from '@/components/Icon';
import NewsItem from '@/components/NewsItem';
import PageHeader from '@/components/PageHeader';
import type { DocumentItem, Page, PostCard } from '@/types/models';

type Props = {
    q: string;
    posts: PostCard[];
    documents: DocumentItem[];
    pages: Page[];
};

export default function Search({ q, posts, documents, pages }: Props) {
    const term = q ?? '';
    const total = posts.length + documents.length + pages.length;
    const tooShort = term.length > 0 && term.length < 3;

    return (
        <>
            <PageHeader
                title={term && !tooShort ? `Hasil pencarian “${term}”` : 'Cari'}
                crumbs={[{ label: 'Pencarian' }]}
            >
                <Form action="/cari" method="get" className="mt-6 max-w-2xl">
                    <label htmlFor="q-cari" className="sr-only">
                        Kata kunci
                    </label>
                    <div className="flex gap-2">
                        <input
                            id="q-cari"
                            name="q"
                            type="search"
                            defaultValue={term}
                            minLength={3}
                            required
                            className="field-input"
                        />
                        <button type="submit" className="btn btn-primary">
                            <Icon name="search" className="size-4" />
                            Cari
                        </button>
                    </div>
                </Form>
            </PageHeader>

            <div className="container-page space-y-12 py-10" aria-live="polite">
                {tooShort && <p className="text-muted">Ketik paling sedikit 3 huruf.</p>}

                {term && !tooShort && total === 0 && (
                    <div className="max-w-2xl">
                        <p className="text-lg font-semibold">Tidak ada hasil untuk “{term}”.</p>
                        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted">
                            <li>Periksa ejaan atau gunakan kata yang lebih umum.</li>
                            <li>
                                Cari dokumen lewat{' '}
                                <Link href="/dokumen" className="link">
                                    daftar dokumen publik
                                </Link>
                                .
                            </li>
                            <li>
                                Informasi yang Anda butuhkan belum ada?{' '}
                                <Link href="/ppid/permohonan" className="link">
                                    Ajukan permohonan informasi
                                </Link>
                                .
                            </li>
                        </ul>
                    </div>
                )}

                {pages.length > 0 && (
                    <section aria-labelledby="hasil-halaman">
                        <h2 id="hasil-halaman" className="text-xl font-bold">
                            Halaman profil
                        </h2>
                        <ul className="mt-3 divide-y divide-line border-y border-line">
                            {pages.map((page) => (
                                <li key={page.id} className="py-3">
                                    <Link href={`/profil/${page.slug}`} className="link font-semibold">
                                        {page.title}
                                    </Link>
                                    {page.summary && <p className="mt-0.5 text-sm text-muted">{page.summary}</p>}
                                </li>
                            ))}
                        </ul>
                    </section>
                )}

                {posts.length > 0 && (
                    <section aria-labelledby="hasil-berita">
                        <h2 id="hasil-berita" className="text-xl font-bold">
                            Berita <span className="tabular font-normal text-muted">({posts.length})</span>
                        </h2>
                        <div className="mt-2 max-w-3xl border-b border-line">
                            {posts.map((post) => (
                                <NewsItem key={post.id} post={post} />
                            ))}
                        </div>
                        <Link href={`/berita?q=${encodeURIComponent(term)}`} className="link mt-3 inline-block text-sm">
                            Lihat semua berita yang cocok
                        </Link>
                    </section>
                )}

                {documents.length > 0 && (
                    <section aria-labelledby="hasil-dokumen">
                        <h2 id="hasil-dokumen" className="text-xl font-bold">
                            Dokumen <span className="tabular font-normal text-muted">({documents.length})</span>
                        </h2>
                        <div className="mt-3">
                            <DocumentTable documents={documents} showKind={false} />
                        </div>
                        <Link
                            href={`/dokumen?q=${encodeURIComponent(term)}`}
                            className="link mt-3 inline-block text-sm"
                        >
                            Lihat semua dokumen yang cocok
                        </Link>
                    </section>
                )}
            </div>
        </>
    );
}
