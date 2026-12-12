'use client';

import { useTranslations } from 'next-intl';
import { Link } from 'react-scroll';

import css from './Menu.module.css';
import { menuItems } from './menuItems';

// Desktop navigation; on mobile the menu is MobileMenu, opened from the bottom bar.
export default function Menu() {
    const t = useTranslations();

    return (
        <nav>
            <ul className={css.navigation}>
                {menuItems.map((item) => (
                    <li key={item.id}>
                        <Link
                            smooth={true}
                            duration={800}
                            offset={-10}
                            to={item.to}
                            href={`#${item.to}`}
                            onClick={() => {
                                window.history.pushState(null, '', `#${item.to}`);
                            }}
                            className={css.nav_link}
                        >
                            {t(item.name)}
                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
