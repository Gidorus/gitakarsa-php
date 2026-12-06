import { X } from 'lucide-react';
import { useEffect } from 'react';
import type { PortfolioItem } from '@/types/gitakarsa';

export function Lightbox({
    item,
    onClose,
}: {
    item: PortfolioItem | null;
    onClose: () => void;
}) {
    useEffect(() => {
        if (!item) {
            return;
        }

        const onKey = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };

        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', onKey);

        return () => {
            document.body.style.overflow = '';
            window.removeEventListener('keydown', onKey);
        };
    }, [item, onClose]);

    if (!item) {
        return null;
    }

    return (
        <div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/85 p-4"
            role="dialog"
            aria-modal="true"
            aria-label={item.title}
            onClick={onClose}
        >
            <button
                type="button"
                className="absolute top-5 right-5 rounded-full border border-white/15 p-2 text-white"
                onClick={onClose}
            >
                <X />
                <span className="sr-only">Tutup</span>
            </button>
            <figure
                className="max-h-[90vh] w-full max-w-5xl"
                onClick={(event) => event.stopPropagation()}
            >
                <img
                    src={item.image}
                    alt={item.title}
                    className="max-h-[78vh] w-full rounded-2xl object-contain"
                />
                <figcaption className="mt-4 text-center text-sm text-[#f4efe4]/80">
                    {item.categoryLabel}
                    {item.placeholder
                        ? ' — placeholder dokumentasi, ganti berkas gambar untuk menampilkan foto asli Gitakarsa.'
                        : ''}
                </figcaption>
            </figure>
        </div>
    );
}
