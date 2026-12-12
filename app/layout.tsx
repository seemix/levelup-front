import { Montserrat, Oswald, Unbounded } from 'next/font/google';
import localFont from 'next/font/local';

import { assets } from '@/app/[locale]/assets';
import ScrollHandler from '@/app/[locale]/components/ScrollHandler/ScrollHandler';
import Slider from '@/app/[locale]/components/Slider/Slider';
import { fetchApi } from '@/app/[locale]/lib/api';
import type { Slide } from '@/app/[locale]/types/slide.type';
import EasyWeekWidget from '@/app/EasyWeekWidget';

const montserrat = Montserrat({
    subsets: ['latin', 'latin-ext', 'cyrillic'],
    display: 'swap',
    variable: '--font-montserrat',
});

// Etude Noire has Cyrillic, but no Ă/Ș/Ț: a similar wide geometric font fills in those glyphs.
// Only latin-ext and no preload — the file is fetched only when such a letter is on the page.
const headingFallback = Unbounded({
    subsets: ['latin-ext'],
    weight: ['300', '400', '500'],
    display: 'swap',
    preload: false,
    variable: '--font-heading-fallback',
});

const etudeNoire = localFont({
    src: [
        { path: './[locale]/fonts/Etude Noire Light.ttf', weight: '300', style: 'normal' },
        { path: './[locale]/fonts/Etude Noire Regular.ttf', weight: '400', style: 'normal' },
        { path: './[locale]/fonts/Etude Noire Medium.ttf', weight: '500', style: 'normal' },
    ],
    display: 'swap',
    // no generated Arial fallback: it has Ă/Ș/Ț and would win over --font-heading-fallback
    adjustFontFallback: false,
    variable: '--font-heading',
});

const oswald = Oswald({
    subsets: ['latin', 'cyrillic'],
    weight: ['300', '400', '500', '600', '700'],
    display: 'swap',
    variable: '--font-oswald',
});

// a backend outage must not take the whole site down: no slides, just the dark background
async function getSlides(): Promise<Slide[]> {
    try {
        const { docs } = await fetchApi<{ docs: Slide[] }>('/slides');
        return docs ?? [];
    } catch {
        return [];
    }
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
    const slides = await getSlides();

    return (
        <html lang={'ru'}>
            <body className={`${montserrat.variable} ${oswald.variable} ${etudeNoire.variable} ${headingFallback.variable}`}>
                <ScrollHandler />
                <Slider slides={slides} />
                {children}
                {assets.bookingProvider === 'easyweek' && <EasyWeekWidget />}
            </body>
        </html>
    );
}
