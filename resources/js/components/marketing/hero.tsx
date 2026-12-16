import { usePage } from '@inertiajs/react';
import { MessageCircle, Sparkles, Volume2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { MouseEvent } from 'react';
import { whatsappUrl } from '@/lib/whatsapp';

const slides = [
    {
        src: '/images/hero/stage-1.jpg',
        label: 'Live Concert & FOH Mixing',
        caption: 'Line array & digital FOH console',
    },
    {
        src: '/images/hero/stage-2.jpg',
        label: 'Wedding & Ballroom Acoustics',
        caption: 'Column array & warm ballroom ambience',
    },
    {
        src: '/images/hero/stage-3.jpg',
        label: 'Corporate & Custom Installation',
        caption: 'Architectural audio & stage lighting',
    },
];

const eqBars = [
    { height: '55%', duration: '0.9s', delay: '0ms' },
    { height: '90%', duration: '1.15s', delay: '120ms' },
    { height: '65%', duration: '0.85s', delay: '240ms' },
    { height: '100%', duration: '1.25s', delay: '90ms' },
    { height: '60%', duration: '1.0s', delay: '180ms' },
];

export function HeroSection() {
    const { contact } = usePage().props;
    const [index, setIndex] = useState(0);
    const [paused, setPaused] = useState(false);
    const [spotlight, setSpotlight] = useState({ x: 50, y: 35 });

    const wa = whatsappUrl(
        contact.whatsapp,
        'Halo Gitakarsa, saya ingin konsultasi kebutuhan sound system.',
    );

    useEffect(() => {
        if (paused) {
            return;
        }

        const timer = window.setInterval(() => {
            setIndex((current) => (current + 1) % slides.length);
        }, 7000);

        return () => window.clearInterval(timer);
    }, [paused]);

    const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
        const rect = event.currentTarget.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width) * 100;
        const y = ((event.clientY - rect.top) / rect.height) * 100;
        setSpotlight({ x, y });
    };

    return (
        <section
            id="home"
            onMouseMove={handleMouseMove}
            className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-[#05060b]"
        >
            <div
                className="pointer-events-none absolute inset-0 transition-opacity duration-500"
                style={{
                    background: `radial-gradient(620px circle at ${spotlight.x}% ${spotlight.y}%, rgba(232, 196, 122, 0.16), transparent 65%)`,
                }}
                aria-hidden="true"
            />
            <div
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_78%_48%,rgba(196,146,58,0.12),transparent_45%)]"
                aria-hidden="true"
            />
            <div className="gk-grain absolute inset-0" />

            <div className="gk-container relative z-10 w-full pt-28 pb-16 md:pt-32 md:pb-20">
                <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
                    <div className="gk-fade-up">
                        <span className="inline-flex items-center gap-3 rounded-full border border-[#e8c47a]/35 bg-black/35 px-4 py-1.5 text-[11px] font-semibold tracking-[0.22em] text-[#e8c47a] uppercase backdrop-blur-md">
                            <span
                                className="inline-flex h-4 items-end gap-0.5"
                                aria-hidden="true"
                            >
                                {eqBars.map((bar, barIndex) => (
                                    <span
                                        key={barIndex}
                                        className="gk-eq-bar w-0.5 rounded-full bg-[#e8c47a]"
                                        style={{
                                            height: bar.height,
                                            animationDuration: bar.duration,
                                            animationDelay: bar.delay,
                                        }}
                                    />
                                ))}
                            </span>
                            <span>{contact.tagline}</span>
                        </span>

                        <h1 className="gk-display mt-6 max-w-3xl text-4xl leading-[1.08] font-extrabold text-white sm:text-5xl lg:text-6xl">
                            Membangun Pengalaman Panggung yang{' '}
                            <span className="bg-gradient-to-r from-[#f6dfb0] via-[#e8c47a] to-[#c4923a] bg-clip-text text-transparent">
                                Tak Terlupakan.
                            </span>
                        </h1>

                        <p className="mt-6 max-w-2xl text-base leading-8 text-[#f4efe4]/80 sm:text-lg">
                            Gitakarsa hadir sebagai penyedia jasa sound system,
                            entertainment, dan kebutuhan audio event profesional
                            di Pontianak, Kalimantan Barat.
                        </p>

                        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                            {wa ? (
                                <a
                                    href={wa}
                                    className="gk-btn-primary group hover:-translate-y-0.5"
                                >
                                    <MessageCircle className="size-4 transition-transform group-hover:scale-110" />
                                    <span>Konsultasi Eksklusif</span>
                                </a>
                            ) : (
                                <a
                                    href="#contact"
                                    className="gk-btn-primary group hover:-translate-y-0.5"
                                >
                                    <MessageCircle className="size-4 transition-transform group-hover:scale-110" />
                                    <span>Konsultasi Sekarang</span>
                                </a>
                            )}
                            <a
                                href="#portfolio"
                                className="gk-btn-ghost group hover:-translate-y-0.5"
                            >
                                <Sparkles className="size-4 text-[#e8c47a] transition-transform group-hover:rotate-12" />
                                <span>Jelajahi Portfolio</span>
                            </a>
                        </div>
                    </div>

                    <div
                        className="gk-fade-up"
                        style={{ animationDelay: '200ms' }}
                        onMouseEnter={() => setPaused(true)}
                        onMouseLeave={() => setPaused(false)}
                    >
                        <div className="relative overflow-hidden rounded-[2rem] border border-[#e8c47a]/25 bg-[#0d111a] p-2 shadow-[0_28px_90px_rgba(0,0,0,0.48)]">
                            <div className="relative aspect-[1.25] overflow-hidden rounded-[1.5rem] sm:aspect-[1.45] lg:aspect-[1.12]">
                                {slides.map((slide, slideIndex) => (
                                    <div
                                        key={slide.src}
                                        className={`absolute inset-0 transition-opacity duration-700 ${
                                            slideIndex === index
                                                ? 'opacity-100'
                                                : 'opacity-0'
                                        }`}
                                        aria-hidden={slideIndex !== index}
                                    >
                                        <img
                                            src={slide.src}
                                            alt={slide.label}
                                            className={`gk-kenburns h-full w-full object-cover ${
                                                slideIndex === index
                                                    ? 'opacity-100'
                                                    : 'opacity-0'
                                            }`}
                                        />
                                    </div>
                                ))}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-black/20" />
                                <div className="absolute top-4 right-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/45 px-3 py-1.5 text-[10px] font-semibold tracking-[0.14em] text-white/90 uppercase backdrop-blur-md">
                                    <span className="size-1.5 animate-pulse rounded-full bg-[#e8c47a]" />
                                    Sound in every moment
                                </div>
                                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
                                    <p className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.2em] text-[#e8c47a] uppercase">
                                        <Volume2 className="size-3.5" />
                                        <span>Stage 0{index + 1}</span>
                                    </p>
                                    <h2 className="gk-display mt-2 text-xl font-bold text-white sm:text-2xl">
                                        {slides[index].label}
                                    </h2>
                                    <p className="mt-1 text-sm text-white/70">
                                        {slides[index].caption}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div
                            className="mt-3 grid grid-cols-3 gap-3"
                            role="tablist"
                            aria-label="Pilihan tampilan panggung"
                        >
                            {slides.map((slide, slideIndex) => {
                                const active = index === slideIndex;

                                return (
                                    <button
                                        key={slide.src}
                                        type="button"
                                        role="tab"
                                        aria-selected={active}
                                        aria-label={`Tampilkan ${slide.label}`}
                                        onClick={() => setIndex(slideIndex)}
                                        className={`group relative overflow-hidden rounded-2xl border text-left transition-all duration-500 ${
                                            active
                                                ? 'border-[#e8c47a] bg-[#0d111a] shadow-[0_10px_28px_rgba(232,196,122,0.16)]'
                                                : 'border-white/15 bg-[#0d111a]/70 opacity-75 hover:-translate-y-0.5 hover:border-[#e8c47a]/55 hover:opacity-100'
                                        }`}
                                    >
                                        <div className="relative h-16 overflow-hidden sm:h-20">
                                            <img
                                                src={slide.src}
                                                alt=""
                                                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                            />
                                            <div className="absolute inset-0 bg-black/25" />
                                            <span className="absolute top-2 right-2 inline-flex size-5 items-center justify-center rounded-full border border-white/20 bg-black/55 text-[9px] font-bold text-[#e8c47a] backdrop-blur-sm">
                                                0{slideIndex + 1}
                                            </span>
                                        </div>
                                        <div className="p-2.5">
                                            <p className="line-clamp-1 text-[10px] leading-snug font-semibold text-white sm:text-xs">
                                                {slide.label}
                                            </p>
                                        </div>
                                        {active && !paused && (
                                            <span
                                                key={`progress-${slideIndex}`}
                                                className="gk-slide-progress absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-[#f6dfb0] to-[#c4923a]"
                                            />
                                        )}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>

            <div className="gk-wave pointer-events-none absolute inset-x-0 bottom-0 h-16 opacity-55" />
        </section>
    );
}
