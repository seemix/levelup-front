import type { Metadata } from 'next';

import CancelBooking from '@/app/[locale]/components/CancelBooking/CancelBooking';

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default async function CancelPage({ params }: { params: Promise<{ locale: string; token: string }> }) {
    const { token } = await params;
    return (
        <main>
            <CancelBooking token={token} />
        </main>
    );
}
