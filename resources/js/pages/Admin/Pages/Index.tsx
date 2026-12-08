import { Link } from '@inertiajs/react';
import AdminHeader from '@/components/AdminHeader';
import Table, { Cell } from '@/components/Table';
import { formatDateTime } from '@/lib/format';
import type { Page } from '@/types/models';

const publicPath = (slug: string) => (slug === 'ppid' ? '/ppid' : `/profil/${slug}`);

export default function PagesIndex({ pages }: { pages: Page[] }) {
    return (
        <>
            <AdminHeader
                title="Halaman profil"
                description="Isi tetap seperti profil dinas, tugas dan fungsi, serta pengantar PPID."
            />

            <Table head={['Halaman', 'Alamat', 'Diubah']}>
                {pages.map((page) => (
                    <tr key={page.id}>
                        <Cell>
                            <Link href={`/admin/halaman/${page.id}/edit`} className="link font-semibold">
                                {page.title}
                            </Link>
                        </Cell>
                        <Cell>
                            <a
                                href={publicPath(page.slug)}
                                target="_blank"
                                rel="noopener"
                                className="font-mono text-xs text-muted hover:text-ink hover:underline"
                            >
                                {publicPath(page.slug)}
                            </a>
                        </Cell>
                        <Cell className="tabular whitespace-nowrap text-muted">{formatDateTime(page.updated_at)}</Cell>
                    </tr>
                ))}
            </Table>
        </>
    );
}
