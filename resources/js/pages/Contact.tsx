import { Form, Link, usePage } from '@inertiajs/react';
import Field, { ErrorSummary, SubmitButton } from '@/components/Field';
import Icon from '@/components/Icon';
import PageHeader from '@/components/PageHeader';
import { lines, telHref } from '@/lib/format';

export default function Contact() {
    const { site } = usePage().props;

    return (
        <>
            <PageHeader
                title="Kontak"
                lead="Datang langsung, telepon, atau kirim pesan. Pesan dibalas lewat email pada hari kerja."
                crumbs={[{ label: 'Kontak' }]}
            />

            <div className="container-page grid gap-12 py-10 lg:grid-cols-[20rem_1fr] lg:gap-16">
                <aside className="space-y-8">
                    <dl className="space-y-5">
                        {site.address && (
                            <ContactRow icon="pin" term="Alamat">
                                <address className="not-italic">
                                    {lines(site.address).map((line) => (
                                        <span key={line} className="block">
                                            {line}
                                        </span>
                                    ))}
                                </address>
                                {site.maps_url && (
                                    <a
                                        href={site.maps_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="link mt-1 inline-block text-sm"
                                    >
                                        Buka di peta
                                    </a>
                                )}
                            </ContactRow>
                        )}
                        {site.phone && (
                            <ContactRow icon="phone" term="Telepon">
                                <a href={telHref(site.phone)} className="link tabular">
                                    {site.phone}
                                </a>
                            </ContactRow>
                        )}
                        {site.email && (
                            <ContactRow icon="mail" term="Email">
                                <a href={`mailto:${site.email}`} className="link break-all">
                                    {site.email}
                                </a>
                            </ContactRow>
                        )}
                        {site.hours && (
                            <ContactRow icon="clock" term="Jam layanan">
                                {lines(site.hours).map((line) => (
                                    <span key={line} className="block">
                                        {line}
                                    </span>
                                ))}
                            </ContactRow>
                        )}
                    </dl>

                    <section aria-labelledby="kanal-lain" className="border-t border-line pt-6 text-sm leading-relaxed">
                        <h2 id="kanal-lain" className="kicker">
                            Pilih kanal yang tepat
                        </h2>
                        <ul className="mt-3 space-y-3">
                            <li>
                                <strong>Meminta dokumen atau data?</strong>{' '}
                                <Link href="/ppid/permohonan" className="link">
                                    Ajukan permohonan informasi
                                </Link>{' '}
                                agar tercatat dan dijawab sesuai batas waktu undang-undang.
                            </li>
                            {site.lapor_url && (
                                <li>
                                    <strong>Aduan layanan publik?</strong>{' '}
                                    <a href={site.lapor_url} target="_blank" rel="noopener noreferrer" className="link">
                                        Sampaikan lewat SP4N-LAPOR!
                                    </a>
                                </li>
                            )}
                        </ul>
                    </section>
                </aside>

                <section aria-labelledby="kirim-pesan" className="min-w-0">
                    <h2 id="kirim-pesan" className="text-xl font-bold">
                        Kirim pesan
                    </h2>
                    <Form action="/kontak" method="post" resetOnSuccess className="mt-6 max-w-2xl space-y-6">
                        {({ processing }) => (
                            <>
                                <ErrorSummary />
                                <div className="grid gap-6 sm:grid-cols-2">
                                    <Field name="name" label="Nama">
                                        <input type="text" autoComplete="name" className="field-input" />
                                    </Field>
                                    <Field name="email" label="Email">
                                        <input type="email" autoComplete="email" className="field-input" />
                                    </Field>
                                </div>
                                <Field name="phone" label="Nomor telepon" optional>
                                    <input
                                        type="tel"
                                        autoComplete="tel"
                                        inputMode="tel"
                                        className="field-input max-w-xs"
                                    />
                                </Field>
                                <Field name="subject" label="Perihal">
                                    <input type="text" className="field-input" />
                                </Field>
                                <Field name="body" label="Pesan">
                                    <textarea rows={6} className="field-input" />
                                </Field>
                                {/* Bots fill every field they find; people never see this one. */}
                                <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                                    <label htmlFor="website">Jangan diisi</label>
                                    <input id="website" type="text" name="website" tabIndex={-1} autoComplete="off" />
                                </div>
                                <SubmitButton processing={processing}>Kirim pesan</SubmitButton>
                            </>
                        )}
                    </Form>
                </section>
            </div>
        </>
    );
}

function ContactRow({
    icon,
    term,
    children,
}: {
    icon: 'pin' | 'phone' | 'mail' | 'clock';
    term: string;
    children: React.ReactNode;
}) {
    return (
        <div className="grid grid-cols-[1.5rem_1fr] gap-3">
            <Icon name={icon} className="mt-0.5 size-5 text-brand" />
            <div>
                <dt className="text-sm font-semibold text-muted">{term}</dt>
                <dd className="mt-0.5">{children}</dd>
            </div>
        </div>
    );
}
