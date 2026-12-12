'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { PiArrowUpBold } from 'react-icons/pi';

import { arrowUpAnimation } from '@/app/[locale]/components/ArrowUp/animations';
import css from './ArrowUp.module.css';

export default function ArrowUp() {
    const t = useTranslations();
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const updatePosition = () => {
            setIsVisible(window.scrollY > 100);
        };

        updatePosition();

        window.addEventListener('scroll', updatePosition, { passive: true });
        return () => window.removeEventListener('scroll', updatePosition);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
        window.history.pushState(null, '', '#top');
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.button
                    type={'button'}
                    className={css.arrow_up}
                    aria-label={t('toTop')}
                    onClick={scrollToTop}
                    variants={arrowUpAnimation}
                    initial={'hidden'}
                    animate={'visible'}
                    exit={'quit'}
                    whileHover={'hover'}
                    whileTap={'tap'}
                >
                    <PiArrowUpBold />
                </motion.button>
            )}
        </AnimatePresence>
    );
}
