import { Link } from '@inertiajs/react';
import type { PaginationLink } from '@/types/models';

function label(link: PaginationLink, index: number, total: number) {
    if (index === 0) return 'Sebelumnya';
    if (index === total - 1) return 'Berikutnya';
    return link.label;
}

export default function Pagination({ links }: { links: PaginationLink[] }) {
    if (links.length <= 3) return null;

    return (
        <nav aria-label="Halaman" className="mt-10 flex flex-wrap items-center gap-1 text-sm">
            {links.map((link, index) => {
                const text = label(link, index, links.length);
                const edge = index === 0 || index === links.length - 1;
                const base = `tabular inline-flex h-10 min-w-10 items-center justify-center rounded-full px-3.5 ${edge ? 'font-semibold' : ''}`;

                if (!link.url) {
                    return (
                        <span key={index} className={`${base} text-faint`} aria-disabled="true">
                            {text}
                        </span>
                    );
                }

                return (
                    <Link
                        key={index}
                        href={link.url}
                        preserveScroll={false}
                        aria-current={link.active ? 'page' : undefined}
                        className={`${base} no-underline ${
                            link.active
                                ? 'bg-brand text-white'
                                : 'border border-line bg-surface text-ink-2 hover:border-brand hover:text-brand-dark'
                        }`}
                    >
                        {text}
                    </Link>
                );
            })}
        </nav>
    );
}
