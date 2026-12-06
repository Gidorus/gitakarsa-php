import type { Auth } from '@/types/auth';
import type { SiteContact, SiteService } from '@/types/gitakarsa';

declare module 'react' {
    interface InputHTMLAttributes<T> {
        passwordrules?: string;
    }
}

declare module '@inertiajs/core' {
    export interface InertiaConfig {
        sharedPageProps: {
            name: string;
            contact: SiteContact;
            services: SiteService[];
            auth: Auth;
            sidebarOpen: boolean;
            [key: string]: unknown;
        };
    }
}
