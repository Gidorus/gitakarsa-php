export function whatsappUrl(
    phone: string | null | undefined,
    message?: string,
): string | null {
    if (!phone) {
        return null;
    }

    const digits = phone.replace(/\D/g, '');

    if (!digits) {
        return null;
    }

    const query = message ? `?text=${encodeURIComponent(message)}` : '';

    return `https://wa.me/${digits}${query}`;
}
