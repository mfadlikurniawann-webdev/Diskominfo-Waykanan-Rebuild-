import { Link } from '@inertiajs/react';
import AdminHeader from '@/components/AdminHeader';
import EmptyState from '@/components/EmptyState';
import Icon from '@/components/Icon';
import Table, { Cell } from '@/components/Table';
import type { Award } from '@/types/models';

export default function AwardsIndex({ awards }: { awards: Award[] }) {
    return (
        <>
            <AdminHeader title="Penghargaan">
                <Link href="/admin/penghargaan/create" className="btn btn-primary text-sm">
                    <Icon name="plus" className="size-4" />
                    Tambah penghargaan
                </Link>
            </AdminHeader>

            {awards.length === 0 ? (
                <EmptyState title="Belum ada penghargaan" />
            ) : (
                <Table head={['Tahun', 'Penghargaan', 'Pemberi']}>
                    {awards.map((award) => (
                        <tr key={award.id}>
                            <Cell className="tabular w-20">{award.year}</Cell>
                            <Cell>
                                <Link href={`/admin/penghargaan/${award.id}/edit`} className="link font-semibold">
                                    {award.title}
                                </Link>
                            </Cell>
                            <Cell className="text-muted">{award.giver}</Cell>
                        </tr>
                    ))}
                </Table>
            )}
        </>
    );
}
