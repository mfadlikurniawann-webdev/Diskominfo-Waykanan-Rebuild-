import { Link } from '@inertiajs/react';
import type { ReactNode } from 'react';

export default function AdminHeader({
    title,
    back,
    children,
    description,
}: {
    title: string;
    back?: { href: string; label: string };
    description?: ReactNode;
    children?: ReactNode;
}) {
    return (
        <header className="mb-8 flex flex-col gap-4 border-b border-line pb-6 md:flex-row md:items-end md:justify-between">
            <div>
                {back && (
                    <Link href={back.href} className="link mb-2 inline-block text-sm">
                        ← {back.label}
                    </Link>
                )}
                <h1 className="text-2xl font-bold tracking-tight md:text-3xl">{title}</h1>
                {description && <p className="mt-2 max-w-2xl text-muted">{description}</p>}
            </div>
            {children && <div className="flex flex-wrap gap-2">{children}</div>}
        </header>
    );
}
