import { Link } from '@inertiajs/react';
import Blocks from '@/components/Blocks';
import { formatDate, storageUrl } from '@/lib/format';
import type { PostCard } from '@/types/models';

export default function NewsItem({
    post,
    headingLevel = 'h3',
    large = false,
}: {
    post: PostCard;
    headingLevel?: 'h2' | 'h3';
    large?: boolean;
}) {
    const Heading = headingLevel;

    return (
        <article className="group card relative flex h-full flex-col overflow-hidden transition-shadow hover:shadow-lift">
            <div
                className={`overflow-hidden bg-brand-tint ${large ? 'aspect-[16/10] lg:aspect-auto lg:min-h-72 lg:flex-1' : 'aspect-[16/9]'}`}
            >
                {post.cover_path ? (
                    <img
                        src={storageUrl(post.cover_path)}
                        alt=""
                        loading="lazy"
                        className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                ) : (
                    <div className="grid size-full place-items-center bg-gradient-to-br from-brand-tint to-cyan-tint">
                        <Blocks className="size-16 opacity-80" />
                    </div>
                )}
            </div>
            <div className={`flex flex-col ${large ? 'p-6 md:p-8' : 'flex-1 p-5'}`}>
                <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
                    {post.category && <span className="pill">{post.category.name}</span>}
                    <time dateTime={post.published_at ?? undefined} className="tabular">
                        {formatDate(post.published_at)}
                    </time>
                </p>
                <Heading
                    className={`mt-3 leading-snug font-bold tracking-tight text-pretty ${large ? 'text-2xl md:text-[1.75rem] md:leading-tight' : 'text-lg'}`}
                >
                    {/* The link covers the whole card; the heading keeps it readable for screen readers. */}
                    <Link
                        href={`/berita/${post.slug}`}
                        className="no-underline group-hover:text-brand-dark after:absolute after:inset-0 after:content-['']"
                    >
                        {post.title}
                    </Link>
                </Heading>
                <p className={`mt-2 leading-relaxed text-muted ${large ? 'line-clamp-3 text-lg' : 'line-clamp-2'}`}>
                    {post.summary}
                </p>
            </div>
        </article>
    );
}
