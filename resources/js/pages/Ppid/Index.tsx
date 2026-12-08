import { Link, usePage } from '@inertiajs/react';
import DocumentTable from '@/components/DocumentTable';
import Icon from '@/components/Icon';
import PageHeader from '@/components/PageHeader';
import type { DocumentItem } from '@/types/models';

const groups = [
    {
        kind: 'berkala',
        title: 'Informasi berkala',
        note: 'Diumumkan rutin paling sedikit enam bulan sekali, misalnya laporan kinerja dan ringkasan anggaran.',
    },
    {
        kind: 'serta_merta',
        title: 'Informasi serta merta',
        note: 'Diumumkan segera karena menyangkut hajat hidup orang banyak dan ketertiban umum.',
    },
    {
        kind: 'setiap_saat',
        title: 'Informasi tersedia setiap saat',
        note: 'Dapat diminta kapan saja, misalnya daftar informasi publik dan regulasi.',
    },
] as const;

export default function PpidIndex({ intro_html, documents }: { intro_html: string; documents: DocumentItem[] }) {
    const { site } = usePage().props;

    return (
        <>
            <PageHeader
                title="Pejabat Pengelola Informasi dan Dokumentasi"
                lead="Hak Anda untuk tahu dijamin Undang-Undang Nomor 14 Tahun 2008 tentang Keterbukaan Informasi Publik."
                crumbs={[{ label: 'Informasi Publik' }, { label: 'PPID' }]}
            >
                <div className="mt-6 flex flex-wrap gap-3">
                    <Link href="/ppid/permohonan" className="btn btn-primary">
                        Ajukan permohonan
                        <Icon name="arrowRight" className="size-4" />
                    </Link>
                    <Link href="/ppid/status" className="btn btn-secondary">
                        Cek status permohonan
                    </Link>
                </div>
            </PageHeader>

            <div className="container-page grid gap-12 py-10 lg:grid-cols-[1fr_20rem] lg:gap-16">
                <div className="min-w-0 space-y-12">
                    <div className="prose-id max-w-[44rem]" dangerouslySetInnerHTML={{ __html: intro_html }} />

                    {groups.map((group) => {
                        const items = documents.filter((document) => document.kind === group.kind);
                        return (
                            <section key={group.kind} aria-labelledby={group.kind}>
                                <h2 id={group.kind} className="text-xl font-bold">
                                    {group.title}
                                </h2>
                                <p className="mt-1 max-w-2xl text-muted">{group.note}</p>
                                <div className="mt-4">
                                    {items.length > 0 ? (
                                        <DocumentTable documents={items} showKind={false} />
                                    ) : (
                                        <p className="border-y border-line bg-surface px-4 py-4 text-sm text-muted">
                                            Belum ada dokumen pada kelompok ini.
                                        </p>
                                    )}
                                </div>
                            </section>
                        );
                    })}
                </div>

                <aside className="space-y-8">
                    <section aria-labelledby="batas-waktu" className="border-t-4 border-ink bg-surface p-5">
                        <h2 id="batas-waktu" className="font-bold">
                            Batas waktu menurut undang-undang
                        </h2>
                        <dl className="mt-4 space-y-4 text-sm">
                            <Deadline
                                term="Jawaban atas permohonan"
                                value="10 hari kerja"
                                note="Dapat diperpanjang 7 hari kerja dengan pemberitahuan tertulis."
                            />
                            <Deadline
                                term="Mengajukan keberatan"
                                value="30 hari kerja"
                                note="Sejak jawaban diterima, atau sejak batas waktu jawaban terlewati."
                            />
                            <Deadline
                                term="Tanggapan atas keberatan"
                                value="30 hari kerja"
                                note="Diberikan oleh atasan PPID."
                            />
                        </dl>
                    </section>

                    <section aria-labelledby="bukan-ppid">
                        <h2 id="bukan-ppid" className="kicker">
                            Bukan permohonan informasi?
                        </h2>
                        <ul className="mt-3 space-y-3 text-sm leading-relaxed">
                            <li>
                                Ingin menyampaikan <strong>aduan layanan</strong>? Gunakan{' '}
                                {site.lapor_url ? (
                                    <a href={site.lapor_url} target="_blank" rel="noopener noreferrer" className="link">
                                        SP4N-LAPOR!
                                    </a>
                                ) : (
                                    'SP4N-LAPOR!'
                                )}{' '}
                                agar aduan tercatat dan dapat dipantau secara nasional.
                            </li>
                            <li>
                                Ada <strong>pertanyaan umum</strong>? Kirim lewat{' '}
                                <Link href="/kontak" className="link">
                                    halaman kontak
                                </Link>
                                .
                            </li>
                        </ul>
                    </section>
                </aside>
            </div>
        </>
    );
}

function Deadline({ term, value, note }: { term: string; value: string; note: string }) {
    return (
        <div>
            <dt className="text-muted">{term}</dt>
            <dd>
                <span className="block text-lg font-bold">{value}</span>
                <span className="block text-muted">{note}</span>
            </dd>
        </div>
    );
}
