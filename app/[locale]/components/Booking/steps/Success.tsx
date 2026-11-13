'use client';

import { useTranslations } from 'next-intl';

import { formatDateTime, formatMoney } from '@/app/[locale]/lib/booking/format';
import type { FormState } from '@/app/[locale]/lib/booking/state';
import type { BookingConfig, BookingLocale, BookingResult } from '@/app/[locale]/lib/booking/types';
import { Link } from '@/i18n/navigation';
import css from '../Booking.module.css';

type Props = {
    config: BookingConfig;
    locale: BookingLocale;
    state: FormState;
    result: BookingResult;
    onReset: () => void;
};

export default function Success({ config, locale, state, result, onReset }: Props) {
    const t = useTranslations('booking');
    const service = config.services.find((item) => item.id === result.service);
    const location = config.locations.find((item) => item.id === result.location);

    return (
        <div className={`card ${css.panel} ${css.success}`}>
            <div className={css.success_icon} aria-hidden='true'>
                ✓
            </div>
            <h3 className={css.title}>{t('success.title')}</h3>
            <p>{t('success.text', { name: state.firstName.trim() })}</p>

            <dl className={css.summary}>
                <div className={css.summary_row}>
                    <dt>{t('summary.date')}</dt>
                    <dd>{formatDateTime(result.start, locale, config.settings.timeZone)}</dd>
                </div>
                <div className={css.summary_row}>
                    <dt>{t('summary.barber')}</dt>
                    <dd>{result.barber.name}</dd>
                </div>
                <div className={css.summary_row}>
                    <dt>{t('summary.service')}</dt>
                    <dd>{service?.name ?? ''}</dd>
                </div>
                {location && config.locations.length > 1 && (
                    <div className={css.summary_row}>
                        <dt>{t('summary.location')}</dt>
                        <dd>{location.name}</dd>
                    </div>
                )}
                <div className={`${css.summary_row} ${css.total}`}>
                    <dt>{t('summary.total')}</dt>
                    <dd>{formatMoney(result.total, locale)}</dd>
                </div>
            </dl>

            {state.email.trim() && <p className={css.muted}>{t('success.emailSent', { email: state.email.trim() })}</p>}
            <p className={css.muted}>{t('success.cancelHint', { hours: config.settings.clientCancelMinHours })}</p>
            <p>
                <Link href={`/booking/cancel/${result.cancelToken}`} className={css.link}>
                    {t('success.cancelLink')}
                </Link>
            </p>

            <button type='button' className={css.button_secondary} onClick={onReset}>
                {t('success.bookAgain')}
            </button>
        </div>
    );
}
