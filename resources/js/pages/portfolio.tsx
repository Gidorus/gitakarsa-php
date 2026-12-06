import { PageHero } from '@/components/marketing/page-hero';
import { PortfolioSection } from '@/components/marketing/portfolio-section';
import { SiteSeo } from '@/components/marketing/seo';
import type { SitePageProps } from '@/types/gitakarsa';

export default function PortfolioPage({ portfolio }: SitePageProps) {
    return (
        <>
            <SiteSeo
                title="Portfolio Gitakarsa | Dokumentasi Event Pontianak"
                description="Jelajahi dokumentasi proyek sound system dan event Gitakarsa di Pontianak, Kalimantan Barat."
                path="/portfolio"
            />
            <PageHero
                kicker="Portfolio"
                title="Our Latest Projects"
                description="Setiap acara memiliki cerita. Kami hadir untuk mendukung kualitas audio di setiap momen."
            />
            <PortfolioSection items={portfolio} heading={false} />
        </>
    );
}
