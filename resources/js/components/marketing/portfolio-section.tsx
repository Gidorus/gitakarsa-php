import { useMemo, useState } from 'react';
import { Lightbox } from '@/components/marketing/lightbox';
import type { PortfolioCategory, PortfolioItem } from '@/types/gitakarsa';

const filters: { id: 'all' | PortfolioCategory; label: string }[] = [
    { id: 'all', label: 'Semua' },
    { id: 'wedding', label: 'Wedding Event' },
    { id: 'gathering', label: 'Gathering' },
    { id: 'entertainment', label: 'Entertainment' },
    { id: 'installation', label: 'Installation Project' },
    { id: 'other', label: 'Other Events' },
];

export function PortfolioSection({
    items,
    heading = true,
}: {
    items: PortfolioItem[];
    heading?: boolean;
}) {
    const [filter, setFilter] = useState<(typeof filters)[number]['id']>('all');
    const [active, setActive] = useState<PortfolioItem | null>(null);

    const visible = useMemo(
        () =>
            filter === 'all'
                ? items
                : items.filter((item) => item.category === filter),
        [filter, items],
    );

    return (
        <section id="portfolio" className="py-24 md:py-32">
            <div className="gk-container">
                <div className="flex flex-wrap items-end justify-between gap-6">
                    {heading ? (
                        <div className="max-w-xl">
                            <p className="gk-kicker">Showcase</p>
                            <h2 className="gk-display mt-4 text-3xl font-bold text-white sm:text-4xl">
                                Galeri Panggung &amp; Instalasi
                            </h2>
                            <p className="mt-4 text-base leading-8 text-[#f4efe4]/70">
                                Setiap acara memiliki cerita. Kami hadir untuk
                                mendukung kualitas audio di setiap momen.
                            </p>
                        </div>
                    ) : (
                        <div />
                    )}
                    <div
                        className="flex flex-wrap gap-2"
                        role="tablist"
                        aria-label="Filter portfolio"
                    >
                        {filters.map((item) => (
                            <button
                                key={item.id}
                                type="button"
                                role="tab"
                                aria-selected={filter === item.id}
                                className={`min-h-10 shrink-0 rounded-full px-4 text-xs font-semibold transition ${
                                    filter === item.id
                                        ? 'bg-gradient-to-r from-[#e8c47a] to-[#c4923a] text-[#1a1408]'
                                        : 'border border-white/15 text-[#f4efe4]/75 hover:border-[#e8c47a]/50'
                                }`}
                                onClick={() => setFilter(item.id)}
                            >
                                {item.label}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {visible.map((item) => (
                        <button
                            key={item.id}
                            type="button"
                            className="group relative overflow-hidden rounded-3xl border border-[#e8c47a]/20 bg-[#0d111a] text-left transition hover:border-[#e8c47a]/50"
                            onClick={() => setActive(item)}
                        >
                            <img
                                src={item.image}
                                alt={`${item.categoryLabel} — slot dokumentasi Gitakarsa`}
                                loading="lazy"
                                className="h-64 w-full object-cover transition duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent opacity-90 transition group-hover:opacity-100" />
                            <div className="absolute inset-x-0 bottom-0 p-5">
                                <p className="text-[10px] font-semibold tracking-[0.22em] text-[#e8c47a] uppercase">
                                    {item.categoryLabel}
                                </p>
                                <p className="gk-display mt-1 text-lg font-bold text-white">
                                    {item.title}
                                </p>
                                {item.placeholder && (
                                    <p className="mt-1 text-xs text-white/60">
                                        Placeholder siap diganti foto asli
                                    </p>
                                )}
                            </div>
                        </button>
                    ))}
                </div>
            </div>
            <Lightbox item={active} onClose={() => setActive(null)} />
        </section>
    );
}
