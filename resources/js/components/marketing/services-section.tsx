import { Link, usePage } from '@inertiajs/react';
import { ArrowUpRight, Check, LayoutGrid, ListFilter } from 'lucide-react';
import { useState } from 'react';
import { whatsappUrl } from '@/lib/whatsapp';
import type { SiteService } from '@/types/gitakarsa';

const serviceMeta: Record<string, { idealFor: string }> = {
    'sound-system-rental': { idealFor: 'Indoor & Outdoor Event' },
    'event-project': { idealFor: 'Wedding & Corporate Gathering' },
    entertainment: { idealFor: 'Live Band, MC & Hiburan' },
    'installation-project': { idealFor: 'Aula, Kafe, Kantor & Venue' },
    'maintenance-service': { idealFor: 'Perangkat Venue & Rental' },
};

export function ServicesSection({
    services,
    showHeading = true,
}: {
    services: SiteService[];
    showHeading?: boolean;
}) {
    const { contact } = usePage().props;
    const [viewMode, setViewMode] = useState<'table' | 'cards'>('table');

    return (
        <section
            id="services"
            className="border-y border-[#e8c47a]/15 bg-[#080b13] py-24 md:py-32"
        >
            <div className="gk-container">
                <div className="flex flex-wrap items-end justify-between gap-6">
                    {showHeading ? (
                        <div className="max-w-2xl">
                            <p className="gk-kicker">Katalog Terstruktur</p>
                            <h2 className="gk-display mt-4 text-3xl font-bold text-white sm:text-4xl">
                                Perbandingan Layanan Gitakarsa
                            </h2>
                        </div>
                    ) : (
                        <div />
                    )}

                    <div
                        className="inline-flex rounded-xl border border-[#e8c47a]/25 bg-[#10141d] p-1"
                        role="tablist"
                        aria-label="Mode tampilan layanan"
                    >
                        <button
                            type="button"
                            role="tab"
                            aria-selected={viewMode === 'table'}
                            onClick={() => setViewMode('table')}
                            className={`inline-flex min-h-10 items-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold transition ${
                                viewMode === 'table'
                                    ? 'bg-gradient-to-r from-[#e8c47a] to-[#c4923a] text-[#1a1408]'
                                    : 'text-white/75 hover:text-white'
                            }`}
                        >
                            <ListFilter className="size-3.5" />
                            <span>Tabel Ringkas</span>
                        </button>
                        <button
                            type="button"
                            role="tab"
                            aria-selected={viewMode === 'cards'}
                            onClick={() => setViewMode('cards')}
                            className={`inline-flex min-h-10 items-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold transition ${
                                viewMode === 'cards'
                                    ? 'bg-gradient-to-r from-[#e8c47a] to-[#c4923a] text-[#1a1408]'
                                    : 'text-white/75 hover:text-white'
                            }`}
                        >
                            <LayoutGrid className="size-3.5" />
                            <span>Kartu</span>
                        </button>
                    </div>
                </div>

                {viewMode === 'table' ? (
                    <div className="mt-10 overflow-x-auto rounded-3xl border border-[#e8c47a]/25 bg-[linear-gradient(155deg,rgba(18,22,33,0.96),rgba(9,11,18,0.98))] shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
                        <table className="w-full min-w-[700px] text-left text-sm">
                            <thead className="border-b border-[#e8c47a]/20 bg-[#e8c47a]/[0.04] text-[11px] tracking-[0.18em] text-[#e8c47a] uppercase">
                                <tr>
                                    <th className="px-6 py-4">Layanan</th>
                                    <th className="px-6 py-4">Cocok Untuk</th>
                                    <th className="px-6 py-4">Cakupan Utama</th>
                                    <th className="px-6 py-4 text-right">
                                        Aksi
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/8">
                                {services.map((service) => {
                                    const meta = serviceMeta[service.slug];
                                    const wa = whatsappUrl(
                                        contact.whatsapp,
                                        `Halo Gitakarsa, saya ingin cek ketersediaan ${service.name}.`,
                                    );

                                    return (
                                        <tr
                                            key={service.slug}
                                            className="transition hover:bg-[#e8c47a]/[0.03]"
                                        >
                                            <td className="px-6 py-5 align-top">
                                                <Link
                                                    href={`/layanan/${service.slug}`}
                                                    className="gk-display text-base font-bold text-white transition hover:text-[#e8c47a]"
                                                >
                                                    {service.name}
                                                </Link>
                                                <p className="mt-1.5 max-w-xs text-xs leading-5 text-white/65">
                                                    {service.short}
                                                </p>
                                            </td>
                                            <td className="px-6 py-5 align-top">
                                                <span className="inline-flex rounded-full border border-[#e8c47a]/35 bg-[#e8c47a]/10 px-3 py-1 text-xs font-medium text-[#e8c47a]">
                                                    {meta?.idealFor ??
                                                        'Berbagai Skala Acara'}
                                                </span>
                                            </td>
                                            <td className="px-6 py-5 align-top">
                                                <ul className="space-y-1.5 text-xs text-[#f4efe4]/80">
                                                    {service.points.map(
                                                        (point) => (
                                                            <li
                                                                key={point}
                                                                className="flex items-start gap-2"
                                                            >
                                                                <Check className="mt-0.5 size-3.5 shrink-0 text-[#e8c47a]" />
                                                                <span>
                                                                    {point}
                                                                </span>
                                                            </li>
                                                        ),
                                                    )}
                                                </ul>
                                            </td>
                                            <td className="px-6 py-5 text-right align-top">
                                                <div className="inline-flex flex-col items-end gap-2">
                                                    <Link
                                                        href={`/layanan/${service.slug}`}
                                                        className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[#e8c47a]/40 bg-[#e8c47a]/10 px-4 text-xs font-semibold text-[#e8c47a] transition hover:bg-[#e8c47a] hover:text-[#1a1408]"
                                                    >
                                                        <span>Detail</span>
                                                        <ArrowUpRight className="size-3.5" />
                                                    </Link>
                                                    {wa && (
                                                        <a
                                                            href={wa}
                                                            className="text-[11px] text-[#f4efe4]/60 underline-offset-4 hover:text-[#e8c47a] hover:underline"
                                                        >
                                                            Tanya via WhatsApp
                                                        </a>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                        {services.map((service) => {
                            const meta = serviceMeta[service.slug];

                            return (
                                <article
                                    key={service.slug}
                                    className="flex flex-col justify-between rounded-3xl border border-[#e8c47a]/25 bg-[linear-gradient(155deg,rgba(24,28,39,0.95),rgba(10,13,20,0.98))] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#e8c47a]/60"
                                >
                                    <div>
                                        <span className="inline-flex rounded-full border border-[#e8c47a]/30 bg-[#e8c47a]/10 px-3 py-1 text-[11px] font-semibold text-[#e8c47a]">
                                            {meta?.idealFor ??
                                                'Berbagai Skala Acara'}
                                        </span>
                                        <h3 className="gk-display mt-4 text-xl font-bold text-white">
                                            {service.name}
                                        </h3>
                                        <p className="mt-2 text-xs leading-6 text-white/70">
                                            {service.description}
                                        </p>
                                        <ul className="mt-4 space-y-1.5 border-t border-white/10 pt-4 text-xs text-white/80">
                                            {service.points.map((point) => (
                                                <li
                                                    key={point}
                                                    className="flex items-start gap-2"
                                                >
                                                    <Check className="mt-0.5 size-3.5 shrink-0 text-[#e8c47a]" />
                                                    <span>{point}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <Link
                                        href={`/layanan/${service.slug}`}
                                        className="mt-6 inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border border-[#e8c47a]/40 text-xs font-semibold text-[#e8c47a] transition hover:bg-[#e8c47a] hover:text-[#1a1408]"
                                    >
                                        <span>Lihat detail layanan</span>
                                        <ArrowUpRight className="size-3.5" />
                                    </Link>
                                </article>
                            );
                        })}
                    </div>
                )}
            </div>
        </section>
    );
}
