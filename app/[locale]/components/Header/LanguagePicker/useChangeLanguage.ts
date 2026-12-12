'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useLocale } from 'next-intl';

import { assets } from '@/app/[locale]/assets';

export function useChangeLanguage() {
    const locale = useLocale();
    const router = useRouter();
    const pathname = usePathname();

    const language = locale.toUpperCase();
    const otherLanguages = assets.languages.filter((item) => item !== language);

    const changeLanguage = (lang: string) => {
        const segments = pathname.split('/');
        const newLang = lang.toLowerCase();

        if (segments[1] === newLang) return;

        // Якщо хеша немає, зберігаємо пікселі, щоб хендлер нас повернув
        if (!window.location.hash) {
            sessionStorage.setItem('pendingScroll', window.scrollY.toString());
        }

        segments[1] = newLang;
        const newPath = segments.join('/') + window.location.hash;

        // Вимикаємо дефолтний скрол Next.js
        router.replace(newPath, { scroll: false });
    };

    return { language, otherLanguages, changeLanguage };
}
