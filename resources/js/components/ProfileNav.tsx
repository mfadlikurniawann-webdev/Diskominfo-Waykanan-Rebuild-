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
        <nav aria-label="Profil dinas" className="lg:sticky lg:top-6">
            <p className="kicker mb-3">Profil</p>
            <ul className="border-l border-line">
                {profileLinks.map((link) => {
                    const active = url.startsWith(link.href);
                    return (
                        <li key={link.href}>
                            <Link
                                href={link.href}
                                aria-current={active ? 'page' : undefined}
                                className={`-ml-px block border-l-[3px] py-2 pl-4 text-[0.9375rem] ${
                                    active
                                        ? 'border-gold font-semibold text-ink'
                                        : 'border-transparent text-muted hover:text-ink hover:underline'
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
