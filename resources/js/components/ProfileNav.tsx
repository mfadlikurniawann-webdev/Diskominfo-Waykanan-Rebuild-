import { Link, usePage } from '@inertiajs/react';

export const profileLinks = [
    { href: '/profil/tentang', label: 'Tentang Dinas' },
    { href: '/profil/visi-misi', label: 'Visi, Tujuan, dan Sasaran' },
    { href: '/profil/tugas-dan-fungsi', label: 'Tugas dan Fungsi' },
    { href: '/profil/struktur-organisasi', label: 'Struktur Organisasi' },
    { href: '/profil/pimpinan', label: 'Profil Pimpinan' },
    { href: '/profil/penghargaan', label: 'Penghargaan' },
];

export default function ProfileNav() {
    const { url } = usePage();

    return (
        <nav aria-label="Profil dinas" className="lg:sticky lg:top-24">
            <p className="kicker mb-3 px-3">Profil</p>
            <ul className="card space-y-0.5 p-2">
                {profileLinks.map((link) => {
                    const active = url.startsWith(link.href);
                    return (
                        <li key={link.href}>
                            <Link
                                href={link.href}
                                aria-current={active ? 'page' : undefined}
                                className={`block rounded-lg px-3.5 py-2.5 text-[0.9375rem] no-underline ${
                                    active
                                        ? 'bg-brand-tint font-semibold text-brand-dark'
                                        : 'text-muted hover:bg-paper hover:text-ink'
                                }`}
                            >
                                {link.label}
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}
