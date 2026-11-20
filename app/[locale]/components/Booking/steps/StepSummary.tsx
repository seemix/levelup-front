'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';

import Loader from '@/app/[locale]/components/Loader/Loader';
import { createBooking, getQuote } from '@/app/[locale]/lib/booking/client';
import { errorMessage, stepForError } from '@/app/[locale]/lib/booking/errors';
import { formatLocalDate, formatMoney } from '@/app/[locale]/lib/booking/format';
import { normalizePhone } from '@/app/[locale]/lib/booking/phone';
import { ANY_BARBER } from '@/app/[locale]/lib/booking/selectors';
import { toSelection } from '@/app/[locale]/lib/booking/state';
import type { BookingResult, Quote } from '@/app/[locale]/lib/booking/types';
import css from '../Booking.module.css';
import StepNav from '../StepNav';
import type { StepProps } from './types';

type Props = StepProps & { onDone: (result: BookingResult) => void };

export default function StepSummary({ config, locale, state, apply, goTo, back, onDone }: Props) {
    const t = useTranslations('booking');
    const te = useTranslations('errors');
    const selection = toSelection(state);

    const [quote, setQuote] = useState<Quote | null>(null);
    const [promoInput, setPromoInput] = useState(state.promoCode ?? '');
    const [certificateInput, setCertificateInput] = useState(state.certificateCode ?? '');
    const [codeError, setCodeError] = useState<string | null>(null);
    const [loadError, setLoadError] = useState<string | null>(null);
    const [submitError, setSubmitError] = useState<string | null>(null);
    const [busy, setBusy] = useState(false);
    // Honeypot: invisible to people, bots fill it (rejected by the server, A26).
    const [honeypot, setHoneypot] = useState('');

    const key = selection ? JSON.stringify(selection) : '';

    // The quote of the current selection with the codes accepted earlier (none on the first visit).
    // biome-ignore lint/correctness/useExhaustiveDependencies: `key` is the serialized selection
    useEffect(() => {
        if (!selection) return;
        let cancelled = false;
        setLoadError(null);
        getQuote(selection, state.promoCode, state.certificateCode)
            .then((data) => !cancelled && setQuote(data))
            .catch((e: { code?: string }) => {
                if (cancelled) return;
                // A code that stopped working (expired, used up) is dropped; the price stays visible.
                if (state.promoCode || state.certificateCode) {
                    apply({ promoCode: null, certificateCode: null });
                    setPromoInput('');
                    setCertificateInput('');
                } else {
                    setLoadError(e.code ?? 'UNKNOWN');
                }
            });
        return () => {
            cancelled = true;
        };
    }, [key, state.promoCode, state.certificateCode]);

    const applyCodes = async () => {
        if (!selection) return;
        setCodeError(null);
        setBusy(true);
        try {
            const data = await getQuote(selection, promoInput.trim() || null, certificateInput.trim() || null);
            setQuote(data);
            apply({ promoCode: data.promoCode, certificateCode: data.certificateCode });
            // Show the normalized codes the server accepted.
            setPromoInput(data.promoCode ?? '');
            setCertificateInput(data.certificateCode ?? '');
        } catch (e) {
            setCodeError((e as { code?: string }).code ?? 'UNKNOWN');
        } finally {
            setBusy(false);
        }
    };

    const confirm = async () => {
        const phone = normalizePhone(state.phone);
        if (!selection || !state.start || !phone || !quote) return;
        setSubmitError(null);
        setBusy(true);
        try {
            const result = await createBooking({
                ...selection,
                start: state.start,
                phone,
                firstName: state.firstName.trim(),
                lastName: state.lastName.trim() || null,
                email: state.email.trim() || null,
                language: locale,
                promoCode: quote.promoCode,
                certificateCode: quote.certificateCode,
                honeypot,
            });
            onDone(result);
        } catch (e) {
            setSubmitError((e as { code?: string }).code ?? 'UNKNOWN');
            setBusy(false);
        }
    };

    const location = config.locations.find((item) => item.id === state.location);
    const service = config.services.find((item) => item.id === state.service);
    const barber = config.barbers.find((item) => item.id === state.barber);
    const nameOf = (id: string) => config.extras.find((item) => item.id === id)?.name ?? '';
    const fixStep = submitError ? stepForError(submitError) : null;

    const row = (label: string, value: string) => (
        <div className={css.summary_row}>
            <dt>{label}</dt>
            <dd>{value}</dd>
        </div>
    );

    return (
        <>
            <h3 className={css.title}>{t('summary.title')}</h3>

            <dl className={css.summary}>
                {config.locations.length > 1 && location && row(t('summary.location'), location.name)}
                {row(t('summary.barber'), state.barber === ANY_BARBER ? t('barber.any') : (barber?.name ?? ''))}
                {row(t('summary.service'), service?.name ?? '')}
                {state.extras.length > 0 &&
                    row(t('summary.extras'), state.extras.map(nameOf).filter(Boolean).join(', '))}
                {state.date &&
                    state.start &&
                    row(
                        t('summary.date'),
                        `${formatLocalDate(state.date, locale)}, ${timeOf(state.start, config.settings.timeZone, locale)}`,
                    )}
                {row(t('summary.client'), `${state.firstName.trim()} ${state.lastName.trim()}`.trim())}
                {row(t('summary.phone'), state.phone.trim())}
            </dl>

            <div className={css.codes}>
                <label className={css.field}>
                    <span className={css.label}>
                        {t('summary.promoCode')}
                        <span className={css.optional}> · {t('details.optional')}</span>
                    </span>
                    <input
                        className={css.input}
                        value={promoInput}
                        onChange={(event) => setPromoInput(event.target.value)}
                        autoCapitalize='characters'
                        autoComplete='off'
                    />
                </label>
                <label className={css.field}>
                    <span className={css.label}>
                        {t('summary.certificateCode')}
                        <span className={css.optional}> · {t('details.optional')}</span>
                    </span>
                    <input
                        className={css.input}
                        value={certificateInput}
                        onChange={(event) => setCertificateInput(event.target.value)}
                        autoCapitalize='characters'
                        autoComplete='off'
                    />
                </label>
                <button type='button' className={css.button_secondary} onClick={applyCodes} disabled={busy}>
                    {t('summary.apply')}
                </button>
            </div>
            {codeError && (
                <p className={css.error} role='alert'>
                    {errorMessage(te, codeError)}
                </p>
            )}

            {loadError && (
                <p className={css.error} role='alert'>
                    {errorMessage(te, loadError)}
                </p>
            )}
            {!quote && !loadError && <Loader contained />}
            {quote && (
                <dl className={css.totals}>
                    {quote.promoDiscount > 0 && (
                        <>
                            {row(t('summary.subtotal'), formatMoney(quote.subtotal, locale))}
                            {row(t('summary.discount'), `−${formatMoney(quote.promoDiscount, locale)}`)}
                        </>
                    )}
                    <div className={`${css.summary_row} ${css.total}`}>
                        <dt>{t('summary.total')}</dt>
                        <dd>
                            {quote.priceFrom
                                ? t('priceFrom', { price: formatMoney(quote.total, locale) })
                                : formatMoney(quote.total, locale)}
                        </dd>
                    </div>
                    {quote.certificateCover > 0 && (
                        <>
                            {row(t('summary.certificateCover'), `−${formatMoney(quote.certificateCover, locale)}`)}
                            {row(t('summary.toPay'), formatMoney(quote.toPay, locale))}
                        </>
                    )}
                    {quote.priceFrom && <p className={css.muted}>{t('summary.priceFromNote')}</p>}
                </dl>
            )}

            <input
                className={css.honeypot}
                type='text'
                name='website'
                tabIndex={-1}
                autoComplete='off'
                aria-hidden='true'
                value={honeypot}
                onChange={(event) => setHoneypot(event.target.value)}
            />

            {submitError && (
                <div className={css.error} role='alert'>
                    <p>{errorMessage(te, submitError)}</p>
                    {fixStep && (
                        <button type='button' className={css.button_secondary} onClick={() => goTo(fixStep)}>
                            {t(`summary.fix.${fixStep}`)}
                        </button>
                    )}
                </div>
            )}

            <StepNav
                onBack={back}
                onNext={confirm}
                nextLabel={busy ? t('summary.submitting') : t('summary.confirm')}
                nextDisabled={busy || !quote}
            />
        </>
    );
}

const timeOf = (iso: string, timeZone: string, locale: string) =>
    new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit', timeZone }).format(new Date(iso));
