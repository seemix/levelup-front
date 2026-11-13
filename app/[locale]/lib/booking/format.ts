import type { BookingLocale } from './types';

/** Bani → "12 MDL" / "12,50 MDL" (CLAUDE.md: `Intl.NumberFormat` with MDL). */
export const formatMoney = (bani: number, locale: BookingLocale): string =>
    new Intl.NumberFormat(locale, {
        style: 'currency',
        currency: 'MDL',
        minimumFractionDigits: bani % 100 === 0 ? 0 : 2,
    }).format(bani / 100);

/** An instant in the salon's time zone, e.g. "пятница, 13 ноября, 14:30". */
export const formatDateTime = (iso: string, locale: BookingLocale, timeZone: string): string =>
    new Intl.DateTimeFormat(locale, {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        hour: '2-digit',
        minute: '2-digit',
        timeZone,
    }).format(new Date(iso));

/** Local `YYYY-MM-DD` → "13 ноября" (calendar arithmetic in UTC, no time zone shift). */
export const formatLocalDate = (date: string, locale: BookingLocale): string => {
    const [year, month, day] = date.split('-').map(Number);
    return new Intl.DateTimeFormat(locale, { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }).format(
        new Date(Date.UTC(year, month - 1, day)),
    );
};

/** Parts of `YYYY-MM-DD`. */
export const pad = (value: number): string => String(value).padStart(2, '0');
export const toLocalDate = (year: number, monthIndex: number, day: number): string =>
    `${year}-${pad(monthIndex + 1)}-${pad(day)}`;
