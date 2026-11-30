'use client';

import { useMemo, useState } from 'react';
import {
  Armchair,
  Bell,
  BellOff,
  CheckCircle2,
  Clock,
  Flame,
  Phone,
  Search,
  ShoppingBag,
  XCircle,
} from 'lucide-react';
import { OrderAnalyticsCharts } from '@/components/admin/OrderAnalyticsCharts';
import { MockOrder, OrderStatus } from '@/types/order';

interface OrderBoardProps {
  initialOrders: MockOrder[];
}

const FILTER_TABS: Array<'All' | OrderStatus> = [
  'All',
  'Received',
  'Preparing',
  'Ready',
  'Arrived',
  'Cancelled',
];

const STATUS_BADGE_STYLES: Record<OrderStatus, string> = {
  Received: 'bg-amber-100 text-amber-950 border border-amber-300/70',
  Preparing: 'bg-sky-100 text-sky-950 border border-sky-300/70',
  Ready: 'bg-emerald-100 text-emerald-950 border border-emerald-300/70',
  Arrived: 'bg-stone-200 text-stone-800 border border-stone-300',
  Cancelled: 'bg-red-100 text-red-900 border border-red-300/70',
};

const STATUS_ACCENT_BAR: Record<OrderStatus, string> = {
  Received: 'bg-amber-500',
  Preparing: 'bg-sky-500',
  Ready: 'bg-emerald-600',
  Arrived: 'bg-stone-500',
  Cancelled: 'bg-red-500',
};

export function OrderBoard({ initialOrders }: OrderBoardProps) {
  const [orders, setOrders] = useState<MockOrder[]>(initialOrders);
  const [filter, setFilter] = useState<'All' | OrderStatus>('All');
  const [query, setQuery] = useState<string>('');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  const metrics = useMemo(() => {
    const received = orders.filter((o) => o.status === 'Received').length;
    const preparing = orders.filter((o) => o.status === 'Preparing').length;
    const ready = orders.filter((o) => o.status === 'Ready').length;
    const heldSeats = orders
      .filter((o) => o.status !== 'Cancelled' && o.status !== 'Arrived')
      .reduce((sum, o) => sum + o.heldSeats, 0);

    return { received, preparing, ready, heldSeats };
  }, [orders]);

  const visibleOrders = useMemo(() => {
    const q = query.trim().toLowerCase();
    return orders.filter((order) => {
      const matchesFilter = filter === 'All' || order.status === filter;
      const matchesQuery =
        !q ||
        order.id.toLowerCase().includes(q) ||
        order.customerName.toLowerCase().includes(q) ||
        order.phone.toLowerCase().includes(q) ||
        order.zoneName.toLowerCase().includes(q);
      return matchesFilter && matchesQuery;
    });
  }, [orders, filter, query]);

  const updateOrderStatus = (orderId: string, nextStatus: OrderStatus) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId ? { ...order, status: nextStatus } : order
      )
    );
  };

  return (
    <div className="space-y-6">
      {/* KPI Metric Strip */}
      <section
        aria-label="Shift metrics"
        className="grid grid-cols-2 gap-3 sm:grid-cols-4"
      >
        <div className="rounded-2xl border border-stone-200/90 bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs font-medium text-stone-500">
            <span>New Orders</span>
            <ShoppingBag className="h-4 w-4 text-amber-700" aria-hidden="true" />
          </div>
          <p className="mt-2 text-2xl font-bold tracking-tight text-stone-950">
            {metrics.received}
          </p>
          <p className="mt-0.5 text-[11px] text-stone-500">Awaiting prep</p>
        </div>

        <div className="rounded-2xl border border-stone-200/90 bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs font-medium text-stone-500">
            <span>Preparing</span>
            <Flame className="h-4 w-4 text-sky-700" aria-hidden="true" />
          </div>
          <p className="mt-2 text-2xl font-bold tracking-tight text-stone-950">
            {metrics.preparing}
          </p>
          <p className="mt-0.5 text-[11px] text-stone-500">On the bar now</p>
        </div>

        <div className="rounded-2xl border border-stone-200/90 bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs font-medium text-stone-500">
            <span>Ready</span>
            <CheckCircle2
              className="h-4 w-4 text-emerald-700"
              aria-hidden="true"
            />
          </div>
          <p className="mt-2 text-2xl font-bold tracking-tight text-stone-950">
            {metrics.ready}
          </p>
          <p className="mt-0.5 text-[11px] text-stone-500">For pickup / table</p>
        </div>

        <div className="rounded-2xl border border-stone-200/90 bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs font-medium text-stone-500">
            <span>Active Seat Holds</span>
            <Armchair className="h-4 w-4 text-amber-800" aria-hidden="true" />
          </div>
          <p className="mt-2 text-2xl font-bold tracking-tight text-stone-950">
            {metrics.heldSeats}
          </p>
          <p className="mt-0.5 text-[11px] text-stone-500">20-min hold window</p>
        </div>
      </section>

      {/* Live Analytics Charts */}
      <OrderAnalyticsCharts orders={orders} />

      {/* Filter & Search Toolbar */}
      <div className="flex flex-col gap-3 rounded-2xl border border-stone-200/90 bg-white p-4 shadow-xs lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {FILTER_TABS.map((tab) => {
            const active = filter === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'bg-stone-950 text-white shadow-xs'
                    : 'bg-stone-100 text-stone-700 hover:bg-stone-200/80'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative flex-1 sm:w-60 sm:flex-initial">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-stone-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search order, guest, zone..."
              className="w-full rounded-xl border border-stone-300 bg-stone-50 py-2 pl-8 pr-3 text-xs text-stone-900 placeholder:text-stone-400 focus:border-amber-700 focus:bg-white focus:outline-none"
            />
          </div>

          <button
            type="button"
            onClick={() => setSoundEnabled((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
              soundEnabled
                ? 'border-amber-300 bg-amber-50 text-amber-950'
                : 'border-stone-200 bg-stone-100 text-stone-600'
            }`}
          >
            {soundEnabled ? (
              <>
                <Bell
                  className="h-3.5 w-3.5 text-amber-800"
                  aria-hidden="true"
                />
                <span>Chime On</span>
              </>
            ) : (
              <>
                <BellOff
                  className="h-3.5 w-3.5 text-stone-500"
                  aria-hidden="true"
                />
                <span>Muted</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Orders Grid */}
      {visibleOrders.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-stone-300 bg-white p-10 text-center">
          <p className="text-sm font-semibold text-stone-800">
            No matching orders found
          </p>
          <p className="mt-1 text-xs text-stone-500">
            Try switching status filters or clearing your search query.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {visibleOrders.map((order) => (
            <article
              key={order.id}
              className="relative overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-xs flex flex-col justify-between"
            >
              <div
                className={`h-1.5 w-full ${STATUS_ACCENT_BAR[order.status]}`}
              />

              <div className="p-5 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold tracking-wide text-stone-500">
                        #{order.id}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          STATUS_BADGE_STYLES[order.status]
                        }`}
                      >
                        {order.status}
                      </span>
                    </div>
                    <h2 className="mt-1.5 text-base font-bold text-stone-950">
                      {order.customerName}
                    </h2>
                  </div>

                  <div className="text-right">
                    <p className="text-base font-bold text-stone-950">
                      Rs. {order.total}
                    </p>
                    <p className="text-[11px] text-stone-500">
                      {order.createdMinutesAgo}m ago
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="inline-flex items-center gap-1 rounded-lg bg-stone-100 px-2.5 py-1 font-medium text-stone-800">
                    <Clock className="h-3.5 w-3.5 text-stone-500" aria-hidden="true" />
                    <span>{order.pickupTime}</span>
                  </span>

                  <span className="inline-flex items-center gap-1 rounded-lg bg-amber-50 px-2.5 py-1 font-semibold text-amber-950 border border-amber-200/70">
                    <Armchair
                      className="h-3.5 w-3.5 text-amber-800"
                      aria-hidden="true"
                    />
                    <span>
                      {order.zoneName}
                      {order.heldSeats > 0 ? ` · ${order.heldSeats} seats` : ''}
                    </span>
                  </span>

                  <span className="rounded-lg bg-stone-100 px-2.5 py-1 font-semibold text-stone-700">
                    {order.paymentMethod}
                  </span>

                  <span className="inline-flex items-center gap-1 rounded-lg bg-stone-100 px-2.5 py-1 font-medium text-stone-700">
                    <Phone className="h-3 w-3 text-stone-500" aria-hidden="true" />
                    <span>{order.phone}</span>
                  </span>
                </div>

                <div className="rounded-xl bg-stone-50/90 p-3 border border-stone-100 space-y-1.5 text-xs">
                  {order.items.map((item, idx) => (
                    <div
                      key={`${order.id}-${item.name}-${idx}`}
                      className="flex items-center justify-between text-stone-800"
                    >
                      <span>
                        <span className="font-bold text-stone-950">
                          {item.qty}×
                        </span>{' '}
                        {item.name}
                      </span>
                      <span className="font-semibold text-stone-700">
                        Rs. {item.qty * item.price}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-stone-100 bg-stone-50/60 px-5 py-3.5 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => updateOrderStatus(order.id, 'Preparing')}
                    className="rounded-lg border border-sky-200 bg-sky-50 px-2.5 py-1.5 text-xs font-semibold text-sky-900 transition hover:bg-sky-100"
                  >
                    Preparing
                  </button>
                  <button
                    type="button"
                    onClick={() => updateOrderStatus(order.id, 'Ready')}
                    className="rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-900 transition hover:bg-emerald-100"
                  >
                    Ready
                  </button>
                  <button
                    type="button"
                    onClick={() => updateOrderStatus(order.id, 'Arrived')}
                    className="inline-flex items-center gap-1 rounded-lg bg-stone-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-stone-800"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Arrived</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => updateOrderStatus(order.id, 'Cancelled')}
                  className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-red-700 transition hover:bg-red-50"
                >
                  <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Cancel</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}  