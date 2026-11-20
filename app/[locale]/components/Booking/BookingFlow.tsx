'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useCallback, useEffect, useRef, useState } from 'react';

import { scrollToBooking } from '@/app/[locale]/components/Booking/BookingProvider';
import Loader from '@/app/[locale]/components/Loader/Loader';
import { getBookingConfig } from '@/app/[locale]/lib/booking/client';
import { errorMessage } from '@/app/[locale]/lib/booking/errors';
import {
    createInitialState,
    type FormState,
    patchState,
    type StepId,
    visibleSteps,
} from '@/app/[locale]/lib/booking/state';
import type { BookingConfig, BookingLocale, BookingResult } from '@/app/[locale]/lib/booking/types';
import css from './Booking.module.css';
import Stepper from './Stepper';
import StepBarber from './steps/StepBarber';
import StepDateTime from './steps/StepDateTime';
import StepDetails from './steps/StepDetails';
import StepExtras from './steps/StepExtras';
import StepLocation from './steps/StepLocation';
import StepPhone from './steps/StepPhone';
import StepService from './steps/StepService';
import StepSummary from './steps/StepSummary';
import Success from './steps/Success';

/** Loads the public config, then runs the wizard. */
export default function BookingFlow() {
    const t = useTranslations('booking');
    const te = useTranslations('errors');
    const locale = useLocale() as BookingLocale;
    const [config, setConfig] = useState<BookingConfig | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [attempt, setAttempt] = useState(0);

    // biome-ignore lint/correctness/useExhaustiveDependencies: `attempt` re-runs the request on "Retry"
    useEffect(() => {
        let cancelled = false;
        setError(null);
        getBookingConfig(locale)
            .then((data) => !cancelled && setConfig(data))
            .catch((e: { code?: string }) => !cancelled && setError(e.code ?? 'UNKNOWN'));
        return () => {
            cancelled = true;
        };
    }, [locale, attempt]);

    if (error) {
        return (
            <div className={`card ${css.panel}`}>
                <p className={css.error} role='alert'>
                    {errorMessage(te, error)}
                </p>
                <button type='button' className={css.button_primary} onClick={() => setAttempt((n) => n + 1)}>
                    {t('retry')}
                </button>
            </div>
        );
    }

    if (!config) {
        return (
            <div className={`card ${css.panel}`}>
                <Loader contained />
            </div>
        );
    }

    if (!config.settings.onlineBookingEnabled || config.locations.length === 0) {
        const phone = config.locations.find((location) => location.phone)?.phone;
        return (
            <div className={`card ${css.panel}`}>
                <p>{t('disabled')}</p>
                {phone && (
                    <p>
                        <a href={`tel:${phone}`}>{phone}</a>
                    </p>
                )}
            </div>
        );
    }

    return <Wizard config={config} locale={locale} />;
}

function Wizard({ config, locale }: { config: BookingConfig; locale: BookingLocale }) {
    const [state, setState] = useState<FormState>(() => createInitialState(config));
    const [result, setResult] = useState<BookingResult | null>(null);
    const steps = visibleSteps(config, state);

    // Changing the step (or finishing) brings the section start into view.
    const scrollKey = result ? 'done' : state.step;
    const lastKey = useRef(scrollKey);
    useEffect(() => {
        if (lastKey.current !== scrollKey) {
            lastKey.current = scrollKey;
            scrollToBooking();
        }
    }, [scrollKey]);

    /** Saves the choice; `advance` moves to the next step of the list computed for the new state. */
    const apply = useCallback(
        (patch: Partial<FormState>, advance = false) => {
            setState((prev) => {
                const merged = patchState(prev, patch);
                if (!advance) return merged;
                const list = visibleSteps(config, merged);
                const index = list.indexOf(prev.step);
                return { ...merged, step: list[Math.min(index + 1, list.length - 1)] };
            });
        },
        [config],
    );

    const goTo = useCallback((step: StepId) => setState((prev) => ({ ...prev, step })), []);

    const back = useCallback(() => {
        setState((prev) => {
            const list = visibleSteps(config, prev);
            return { ...prev, step: list[Math.max(list.indexOf(prev.step) - 1, 0)] };
        });
    }, [config]);

    const reset = () => {
        setResult(null);
        setState(createInitialState(config));
    };

    if (result) {
        return <Success config={config} locale={locale} state={state} result={result} onReset={reset} />;
    }

    const props = { config, locale, state, apply, goTo, back, isFirst: steps.indexOf(state.step) === 0 };

    return (
        <div className={css.flow}>
            <Stepper steps={steps} current={state.step} onSelect={goTo} />
            <div className={`card ${css.panel}`}>
                {state.step === 'location' && <StepLocation {...props} />}
                {state.step === 'barber' && <StepBarber {...props} />}
                {state.step === 'service' && <StepService {...props} />}
                {state.step === 'extras' && <StepExtras {...props} />}
                {state.step === 'datetime' && <StepDateTime {...props} />}
                {state.step === 'phone' && <StepPhone {...props} />}
                {state.step === 'details' && <StepDetails {...props} />}
                {state.step === 'summary' && <StepSummary {...props} onDone={setResult} />}
            </div>
        </div>
    );
}
