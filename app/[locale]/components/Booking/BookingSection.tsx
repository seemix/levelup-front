'use client';

import SectionHeader from '@/app/[locale]/components/SectionHeader/SectionHeader';
import BookingFlow from './BookingFlow';
import { BOOKING_SECTION_ID, useBooking } from './BookingProvider';

/** Hidden until a "Book" button is pressed (decision 6); the whole booking happens inside. */
export default function BookingSection() {
    const { isOpen } = useBooking();
    if (!isOpen) return null;

    return (
        <section id={BOOKING_SECTION_ID}>
            <SectionHeader caption={'makeAppointment'} />
            <BookingFlow />
        </section>
    );
}
