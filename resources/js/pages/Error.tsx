import { Link } from '@inertiajs/react';

const copy: Record<number, { title: string; body: string }> = {
    403: { title: 'Akses ditolak', body: 'Anda tidak memiliki izin untuk membuka halaman ini.' },
    404: {
        title: 'Halaman tidak ditemukan',
        body: 'Alamat yang Anda buka mungkin salah ketik, atau halamannya sudah dipindahkan.',
    },
    419: { title: 'Halaman sudah kedaluwarsa', body: 'Muat ulang halaman, lalu coba lagi.' },
    429: { title: 'Terlalu banyak permintaan', body: 'Tunggu beberapa menit sebelum mencoba lagi.' },
    500: { title: 'Terjadi kesalahan di server', body: 'Kesalahan sudah tercatat. Coba lagi beberapa saat lagi.' },
    503: { title: 'Situs sedang dalam pemeliharaan', body: 'Kami akan segera kembali.' },
};

export default function Error({ error }: { error: { status: number; message: string } }) {
    const text = copy[error.status] ?? { title: 'Terjadi kesalahan', body: error.message };

    return (
        <div className="container-page py-16 md:py-24">
            <p className="tabular kicker">Kesalahan {error.status}</p>
            <h1 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight md:text-4xl">{text.title}</h1>
            <p className="mt-4 max-w-xl text-lg text-muted">{text.body}</p>

            {error.status === 404 && (
                <form action="/cari" method="get" role="search" className="mt-8 max-w-xl">
                    <label htmlFor="q-error" className="font-semibold">
                        Cari halaman yang Anda maksud
                    </label>
                    <div className="mt-2 flex gap-2">
                        <input id="q-error" name="q" type="search" minLength={3} required className="field-input" />
                        <button type="submit" className="btn btn-primary">
                            Cari
                        </button>
                    </div>
                </form>
            )}

            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2">
                <li>
                    <Link href="/" className="link font-semibold">
                        Kembali ke beranda
                    </Link>
                </li>
                <li>
                    <Link href="/kontak" className="link">
                        Laporkan masalah
                    </Link>
                </li>
            </ul>
        </div>
    );
}
