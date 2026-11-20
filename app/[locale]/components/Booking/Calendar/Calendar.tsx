'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { useMemo, useState } from 'react';

import { animation } from '@/app/[locale]/assets';
import { toLocalDate } from '@/app/[locale]/lib/booking/format';
import type { BookingLocale } from '@/app/[locale]/lib/booking/types';
import { monthAnimation, optionAnimation } from '../animations';
import css from './Calendar.module.css';

type Props = {
    locale: BookingLocale;
    /** Local `YYYY-MM-DD` dates with free slots. */
    days: string[];
    /** First and last bookable local dates (the months shown are limited to them). */
    from: string;
    to: string;
    value: string | null;
    onChange: (date: string) => void;
};

const monthIndexOf = (date: string) => {
    const [year, month] = date.split('-').map(Number);
    return year * 12 + (month - 1);
};

/** Month grid (weeks start on Monday); only days with free slots can be pressed. */
export default function Calendar({ locale, days, from, to, value, onChange }: Props) {
    const t = useTranslations('booking');
    const first = monthIndexOf(from);
    const last = monthIndexOf(to);
    const [month, setMonth] = useState(() => Math.min(Math.max(monthIndexOf(value ?? days[0] ?? from), first), last));
    const available = useMemo(() => new Set(days), [days]);

    const year = Math.floor(month / 12);
    const monthIndex = month % 12;
    const daysInMonth = new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate();
    const offset = (new Date(Date.UTC(year, monthIndex, 1)).getUTCDay() + 6) % 7;

    const title = new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
        new Date(Date.UTC(year, monthIndex, 1)),
    );
    // 2024-01-01 is a Monday.
    const weekdays = Array.from({ length: 7 }, (_, i) =>
        new Intl.DateTimeFormat(locale, { weekday: 'short', timeZone: 'UTC' }).format(
            new Date(Date.UTC(2024, 0, 1 + i)),
        ),
    );
    const dayLabel = new Intl.DateTimeFormat(locale, { dateStyle: 'full', timeZone: 'UTC' });

    return (
        <motion.div className={css.calendar} {...animation} custom={0} variants={optionAnimation}>
            <div className={css.header}>
                <button
                    type='button'
                    className={css.arrow}
                    onClick={() => setMonth((m) => m - 1)}
                    disabled={month <= first}
                    aria-label={t('datetime.prevMonth')}
                >
                    ‹
                </button>
                <span className={css.month}>{title}</span>
                <button
                    type='button'
                    className={css.arrow}
                    onClick={() => setMonth((m) => m + 1)}
                    disabled={month >= last}
                    aria-label={t('datetime.nextMonth')}
                >
                    ›
                </button>
            </div>
            <motion.div key={month} className={css.grid} initial='hidden' animate='visible' variants={monthAnimation}>
                {weekdays.map((name) => (
                    <span key={name} className={css.weekday}>
                        {name}
                    </span>
                ))}
                {Array.from({ length: offset }, (_, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: static filler cells before the 1st
                    <span key={`blank-${i}`} />
                ))}
                {Array.from({ length: daysInMonth }, (_, i) => {
                    const date = toLocalDate(year, monthIndex, i + 1);
                    const enabled = available.has(date);
                    return (
                        <button
                            key={date}
                            type='button'
                            className={`${css.day} ${value === date ? css.selected : ''}`}
                            disabled={!enabled}
                            aria-pressed={value === date}
                            aria-label={dayLabel.format(new Date(Date.UTC(year, monthIndex, i + 1)))}
                            onClick={() => onChange(date)}
                        >
                            {i + 1}
                        </button>
                    );
                })}
            </motion.div>
        </motion.div>
    );
}
