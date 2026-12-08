import { Link, usePage } from '@inertiajs/react';
import DocumentTable from '@/components/DocumentTable';
import Icon from '@/components/Icon';
import { formatDate, storageUrl } from '@/lib/format';
import type { DocumentItem, GalleryItem, PostCard } from '@/types/models';

type Props = {
    latest: PostCard[];
    announcements: PostCard[];
    documents: DocumentItem[];
    photos: GalleryItem[];
};

export default function Home({ latest, announcements, documents, photos }: Props) {
    const { site } = usePage().props;
    const [lead, ...rest] = latest;

    const tasks = [
        {
            href: '/ppid/permohonan',
            label: 'Ajukan permohonan informasi publik',
            note: 'Dijawab paling lambat 10 hari kerja',
        },
        { href: '/dokumen', label: 'Unduh dokumen publik dan SAKIP', note: 'Renstra, laporan kinerja, regulasi' },
        { href: '/ppid/status', label: 'Cek status permohonan', note: 'Pakai nomor tiket dan email Anda' },
        site.lapor_url && {
            href: site.lapor_url,
            label: 'Sampaikan aduan lewat SP4N-LAPOR!',
            note: 'Kanal aduan nasional',
            external: true,
        },
        site.survey_url && {
            href: site.survey_url,
            label: 'Isi survei kepuasan layanan',
            note: 'Lima menit, tanpa login',
            external: true,
        },
    ].filter(Boolean) as { href: string; label: string; note: string; external?: boolean }[];

    return (
        <>
            <section className="border-b border-line bg-surface">
                <div className="container-page grid gap-10 py-10 md:py-16 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
                    <div>
                        <p className="kicker">{site.region}</p>
                        <h1 className="mt-3 text-[2rem] leading-[1.1] font-bold tracking-tight text-balance md:text-5xl">
                            {site.name}
                        </h1>
                        {site.tagline && (
                            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted text-pretty">
                                {site.tagline}
                            </p>
                        )}
                        <form action="/cari" method="get" role="search" className="mt-8 max-w-xl">
                            <label htmlFor="q-home" className="font-semibold">
                                Cari informasi
                            </label>
                            <div className="mt-2 flex gap-2">
                                <input
                                    id="q-home"
                                    name="q"
                                    type="search"
                                    minLength={3}
                                    required
                                    placeholder="Contoh: renstra, literasi digital, LKjIP 2025"
                                    className="field-input"
                                />
                                <button type="submit" className="btn btn-primary">
                                    <Icon name="search" className="size-4" />
                                    Cari
                                </button>
                            </div>
                        </form>
                    </div>

                    <nav aria-labelledby="layanan-cepat">
                        <h2 id="layanan-cepat" className="text-sm font-semibold text-muted">
                            Yang paling sering dicari
                        </h2>
                        <ul className="mt-3 border-t-2 border-ink">
                            {tasks.map((task) => {
                                const content = (
                                    <>
                                        <span className="min-w-0">
                                            <span className="block font-semibold text-ink group-hover:underline">
                                                {task.label}
                                            </span>
                                            <span className="block text-sm text-muted">{task.note}</span>
                                        </span>
                                        <Icon
                                            name={task.external ? 'external' : 'arrowRight'}
                                            className="size-5 shrink-0 text-brand"
                                        />
                                    </>
                                );
                                const className =
                                    'group flex items-center justify-between gap-4 border-b border-line py-3.5 no-underline';

                                return (
                                    <li key={task.href}>
                                        {task.external ? (
                                            <a
                                                href={task.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className={className}
                                            >
                                                {content}
                                                <span className="sr-only">(membuka tab baru)</span>
                                            </a>
                                        ) : (
                                            <Link href={task.href} className={className}>
                                                {content}
                                            </Link>
                                        )}
                                    </li>
                                );
                            })}
                        </ul>
                    </nav>
                </div>
            </section>

            {announcements.length > 0 && (
                <section aria-labelledby="pengumuman" className="border-b border-gold/40 bg-warn-tint">
                    <div className="container-page flex flex-col gap-3 py-4 md:flex-row md:items-baseline md:gap-6">
                        <h2 id="pengumuman" className="kicker shrink-0 text-warn">
                            Pengumuman
                        </h2>
                        <ul className="flex flex-col gap-2 md:flex-row md:flex-wrap md:gap-x-8">
                            {announcements.map((post) => (
                                <li key={post.id}>
                                    <Link href={`/berita/${post.slug}`} className="font-semibold underline">
                                        {post.title}
                                    </Link>
                                    <span className="tabular ml-2 text-sm text-muted">
                                        {formatDate(post.published_at)}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>
            )}

            <section aria-labelledby="berita-terbaru" className="container-page pt-14">
                <SectionHeading id="berita-terbaru" title="Berita terbaru" href="/berita" linkLabel="Semua berita" />
                {lead ? (
                    <div className="mt-6 grid gap-10 lg:grid-cols-[1.35fr_1fr]">
                        <article className="border-t-4 border-ink pt-5">
                            {lead.cover_path && (
                                <img
                                    src={storageUrl(lead.cover_path)}
                                    alt=""
                                    className="mb-5 aspect-[16/9] w-full border border-line object-cover"
                                />
                            )}
                            <p className="flex flex-wrap items-center gap-x-3 text-sm text-muted">
                                {lead.category && <span className="kicker">{lead.category.name}</span>}
                                <time className="tabular" dateTime={lead.published_at ?? undefined}>
                                    {formatDate(lead.published_at)}
                                </time>
                            </p>
                            <h3 className="mt-3 font-serif text-2xl leading-tight font-semibold text-balance md:text-[2rem]">
                                <Link href={`/berita/${lead.slug}`} className="hover:underline">
                                    {lead.title}
                                </Link>
                            </h3>
                            <p className="mt-4 text-lg leading-relaxed text-muted">{lead.summary}</p>
                        </article>
                        <ul className="border-t-4 border-ink">
                            {rest.map((post) => (
                                <li key={post.id} className="border-b border-line py-4">
                                    <p className="flex flex-wrap gap-x-3 text-sm text-muted">
                                        {post.category && <span className="kicker">{post.category.name}</span>}
                                        <time className="tabular" dateTime={post.published_at ?? undefined}>
                                            {formatDate(post.published_at)}
                                        </time>
                                    </p>
                                    <h3 className="mt-1.5 leading-snug font-semibold text-pretty">
                                        <Link href={`/berita/${post.slug}`} className="hover:underline">
                                            {post.title}
                                        </Link>
                                    </h3>
                                </li>
                            ))}
                        </ul>
                    </div>
                ) : (
                    <p className="mt-6 text-muted">Belum ada berita yang terbit.</p>
                )}
            </section>

            <section className="container-page grid gap-12 pt-16 lg:grid-cols-[1.35fr_1fr]">
                <div aria-labelledby="dokumen-terbaru">
                    <SectionHeading
                        id="dokumen-terbaru"
                        title="Dokumen terbaru"
                        href="/dokumen"
                        linkLabel="Semua dokumen"
                    />
                    <div className="mt-6">
                        {documents.length > 0 ? (
                            <DocumentTable documents={documents} showKind={false} />
                        ) : (
                            <p className="border-y border-line bg-surface px-4 py-6 text-muted">
                                Dokumen publik sedang disiapkan. Bila Anda membutuhkan dokumen tertentu, ajukan lewat{' '}
                                <Link href="/ppid/permohonan" className="link">
                                    permohonan informasi
                                </Link>
                                .
                            </p>
                        )}
                    </div>
                </div>

                <aside aria-labelledby="cara-meminta" className="bg-ink p-6 text-white md:p-8">
                    <h2 id="cara-meminta" className="text-xl font-bold">
                        Cara meminta informasi publik
                    </h2>
                    <ol className="mt-5 space-y-5">
                        {[
                            [
                                'Isi formulir',
                                'Tulis informasi yang Anda butuhkan dan untuk apa. Tidak perlu datang ke kantor.',
                            ],
                            [
                                'Simpan nomor tiket',
                                'Nomor tiket muncul setelah formulir terkirim. Pakai untuk memantau status.',
                            ],
                            [
                                'Terima jawaban',
                                'PPID menjawab paling lambat 10 hari kerja, dapat diperpanjang 7 hari kerja.',
                            ],
                        ].map(([title, body], index) => (
                            <li key={title} className="grid grid-cols-[2rem_1fr] gap-3">
                                <span className="tabular grid size-8 place-items-center border border-gold text-sm font-bold text-gold-soft">
                                    {index + 1}
                                </span>
                                <span>
                                    <span className="block font-semibold">{title}</span>
                                    <span className="mt-1 block text-sm leading-relaxed text-white/75">{body}</span>
                                </span>
                            </li>
                        ))}
                    </ol>
                    <Link href="/ppid/permohonan" className="btn mt-7 bg-white text-ink hover:bg-gold-soft">
                        Ajukan permohonan
                        <Icon name="arrowRight" className="size-4" />
                    </Link>
                </aside>
            </section>

            {photos.length > 0 && (
                <section aria-labelledby="galeri" className="container-page pt-16">
                    <SectionHeading id="galeri" title="Dokumentasi kegiatan" href="/galeri" linkLabel="Buka galeri" />
                    <ul className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
                        {photos.map((photo) => (
                            <li key={photo.id}>
                                <figure>
                                    <img
                                        src={storageUrl(photo.image_path)}
                                        alt={photo.alt_text ?? ''}
                                        loading="lazy"
                                        className="aspect-[4/3] w-full border border-line object-cover"
                                    />
                                    <figcaption className="mt-2 line-clamp-2 text-sm text-muted">
                                        {photo.title}
                                    </figcaption>
                                </figure>
                            </li>
                        ))}
                    </ul>
                </section>
            )}
        </>
    );
}

function SectionHeading({
    id,
    title,
    href,
    linkLabel,
}: {
    id: string;
    title: string;
    href: string;
    linkLabel: string;
}) {
    return (
        <div className="flex items-end justify-between gap-4">
            <h2 id={id} className="text-2xl font-bold tracking-tight">
                {title}
            </h2>
            <Link href={href} className="link inline-flex items-center gap-1 font-semibold">
                {linkLabel}
                <Icon name="arrowRight" className="size-4" />
            </Link>
        </div>
    );
}
