'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';

import { languagesAnimation } from './animations';
import css from './LanguagePicker.module.css';
import { useChangeLanguage } from './useChangeLanguage';

type Props = {
    placement: 'top' | 'bottom';
    /** desktop header over the hero is transparent — the list follows it */
    transparent?: boolean;
};

export default function LanguagePicker({ placement, transparent = false }: Props) {
    const t = useTranslations();
    const { language, otherLanguages, changeLanguage } = useChangeLanguage();
    const [open, setOpen] = useState(false);
    const rootRef = useRef<HTMLDivElement>(null);
    const direction = placement === 'top' ? -1 : 1;

    useEffect(() => {
        if (!open) return;
        const closeOnOutsideClick = (event: PointerEvent) => {
            if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
        };
        document.addEventListener('pointerdown', closeOnOutsideClick);
        return () => document.removeEventListener('pointerdown', closeOnOutsideClick);
    }, [open]);

    return (
        <div className={css.root} ref={rootRef}>
            <button
                type={'button'}
                className={`button_reset ${css.toggle}`}
                onClick={() => setOpen((prev) => !prev)}
                aria-expanded={open}
                aria-label={t('language')}
            >
                {language}
                <i
                    className={
                        open ? `${css.chevron} ${placement === 'top' ? css.chevron_up : css.chevron_down}` : css.chevron
                    }
                />
            </button>
            <AnimatePresence>
                {open && (
                    <motion.ul
                        className={`${css.list} ${placement === 'top' ? css.list_top : css.list_bottom} ${transparent ? css.list_transparent : ''}`}
                        variants={languagesAnimation}
                        custom={direction}
                        initial={'hidden'}
                        animate={'visible'}
                        exit={'hidden'}
                    >
                        {otherLanguages.map((item) => (
                            <li key={item}>
                                <button
                                    type={'button'}
                                    className={`button_reset ${css.item}`}
                                    onClick={() => {
                                        setOpen(false);
                                        changeLanguage(item);
                                    }}
                                >
                                    {item}
                                </button>
                            </li>
                        ))}
                    </motion.ul>
                )}
            </AnimatePresence>
        </div>
    );
}
