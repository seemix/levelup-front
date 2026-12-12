'use client';

import { useCallback, useEffect, useState } from 'react';
import { FaInstagram } from 'react-icons/fa';

import { assets } from '@/app/[locale]/assets';
import css from './Header.module.css';
import LanguageSwitcher from './LanguageSwitcher/LanguageSwitcher';
import Menu from './Menu/Menu';
import MobileBar from './MobileBar/MobileBar';
import MobileMenu from './MobileMenu/MobileMenu';

export default function Header() {
    const [openMenu, setOpenMenu] = useState(false);
    const [scroll, setScroll] = useState(false);

    const toggleMenu = useCallback(() => setOpenMenu((prev) => !prev), []);
    const closeMenu = useCallback(() => setOpenMenu(false), []);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 80) setScroll(true);
            else setScroll(false);
        };

        handleScroll();

        window.addEventListener('scroll', handleScroll, { passive: true });

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return (
        <>
            {/* desktop: fixed top bar with navigation; mobile: only the logo above the hero */}
            <header className={!scroll ? css.header_wrapper : `${css.header_wrapper} ${css.scroll}`}>
                <div className={css.logo} />
                <div className={`${css.lang_switcher_wrapper} ${css.desktop_only}`}>
                    <a
                        className={css.insta_link}
                        href={assets.instagramUrl}
                        target={'_blank'}
                        rel={'noreferrer'}
                        aria-label={'Instagram'}
                    >
                        <FaInstagram size={'2em'} />
                    </a>
                    <LanguageSwitcher scroll={scroll} />
                </div>
                <div className={css.desktop_only}>
                    <Menu />
                </div>
            </header>
            <MobileMenu open={openMenu} onClose={closeMenu} />
            <MobileBar openMenu={openMenu} toggleMenu={toggleMenu} closeMenu={closeMenu} />
        </>
    );
}
