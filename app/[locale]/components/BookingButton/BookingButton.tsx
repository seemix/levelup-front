'use client';
import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';

import { animation } from '@/app/[locale]/assets';
import { useBooking } from '@/app/[locale]/components/Booking/BookingProvider';
import { bookingButtonAnimation } from '@/app/[locale]/components/BookingButton/animations';
import css from './BookingButton.module.css';

export default function BookingButton() {
    const t = useTranslations();
    const { native, open } = useBooking();

    // easyweek: the `booking` class is the trigger of the EasyWeek widget; native: the button opens the section.
    return (
        <motion.button
            className={native ? css.booking_button : `${css.booking_button} booking`}
            onClick={native ? open : undefined}
            type={'button'}
            {...animation}
            variants={bookingButtonAnimation}
            exit={'quit'}
            whileHover={'hover'}
            whileTap={'tap'}
        >
            {t('book')}
        </motion.button>
    );
}
