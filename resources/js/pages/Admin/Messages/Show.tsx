import AdminHeader from '@/components/AdminHeader';
import DeleteButton from '@/components/DeleteButton';
import Icon from '@/components/Icon';
import { formatDateTime, telHref } from '@/lib/format';
import type { Message } from '@/types/models';

export default function MessageShow({ message }: { message: Message }) {
    const reply = `mailto:${message.email}?subject=${encodeURIComponent(`Re: ${message.subject}`)}`;

    return (
        <>
            <AdminHeader title={message.subject} back={{ href: '/admin/pesan', label: 'Pesan masuk' }}>
                <a href={reply} className="btn btn-primary text-sm">
                    <Icon name="mail" className="size-4" />
                    Balas lewat email
                </a>
                <DeleteButton url={`/admin/pesan/${message.id}`} what="pesan ini" />
            </AdminHeader>

            <div className="grid gap-8 lg:grid-cols-[1fr_18rem]">
                <article className="border border-line bg-surface p-6">
                    <p className="leading-relaxed whitespace-pre-line">{message.body}</p>
                </article>
                <dl className="space-y-4 text-sm">
                    <div>
                        <dt className="text-muted">Pengirim</dt>
                        <dd className="font-semibold">{message.name}</dd>
                    </div>
                    <div>
                        <dt className="text-muted">Email</dt>
                        <dd>
                            <a href={`mailto:${message.email}`} className="link break-all">
                                {message.email}
                            </a>
                        </dd>
                    </div>
                    {message.phone && (
                        <div>
                            <dt className="text-muted">Telepon</dt>
                            <dd>
                                <a href={telHref(message.phone)} className="link tabular">
                                    {message.phone}
                                </a>
                            </dd>
                        </div>
                    )}
                    <div>
                        <dt className="text-muted">Diterima</dt>
                        <dd className="tabular">{formatDateTime(message.created_at)}</dd>
                    </div>
                </dl>
            </div>
        </>
    );
}
