import { Link } from '@inertiajs/react';
import DocumentTable from '@/components/DocumentTable';
import EmptyState from '@/components/EmptyState';
import PageHeader from '@/components/PageHeader';
import type { DocumentItem } from '@/types/models';

const glossary = [
    ['Renstra', 'Rencana Strategis lima tahun: tujuan, sasaran, dan program dinas.'],
    ['Renja', 'Rencana Kerja tahunan yang menurunkan Renstra menjadi kegiatan.'],
    ['IKU', 'Indikator Kinerja Utama, ukuran keberhasilan yang dipakai untuk menilai dinas.'],
    ['PK', 'Perjanjian Kinerja antara kepala dinas dan Bupati untuk satu tahun anggaran.'],
    ['LKjIP', 'Laporan Kinerja Instansi Pemerintah, capaian kinerja dibandingkan targetnya.'],
];

export default function Sakip({ documents }: { documents: DocumentItem[] }) {
    return (
        <>
            <PageHeader
                title="SAKIP"
                lead="Sistem Akuntabilitas Kinerja Instansi Pemerintah: dokumen yang menunjukkan apa yang direncanakan dinas, apa yang dijanjikan, dan apa yang tercapai."
                crumbs={[{ label: 'Informasi Publik', href: '/ppid' }, { label: 'SAKIP' }]}
            />

            <div className="container-page grid gap-10 py-10 lg:grid-cols-[1fr_18rem] lg:gap-16">
                <section aria-labelledby="dokumen-sakip" className="min-w-0">
                    <h2 id="dokumen-sakip" className="text-xl font-bold">
                        Dokumen SAKIP
                    </h2>
                    <div className="mt-4">
                        {documents.length > 0 ? (
                            <DocumentTable documents={documents} showKind={false} />
                        ) : (
                            <EmptyState title="Dokumen SAKIP belum diunggah">
                                Bila Anda membutuhkannya sekarang, ajukan{' '}
                                <Link href="/ppid/permohonan" className="link">
                                    permohonan informasi
                                </Link>
                                .
                            </EmptyState>
                        )}
                    </div>
                </section>

                <aside aria-labelledby="istilah">
                    <h2 id="istilah" className="kicker">
                        Arti istilah
                    </h2>
                    <dl className="mt-3 divide-y divide-line border-y border-line">
                        {glossary.map(([term, meaning]) => (
                            <div key={term} className="py-3">
                                <dt className="font-semibold">{term}</dt>
                                <dd className="mt-0.5 text-sm leading-relaxed text-muted">{meaning}</dd>
                            </div>
                        ))}
                    </dl>
                </aside>
            </div>
        </>
    );
}
