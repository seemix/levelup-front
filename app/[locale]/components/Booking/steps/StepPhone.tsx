'use client';

import { useTranslations } from 'next-intl';
import { type FormEvent, useState } from 'react';

import { normalizePhone } from '@/app/[locale]/lib/booking/phone';
import css from '../Booking.module.css';
import StepNav from '../StepNav';
import type { StepProps } from './types';

export default function StepPhone({ state, apply, back }: StepProps) {
    const t = useTranslations('booking');
    const te = useTranslations('errors');
    const [invalid, setInvalid] = useState(false);

    const submit = (event?: FormEvent) => {
        event?.preventDefault();
        if (!normalizePhone(state.phone)) {
            setInvalid(true);
            return;
        }
        apply({}, true);
    };

    return (
        <form onSubmit={submit} noValidate>
            <h3 className={css.title}>{t('phone.title')}</h3>
            <label className={css.field}>
                <span className={css.label}>{t('phone.label')}</span>
                <input
                    className={css.input}
                    type='tel'
                    inputMode='tel'
                    autoComplete='tel'
                    placeholder={t('phone.placeholder')}
                    value={state.phone}
                    onChange={(event) => {
                        setInvalid(false);
                        apply({ phone: event.target.value });
                    }}
                    aria-invalid={invalid}
                />
            </label>
            {invalid ? (
                <p className={css.error} role='alert'>
                    {te('PHONE_INVALID')}
                </p>
            ) : (
                <p className={css.muted}>{t('phone.hint')}</p>
            )}
            <StepNav onBack={back} onNext={() => submit()} />
        </form>
    );
}
