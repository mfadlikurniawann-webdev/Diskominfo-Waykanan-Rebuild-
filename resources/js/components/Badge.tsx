import type { ReactNode } from 'react';

const tones = {
    neutral: 'border-line bg-paper text-muted',
    ok: 'border-ok/30 bg-ok-tint text-ok',
    warn: 'border-gold/40 bg-warn-tint text-warn',
    danger: 'border-danger/30 bg-danger-tint text-danger',
    brand: 'border-brand/30 bg-brand-tint text-brand-dark',
};

export type Tone = keyof typeof tones;

export default function Badge({ tone = 'neutral', children }: { tone?: Tone; children: ReactNode }) {
    return (
        <span
            className={`inline-flex items-center border px-2 py-0.5 text-xs font-semibold whitespace-nowrap ${tones[tone]}`}
        >
            {children}
        </span>
    );
}

export const requestTone: Record<string, Tone> = {
    diterima: 'brand',
    diproses: 'warn',
    selesai: 'ok',
    ditolak: 'danger',
};
