import { router } from '@inertiajs/react';
import { useState } from 'react';
import Icon from './Icon';

// Two-step delete: the first click asks, the second one acts. No browser confirm() dialog.
export default function DeleteButton({ url, label = 'Hapus', what }: { url: string; label?: string; what: string }) {
    const [asking, setAsking] = useState(false);
    const [processing, setProcessing] = useState(false);

    if (!asking) {
        return (
            <button type="button" className="btn btn-secondary text-sm" onClick={() => setAsking(true)}>
                <Icon name="trash" className="size-4" />
                {label}
            </button>
        );
    }

    return (
        <div
            role="group"
            aria-label={`Konfirmasi hapus ${what}`}
            className="flex flex-wrap items-center gap-2 border border-danger bg-danger-tint px-3 py-2 text-sm"
        >
            <span className="font-semibold text-danger">Hapus {what}? Tindakan ini tidak bisa dibatalkan.</span>
            <button
                type="button"
                className="btn btn-danger text-sm"
                disabled={processing}
                onClick={() =>
                    router.delete(url, {
                        onStart: () => setProcessing(true),
                        onFinish: () => setProcessing(false),
                    })
                }
            >
                {processing ? 'Menghapus…' : 'Ya, hapus'}
            </button>
            <button type="button" className="btn btn-secondary text-sm" onClick={() => setAsking(false)}>
                Batal
            </button>
        </div>
    );
}
