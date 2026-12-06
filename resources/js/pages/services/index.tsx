import { SiteSeo } from '@/components/marketing/seo';
import { ServicesSection } from '@/components/marketing/services-section';
import { PageHero } from '@/components/marketing/page-hero';
import type { SitePageProps } from '@/types/gitakarsa';

export default function ServicesIndex({ services }: SitePageProps) {
    return (
        <>
            <SiteSeo
                title="Layanan Gitakarsa | Sound System & Entertainment"
                description="Layanan rental sound system, event project, entertainment, instalasi, dan maintenance audio di Pontianak."
                path="/layanan"
            />
            <PageHero
                kicker="Services"
                title="Layanan Kami"
                description="Dukungan audio dan entertainment yang disusun sesuai kebutuhan acara, instalasi, dan perawatan perangkat."
            />
            <ServicesSection services={services} showHeading={false} />
        </>
    );
}
