import { usePage } from '@inertiajs/react';

import AppLogoIcon from '@/components/app-logo-icon';

export default function AppLogo() {
    const { name } = usePage().props;

    return (
        <>
            <div className="flex aspect-square size-8 items-center justify-center rounded-full border border-[#e8c47a]/45 bg-[#0d111a] text-[#e8c47a]">
                <AppLogoIcon className="size-5" />
            </div>
            <div className="ml-1 grid flex-1 text-left text-sm">
                <span className="truncate leading-tight font-semibold">
                    {name}
                </span>
                <span className="truncate text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
                    Admin Console
                </span>
            </div>
        </>
    );
}
