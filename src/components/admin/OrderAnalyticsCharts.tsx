'use client';

import { useMemo, useState } from 'react';
import { BarChart3, PieChart, TrendingUp } from 'lucide-react';
import { MockOrder } from '@/types/order';

interface OrderAnalyticsChartsProps {
  orders: MockOrder[];
}

const HOURLY_RUSH_BASELINE = [
  { hour: '9 AM', orders: 4, revenue: 2400 },
  { hour: '11 AM', orders: 7, revenue: 4650 },
  { hour: '1 PM', orders: 11, revenue: 7400 },
  { hour: '3 PM', orders: 9, revenue: 5900 },
  { hour: '5 PM', orders: 14, revenue: 9600 },
  { hour: '7 PM', orders: 10, revenue: 6800 },
  { hour: '9 PM', orders: 6, revenue: 3900 },
];

export function OrderAnalyticsCharts({ orders }: OrderAnalyticsChartsProps) {
  const [chartMetric, setChartMetric] = useState<'orders' | 'revenue'>('orders');

  // Live zone breakdown computed directly from current OrderBoard state
  const zoneStats = useMemo(() => {
    const activeOrders = orders.filter((o) => o.status !== 'Cancelled');
    const zoneNames = ['Work/Quiet', 'Window', 'Social', 'Takeaway'];

    const counts = zoneNames.map((name) => {
      const matching = activeOrders.filter((o) => o.zoneName === name);
      const count = matching.length;
      const seats = matching.reduce((sum, o) => sum + o.heldSeats, 0);
      return { name, count, seats };
    });

    const maxCount = Math.max(1, ...counts.map((c) => c.count));
    return { counts, maxCount, totalActive: activeOrders.length };
  }, [orders]);

  // Live status distribution computed directly from current OrderBoard state
  const statusBreakdown = useMemo(() => {
    const total = Math.max(1, orders.length);
    const received = orders.filter((o) => o.status === 'Received').length;
    const preparing = orders.filter((o) => o.status === 'Preparing').length;
    const ready = orders.filter((o) => o.status === 'Ready').length;
    const arrived = orders.filter((o) => o.status === 'Arrived').length;
    const cancelled = orders.filter((o) => o.status === 'Cancelled').length;

    return [
      {
        label: 'Received',
        count: received,
        pct: Math.round((received / total) * 100),
        color: 'bg-amber-500',
        dot: 'bg-amber-500',
      },
      {
        label: 'Preparing',
        count: preparing,
        pct: Math.round((preparing / total) * 100),
        color: 'bg-sky-500',
        dot: 'bg-sky-500',
      },
      {
        label: 'Ready',
        count: ready,
        pct: Math.round((ready / total) * 100),
        color: 'bg-emerald-500',
        dot: 'bg-emerald-500',
      },
      {
        label: 'Arrived',
        count: arrived,
        pct: Math.round((arrived / total) * 100),
        color: 'bg-stone-600',
        dot: 'bg-stone-600',
      },
      {
        label: 'Cancelled',
        count: cancelled,
        pct: Math.round((cancelled / total) * 100),
        color: 'bg-red-500',
        dot: 'bg-red-500',
      },
    ];
  }, [orders]);

  const maxHourlyValue = useMemo(() => {
    return Math.max(
      1,
      ...HOURLY_RUSH_BASELINE.map((slot) =>
        chartMetric === 'orders' ? slot.orders : slot.revenue
      )
    );
  }, [chartMetric]);

  return (
    <section
      aria-label="Orders analytics charts"
      className="grid grid-cols-1 gap-4 lg:grid-cols-12"
    >
      {/* Chart 1: Hourly Rush & Revenue Bar Chart */}
      <div className="rounded-2xl border border-stone-200/90 bg-white p-5 shadow-xs lg:col-span-7 flex flex-col justify-between">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-800">
              <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Peak Hours Trend</span>
            </div>
            <h2 className="mt-1 text-base font-bold text-stone-950">
              Today&apos;s Order Rush &amp; Sales
            </h2>
          </div>

          <div className="inline-flex rounded-xl bg-stone-100 p-1 border border-stone-200/80">
            <button
              type="button"
              onClick={() => setChartMetric('orders')}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                chartMetric === 'orders'
                  ? 'bg-stone-950 text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Orders
            </button>
            <button
              type="button"
              onClick={() => setChartMetric('revenue')}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                chartMetric === 'revenue'
                  ? 'bg-stone-950 text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Revenue (Rs.)
            </button>
          </div>
        </div>

        {/* Vertical Bar Visualization */}
        <div className="mt-6 grid grid-cols-7 items-end gap-2.5 h-44 pt-4 border-b border-stone-200 pb-2">
          {HOURLY_RUSH_BASELINE.map((slot) => {
            const rawVal =
              chartMetric === 'orders' ? slot.orders : slot.revenue;
            const heightPct = Math.max(12, Math.round((rawVal / maxHourlyValue) * 100));
            const isPeak = slot.hour === '5 PM';

            return (
              <div
                key={slot.hour}
                className="group flex h-full flex-col items-center justify-end gap-1.5"
              >
                <span className="text-[10px] font-bold text-stone-600 group-hover:text-stone-950">
                  {chartMetric === 'orders'
                    ? slot.orders
                    : `${(slot.revenue / 1000).toFixed(1)}k`}
                </span>
                <div className="relative flex w-full max-w-9 flex-1 items-end justify-center">
                  <div
                    style={{ height: `${heightPct}%` }}
                    className={`w-full rounded-t-lg transition-all duration-300 ${
                      isPeak
                        ? 'bg-amber-600 group-hover:bg-amber-700'
                        : 'bg-stone-800 group-hover:bg-stone-950'
                    }`}
                    title={`${slot.hour}: ${slot.orders} orders (Rs. ${slot.revenue})`}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-2 grid grid-cols-7 gap-2.5 text-center text-[11px] font-medium text-stone-500">
          {HOURLY_RUSH_BASELINE.map((slot) => (
            <span key={slot.hour}>{slot.hour}</span>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between rounded-xl bg-amber-50/70 px-3.5 py-2 text-xs text-amber-950 border border-amber-200/60">
          <span className="inline-flex items-center gap-1.5 font-medium">
            <TrendingUp className="h-3.5 w-3.5 text-amber-800" aria-hidden="true" />
            Peak window: <strong>5:00 PM – 6:00 PM</strong>
          </span>
          <span className="font-semibold">61 total orders today</span>
        </div>
      </div>

      {/* Chart 2: Live Status Pipeline + Zone Demand Breakdown */}
      <div className="rounded-2xl border border-stone-200/90 bg-white p-5 shadow-xs lg:col-span-5 flex flex-col justify-between space-y-5">
        <div>
          <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-800">
            <PieChart className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Live Board Split</span>
          </div>
          <h2 className="mt-1 text-base font-bold text-stone-950">
            Order Pipeline &amp; Zone Load
          </h2>

          {/* Stacked Pipeline Progress Bar */}
          <div className="mt-4">
            <div className="flex h-3 w-full overflow-hidden rounded-full bg-stone-100">
              {statusBreakdown.map(
                (item) =>
                  item.count > 0 && (
                    <div
                      key={item.label}
                      style={{ width: `${item.pct}%` }}
                      className={`${item.color} transition-all duration-300`}
                      title={`${item.label}: ${item.count}`}
                    />
                  )
              )}
            </div>

            <div className="mt-2.5 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-stone-600">
              {statusBreakdown.map((item) => (
                <span
                  key={item.label}
                  className="inline-flex items-center gap-1.5 font-medium"
                >
                  <span className={`h-2 w-2 rounded-full ${item.dot}`} />
                  {item.label}: <strong className="text-stone-900">{item.count}</strong>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Zone Demand Horizontal Bars (Updates Live with OrderBoard) */}
        <div className="space-y-2.5 border-t border-stone-100 pt-4">
          <p className="text-xs font-semibold text-stone-700">
            Active Orders by Zone ({zoneStats.totalActive} active)
          </p>

          {zoneStats.counts.map((zone) => {
            const widthPct = Math.round(
              (zone.count / zoneStats.maxCount) * 100
            );
            return (
              <div key={zone.name} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-stone-800">
                    {zone.name}
                  </span>
                  <span className="text-stone-500">
                    {zone.count} {zone.count === 1 ? 'order' : 'orders'}
                    {zone.seats > 0 ? ` · ${zone.seats} seats` : ''}
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-stone-100">
                  <div
                    style={{ width: `${Math.max(zone.count > 0 ? 15 : 0, widthPct)}%` }}
                    className="h-full rounded-full bg-amber-700 transition-all duration-300"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}