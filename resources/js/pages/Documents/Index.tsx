import { Form, Link } from '@inertiajs/react';
import DocumentTable from '@/components/DocumentTable';
import EmptyState from '@/components/EmptyState';
import PageHeader from '@/components/PageHeader';
import Pagination from '@/components/Pagination';
import { withoutEmpty } from '@/lib/format';
import type { DocumentItem, KindOption, Paginator } from '@/types/models';

type Props = {
    documents: Paginator<DocumentItem>;
    kinds: KindOption[];
    years: number[];
    filters: { kategori: string; tahun: number; q: string };
};

export default function DocumentsIndex({ documents, kinds, years, filters }: Props) {
    const filtered = Boolean(filters.kategori || filters.tahun || filters.q);

    return (
        <>
            <PageHeader
                title="Dokumen publik"
                lead="Rencana, laporan kinerja, regulasi, dan daftar informasi publik yang dapat diunduh tanpa permohonan."
                crumbs={[{ label: 'Informasi Publik', href: '/ppid' }, { label: 'Dokumen' }]}
            />

            <div className="container-page py-10">
                <Form
                    action="/dokumen"
                    method="get"
                    transform={(data) => withoutEmpty(data)}
                    options={{ preserveScroll: true }}
                    className="grid gap-4 border border-line bg-surface p-4 md:grid-cols-[1fr_14rem_9rem_auto] md:items-end md:p-5"
                >
                    <div>
                        <label htmlFor="q-dokumen" className="font-semibold">
                            Judul dokumen
                        </label>
                        <input
                            id="q-dokumen"
                            name="q"
                            type="search"
                            defaultValue={filters.q ?? ''}
                            className="field-input mt-2"
                        />
                    </div>
                    <div>
                        <label htmlFor="kategori" className="font-semibold">
                            Kategori
                        </label>
                        <select
                            id="kategori"
                            name="kategori"
                            defaultValue={filters.kategori ?? ''}
                            className="field-input mt-2"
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
                        <label htmlFor="tahun" className="font-semibold">
                            Tahun
                        </label>
                        <select
                            id="tahun"
                            name="tahun"
                            defaultValue={filters.tahun ? String(filters.tahun) : ''}
                            className="field-input mt-2"
                        >
                            <option value="">Semua</option>
                            {years.map((year) => (
                                <option key={year} value={year}>
                                    {year}
                                </option>
                            ))}
                        </select>
                    </div>
                    <button type="submit" className="btn btn-primary">
                        Tampilkan
                    </button>
                </Form>

                <div className="mt-8 flex flex-wrap items-baseline justify-between gap-2" aria-live="polite">
                    <p className="text-muted">
                        {documents.total > 0 ? (
                            <>
                                Menampilkan{' '}
                                <span className="tabular text-ink">
                                    {documents.from}–{documents.to}
                                </span>{' '}
                                dari <span className="tabular text-ink">{documents.total}</span> dokumen
                            </>
                        ) : (
                            'Tidak ada dokumen'
                        )}
                    </p>
                    {filtered && (
                        <Link href="/dokumen" className="link text-sm">
                            Hapus filter
                        </Link>
                    )}
                </div>

                <div className="mt-3">
                    {documents.data.length > 0 ? (
                        <DocumentTable documents={documents.data} kinds={kinds} />
                    ) : (
                        <EmptyState
                            title={filtered ? 'Tidak ada dokumen yang cocok' : 'Belum ada dokumen yang diunggah'}
                        >
                            Dokumen yang Anda cari tidak ada di sini? Ajukan{' '}
                            <Link href="/ppid/permohonan" className="link">
                                permohonan informasi
                            </Link>
                            , PPID wajib menjawab paling lambat 10 hari kerja.
                        </EmptyState>
                    )}
                </div>

                <Pagination links={documents.links} />
            </div>
        </>
    );
}
