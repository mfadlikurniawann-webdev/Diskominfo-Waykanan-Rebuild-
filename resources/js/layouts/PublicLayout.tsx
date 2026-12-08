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
                className="sr-only z-50 bg-focus px-4 py-3 font-semibold text-ink focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
            >
                Langsung ke isi halaman
            </a>
            <OfficialBanner />
            <SiteHeader />
            <main id="isi" className="flex-1">
                {children}
            </main>
            <SiteFooter />
            <Toast />
        </div>
    );
}

function OfficialBanner() {
    const [open, setOpen] = useState(false);

    return (
        <section aria-label="Situs resmi" className="bg-ink text-[0.8125rem] text-white/85">
            <div className="container-page flex flex-wrap items-center gap-x-2 py-1.5">
                <span>Situs resmi Pemerintah Kabupaten Way Kanan.</span>
                <button
                    type="button"
                    aria-expanded={open}
                    aria-controls="cara-memastikan"
                    onClick={() => setOpen(!open)}
                    className="inline-flex items-center gap-1 text-white underline underline-offset-2"
                >
                    Cara memastikannya
                    <Icon name="chevronDown" className={`size-3.5 transition-transform ${open ? 'rotate-180' : ''}`} />
                </button>
            </div>
            <div id="cara-memastikan" hidden={!open} className="border-t border-white/15">
                <div className="container-page grid gap-4 py-4 text-sm leading-relaxed md:grid-cols-2">
                    <p>
                        <strong className="block text-white">Alamat berakhiran .go.id</strong>
                        Situs pemerintah Indonesia memakai domain .go.id. Waspadai tautan serupa dengan domain lain.
                    </p>
                    <p>
                        <strong className="block text-white">Koneksi aman (https)</strong>
                        Tanda gembok di bilah alamat berarti data yang Anda kirim lewat formulir dienkripsi.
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
        <header className="border-b border-line bg-surface">
            <div className="container-page flex items-center justify-between gap-6 py-4">
                <Link
                    href="/"
                    className="flex items-center gap-3 no-underline"
                    aria-label={`${site.short_name} ${site.region}, ke beranda`}
                >
                    <svg viewBox="0 0 32 32" className="size-10 shrink-0" aria-hidden="true">
                        <rect width="32" height="32" rx="3" fill="#10233d" />
                        <path d="M5 25 11 13l6 12z" fill="#b9820c" />
                        <path d="M15 25l6-9 6 9z" fill="#e3c172" />
                    </svg>
                    <span className="leading-tight">
                        <span className="block text-lg font-bold tracking-tight">{site.short_name}</span>
                        <span className="block text-sm text-muted">{site.region}</span>
                    </span>
                </Link>

                <nav aria-label="Menu utama" className="hidden lg:block">
                    <ul className="flex items-center gap-1">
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

                <div className="flex items-center gap-1">
                    <button
                        type="button"
                        onClick={() => setSearchOpen(!searchOpen)}
                        aria-expanded={searchOpen}
                        aria-controls="cari-situs"
                        className="inline-flex items-center gap-2 px-3 py-2 font-semibold hover:bg-paper"
                    >
                        <Icon name={searchOpen ? 'close' : 'search'} />
                        <span className="hidden sm:inline">Cari</span>
                    </button>
                    <button
                        type="button"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-expanded={menuOpen}
                        aria-controls="menu-ponsel"
                        className="inline-flex items-center gap-2 px-3 py-2 font-semibold hover:bg-paper lg:hidden"
                    >
                        <Icon name={menuOpen ? 'close' : 'menu'} />
                        Menu
                    </button>
                </div>
            </div>

            <div id="cari-situs" hidden={!searchOpen} className="border-t border-line bg-paper">
                <form action="/cari" method="get" role="search" className="container-page flex gap-2 py-4">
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
                        className="field-input"
                        ref={(el) => {
                            if (el && searchOpen) el.focus();
                        }}
                    />
                    <button type="submit" className="btn btn-primary">
                        Cari
                    </button>
                </form>
            </div>

            <nav id="menu-ponsel" aria-label="Menu utama" hidden={!menuOpen} className="border-t border-line lg:hidden">
                <ul className="container-page divide-y divide-line-soft py-2">
                    {nav.map((group) => (
                        <li key={group.label} className="py-2">
                            {group.items ? (
                                <>
                                    <p className="kicker py-2">{group.label}</p>
                                    <ul className="pb-1">
                                        {group.items.map((item) => (
                                            <li key={item.href}>
                                                <Link
                                                    href={item.href}
                                                    className="block py-2 text-[1.0625rem] underline-offset-4 hover:underline"
                                                >
                                                    {item.label}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </>
                            ) : (
                                <Link
                                    href={group.href!}
                                    className="block py-2 text-[1.0625rem] font-semibold hover:underline"
                                >
                                    {group.label}
                                </Link>
                            )}
                        </li>
                    ))}
                </ul>
            </nav>
        </header>
    );
}

function navItemClass(active: boolean) {
    return `inline-flex items-center gap-1 px-3 py-2 text-[0.9375rem] font-semibold no-underline hover:bg-paper ${
        active ? 'text-ink shadow-[inset_0_-3px_0_var(--color-gold)]' : 'text-ink-2'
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
                className={navItemClass(active)}
            >
                {group.label}
                <Icon name="chevronDown" className={`size-4 transition-transform ${open ? 'rotate-180' : ''}`} />
            </button>
            <div
                id={id}
                hidden={!open}
                className="absolute top-full right-0 z-40 mt-2 w-80 border border-ink bg-surface py-2 shadow-[4px_4px_0_var(--color-ink)]"
            >
                <ul>
                    {group.items!.map((item) => (
                        <li key={item.href}>
                            <Link href={item.href} className="block px-4 py-2.5 no-underline hover:bg-paper">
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
        <footer className="mt-20 bg-ink text-white/85">
            <div className="tapis-band" />
            <div className="container-page grid gap-10 py-12 text-[0.9375rem] md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
                <div>
                    <p className="text-lg font-bold text-white">
                        {site.name}
                        <span className="block font-normal text-white/70">{site.region}</span>
                    </p>
                    <address className="mt-4 max-w-sm leading-relaxed not-italic">{site.address}</address>
                    <ul className="mt-4 space-y-2">
                        {site.phone && (
                            <li className="flex items-center gap-2">
                                <Icon name="phone" className="size-4 text-gold-soft" />
                                <a href={telHref(site.phone)} className="underline">
                                    {site.phone}
                                </a>
                            </li>
                        )}
                        {site.email && (
                            <li className="flex items-center gap-2">
                                <Icon name="mail" className="size-4 text-gold-soft" />
                                <a href={`mailto:${site.email}`} className="underline">
                                    {site.email}
                                </a>
                            </li>
                        )}
                        {site.hours && (
                            <li className="flex items-center gap-2">
                                <Icon name="clock" className="size-4 text-gold-soft" />
                                {site.hours}
                            </li>
                        )}
                    </ul>
                </div>

                <div>
                    <p className="font-semibold text-white">Layanan</p>
                    <ul className="mt-3 space-y-2">
                        <li>
                            <Link href="/ppid/permohonan" className="underline-offset-2 hover:underline">
                                Permohonan informasi publik
                            </Link>
                        </li>
                        <li>
                            <Link href="/ppid/status" className="underline-offset-2 hover:underline">
                                Cek status permohonan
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
                    </ul>
                </div>

                <div>
                    <p className="font-semibold text-white">Jelajahi</p>
                    <ul className="mt-3 space-y-2">
                        {[
                            ['/berita', 'Berita'],
                            ['/dokumen', 'Dokumen'],
                            ['/sakip', 'SAKIP'],
                            ['/galeri', 'Galeri'],
                            ['/profil/tentang', 'Tentang dinas'],
                        ].map(([href, label]) => (
                            <li key={href}>
                                <Link href={href} className="underline-offset-2 hover:underline">
                                    {label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                    {socials.length > 0 && (
                        <>
                            <p className="mt-6 font-semibold text-white">Media sosial</p>
                            <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
                                {socials.map((social) => (
                                    <li key={social.label}>
                                        <ExternalLink href={social.href}>{social.label}</ExternalLink>
                                    </li>
                                ))}
                            </ul>
                        </>
                    )}
                </div>
            </div>
            <div className="border-t border-white/15">
                <div className="container-page flex flex-wrap justify-between gap-3 py-5 text-sm text-white/65">
                    <p>© {new Date().getFullYear()} Pemerintah Kabupaten Way Kanan</p>
                    <p className="flex gap-4">
                        <a href="/sitemap.xml" className="hover:underline">
                            Peta situs
                        </a>
                        <a href="/berita/feed.xml" className="hover:underline">
                            RSS berita
                        </a>
                    </p>
                </div>
            </div>
        </footer>
    );
}

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 underline-offset-2 hover:underline"
        >
            {children}
            <Icon name="external" className="size-3.5 opacity-70" />
            <span className="sr-only">(membuka tab baru)</span>
        </a>
    );
}
