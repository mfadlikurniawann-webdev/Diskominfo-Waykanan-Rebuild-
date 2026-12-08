import { Form } from '@inertiajs/react';
import AdminHeader from '@/components/AdminHeader';
import Field, { ErrorSummary, SubmitButton } from '@/components/Field';
import MarkdownHint from '@/components/MarkdownHint';
import { typed } from '@/lib/form';
import type { Page } from '@/types/models';

export default function PageForm({ page }: { page: Page }) {
    return (
        <>
            <AdminHeader title={`Ubah: ${page.title}`} back={{ href: '/admin/halaman', label: 'Semua halaman' }} />

            <Form action={`/admin/halaman/${page.id}`} method="put" transform={typed()} className="max-w-3xl space-y-6">
                {({ processing }) => (
                    <>
                        <ErrorSummary />
                        <Field name="title" label="Judul">
                            <input type="text" defaultValue={page.title} className="field-input" />
                        </Field>
                        <Field
                            name="summary"
                            label="Ringkasan"
                            optional
                            hint="Tampil di bawah judul dan di hasil pencarian."
                        >
                            <textarea rows={2} defaultValue={page.summary ?? ''} className="field-input" />
                        </Field>
                        <Field name="body" label="Isi halaman" hint={<MarkdownHint />}>
                            <textarea
                                rows={24}
                                defaultValue={page.body}
                                className="field-input font-mono text-sm leading-relaxed"
                            />
                        </Field>
                        <SubmitButton processing={processing}>Simpan perubahan</SubmitButton>
                    </>
                )}
            </Form>
        </>
    );
}
