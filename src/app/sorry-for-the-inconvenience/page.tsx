import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Scheduled maintenance | Booking Hub',
  description:
    'Booking Hub is temporarily unavailable while we complete scheduled maintenance.',
  robots: { index: false, follow: false },
};

/**
 * Maintenance surface for Phase 1 client (static export).
 * Uses `<img>` (not next/image) because `output: 'export'` ships a fully static `/out` build.
 * Typography matches the rest of Phase 1 via `--font-avenir`.
 */
export default function SorryForTheInconveniencePage() {
  return (
    <main className="min-h-screen w-full flex flex-col items-center justify-center px-5 sm:px-6 py-10 sm:py-12 bg-booking-bg font-avenir">
      <div className="w-full max-w-lg text-center">
        <img
          src="/blue-teal.webp"
          alt="Booking Hub Logo"
          className="h-12 sm:h-14 w-auto mx-auto mb-10 object-contain max-w-full"
        />
        <h1
          className="text-2xl sm:text-3xl font-bold text-booking-dark mb-8 leading-tight"
          style={{ fontFamily: 'var(--font-avenir)', fontWeight: 700 }}
        >
          Sorry for the inconvenience
        </h1>
        <p
          className="text-base sm:text-lg text-booking-gray mb-8 leading-relaxed"
          style={{ fontFamily: 'var(--font-avenir)', fontWeight: 400 }}
        >
          Booking Hub is currently undergoing scheduled maintenance while we complete an
          important system update.
        </p>
        <p
          className="text-sm sm:text-base text-booking-gray mb-8 leading-relaxed"
          style={{ fontFamily: 'var(--font-avenir)', fontWeight: 400 }}
        >
          The platform will be available again shortly. Thank you for your patience while we
          complete this work safely.
        </p>
        <p
          className="text-sm sm:text-base text-booking-gray leading-relaxed"
          style={{ fontFamily: 'var(--font-avenir)', fontWeight: 400 }}
        >
          For any enquiries, please contact us at{' '}
          <a href="mailto:info@booking-hub.co.uk" className="text-booking-teal underline-offset-2 hover:underline">
            info@booking-hub.co.uk
          </a>{' '}
          or call{' '}
          <a href="tel:+441639502345" className="text-booking-teal underline-offset-2 hover:underline">
            01639 502345
          </a>
          .
        </p>
      </div>
    </main>
  );
}
