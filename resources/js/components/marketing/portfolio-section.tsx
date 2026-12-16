import { ArrowUpRight, Expand, MapPin } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Lightbox } from '@/components/marketing/lightbox';
import { Reveal } from '@/components/marketing/reveal';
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
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    const counts = useMemo(() => {
        const map: Record<string, number> = { all: items.length };
        for (const item of items) {
            map[item.category] = (map[item.category] ?? 0) + 1;
        }
        return map;
    }, [items]);

    const visible = useMemo(
        () =>
            filter === 'all'
                ? items
                : items.filter((item) => item.category === filter),
        [filter, items],
    );

    const active =
        activeIndex !== null && visible[activeIndex]
            ? visible[activeIndex]
            : null;

    const handleFilterChange = (nextFilter: (typeof filters)[number]['id']) => {
        setFilter(nextFilter);
        setActiveIndex(null);
    };

    return (
        <section id="portfolio" className="py-24 md:py-32">
            <div className="gk-container">
                <Reveal className="flex flex-wrap items-end justify-between gap-6">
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
                        {filters.map((item) => {
                            const count = counts[item.id] ?? 0;

                            return (
                                <button
                                    key={item.id}
                                    type="button"
                                    role="tab"
                                    aria-selected={filter === item.id}
                                    className={`min-h-10 shrink-0 rounded-full px-4 text-xs font-semibold transition-all duration-300 ${
                                        filter === item.id
                                            ? 'scale-[1.02] bg-gradient-to-r from-[#e8c47a] to-[#c4923a] text-[#1a1408] shadow-[0_6px_20px_rgba(232,196,122,0.28)]'
                                            : 'border border-white/15 text-[#f4efe4]/75 hover:border-[#e8c47a]/50 hover:text-white'
                                    }`}
                                    onClick={() => handleFilterChange(item.id)}
                                >
                                    <span>{item.label}</span>
                                    <span
                                        className={`ml-1.5 text-[10px] ${
                                            filter === item.id
                                                ? 'text-[#1a1408]/75'
                                                : 'text-[#e8c47a]/80'
                                        }`}
                                    >
                                        ({count})
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </Reveal>

                <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {visible.map((item, itemIndex) => (
                        <Reveal
                            key={item.id}
                            delay={Math.min(itemIndex * 60, 360)}
                            direction="scale"
                        >
                            <button
                                type="button"
                                className="group flex h-full w-full flex-col overflow-hidden rounded-3xl border border-[#e8c47a]/20 bg-[#0d111a] text-left transition-all duration-500 hover:-translate-y-1.5 hover:border-[#e8c47a]/60 hover:shadow-[0_18px_40px_rgba(232,196,122,0.16)]"
                                onClick={() => setActiveIndex(itemIndex)}
                            >
                                <div className="relative aspect-[1.28] w-full overflow-hidden">
                                    <img
                                        src={item.image}
                                        alt={`${item.categoryLabel} — ${item.title}`}
                                        loading="lazy"
                                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10" />
                                    <span className="absolute top-3.5 right-3.5 inline-flex size-9 translate-y-1 items-center justify-center rounded-full border border-white/20 bg-black/55 text-[#e8c47a] opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                                        <Expand className="size-4" />
                                    </span>
                                </div>
                                <div className="flex flex-1 flex-col p-5">
                                    <p className="text-[10px] font-semibold tracking-[0.22em] text-[#e8c47a] uppercase">
                                        {item.categoryLabel}
                                    </p>
                                    <h3 className="gk-display mt-1 text-lg font-bold text-white transition-colors group-hover:text-[#f6dfb0]">
                                        {item.title}
                                    </h3>
                                    <p className="mt-2 line-clamp-3 text-sm leading-6 text-[#f4efe4]/70">
                                        {item.description ??
                                            `Dukungan audio dan kebutuhan event untuk ${item.categoryLabel.toLowerCase()}.`}
                                    </p>
                                    {item.location ? (
                                        <p className="mt-3 flex items-center gap-1 text-xs text-white/55">
                                            <MapPin className="size-3 text-[#e8c47a]/80" />
                                            <span>{item.location}</span>
                                        </p>
                                    ) : item.placeholder ? (
                                        <p className="mt-3 text-xs text-white/55">
                                            Ilustrasi portfolio
                                        </p>
                                    ) : null}
                                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#e8c47a]">
                                        Lihat detail
                                        <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                    </span>
                                </div>
                            </button>
                        </Reveal>
                    ))}
                </div>
            </div>
            <Lightbox
                item={active}
                onClose={() => setActiveIndex(null)}
                onPrev={
                    visible.length > 1
                        ? () =>
                              setActiveIndex((current) =>
                                  current === null
                                      ? null
                                      : (current - 1 + visible.length) %
                                        visible.length,
                              )
                        : undefined
                }
                onNext={
                    visible.length > 1
                        ? () =>
                              setActiveIndex((current) =>
                                  current === null
                                      ? null
                                      : (current + 1) % visible.length,
                              )
                        : undefined
                }
            />
        </section>
    );
}
