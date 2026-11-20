'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';

import { animation } from '@/app/[locale]/assets';
import { formatMoney } from '@/app/[locale]/lib/booking/format';
import { servicesFor } from '@/app/[locale]/lib/booking/selectors';
import { optionAnimation } from '../animations';
import css from '../Booking.module.css';
import StepNav from '../StepNav';
import type { StepProps } from './types';

export default function StepService({ config, locale, state, apply, back }: StepProps) {
    const t = useTranslations('booking');
    if (!state.location || !state.barber) return null;

    const options = servicesFor(config, state.location, state.barber);

    return (
        <>
            <h3 className={css.title}>{t('service.title')}</h3>
            <ul className={css.list}>
                {options.map(({ service, offer }, index) => (
                    <motion.li key={service.id} {...animation} custom={index} variants={optionAnimation}>
                        <button
                            type='button'
                            className={`${css.option} ${state.service === service.id ? css.option_selected : ''}`}
                            aria-pressed={state.service === service.id}
                            onClick={() => apply({ service: service.id })}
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
                    </motion.li>
                ))}
            </ul>
            <StepNav onBack={back} onNext={state.service ? () => apply({}, true) : undefined} />
        </>
    );
}
