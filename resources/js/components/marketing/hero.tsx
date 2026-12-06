import { usePage } from '@inertiajs/react';
import { MessageCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { whatsappUrl } from '@/lib/whatsapp';

const slides = [
    {
        src: '/images/hero/stage-1.svg',
        label: 'Live Concert & FOH Mixing',
    },
    {
        src: '/images/hero/stage-2.svg',
        label: 'Wedding & Ballroom Acoustics',
    },
    {
        src: '/images/hero/stage-3.svg',
        label: 'Corporate & Custom Installation',
    },
];

const eqHeights = ['45%', '85%', '60%', '95%', '55%'];

export function HeroSection() {
    const { contact } = usePage().props;
    const [index, setIndex] = useState(0);
    const wa = whatsappUrl(
        contact.whatsapp,
        'Halo Gitakarsa, saya ingin konsultasi kebutuhan sound system.',
    );

    useEffect(() => {
        const timer = window.setInterval(() => {
            setIndex((current) => (current + 1) % slides.length);
        }, 7000);

        return () => window.clearInterval(timer);
    }, []);

    return (
        <section
            id="home"
            className="relative isolate flex min-h-[100svh] items-end overflow-hidden"
        >
            {slides.map((slide, slideIndex) => (
                <div
                    key={slide.src}
                    className={`absolute inset-0 transition-opacity duration-1000 ${
                        slideIndex === index ? 'opacity-100' : 'opacity-0'
                    }`}
                    aria-hidden={slideIndex !== index}
                >
                    <img
                        src={slide.src}
                        alt=""
                        className="gk-kenburns h-full w-full object-cover opacity-50"
                    />
                </div>
            ))}

            {/* Volumetric Gold Stage Beams */}
            <div
                className="pointer-events-none absolute -top-24 left-1/4 h-[460px] w-[460px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(232,196,122,0.24),transparent_65%)] blur-2xl"
                aria-hidden="true"
            />
            <div
                className="pointer-events-none absolute right-0 bottom-12 h-[380px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(196,146,58,0.18),transparent_68%)] blur-2xl"
                aria-hidden="true"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#05060b] via-[#05060b]/60 to-black/55" />
            <div className="gk-grain absolute inset-0" />

            <div className="gk-container relative z-10 w-full pt-36 pb-24 md:pb-28">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-3 rounded-full border border-[#e8c47a]/35 bg-black/50 px-4 py-1.5 text-[11px] font-semibold tracking-[0.22em] text-[#e8c47a] uppercase backdrop-blur-md">
                        <span
                            className="inline-flex h-4 items-end gap-0.5"
                            aria-hidden="true"
                        >
                            {eqHeights.map((height, barIndex) => (
                                <span
                                    key={barIndex}
                                    className="w-0.5 rounded-full bg-[#e8c47a] motion-safe:animate-pulse"
                                    style={{
                                        height,
                                        animationDelay: `${barIndex * 120}ms`,
                                    }}
                                />
                            ))}
                        </span>
                        <span>{contact.tagline}</span>
                    </span>

                    <div
                        className="flex items-center gap-2"
                        role="tablist"
                        aria-label="Pilihan tampilan panggung"
                    >
                        {slides.map((slide, slideIndex) => (
                            <button
                                key={slide.src}
                                type="button"
                                role="tab"
                                aria-selected={index === slideIndex}
                                aria-label={`Slide ${slideIndex + 1}: ${slide.label}`}
                                onClick={() => setIndex(slideIndex)}
                                className={`h-2.5 rounded-full transition-all ${
                                    index === slideIndex
                                        ? 'w-8 bg-[#e8c47a]'
                                        : 'w-2.5 bg-white/30 hover:bg-white/60'
                                }`}
                            />
                        ))}
                    </div>
                </div>

                <h1 className="gk-display mt-6 max-w-4xl text-4xl leading-[1.08] font-extrabold text-white sm:text-5xl lg:text-6xl">
                    Membangun Pengalaman Panggung yang{' '}
                    <span className="bg-gradient-to-r from-[#f6dfb0] via-[#e8c47a] to-[#c4923a] bg-clip-text text-transparent">
                        Tak Terlupakan.
                    </span>
                </h1>

                <p className="mt-6 max-w-2xl text-base leading-8 text-[#f4efe4]/80 sm:text-lg">
                    Gitakarsa hadir sebagai penyedia jasa sound system,
                    entertainment, dan kebutuhan audio event profesional di
                    Pontianak, Kalimantan Barat.
                </p>

                <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                    {wa ? (
                        <a href={wa} className="gk-btn-primary">
                            <MessageCircle className="size-4" />
                            <span>Konsultasi Eksklusif</span>
                        </a>
                    ) : (
                        <a href="#contact" className="gk-btn-primary">
                            <MessageCircle className="size-4" />
                            <span>Konsultasi Sekarang</span>
                        </a>
                    )}
                    <a href="#portfolio" className="gk-btn-ghost">
                        Jelajahi Portfolio
                    </a>
                </div>
            </div>

            <div className="gk-wave pointer-events-none absolute inset-x-0 bottom-0 h-16 opacity-55" />
        </section>
    );
}
