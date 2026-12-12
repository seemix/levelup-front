import type { Variants } from 'framer-motion';

export const backdropAnimation: Variants = {
    hidden: { opacity: 0, transition: { duration: 0.3 } },
    visible: { opacity: 1, transition: { duration: 0.3 } },
};

export const panelAnimation: Variants = {
    hidden: { x: '100%', transition: { duration: 0.35, ease: 'easeIn' } },
    visible: { x: 0, transition: { type: 'spring', stiffness: 260, damping: 30 } },
};

export const itemAnimation: Variants = {
    hidden: { x: 40, opacity: 0 },
    visible: (custom: number) => ({
        x: 0,
        opacity: 1,
        transition: { delay: 0.15 + custom * 0.06, duration: 0.3, ease: 'easeOut' },
    }),
};
