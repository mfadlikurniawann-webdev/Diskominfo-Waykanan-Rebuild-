import { Link, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';
import Blocks from '@/components/Blocks';
import DocumentTable from '@/components/DocumentTable';
import EmptyState from '@/components/EmptyState';
import Icon, { type IconName } from '@/components/Icon';
import NewsItem from '@/components/NewsItem';
import { formatDate, storageUrl } from '@/lib/format';
import type { DocumentItem, GalleryItem, PostCard } from '@/types/models';

type Props = {
    latest: PostCard[];
    announcements: PostCard[];
    documents: DocumentItem[];
    photos: GalleryItem[];
};

const shortcuts = [
    { href: '/cari?q=renstra', label: 'Renstra' },
    { href: '/cari?q=lkjip', label: 'LKjIP' },
    { href: '/profil/struktur-organisasi', label: 'Struktur organisasi' },
    { href: '/kontak', label: 'Jam layanan' },
];

const services: { href: string; icon: IconName; title: string; body: string }[] = [
    {
        href: '/ppid/status',
        icon: 'ticket',
        title: 'Cek status permohonan',
        body: 'Pantau dengan nomor tiket dan email yang Anda pakai saat mengajukan.',
    },
    {
        href: '/dokumen',
        icon: 'file',
        title: 'Dokumen publik',
        body: 'Informasi berkala, serta-merta, dan setiap saat yang wajib diumumkan.',
    },
    {
        href: '/sakip',
        icon: 'chart',
        title: 'SAKIP',
        body: 'Renstra, rencana kerja, IKU, perjanjian kinerja, dan laporan kinerja.',
    },
    {
        href: '/kontak',
        icon: 'chat',
        title: 'Hubungi dinas',
        body: 'Kirim pertanyaan, saran, atau laporan gangguan layanan digital.',
    },
];

const steps = [
    ['Isi formulir daring', 'Tulis informasi yang Anda butuhkan dan untuk apa. Tidak perlu datang ke kantor.'],
    ['Simpan nomor tiket', 'Nomor tiket dan batas waktu jawaban muncul begitu formulir terkirim.'],
    ['Terima jawaban', 'PPID menjawab lewat email atau sesuai cara yang Anda pilih di formulir.'],
];

const partners = [
    {
        href: 'https://www.lapor.go.id/instansi/pemerintah-kabupaten-way-kanan',
        src: '/images/link-lapor.jpg',
        name: 'SP4N-LAPOR!',
    },
    { href: 'https://sicantik.go.id/', src: '/images/link-sicantik.jpg', name: 'SiCantik Cloud' },
    {
        href: 'https://waykanankab.sipd.kemendagri.go.id/daerah',
        src: '/images/link-sipd.png',
        name: 'SIPD Kabupaten Way Kanan',
    },
    { href: 'https://kws.kpk.go.id/', src: '/images/link-kpk.png', name: "KPK Whistleblower's System" },
    { href: 'https://oss.go.id/', src: '/images/link-oss.jpg', name: 'OSS Perizinan Berusaha' },
];

export default function Home({ latest, announcements, documents, photos }: Props) {
    const { site } = usePage().props;
    const lead = latest[0];
    const split = site.name.lastIndexOf(' dan ');
    const [nameHead, nameTail] = split > 0 ? [site.name.slice(0, split), site.name.slice(split + 1)] : [site.name, ''];

    return (
        <>
            <section className="relative overflow-x-clip">
                <div
                    aria-hidden="true"
                    className="absolute -top-40 -right-40 -z-10 size-[22rem] rounded-full bg-cyan/15 blur-3xl md:size-[36rem]"
                />
                <div
                    aria-hidden="true"
                    className="absolute top-60 -left-48 -z-10 hidden size-[28rem] rounded-full bg-brand/10 blur-3xl md:block"
                />
                <div className="container-page grid items-center gap-14 pt-8 pb-16 md:pt-14 lg:grid-cols-[1.1fr_1fr] lg:gap-12 lg:pb-20">
                    <div>
                        <p className="pill bg-surface shadow-soft">
                            <span className="size-2 rounded-full bg-cyan" />
                            {site.short_name} · {site.region}
                        </p>
                        <h1 className="display mt-6 text-[2.5rem] md:text-6xl lg:text-[4.25rem]">
                            {nameHead}
                            {nameTail && (
                                <>
                                    {' '}
                                    <span className="text-gradient">{nameTail}</span>
                                </>
                            )}
                        </h1>
                        {site.tagline && (
                            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted text-pretty">
                                {site.tagline}
                            </p>
                        )}

                        <form
                            action="/cari"
                            method="get"
                            role="search"
                            className="mt-8 flex max-w-xl items-center gap-2 rounded-full border border-line bg-surface p-1.5 pl-5 shadow-soft focus-within:border-brand"
                        >
                            <Icon name="search" className="size-5 shrink-0 text-slate" />
                            <label htmlFor="q-home" className="sr-only">
                                Cari informasi
                            </label>
                            <input
                                id="q-home"
                                name="q"
                                type="search"
                                minLength={3}
                                required
                                placeholder="Cari berita, dokumen, atau layanan"
                                className="min-w-0 flex-1 bg-transparent py-2 text-base outline-none placeholder:text-faint"
                            />
                            <button type="submit" className="btn btn-primary">
                                Cari
                            </button>
                        </form>
                        <p className="mt-4 flex flex-wrap items-center gap-2 text-sm text-muted">
                            <span>Sering dicari:</span>
                            {shortcuts.map((shortcut) => (
                                <Link
                                    key={shortcut.href}
                                    href={shortcut.href}
                                    className="rounded-full border border-line bg-surface px-3 py-1 font-semibold text-ink-2 no-underline hover:border-brand hover:text-brand-dark"
                                >
                                    {shortcut.label}
                                </Link>
                            ))}
                        </p>
                    </div>

                    <HeroVisual lead={lead} />
                </div>
            </section>

            {announcements.length > 0 && (
                <section aria-labelledby="pengumuman" className="container-page">
                    <div className="card flex flex-col gap-4 border-l-4 border-l-gold p-5 md:flex-row md:items-center md:gap-6">
                        <h2 id="pengumuman" className="flex shrink-0 items-center gap-3 font-bold">
                            <span className="icon-tile bg-gold-soft text-warn">
                                <Icon name="megaphone" />
                            </span>
                            Pengumuman
                        </h2>
                        <ul className="flex flex-col gap-2 md:flex-row md:flex-wrap md:gap-x-8">
                            {announcements.map((post) => (
                                <li key={post.id}>
                                    <Link
                                        href={`/berita/${post.slug}`}
                                        className="font-semibold hover:text-brand-dark hover:underline"
                                    >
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

            <section aria-labelledby="layanan" className="reveal container-page pt-20">
                <SectionHeading
                    id="layanan"
                    kicker="Layanan"
                    title="Yang bisa Anda urus"
                    tone="tanpa harus ke kantor"
                />
                <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    <Link
                        href="/ppid/permohonan"
                        className="group relative flex flex-col overflow-hidden rounded-xl bg-brand p-7 text-white no-underline shadow-lift md:col-span-2 lg:col-span-1 lg:row-span-2"
                    >
                        <Blocks mono className="absolute -right-8 -bottom-8 size-44 text-white/10" />
                        <span className="icon-tile bg-white/15 text-white">
                            <Icon name="file" />
                        </span>
                        <span className="mt-6 text-2xl leading-tight font-extrabold tracking-tight">
                            Permohonan informasi publik
                        </span>
                        <span className="mt-3 max-w-sm leading-relaxed text-white/85">
                            Minta data, dokumen, atau salinan keputusan dinas. Anda menerima nomor tiket untuk memantau
                            prosesnya.
                        </span>
                        <span className="btn btn-arrow mt-8 self-start bg-white text-ink lg:mt-auto">
                            Ajukan sekarang
                            <span className="arrow bg-brand text-white transition-transform group-hover:translate-x-0.5">
                                <Icon name="arrowRight" className="size-4" />
                            </span>
                        </span>
                    </Link>
                    {services.map((service) => (
                        <Link
                            key={service.href}
                            href={service.href}
                            className="group card flex flex-col p-6 no-underline transition-shadow hover:shadow-lift"
                        >
                            <span className="flex items-start justify-between">
                                <span className="icon-tile">
                                    <Icon name={service.icon} />
                                </span>
                                <Icon
                                    name="arrowRight"
                                    className="size-5 -rotate-45 text-slate transition-transform group-hover:rotate-0 group-hover:text-brand"
                                />
                            </span>
                            <span className="mt-5 text-lg font-bold">{service.title}</span>
                            <span className="mt-1.5 leading-relaxed text-muted">{service.body}</span>
                        </Link>
                    ))}
                </div>
            </section>

            <section aria-labelledby="berita-terbaru" className="reveal container-page pt-24">
                <SectionHeading
                    id="berita-terbaru"
                    kicker="Berita"
                    title="Kabar terbaru"
                    tone="dari dinas"
                    action={<MoreLink href="/berita">Semua berita</MoreLink>}
                />
                {latest.length > 0 ? (
                    <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
                        {latest.map((post, index) => (
                            <div key={post.id} className={index === 0 ? 'md:col-span-2 lg:row-span-2' : ''}>
                                <NewsItem post={post} large={index === 0} />
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="mt-8 text-muted">Belum ada berita yang terbit.</p>
                )}
            </section>

            <section aria-labelledby="ppid" className="reveal container-page pt-24">
                <div className="relative overflow-hidden rounded-2xl bg-ink px-6 py-12 text-white md:px-12 md:py-16">
                    <Blocks mono className="absolute -top-10 -right-10 size-56 text-white/[0.05]" />
                    <div className="relative grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
                        <div>
                            <p className="pill bg-white/10 text-cyan">PPID {site.short_name}</p>
                            <h2 id="ppid" className="display mt-5 text-4xl md:text-5xl">
                                Informasi publik adalah hak Anda,{' '}
                                <span className="text-cyan">kami wajib menjawabnya</span>
                            </h2>
                            <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/75">
                                Undang-Undang Keterbukaan Informasi Publik memberi batas waktu yang jelas. Situs ini
                                menghitungnya untuk Anda.
                            </p>
                            <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-white/10 pt-8">
                                <div>
                                    <dt className="sr-only">Batas waktu jawaban</dt>
                                    <dd>
                                        <span className="tabular block text-5xl font-extrabold tracking-tight">10</span>
                                        <span className="mt-2 block text-sm leading-relaxed text-white/70">
                                            hari kerja, batas waktu jawaban PPID
                                        </span>
                                    </dd>
                                </div>
                                <div>
                                    <dt className="sr-only">Perpanjangan</dt>
                                    <dd>
                                        <span className="tabular block text-5xl font-extrabold tracking-tight text-cyan">
                                            +7
                                        </span>
                                        <span className="mt-2 block text-sm leading-relaxed text-white/70">
                                            hari kerja perpanjangan, hanya dengan pemberitahuan tertulis
                                        </span>
                                    </dd>
                                </div>
                            </dl>
                        </div>

                        <div className="flex flex-col">
                            <ol className="divide-y divide-white/10 rounded-xl bg-white/[0.04] px-6 ring-1 ring-white/10">
                                {steps.map(([title, body], index) => (
                                    <li key={title} className="flex gap-5 py-6">
                                        <span className="tabular text-sm font-bold text-cyan">0{index + 1}</span>
                                        <span>
                                            <span className="block text-lg font-bold">{title}</span>
                                            <span className="mt-1 block leading-relaxed text-white/70">{body}</span>
                                        </span>
                                    </li>
                                ))}
                            </ol>
                            <div className="mt-6 flex flex-wrap gap-3">
                                <Link
                                    href="/ppid/permohonan"
                                    className="btn btn-arrow bg-white text-ink hover:bg-cyan-tint"
                                >
                                    Ajukan permohonan
                                    <span className="arrow bg-brand text-white">
                                        <Icon name="arrowRight" className="size-4" />
                                    </span>
                                </Link>
                                <Link href="/ppid" className="btn border-white/25 text-white hover:border-white">
                                    Daftar informasi publik
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="reveal container-page grid gap-12 pt-24 lg:grid-cols-[1.25fr_1fr]">
                <div aria-labelledby="dokumen-terbaru">
                    <SectionHeading
                        id="dokumen-terbaru"
                        kicker="Dokumen"
                        title="Baru diunggah"
                        action={<MoreLink href="/dokumen">Semua dokumen</MoreLink>}
                        compact
                    />
                    <div className="mt-8">
                        {documents.length > 0 ? (
                            <DocumentTable documents={documents} showKind={false} />
                        ) : (
                            <EmptyState title="Dokumen publik sedang diunggah">
                                Bila Anda membutuhkan dokumen tertentu sekarang, ajukan lewat{' '}
                                <Link href="/ppid/permohonan" className="link">
                                    permohonan informasi
                                </Link>
                                .
                            </EmptyState>
                        )}
                    </div>
                </div>

                {photos.length > 0 && (
                    <div aria-labelledby="galeri">
                        <SectionHeading
                            id="galeri"
                            kicker="Galeri"
                            title="Dokumentasi kegiatan"
                            action={<MoreLink href="/galeri">Buka galeri</MoreLink>}
                            compact
                        />
                        <ul className="mt-8 grid grid-cols-2 gap-3">
                            {photos.map((photo, index) => {
                                const wide = index === 0 && photos.length % 2 === 1;
                                return (
                                    <li key={photo.id} className={wide ? 'col-span-2' : ''}>
                                        <figure className="group relative overflow-hidden rounded-lg">
                                            <img
                                                src={storageUrl(photo.image_path)}
                                                alt={photo.alt_text ?? ''}
                                                loading="lazy"
                                                className={`w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${wide ? 'aspect-[16/9]' : 'aspect-square'}`}
                                            />
                                            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 to-transparent px-4 pt-10 pb-3 text-sm font-semibold text-white">
                                                <span className="line-clamp-2">{photo.title}</span>
                                            </figcaption>
                                        </figure>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                )}
            </section>

            <section aria-labelledby="tautan" className="reveal container-page pt-24">
                <h2 id="tautan" className="text-center text-sm font-bold tracking-[0.08em] text-slate uppercase">
                    Layanan pemerintah terkait
                </h2>
                <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                    {partners.map((partner) => (
                        <li key={partner.href}>
                            <a
                                href={partner.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="card grid h-24 place-items-center px-5 transition-shadow hover:shadow-lift"
                            >
                                <img
                                    src={partner.src}
                                    alt={`${partner.name} (membuka tab baru)`}
                                    loading="lazy"
                                    className="max-h-14 w-auto max-w-full object-contain"
                                />
                            </a>
                        </li>
                    ))}
                </ul>
            </section>
        </>
    );
}

function HeroVisual({ lead }: { lead: PostCard | undefined }) {
    return (
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <Blocks className="absolute -top-8 -right-4 z-10 size-24 md:-right-8 md:size-28" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-gradient-to-br from-brand to-cyan shadow-lift sm:aspect-square">
                {lead?.cover_path ? (
                    <img
                        src={storageUrl(lead.cover_path)}
                        alt=""
                        className="size-full object-cover"
                        fetchPriority="high"
                    />
                ) : (
                    <div className="grid size-full place-items-center">
                        <img src="/images/logo-512.png" alt="" className="w-1/2 rounded-2xl bg-white p-6" />
                    </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
            </div>

            {lead && (
                <Link
                    href={`/berita/${lead.slug}`}
                    className="group card absolute right-4 -bottom-8 left-4 block p-5 no-underline shadow-lift sm:right-auto sm:-left-6 sm:max-w-sm md:-left-10"
                >
                    <span className="flex items-center gap-2 text-xs font-bold text-brand">
                        <span className="relative flex size-2">
                            <span className="absolute inset-0 animate-ping rounded-full bg-cyan opacity-60 motion-reduce:animate-none" />
                            <span className="relative size-2 rounded-full bg-cyan" />
                        </span>
                        Berita terbaru · {formatDate(lead.published_at)}
                    </span>
                    <span className="mt-2 line-clamp-2 block leading-snug font-bold group-hover:text-brand-dark">
                        {lead.title}
                    </span>
                </Link>
            )}

            <div className="card absolute top-8 -left-4 hidden items-center gap-3 px-4 py-3 shadow-lift sm:flex md:-left-10">
                <span className="icon-tile size-10 bg-cyan-tint text-brand">
                    <Icon name="clock" className="size-5" />
                </span>
                <span className="text-sm leading-tight">
                    <span className="block font-bold">Maks. 10 hari kerja</span>
                    <span className="text-muted">jawaban permohonan informasi</span>
                </span>
            </div>
        </div>
    );
}

function SectionHeading({
    id,
    kicker,
    title,
    tone,
    action,
    compact = false,
}: {
    id: string;
    kicker: string;
    title: string;
    tone?: string;
    action?: ReactNode;
    compact?: boolean;
}) {
    return (
        <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
                <p className="pill">{kicker}</p>
                <h2 id={id} className={`display mt-4 ${compact ? 'text-3xl' : 'text-4xl md:text-5xl'}`}>
                    {title}
                    {tone && <span className="tone"> {tone}</span>}
                </h2>
            </div>
            {action}
        </div>
    );
}

function MoreLink({ href, children }: { href: string; children: ReactNode }) {
    return (
        <Link href={href} className="btn btn-secondary btn-arrow">
            {children}
            <span className="arrow">
                <Icon name="arrowRight" className="size-4" />
            </span>
        </Link>
    );
}
