'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';

import { animation } from '@/app/[locale]/assets';
import Loader from '@/app/[locale]/components/Loader/Loader';
import { getDays, getSlots } from '@/app/[locale]/lib/booking/client';
import { errorMessage } from '@/app/[locale]/lib/booking/errors';
import { formatLocalDate } from '@/app/[locale]/lib/booking/format';
import { toSelection } from '@/app/[locale]/lib/booking/state';
import type { DaysResponse, Slot } from '@/app/[locale]/lib/booking/types';
import { slotAnimation } from '../animations';
import css from '../Booking.module.css';
import Calendar from '../Calendar/Calendar';
import StepNav from '../StepNav';
import type { StepProps } from './types';

export default function StepDateTime({ locale, state, apply, back }: StepProps) {
    const t = useTranslations('booking');
    const te = useTranslations('errors');
    const selection = toSelection(state);
    // The selection is a new object on every render: the request depends on its parts.
    const key = selection ? JSON.stringify(selection) : '';

    const [days, setDays] = useState<DaysResponse | null>(null);
    const [daysError, setDaysError] = useState<string | null>(null);
    const [slots, setSlots] = useState<Slot[] | null>(null);
    const [slotsError, setSlotsError] = useState<string | null>(null);

    // biome-ignore lint/correctness/useExhaustiveDependencies: `key` is the serialized selection
    useEffect(() => {
        if (!selection) return;
        let cancelled = false;
        setDays(null);
        setDaysError(null);
        getDays(selection)
            .then((data) => !cancelled && setDays(data))
            .catch((e: { code?: string }) => !cancelled && setDaysError(e.code ?? 'UNKNOWN'));
        return () => {
            cancelled = true;
        };
    }, [key]);

    // biome-ignore lint/correctness/useExhaustiveDependencies: `key` is the serialized selection
    useEffect(() => {
        if (!selection || !state.date) {
            setSlots(null);
            return;
        }
        let cancelled = false;
        setSlots(null);
        setSlotsError(null);
        getSlots(selection, state.date)
            .then((data) => !cancelled && setSlots(data.slots))
            .catch((e: { code?: string }) => !cancelled && setSlotsError(e.code ?? 'UNKNOWN'));
        return () => {
            cancelled = true;
        };
    }, [key, state.date]);

    return (
        <>
            <h3 className={css.title}>{t('datetime.title')}</h3>

            {daysError && (
                <p className={css.error} role='alert'>
                    {errorMessage(te, daysError)}
                </p>
            )}
            {!days && !daysError && <Loader contained />}
            {days && days.days.length === 0 && <p className={css.muted}>{t('datetime.noDays')}</p>}
            {days && days.days.length > 0 && (
                <>
                    <p className={css.muted}>{t('datetime.pickDay')}</p>
                    <Calendar
                        locale={locale}
                        days={days.days}
                        from={days.from}
                        to={days.to}
                        value={state.date}
                        // A new day drops the previously chosen time.
                        onChange={(date) => apply({ date, start: null })}
                    />
                </>
            )}

            {state.date && (
                <div className={css.group}>
                    <h4 className={css.group_title}>
                        {t('datetime.pickTime', { date: formatLocalDate(state.date, locale) })}
                    </h4>
                    {slotsError && (
                        <p className={css.error} role='alert'>
                            {errorMessage(te, slotsError)}
                        </p>
                    )}
                    {!slots && !slotsError && <Loader contained />}
                    {slots && slots.length === 0 && <p className={css.muted}>{t('datetime.noSlots')}</p>}
                    {slots && slots.length > 0 && (
                        <ul className={css.slots}>
                            {slots.map((slot, index) => (
                                <motion.li key={slot.start} {...animation} custom={index} variants={slotAnimation}>
                                    <button
                                        type='button'
                                        className={`${css.slot} ${state.start === slot.start ? css.option_selected : ''}`}
                                        aria-pressed={state.start === slot.start}
                                        onClick={() => apply({ start: slot.start }, true)}
                                    >
                                        {slot.time}
                                    </button>
                                </motion.li>
                            ))}
                        </ul>
                    )}
                </div>
            )}
            <StepNav onBack={back} />
        </>
    );
}
