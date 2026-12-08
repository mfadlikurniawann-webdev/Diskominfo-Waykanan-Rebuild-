import { Form } from '@inertiajs/react';
import AdminHeader from '@/components/AdminHeader';
import DeleteButton from '@/components/DeleteButton';
import Field, { Checkbox, ChoiceField, ErrorSummary, SubmitButton } from '@/components/Field';
import MarkdownHint from '@/components/MarkdownHint';
import { storageUrl } from '@/lib/format';
import { typed } from '@/lib/form';
import type { Category } from '@/types/models';

type Props = {
    categories: Category[];
    post: {
        id: number;
        title: string;
        slug: string;
        category_id: number;
        excerpt: string | null;
        body: string;
        cover_path: string | null;
        cover_caption: string | null;
        status: 'draft' | 'published';
        published_at: string;
    } | null;
};

export default function PostForm({ categories, post }: Props) {
    const editing = post !== null;

    return (
        <>
            <AdminHeader
                title={editing ? 'Ubah berita' : 'Tulis berita'}
                back={{ href: '/admin/berita', label: 'Semua berita' }}
            >
                {editing && <DeleteButton url={`/admin/berita/${post.id}`} what="berita ini" />}
            </AdminHeader>

            <Form
                action={editing ? `/admin/berita/${post.id}` : '/admin/berita'}
                method={editing ? 'put' : 'post'}
                transform={typed({ numbers: ['category_id'], booleans: ['remove_cover'] })}
                className="grid gap-10 xl:grid-cols-[1fr_20rem]"
            >
                {({ processing }) => (
                    <>
                        <div className="min-w-0 space-y-6">
                            <ErrorSummary />
                            <Field name="title" label="Judul">
                                <input
                                    type="text"
                                    defaultValue={post?.title}
                                    className="field-input text-lg font-semibold"
                                />
                            </Field>
                            <Field
                                name="slug"
                                label="Alamat (slug)"
                                optional
                                hint={
                                    editing
                                        ? 'Mengubah slug akan mematikan tautan lama yang sudah dibagikan.'
                                        : 'Dibuat otomatis dari judul bila dikosongkan.'
                                }
                            >
                                <input
                                    type="text"
                                    defaultValue={post?.slug}
                                    spellCheck={false}
                                    className="field-input font-mono text-sm"
                                />
                            </Field>
                            <Field
                                name="excerpt"
                                label="Ringkasan"
                                optional
                                hint="Tampil di daftar berita dan pratinjau tautan. Maksimal 300 karakter."
                            >
                                <textarea rows={3} defaultValue={post?.excerpt ?? ''} className="field-input" />
                            </Field>
                            <Field name="body" label="Isi berita" hint={<MarkdownHint />}>
                                <textarea
                                    rows={22}
                                    defaultValue={post?.body}
                                    className="field-input font-mono text-sm leading-relaxed"
                                />
                            </Field>
                        </div>

                        <aside className="space-y-6 xl:sticky xl:top-6 xl:self-start">
                            <div className="space-y-5 border border-line bg-surface p-5">
                                <ChoiceField
                                    name="status"
                                    legend="Status"
                                    defaultValue={post?.status ?? 'draft'}
                                    options={[
                                        { value: 'draft', label: 'Draf', note: 'Hanya terlihat di panel admin.' },
                                        {
                                            value: 'published',
                                            label: 'Terbit',
                                            note: 'Tampil di situs sejak waktu terbit.',
                                        },
                                    ]}
                                />
                                <Field
                                    name="published_at"
                                    label="Waktu terbit (WIB)"
                                    optional
                                    hint="Kosongkan untuk terbit sekarang. Isi waktu mendatang untuk menjadwalkan."
                                >
                                    <input
                                        type="datetime-local"
                                        defaultValue={post?.published_at ?? ''}
                                        className="field-input"
                                    />
                                </Field>
                                <Field name="category_id" label="Kategori">
                                    <select defaultValue={post?.category_id ?? ''} className="field-input">
                                        <option value="" disabled>
                                            Pilih kategori
                                        </option>
                                        {categories.map((category) => (
                                            <option key={category.id} value={category.id}>
                                                {category.name}
                                            </option>
                                        ))}
                                    </select>
                                </Field>
                                <SubmitButton processing={processing}>
                                    {editing ? 'Simpan perubahan' : 'Simpan'}
                                </SubmitButton>
                            </div>

                            <div className="space-y-5 border border-line bg-surface p-5">
                                {post?.cover_path && (
                                    <div>
                                        <img
                                            src={storageUrl(post.cover_path)}
                                            alt="Gambar sampul saat ini"
                                            className="aspect-video w-full border border-line object-cover"
                                        />
                                        <div className="mt-3">
                                            <Checkbox name="remove_cover" label="Hapus gambar sampul" />
                                        </div>
                                    </div>
                                )}
                                <Field
                                    name="cover"
                                    label={post?.cover_path ? 'Ganti gambar sampul' : 'Gambar sampul'}
                                    optional
                                    hint="JPG, PNG, atau WebP. Maksimal 4 MB."
                                >
                                    <input
                                        type="file"
                                        accept="image/jpeg,image/png,image/webp"
                                        className="block w-full text-sm"
                                    />
                                </Field>
                                <Field name="cover_caption" label="Keterangan gambar" optional>
                                    <input
                                        type="text"
                                        defaultValue={post?.cover_caption ?? ''}
                                        className="field-input"
                                    />
                                </Field>
                            </div>
                        </aside>
                    </>
                )}
            </Form>
        </>
    );
}
