import type { ReactNode } from 'react';
import ProfileNav from './ProfileNav';

export default function ProfileShell({ children }: { children: ReactNode }) {
    return (
        <div className="container-page grid gap-10 py-10 lg:grid-cols-[15rem_1fr] lg:gap-16">
            <div className="order-last lg:order-first">
                <ProfileNav />
            </div>
            <div className="min-w-0">{children}</div>
        </div>
    );
}
