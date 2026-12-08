import { Form, usePage } from '@inertiajs/react';
import AdminHeader from '@/components/AdminHeader';
import Field, { ErrorSummary, SubmitButton } from '@/components/Field';
import { typed } from '@/lib/form';
import type { Site } from '@/types/models';

type FieldSpec = { name: keyof Site; label: string; hint?: string; type?: string; rows?: number; optional?: boolean };

const sections: { title: string; fields: FieldSpec[] }[] = [
    {
        title: 'Identitas',
        fields: [
            { name: 'name', label: 'Nama dinas' },
            { name: 'short_name', label: 'Singkatan', hint: 'Dipakai di judul tab peramban dan kepala situs.' },
            { name: 'region', label: 'Wilayah' },
            {
                name: 'tagline',
                label: 'Deskripsi singkat',
                hint: 'Satu kalimat di beranda, di bawah nama dinas.',
                optional: true,
                rows: 2,
            },
        ],
    },
    {
        title: 'Kontak',
        fields: [
            { name: 'address', label: 'Alamat', rows: 3 },
            { name: 'phone', label: 'Telepon', type: 'tel', optional: true },
            {
                name: 'whatsapp',
                label: 'WhatsApp',
                hint: 'Awali dengan 62, tanpa spasi. Kosongkan bila tidak ada layanan WhatsApp resmi.',
                optional: true,
            },
            { name: 'email', label: 'Email', type: 'email' },
            {
                name: 'hours',
                label: 'Jam layanan',
                hint: 'Satu baris per hari atau rentang hari.',
                optional: true,
                rows: 3,
            },
            { name: 'maps_url', label: 'Tautan peta', type: 'url', optional: true },
        ],
    },
    {
        title: 'Layanan dan media sosial',
        fields: [
            { name: 'lapor_url', label: 'Tautan SP4N-LAPOR!', type: 'url', optional: true },
            { name: 'survey_url', label: 'Tautan survei kepuasan masyarakat', type: 'url', optional: true },
            { name: 'instagram', label: 'Instagram', type: 'url', optional: true },
            { name: 'facebook', label: 'Facebook', type: 'url', optional: true },
            { name: 'youtube', label: 'YouTube', type: 'url', optional: true },
            { name: 'x', label: 'X', type: 'url', optional: true },
        ],
    },
];

export default function Settings() {
    const { site } = usePage().props;

    return (
        <>
            <AdminHeader
                title="Pengaturan situs"
                description="Perubahan langsung tampil di kepala, kaki, dan halaman kontak situs."
            />

            <Form
                action="/admin/pengaturan"
                method="put"
                transform={typed()}
                options={{ preserveScroll: true }}
                className="max-w-2xl space-y-10"
            >
                {({ processing }) => (
                    <>
                        <ErrorSummary />
                        {sections.map((section) => (
                            <fieldset key={section.title} className="space-y-6">
                                <legend className="mb-4 w-full border-b border-line pb-2 text-lg font-bold">
                                    {section.title}
                                </legend>
                                {section.fields.map((field) => (
                                    <Field
                                        key={field.name}
                                        name={field.name}
                                        label={field.label}
                                        hint={field.hint}
                                        optional={field.optional}
                                    >
                                        {field.rows ? (
                                            <textarea
                                                rows={field.rows}
                                                defaultValue={site[field.name]}
                                                className="field-input"
                                            />
                                        ) : (
                                            <input
                                                type={field.type ?? 'text'}
                                                defaultValue={site[field.name]}
                                                className="field-input"
                                            />
                                        )}
                                    </Field>
                                ))}
                            </fieldset>
                        ))}
                        <SubmitButton processing={processing}>Simpan pengaturan</SubmitButton>
                    </>
                )}
            </Form>
        </>
    );
}
