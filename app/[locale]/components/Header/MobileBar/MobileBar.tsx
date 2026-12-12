'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';
import { PiInstagramLogo, PiMapPinLight, PiPhoneLight } from 'react-icons/pi';
import { Link } from 'react-scroll';

import { assets } from '@/app/[locale]/assets';
import BurgerButton from '../BurgerButton/BurgerButton';
import { useChangeLanguage } from '../LanguageSwitcher/useChangeLanguage';
import { languagesAnimation } from './animations';
import css from './MobileBar.module.css';

type Props = {
    openMenu: boolean;
    toggleMenu: () => void;
    closeMenu: () => void;
};

export default function MobileBar({ openMenu, toggleMenu, closeMenu }: Props) {
    const t = useTranslations();
    const { language, otherLanguages, changeLanguage } = useChangeLanguage();
    const [openLanguages, setOpenLanguages] = useState(false);
    const languagesRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!openLanguages) return;
        const closeOnOutsideClick = (event: PointerEvent) => {
            if (!languagesRef.current?.contains(event.target as Node)) setOpenLanguages(false);
        };
        document.addEventListener('pointerdown', closeOnOutsideClick);
        return () => document.removeEventListener('pointerdown', closeOnOutsideClick);
    }, [openLanguages]);

    return (
        <div className={css.bar}>
            <div className={css.contacts}>
                <a
                    className={css.icon_link}
                    href={assets.instagramUrl}
                    target={'_blank'}
                    rel={'noreferrer'}
                    aria-label={'Instagram'}
                >
                    <PiInstagramLogo />
                </a>
                <a className={css.icon_link} href={`tel:${assets.salonPhone}`} aria-label={t('callUs')}>
                    <PiPhoneLight />
                </a>
                <Link
                    className={css.icon_link}
                    href={'#contacts'}
                    to={'contacts'}
                    smooth={true}
                    duration={800}
                    offset={-10}
                    onClick={() => {
                        window.history.pushState(null, '', '#contacts');
                        closeMenu();
                    }}
                    aria-label={t('showOnMap')}
                >
                    <PiMapPinLight />
                </Link>
            </div>

            <div className={css.controls}>
                <div className={css.languages} ref={languagesRef}>
                    <button
                        type={'button'}
                        className={`button_reset ${css.language_toggle}`}
                        onClick={() => setOpenLanguages((prev) => !prev)}
                        aria-expanded={openLanguages}
                        aria-label={t('language')}
                    >
                        {language}
                        <i className={openLanguages ? `${css.chevron} ${css.chevron_open}` : css.chevron} />
                    </button>
                    <AnimatePresence>
                        {openLanguages && (
                            <motion.ul
                                className={css.language_list}
                                variants={languagesAnimation}
                                initial={'hidden'}
                                animate={'visible'}
                                exit={'hidden'}
                            >
                                {otherLanguages.map((item) => (
                                    <li key={item}>
                                        <button
                                            type={'button'}
                                            className={`button_reset ${css.language_item}`}
                                            onClick={() => {
                                                setOpenLanguages(false);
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

                <button
                    type={'button'}
                    className={`button_reset ${css.burger}`}
                    onClick={toggleMenu}
                    aria-expanded={openMenu}
                    aria-label={t('menu')}
                >
                    <BurgerButton openMenu={openMenu} />
                </button>
            </div>
        </div>
    );
}
