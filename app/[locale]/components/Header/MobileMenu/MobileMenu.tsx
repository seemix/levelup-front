'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { useEffect } from 'react';
import { Link } from 'react-scroll';

import { menuItems } from '../Menu/menuItems';
import { backdropAnimation, itemAnimation, panelAnimation } from './animations';
import css from './MobileMenu.module.css';

type Props = {
    open: boolean;
    onClose: () => void;
};

export default function MobileMenu({ open, onClose }: Props) {
    const t = useTranslations();

    useEffect(() => {
        if (!open) return;
        const { overflow } = document.body.style;
        document.body.style.overflow = 'hidden';
        const closeOnEscape = (event: KeyboardEvent) => {
            if (event.key === 'Escape') onClose();
        };
        document.addEventListener('keydown', closeOnEscape);
        return () => {
            document.body.style.overflow = overflow;
            document.removeEventListener('keydown', closeOnEscape);
        };
    }, [open, onClose]);

    return (
        <AnimatePresence>
            {open && (
                <>
                    <motion.div
                        key={'backdrop'}
                        className={css.backdrop}
                        variants={backdropAnimation}
                        initial={'hidden'}
                        animate={'visible'}
                        exit={'hidden'}
                        onClick={onClose}
                    />
                    <motion.nav
                        key={'panel'}
                        className={css.panel}
                        variants={panelAnimation}
                        initial={'hidden'}
                        animate={'visible'}
                        exit={'hidden'}
                        aria-label={t('menu')}
                    >
                        <ul className={css.list}>
                            {menuItems.map((item, index) => (
                                <motion.li key={item.id} variants={itemAnimation} custom={index}>
                                    <Link
                                        className={css.link}
                                        href={`#${item.to}`}
                                        to={item.to}
                                        smooth={true}
                                        duration={800}
                                        offset={-10}
                                        onClick={() => {
                                            window.history.pushState(null, '', `#${item.to}`);
                                            onClose();
                                        }}
                                    >
                                        {t(item.name)}
                                    </Link>
                                </motion.li>
                            ))}
                        </ul>
                    </motion.nav>
                </>
            )}
        </AnimatePresence>
    );
}
