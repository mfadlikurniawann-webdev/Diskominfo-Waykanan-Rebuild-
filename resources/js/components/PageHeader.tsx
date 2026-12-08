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
        <header className="relative overflow-x-clip">
            <div
                aria-hidden="true"
                className="absolute -top-40 -right-32 -z-10 size-[20rem] rounded-full bg-cyan/10 blur-3xl md:size-[30rem]"
            />
            <div className="container-page pt-6 pb-10 md:pt-10 md:pb-12">
                <nav aria-label="Lokasi halaman" className="mb-6 text-sm text-muted">
                    <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <li>
                            <Link href="/" className="hover:text-brand-dark hover:underline">
                                Beranda
                            </Link>
                        </li>
                        {crumbs.map((crumb) => (
                            <li key={crumb.label} className="flex items-center gap-2">
                                <span aria-hidden="true" className="text-faint">
                                    /
                                </span>
                                {crumb.href ? (
                                    <Link href={crumb.href} className="hover:text-brand-dark hover:underline">
                                        {crumb.label}
                                    </Link>
                                ) : (
                                    <span aria-current="page" className="font-semibold text-ink">
                                        {crumb.label}
                                    </span>
                                )}
                            </li>
                        ))}
                    </ol>
                </nav>
                <h1 className="display max-w-4xl text-[2.25rem] md:text-[3.25rem]">{title}</h1>
                {lead && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted text-pretty">{lead}</p>}
                {children}
            </div>
        </header>
    );
}
