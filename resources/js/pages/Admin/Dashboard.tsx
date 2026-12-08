import { Link } from '@inertiajs/react';
import AdminHeader from '@/components/AdminHeader';
import Badge, { requestTone } from '@/components/Badge';
import Icon from '@/components/Icon';
import { formatDateTime, formatShortDate, requestStatusLabel } from '@/lib/format';
import type { Message, RequestStatus } from '@/types/models';

type Props = {
    stats: {
        published: number;
        drafts: number;
        documents: number;
        unread: number;
        open_requests: number;
        overdue_requests: number;
    };
    messages: Message[];
    requests: {
        id: number;
        ticket: string;
        name: string;
        status: RequestStatus;
        created_at: string;
        due_at: string;
        overdue: boolean;
    }[];
};

export default function Dashboard({ stats, messages, requests }: Props) {
    const cards = [
        {
            label: 'Permohonan terbuka',
            value: stats.open_requests,
            href: '/admin/permohonan',
            alert: stats.overdue_requests > 0 ? `${stats.overdue_requests} lewat batas waktu` : null,
        },
        { label: 'Pesan belum dibaca', value: stats.unread, href: '/admin/pesan', alert: null },
        { label: 'Berita terbit', value: stats.published, href: '/admin/berita?status=published', alert: null },
        { label: 'Draf berita', value: stats.drafts, href: '/admin/berita?status=draft', alert: null },
        { label: 'Dokumen publik', value: stats.documents, href: '/admin/dokumen', alert: null },
    ];

    return (
        <>
            <AdminHeader title="Dasbor">
                <Link href="/admin/berita/create" className="btn btn-primary text-sm">
                    <Icon name="plus" className="size-4" />
                    Tulis berita
                </Link>
                <Link href="/admin/dokumen/create" className="btn btn-secondary text-sm">
                    Unggah dokumen
                </Link>
            </AdminHeader>

            <ul className="grid grid-cols-2 gap-px border border-line bg-line md:grid-cols-5">
                {cards.map((card) => (
                    <li key={card.label} className="bg-surface">
                        <Link href={card.href} className="block h-full p-4 hover:bg-brand-tint">
                            <span className="block text-sm text-muted">{card.label}</span>
                            <span className="tabular mt-1 block text-3xl font-bold">{card.value}</span>
                            {card.alert && (
                                <span className="mt-1 block text-sm font-semibold text-danger">{card.alert}</span>
                            )}
                        </Link>
                    </li>
                ))}
            </ul>

            <div className="mt-10 grid gap-10 xl:grid-cols-[1.4fr_1fr]">
                <section aria-labelledby="permohonan-terbuka">
                    <div className="flex items-baseline justify-between">
                        <h2 id="permohonan-terbuka" className="text-lg font-bold">
                            Permohonan yang perlu dijawab
                        </h2>
                        <Link href="/admin/permohonan" className="link text-sm">
                            Semua
                        </Link>
                    </div>
                    {requests.length === 0 ? (
                        <p className="mt-3 border border-line bg-surface px-4 py-6 text-muted">
                            Tidak ada permohonan yang menunggu.{' '}
                        </p>
                    ) : (
                        <div className="mt-3 overflow-x-auto border border-line bg-surface">
                            <table className="w-full text-left text-sm">
                                <thead className="border-b border-line bg-paper text-muted">
                                    <tr>
                                        <th scope="col" className="px-4 py-2 font-semibold">
                                            Tiket
                                        </th>
                                        <th scope="col" className="px-4 py-2 font-semibold">
                                            Pemohon
                                        </th>
                                        <th scope="col" className="px-4 py-2 font-semibold">
                                            Status
                                        </th>
                                        <th scope="col" className="px-4 py-2 font-semibold">
                                            Batas jawab
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-line">
                                    {requests.map((request) => (
                                        <tr key={request.id}>
                                            <td className="px-4 py-3">
                                                <Link
                                                    href={`/admin/permohonan/${request.id}`}
                                                    className="link tabular font-mono font-semibold"
                                                >
                                                    {request.ticket}
                                                </Link>
                                            </td>
                                            <td className="px-4 py-3">{request.name}</td>
                                            <td className="px-4 py-3">
                                                <Badge tone={requestTone[request.status]}>
                                                    {requestStatusLabel[request.status]}
                                                </Badge>
                                            </td>
                                            <td
                                                className={`tabular px-4 py-3 whitespace-nowrap ${request.overdue ? 'font-semibold text-danger' : ''}`}
                                            >
                                                {formatShortDate(request.due_at)}
                                                {request.overdue && <span className="block text-xs">Lewat batas</span>}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </section>

                <section aria-labelledby="pesan-baru">
                    <div className="flex items-baseline justify-between">
                        <h2 id="pesan-baru" className="text-lg font-bold">
                            Pesan belum dibaca
                        </h2>
                        <Link href="/admin/pesan" className="link text-sm">
                            Semua
                        </Link>
                    </div>
                    {messages.length === 0 ? (
                        <p className="mt-3 border border-line bg-surface px-4 py-6 text-muted">
                            Semua pesan sudah dibaca.
                        </p>
                    ) : (
                        <ul className="mt-3 divide-y divide-line border border-line bg-surface">
                            {messages.map((message) => (
                                <li key={message.id}>
                                    <Link
                                        href={`/admin/pesan/${message.id}`}
                                        className="block px-4 py-3 hover:bg-brand-tint"
                                    >
                                        <span className="block truncate font-semibold">{message.subject}</span>
                                        <span className="block text-sm text-muted">
                                            {message.name} · {formatDateTime(message.created_at)}
                                        </span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    )}
                </section>
            </div>
        </>
    );
}
