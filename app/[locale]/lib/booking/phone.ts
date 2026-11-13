import { parsePhoneNumberFromString } from 'libphonenumber-js';

/** E.164 for a valid phone (national numbers are read as Moldovan); the server validates again. */
export const normalizePhone = (value: string): string | null => {
    const phone = parsePhoneNumberFromString(value.trim(), 'MD');
    return phone?.isValid() ? phone.number : null;
};
