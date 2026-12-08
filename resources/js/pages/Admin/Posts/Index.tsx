import { Form, Link } from '@inertiajs/react';
import AdminHeader from '@/components/AdminHeader';
import Badge from '@/components/Badge';
import EmptyState from '@/components/EmptyState';
import Icon from '@/components/Icon';
import Pagination from '@/components/Pagination';
import Table, { Cell } from '@/components/Table';
import { formatDateTime, formatShortDate, withoutEmpty } from '@/lib/format';
import type { Category, Paginator } from '@/types/models';

type Row = {
    id: number;
    title: string;
    slug: string;
    status: 'draft' | 'published';
    published_at: string | null;
    updated_at: string;
    category: Category | null;
};

type Props = {
    posts: Paginator<Row>;
    filters: { status: string; q: string };
};

const statusTabs = [
    { value: '', label: 'Semua' },
    { value: 'published', label: 'Terbit' },
    { value: 'draft', label: 'Draf' },
];

export default function PostsIndex({ posts, filters }: Props) {
    const now = Date.now();

    return (
        <>
            <AdminHeader title="Berita">
                <Link href="/admin/berita/create" className="btn btn-primary text-sm">
                    <Icon name="plus" className="size-4" />
                    Tulis berita
                </Link>
            </AdminHeader>

            <div className="mb-4 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <nav aria-label="Status berita">
                    <ul className="flex gap-1 border-b border-line">
                        {statusTabs.map((tab) => {
                            const active = (filters.status ?? '') === tab.value;
                            const href = `/admin/berita?${new URLSearchParams(withoutEmpty({ status: tab.value, q: filters.q }))}`;
                            return (
                                <li key={tab.value}>
                                    <Link
                                        href={href}
                                        aria-current={active ? 'page' : undefined}
                                        className={`-mb-px block border-b-[3px] px-3 py-1.5 text-sm ${active ? 'border-brand font-semibold text-brand-dark' : 'border-transparent text-muted hover:text-ink'}`}
                                    >
                                        {tab.label}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </nav>
                <Form
                    action="/admin/berita"
                    method="get"
                    transform={(data) => withoutEmpty(data)}
                    className="flex gap-2"
                >
                    <input type="hidden" name="status" value={filters.status ?? ''} />
                    <label htmlFor="q-admin-berita" className="sr-only">
                        Cari judul
                    </label>
                    <input
                        id="q-admin-berita"
                        name="q"
                        type="search"
                        placeholder="Cari judul"
                        defaultValue={filters.q ?? ''}
                        className="field-input w-64 py-1.5 text-sm"
                    />
                    <button type="submit" className="btn btn-secondary px-3 text-sm" aria-label="Cari">
                        <Icon name="search" className="size-4" />
                    </button>
                </Form>
            </div>

            {posts.data.length === 0 ? (
                <EmptyState title="Belum ada berita">
                    <Link href="/admin/berita/create" className="link">
                        Tulis berita pertama
                    </Link>
                </EmptyState>
            ) : (
                <Table head={['Judul', 'Kategori', 'Status', 'Terbit', 'Diubah']}>
                    {posts.data.map((post) => {
                        const scheduled =
                            post.status === 'published' &&
                            post.published_at &&
                            new Date(post.published_at).getTime() > now;
                        return (
                            <tr key={post.id}>
                                <Cell className="max-w-md">
                                    <Link href={`/admin/berita/${post.id}/edit`} className="link font-semibold">
                                        {post.title}
                                    </Link>
                                    {post.status === 'published' && !scheduled && (
                                        <a
                                            href={`/berita/${post.slug}`}
                                            target="_blank"
                                            rel="noopener"
                                            className="mt-0.5 flex items-center gap-1 text-xs text-muted hover:text-ink"
                                        >
                                            Lihat di situs <Icon name="external" className="size-3" />
                                        </a>
                                    )}
                                </Cell>
                                <Cell className="text-muted">{post.category?.name ?? '—'}</Cell>
                                <Cell>
                                    {post.status === 'draft' ? (
                                        <Badge>Draf</Badge>
                                    ) : scheduled ? (
                                        <Badge tone="warn">Terjadwal</Badge>
                                    ) : (
                                        <Badge tone="ok">Terbit</Badge>
                                    )}
                                </Cell>
                                <Cell className="tabular whitespace-nowrap text-muted">
                                    {post.published_at ? formatShortDate(post.published_at) : '—'}
                                </Cell>
                                <Cell className="tabular whitespace-nowrap text-muted">
                                    {formatDateTime(post.updated_at)}
                                </Cell>
                            </tr>
                        );
                    })}
                </Table>
            )}

            <Pagination links={posts.links} />
        </>
    );
}
