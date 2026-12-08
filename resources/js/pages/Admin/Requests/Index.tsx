import { Link } from '@inertiajs/react';
import AdminHeader from '@/components/AdminHeader';
import Badge, { requestTone } from '@/components/Badge';
import EmptyState from '@/components/EmptyState';
import Pagination from '@/components/Pagination';
import Table, { Cell } from '@/components/Table';
import { formatShortDate, requestStatusLabel } from '@/lib/format';
import type { InformationRequest, Paginator, RequestStatus } from '@/types/models';

type Props = {
    requests: Paginator<InformationRequest>;
    filters: { status: string };
    statuses: RequestStatus[];
};

export default function RequestsIndex({ requests, filters, statuses }: Props) {
    const tabs = [
        { value: '', label: 'Semua' },
        ...statuses.map((status) => ({ value: status, label: requestStatusLabel[status] })),
    ];

    return (
        <>
            <AdminHeader
                title="Permohonan informasi"
                description="Jawab paling lambat 10 hari kerja sejak permohonan diterima. Perpanjangan 7 hari kerja wajib diberitahukan kepada pemohon."
            />

            <nav aria-label="Status permohonan" className="mb-4">
                <ul className="flex flex-wrap gap-1 border-b border-line">
                    {tabs.map((tab) => {
                        const active = (filters.status ?? '') === tab.value;
                        return (
                            <li key={tab.value}>
                                <Link
                                    href={tab.value ? `/admin/permohonan?status=${tab.value}` : '/admin/permohonan'}
                                    aria-current={active ? 'page' : undefined}
                                    className={`-mb-px block border-b-[3px] px-3 py-1.5 text-sm ${active ? 'border-brand font-semibold text-brand-dark' : 'border-transparent text-muted hover:text-ink'}`}
                                >
                                    {tab.label}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            {requests.data.length === 0 ? (
                <EmptyState title="Tidak ada permohonan" />
            ) : (
                <Table head={['Tiket', 'Pemohon', 'Informasi yang diminta', 'Status', 'Masuk', 'Batas jawab']}>
                    {requests.data.map((request) => (
                        <tr key={request.id} className={request.overdue ? 'bg-danger-tint/50' : undefined}>
                            <Cell>
                                <Link
                                    href={`/admin/permohonan/${request.id}`}
                                    className="link tabular font-mono font-semibold whitespace-nowrap"
                                >
                                    {request.ticket}
                                </Link>
                            </Cell>
                            <Cell>{request.name}</Cell>
                            <Cell className="max-w-xs">
                                <span className="line-clamp-2 text-muted">{request.details}</span>
                            </Cell>
                            <Cell>
                                <Badge tone={requestTone[request.status]}>{requestStatusLabel[request.status]}</Badge>
                            </Cell>
                            <Cell className="tabular whitespace-nowrap text-muted">
                                {formatShortDate(request.created_at)}
                            </Cell>
                            <Cell
                                className={`tabular whitespace-nowrap ${request.overdue ? 'font-semibold text-danger' : 'text-muted'}`}
                            >
                                {request.status === 'selesai' || request.status === 'ditolak'
                                    ? '—'
                                    : formatShortDate(request.due_at)}
                                {request.overdue && <span className="block text-xs">Lewat batas</span>}
                            </Cell>
                        </tr>
                    ))}
                </Table>
            )}

            <Pagination links={requests.links} />
        </>
    );
}
