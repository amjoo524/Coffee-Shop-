import Link from 'next/link';
import { OrderCheckoutForm } from '@/components/orders/OrderCheckoutForm';
import { CAFE_INFO } from '@/lib/mock-data';

export default function OrdersPage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-stone-950 text-stone-100">
      {/* Ambient Radial Glow */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-gradient-to-b from-amber-950/25 via-stone-950/0 to-transparent" />

      <div className="relative mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-800/80 pb-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
              {CAFE_INFO.name}
            </p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-stone-100 sm:text-3xl">
              Order &amp; Hold Seat
            </h1>
            <p className="mt-1 text-xs text-stone-400 sm:text-sm">
              Review your items, pick a zone with free seats, and lock in your 20-minute hold.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/menu"
              className="rounded-xl border border-stone-800 bg-stone-900 px-4 py-2.5 text-xs font-semibold text-stone-300 transition hover:border-stone-700 hover:text-white"
            >
              ← Back to Menu
            </Link>
          </div>
        </header>

        <OrderCheckoutForm />
      </div>
    </main>
  );
}