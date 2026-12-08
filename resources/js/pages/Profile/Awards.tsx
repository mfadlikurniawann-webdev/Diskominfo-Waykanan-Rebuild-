import EmptyState from '@/components/EmptyState';
import PageHeader from '@/components/PageHeader';
import type { Award } from '@/types/models';
import ProfileShell from '@/components/ProfileShell';

export default function Awards({ awards }: { awards: Award[] }) {
    const years = [...new Set(awards.map((award) => award.year))];

    return (
        <>
            <PageHeader
                title="Penghargaan"
                lead="Penghargaan yang diterima dinas dari pemerintah pusat, provinsi, dan lembaga lain."
                crumbs={[{ label: 'Profil', href: '/profil/tentang' }, { label: 'Penghargaan' }]}
            />
            <ProfileShell>
                {awards.length === 0 ? (
                    <EmptyState title="Belum ada penghargaan yang dicatat">
                        Data penghargaan akan ditambahkan oleh pengelola situs.
                    </EmptyState>
                ) : (
                    <div className="space-y-10">
                        {years.map((year) => (
                            <section
                                key={year}
                                aria-labelledby={`tahun-${year}`}
                                className="grid gap-4 border-t-2 border-ink pt-4 sm:grid-cols-[6rem_1fr]"
                            >
                                <h2 id={`tahun-${year}`} className="tabular text-2xl font-bold">
                                    {year}
                                </h2>
                                <ul className="divide-y divide-line">
                                    {awards
                                        .filter((award) => award.year === year)
                                        .map((award) => (
                                            <li key={award.id} className="py-3 first:pt-0">
                                                <p className="font-semibold leading-snug">{award.title}</p>
                                                <p className="text-sm text-muted">{award.giver}</p>
                                                {award.description && (
                                                    <p className="mt-1.5 text-[0.9375rem] leading-relaxed">
                                                        {award.description}
                                                    </p>
                                                )}
                                            </li>
                                        ))}
                                </ul>
                            </section>
                        ))}
                    </div>
                )}
            </ProfileShell>
        </>
    );
}
