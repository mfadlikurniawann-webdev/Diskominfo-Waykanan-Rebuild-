const zone = 'Asia/Jakarta';

const dateFormat = new Intl.DateTimeFormat('id-ID', { timeZone: zone, day: 'numeric', month: 'long', year: 'numeric' });
const shortDateFormat = new Intl.DateTimeFormat('id-ID', {
    timeZone: zone,
    day: 'numeric',
    month: 'short',
    year: 'numeric',
});
const timeFormat = new Intl.DateTimeFormat('id-ID', { timeZone: zone, hour: '2-digit', minute: '2-digit' });

export function formatDate(value: string | null | undefined): string {
    return value ? dateFormat.format(new Date(value)) : '';
}

export function formatShortDate(value: string | null | undefined): string {
    return value ? shortDateFormat.format(new Date(value)) : '';
}

export function formatDateTime(value: string | null | undefined): string {
    if (!value) return '';
    const date = new Date(value);
    return `${dateFormat.format(date)}, ${timeFormat.format(date).replace(':', '.')} WIB`;
}

export function fileSize(bytes: number): string {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
    return `${(bytes / 1024 / 1024).toFixed(1).replace('.', ',')} MB`;
}

export function storageUrl(path: string | null | undefined): string {
    return path ? `/storage/${path}` : '';
}

export function lines(text: string | null | undefined): string[] {
    return (text ?? '')
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean);
}

export function telHref(phone: string): string {
    return `tel:${phone.replace(/[^0-9+]/g, '')}`;
}

export function withoutEmpty(data: Record<string, unknown>): Record<string, string> {
    const out: Record<string, string> = {};
    for (const [key, value] of Object.entries(data)) {
        if ((typeof value === 'string' && value !== '') || typeof value === 'number') out[key] = String(value);
    }
    return out;
}

export const requestStatusLabel: Record<string, string> = {
    diterima: 'Diterima',
    diproses: 'Sedang diproses',
    selesai: 'Selesai',
    ditolak: 'Ditolak',
};

export const formatLabel: Record<string, string> = {
    melihat: 'Melihat/membaca langsung',
    salinan_cetak: 'Salinan cetak',
    salinan_digital: 'Salinan digital',
};

export const deliveryLabel: Record<string, string> = {
    ambil_langsung: 'Diambil langsung',
    email: 'Dikirim lewat email',
    pos: 'Dikirim lewat pos',
};
