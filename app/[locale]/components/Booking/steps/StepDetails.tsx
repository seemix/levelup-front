'use client';

import { useTranslations } from 'next-intl';
import { type FormEvent, useState } from 'react';

import css from '../Booking.module.css';
import StepNav from '../StepNav';
import type { StepProps } from './types';

// Limits of the public API (levelup `src/endpoints/booking/create.ts`).
const NAME_MAX = 60;
const EMAIL_MAX = 254;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Field = 'firstName' | 'lastName' | 'email';

/** First name is required (A4); last name and email are optional. */
export default function StepDetails({ state, apply, back }: StepProps) {
    const t = useTranslations('booking');
    const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});

    const validate = (): Partial<Record<Field, string>> => {
        const found: Partial<Record<Field, string>> = {};
        const firstName = state.firstName.trim();
        const lastName = state.lastName.trim();
        const email = state.email.trim();
        if (!firstName) found.firstName = 'required';
        else if (firstName.length > NAME_MAX) found.firstName = 'tooLong';
        if (lastName.length > NAME_MAX) found.lastName = 'tooLong';
        if (email && (email.length > EMAIL_MAX || !EMAIL_RE.test(email))) found.email = 'email';
        return found;
    };

    const submit = (event?: FormEvent) => {
        event?.preventDefault();
        const found = validate();
        setErrors(found);
        if (Object.keys(found).length === 0) apply({}, true);
    };

    const change = (field: Field, value: string) => {
        setErrors((prev) => ({ ...prev, [field]: undefined }));
        apply({ [field]: value });
    };

    const input = (field: Field, type: string, autoComplete: string, optional: boolean) => (
        <label className={css.field}>
            <span className={css.label}>
                {t(`details.${field}`)}
                {optional && <span className={css.optional}> · {t('details.optional')}</span>}
            </span>
            <input
                className={css.input}
                type={type}
                autoComplete={autoComplete}
                maxLength={field === 'email' ? EMAIL_MAX : NAME_MAX}
                value={state[field]}
                onChange={(event) => change(field, event.target.value)}
                aria-invalid={Boolean(errors[field])}
            />
            {errors[field] && (
                <span className={css.error} role='alert'>
                    {t(`validation.${errors[field]}`, { max: NAME_MAX })}
                </span>
            )}
        </label>
    );

    return (
        <form onSubmit={submit} noValidate>
            <h3 className={css.title}>{t('details.title')}</h3>
            {input('firstName', 'text', 'given-name', false)}
            {input('lastName', 'text', 'family-name', true)}
            {input('email', 'email', 'email', true)}
            <p className={css.muted}>{t('details.emailHint')}</p>
            <StepNav onBack={back} onNext={() => submit()} />
        </form>
    );
}
