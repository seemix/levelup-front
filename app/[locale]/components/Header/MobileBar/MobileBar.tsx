'use client';

import { useTranslations } from 'next-intl';

import BurgerButton from '../BurgerButton/BurgerButton';
import ContactLinks from '../ContactLinks/ContactLinks';
import LanguagePicker from '../LanguagePicker/LanguagePicker';
import css from './MobileBar.module.css';

type Props = {
    openMenu: boolean;
    toggleMenu: () => void;
    closeMenu: () => void;
};

export default function MobileBar({ openMenu, toggleMenu, closeMenu }: Props) {
    const t = useTranslations();

    return (
        <div className={css.bar}>
            <ContactLinks onNavigate={closeMenu} offset={0} />
            <div className={css.controls}>
                <LanguagePicker placement={'top'} />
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
