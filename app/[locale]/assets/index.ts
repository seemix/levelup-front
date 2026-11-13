export const assets = {
    barbershopName: 'Level Up',
    instagramUrl: 'https://www.instagram.com/lvlup_barbershop/',
    languages: ['RU', 'EN', 'RO'],
    currency: 'MDL',
    timeZone: 'Europe/Chisinau',
    salonPhone: '+37360233555',
    frontendUrl: 'https://levelupbalti.com',
    // NEXT_PUBLIC_BACKEND_URL / NEXT_PUBLIC_API_URL override the production backend (e.g. http://localhost:3000)
    backendUrl: process.env.NEXT_PUBLIC_BACKEND_URL ?? 'https://admin.levelupbalti.com',
    apiUrl: process.env.NEXT_PUBLIC_API_URL ?? 'https://admin.levelupbalti.com/api',
    // `easyweek` (default): booking buttons open the EasyWeek widget; `native`: they open the booking section
    bookingProvider: process.env.NEXT_PUBLIC_BOOKING_PROVIDER === 'native' ? 'native' : 'easyweek',
};
export const animation = {
    initial: 'hidden',
    whileInView: 'visible',
    viewport: { once: true },
};
