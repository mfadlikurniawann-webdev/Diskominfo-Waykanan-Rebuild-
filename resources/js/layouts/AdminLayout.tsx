import { Link, router, usePage } from '@inertiajs/react';
import { useEffect, useState, type ReactNode } from 'react';
import Icon from '@/components/Icon';
import Toast from '@/components/Toast';

const groups = [
    {
        label: null,
        items: [{ href: '/admin', label: 'Dasbor', exact: true }],
    },
    {
        label: 'Konten',
        items: [
            { href: '/admin/berita', label: 'Berita' },
            { href: '/admin/dokumen', label: 'Dokumen' },
            { href: '/admin/galeri', label: 'Galeri' },
            { href: '/admin/halaman', label: 'Halaman profil' },
            { href: '/admin/pimpinan', label: 'Pimpinan' },
            { href: '/admin/penghargaan', label: 'Penghargaan' },
        ],
    },
    {
        label: 'Layanan',
        items: [
            { href: '/admin/permohonan', label: 'Permohonan informasi' },
            { href: '/admin/pesan', label: 'Pesan masuk' },
        ],
    },
    {
        label: 'Situs',
        items: [{ href: '/admin/pengaturan', label: 'Pengaturan' }],
    },
];

export default function AdminLayout({ children }: { children: ReactNode }) {
    const { url, props } = usePage();
    const [open, setOpen] = useState(false);
    const path = url.split('?')[0];

    useEffect(() => router.on('navigate', () => setOpen(false)), []);

    const isActive = (href: string, exact?: boolean) =>
        exact ? path === href : path === href || path.startsWith(`${href}/`);

    return (
        <div className="min-h-screen bg-paper lg:grid lg:grid-cols-[16rem_1fr]">
            <a
                href="#isi"
                className="sr-only z-50 bg-focus px-4 py-3 font-semibold text-ink focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
            >
                Langsung ke isi halaman
            </a>

            <div className="flex items-center justify-between bg-ink px-4 py-3 text-white lg:hidden">
                <span className="font-bold">{props.site.short_name} · Admin</span>
                <button
                    type="button"
                    onClick={() => setOpen(!open)}
                    aria-expanded={open}
                    aria-controls="admin-nav"
                    className="inline-flex items-center gap-2 rounded-full border border-white/30 px-3 py-1.5 text-sm"
                >
                    <Icon name={open ? 'close' : 'menu'} className="size-4" />
                    Menu
                </button>
            </div>

            <aside
                id="admin-nav"
                className={`${open ? 'block' : 'hidden'} bg-ink text-white lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col`}
            >
                <div className="hidden border-b border-white/10 px-5 py-5 lg:block">
                    <div className="flex items-center gap-3">
                        <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-white">
                            <img src="/images/logo-64.png" alt="" width={28} height={28} className="size-7" />
                        </span>
                        <span className="leading-tight">
                            <span className="block text-xs font-semibold tracking-wider text-cyan uppercase">
                                Panel admin
                            </span>
                            <span className="block font-bold">{props.site.short_name}</span>
                        </span>
                    </div>
                </div>
                <nav aria-label="Menu admin" className="flex-1 overflow-y-auto px-3 py-4">
                    {groups.map((group) => (
                        <div key={group.label ?? 'utama'} className="mb-4">
                            {group.label && (
                                <p className="px-2 pb-1 text-xs font-semibold tracking-wider text-white/50 uppercase">
                                    {group.label}
                                </p>
                            )}
                            <ul>
                                {group.items.map((item) => {
                                    const active = isActive(item.href, 'exact' in item ? item.exact : false);
                                    return (
                                        <li key={item.href}>
                                            <Link
                                                href={item.href}
                                                aria-current={active ? 'page' : undefined}
                                                className={`block rounded-lg px-3 py-2 text-[0.9375rem] no-underline ${
                                                    active
                                                        ? 'bg-brand font-semibold text-white'
                                                        : 'text-white/80 hover:bg-white/5 hover:text-white'
                                                }`}
                                            >
                                                {item.label}
                                            </Link>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    ))}
                </nav>
                <div className="border-t border-white/10 px-5 py-4 text-sm">
                    {props.auth.user && (
                        <p className="truncate text-white/70">
                            Masuk sebagai <span className="font-semibold text-white">{props.auth.user.name}</span>
                        </p>
                    )}
                    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
                        <a
                            href="/"
                            target="_blank"
                            rel="noopener"
                            className="inline-flex items-center gap-1 text-white/80 underline hover:text-white"
                        >
                            Lihat situs
                            <Icon name="external" className="size-3.5" />
                        </a>
                        <Link
                            href="/admin/keluar"
                            method="post"
                            as="button"
                            className="inline-flex items-center gap-1 text-white/80 underline hover:text-white"
                        >
                            <Icon name="logout" className="size-3.5" />
                            Keluar
                        </Link>
                    </div>
                </div>
            </aside>

            <main id="isi" className="min-w-0 px-4 py-8 md:px-8 lg:px-10">
                <div className="mx-auto max-w-6xl">{children}</div>
            </main>
            <Toast />
        </div>
    );
}
