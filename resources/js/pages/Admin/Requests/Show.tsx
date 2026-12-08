import { Form } from '@inertiajs/react';
import AdminHeader from '@/components/AdminHeader';
import Badge, { requestTone } from '@/components/Badge';
import Field, { ChoiceField, ErrorSummary, SubmitButton } from '@/components/Field';
import { deliveryLabel, formatDate, formatDateTime, formatLabel, requestStatusLabel, telHref } from '@/lib/format';
import { typed } from '@/lib/form';
import type { InformationRequest, RequestStatus } from '@/types/models';

const statusNotes: Record<RequestStatus, string> = {
    diterima: 'Belum ditindaklanjuti.',
    diproses: 'Sedang dicari atau disiapkan.',
    selesai: 'Informasi sudah diberikan. Jawaban wajib diisi.',
    ditolak: 'Informasi dikecualikan atau tidak dikuasai. Tulis alasannya.',
};

export default function RequestShow({ request, statuses }: { request: InformationRequest; statuses: RequestStatus[] }) {
    const closed = request.status === 'selesai' || request.status === 'ditolak';

    return (
        <>
            <AdminHeader title={request.ticket} back={{ href: '/admin/permohonan', label: 'Semua permohonan' }}>
                <Badge tone={requestTone[request.status]}>{requestStatusLabel[request.status]}</Badge>
            </AdminHeader>

            {!closed && (
                <p
                    className={`mb-8 border-l-4 px-4 py-3 ${request.overdue ? 'border-danger bg-danger-tint text-danger' : 'border-gold bg-warn-tint'}`}
                >
                    {request.overdue ? 'Lewat batas waktu. ' : ''}
                    Batas jawaban: <strong>{formatDate(request.due_at)}</strong>.
                </p>
            )}

            <div className="grid gap-10 xl:grid-cols-[1fr_24rem]">
                <div className="min-w-0 space-y-8">
                    <section aria-labelledby="permintaan">
                        <h2 id="permintaan" className="text-lg font-bold">
                            Informasi yang diminta
                        </h2>
                        <p className="mt-2 border border-line bg-surface p-4 leading-relaxed whitespace-pre-line">
                            {request.details}
                        </p>
                        <h3 className="mt-5 font-semibold">Tujuan penggunaan</h3>
                        <p className="mt-1 leading-relaxed whitespace-pre-line">{request.purpose}</p>
                        <dl className="mt-5 grid gap-4 text-sm sm:grid-cols-2">
                            <div>
                                <dt className="text-muted">Bentuk informasi</dt>
                                <dd className="font-semibold">{formatLabel[request.format] ?? request.format}</dd>
                            </div>
                            <div>
                                <dt className="text-muted">Cara pengiriman</dt>
                                <dd className="font-semibold">{deliveryLabel[request.delivery] ?? request.delivery}</dd>
                            </div>
                        </dl>
                    </section>

                    <section aria-labelledby="tindak-lanjut" className="border-t border-line pt-8">
                        <h2 id="tindak-lanjut" className="text-lg font-bold">
                            Tindak lanjut
                        </h2>
                        <Form
                            action={`/admin/permohonan/${request.id}`}
                            method="put"
                            transform={typed()}
                            options={{ preserveScroll: true }}
                            className="mt-4 max-w-2xl space-y-6"
                        >
                            {({ processing }) => (
                                <>
                                    <ErrorSummary />
                                    <ChoiceField
                                        name="status"
                                        legend="Status"
                                        defaultValue={request.status}
                                        options={statuses.map((status) => ({
                                            value: status,
                                            label: requestStatusLabel[status],
                                            note: statusNotes[status],
                                        }))}
                                    />
                                    <Field
                                        name="response"
                                        label="Jawaban untuk pemohon"
                                        hint="Tampil di halaman cek status. Sertakan tautan berkas atau cara mengambilnya. Bila menolak, sebutkan dasar pengecualiannya."
                                    >
                                        <textarea
                                            rows={7}
                                            defaultValue={request.response ?? ''}
                                            className="field-input"
                                        />
                                    </Field>
                                    <SubmitButton processing={processing}>Simpan</SubmitButton>
                                </>
                            )}
                        </Form>
                        {request.responded_at && (
                            <p className="mt-4 text-sm text-muted">Dijawab {formatDateTime(request.responded_at)}.</p>
                        )}
                    </section>
                </div>

                <aside>
                    <h2 className="kicker">Pemohon</h2>
                    <dl className="mt-3 space-y-4 border-t-4 border-ink bg-surface p-5 text-sm">
                        <Row term="Nama">{request.name}</Row>
                        <Row term="Email">
                            <a
                                href={`mailto:${request.email}?subject=${encodeURIComponent(`Permohonan informasi ${request.ticket}`)}`}
                                className="link break-all"
                            >
                                {request.email}
                            </a>
                        </Row>
                        <Row term="Telepon">
                            <a href={telHref(request.phone)} className="link tabular">
                                {request.phone}
                            </a>
                        </Row>
                        <Row term="Alamat">
                            <span className="whitespace-pre-line">{request.address}</span>
                        </Row>
                        {request.occupation && <Row term="Pekerjaan">{request.occupation}</Row>}
                        <Row term="Diterima">{formatDateTime(request.created_at)}</Row>
                    </dl>
                </aside>
            </div>
        </>
    );
}

function Row({ term, children }: { term: string; children: React.ReactNode }) {
    return (
        <div>
            <dt className="text-muted">{term}</dt>
            <dd className="mt-0.5">{children}</dd>
        </div>
    );
}
