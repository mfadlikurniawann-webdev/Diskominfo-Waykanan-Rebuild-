import { fileSize, formatShortDate } from '@/lib/format';
import type { DocumentItem, KindOption } from '@/types/models';
import Icon from './Icon';

export default function DocumentTable({
    documents,
    kinds,
    showKind = true,
}: {
    documents: DocumentItem[];
    kinds?: KindOption[];
    showKind?: boolean;
}) {
    const kindLabel = (value: string) => kinds?.find((kind) => kind.value === value)?.label ?? value;

    return (
        <ul className="card divide-y divide-line-soft overflow-hidden">
            {documents.map((document) => (
                <li
                    key={document.id}
                    className="grid gap-3 px-5 py-4 transition-colors hover:bg-paper/60 sm:grid-cols-[auto_1fr_auto] sm:items-center sm:gap-5"
                >
                    <span
                        className="hidden size-12 flex-col items-center justify-center rounded-md bg-brand-tint text-brand sm:flex"
                        aria-hidden="true"
                    >
                        <Icon name="file" className="size-5" />
                        <span className="mt-0.5 text-[0.625rem] leading-none font-bold uppercase">
                            {document.file_type}
                        </span>
                    </span>
                    <div className="min-w-0">
                        <p className="font-semibold leading-snug text-pretty">{document.title}</p>
                        {document.description && (
                            <p className="mt-1 line-clamp-2 text-sm text-muted">{document.description}</p>
                        )}
                        <p className="tabular mt-1 flex flex-wrap gap-x-3 text-sm text-muted">
                            {showKind && kinds && <span>{kindLabel(document.kind)}</span>}
                            <span>Tahun {document.year}</span>
                            <span>
                                {document.file_type.toUpperCase()}, {fileSize(document.file_size)}
                            </span>
                            <span>Diunggah {formatShortDate(document.created_at)}</span>
                        </p>
                    </div>
                    <a
                        href={`/dokumen/${document.id}/unduh`}
                        className="btn btn-secondary justify-self-start text-sm"
                        aria-label={`Unduh ${document.title}`}
                    >
                        <Icon name="download" className="size-4" />
                        Unduh
                    </a>
                </li>
            ))}
        </ul>
    );
}
