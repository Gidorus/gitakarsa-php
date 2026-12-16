export type SiteContact = {
    name: string;
    tagline: string;
    location: string;
    whatsapp: string | null;
    email: string | null;
    socials: {
        instagram?: string;
        facebook?: string;
        tiktok?: string;
        youtube?: string;
    };
};

export type ServiceTone = 'amber' | 'gold' | 'copper' | 'stage' | 'graphite';

export type SiteService = {
    slug: string;
    name: string;
    short: string;
    description: string;
    points: string[];
    tone: ServiceTone;
};

export type PortfolioCategory =
    | 'wedding'
    | 'gathering'
    | 'entertainment'
    | 'installation'
    | 'other';

export type PortfolioItem = {
    id: string;
    title: string;
    category: PortfolioCategory;
    categoryLabel: string;
    image: string;
    description?: string | null;
    location?: string | null;
    placeholder: boolean;
};

export type SitePageProps = {
    services: SiteService[];
    portfolio: PortfolioItem[];
};
