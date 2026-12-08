import { Form, Link } from '@inertiajs/react';
import Badge, { requestTone } from '@/components/Badge';
import PageHeader from '@/components/PageHeader';
import { formatDate, formatDateTime, requestStatusLabel } from '@/lib/format';
import type { RequestStatus as Status } from '@/types/models';

type Result = {
    ticket: string;
    status: Status;
    created_at: string;
    due_at: string;
    response: string | null;
    responded_at: string | null;
};

type Props = {
    lookup: { tiket: string; email: string };
    result: Result | null;
    searched: boolean;
};

export default function RequestStatus({ lookup, result, searched }: Props) {
    return (
        <>
            <PageHeader
                title="Cek status permohonan"
                lead="Masukkan nomor tiket dan email yang Anda pakai saat mengajukan permohonan."
                crumbs={[{ label: 'PPID', href: '/ppid' }, { label: 'Cek status' }]}
            />

            <div className="container-page grid gap-12 py-10 lg:grid-cols-[22rem_1fr] lg:gap-16">
                <Form
                    action="/ppid/status"
                    method="get"
                    className="space-y-5 self-start border border-line bg-surface p-5"
                >
                    <div>
                        <label htmlFor="tiket" className="font-semibold">
                            Nomor tiket
                        </label>
                        <p className="text-sm text-muted">Contoh: PPID-2026-7K3QXM</p>
                        <input
                            id="tiket"
                            name="tiket"
                            required
                            defaultValue={lookup.tiket ?? ''}
                            autoCapitalize="characters"
                            spellCheck={false}
                            className="field-input tabular mt-2 font-mono uppercase"
                        />
                    </div>
                    <div>
                        <label htmlFor="email-status" className="font-semibold">
                            Email
                        </label>
                        <input
                            id="email-status"
                            name="email"
                            type="email"
                            required
                            defaultValue={lookup.email ?? ''}
                            className="field-input mt-2"
                        />
                    </div>
                    <button type="submit" className="btn btn-primary">
                        Cek status
                    </button>
                </Form>

                <div aria-live="polite" className="min-w-0">
                    {result ? (
                        <StatusResult result={result} />
                    ) : searched ? (
                        <div className="border-l-4 border-danger bg-surface p-5">
                            <p className="font-semibold">Permohonan tidak ditemukan</p>
                            <p className="mt-1 text-muted">
                                Periksa kembali nomor tiket dan email. Keduanya harus sama persis dengan yang dipakai
                                saat mengajukan. Bila tetap tidak ditemukan,{' '}
                                <Link href="/kontak" className="link">
                                    hubungi kami
                                </Link>
                                .
                            </p>
                        </div>
                    ) : (
                        <p className="text-muted">
                            Belum punya nomor tiket?{' '}
                            <Link href="/ppid/permohonan" className="link">
                                Ajukan permohonan
                            </Link>
                            .
                        </p>
                    )}
                </div>
            </div>
        </>
    );
}

function StatusResult({ result }: { result: Result }) {
    const closed = result.status === 'selesai' || result.status === 'ditolak';
    const steps = [
        { label: 'Diterima', done: true, date: result.created_at },
        { label: 'Diproses', done: result.status !== 'diterima', date: null },
        { label: result.status === 'ditolak' ? 'Ditolak' : 'Selesai', done: closed, date: result.responded_at },
    ];

    return (
        <section aria-labelledby="hasil" className="border-t-4 border-ink bg-surface p-5 md:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 id="hasil" className="tabular font-mono text-xl font-bold tracking-wide">
                    {result.ticket}
                </h2>
                <Badge tone={requestTone[result.status]}>{requestStatusLabel[result.status]}</Badge>
            </div>

            <ol className="mt-6 grid gap-4 sm:grid-cols-3">
                {steps.map((step, index) => (
                    <li
                        key={step.label}
                        className={`border-t-4 pt-2 ${step.done ? (result.status === 'ditolak' && index === 2 ? 'border-danger' : 'border-ok') : 'border-line'}`}
                    >
                        <span className={`block text-sm font-semibold ${step.done ? '' : 'text-faint'}`}>
                            {step.label}
                        </span>
                        {step.date && <span className="block text-sm text-muted">{formatDate(step.date)}</span>}
                    </li>
                ))}
            </ol>

            {!closed && (
                <p className="mt-6">
                    Batas waktu jawaban: <strong>{formatDate(result.due_at)}</strong>.
                </p>
            )}

            {result.response && (
                <div className="mt-6 border-t border-line pt-5">
                    <h3 className="font-semibold">Jawaban PPID</h3>
                    {result.responded_at && <p className="text-sm text-muted">{formatDateTime(result.responded_at)}</p>}
                    <p className="mt-3 leading-relaxed whitespace-pre-line">{result.response}</p>
                </div>
            )}

            {closed && (
                <p className="mt-6 border-t border-line pt-5 text-sm text-muted">
                    Tidak puas dengan jawaban ini? Anda berhak mengajukan keberatan kepada atasan PPID paling lambat 30
                    hari kerja sejak jawaban diterima.
                </p>
            )}
        </section>
    );
}
