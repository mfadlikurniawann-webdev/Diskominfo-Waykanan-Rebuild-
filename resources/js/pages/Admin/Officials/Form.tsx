import { Form } from '@inertiajs/react';
import AdminHeader from '@/components/AdminHeader';
import DeleteButton from '@/components/DeleteButton';
import Field, { Checkbox, ErrorSummary, SubmitButton } from '@/components/Field';
import { storageUrl } from '@/lib/format';
import { typed } from '@/lib/form';
import type { Official } from '@/types/models';

const oneItemPerLine = 'Satu butir per baris.';

export default function OfficialForm({ official }: { official: Official | null }) {
    const editing = official !== null;

    return (
        <>
            <AdminHeader
                title={editing ? 'Ubah data pejabat' : 'Tambah pejabat'}
                back={{ href: '/admin/pimpinan', label: 'Semua pimpinan' }}
            >
                {editing && <DeleteButton url={`/admin/pimpinan/${official.id}`} what="data pejabat ini" />}
            </AdminHeader>

            <Form
                action={editing ? `/admin/pimpinan/${official.id}` : '/admin/pimpinan'}
                method={editing ? 'put' : 'post'}
                transform={typed({ numbers: ['sort'], booleans: ['remove_photo'] })}
                className="max-w-2xl space-y-6"
            >
                {({ processing }) => (
                    <>
                        <ErrorSummary />
                        <Field name="name" label="Nama lengkap dan gelar">
                            <input type="text" defaultValue={official?.name} className="field-input" />
                        </Field>
                        <Field name="position" label="Jabatan">
                            <input type="text" defaultValue={official?.position} className="field-input" />
                        </Field>
                        <div className="grid gap-6 sm:grid-cols-[1fr_8rem]">
                            <Field name="nip" label="NIP" optional>
                                <input
                                    type="text"
                                    inputMode="numeric"
                                    defaultValue={official?.nip ?? ''}
                                    className="field-input tabular"
                                />
                            </Field>
                            <Field name="sort" label="Urutan">
                                <input
                                    type="number"
                                    inputMode="numeric"
                                    min={0}
                                    defaultValue={official?.sort ?? 0}
                                    className="field-input tabular"
                                />
                            </Field>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-[auto_1fr] sm:items-start">
                            {official?.photo_path && (
                                <img
                                    src={storageUrl(official.photo_path)}
                                    alt={`Foto ${official.name}`}
                                    className="aspect-[3/4] w-28 border border-line object-cover"
                                />
                            )}
                            <div className="space-y-4">
                                <Field
                                    name="photo"
                                    label={official?.photo_path ? 'Ganti foto' : 'Foto'}
                                    optional
                                    hint="Foto resmi, rasio 3:4. JPG, PNG, atau WebP, maksimal 2 MB."
                                >
                                    <input
                                        type="file"
                                        accept="image/jpeg,image/png,image/webp"
                                        className="block w-full text-sm"
                                    />
                                </Field>
                                {official?.photo_path && <Checkbox name="remove_photo" label="Hapus foto" />}
                            </div>
                        </div>

                        <Field name="education" label="Riwayat pendidikan" optional hint={oneItemPerLine}>
                            <textarea rows={4} defaultValue={official?.education ?? ''} className="field-input" />
                        </Field>
                        <Field name="career" label="Riwayat jabatan" optional hint={oneItemPerLine}>
                            <textarea rows={6} defaultValue={official?.career ?? ''} className="field-input" />
                        </Field>
                        <Field name="trainings" label="Diklat" optional hint={oneItemPerLine}>
                            <textarea rows={4} defaultValue={official?.trainings ?? ''} className="field-input" />
                        </Field>
                        <SubmitButton processing={processing}>{editing ? 'Simpan perubahan' : 'Simpan'}</SubmitButton>
                    </>
                )}
            </Form>
        </>
    );
}
