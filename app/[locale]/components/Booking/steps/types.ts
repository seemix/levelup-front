import type { FormState, StepId } from '@/app/[locale]/lib/booking/state';
import type { BookingConfig, BookingLocale } from '@/app/[locale]/lib/booking/types';

export type StepProps = {
    config: BookingConfig;
    locale: BookingLocale;
    state: FormState;
    /** Saves the choice; with `advance` also moves to the next step. */
    apply: (patch: Partial<FormState>, advance?: boolean) => void;
    goTo: (step: StepId) => void;
    back: () => void;
    isFirst: boolean;
};
