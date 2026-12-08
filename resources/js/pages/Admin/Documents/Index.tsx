import { Form, Link } from '@inertiajs/react';
import AdminHeader from '@/components/AdminHeader';
import EmptyState from '@/components/EmptyState';
import Icon from '@/components/Icon';
import Pagination from '@/components/Pagination';
import Table, { Cell } from '@/components/Table';
import { fileSize, formatShortDate, withoutEmpty } from '@/lib/format';
import type { DocumentItem, KindOption, Paginator } from '@/types/models';

type Props = {
    documents: Paginator<DocumentItem>;
    kinds: KindOption[];
    filters: { kategori?: string; q?: string };
};

export default function DocumentsIndex({ documents, kinds, filters }: Props) {
    const label = (value: string) => kinds.find((kind) => kind.value === value)?.label ?? value;

    return (
        <>
            <AdminHeader
                title="Dokumen"
                description="Berkas yang dapat diunduh publik di halaman Dokumen, PPID, dan SAKIP sesuai kategorinya."
            >
                <Link href="/admin/dokumen/create" className="btn btn-primary text-sm">
                    <Icon name="plus" className="size-4" />
                    Unggah dokumen
                </Link>
            </AdminHeader>

            <Form
                action="/admin/dokumen"
                method="get"
                transform={(data) => withoutEmpty(data)}
                className="mb-4 flex flex-wrap items-end gap-2"
            >
                <div>
                    <label htmlFor="kategori-admin" className="block text-sm font-semibold">
                        Kategori
                    </label>
                    <select
                        id="kategori-admin"
                        name="kategori"
                        defaultValue={filters.kategori ?? ''}
                        className="field-input mt-1 py-1.5 text-sm"
                    >
                        <option value="">Semua kategori</option>
                        {kinds.map((kind) => (
                            <option key={kind.value} value={kind.value}>
                                {kind.label}
                            </option>
                        ))}
                    </select>
                </div>
                <div>
                    <label htmlFor="q-admin-dokumen" className="block text-sm font-semibold">
                        Judul
                    </label>
                    <input
                        id="q-admin-dokumen"
                        name="q"
                        type="search"
                        defaultValue={filters.q ?? ''}
                        className="field-input mt-1 w-64 py-1.5 text-sm"
                    />
                </div>
                <button type="submit" className="btn btn-secondary text-sm">
                    Tampilkan
                </button>
            </Form>

            {documents.data.length === 0 ? (
                <EmptyState title="Belum ada dokumen">
                    <Link href="/admin/dokumen/create" className="link">
                        Unggah dokumen pertama
                    </Link>
                </EmptyState>
            ) : (
                <Table head={['Judul', 'Kategori', 'Tahun', 'Berkas', 'Diunggah']}>
                    {documents.data.map((document) => (
                        <tr key={document.id}>
                            <Cell className="max-w-md">
                                <Link href={`/admin/dokumen/${document.id}/edit`} className="link font-semibold">
                                    {document.title}
                                </Link>
                            </Cell>
                            <Cell className="text-muted">{label(document.kind)}</Cell>
                            <Cell className="tabular">{document.year}</Cell>
                            <Cell className="tabular whitespace-nowrap text-muted">
                                <a href={`/dokumen/${document.id}/unduh`} className="hover:text-ink hover:underline">
                                    {document.file_type.toUpperCase()}, {fileSize(document.file_size)}
                                </a>
                            </Cell>
                            <Cell className="tabular whitespace-nowrap text-muted">
                                {formatShortDate(document.created_at)}
                            </Cell>
                        </tr>
                    ))}
                </Table>
            )}

            <Pagination links={documents.links} />
        </>
    );
}
