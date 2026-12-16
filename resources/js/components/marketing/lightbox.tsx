import { ChevronLeft, ChevronRight, MapPin, X } from 'lucide-react';
import { useEffect } from 'react';
import type { PortfolioItem } from '@/types/gitakarsa';

export function Lightbox({
    item,
    onClose,
    onPrev,
    onNext,
}: {
    item: PortfolioItem | null;
    onClose: () => void;
    onPrev?: () => void;
    onNext?: () => void;
}) {
    useEffect(() => {
        if (!item) {
            return;
        }

        const onKey = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
            } else if (event.key === 'ArrowLeft' && onPrev) {
                onPrev();
            } else if (event.key === 'ArrowRight' && onNext) {
                onNext();
            }
        };

        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', onKey);

        return () => {
            document.body.style.overflow = '';
            window.removeEventListener('keydown', onKey);
        };
    }, [item, onClose, onPrev, onNext]);

    if (!item) {
        return null;
    }

    return (
        <div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/88 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={item.title}
            onClick={onClose}
        >
            <button
                type="button"
                className="absolute top-5 right-5 z-10 inline-flex size-11 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white transition hover:border-[#e8c47a] hover:text-[#e8c47a]"
                onClick={onClose}
            >
                <X className="size-5" />
                <span className="sr-only">Tutup</span>
            </button>

            {onPrev && (
                <button
                    type="button"
                    aria-label="Sebelumnya"
                    className="absolute left-4 z-10 hidden size-11 items-center justify-center rounded-full border border-white/15 bg-black/55 text-white transition hover:border-[#e8c47a] hover:text-[#e8c47a] sm:inline-flex"
                    onClick={(event) => {
                        event.stopPropagation();
                        onPrev();
                    }}
                >
                    <ChevronLeft className="size-5" />
                </button>
            )}

            {onNext && (
                <button
                    type="button"
                    aria-label="Berikutnya"
                    className="absolute right-4 z-10 hidden size-11 items-center justify-center rounded-full border border-white/15 bg-black/55 text-white transition hover:border-[#e8c47a] hover:text-[#e8c47a] sm:inline-flex"
                    onClick={(event) => {
                        event.stopPropagation();
                        onNext();
                    }}
                >
                    <ChevronRight className="size-5" />
                </button>
            )}

            <figure
                key={item.id}
                className="gk-fade-up max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-3xl border border-[#e8c47a]/25 bg-[#0a0d15] p-3 shadow-[0_24px_80px_rgba(0,0,0,0.75)] sm:p-5"
                onClick={(event) => event.stopPropagation()}
            >
                <img
                    src={item.image}
                    alt={item.title}
                    className="max-h-[68vh] w-full rounded-2xl object-contain"
                />
                <figcaption className="mt-4 flex flex-col items-center gap-1.5 text-center">
                    <span className="text-[11px] font-semibold tracking-[0.22em] text-[#e8c47a] uppercase">
                        {item.categoryLabel}
                    </span>
                    <h3 className="gk-display text-xl font-bold text-white">
                        {item.title}
                    </h3>
                    {item.location && (
                        <p className="inline-flex items-center gap-1 text-xs text-white/65">
                            <MapPin className="size-3.5 text-[#e8c47a]" />
                            <span>{item.location}</span>
                        </p>
                    )}
                    {item.description ? (
                        <p className="mt-1 max-w-2xl text-sm leading-relaxed text-[#f4efe4]/75">
                            {item.description}
                        </p>
                    ) : item.placeholder ? (
                        <p className="mt-1 text-xs text-white/60">
                            Ilustrasi konsep — ganti dengan foto dokumentasi
                            acara asli Gitakarsa.
                        </p>
                    ) : null}
                </figcaption>
            </figure>
        </div>
    );
}
