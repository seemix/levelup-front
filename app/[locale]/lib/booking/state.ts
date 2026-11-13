import { extrasFor } from './selectors';
import type { BookingConfig, Selection } from './types';

export type StepId = 'location' | 'barber' | 'service' | 'extras' | 'datetime' | 'phone' | 'details' | 'summary';

/** Everything the visitor has entered; lives in the booking section, not in the URL. */
export type FormState = {
    step: StepId;
    location: string | null;
    /** A barber id or `any`. */
    barber: string | null;
    service: string | null;
    extras: string[];
    /** Local `YYYY-MM-DD`. */
    date: string | null;
    /** ISO instant of the chosen slot. */
    start: string | null;
    phone: string;
    firstName: string;
    lastName: string;
    email: string;
    /** Codes accepted by the last quote (normalized by the server). */
    promoCode: string | null;
    certificateCode: string | null;
};

/** Steps in the fixed order (decision 23); the location is skipped with one location, extras — when none apply. */
export const visibleSteps = (config: BookingConfig, state: FormState): StepId[] => {
    const steps: StepId[] = [];
    if (config.locations.length > 1) steps.push('location');
    steps.push('barber', 'service');
    if (state.location && state.barber && state.service) {
        if (extrasFor(config, state.location, state.barber, state.service).length > 0) steps.push('extras');
    }
    steps.push('datetime', 'phone', 'details', 'summary');
    return steps;
};

export const createInitialState = (config: BookingConfig): FormState => {
    const state: FormState = {
        step: 'barber',
        location: config.locations.length === 1 ? config.locations[0].id : null,
        barber: null,
        service: null,
        extras: [],
        date: null,
        start: null,
        phone: '',
        firstName: '',
        lastName: '',
        email: '',
        promoCode: null,
        certificateCode: null,
    };
    return { ...state, step: visibleSteps(config, state)[0] };
};

export const toSelection = (state: FormState): Selection | null =>
    state.location && state.barber && state.service
        ? { location: state.location, barber: state.barber, service: state.service, extras: state.extras }
        : null;

/** What a changed choice invalidates; the slot (and the codes quoted for it) always goes with it. */
const DROP_SLOT: Partial<FormState> = { date: null, start: null, promoCode: null, certificateCode: null };

/**
 * Applies a patch; changing an earlier choice drops everything that depended on it. The resets go under the
 * patch, so values given together with the change (e.g. `{ barber, service }`) are kept.
 */
export const patchState = (prev: FormState, patch: Partial<FormState>): FormState => {
    const changed = <K extends keyof FormState>(key: K) => key in patch && patch[key] !== prev[key];
    let resets: Partial<FormState> = {};
    if (changed('location')) resets = { barber: null, service: null, extras: [], ...DROP_SLOT };
    else if (changed('barber')) resets = { service: null, extras: [], ...DROP_SLOT };
    else if (changed('service')) resets = { extras: [], ...DROP_SLOT };
    else if (changed('extras')) resets = DROP_SLOT;
    return { ...prev, ...resets, ...patch };
};
