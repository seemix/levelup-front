'use client';

import { useTranslations } from 'next-intl';
import { PiInstagramLogo, PiMapPinLight, PiPhoneLight } from 'react-icons/pi';
import { Link } from 'react-scroll';

import { assets } from '@/app/[locale]/assets';
import css from './ContactLinks.module.css';

// Instagram, call and «show on map» (scrolls to the contacts section with the map)
export default function ContactLinks({ onNavigate }: { onNavigate?: () => void }) {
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
                offset={-10}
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
