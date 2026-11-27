import Link from 'next/link';
import type { Zone } from '@/types';
import { getZoneStatus } from '@/lib/pulse';

interface PulseCardProps {
  zones: Zone[];
  /** When set, shows the "Order & Hold a Seat" button as a link to this route. */
  orderHref?: string;
}

export function PulseCard({ zones, orderHref }: PulseCardProps) {
  return (
    <section
      aria-label="Cafe Pulse"
      className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm"
    >
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-amber-800">
            Cafe Pulse
          </p>
          <h2 className="mt-1 text-lg font-bold text-stone-900">
            Live Seats, Noise &amp; Wait
          </h2>
        </div>
        <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-900">
          Live Preview
        </span>
      </div>

      <div className="space-y-3">
        {zones.map((zone) => {
          const status = getZoneStatus(zone);

          return (
            <div
              key={zone.id}
              className="rounded-xl border border-stone-100 bg-stone-50 p-3.5"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-stone-900">
                    {zone.name}
                  </span>
                  {status.hasPowerBadge && (
                    <span className="rounded bg-stone-200 px-1.5 py-0.5 text-[11px] font-medium text-stone-700">
                      Power
                    </span>
                  )}
                </div>
                <span className="text-xs text-stone-500">
                  {status.updatedLabel}
                </span>
              </div>

              {status.unavailable ? (
                <p className="mt-2 text-sm font-medium text-stone-600">
                  Status unavailable
                </p>
              ) : (
                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-sm">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-md px-2.5 py-1 font-semibold ${
                        status.isTakeaway
                          ? 'bg-sky-100 text-sky-900'
                          : 'bg-emerald-100 text-emerald-900'
                      }`}
                    >
                      {status.seatsLabel}
                    </span>
                    <span className="rounded-md bg-stone-200/80 px-2.5 py-1 text-xs font-medium text-stone-800">
                      {status.noiseLabel}
                    </span>
                  </div>
                  <span className="text-xs font-medium text-stone-700">
                    {status.waitLabel}
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {orderHref && (
        <Link
          href={orderHref}
          className="mt-4 block w-full rounded-xl bg-stone-900 px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-stone-800"
        >
          Order &amp; Hold a Seat
        </Link>
      )}
    </section>
  );
}
