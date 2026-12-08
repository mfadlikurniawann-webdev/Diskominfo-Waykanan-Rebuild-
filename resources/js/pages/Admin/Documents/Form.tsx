import { Form } from '@inertiajs/react';
import AdminHeader from '@/components/AdminHeader';
import DeleteButton from '@/components/DeleteButton';
import Field, { ErrorSummary, SubmitButton } from '@/components/Field';
import { fileSize } from '@/lib/format';
import { typed } from '@/lib/form';
import type { DocumentItem, KindOption } from '@/types/models';

export default function DocumentForm({ document, kinds }: { document: DocumentItem | null; kinds: KindOption[] }) {
    const editing = document !== null;

    return (
        <>
            <AdminHeader
                title={editing ? 'Ubah dokumen' : 'Unggah dokumen'}
                back={{ href: '/admin/dokumen', label: 'Semua dokumen' }}
            >
                {editing && <DeleteButton url={`/admin/dokumen/${document.id}`} what="dokumen ini" />}
            </AdminHeader>

            <Form
                action={editing ? `/admin/dokumen/${document.id}` : '/admin/dokumen'}
                method={editing ? 'put' : 'post'}
                transform={typed({ numbers: ['year'] })}
                className="max-w-2xl space-y-6"
            >
                {({ processing, progress }) => (
                    <>
                        <ErrorSummary />
                        <Field
                            name="title"
                            label="Judul dokumen"
                            hint="Tulis lengkap, misalnya “Laporan Kinerja Instansi Pemerintah (LKjIP) 2025”."
                        >
                            <input type="text" defaultValue={document?.title} className="field-input" />
                        </Field>
                        <div className="grid gap-6 sm:grid-cols-[1fr_10rem]">
                            <Field name="kind" label="Kategori" hint="Menentukan di halaman mana dokumen muncul.">
                                <select defaultValue={document?.kind ?? ''} className="field-input">
                                    <option value="" disabled>
                                        Pilih kategori
                                    </option>
                                    {kinds.map((kind) => (
                                        <option key={kind.value} value={kind.value}>
                                            {kind.label}
                                        </option>
                                    ))}
                                </select>
                            </Field>
                            <Field name="year" label="Tahun">
                                <input
                                    type="number"
                                    inputMode="numeric"
                                    defaultValue={document?.year ?? new Date().getFullYear()}
                                    className="field-input tabular"
                                />
                            </Field>
                        </div>
                        <Field name="description" label="Keterangan" optional>
                            <textarea rows={3} defaultValue={document?.description ?? ''} className="field-input" />
                        </Field>
                        <Field
                            name="file"
                            label={editing ? 'Ganti berkas' : 'Berkas'}
                            optional={editing}
                            hint={
                                <>
                                    {editing && (
                                        <span className="block">
                                            Berkas saat ini: {document.file_type.toUpperCase()},{' '}
                                            {fileSize(document.file_size)}.{' '}
                                            <a href={`/dokumen/${document.id}/unduh`} className="link">
                                                Unduh
                                            </a>
                                        </span>
                                    )}
                                    PDF, Word, Excel, PowerPoint, ODF, CSV, ZIP, JPG, atau PNG. Maksimal 20 MB. Utamakan
                                    PDF agar mudah dibuka di ponsel.
                                </>
                            }
                        >
                            <input
                                type="file"
                                accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.odt,.ods,.csv,.zip,.jpg,.jpeg,.png"
                                className="block w-full text-sm"
                            />
                        </Field>
                        {progress && (
                            <progress value={progress.percentage} max={100} className="h-2 w-full accent-brand">
                                {progress.percentage}%
                            </progress>
                        )}
                        <SubmitButton processing={processing}>{editing ? 'Simpan perubahan' : 'Unggah'}</SubmitButton>
                    </>
                )}
            </Form>
        </>
    );
}
