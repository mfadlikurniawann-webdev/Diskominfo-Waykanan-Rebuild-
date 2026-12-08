import type { AuthUser, Site } from './models';

declare module '@inertiajs/core' {
    export interface InertiaConfig {
        sharedPageProps: {
            site: Site;
            auth: { user: AuthUser | null };
            status: string | null;
            errors: Record<string, string>;
        };
        flashDataType: {
            toast?: string;
            submitted?: { ticket: string; email: string; due_at: string };
        };
    }
}
