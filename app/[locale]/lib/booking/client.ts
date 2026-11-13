import { requestApi } from '@/app/[locale]/lib/api';
import type {
    BookingConfig,
    BookingLocale,
    BookingPayload,
    BookingResult,
    CancelInfo,
    DaysResponse,
    Quote,
    Selection,
    SlotsResponse,
} from './types';

const selectionQuery = (selection: Selection, extra: Record<string, string> = {}): string => {
    const params = new URLSearchParams({
        location: selection.location,
        barber: selection.barber,
        service: selection.service,
        ...extra,
    });
    for (const id of selection.extras) params.append('extras[]', id);
    return params.toString();
};

const post = <T>(path: string, body: unknown): Promise<T> =>
    requestApi<T>(path, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
    });

export const getBookingConfig = (locale: BookingLocale) =>
    requestApi<BookingConfig>(`/booking/config?locale=${locale}`);

/** Days with free slots from today to the booking horizon (the server clamps the range). */
export const getDays = (selection: Selection) => requestApi<DaysResponse>(`/booking/days?${selectionQuery(selection)}`);

export const getSlots = (selection: Selection, date: string) =>
    requestApi<SlotsResponse>(`/booking/slots?${selectionQuery(selection, { date })}`);

export const getQuote = (selection: Selection, promoCode: string | null, certificateCode: string | null) =>
    post<Quote>('/booking/quote', { ...selection, promoCode, certificateCode });

export const createBooking = (payload: BookingPayload) => post<BookingResult>('/booking', payload);

export const getCancelInfo = (token: string, locale: BookingLocale) =>
    requestApi<CancelInfo>(`/booking/cancel/${encodeURIComponent(token)}?locale=${locale}`);

export const cancelBookingByToken = (token: string) =>
    requestApi<{ status: string }>(`/booking/cancel/${encodeURIComponent(token)}`, { method: 'POST' });
