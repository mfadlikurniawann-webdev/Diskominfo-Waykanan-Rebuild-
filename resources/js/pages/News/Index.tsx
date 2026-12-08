import { Form, Link } from '@inertiajs/react';
import EmptyState from '@/components/EmptyState';
import Icon from '@/components/Icon';
import NewsItem from '@/components/NewsItem';
import PageHeader from '@/components/PageHeader';
import Pagination from '@/components/Pagination';
import { withoutEmpty } from '@/lib/format';
import type { Category, Paginator, PostCard } from '@/types/models';

type Props = {
    posts: Paginator<PostCard>;
    categories: Category[];
    filters: { kategori: string; q: string };
};

export default function NewsIndex({ posts, categories, filters }: Props) {
    const current = categories.find((category) => category.slug === filters.kategori);
    const query = (kategori?: string) => {
        const params = new URLSearchParams(withoutEmpty({ kategori, q: filters.q }));
        const text = params.toString();
        return text ? `/berita?${text}` : '/berita';
    };

    return (
        <>
            <PageHeader
                title={current ? current.name : 'Berita dan pengumuman'}
                lead="Kabar kegiatan, pengumuman layanan, dan artikel dari Dinas Komunikasi, Informatika, dan Persandian."
                crumbs={
                    current ? [{ label: 'Berita', href: '/berita' }, { label: current.name }] : [{ label: 'Berita' }]
                }
            />

            <div className="container-page grid gap-10 py-10 lg:grid-cols-[1fr_17rem] lg:gap-16">
                <div className="min-w-0">
                    {(filters.q || current) && (
                        <p className="mb-2 text-muted" aria-live="polite">
                            <span className="tabular">{posts.total}</span> tulisan
                            {filters.q && (
                                <>
                                    {' '}
                                    untuk <strong className="text-ink">“{filters.q}”</strong>
                                </>
                            )}
                            {(filters.q || current) && (
                                <>
                                    {' · '}
                                    <Link href="/berita" className="link">
                                        Hapus filter
                                    </Link>
                                </>
                            )}
                        </p>
                    )}

                    {posts.data.length > 0 ? (
                        <div className="grid gap-5 sm:grid-cols-2">
                            {posts.data.map((post) => (
                                <NewsItem key={post.id} post={post} headingLevel="h2" />
                            ))}
                        </div>
                    ) : (
                        <EmptyState title="Tidak ada tulisan yang cocok">
                            Coba kata kunci lain atau lihat semua kategori.
                        </EmptyState>
                    )}

                    <Pagination links={posts.links} />
                </div>

                <aside className="space-y-8 lg:order-last">
                    <Form
                        action="/berita"
                        method="get"
                        transform={(data) => withoutEmpty(data)}
                        options={{ preserveScroll: true }}
                    >
                        <label htmlFor="q-berita" className="font-semibold">
                            Cari berita
                        </label>
                        <input type="hidden" name="kategori" value={filters.kategori ?? ''} />
                        <div className="mt-2 flex gap-2">
                            <input
                                id="q-berita"
                                name="q"
                                type="search"
                                defaultValue={filters.q ?? ''}
                                className="field-input rounded-full"
                            />
                            <button type="submit" className="btn btn-primary px-3.5" aria-label="Cari">
                                <Icon name="search" className="size-4" />
                            </button>
                        </div>
                    </Form>

                    <nav aria-label="Kategori berita">
                        <p className="kicker mb-3 px-3">Kategori</p>
                        <ul className="card space-y-0.5 p-2">
                            <li>
                                <CategoryLink href={query()} active={!filters.kategori} label="Semua kategori" />
                            </li>
                            {categories.map((category) => (
                                <li key={category.id}>
                                    <CategoryLink
                                        href={query(category.slug)}
                                        active={filters.kategori === category.slug}
                                        label={category.name}
                                    />
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <p className="text-sm text-muted">
                        Ikuti lewat{' '}
                        <a href="/berita/feed.xml" className="link">
                            RSS
                        </a>{' '}
                        untuk menerima berita baru tanpa membuka situs.
                    </p>
                </aside>
            </div>
        </>
    );
}

function CategoryLink({ href, active, label }: { href: string; active: boolean; label: string }) {
    return (
        <Link
            href={href}
            aria-current={active ? 'page' : undefined}
            className={`block rounded-lg px-3.5 py-2 no-underline ${active ? 'bg-brand-tint font-semibold text-brand-dark' : 'text-muted hover:bg-paper hover:text-ink'}`}
        >
            {label}
        </Link>
    );
}
