import { Form, Link, usePage } from '@inertiajs/react';
import Field, { Checkbox, ChoiceField, ErrorSummary, SubmitButton } from '@/components/Field';
import Icon from '@/components/Icon';
import PageHeader from '@/components/PageHeader';
import { deliveryLabel, formatDate, formatLabel } from '@/lib/format';
import { typed } from '@/lib/form';

const toOptions = (labels: Record<string, string>) =>
    Object.entries(labels).map(([value, label]) => ({ value, label }));

export default function RequestCreate({ response_days }: { response_days: number }) {
    const { flash } = usePage();
    const submitted = flash.submitted;

    return (
        <>
            <PageHeader
                title="Permohonan informasi publik"
                lead={`Isi formulir ini untuk meminta informasi yang dikuasai dinas. PPID wajib menjawab paling lambat ${response_days} hari kerja.`}
                crumbs={[{ label: 'PPID', href: '/ppid' }, { label: 'Permohonan' }]}
            />

            <div className="container-page py-10">
                {submitted ? (
                    <Submitted ticket={submitted.ticket} email={submitted.email} dueAt={submitted.due_at} />
                ) : (
                    <div className="grid gap-12 lg:grid-cols-[1fr_19rem] lg:gap-16">
                        <Form
                            action="/ppid/permohonan"
                            method="post"
                            transform={typed({ booleans: ['agreement'] })}
                            options={{ preserveScroll: false }}
                            className="max-w-2xl space-y-10"
                        >
                            {({ processing }) => (
                                <>
                                    <ErrorSummary />

                                    <fieldset className="space-y-6">
                                        <legend className="mb-4 text-xl font-bold">1. Data pemohon</legend>
                                        <Field name="name" label="Nama lengkap">
                                            <input type="text" autoComplete="name" className="field-input" />
                                        </Field>
                                        <div className="grid gap-6 sm:grid-cols-2">
                                            <Field
                                                name="email"
                                                label="Email"
                                                hint="Nomor tiket dan jawaban dikirim ke sini."
                                            >
                                                <input type="email" autoComplete="email" className="field-input" />
                                            </Field>
                                            <Field
                                                name="phone"
                                                label="Nomor telepon atau WhatsApp"
                                                hint="Dihubungi bila permohonan perlu diperjelas."
                                            >
                                                <input
                                                    type="tel"
                                                    autoComplete="tel"
                                                    inputMode="tel"
                                                    className="field-input"
                                                />
                                            </Field>
                                        </div>
                                        <Field name="address" label="Alamat">
                                            <textarea rows={2} autoComplete="street-address" className="field-input" />
                                        </Field>
                                        <Field name="occupation" label="Pekerjaan" optional>
                                            <input type="text" className="field-input max-w-sm" />
                                        </Field>
                                    </fieldset>

                                    <fieldset className="space-y-6">
                                        <legend className="mb-4 text-xl font-bold">2. Informasi yang Anda minta</legend>
                                        <Field
                                            name="details"
                                            label="Rincian informasi"
                                            hint="Sebutkan sejelas mungkin: nama dokumen, tahun, atau kegiatan. Contoh: “Laporan realisasi anggaran Diskominfosan tahun 2025”."
                                        >
                                            <textarea rows={5} className="field-input" />
                                        </Field>
                                        <Field
                                            name="purpose"
                                            label="Tujuan penggunaan informasi"
                                            hint="Contoh: bahan penelitian skripsi, liputan, atau pengawasan anggaran desa."
                                        >
                                            <textarea rows={3} className="field-input" />
                                        </Field>
                                    </fieldset>

                                    <fieldset className="space-y-6">
                                        <legend className="mb-4 text-xl font-bold">3. Cara memperoleh informasi</legend>
                                        <ChoiceField
                                            name="format"
                                            legend="Bentuk informasi"
                                            options={toOptions(formatLabel)}
                                            defaultValue="salinan_digital"
                                        />
                                        <ChoiceField
                                            name="delivery"
                                            legend="Cara pengiriman"
                                            options={toOptions(deliveryLabel)}
                                            defaultValue="email"
                                        />
                                    </fieldset>

                                    <div className="space-y-6 border-t border-line pt-6">
                                        <Checkbox
                                            name="agreement"
                                            label="Saya menyatakan data di atas benar dan informasi yang diperoleh akan digunakan sesuai ketentuan peraturan perundang-undangan."
                                        />
                                        <SubmitButton processing={processing}>Kirim permohonan</SubmitButton>
                                    </div>
                                </>
                            )}
                        </Form>

                        <aside className="space-y-8 text-sm leading-relaxed">
                            <section aria-labelledby="setelah-kirim" className="border-t-4 border-ink bg-surface p-5">
                                <h2 id="setelah-kirim" className="text-base font-bold">
                                    Setelah formulir terkirim
                                </h2>
                                <ol className="mt-3 list-decimal space-y-2 pl-5">
                                    <li>Anda mendapat nomor tiket di layar ini. Simpan nomor tersebut.</li>
                                    <li>PPID memeriksa permohonan dan dapat menghubungi Anda bila perlu diperjelas.</li>
                                    <li>Jawaban dikirim paling lambat {response_days} hari kerja.</li>
                                </ol>
                            </section>
                            <section aria-labelledby="data-pribadi">
                                <h2 id="data-pribadi" className="kicker">
                                    Data pribadi Anda
                                </h2>
                                <p className="mt-2 text-muted">
                                    Kami tidak meminta NIK atau foto KTP. Data di formulir ini hanya dipakai untuk
                                    memproses permohonan dan tidak ditampilkan di situs.
                                </p>
                            </section>
                        </aside>
                    </div>
                )}
            </div>
        </>
    );
}

function Submitted({ ticket, email, dueAt }: { ticket: string; email: string; dueAt: string }) {
    const statusUrl = `/ppid/status?${new URLSearchParams({ tiket: ticket, email })}`;

    return (
        <section aria-labelledby="terkirim" className="max-w-2xl">
            <div className="border-4 border-ok bg-surface p-6 md:p-8" role="status">
                <p className="flex items-center gap-2 font-semibold text-ok">
                    <Icon name="check" className="size-5" />
                    Permohonan terkirim
                </p>
                <h2 id="terkirim" className="mt-4 text-sm text-muted">
                    Nomor tiket Anda
                </h2>
                <p className="tabular mt-1 font-mono text-3xl font-bold tracking-wider md:text-4xl">{ticket}</p>
                <p className="mt-5 leading-relaxed">
                    Simpan nomor ini. Jawaban akan dikirim ke <strong>{email}</strong> paling lambat{' '}
                    <strong>{formatDate(dueAt)}</strong>.
                </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
                <Link href={statusUrl} className="btn btn-primary">
                    Cek status permohonan
                </Link>
                <Link href="/ppid" className="btn btn-secondary">
                    Kembali ke PPID
                </Link>
            </div>
        </section>
    );
}
