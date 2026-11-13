'use client';

import { useTranslations } from 'next-intl';

import css from './Booking.module.css';

type Props = {
    onBack?: () => void;
    onNext?: () => void;
    nextLabel?: string;
    nextDisabled?: boolean;
};

/** "Back" / "Next" row under a step; the first step has no "Back". */
export default function StepNav({ onBack, onNext, nextLabel, nextDisabled }: Props) {
    const t = useTranslations('booking');

    return (
        <div className={css.nav}>
            {onBack ? (
                <button type='button' className={css.button_secondary} onClick={onBack}>
                    {t('back')}
                </button>
            ) : (
                <span />
            )}
            {onNext && (
                <button type='button' className={css.button_primary} onClick={onNext} disabled={nextDisabled}>
                    {nextLabel ?? t('next')}
                </button>
            )}
        </div>
    );
}
