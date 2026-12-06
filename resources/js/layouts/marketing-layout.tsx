import { useEffect, type PropsWithChildren } from 'react';
import { SiteFooter } from '@/components/marketing/footer';
import { SiteNavbar } from '@/components/marketing/navbar';

export default function MarketingLayout({ children }: PropsWithChildren) {
    useEffect(() => {
        const hash = window.location.hash;

        if (!hash) {
            return;
        }

        document.querySelector(hash)?.scrollIntoView();
    }, []);

    return (
        <div className="marketing-site min-h-screen">
            <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[90] focus:rounded-full focus:bg-[#e8c47a] focus:px-4 focus:py-2 focus:text-[#1a1408]"
            >
                Lewati ke konten
            </a>
            <SiteNavbar />
            <main id="main-content">{children}</main>
            <SiteFooter />
        </div>
    );
}
