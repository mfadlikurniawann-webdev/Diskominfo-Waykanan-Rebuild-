import { Form } from '@inertiajs/react';
import AdminHeader from '@/components/AdminHeader';
import DeleteButton from '@/components/DeleteButton';
import Field, { ErrorSummary, SubmitButton } from '@/components/Field';
import { typed } from '@/lib/form';
import type { Award } from '@/types/models';

export default function AwardForm({ award }: { award: Award | null }) {
    const editing = award !== null;

    return (
        <>
            <AdminHeader
                title={editing ? 'Ubah penghargaan' : 'Tambah penghargaan'}
                back={{ href: '/admin/penghargaan', label: 'Semua penghargaan' }}
            >
                {editing && <DeleteButton url={`/admin/penghargaan/${award.id}`} what="penghargaan ini" />}
            </AdminHeader>

            <Form
                action={editing ? `/admin/penghargaan/${award.id}` : '/admin/penghargaan'}
                method={editing ? 'put' : 'post'}
                transform={typed({ numbers: ['year'] })}
                className="max-w-2xl space-y-6"
            >
                {({ processing }) => (
                    <>
                        <ErrorSummary />
                        <Field name="title" label="Nama penghargaan">
                            <input type="text" defaultValue={award?.title} className="field-input" />
                        </Field>
                        <div className="grid gap-6 sm:grid-cols-[1fr_10rem]">
                            <Field name="giver" label="Pemberi" hint="Contoh: Komisi Informasi Provinsi Lampung">
                                <input type="text" defaultValue={award?.giver} className="field-input" />
                            </Field>
                            <Field name="year" label="Tahun">
                                <input
                                    type="number"
                                    inputMode="numeric"
                                    defaultValue={award?.year ?? new Date().getFullYear()}
                                    className="field-input tabular"
                                />
                            </Field>
                        </div>
                        <Field name="description" label="Keterangan" optional>
                            <textarea rows={3} defaultValue={award?.description ?? ''} className="field-input" />
                        </Field>
                        <SubmitButton processing={processing}>{editing ? 'Simpan perubahan' : 'Simpan'}</SubmitButton>
                    </>
                )}
            </Form>
        </>
    );
}
