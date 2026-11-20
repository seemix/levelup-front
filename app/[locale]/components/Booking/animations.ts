import type { Variants } from 'framer-motion';

/** List option: fades in with a blur, staggered by its index (`custom`). */
export const optionAnimation: Variants = {
    hidden: {
        opacity: 0,
        x: 40,
        filter: 'blur(5px)',
    },
    visible: (custom: number) => ({
        opacity: 1,
        x: 0,
        filter: 'blur(0)',
        transition: { delay: custom * 0.08, duration: 0.5, ease: 'easeInOut' },
    }),
};

/** Time slot: many in a row, so a shorter stagger than for options. */
export const slotAnimation: Variants = {
    hidden: {
        opacity: 0,
        scale: 0.9,
        filter: 'blur(4px)',
    },
    visible: (custom: number) => ({
        opacity: 1,
        scale: 1,
        filter: 'blur(0)',
        transition: { delay: Math.min(custom, 20) * 0.03, duration: 0.4, ease: 'easeInOut' },
    }),
};

/** Month grid: fades in again when the month changes. */
export const monthAnimation: Variants = {
    hidden: { opacity: 0, filter: 'blur(4px)' },
    visible: { opacity: 1, filter: 'blur(0)', transition: { duration: 0.35, ease: 'easeInOut' } },
};
