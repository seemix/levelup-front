'use client';

import { useTranslations } from 'next-intl';

import css from '../Booking.module.css';
import StepNav from '../StepNav';
import type { StepProps } from './types';

export default function StepLocation({ config, state, apply, back, isFirst }: StepProps) {
    const t = useTranslations('booking');

    return (
        <>
            <h3 className={css.title}>{t('location.title')}</h3>
            <ul className={css.list}>
                {config.locations.map((location) => (
                    <li key={location.id}>
                        <button
                            type='button'
                            className={`${css.option} ${state.location === location.id ? css.option_selected : ''}`}
                            aria-pressed={state.location === location.id}
                            onClick={() => apply({ location: location.id }, true)}
                        >
                            <span className={css.option_main}>
                                <span className={css.option_name}>{location.name}</span>
                                {location.address && <span className={css.option_meta}>{location.address}</span>}
                            </span>
                        </button>
                    </li>
                ))}
            </ul>
            <StepNav onBack={isFirst ? undefined : back} />
        </>
    );
}
