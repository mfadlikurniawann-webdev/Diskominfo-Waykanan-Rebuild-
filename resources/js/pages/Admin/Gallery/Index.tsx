import { Link } from '@inertiajs/react';
import AdminHeader from '@/components/AdminHeader';
import Badge from '@/components/Badge';
import EmptyState from '@/components/EmptyState';
import Icon from '@/components/Icon';
import Pagination from '@/components/Pagination';
import { formatShortDate, storageUrl } from '@/lib/format';
import type { GalleryItem, Paginator } from '@/types/models';

export default function GalleryIndex({ items }: { items: Paginator<GalleryItem> }) {
    return (
        <>
            <AdminHeader title="Galeri">
                <Link href="/admin/galeri/create" className="btn btn-primary text-sm">
                    <Icon name="plus" className="size-4" />
                    Tambah foto atau video
                </Link>
            </AdminHeader>

            {items.data.length === 0 ? (
                <EmptyState title="Galeri masih kosong" />
            ) : (
                <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {items.data.map((item) => (
                        <li key={item.id} className="border border-line bg-surface">
                            <Link href={`/admin/galeri/${item.id}/edit`} className="group block">
                                <img
                                    src={
                                        item.kind === 'video' && item.youtube_id
                                            ? `https://i.ytimg.com/vi/${item.youtube_id}/mqdefault.jpg`
                                            : storageUrl(item.image_path)
                                    }
                                    alt=""
                                    loading="lazy"
                                    className="aspect-[4/3] w-full border-b border-line object-cover"
                                />
                                <span className="block p-3">
                                    <span className="flex items-center gap-2">
                                        <Badge tone={item.kind === 'video' ? 'brand' : 'neutral'}>
                                            {item.kind === 'video' ? 'Video' : 'Foto'}
                                        </Badge>
                                        {item.taken_on && (
                                            <span className="tabular text-xs text-muted">
                                                {formatShortDate(item.taken_on)}
                                            </span>
                                        )}
                                    </span>
                                    <span className="mt-2 line-clamp-2 block text-sm font-semibold group-hover:underline">
                                        {item.title}
                                    </span>
                                </span>
                            </Link>
                        </li>
                    ))}
                </ul>
            )}

            <Pagination links={items.links} />
        </>
    );
}
