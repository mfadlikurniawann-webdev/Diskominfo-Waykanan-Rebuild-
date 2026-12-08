import { Link } from '@inertiajs/react';
import EmptyState from '@/components/EmptyState';
import PageHeader from '@/components/PageHeader';
import Pagination from '@/components/Pagination';
import YouTubeLite from '@/components/YouTubeLite';
import { formatDate, storageUrl } from '@/lib/format';
import type { GalleryItem, Paginator } from '@/types/models';

type Props = {
    items: Paginator<GalleryItem>;
    filters: { jenis: string };
};

const tabs = [
    { value: '', label: 'Semua' },
    { value: 'foto', label: 'Foto' },
    { value: 'video', label: 'Video' },
];

export default function GalleryIndex({ items, filters }: Props) {
    return (
        <>
            <PageHeader
                title="Galeri kegiatan"
                lead="Dokumentasi foto dan video kegiatan dinas."
                crumbs={[{ label: 'Galeri' }]}
            >
                <nav aria-label="Jenis galeri" className="mt-6">
                    <ul className="flex gap-1 border-b border-line">
                        {tabs.map((tab) => {
                            const active = (filters.jenis ?? '') === tab.value;
                            return (
                                <li key={tab.value}>
                                    <Link
                                        href={tab.value ? `/galeri?jenis=${tab.value}` : '/galeri'}
                                        aria-current={active ? 'page' : undefined}
                                        className={`-mb-px block border-b-[3px] px-4 py-2 ${
                                            active
                                                ? 'border-gold font-semibold'
                                                : 'border-transparent text-muted hover:text-ink'
                                        }`}
                                    >
                                        {tab.label}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </nav>
            </PageHeader>

            <div className="container-page py-10">
                {items.data.length === 0 ? (
                    <EmptyState title="Belum ada dokumentasi">
                        Foto dan video kegiatan akan tampil di sini setelah diunggah.
                    </EmptyState>
                ) : (
                    <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                        {items.data.map((item) => (
                            <li key={item.id}>
                                <figure>
                                    {item.kind === 'video' && item.youtube_id ? (
                                        <YouTubeLite id={item.youtube_id} title={item.title} />
                                    ) : (
                                        <a
                                            href={storageUrl(item.image_path)}
                                            target="_blank"
                                            rel="noopener"
                                            className="block"
                                        >
                                            <img
                                                src={storageUrl(item.image_path)}
                                                alt={item.alt_text ?? ''}
                                                loading="lazy"
                                                className="aspect-[4/3] w-full border border-line object-cover"
                                            />
                                            <span className="sr-only">Buka foto ukuran penuh</span>
                                        </a>
                                    )}
                                    <figcaption className="mt-3">
                                        <span className="block leading-snug font-semibold">{item.title}</span>
                                        {item.caption && (
                                            <span className="mt-1 block text-sm leading-relaxed text-muted">
                                                {item.caption}
                                            </span>
                                        )}
                                        {item.taken_on && (
                                            <time
                                                dateTime={item.taken_on}
                                                className="tabular mt-1 block text-sm text-faint"
                                            >
                                                {formatDate(item.taken_on)}
                                            </time>
                                        )}
                                    </figcaption>
                                </figure>
                            </li>
                        ))}
                    </ul>
                )}

                <Pagination links={items.links} />
            </div>
        </>
    );
}
