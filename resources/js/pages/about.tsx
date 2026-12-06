import { Link } from '@inertiajs/react';
import { PageHero } from '@/components/marketing/page-hero';
import { SiteSeo } from '@/components/marketing/seo';
import { WhySection } from '@/components/marketing/why-section';

export default function About() {
    return (
        <>
            <SiteSeo
                title="Tentang Gitakarsa | Sound System Pontianak"
                description="Kenali Gitakarsa, penyedia jasa sound system dan entertainment di Pontianak, Kalimantan Barat."
                path="/tentang"
            />
            <PageHero
                kicker="About Us"
                title="Menghadirkan Kualitas Audio untuk Setiap Momen Berharga."
                description="Gitakarsa berfokus pada kebutuhan sound system, entertainment, dan layanan pendukung acara di Pontianak."
            />
            <section className="gk-container grid gap-12 py-20 lg:grid-cols-2">
                <img
                    src="/images/about-scene.svg"
                    alt="Placeholder dokumentasi aktivitas Gitakarsa"
                    className="h-[26rem] w-full rounded-[1.8rem] object-cover"
                />
                <div>
                    <h2 className="gk-display text-3xl font-bold">
                        Tentang Gitakarsa
                    </h2>
                    <p className="mt-5 text-base leading-8 text-[#f4efe4]/75">
                        Gitakarsa merupakan penyedia layanan sound system dan
                        entertainment yang berfokus pada kebutuhan berbagai
                        jenis acara. Dengan dukungan perangkat audio dan layanan
                        yang tepat, kami berkomitmen membantu menciptakan
                        pengalaman acara yang lebih berkesan.
                    </p>
                    <p className="mt-5 text-base leading-8 text-[#f4efe4]/75">
                        Kami mendampingi individu, penyelenggara event,
                        perusahaan, komunitas, dan organisasi yang membutuhkan
                        dukungan audio profesional di Pontianak dan wilayah
                        Kalimantan Barat.
                    </p>
                    <Link href="/kontak" className="gk-btn-primary mt-8">
                        Hubungi Kami
                    </Link>
                </div>
            </section>
            <WhySection />
        </>
    );
}
