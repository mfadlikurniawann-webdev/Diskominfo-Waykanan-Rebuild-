import type { ReactNode } from 'react';
import Blocks from './Blocks';

export default function EmptyState({ title, children }: { title: string; children?: ReactNode }) {
    return (
        <div className="rounded-xl border border-dashed border-line bg-surface px-6 py-12 text-center">
            <Blocks className="mx-auto mb-4 size-10 opacity-70" />
            <p className="font-bold">{title}</p>
            {children && <div className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">{children}</div>}
        </div>
    );
}
