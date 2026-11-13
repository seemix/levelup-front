'use client';

import { useTranslations } from 'next-intl';

import { formatMoney } from '@/app/[locale]/lib/booking/format';
import { servicesFor } from '@/app/[locale]/lib/booking/selectors';
import css from '../Booking.module.css';
import StepNav from '../StepNav';
import type { StepProps } from './types';

export default function StepService({ config, locale, state, apply, back }: StepProps) {
    const t = useTranslations('booking');
    if (!state.location || !state.barber) return null;

    const options = servicesFor(config, state.location, state.barber);
    // Categories in the order of the CMS; services without a known category go last, without a heading.
    const groups = [
        ...config.categories.map((category) => ({
            id: category.id,
            name: category.name,
            items: options.filter((option) => option.service.category === category.id),
        })),
        {
            id: 'other',
            name: '',
            items: options.filter((option) => !config.categories.some((c) => c.id === option.service.category)),
        },
    ].filter((group) => group.items.length > 0);

    return (
        <>
            <h3 className={css.title}>{t('service.title')}</h3>
            {groups.map((group) => (
                <div key={group.id} className={css.group}>
                    {group.name && <h4 className={css.group_title}>{group.name}</h4>}
                    <ul className={css.list}>
                        {group.items.map(({ service, offer }) => (
                            <li key={service.id}>
                                <button
                                    type='button'
                                    className={`${css.option} ${state.service === service.id ? css.option_selected : ''}`}
                                    aria-pressed={state.service === service.id}
                                    onClick={() => apply({ service: service.id }, true)}
                                >
                                    <span className={css.option_main}>
                                        <span className={css.option_name}>{service.name}</span>
                                        <span className={css.option_meta}>
                                            {t('minutes', { count: offer.durationMinutes })}
                                        </span>
                                    </span>
                                    <span className={css.option_price}>
                                        {offer.from
                                            ? t('priceFrom', { price: formatMoney(offer.price, locale) })
                                            : formatMoney(offer.price, locale)}
                                    </span>
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
            <StepNav onBack={back} />
        </>
    );
}
