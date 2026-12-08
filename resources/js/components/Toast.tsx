import { usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import Icon from './Icon';

export default function Toast() {
    const { flash, props } = usePage();
    const message =
        typeof flash.toast === 'string' ? flash.toast : typeof props.status === 'string' ? props.status : null;
    const [visible, setVisible] = useState(Boolean(message));

    useEffect(() => {
        setVisible(Boolean(message));
        if (!message) return;
        const timer = window.setTimeout(() => setVisible(false), 6000);
        return () => window.clearTimeout(timer);
    }, [message]);

    return (
        <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-4">
            {visible && message && (
                <div className="pointer-events-auto flex max-w-lg items-start gap-3 border-l-4 border-gold bg-ink px-4 py-3 text-sm text-white shadow-[0_8px_24px_rgba(16,35,61,0.25)]">
                    <Icon name="check" className="mt-0.5 size-4 shrink-0 text-gold-soft" />
                    <p className="leading-relaxed">{message}</p>
                    <button
                        type="button"
                        onClick={() => setVisible(false)}
                        className="-mr-1 ml-2 shrink-0 text-white/70 hover:text-white"
                        aria-label="Tutup pemberitahuan"
                    >
                        <Icon name="close" className="size-4" />
                    </button>
                </div>
            )}
        </div>
    );
}
