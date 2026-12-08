import EmptyState from '@/components/EmptyState';
import PageHeader from '@/components/PageHeader';
import { lines, storageUrl } from '@/lib/format';
import type { Official } from '@/types/models';
import ProfileShell from '@/components/ProfileShell';

export default function Officials({ officials }: { officials: Official[] }) {
    return (
        <>
            <PageHeader
                title="Profil pimpinan"
                lead="Pejabat yang memimpin dinas dan bidang-bidangnya, beserta riwayat pendidikan dan jabatan."
                crumbs={[{ label: 'Profil', href: '/profil/tentang' }, { label: 'Pimpinan' }]}
            />
            <ProfileShell>
                {officials.length === 0 ? (
                    <EmptyState title="Data pimpinan belum diisi" />
                ) : (
                    <ol className="space-y-10">
                        {officials.map((official, index) => (
                            <li key={official.id}>
                                <article
                                    className={`grid gap-6 sm:grid-cols-[9rem_1fr] ${index === 0 ? 'border-t-4 border-ink pt-6' : 'border-t border-line pt-8'}`}
                                >
                                    {official.photo_path ? (
                                        <img
                                            src={storageUrl(official.photo_path)}
                                            alt={`Foto ${official.name}`}
                                            className="aspect-[3/4] w-32 border border-line object-cover sm:w-36"
                                        />
                                    ) : (
                                        <div
                                            className="grid aspect-[3/4] w-32 place-items-center border border-dashed border-line bg-surface px-3 text-center text-xs text-faint sm:w-36"
                                            aria-hidden="true"
                                        >
                                            Foto belum tersedia
                                        </div>
                                    )}
                                    <div className="min-w-0">
                                        <p className="kicker">{official.position}</p>
                                        <h2 className="mt-1 text-2xl font-bold">{official.name}</h2>
                                        {official.nip && (
                                            <p className="tabular mt-1 text-sm text-muted">
                                                NIP <span className="text-ink">{official.nip}</span>
                                            </p>
                                        )}
                                        <div className="mt-5 grid gap-6 md:grid-cols-2">
                                            <Detail title="Pendidikan" text={official.education} />
                                            <Detail title="Riwayat jabatan" text={official.career} />
                                            <Detail title="Diklat" text={official.trainings} wide />
                                        </div>
                                    </div>
                                </article>
                            </li>
                        ))}
                    </ol>
                )}
            </ProfileShell>
        </>
    );
}

function Detail({ title, text, wide }: { title: string; text: string | null; wide?: boolean }) {
    const items = lines(text);
    if (items.length === 0) return null;

    return (
        <section className={wide ? 'md:col-span-2' : undefined}>
            <h3 className="text-sm font-semibold text-muted">{title}</h3>
            <ul className="mt-2 space-y-1.5 text-[0.9375rem] leading-snug">
                {items.map((item) => (
                    <li key={item} className="border-l-2 border-line pl-3">
                        {item}
                    </li>
                ))}
            </ul>
        </section>
    );
}
