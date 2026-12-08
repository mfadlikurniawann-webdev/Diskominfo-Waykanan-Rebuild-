import { Form } from '@inertiajs/react';
import { useState } from 'react';
import AdminHeader from '@/components/AdminHeader';
import DeleteButton from '@/components/DeleteButton';
import Field, { ErrorSummary, SubmitButton } from '@/components/Field';
import { storageUrl } from '@/lib/format';
import { typed } from '@/lib/form';
import type { GalleryItem } from '@/types/models';

export default function GalleryForm({ item }: { item: GalleryItem | null }) {
    const editing = item !== null;
    const [kind, setKind] = useState<'foto' | 'video'>(item?.kind ?? 'foto');

    return (
        <>
            <AdminHeader
                title={editing ? 'Ubah item galeri' : 'Tambah ke galeri'}
                back={{ href: '/admin/galeri', label: 'Galeri' }}
            >
                {editing && <DeleteButton url={`/admin/galeri/${item.id}`} what="item ini" />}
            </AdminHeader>

            <Form
                action={editing ? `/admin/galeri/${item.id}` : '/admin/galeri'}
                method={editing ? 'put' : 'post'}
                transform={typed()}
                className="max-w-2xl space-y-6"
            >
                {({ processing }) => (
                    <>
                        <ErrorSummary />
                        <fieldset>
                            <legend className="font-semibold">Jenis</legend>
                            <div className="mt-2 flex gap-6">
                                {(['foto', 'video'] as const).map((value) => (
                                    <label key={value} className="flex cursor-pointer items-center gap-2">
                                        <input
                                            type="radio"
                                            name="kind"
                                            value={value}
                                            checked={kind === value}
                                            onChange={() => setKind(value)}
                                            disabled={editing && item.kind !== value}
                                            className="size-5 accent-brand"
                                        />
                                        {value === 'foto' ? 'Foto' : 'Video YouTube'}
                                    </label>
                                ))}
                            </div>
                        </fieldset>

                        <Field name="title" label="Judul">
                            <input type="text" defaultValue={item?.title} className="field-input" />
                        </Field>

                        {kind === 'foto' ? (
                            <>
                                {item?.image_path && (
                                    <img
                                        src={storageUrl(item.image_path)}
                                        alt={item.alt_text ?? ''}
                                        className="max-h-64 border border-line"
                                    />
                                )}
                                <Field
                                    name="image"
                                    label={item?.image_path ? 'Ganti foto' : 'Foto'}
                                    optional={editing}
                                    hint="JPG, PNG, atau WebP. Maksimal 4 MB."
                                >
                                    <input
                                        type="file"
                                        accept="image/jpeg,image/png,image/webp"
                                        className="block w-full text-sm"
                                    />
                                </Field>
                                <Field
                                    name="alt_text"
                                    label="Teks alternatif"
                                    hint="Gambarkan isi foto untuk pengunjung yang memakai pembaca layar. Contoh: “Kepala dinas membuka pelatihan literasi digital di aula kantor”."
                                >
                                    <input type="text" defaultValue={item?.alt_text ?? ''} className="field-input" />
                                </Field>
                            </>
                        ) : (
                            <Field
                                name="youtube_url"
                                label="Tautan YouTube"
                                hint="Salin dari tombol Bagikan di YouTube, misalnya https://youtu.be/…"
                            >
                                <input
                                    type="url"
                                    defaultValue={item?.youtube_id ? `https://youtu.be/${item.youtube_id}` : ''}
                                    className="field-input"
                                />
                            </Field>
                        )}

                        <Field name="caption" label="Keterangan" optional>
                            <textarea rows={3} defaultValue={item?.caption ?? ''} className="field-input" />
                        </Field>
                        <Field name="taken_on" label="Tanggal kegiatan" optional>
                            <input
                                type="date"
                                defaultValue={item?.taken_on?.slice(0, 10) ?? ''}
                                className="field-input max-w-xs"
                            />
                        </Field>
                        <SubmitButton processing={processing}>{editing ? 'Simpan perubahan' : 'Simpan'}</SubmitButton>
                    </>
                )}
            </Form>
        </>
    );
}
