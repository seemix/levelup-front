'use client';

import { useTranslations } from 'next-intl';

import type { StepId } from '@/app/[locale]/lib/booking/state';
import css from './Booking.module.css';

type Props = { steps: StepId[]; current: StepId; onSelect: (step: StepId) => void };

/** Progress: finished steps are buttons (going back keeps the choices), the current label is shown. */
export default function Stepper({ steps, current, onSelect }: Props) {
    const t = useTranslations('booking');
    const index = steps.indexOf(current);

    return (
        <nav className={css.stepper} aria-label={t('progress')}>
            <ol className={css.stepper_list}>
                {steps.map((step, i) => (
                    <li key={step} className={css.stepper_item}>
                        <button
                            type='button'
                            className={`${css.stepper_dot} ${i === index ? css.stepper_current : ''} ${i < index ? css.stepper_done : ''}`}
                            disabled={i >= index}
                            onClick={() => onSelect(step)}
                            aria-current={i === index ? 'step' : undefined}
                            aria-label={t(`steps.${step}`)}
                        >
                            {i + 1}
                        </button>
                    </li>
                ))}
            </ol>
            <p className={css.stepper_label}>
                {t('stepOf', { current: index + 1, total: steps.length })} · {t(`steps.${current}`)}
            </p>
        </nav>
    );
}
