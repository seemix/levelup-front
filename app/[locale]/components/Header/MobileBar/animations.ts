import type { Variants } from 'framer-motion';

export const languagesAnimation: Variants = {
    hidden: { opacity: 0, y: 10, transition: { duration: 0.15 } },
    visible: { opacity: 1, y: 0, transition: { duration: 0.2, ease: 'easeOut' } },
};
