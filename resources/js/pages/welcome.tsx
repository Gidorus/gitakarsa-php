import { AboutSection } from '@/components/marketing/about-section';
import { ContactSection } from '@/components/marketing/contact-section';
import { CtaSection } from '@/components/marketing/cta-section';
import { HeroSection } from '@/components/marketing/hero';
import { PortfolioSection } from '@/components/marketing/portfolio-section';
import { SiteSeo } from '@/components/marketing/seo';
import { ServicesSection } from '@/components/marketing/services-section';
import { WhySection } from '@/components/marketing/why-section';
import type { SitePageProps } from '@/types/gitakarsa';

export default function Welcome({ services, portfolio }: SitePageProps) {
    return (
        <>
            <SiteSeo path="/" />
            <HeroSection />
            <AboutSection />
            <ServicesSection services={services} />
            <PortfolioSection items={portfolio} />
            <WhySection />
            <CtaSection />
            <ContactSection />
        </>
    );
}
