import PageHeader from '@/components/PageHeader';
import ProfileShell from '@/components/ProfileShell';
import { formatDate } from '@/lib/format';

type Props = {
    page: { slug: string; title: string; summary: string | null; body_html: string; updated_at: string };
};

export default function ProfilePage({ page }: Props) {
    return (
        <>
            <PageHeader
                title={page.title}
                lead={page.summary}
                crumbs={[{ label: 'Profil', href: '/profil/tentang' }, { label: page.title }]}
            />
            <ProfileShell>
                <div className="prose-id max-w-[44rem]" dangerouslySetInnerHTML={{ __html: page.body_html }} />
                <p className="mt-10 border-t border-line pt-4 text-sm text-muted">
                    Diperbarui {formatDate(page.updated_at)}.
                </p>
            </ProfileShell>
        </>
    );
}
