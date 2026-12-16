import { Reveal } from '@/components/marketing/reveal';

const reasons = [
    {
        num: '01',
        title: 'Fokus pada kebutuhan setiap acara',
        text: 'Setiap event punya karakter sendiri. Kami menyesuaikan pendekatan audio dengan jenis acara dan suasana yang ingin dihadirkan.',
    },
    {
        num: '02',
        title: 'Dukungan layanan sound system',
        text: 'Dari persiapan hingga acara berlangsung, layanan disusun agar kebutuhan audio tetap terarah dan mudah dikomunikasikan.',
    },
    {
        num: '03',
        title: 'Pilihan layanan untuk berbagai jenis event',
        text: 'Pernikahan, gathering, hiburan, hingga kebutuhan pendukung acara dapat didampingi sesuai lingkup layanan Gitakarsa.',
    },
    {
        num: '04',
        title: 'Dukungan instalasi dan perawatan',
        text: 'Selain event, Gitakarsa juga membantu instalasi serta perawatan perangkat audio agar perangkat tetap siap digunakan.',
    },
    {
        num: '05',
        title: 'Komitmen terhadap kualitas pelayanan',
        text: 'Kami menempatkan kejelasan komunikasi, kerapihan kerja, dan pengalaman tamu sebagai bagian dari kualitas layanan.',
    },
];

export function WhySection() {
    return (
        <section className="py-16 md:py-24">
            <div className="gk-container">
                <Reveal>
                    <p className="gk-kicker">Our approach</p>
                    <h2 className="gk-display mt-4 max-w-xl text-3xl font-bold text-white sm:text-4xl">
                        Why Choose Gitakarsa?
                    </h2>
                </Reveal>
                <div className="mt-10 grid gap-5 rounded-[2rem] border border-white/10 bg-[#0c1018] p-6 md:grid-cols-2 lg:grid-cols-5">
                    {reasons.map((reason, reasonIndex) => (
                        <Reveal
                            key={reason.num}
                            delay={reasonIndex * 70}
                            className="border-b border-white/10 pb-5 last:border-0 lg:border-r lg:border-b-0 lg:pr-5 lg:pb-0"
                        >
                            <article className="group h-full transition-transform duration-300 hover:-translate-y-1">
                                <p className="gk-display text-2xl font-bold text-[#e8c47a] transition-colors group-hover:text-[#f6dfb0]">
                                    {reason.num}
                                </p>
                                <h3 className="mt-3 text-sm font-semibold text-white">
                                    {reason.title}
                                </h3>
                                <p className="mt-2 text-xs leading-6 text-[#f4efe4]/65">
                                    {reason.text}
                                </p>
                            </article>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
