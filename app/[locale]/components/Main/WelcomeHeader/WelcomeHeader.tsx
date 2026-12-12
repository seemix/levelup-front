'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';

import { animation, assets } from '@/app/[locale]/assets';
import { headerAnimation } from '@/app/[locale]/components/Main/WelcomeHeader/animation';
import css from './WelcomeHeader.module.css';

export default function WelcomeHeader() {
    const t = useTranslations();
    return (
        <div className={css.welcome}>
            <motion.h1 {...animation} custom={0} variants={headerAnimation}>
                <span className={css.greeting}>{t('welcome')}</span>
                <span className={css.name}>
                    {assets.barbershopName} {t('barbershop')}
                </span>
            </motion.h1>
        </div>
    );
}
