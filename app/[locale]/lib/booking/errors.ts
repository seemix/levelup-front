import type { StepId } from './state';

type Translate = { (key: string): string; has: (key: string) => boolean };

/** Text of an API error code (`errors.*`); unknown codes fall back to `errors.UNKNOWN`. */
export const errorMessage = (t: Translate, code: string): string => (t.has(code) ? t(code) : t('UNKNOWN'));

/** The step where the visitor can fix the problem behind an error code. */
export const stepForError = (code: string): StepId | null => {
    if (code === 'SLOT_TAKEN' || code === 'SLOT_UNAVAILABLE') return 'datetime';
    if (code === 'PHONE_INVALID') return 'phone';
    return null;
};
