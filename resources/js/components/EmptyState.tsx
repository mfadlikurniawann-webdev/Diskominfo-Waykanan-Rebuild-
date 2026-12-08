import type { ReactNode } from 'react';

export default function EmptyState({ title, children }: { title: string; children?: ReactNode }) {
    return (
        <div className="border border-dashed border-line bg-surface px-6 py-10 text-center">
            <p className="font-semibold">{title}</p>
            {children && <div className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">{children}</div>}
        </div>
    );
}
