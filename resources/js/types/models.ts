export type Site = {
    name: string;
    short_name: string;
    region: string;
    tagline: string;
    address: string;
    phone: string;
    whatsapp: string;
    email: string;
    hours: string;
    maps_url: string;
    instagram: string;
    facebook: string;
    youtube: string;
    x: string;
    survey_url: string;
    lapor_url: string;
};

export type AuthUser = { id: number; name: string; email: string };

export type Category = { id: number; name: string; slug: string };

export type PostCard = {
    id: number;
    title: string;
    slug: string;
    summary: string;
    cover_path: string | null;
    published_at: string | null;
    category: Category | null;
};

export type DocumentKind = 'berkala' | 'serta_merta' | 'setiap_saat' | 'sakip' | 'regulasi' | 'lainnya';

export type DocumentItem = {
    id: number;
    title: string;
    description: string | null;
    kind: DocumentKind;
    year: number;
    file_type: string;
    file_size: number;
    created_at: string;
    updated_at: string;
};

export type KindOption = { value: DocumentKind; label: string };

export type GalleryItem = {
    id: number;
    kind: 'foto' | 'video';
    title: string;
    caption: string | null;
    image_path: string | null;
    alt_text: string | null;
    youtube_id: string | null;
    taken_on: string | null;
};

export type Official = {
    id: number;
    name: string;
    position: string;
    nip: string | null;
    photo_path: string | null;
    education: string | null;
    career: string | null;
    trainings: string | null;
    sort: number;
};

export type Award = {
    id: number;
    title: string;
    giver: string;
    year: number;
    description: string | null;
};

export type Page = {
    id: number;
    slug: string;
    title: string;
    summary: string | null;
    body: string;
    updated_at: string;
};

export type Message = {
    id: number;
    name: string;
    email: string;
    phone: string | null;
    subject: string;
    body: string;
    read_at: string | null;
    created_at: string;
};

export type RequestStatus = 'diterima' | 'diproses' | 'selesai' | 'ditolak';

export type InformationRequest = {
    id: number;
    ticket: string;
    name: string;
    email: string;
    phone: string;
    address: string;
    occupation: string | null;
    details: string;
    purpose: string;
    format: string;
    delivery: string;
    status: RequestStatus;
    response: string | null;
    responded_at: string | null;
    created_at: string;
    due_at: string;
    overdue: boolean;
};

export type PaginationLink = { url: string | null; label: string; page?: number; active: boolean };

export type Paginator<T> = {
    data: T[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    from: number | null;
    to: number | null;
    links: PaginationLink[];
    next_page_url: string | null;
    prev_page_url: string | null;
};
