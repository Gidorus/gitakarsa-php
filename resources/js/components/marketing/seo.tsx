import { Head } from '@inertiajs/react';

const defaultTitle = 'Gitakarsa | Jasa Sound System & Entertainment Pontianak';
const defaultDescription =
    'Gitakarsa menyediakan layanan sound system, entertainment, instalasi audio, dan kebutuhan event di Pontianak, Kalimantan Barat.';

export function SiteSeo({
    title = defaultTitle,
    description = defaultDescription,
    path = '/',
}: {
    title?: string;
    description?: string;
    path?: string;
}) {
    const url = path;

    return (
        <Head title={title}>
            <meta name="description" content={description} />
            <meta
                name="keywords"
                content="Gitakarsa, sound system Pontianak, sewa sound system, entertainment Pontianak, jasa audio event Kalimantan Barat"
            />
            <meta property="og:type" content="website" />
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            <meta property="og:locale" content="id_ID" />
            <meta property="og:site_name" content="Gitakarsa" />
            <meta property="og:url" content={url} />
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={title} />
            <meta name="twitter:description" content={description} />
            <meta name="geo.region" content="ID-KB" />
            <meta name="geo.placename" content="Pontianak" />
        </Head>
    );
}
