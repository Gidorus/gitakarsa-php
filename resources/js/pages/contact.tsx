import { ContactSection } from '@/components/marketing/contact-section';
import { PageHero } from '@/components/marketing/page-hero';
import { SiteSeo } from '@/components/marketing/seo';

export default function ContactPage() {
    return (
        <>
            <SiteSeo
                title="Kontak Gitakarsa | Sound System Pontianak"
                description="Hubungi Gitakarsa untuk konsultasi sound system dan entertainment di Pontianak, Kalimantan Barat."
                path="/kontak"
            />
            <PageHero
                kicker="Contact"
                title="Let's Get in Touch"
                description="Diskusikan kebutuhan sound system dan entertainment bersama Gitakarsa."
            />
            <ContactSection showHeading={false} />
        </>
    );
}
