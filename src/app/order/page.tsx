import Link from 'next/link';
import { ArrowLeft, Armchair } from 'lucide-react';
import { OrderCheckoutForm } from '@/components/order/OrderCheckoutForm';
import { CAFE_INFO, MOCK_ZONES } from '@/lib/mock-data';

export default function OrderPage() {
  return (
    <main className="min-h-screen bg-stone-100 text-stone-900">
      <div className="mx-auto max-w-xl px-4 py-8 space-y-6">
        <header className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-800">
              {CAFE_INFO.name}
            </p>
            <h1 className="mt-0.5 flex items-center gap-2 text-2xl font-bold text-stone-900">
              <Armchair className="h-6 w-6 text-amber-800" aria-hidden="true" />
              <span>Order &amp; Hold Seat</span>
            </h1>
          </div>

          <Link
            href="/menu"
            className="inline-flex items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3.5 py-2 text-xs font-semibold text-stone-800 transition hover:bg-stone-50"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Menu</span>
          </Link>
        </header>

        <OrderCheckoutForm zones={MOCK_ZONES} />
      </div>
    </main>
  );
}