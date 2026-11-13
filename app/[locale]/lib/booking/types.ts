// Response shapes of the public booking API (levelup/docs/spec.md §6.1, A26). Money — integer bani.

export type BookingLocale = 'ru' | 'ro' | 'en';

export type ConfigLocation = {
    id: string;
    name: string;
    address: string | null;
    phone: string | null;
    mapUrl: string | null;
};

export type ConfigItemPrice = { id: string; price: number; durationMinutes: number };

export type ConfigBarber = {
    id: string;
    name: string;
    position: string | null;
    description: string | null;
    image: { url: string | null; alt: string | null; blurHash: string | null } | null;
    locations: string[];
    services: ConfigItemPrice[];
    extras: ConfigItemPrice[];
};

export type ConfigService = {
    id: string;
    name: string;
    description: string | null;
    category: string | null;
    price: number;
    durationMinutes: number;
    priceFrom: number | null;
    barbers: string[];
};

export type ConfigExtra = {
    id: string;
    name: string;
    description: string | null;
    price: number;
    durationMinutes: number;
    priceFrom: number | null;
    appliesTo: string[];
    appliesToAll: boolean;
};

export type BookingConfig = {
    locale: BookingLocale;
    settings: {
        timeZone: string;
        currency: string;
        slotStepMinutes: number;
        minLeadMinutes: number;
        horizonDays: number;
        clientCancelMinHours: number;
        onlineBookingEnabled: boolean;
    };
    locations: ConfigLocation[];
    categories: { id: string; name: string }[];
    services: ConfigService[];
    extras: ConfigExtra[];
    barbers: ConfigBarber[];
};

/** The chosen composition; `barber` is an id or `any`. */
export type Selection = { location: string; barber: string; service: string; extras: string[] };

export type DaysResponse = { from: string; to: string; days: string[] };

export type Slot = {
    start: string;
    /** Local `HH:mm`. */
    time: string;
    /** Who is free, the auto-pick first. */
    barbers: { id: string; end: string; durationMinutes: number }[];
};

export type SlotsResponse = { date: string; slots: Slot[] };

export type Quote = {
    barber: string | null;
    /** `true` when no barber was chosen: the price is the minimum over the possible barbers. */
    priceFrom: boolean;
    promoCode: string | null;
    certificateCode: string | null;
    lines: { itemType: 'service' | 'extra'; item: string; price: number; durationMinutes: number }[];
    durationMinutes: number;
    subtotal: number;
    promoDiscount: number;
    total: number;
    certificateCover: number;
    toPay: number;
};

export type BookingPayload = Selection & {
    start: string;
    phone: string;
    firstName: string;
    lastName: string | null;
    email: string | null;
    language: BookingLocale;
    promoCode: string | null;
    certificateCode: string | null;
    honeypot: string;
};

export type BookingResult = {
    id: string;
    start: string;
    end: string;
    barber: { id: string; name: string };
    location: string;
    service: string;
    total: number;
    cancelToken: string;
};

/** `GET /booking/cancel/:token` (spec §6.1). */
export type CancelInfo = {
    start: string;
    end: string;
    status: string;
    barber: { name: string };
    service: { name: string };
    location: { name: string; address: string | null; phone: string | null };
    clientCancelMinHours: number;
    canCancel: boolean;
};
