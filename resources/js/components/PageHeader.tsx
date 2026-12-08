import { Link } from '@inertiajs/react';
import type { ReactNode } from 'react';

export type Crumb = { label: string; href?: string };

export default function PageHeader({
    title,
    lead,
    crumbs = [],
    children,
}: {
    title: string;
    lead?: ReactNode;
    crumbs?: Crumb[];
    children?: ReactNode;
}) {
    return (
        <header className="border-b border-line bg-surface">
            <div className="container-page py-8 md:py-12">
                <nav aria-label="Lokasi halaman" className="mb-4 text-sm text-muted">
                    <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <li>
                            <Link href="/" className="underline hover:text-ink">
                                Beranda
                            </Link>
                        </li>
                        {crumbs.map((crumb) => (
                            <li key={crumb.label} className="flex items-center gap-2">
                                <span aria-hidden="true" className="text-faint">
                                    /
                                </span>
                                {crumb.href ? (
                                    <Link href={crumb.href} className="underline hover:text-ink">
                                        {crumb.label}
                                    </Link>
                                ) : (
                                    <span aria-current="page">{crumb.label}</span>
                                )}
                            </li>
                        ))}
                    </ol>
                </nav>
                <h1 className="max-w-3xl text-3xl font-bold tracking-tight text-balance md:text-[2.5rem] md:leading-[1.1]">
                    {title}
                </h1>
                {lead && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted text-pretty">{lead}</p>}
                {children}
            </div>
        </header>
    );
}
