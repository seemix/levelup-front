import type { Variants } from 'framer-motion';

// `custom` is the side the list opens to: -1 — up (mobile bottom bar), 1 — down (desktop header)
export const languagesAnimation: Variants = {
    hidden: (direction: number) => ({ opacity: 0, y: -10 * direction, transition: { duration: 0.15 } }),
    visible: { opacity: 1, y: 0, transition: { duration: 0.2, ease: 'easeOut' } },
};
