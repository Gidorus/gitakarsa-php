import { Link } from '@inertiajs/react';
import { PageHero } from '@/components/marketing/page-hero';
import { SiteSeo } from '@/components/marketing/seo';
import type { SiteService } from '@/types/gitakarsa';

export default function ServiceShow({ service }: { service: SiteService }) {
    return (
        <>
            <SiteSeo
                title={`${service.name} | Gitakarsa Pontianak`}
                description={service.short}
                path={`/layanan/${service.slug}`}
            />
            <PageHero
                kicker="Layanan"
                title={service.name}
                description={service.short}
            />
            <section className="gk-container grid gap-12 py-20 lg:grid-cols-[1.1fr_0.9fr]">
                <div>
                    <h2 className="gk-display text-3xl font-bold">
                        Detail layanan
                    </h2>
                    <p className="mt-5 text-base leading-8 text-[#f4efe4]/75">
                        {service.description}
                    </p>
                    <ul className="mt-8 space-y-3">
                        {service.points.map((point) => (
                            <li
                                key={point}
                                className="flex gap-3 text-sm leading-7 text-[#f4efe4]/80"
                            >
                                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#e8c47a]" />
                                {point}
                            </li>
                        ))}
                    </ul>
                    <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                        <Link href="/kontak" className="gk-btn-primary">
                            Konsultasi Sekarang
                        </Link>
                        <Link href="/portfolio" className="gk-btn-ghost">
                            Lihat Portfolio
                        </Link>
                    </div>
                </div>
                <aside className="rounded-[1.8rem] border border-[#e8c47a]/20 bg-[#10141d] p-8">
                    <p className="gk-kicker">Gitakarsa</p>
                    <p className="mt-4 text-sm leading-7 text-[#f4efe4]/70">
                        Diskusikan kebutuhan {service.name.toLowerCase()} untuk
                        acara di Pontianak bersama tim Gitakarsa.
                    </p>
                </aside>
            </section>
        </>
    );
}
