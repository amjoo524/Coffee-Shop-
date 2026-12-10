import { Suspense } from 'react';
import Link from 'next/link';
import { connection } from 'next/server';
import {
  Armchair,
  Clock,
  Coffee,
  MapPin,
  Phone,
  Sparkles,
  Wifi,
} from 'lucide-react';
import { CAFE_INFO, MOCK_ZONES } from '@/lib/mock-data';

const fallbackHours =
  'todayHours' in CAFE_INFO && CAFE_INFO.todayHours
    ? String(CAFE_INFO.todayHours)
    : CAFE_INFO.hours;

async function LiveTodayBanner() {
  await connection();

  const todayName = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    timeZone: 'Asia/Karachi',
  }).format(new Date());

  return (
    <p className="mt-1 text-xs text-stone-400 sm:text-sm">
      {todayName} • {fallbackHours}
    </p>
  );
}

async function LiveTodayHoursCard() {
  await connection();

  const todayName = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    timeZone: 'Asia/Karachi',
  }).format(new Date());

  return (
    <div className="rounded-3xl border border-stone-800 bg-stone-900/75 p-5 backdrop-blur-md">
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
        <Clock className="h-4 w-4" />
        <span>Hours ({todayName})</span>
      </div>
      <p className="mt-3 text-base font-bold text-stone-100">
        {fallbackHours}
      </p>
      <p className="mt-1 text-xs text-stone-400">
        Fresh morning bake &amp; afternoon pour-over bar open daily.
      </p>
    </div>
  );
}

export default function VisitPage() {
  const zonesWithFreeSeats = MOCK_ZONES.map((zone) => ({
    ...zone,
    freeSeats: Math.max(
      0,
      zone.totalSeats - zone.occupiedSeats - zone.heldSeats
    ),
  }));

  const totalFreeSeats = zonesWithFreeSeats.reduce(
    (sum, z) => sum + z.freeSeats,
    0
  );

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-stone-950 text-stone-100">
      {/* Ambient Top Glow */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-gradient-to-b from-amber-950/25 via-stone-950/0 to-transparent" />

      <div className="relative mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6">
        {/* Header */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-800/80 pb-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
              {CAFE_INFO.name}
            </p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-stone-100 sm:text-3xl">
              Visit the Roastery
            </h1>
            <Suspense
              fallback={
                <p className="mt-1 text-xs text-stone-400 sm:text-sm">
                  {fallbackHours}
                </p>
              }
            >
              <LiveTodayBanner />
            </Suspense>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/menu"
              className="rounded-xl border border-amber-500/35 bg-amber-500/10 px-4 py-2.5 text-xs font-bold text-amber-300 transition hover:bg-amber-500/20"
            >
              Browse Menu
            </Link>
            <Link
              href="/orders"
              className="rounded-xl bg-amber-500 px-4 py-2.5 text-xs font-bold text-stone-950 shadow-md shadow-amber-500/20 transition hover:bg-amber-400"
            >
              Order &amp; Hold Seat →
            </Link>
            <Link
              href="/"
              className="rounded-xl border border-stone-800 bg-stone-900 px-4 py-2.5 text-xs font-semibold text-stone-300 transition hover:border-stone-700 hover:text-white"
            >
              ← Home
            </Link>
          </div>
        </header>

        {/* Top Info Cards */}
        <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-3xl border border-stone-800 bg-stone-900/75 p-5 backdrop-blur-md">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
              <MapPin className="h-4 w-4" />
              <span>Location</span>
            </div>
            <p className="mt-3 text-base font-bold text-stone-100">
              {CAFE_INFO.address}
            </p>
            <p className="mt-1 text-xs text-stone-400">
              Easy walk-in access &amp; 20-minute timed seat holds on orders.
            </p>
          </div>

          <Suspense
            fallback={
              <div className="rounded-3xl border border-stone-800 bg-stone-900/75 p-5 backdrop-blur-md">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
                  <Clock className="h-4 w-4" />
                  <span>Hours (Today)</span>
                </div>
                <p className="mt-3 text-base font-bold text-stone-100">
                  {fallbackHours}
                </p>
                <p className="mt-1 text-xs text-stone-400">
                  Fresh morning bake &amp; afternoon pour-over bar open daily.
                </p>
              </div>
            }
          >
            <LiveTodayHoursCard />
          </Suspense>

          <div className="rounded-3xl border border-stone-800 bg-stone-900/75 p-5 backdrop-blur-md">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
              <Armchair className="h-4 w-4" />
              <span>Live Seating</span>
            </div>
            <p className="mt-3 text-base font-bold text-emerald-300">
              {totalFreeSeats} Free Seats Right Now
            </p>
            <p className="mt-1 text-xs text-stone-400">
              Hold up to 4 seats per order for 20 minutes before arrival.
            </p>
          </div>
        </section>

        {/* Zones Overview */}
        <section className="rounded-3xl border border-stone-800 bg-stone-900/75 p-6 shadow-xl shadow-black/30 backdrop-blur-md">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-800 pb-4">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-amber-400" />
              <h2 className="text-lg font-bold text-stone-100">
                Cafe Zones &amp; Atmosphere
              </h2>
            </div>
            <Link
              href="/orders"
              className="text-xs font-semibold text-amber-400 hover:underline"
            >
              Hold a seat in any zone →
            </Link>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {zonesWithFreeSeats.map((zone) => (
              <div
                key={zone.id}
                className="rounded-2xl border border-stone-800 bg-stone-950/75 p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-stone-100">
                    {zone.name}
                  </h3>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                      zone.freeSeats > 0
                        ? 'bg-emerald-500/15 text-emerald-300'
                        : 'bg-stone-800 text-stone-400'
                    }`}
                  >
                    {zone.freeSeats > 0
                      ? `${zone.freeSeats} of ${zone.totalSeats} free`
                      : 'Currently full'}
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-stone-400">
                  <span>Vibe: {zone.noiseLevel}</span>
                  <span>•</span>
                  <span>Avg prep: ~{zone.waitMinutes}m</span>
                  {zone.hasPower && (
                    <>
                      <span>•</span>
                      <span className="inline-flex items-center gap-1 text-amber-300">
                        <Wifi className="h-3.5 w-3.5" />
                        Power &amp; Wi-Fi
                      </span>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact & Quick Footer */}
        <footer className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-stone-800/80 bg-stone-900/50 px-6 py-4 text-xs text-stone-400">
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-stone-300">
              <Coffee className="h-4 w-4 text-amber-400" />
              {CAFE_INFO.name}
            </span>
            {'phone' in CAFE_INFO && CAFE_INFO.phone && (
              <span className="inline-flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-amber-400" />
                {String(CAFE_INFO.phone)}
              </span>
            )}
          </div>

          <Link
            href="/menu"
            className="font-semibold text-amber-400 hover:underline"
          >
            Start an Order →
          </Link>
        </footer>
      </div>
    </main>
  );
}