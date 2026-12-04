'use client';

import { AdminTopNav } from '@/components/admin/AdminTopNav';
import { OrderBoard } from '@/components/admin/OrderBoard';
import { MOCK_ORDERS } from '@/lib/mock-data';

export default function AdminOrdersPage() {
  return (
    <div className="min-h-screen bg-stone-100 text-stone-900">
      <AdminTopNav />

      <main className="mx-auto max-w-6xl px-4 py-7 space-y-6">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-stone-950">
              Live Orders &amp; Seat Arrivals
            </h1>
            <p className="text-sm text-stone-600">
              Track incoming cafe orders, update preparation stages, and confirm
              held seat arrivals.
            </p>
          </div>
          <p className="text-xs font-medium text-stone-500">
            Gilgit Shift View · Realtime ready
          </p>
        </div>

        <OrderBoard initialOrders={MOCK_ORDERS} />
      </main>
    </div>
  );
}