import { Link } from '@inertiajs/react';
import AdminHeader from '@/components/AdminHeader';
import EmptyState from '@/components/EmptyState';
import Pagination from '@/components/Pagination';
import { formatDateTime } from '@/lib/format';
import type { Message, Paginator } from '@/types/models';

export default function MessagesIndex({ messages }: { messages: Paginator<Message> }) {
    return (
        <>
            <AdminHeader title="Pesan masuk" description="Pesan dari halaman kontak. Balas lewat email pengirim." />

            {messages.data.length === 0 ? (
                <EmptyState title="Belum ada pesan" />
            ) : (
                <ul className="divide-y divide-line border border-line bg-surface">
                    {messages.data.map((message) => {
                        const unread = !message.read_at;
                        return (
                            <li key={message.id}>
                                <Link
                                    href={`/admin/pesan/${message.id}`}
                                    className={`grid gap-1 px-4 py-3 hover:bg-brand-tint md:grid-cols-[14rem_1fr_auto] md:gap-4 ${unread ? 'border-l-4 border-brand' : 'border-l-4 border-transparent'}`}
                                >
                                    <span className={`truncate ${unread ? 'font-bold' : ''}`}>
                                        {unread && <span className="sr-only">Belum dibaca: </span>}
                                        {message.name}
                                    </span>
                                    <span className="min-w-0">
                                        <span className={`block truncate ${unread ? 'font-semibold' : ''}`}>
                                            {message.subject}
                                        </span>
                                        <span className="block truncate text-sm text-muted">{message.body}</span>
                                    </span>
                                    <span className="tabular text-sm whitespace-nowrap text-muted">
                                        {formatDateTime(message.created_at)}
                                    </span>
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            )}

            <Pagination links={messages.links} />
        </>
    );
}
