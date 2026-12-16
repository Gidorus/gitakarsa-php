import { Link } from '@inertiajs/react';
import { Reveal } from '@/components/marketing/reveal';

const highlights = [
    'Perangkat dan layanan disesuaikan dengan karakter acara',
    'Pendampingan kebutuhan audio dari persiapan hingga pelaksanaan',
    'Fokus pada kejelasan suara dan pengalaman tamu',
    'Layanan rental, event, instalasi, dan perawatan perangkat',
];

export function AboutSection() {
    return (
        <section id="about" className="relative py-24 md:py-32">
            <div className="gk-container grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
                <Reveal direction="left" className="relative">
                    <div className="absolute -inset-2 rounded-[2rem] bg-gradient-to-br from-[#e8c47a]/25 via-transparent to-[#c4923a]/15 blur-md" />
                    <img
                        src="/images/hero/stage-2.jpg"
                        alt="Suasana tata suara dan panggung acara oleh Gitakarsa"
                        className="relative h-[26rem] w-full rounded-[1.8rem] border border-[#e8c47a]/30 object-cover transition duration-700 hover:scale-[1.015]"
                    />
                </Reveal>
                <Reveal direction="right" delay={120}>
                    <p className="gk-kicker">Craftsmanship</p>
                    <h2 className="gk-display mt-4 text-3xl font-bold text-white sm:text-4xl">
                        Setiap Detik Suara Menentukan Emosi Acara.
                    </h2>
                    <p className="mt-6 text-base leading-8 text-[#f4efe4]/75">
                        Gitakarsa merupakan penyedia layanan sound system dan
                        entertainment yang berfokus pada kebutuhan berbagai
                        jenis acara. Dengan dukungan perangkat audio dan layanan
                        yang tepat, kami berkomitmen membantu menciptakan
                        pengalaman acara yang lebih berkesan.
                    </p>
                    <div className="mt-8 grid gap-3 sm:grid-cols-2">
                        {highlights.map((item) => (
                            <div
                                key={item}
                                className="rounded-2xl border border-[#e8c47a]/20 bg-gradient-to-br from-[#131824] to-[#0b0e16] p-4 text-sm leading-6 text-[#f4efe4]/85 transition duration-300 hover:-translate-y-0.5 hover:border-[#e8c47a]/45"
                            >
                                {item}
                            </div>
                        ))}
                    </div>
                    <Link href="/tentang" className="gk-btn-ghost mt-10">
                        Kenali Kami
                    </Link>
                </Reveal>
            </div>
        </section>
    );
}
