'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { GiRazor } from 'react-icons/gi';
import { ImScissors } from 'react-icons/im';
import { SlClock } from 'react-icons/sl';
import { TfiBrushAlt } from 'react-icons/tfi';

import { animation } from '@/app/[locale]/assets';
import { blockAnimation } from '@/app/[locale]/components/Services/SingleServiceCard/animations';
import type { ServiceGroup } from '@/app/[locale]/components/Services/serviceType';
import css from './SingleServiceCard.module.css';

// Categories come from the CMS, the card icon is picked by position.
const ICONS = [ImScissors, GiRazor, TfiBrushAlt];

export default function SingleServiceCard({ group, index }: { group: ServiceGroup; index: number }) {
    const t = useTranslations('booking');
    const Icon = ICONS[index % ICONS.length];
    return (
        <motion.div
            className={`card ${css.service_card}`}
            {...animation}
            custom={index + 2.5}
            variants={blockAnimation}
        >
            <div className={css.price_icon_wrap}>
                <Icon />
            </div>
            {group.services.map((service) => (
                <div className={css.price_item} key={service.id}>
                    <h3>{service.name}</h3>
                    <div className={css.time}>
                        <SlClock /> {t('minutes', { count: service.durationMinutes })}
                    </div>
                </div>
            ))}
        </motion.div>
    );
}
