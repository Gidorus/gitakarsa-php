import { Link, usePage } from '@inertiajs/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BrandLogo } from '@/components/marketing/logo';
import { whatsappUrl } from '@/lib/whatsapp';

const links = [
    { href: '/#home', label: 'Home', id: 'home' },
    { href: '/#about', label: 'About Us', id: 'about' },
    { href: '/#services', label: 'Services', id: 'services' },
    { href: '/#portfolio', label: 'Portfolio', id: 'portfolio' },
    { href: '/#contact', label: 'Contact', id: 'contact' },
];

export function SiteNavbar() {
    const { contact, url } = usePage().props;
    const [scrolled, setScrolled] = useState(false);
    const [scrollProgress, setScrollProgress] = useState(0);
    const [open, setOpen] = useState(false);
    const wa = whatsappUrl(
        contact.whatsapp,
        'Halo Gitakarsa, saya ingin berkonsultasi untuk kebutuhan acara.',
    );

    useEffect(() => {
        const onScroll = () => {
            const top = window.scrollY;
            setScrolled(top > 24);
            const maxScroll =
                document.documentElement.scrollHeight - window.innerHeight;
            setScrollProgress(
                maxScroll > 0 ? Math.min(100, (top / maxScroll) * 100) : 0,
            );
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });

        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        document.body.style.overflow = open ? 'hidden' : '';

        return () => {
            document.body.style.overflow = '';
        };
    }, [open]);

    const isHome = url === '/';

    return (
        <header
            className={`fixed inset-x-0 top-0 z-50 transition duration-300 ${
                scrolled || open
                    ? 'border-b border-[#e8c47a]/15 bg-[#05060b]/85 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl'
                    : 'border-b border-transparent bg-gradient-to-b from-black/55 to-transparent'
            }`}
        >
            <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-[#f6dfb0] via-[#e8c47a] to-[#c4923a] transition-[width] duration-150"
                style={{ width: `${scrollProgress}%` }}
                aria-hidden="true"
            />
            <div className="gk-container flex items-center justify-between py-4">
                <BrandLogo />
                <nav
                    className="hidden items-center gap-7 lg:flex"
                    aria-label="Navigasi utama"
                >
                    {links.map((link) => (
                        <a
                            key={link.id}
                            href={isHome ? `#${link.id}` : link.href}
                            className="text-xs font-medium tracking-[0.16em] text-[#f4efe4]/75 uppercase transition hover:text-[#e8c47a]"
                        >
                            {link.label}
                        </a>
                    ))}
                </nav>
                <div className="hidden lg:block">
                    {wa ? (
                        <a href={wa} className="gk-btn-primary">
                            <span>Hubungi Kami</span>
                            <ArrowUpRight className="size-4" />
                        </a>
                    ) : (
                        <a
                            href={isHome ? '#contact' : '/kontak'}
                            className="gk-btn-primary"
                        >
                            <span>Hubungi Kami</span>
                            <ArrowUpRight className="size-4" />
                        </a>
                    )}
                </div>
                <button
                    type="button"
                    className="inline-flex size-11 items-center justify-center rounded-full border border-[#e8c47a]/25 bg-black/30 text-[#f4efe4] backdrop-blur-md lg:hidden"
                    aria-expanded={open}
                    aria-controls="mobile-nav"
                    onClick={() => setOpen((value) => !value)}
                >
                    {open ? <X /> : <Menu />}
                    <span className="sr-only">Menu</span>
                </button>
            </div>
            {open && (
                <div
                    id="mobile-nav"
                    className="border-t border-[#e8c47a]/15 bg-[#05060b]/95 backdrop-blur-xl lg:hidden"
                >
                    <nav
                        className="gk-container flex flex-col gap-2 py-6"
                        aria-label="Navigasi mobile"
                    >
                        {links.map((link) => (
                            <a
                                key={link.id}
                                href={isHome ? `#${link.id}` : link.href}
                                className="flex min-h-11 items-center rounded-xl px-3 py-2 text-base font-medium text-[#f4efe4] hover:bg-white/5 hover:text-[#e8c47a]"
                                onClick={() => setOpen(false)}
                            >
                                {link.label}
                            </a>
                        ))}
                        <Link
                            href="/layanan"
                            className="flex min-h-11 items-center rounded-xl px-3 py-2 text-base font-medium text-[#f4efe4] hover:bg-white/5 hover:text-[#e8c47a]"
                            onClick={() => setOpen(false)}
                        >
                            Semua Layanan
                        </Link>
                        {wa ? (
                            <a href={wa} className="gk-btn-primary mt-3 w-full">
                                <span>Hubungi Kami</span>
                                <ArrowUpRight className="size-4" />
                            </a>
                        ) : (
                            <a
                                href={isHome ? '#contact' : '/kontak'}
                                className="gk-btn-primary mt-3 w-full"
                                onClick={() => setOpen(false)}
                            >
                                <span>Hubungi Kami</span>
                                <ArrowUpRight className="size-4" />
                            </a>
                        )}
                    </nav>
                </div>
            )}
        </header>
    );
}
