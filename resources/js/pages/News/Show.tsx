import { Link } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import Icon from '@/components/Icon';
import NewsItem from '@/components/NewsItem';
import { formatDate, formatDateTime, storageUrl } from '@/lib/format';
import type { Category, PostCard } from '@/types/models';

type Props = {
    post: {
        title: string;
        slug: string;
        summary: string;
        body_html: string;
        cover_path: string | null;
        cover_caption: string | null;
        published_at: string;
        updated_at: string;
        category: Category | null;
        author: string;
        reading_minutes: number;
    };
    related: PostCard[];
};

export default function NewsShow({ post, related }: Props) {
    const edited = new Date(post.updated_at).getTime() - new Date(post.published_at).getTime() > 60 * 60 * 1000;

    return (
        <>
            <article>
                <header className="border-b border-line bg-surface">
                    <div className="container-page max-w-[46rem] py-8 md:py-12">
                        <nav aria-label="Lokasi halaman" className="mb-5 text-sm text-muted">
                            <Link href="/" className="underline hover:text-ink">
                                Beranda
                            </Link>
                            <span className="mx-2 text-faint" aria-hidden="true">
                                /
                            </span>
                            <Link href="/berita" className="underline hover:text-ink">
                                Berita
                            </Link>
                            {post.category && (
                                <>
                                    <span className="mx-2 text-faint" aria-hidden="true">
                                        /
                                    </span>
                                    <Link
                                        href={`/berita?kategori=${post.category.slug}`}
                                        className="underline hover:text-ink"
                                    >
                                        {post.category.name}
                                    </Link>
                                </>
                            )}
                        </nav>
                        <h1 className="font-serif text-[2rem] leading-[1.15] font-semibold tracking-tight text-balance md:text-[2.75rem]">
                            {post.title}
                        </h1>
                        <p className="mt-5 text-lg leading-relaxed text-muted text-pretty">{post.summary}</p>
                        <dl className="mt-6 flex flex-wrap gap-x-6 gap-y-1 border-t border-line pt-4 text-sm text-muted">
                            <div className="flex gap-1.5">
                                <dt className="sr-only">Terbit</dt>
                                <dd>
                                    <time dateTime={post.published_at}>{formatDate(post.published_at)}</time>
                                </dd>
                            </div>
                            {post.author && (
                                <div className="flex gap-1.5">
                                    <dt>Penulis</dt>
                                    <dd className="font-semibold text-ink">{post.author}</dd>
                                </div>
                            )}
                            <div>
                                <dt className="sr-only">Waktu baca</dt>
                                <dd>{post.reading_minutes} menit baca</dd>
                            </div>
                        </dl>
                    </div>
                </header>

                <div className="container-page max-w-[46rem] py-10">
                    {post.cover_path && (
                        <figure className="mb-10 md:-mx-12">
                            <img src={storageUrl(post.cover_path)} alt="" className="w-full border border-line" />
                            {post.cover_caption && (
                                <figcaption className="mt-2 text-sm text-muted">{post.cover_caption}</figcaption>
                            )}
                        </figure>
                    )}

                    <div className="prose-id" dangerouslySetInnerHTML={{ __html: post.body_html }} />

                    <footer className="mt-12 space-y-6 border-t border-line pt-6">
                        {edited && (
                            <p className="text-sm text-muted">Terakhir diperbarui {formatDateTime(post.updated_at)}.</p>
                        )}
                        <ShareLinks title={post.title} path={`/berita/${post.slug}`} />
                    </footer>
                </div>
            </article>

            {related.length > 0 && (
                <section aria-labelledby="terkait" className="border-t border-line bg-surface">
                    <div className="container-page max-w-[46rem] py-10">
                        <h2 id="terkait" className="text-xl font-bold">
                            Tulisan lain di {post.category?.name ?? 'kategori ini'}
                        </h2>
                        <div className="mt-4">
                            {related.map((item) => (
                                <NewsItem key={item.id} post={item} />
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </>
    );
}

function ShareLinks({ title, path }: { title: string; path: string }) {
    const [url, setUrl] = useState(path);
    const [copied, setCopied] = useState(false);

    useEffect(() => setUrl(window.location.origin + path), [path]);

    const encoded = encodeURIComponent(url);
    const text = encodeURIComponent(title);
    const links = [
        { label: 'WhatsApp', href: `https://wa.me/?text=${text}%20${encoded}` },
        { label: 'Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${encoded}` },
        { label: 'X', href: `https://x.com/intent/post?text=${text}&url=${encoded}` },
    ];

    async function copy() {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2500);
    }

    return (
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
            <span className="font-semibold">Bagikan:</span>
            {links.map((link) => (
                <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className="link">
                    {link.label}
                    <span className="sr-only"> (membuka tab baru)</span>
                </a>
            ))}
            <button type="button" onClick={copy} className="link inline-flex items-center gap-1">
                {copied ? (
                    <>
                        <Icon name="check" className="size-4" /> Tautan tersalin
                    </>
                ) : (
                    'Salin tautan'
                )}
            </button>
        </div>
    );
}
