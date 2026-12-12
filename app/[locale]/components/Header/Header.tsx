'use client';

import { useCallback, useEffect, useState } from 'react';

import ContactLinks from './ContactLinks/ContactLinks';
import css from './Header.module.css';
import LanguagePicker from './LanguagePicker/LanguagePicker';
import Menu from './Menu/Menu';
import MobileBar from './MobileBar/MobileBar';
import MobileMenu from './MobileMenu/MobileMenu';

export default function Header() {
    const [openMenu, setOpenMenu] = useState(false);
    const [scroll, setScroll] = useState(false);

    const toggleMenu = useCallback(() => setOpenMenu((prev) => !prev), []);
    const closeMenu = useCallback(() => setOpenMenu(false), []);

    useEffect(() => {
        const handleScroll = () => setScroll(window.scrollY > 80);

        handleScroll();

        window.addEventListener('scroll', handleScroll, { passive: true });

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return (
        <>
            {/* desktop: fixed top bar with the same contacts and language picker as the mobile bottom bar;
                mobile: only the logo above the hero */}
            <header className={!scroll ? css.header_wrapper : `${css.header_wrapper} ${css.scroll}`}>
                <div className={css.logo} />
                <div className={css.desktop_only}>
                    <Menu />
                </div>
                <div className={`${css.desktop_only} ${css.controls}`}>
                    <LanguagePicker placement={'bottom'} transparent={!scroll} />
                    <ContactLinks />
                </div>
            </header>
            <MobileMenu open={openMenu} onClose={closeMenu} />
            <MobileBar openMenu={openMenu} toggleMenu={toggleMenu} closeMenu={closeMenu} />
        </>
    );
}
