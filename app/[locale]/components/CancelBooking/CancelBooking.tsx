'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useCallback, useEffect, useState } from 'react';

import { assets } from '@/app/[locale]/assets';
import booking from '@/app/[locale]/components/Booking/Booking.module.css';
import { ApiError } from '@/app/[locale]/lib/api';
import { cancelBookingByToken, getCancelInfo } from '@/app/[locale]/lib/booking/client';
import { formatDateTime } from '@/app/[locale]/lib/booking/format';
import type { BookingLocale, CancelInfo } from '@/app/[locale]/lib/booking/types';
import { Link } from '@/i18n/navigation';
import css from './CancelBooking.module.css';

type Phase = 'loading' | 'ready' | 'cancelling' | 'done' | 'error';

export default function CancelBooking({ token }: { token: string }) {
    const t = useTranslations('cancel');
    const tErrors = useTranslations('errors');
    const locale = useLocale() as BookingLocale;

    const [phase, setPhase] = useState<Phase>('loading');
    const [info, setInfo] = useState<CancelInfo | null>(null);
    const [error, setError] = useState<string | null>(null);

    const errorText = useCallback(
        (e: unknown) => {
            const code = e instanceof ApiError ? e.code : 'UNKNOWN';
            return tErrors.has(code) ? tErrors(code) : tErrors('UNKNOWN');
        },
        [tErrors],
    );

    const load = useCallback(() => {
        setPhase('loading');
        getCancelInfo(token, locale)
            .then((data) => {
                setInfo(data);
                setError(null);
                setPhase(data.status === 'scheduled' ? 'ready' : 'done');
            })
            .catch((e) => {
                setError(errorText(e));
                setPhase('error');
            });
    }, [token, locale, errorText]);

    useEffect(load, [load]);

    const cancel = async () => {
        setPhase('cancelling');
        setError(null);
        try {
            await cancelBookingByToken(token);
            setInfo((prev) => (prev ? { ...prev, status: 'cancelled_by_client', canCancel: false } : prev));
            setPhase('done');
        } catch (e) {
            setError(errorText(e));
            // The state may have changed (too late, already cancelled): reload the details.
            getCancelInfo(token, locale)
                .then((data) => {
                    setInfo(data);
                    setPhase(data.status === 'scheduled' ? 'ready' : 'done');
                })
                .catch(() => setPhase('error'));
        }
    };

    const phone = info?.location.phone || assets.salonPhone;
    const showDetails = info !== null && phase !== 'loading' && phase !== 'error';

    return (
        <div className={`card ${booking.panel} ${css.panel}`}>
            <h1 className={booking.title}>{t('title')}</h1>

            {phase === 'loading' && <p className={booking.muted}>{t('loading')}</p>}

            {phase === 'error' && (
                <>
                    <p className={booking.error} role='alert'>
                        {error}
                    </p>
                    <button type='button' className={booking.button_secondary} onClick={load}>
                        {t('retry')}
                    </button>
                </>
            )}

            {showDetails && (
                <>
                    {phase === 'done' && <p>{info.status.startsWith('cancelled') ? t('cancelled') : t('notActive')}</p>}

                    <dl className={booking.summary}>
                        <div className={booking.summary_row}>
                            <dt>{t('date')}</dt>
                            <dd>{formatDateTime(info.start, locale, assets.timeZone)}</dd>
                        </div>
                        <div className={booking.summary_row}>
                            <dt>{t('barber')}</dt>
                            <dd>{info.barber.name}</dd>
                        </div>
                        <div className={booking.summary_row}>
                            <dt>{t('service')}</dt>
                            <dd>{info.service.name}</dd>
                        </div>
                        <div className={booking.summary_row}>
                            <dt>{t('location')}</dt>
                            <dd>
                                {info.location.name}
                                {info.location.address ? `, ${info.location.address}` : ''}
                            </dd>
                        </div>
                    </dl>

                    {error && (
                        <p className={booking.error} role='alert'>
                            {error}
                        </p>
                    )}

                    {phase !== 'done' && info.canCancel && (
                        <button
                            type='button'
                            className={booking.button_primary}
                            disabled={phase === 'cancelling'}
                            onClick={cancel}
                        >
                            {phase === 'cancelling' ? t('cancelling') : t('cancelButton')}
                        </button>
                    )}

                    {phase !== 'done' && !info.canCancel && (
                        <p>
                            {t('tooLate', { hours: info.clientCancelMinHours })}{' '}
                            <a className={booking.link} href={`tel:${phone}`}>
                                {phone}
                            </a>
                        </p>
                    )}
                </>
            )}

            <p>
                <Link href='/' className={booking.link}>
                    {t('home')}
                </Link>
            </p>
        </div>
    );
}
