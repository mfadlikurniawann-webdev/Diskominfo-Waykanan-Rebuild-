import { Link } from '@inertiajs/react';
import AdminHeader from '@/components/AdminHeader';
import EmptyState from '@/components/EmptyState';
import Icon from '@/components/Icon';
import Table, { Cell } from '@/components/Table';
import { storageUrl } from '@/lib/format';
import type { Official } from '@/types/models';

export default function OfficialsIndex({ officials }: { officials: Official[] }) {
    return (
        <>
            <AdminHeader
                title="Pimpinan"
                description="Urutan tampil di situs mengikuti angka urutan, dari yang terkecil."
            >
                <Link href="/admin/pimpinan/create" className="btn btn-primary text-sm">
                    <Icon name="plus" className="size-4" />
                    Tambah pejabat
                </Link>
            </AdminHeader>

            {officials.length === 0 ? (
                <EmptyState title="Belum ada data pimpinan" />
            ) : (
                <Table head={['Urutan', 'Nama', 'Jabatan', 'Foto']}>
                    {officials.map((official) => (
                        <tr key={official.id}>
                            <Cell className="tabular w-20">{official.sort}</Cell>
                            <Cell>
                                <Link href={`/admin/pimpinan/${official.id}/edit`} className="link font-semibold">
                                    {official.name}
                                </Link>
                            </Cell>
                            <Cell className="text-muted">{official.position}</Cell>
                            <Cell>
                                {official.photo_path ? (
                                    <img
                                        src={storageUrl(official.photo_path)}
                                        alt=""
                                        className="h-12 w-9 border border-line object-cover"
                                    />
                                ) : (
                                    <span className="text-xs text-faint">Belum ada</span>
                                )}
                            </Cell>
                        </tr>
                    ))}
                </Table>
            )}
        </>
    );
}
