'use client';

import { createContext, type ReactNode, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { scroller } from 'react-scroll';

import { assets } from '@/app/[locale]/assets';

export const BOOKING_SECTION_ID = 'booking';

/** The same smooth scroll as the menu links: `Menu.tsx` on desktop, `MobileMenu.tsx` on mobile (no fixed header there). */
export const scrollToBooking = () =>
    scroller.scrollTo(BOOKING_SECTION_ID, {
        smooth: true,
        duration: 800,
        offset: window.matchMedia('(max-width: 1024px)').matches ? 0 : -10,
    });

type BookingContextValue = {
    /** `true` with `NEXT_PUBLIC_BOOKING_PROVIDER=native`: the buttons open the booking section. */
    native: boolean;
    isOpen: boolean;
    open: () => void;
};

const BookingContext = createContext<BookingContextValue>({ native: false, isOpen: false, open: () => {} });

export const useBooking = () => useContext(BookingContext);

export default function BookingProvider({ children }: { children: ReactNode }) {
    const native = assets.bookingProvider === 'native';
    const [isOpen, setIsOpen] = useState(false);
    // Every press bumps the counter: the first one reveals the section, the next ones only scroll to it.
    const [presses, setPresses] = useState(0);

    const open = useCallback(() => {
        if (!native) return;
        setIsOpen(true);
        setPresses((count) => count + 1);
    }, [native]);

    // Runs after the commit that mounted the section, so the target element exists.
    useEffect(() => {
        if (presses > 0) scrollToBooking();
    }, [presses]);

    const value = useMemo(() => ({ native, isOpen, open }), [native, isOpen, open]);

    return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}
