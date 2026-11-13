import type { BookingConfig, ConfigBarber, ConfigExtra, ConfigService } from './types';

export const ANY_BARBER = 'any';

/** Price and duration of an item; `from` — the price is a minimum over several barbers ("from X", decision 22). */
export type Offer = { price: number; durationMinutes: number; from: boolean };

export const barbersAt = (config: BookingConfig, location: string): ConfigBarber[] =>
    config.barbers.filter((barber) => barber.locations.includes(location));

/** The barbers whose price counts: the chosen one, or everyone in the location for "any". */
const candidates = (config: BookingConfig, location: string, barber: string): ConfigBarber[] =>
    barber === ANY_BARBER ? barbersAt(config, location) : config.barbers.filter((item) => item.id === barber);

const offerOf = (
    config: BookingConfig,
    location: string,
    barber: string,
    kind: 'services' | 'extras',
    id: string,
): Offer | null => {
    const offers = candidates(config, location, barber)
        .map((item) => item[kind].find((entry) => entry.id === id))
        .filter((entry) => entry !== undefined);
    if (offers.length === 0) return null;
    const prices = offers.map((entry) => entry.price);
    const min = Math.min(...prices);
    return {
        price: min,
        durationMinutes: Math.min(...offers.map((entry) => entry.durationMinutes)),
        from: barber === ANY_BARBER && min !== Math.max(...prices),
    };
};

export type ServiceOption = { service: ConfigService; offer: Offer };
export type ExtraOption = { extra: ConfigExtra; offer: Offer };

export const servicesFor = (config: BookingConfig, location: string, barber: string): ServiceOption[] =>
    config.services.flatMap((service) => {
        const offer = offerOf(config, location, barber, 'services', service.id);
        return offer ? [{ service, offer }] : [];
    });

export const extrasFor = (config: BookingConfig, location: string, barber: string, service: string): ExtraOption[] =>
    config.extras
        .filter((extra) => extra.appliesToAll || extra.appliesTo.includes(service))
        .flatMap((extra) => {
            const offer = offerOf(config, location, barber, 'extras', extra.id);
            return offer ? [{ extra, offer }] : [];
        });
