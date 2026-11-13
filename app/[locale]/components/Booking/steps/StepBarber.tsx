'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';

import { assets } from '@/app/[locale]/assets';
import { ANY_BARBER, barbersAt } from '@/app/[locale]/lib/booking/selectors';
import css from '../Booking.module.css';
import StepNav from '../StepNav';
import type { StepProps } from './types';

const imageSrc = (url: string) => (url.startsWith('/') ? `${assets.backendUrl}${url}` : url);

export default function StepBarber({ config, state, apply, back, isFirst }: StepProps) {
    const t = useTranslations('booking');
    if (!state.location) return null;
    const barbers = barbersAt(config, state.location);

    return (
        <>
            <h3 className={css.title}>{t('barber.title')}</h3>
            <ul className={css.list}>
                {barbers.length > 1 && (
                    <li>
                        <button
                            type='button'
                            className={`${css.option} ${state.barber === ANY_BARBER ? css.option_selected : ''}`}
                            aria-pressed={state.barber === ANY_BARBER}
                            onClick={() => apply({ barber: ANY_BARBER }, true)}
                        >
                            <span className={css.option_main}>
                                <span className={css.option_name}>{t('barber.any')}</span>
                                <span className={css.option_meta}>{t('barber.anyHint')}</span>
                            </span>
                        </button>
                    </li>
                )}
                {barbers.map((barber) => (
                    <li key={barber.id}>
                        <button
                            type='button'
                            className={`${css.option} ${state.barber === barber.id ? css.option_selected : ''}`}
                            aria-pressed={state.barber === barber.id}
                            onClick={() => apply({ barber: barber.id }, true)}
                        >
                            {barber.image?.url && (
                                <Image
                                    src={imageSrc(barber.image.url)}
                                    alt={barber.image.alt ?? barber.name}
                                    width={56}
                                    height={56}
                                    className={css.avatar}
                                />
                            )}
                            <span className={css.option_main}>
                                <span className={css.option_name}>{barber.name}</span>
                                {barber.position && <span className={css.option_meta}>{barber.position}</span>}
                            </span>
                        </button>
                    </li>
                ))}
            </ul>
            <StepNav onBack={isFirst ? undefined : back} />
        </>
    );
}
