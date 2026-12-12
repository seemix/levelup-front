'use client';

import css from './LanguageSwitcher.module.css';
import { useChangeLanguage } from './useChangeLanguage';

export default function LanguageSwitcher({ scroll }: { scroll: boolean }) {
    const { language, otherLanguages, changeLanguage } = useChangeLanguage();

    return (
        <div className={css.menu_wrapper}>
            <ul>
                <li>
                    <span className={css.menu_parent}>
                        {language}
                        <i className={css.arrow_right}></i>
                    </span>

                    <ul>
                        {otherLanguages.map((item) => (
                            <li className={scroll ? css.scroll_background : ''} key={item}>
                                <button type={'button'} className={css.button} onClick={() => changeLanguage(item)}>
                                    <span className={css.dropdown}>{item}</span>
                                </button>
                            </li>
                        ))}
                    </ul>
                </li>
            </ul>
        </div>
    );
}
