import { Link } from '@inertiajs/react';

export function BrandLogo({ compact = false }: { compact?: boolean }) {
    return (
        <Link
            href="/"
            className="group flex items-center gap-3 text-[#f4efe4]"
            aria-label="Gitakarsa beranda"
        >
            <span className="relative flex size-10 items-center justify-center rounded-full border border-[#e8c47a]/40 bg-[#e8c47a]/10">
                <svg
                    viewBox="0 0 32 32"
                    className="size-5 text-[#e8c47a]"
                    aria-hidden
                >
                    <path
                        d="M4 16h3l2-6 3 12 3-8 2 4h11"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            </span>
            <span className="leading-tight">
                <span className="gk-display block text-lg font-bold tracking-[0.18em] uppercase">
                    Gitakarsa
                </span>
                {!compact && (
                    <span className="hidden text-[10px] tracking-[0.22em] text-[#e8c47a]/80 uppercase sm:block">
                        Sound & Entertainment
                    </span>
                )}
            </span>
        </Link>
    );
}
