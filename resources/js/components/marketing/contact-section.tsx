import { useMemo, useState, type FormEvent } from 'react';
import { usePage } from '@inertiajs/react';
import { MapPin, Mail, MessageCircle } from 'lucide-react';
import { whatsappUrl } from '@/lib/whatsapp';

export function ContactSection({
    showHeading = true,
}: {
    showHeading?: boolean;
}) {
    const { contact } = usePage().props;
    const [name, setName] = useState('');
    const [message, setMessage] = useState('');
    const wa = useMemo(
        () =>
            whatsappUrl(
                contact.whatsapp,
                `Halo Gitakarsa, saya ${name || '[nama]'}. ${message || 'Saya ingin berkonsultasi untuk kebutuhan acara.'}`,
            ),
        [contact.whatsapp, message, name],
    );

    const onSubmit = (event: FormEvent) => {
        event.preventDefault();

        if (wa) {
            window.location.href = wa;
        }
    };

    return (
        <section id="contact" className="py-24 md:py-32">
            <div className="gk-container grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
                <div>
                    {showHeading && (
                        <>
                            <p className="gk-kicker">Contact</p>
                            <h2 className="gk-display mt-4 text-3xl font-bold sm:text-4xl">
                                Let's Get in Touch
                            </h2>
                        </>
                    )}
                    <p
                        className={`${showHeading ? 'mt-5' : ''} text-base leading-8 text-[#f4efe4]/70`}
                    >
                        Gitakarsa siap membantu merencanakan kebutuhan sound
                        system dan entertainment di Pontianak serta wilayah
                        Kalimantan Barat.
                    </p>
                    <ul className="mt-8 space-y-5 text-sm">
                        <li className="flex gap-3">
                            <MapPin className="mt-0.5 size-5 text-[#e8c47a]" />
                            <span>
                                <strong className="block text-white">
                                    {contact.name}
                                </strong>
                                {contact.location}
                            </span>
                        </li>
                        {contact.email && (
                            <li className="flex gap-3">
                                <Mail className="mt-0.5 size-5 text-[#e8c47a]" />
                                <a href={`mailto:${contact.email}`}>
                                    {contact.email}
                                </a>
                            </li>
                        )}
                        {wa && (
                            <li className="flex gap-3">
                                <MessageCircle className="mt-0.5 size-5 text-[#e8c47a]" />
                                <a href={whatsappUrl(contact.whatsapp)!}>
                                    WhatsApp Gitakarsa
                                </a>
                            </li>
                        )}
                    </ul>
                    {wa && (
                        <a href={wa} className="gk-btn-whatsapp mt-8">
                            Chat via WhatsApp
                        </a>
                    )}
                </div>
                <div className="rounded-[1.8rem] border border-white/8 bg-[#10141d] p-7 md:p-10">
                    {wa ? (
                        <form className="space-y-5" onSubmit={onSubmit}>
                            <p className="text-sm text-[#f4efe4]/65">
                                Formulir ini membuka percakapan WhatsApp dengan
                                pesan yang sudah Anda tulis.
                            </p>
                            <label className="block">
                                <span className="mb-2 block text-sm">Nama</span>
                                <input
                                    required
                                    value={name}
                                    onChange={(event) =>
                                        setName(event.target.value)
                                    }
                                    className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 outline-none focus:border-[#e8c47a]"
                                />
                            </label>
                            <label className="block">
                                <span className="mb-2 block text-sm">
                                    Pesan
                                </span>
                                <textarea
                                    required
                                    rows={5}
                                    value={message}
                                    onChange={(event) =>
                                        setMessage(event.target.value)
                                    }
                                    className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 outline-none focus:border-[#e8c47a]"
                                />
                            </label>
                            <button
                                type="submit"
                                className="gk-btn-primary w-full"
                            >
                                Kirim via WhatsApp
                            </button>
                        </form>
                    ) : (
                        <div>
                            <h3 className="gk-display text-2xl font-bold">
                                Hubungi tim Gitakarsa
                            </h3>
                            <p className="mt-4 text-sm leading-7 text-[#f4efe4]/70">
                                Gitakarsa beroperasi di Pontianak, Kalimantan
                                Barat. Saluran WhatsApp dan email akan tampil di
                                halaman ini setelah data kontak resmi
                                ditambahkan pada konfigurasi website.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
