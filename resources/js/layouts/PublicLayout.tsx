import { Link, router, usePage } from '@inertiajs/react';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import Icon from '@/components/Icon';
import { profileLinks } from '@/components/ProfileNav';
import Toast from '@/components/Toast';
import { telHref } from '@/lib/format';

type NavGroup = {
    label: string;
    href?: string;
    match: string[];
    items?: { href: string; label: string; note?: string }[];
};

const nav: NavGroup[] = [
    { label: 'Profil', match: ['/profil'], items: profileLinks },
    { label: 'Berita', href: '/berita', match: ['/berita'] },
    {
        label: 'Informasi Publik',
        match: ['/ppid', '/dokumen', '/sakip'],
        items: [
            { href: '/ppid', label: 'PPID', note: 'Daftar informasi publik dan cara memintanya' },
            { href: '/ppid/permohonan', label: 'Ajukan permohonan informasi' },
            { href: '/ppid/status', label: 'Cek status permohonan' },
            { href: '/dokumen', label: 'Semua dokumen' },
            { href: '/sakip', label: 'SAKIP', note: 'Renstra, Renja, IKU, PK, LKjIP' },
        ],
    },
    { label: 'Galeri', href: '/galeri', match: ['/galeri'] },
    { label: 'Kontak', href: '/kontak', match: ['/kontak'] },
];

export default function PublicLayout({ children }: { children: ReactNode }) {
    return (
        <div className="flex min-h-screen flex-col">
            <a
                href="#isi"
                className="sr-only z-50 rounded-full bg-focus px-4 py-3 font-semibold text-ink focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
            >
                Langsung ke isi halaman
            </a>
            <OfficialBanner />
            <SiteHeader />
            <main id="isi" className="flex-1">
                {children}
            </main>
            <SiteFooter />
            <WhatsAppButton />
            <Toast />
        </div>
    );
}

function OfficialBanner() {
    const [open, setOpen] = useState(false);

    return (
        <section aria-label="Situs resmi" className="bg-ink text-[0.8125rem] text-white/80">
            <div className="container-page flex flex-wrap items-center gap-x-3 gap-y-1 py-2">
                <span className="inline-flex items-center gap-2">
                    <Icon name="shield" className="size-4 text-cyan" />
                    Situs resmi Pemerintah Kabupaten Way Kanan
                </span>
                <button
                    type="button"
                    aria-expanded={open}
                    aria-controls="cara-memastikan"
                    onClick={() => setOpen(!open)}
                    className="inline-flex items-center gap-1 font-semibold text-white underline-offset-4 hover:underline"
                >
                    Cara memastikannya
                    <Icon name="chevronDown" className={`size-3.5 transition-transform ${open ? 'rotate-180' : ''}`} />
                </button>
            </div>
            <div id="cara-memastikan" hidden={!open} className="border-t border-white/10">
                <div className="container-page grid gap-6 py-5 text-sm leading-relaxed md:grid-cols-2">
                    <p className="flex gap-3">
                        <Icon name="building" className="mt-0.5 size-5 shrink-0 text-cyan" />
                        <span>
                            <strong className="block text-white">Alamat berakhiran .go.id</strong>
                            Situs pemerintah Indonesia memakai domain .go.id. Waspadai tautan serupa dengan domain lain.
                        </span>
                    </p>
                    <p className="flex gap-3">
                        <Icon name="lock" className="mt-0.5 size-5 shrink-0 text-cyan" />
                        <span>
                            <strong className="block text-white">Koneksi aman (https)</strong>
                            Tanda gembok di bilah alamat berarti data yang Anda kirim lewat formulir dienkripsi.
                        </span>
                    </p>
                </div>
            </div>
        </section>
    );
}

function SiteHeader() {
    const { site } = usePage().props;
    const { url } = usePage();
    const [menuOpen, setMenuOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);

    useEffect(
        () =>
            router.on('navigate', () => {
                setMenuOpen(false);
                setSearchOpen(false);
            }),
        [],
    );

    const isActive = (group: NavGroup) =>
        group.match.some((prefix) => url === prefix || url.startsWith(prefix + '/') || url.startsWith(prefix + '?'));

    return (
        <header className="sticky top-0 z-40 pt-3 pb-2">
            <div className="container-page">
                <div className="flex items-center justify-between gap-2 rounded-full border border-line bg-surface/90 py-2 pr-2 pl-3 shadow-soft backdrop-blur-md sm:gap-4 md:pl-4">
                    <Link
                        href="/"
                        className="flex min-w-0 items-center gap-3 no-underline"
                        aria-label={`${site.short_name} ${site.region}, ke beranda`}
                    >
                        <img src="/images/logo-192.png" alt="" width={40} height={40} className="size-10 shrink-0" />
                        <span className="min-w-0 leading-tight">
                            <span className="block truncate font-extrabold tracking-tight">{site.short_name}</span>
                            <span className="block truncate text-xs font-medium whitespace-nowrap text-muted">
                                {site.region}
                            </span>
                        </span>
                    </Link>

                    <nav aria-label="Menu utama" className="hidden lg:block">
                        <ul className="flex items-center gap-0.5">
                            {nav.map((group) => (
                                <li key={group.label} className="relative">
                                    {group.items ? (
                                        <Dropdown group={group} active={isActive(group)} />
                                    ) : (
                                        <Link
                                            href={group.href!}
                                            aria-current={isActive(group) ? 'page' : undefined}
                                            className={navItemClass(isActive(group))}
                                        >
                                            {group.label}
                                        </Link>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div className="flex shrink-0 items-center gap-1.5">
                        <button
                            type="button"
                            onClick={() => setSearchOpen(!searchOpen)}
                            aria-expanded={searchOpen}
                            aria-controls="cari-situs"
                            aria-label={searchOpen ? 'Tutup pencarian' : 'Cari di situs ini'}
                            className="grid size-10 place-items-center rounded-full text-ink-2 hover:bg-paper"
                        >
                            <Icon name={searchOpen ? 'close' : 'search'} />
                        </button>
                        <Link href="/ppid/permohonan" className="btn btn-primary hidden md:inline-flex">
                            Ajukan permohonan
                        </Link>
                        <button
                            type="button"
                            onClick={() => setMenuOpen(!menuOpen)}
                            aria-expanded={menuOpen}
                            aria-controls="menu-ponsel"
                            className="inline-flex h-10 items-center gap-2 rounded-full bg-ink px-3 text-sm font-semibold text-white sm:px-4 lg:hidden"
                        >
                            <Icon name={menuOpen ? 'close' : 'menu'} className="size-4" />
                            <span className="sr-only sm:not-sr-only">Menu</span>
                        </button>
                    </div>
                </div>

                <div id="cari-situs" hidden={!searchOpen} className="card mt-2 p-3 shadow-lift">
                    <form action="/cari" method="get" role="search" className="flex gap-2">
                        <label htmlFor="q-header" className="sr-only">
                            Cari di situs ini
                        </label>
                        <input
                            id="q-header"
                            name="q"
                            type="search"
                            minLength={3}
                            required
                            placeholder="Cari berita, dokumen, atau halaman"
                            className="field-input rounded-full"
                            ref={(el) => {
                                if (el && searchOpen) el.focus();
                            }}
                        />
                        <button type="submit" className="btn btn-primary">
                            Cari
                        </button>
                    </form>
                </div>

                <nav
                    id="menu-ponsel"
                    aria-label="Menu utama"
                    hidden={!menuOpen}
                    className="card mt-2 max-h-[75vh] overflow-y-auto p-2 shadow-lift lg:hidden"
                >
                    <ul>
                        {nav.map((group) => (
                            <li key={group.label} className="border-b border-line-soft last:border-0">
                                {group.items ? (
                                    <div className="px-3 py-3">
                                        <p className="kicker">{group.label}</p>
                                        <ul className="mt-1">
                                            {group.items.map((item) => (
                                                <li key={item.href}>
                                                    <Link
                                                        href={item.href}
                                                        className="block rounded-md py-2 text-[1.0625rem] text-ink-2 no-underline hover:text-brand"
                                                    >
                                                        {item.label}
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ) : (
                                    <Link
                                        href={group.href!}
                                        className="flex items-center justify-between rounded-md px-3 py-3.5 text-[1.0625rem] font-bold no-underline hover:text-brand"
                                    >
                                        {group.label}
                                        <Icon name="arrowRight" className="size-4 text-slate" />
                                    </Link>
                                )}
                            </li>
                        ))}
                    </ul>
                    <Link href="/ppid/permohonan" className="btn btn-primary m-2 flex md:hidden">
                        Ajukan permohonan informasi
                    </Link>
                </nav>
            </div>
        </header>
    );
}

function navItemClass(active: boolean) {
    return `inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-[0.9375rem] font-semibold no-underline transition-colors ${
        active ? 'bg-brand-tint text-brand-dark' : 'text-ink-2 hover:bg-paper hover:text-ink'
    }`;
}

function Dropdown({ group, active }: { group: NavGroup; active: boolean }) {
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);
    const id = `menu-${group.label.toLowerCase().replace(/\s+/g, '-')}`;

    useEffect(() => {
        if (!open) return;
        const close = (event: MouseEvent | KeyboardEvent) => {
            if (
                event instanceof KeyboardEvent ? event.key === 'Escape' : !ref.current?.contains(event.target as Node)
            ) {
                setOpen(false);
            }
        };
        document.addEventListener('mousedown', close);
        document.addEventListener('keydown', close);
        return () => {
            document.removeEventListener('mousedown', close);
            document.removeEventListener('keydown', close);
        };
    }, [open]);

    useEffect(() => router.on('navigate', () => setOpen(false)), []);

    return (
        <div ref={ref}>
            <button
                type="button"
                aria-expanded={open}
                aria-controls={id}
                onClick={() => setOpen(!open)}
                className={navItemClass(active || open)}
            >
                {group.label}
                <Icon name="chevronDown" className={`size-4 transition-transform ${open ? 'rotate-180' : ''}`} />
            </button>
            <div
                id={id}
                hidden={!open}
                className="card absolute top-full left-1/2 z-40 mt-3 w-80 -translate-x-1/2 p-2 shadow-lift"
            >
                <ul>
                    {group.items!.map((item) => (
                        <li key={item.href}>
                            <Link
                                href={item.href}
                                className="block rounded-lg px-3.5 py-2.5 no-underline hover:bg-paper hover:text-brand-dark"
                            >
                                <span className="font-semibold">{item.label}</span>
                                {item.note && <span className="mt-0.5 block text-sm text-muted">{item.note}</span>}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

function SiteFooter() {
    const { site } = usePage().props;
    const socials = [
        { href: site.instagram, label: 'Instagram' },
        { href: site.facebook, label: 'Facebook' },
        { href: site.youtube, label: 'YouTube' },
        { href: site.x, label: 'X' },
    ].filter((social) => social.href);

    return (
        <footer className="container-page mt-24 pb-6">
            <div className="relative overflow-hidden rounded-2xl bg-ink text-white/80">
                <div className="grid gap-6 border-b border-white/10 px-6 py-10 md:grid-cols-[1fr_auto] md:items-center md:px-12">
                    <p className="display max-w-xl text-3xl text-white md:text-4xl">
                        Butuh data atau dokumen dinas? <span className="text-cyan">Ajukan permohonan resmi</span>
                    </p>
                    <div className="flex flex-wrap gap-3">
                        <Link href="/ppid/permohonan" className="btn btn-arrow bg-white text-ink hover:bg-cyan-tint">
                            Ajukan permohonan
                            <span className="arrow bg-brand text-white">
                                <Icon name="arrowRight" className="size-4" />
                            </span>
                        </Link>
                        <Link href="/ppid/status" className="btn border-white/25 text-white hover:border-white">
                            Cek status
                        </Link>
                    </div>
                </div>

                <div className="grid gap-10 px-6 py-12 text-[0.9375rem] md:grid-cols-2 md:px-12 lg:grid-cols-[1.5fr_1fr_1fr]">
                    <div>
                        <div className="flex items-center gap-3">
                            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-white">
                                <img src="/images/logo-192.png" alt="" width={36} height={36} className="size-9" />
                            </span>
                            <p className="leading-tight font-bold text-white">
                                {site.name}
                                <span className="block text-sm font-medium text-white/60">{site.region}</span>
                            </p>
                        </div>
                        <address className="mt-6 flex max-w-sm gap-3 leading-relaxed not-italic">
                            <Icon name="pin" className="mt-0.5 size-5 shrink-0 text-cyan" />
                            {site.address}
                        </address>
                        <ul className="mt-3 space-y-3">
                            {site.phone && (
                                <li className="flex items-center gap-3">
                                    <Icon name="phone" className="size-5 text-cyan" />
                                    <a href={telHref(site.phone)} className="hover:text-white hover:underline">
                                        {site.phone}
                                    </a>
                                </li>
                            )}
                            {site.email && (
                                <li className="flex items-center gap-3">
                                    <Icon name="mail" className="size-5 text-cyan" />
                                    <a href={`mailto:${site.email}`} className="hover:text-white hover:underline">
                                        {site.email}
                                    </a>
                                </li>
                            )}
                            {site.hours && (
                                <li className="flex items-center gap-3">
                                    <Icon name="clock" className="size-5 text-cyan" />
                                    {site.hours}
                                </li>
                            )}
                        </ul>
                    </div>

                    <FooterColumn title="Layanan">
                        <li>
                            <Link href="/ppid/permohonan" className="hover:text-white hover:underline">
                                Permohonan informasi publik
                            </Link>
                        </li>
                        <li>
                            <Link href="/ppid/status" className="hover:text-white hover:underline">
                                Cek status permohonan
                            </Link>
                        </li>
                        <li>
                            <Link href="/kontak" className="hover:text-white hover:underline">
                                Kirim pesan ke dinas
                            </Link>
                        </li>
                        {site.lapor_url && (
                            <li>
                                <ExternalLink href={site.lapor_url}>Aduan SP4N-LAPOR!</ExternalLink>
                            </li>
                        )}
                        {site.survey_url && (
                            <li>
                                <ExternalLink href={site.survey_url}>Survei kepuasan masyarakat</ExternalLink>
                            </li>
                        )}
                    </FooterColumn>

                    <div>
                        <FooterColumn title="Jelajahi">
                            {[
                                ['/berita', 'Berita'],
                                ['/dokumen', 'Dokumen'],
                                ['/sakip', 'SAKIP'],
                                ['/galeri', 'Galeri'],
                                ['/profil/tentang', 'Tentang dinas'],
                            ].map(([href, label]) => (
                                <li key={href}>
                                    <Link href={href} className="hover:text-white hover:underline">
                                        {label}
                                    </Link>
                                </li>
                            ))}
                        </FooterColumn>
                        {socials.length > 0 && (
                            <div className="mt-8">
                                <FooterColumn title="Media sosial">
                                    {socials.map((social) => (
                                        <li key={social.label}>
                                            <ExternalLink href={social.href}>{social.label}</ExternalLink>
                                        </li>
                                    ))}
                                </FooterColumn>
                            </div>
                        )}
                    </div>
                </div>

                <p
                    aria-hidden="true"
                    className="pointer-events-none -mb-[0.2em] px-4 text-center text-[clamp(4rem,17vw,13rem)] leading-none font-extrabold tracking-[-0.06em] whitespace-nowrap text-white/[0.06] select-none"
                >
                    Way Kanan
                </p>
            </div>

            <div className="flex flex-wrap justify-between gap-3 px-2 pt-5 text-sm text-muted">
                <p>© {new Date().getFullYear()} Pemerintah Kabupaten Way Kanan</p>
                <p className="flex gap-5">
                    <a href="/sitemap.xml" className="hover:text-ink hover:underline">
                        Peta situs
                    </a>
                    <a href="/berita/feed.xml" className="hover:text-ink hover:underline">
                        RSS berita
                    </a>
                </p>
            </div>
        </footer>
    );
}

function FooterColumn({ title, children }: { title: string; children: ReactNode }) {
    return (
        <div>
            <p className="text-xs font-bold tracking-[0.08em] text-white/50 uppercase">{title}</p>
            <ul className="mt-4 space-y-3">{children}</ul>
        </div>
    );
}

function WhatsAppButton() {
    const { whatsapp } = usePage().props.site;
    if (!whatsapp) return null;

    return (
        <a
            href={`https://wa.me/${whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="fixed right-4 bottom-4 z-30 inline-flex items-center gap-2 rounded-full bg-[#1f9d55] py-3 pr-5 pl-3.5 font-semibold text-white shadow-lift hover:bg-[#178246] md:right-6 md:bottom-6"
        >
            <svg viewBox="0 0 24 24" className="size-6" fill="currentColor" aria-hidden="true">
                <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z" />
            </svg>
            <span className="hidden sm:inline">Tanya lewat WhatsApp</span>
            <span className="sm:hidden">WhatsApp</span>
            <span className="sr-only">(membuka tab baru)</span>
        </a>
    );
}

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-white hover:underline"
        >
            {children}
            <Icon name="external" className="size-3.5 opacity-60" />
            <span className="sr-only">(membuka tab baru)</span>
        </a>
    );
}
