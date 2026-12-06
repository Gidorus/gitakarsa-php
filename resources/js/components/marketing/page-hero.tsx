export function PageHero({
    kicker,
    title,
    description,
}: {
    kicker: string;
    title: string;
    description: string;
}) {
    return (
        <section className="relative overflow-hidden border-b border-white/5 pt-32 pb-16 md:pt-40 md:pb-20">
            <img
                src="/images/hero/stage-2.svg"
                alt=""
                className="absolute inset-0 h-full w-full object-cover opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-[#07090f]" />
            <div className="gk-container relative">
                <p className="gk-kicker">{kicker}</p>
                <h1 className="gk-display mt-4 max-w-3xl text-4xl font-extrabold sm:text-5xl">
                    {title}
                </h1>
                <p className="mt-5 max-w-2xl text-base leading-8 text-[#f4efe4]/75">
                    {description}
                </p>
            </div>
        </section>
    );
}
