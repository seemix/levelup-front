'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';

import { animation } from '@/app/[locale]/assets';
import { formatMoney } from '@/app/[locale]/lib/booking/format';
import { extrasFor } from '@/app/[locale]/lib/booking/selectors';
import { optionAnimation } from '../animations';
import css from '../Booking.module.css';
import StepNav from '../StepNav';
import type { StepProps } from './types';

export default function StepExtras({ config, locale, state, apply, back }: StepProps) {
    const t = useTranslations('booking');
    if (!state.location || !state.barber || !state.service) return null;

    const options = extrasFor(config, state.location, state.barber, state.service);
    const toggle = (id: string) =>
        apply({
            extras: state.extras.includes(id) ? state.extras.filter((item) => item !== id) : [...state.extras, id],
        });

    return (
        <>
            <h3 className={css.title}>{t('extras.title')}</h3>
            <p className={css.muted}>{t('extras.hint')}</p>
            <ul className={css.list}>
                {options.map(({ extra, offer }, index) => {
                    const selected = state.extras.includes(extra.id);
                    return (
                        <motion.li key={extra.id} {...animation} custom={index} variants={optionAnimation}>
                            <button
                                type='button'
                                className={`${css.option} ${selected ? css.option_selected : ''}`}
                                aria-pressed={selected}
                                onClick={() => toggle(extra.id)}
                            >
                                <span className={css.checkbox} aria-hidden='true'>
                                    {selected ? '✓' : ''}
                                </span>
                                <span className={css.option_main}>
                                    <span className={css.option_name}>{extra.name}</span>
                                    <span className={css.option_meta}>
                                        {t('minutes', { count: offer.durationMinutes })}
                                    </span>
                                </span>
                                <span className={css.option_price}>
                                    {offer.from
                                        ? t('priceFrom', { price: formatMoney(offer.price, locale) })
                                        : `+${formatMoney(offer.price, locale)}`}
                                </span>
                            </button>
                        </motion.li>
                    );
                })}
            </ul>
            <StepNav onBack={back} onNext={() => apply({}, true)} />
        </>
    );
}
