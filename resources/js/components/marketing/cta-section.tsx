import { usePage } from '@inertiajs/react';
import { MapPin, MessageCircle } from 'lucide-react';
import { whatsappUrl } from '@/lib/whatsapp';

export function CtaSection() {
    const { contact } = usePage().props;
    const wa = whatsappUrl(
        contact.whatsapp,
        'Halo Gitakarsa, saya sedang merencanakan acara dan ingin berdiskusi.',
    );

    return (
        <section className="py-10">
            <div className="gk-container">
                <div className="relative overflow-hidden rounded-[2.2rem] border border-[#e8c47a]/35 bg-[linear-gradient(135deg,#1d170d,#090b12_55%,#1b150b)] px-8 py-14 md:px-14">
                    <div className="gk-wave pointer-events-none absolute inset-x-0 bottom-0 h-20 opacity-35" />
                    <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
                        <div className="max-w-2xl">
                            <p className="gk-kicker">
                                Pontianak • Kalimantan Barat
                            </p>
                            <h2 className="gk-display mt-3 text-3xl font-extrabold text-white sm:text-5xl">
                                Let&apos;s Make Your Event Unforgettable.
                            </h2>
                            <p className="mt-4 text-base leading-8 text-[#f4efe4]/75">
                                Sedang merencanakan acara? Diskusikan kebutuhan
                                sound system dan entertainment bersama
                                Gitakarsa.
                            </p>
                        </div>
                        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                            {wa ? (
                                <a href={wa} className="gk-btn-whatsapp">
                                    <MessageCircle className="size-4" />
                                    <span>Hubungi Kami via WhatsApp</span>
                                </a>
                            ) : (
                                <a href="/kontak" className="gk-btn-primary">
                                    <MessageCircle className="size-4" />
                                    <span>Hubungi Kami</span>
                                </a>
                            )}
                            <span className="inline-flex items-center justify-center gap-1.5 text-xs text-[#e8c47a]/85">
                                <MapPin className="size-3.5" />
                                {contact.location}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
