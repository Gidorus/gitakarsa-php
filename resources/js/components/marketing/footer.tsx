import { Link, usePage } from '@inertiajs/react';
import { BrandLogo } from '@/components/marketing/logo';
import { whatsappUrl } from '@/lib/whatsapp';

const nav = [
    { href: '/', label: 'Home' },
    { href: '/tentang', label: 'About Us' },
    { href: '/layanan', label: 'Services' },
    { href: '/portfolio', label: 'Portfolio' },
    { href: '/kontak', label: 'Contact' },
];

export function SiteFooter() {
    const { contact, services } = usePage().props;
    const wa = whatsappUrl(contact.whatsapp);
    const year = new Date().getFullYear();

    return (
        <footer className="border-t border-white/5 bg-[#05060a]">
            <div className="gk-container grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-4">
                <div className="space-y-4">
                    <BrandLogo />
                    <p className="max-w-xs text-sm leading-7 text-[#f4efe4]/65">
                        Penyedia jasa sound system, entertainment, dan kebutuhan
                        audio event profesional di Pontianak, Kalimantan Barat.
                    </p>
                </div>
                <div>
                    <p className="gk-kicker mb-4">Navigasi</p>
                    <ul className="space-y-2 text-sm">
                        {nav.map((item) => (
                            <li key={item.href}>
                                <Link
                                    href={item.href}
                                    className="text-[#f4efe4]/70 hover:text-[#e8c47a]"
                                >
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
                <div>
                    <p className="gk-kicker mb-4">Layanan</p>
                    <ul className="space-y-2 text-sm">
                        {(services ?? []).map((service) => (
                            <li key={service.slug}>
                                <Link
                                    href={`/layanan/${service.slug}`}
                                    className="text-[#f4efe4]/70 hover:text-[#e8c47a]"
                                >
                                    {service.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
                <div>
                    <p className="gk-kicker mb-4">Kontak</p>
                    <ul className="space-y-3 text-sm text-[#f4efe4]/70">
                        <li>{contact.name}</li>
                        <li>{contact.location}</li>
                        {contact.email && (
                            <li>
                                <a
                                    href={`mailto:${contact.email}`}
                                    className="hover:text-[#e8c47a]"
                                >
                                    {contact.email}
                                </a>
                            </li>
                        )}
                        {wa && (
                            <li>
                                <a href={wa} className="hover:text-[#e8c47a]">
                                    WhatsApp
                                </a>
                            </li>
                        )}
                    </ul>
                    <div className="mt-4 flex flex-wrap gap-3 text-sm">
                        {Object.entries(contact.socials).map(
                            ([network, href]) =>
                                href ? (
                                    <a
                                        key={network}
                                        href={href}
                                        className="text-[#e8c47a] capitalize hover:text-[#f3d59a]"
                                        rel="noreferrer"
                                        target="_blank"
                                    >
                                        {network}
                                    </a>
                                ) : null,
                        )}
                    </div>
                </div>
            </div>
            <div className="border-t border-white/5">
                <p className="gk-container py-6 text-xs tracking-wide text-[#f4efe4]/45">
                    © {year} Gitakarsa. Sound System & Entertainment Pontianak.
                </p>
            </div>
        </footer>
    );
}
