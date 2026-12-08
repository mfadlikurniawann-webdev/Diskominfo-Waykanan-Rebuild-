import type { ReactNode } from 'react';

export default function Table({
    head,
    children,
}: {
    head: (string | { label: string; className?: string })[];
    children: ReactNode;
}) {
    return (
        <div className="overflow-x-auto border border-line bg-surface">
            <table className="w-full text-left text-sm">
                <thead className="border-b border-line bg-paper text-muted">
                    <tr>
                        {head.map((column) => {
                            const { label, className } =
                                typeof column === 'string' ? { label: column, className: '' } : column;
                            return (
                                <th
                                    key={label}
                                    scope="col"
                                    className={`px-4 py-2.5 font-semibold whitespace-nowrap ${className ?? ''}`}
                                >
                                    {label}
                                </th>
                            );
                        })}
                    </tr>
                </thead>
                <tbody className="divide-y divide-line">{children}</tbody>
            </table>
        </div>
    );
}

export function Cell({ children, className = '' }: { children: ReactNode; className?: string }) {
    return <td className={`px-4 py-3 align-top ${className}`}>{children}</td>;
}
