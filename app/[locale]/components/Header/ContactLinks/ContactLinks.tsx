'use client';

import { useTranslations } from 'next-intl';
import { PiInstagramLogo, PiMapPinLight, PiPhoneLight } from 'react-icons/pi';
import { Link } from 'react-scroll';

import { assets } from '@/app/[locale]/assets';
import css from './ContactLinks.module.css';

// Instagram, call and «show on map» (scrolls to the contacts section with the map)
// `offset`: the desktop header is fixed and covers the top of the section, the mobile one is not
export default function ContactLinks({ onNavigate, offset = -10 }: { onNavigate?: () => void; offset?: number }) {
    const t = useTranslations();

    return (
        <div className={css.links}>
            <a
                className={css.link}
                href={assets.instagramUrl}
                target={'_blank'}
                rel={'noreferrer'}
                aria-label={'Instagram'}
            >
                <PiInstagramLogo />
            </a>
            <a className={css.link} href={`tel:${assets.salonPhone}`} aria-label={t('callUs')}>
                <PiPhoneLight />
            </a>
            <Link
                className={css.link}
                href={'#contacts'}
                to={'contacts'}
                smooth={true}
                duration={800}
                offset={offset}
                onClick={() => {
                    window.history.pushState(null, '', '#contacts');
                    onNavigate?.();
                }}
                aria-label={t('showOnMap')}
            >
                <PiMapPinLight />
            </Link>
        </div>
    );
}
