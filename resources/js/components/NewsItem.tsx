import { Link } from '@inertiajs/react';
import { formatDate, storageUrl } from '@/lib/format';
import type { PostCard } from '@/types/models';

export default function NewsItem({ post, headingLevel = 'h3' }: { post: PostCard; headingLevel?: 'h2' | 'h3' }) {
    const Heading = headingLevel;

    return (
        <article className="group grid gap-4 border-t border-line py-6 sm:grid-cols-[1fr_10rem]">
            <div className="min-w-0">
                <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
                    {post.category && <span className="kicker">{post.category.name}</span>}
                    <time dateTime={post.published_at ?? undefined} className="tabular">
                        {formatDate(post.published_at)}
                    </time>
                </p>
                <Heading className="mt-2 text-lg leading-snug font-bold text-pretty md:text-xl">
                    <Link href={`/berita/${post.slug}`} className="hover:underline">
                        {post.title}
                    </Link>
                </Heading>
                <p className="mt-2 line-clamp-2 leading-relaxed text-muted">{post.summary}</p>
            </div>
            {post.cover_path && (
                <img
                    src={storageUrl(post.cover_path)}
                    alt=""
                    loading="lazy"
                    className="hidden aspect-[4/3] w-40 border border-line object-cover sm:block"
                />
            )}
        </article>
    );
}
