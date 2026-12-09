'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Clock,
  Coffee,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Users,
  Volume2,
  Wifi,
  Zap,
} from 'lucide-react';
import { Navbar } from '@/components/landing/Navbar';
import { Footer } from '@/components/landing/Footer';
import { VisitActions } from '@/components/visit/VisitActions';
import { CAFE_INFO, MOCK_ZONES } from '@/lib/mock-data';

const WEEKLY_HOURS = [
  { day: 'Monday', hours: '8:00 AM – 10:30 PM' },
  { day: 'Tuesday', hours: '8:00 AM – 10:30 PM' },
  { day: 'Wednesday', hours: '8:00 AM – 10:30 PM' },
  { day: 'Thursday', hours: '8:00 AM – 10:30 PM' },
  { day: 'Friday', hours: '8:00 AM – 11:00 PM' },
  { day: 'Saturday', hours: '8:00 AM – 11:00 PM' },
  { day: 'Sunday', hours: '8:30 AM – 10:30 PM' },
];

export default function VisitPage() {
  const [todayLabel, setTodayLabel] = useState<string>('Tuesday');

  useEffect(() => {
    const day = new Intl.DateTimeFormat('en-US', {
      weekday: 'long',
      timeZone: 'Asia/Karachi',
    }).format(new Date());
    setTodayLabel(day);
  }, []);

  const cafeInfo = CAFE_INFO as Record<string, unknown>;
  const todayHours =
    typeof cafeInfo.todayHours === 'string' && cafeInfo.todayHours.trim()
      ? cafeInfo.todayHours.trim()
      : typeof cafeInfo.hours === 'string' && cafeInfo.hours.trim()
        ? cafeInfo.hours.trim()
        : '8:00 AM – 10:30 PM';

  return (
    <div className="kc-landing flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        {/* 1. Editorial Hero Section */}
        <section className="kc-hero relative overflow-hidden border-b border-white/10 py-14 sm:py-20">
          <div
            aria-hidden="true"
            className="kc-hero-glow pointer-events-none absolute inset-0"
          />

          <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-10 px-5 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#f2a43a]/35 bg-[#f2a43a]/15 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#f2a43a]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Plan Your Stop in Skardu</span>
              </div>

              <h1 className="kc-display text-4xl font-bold leading-[1.06] tracking-tight text-[#f7f2e7] sm:text-5xl">
                Come for the roast,
                <span className="mt-1.5 block text-[#f2a43a]">
                  stay where the air feels calm.
                </span>
              </h1>

              <p className="max-w-xl text-sm leading-relaxed text-[#f7f2e7]/80 sm:text-base">
                {CAFE_INFO.tagline} Check seating moods, pick your corner, and hold a
                seat with your pickup order before you step through the door.
              </p>

              <VisitActions
                cafeName={CAFE_INFO.name}
                address={CAFE_INFO.address}
                phone={CAFE_INFO.phone}
              />

              {/* Quick Vibe Chips */}
              <div className="flex flex-wrap gap-2 pt-2 text-xs text-[#f7f2e7]/85">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5">
                  <Wifi className="h-3.5 w-3.5 text-[#f2a43a]" aria-hidden="true" />
                  <span>Guest Wi-Fi</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5">
                  <Zap className="h-3.5 w-3.5 text-[#f2a43a]" aria-hidden="true" />
                  <span>Power in Work &amp; Window</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5">
                  <Clock className="h-3.5 w-3.5 text-[#f2a43a]" aria-hidden="true" />
                  <span>Today: {todayHours}</span>
                </span>
              </div>
            </div>

            {/* Framed Cafe Visual Card */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-[28px] border border-[#f7f2e7]/15 bg-[#08201a]/80 shadow-[0_24px_70px_rgba(0,0,0,0.45)]">
                <div className="relative h-72 w-full sm:h-80">
                  <Image
                    src="/images/visit-cafe.jpg"
                    alt={`${CAFE_INFO.name} interior and seating atmosphere`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 480px"
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08201a] via-[#08201a]/25 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-widest text-[#f2a43a]">
                        Cafe Location
                      </p>
                      <p className="mt-0.5 text-sm font-bold text-[#f7f2e7]">
                        {CAFE_INFO.address}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-white/10 px-5 py-3.5 text-xs text-[#f7f2e7]/80">
                  <span className="inline-flex items-center gap-1.5">
                    <Coffee className="h-3.5 w-3.5 text-[#f2a43a]" aria-hidden="true" />
                    <span>20-min seat hold with order</span>
                  </span>
                  <Link
                    href="/order"
                    className="font-semibold text-[#f2a43a] hover:underline"
                  >
                    Hold a seat →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Seating Zones Showcase */}
        <section className="mx-auto max-w-6xl px-5 py-14 sm:py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#f2a43a]">
                Seating &amp; Mood
              </p>
              <h2 className="kc-display mt-1.5 text-2xl font-bold text-[#f7f2e7] sm:text-3xl">
                Pick your zone before you arrive
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-[#f7f2e7]/75 sm:text-sm">
              Every corner has its own pace—whether you need quiet focus, mountain views,
              or a quick pickup stop.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {MOCK_ZONES.map((zone) => {
              const freeSeats = Math.max(
                0,
                zone.totalSeats - zone.occupiedSeats - zone.heldSeats
              );

              return (
                <article
                  key={zone.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#f7f2e7]/12 bg-[#08201a]/75 p-5 transition hover:border-[#f2a43a]/50"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="kc-display text-lg font-bold text-[#f7f2e7]">
                        {zone.name}
                      </h3>
                      <span className="rounded-full border border-[#f2a43a]/30 bg-[#f2a43a]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#f2a43a]">
                        {freeSeats} free
                      </span>
                    </div>

                    <div className="mt-4 space-y-2 text-xs text-[#f7f2e7]/80">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 text-[#f7f2e7]/65">
                          <Volume2 className="h-3.5 w-3.5 text-[#f2a43a]" aria-hidden="true" />
                          <span>Noise</span>
                        </span>
                        <span className="font-semibold">{zone.noiseLevel}</span>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 text-[#f7f2e7]/65">
                          <Users className="h-3.5 w-3.5 text-[#f2a43a]" aria-hidden="true" />
                          <span>Capacity</span>
                        </span>
                        <span className="font-semibold">{zone.totalSeats} seats</span>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 text-[#f7f2e7]/65">
                          <Zap className="h-3.5 w-3.5 text-[#f2a43a]" aria-hidden="true" />
                          <span>Power</span>
                        </span>
                        <span className="font-semibold">
                          {zone.hasPower ? 'Available' : 'Limited / None'}
                        </span>
                      </div>
                    </div>
                  </div>

                  <Link
                    href={`/order?zone=${encodeURIComponent(zone.id)}`}
                    className="mt-6 inline-flex items-center justify-between rounded-xl border border-[#f7f2e7]/15 bg-[#f7f2e7]/[0.04] px-3.5 py-2.5 text-xs font-semibold text-[#f7f2e7] transition hover:border-[#f2a43a] hover:bg-[#f2a43a] hover:text-[#0b2a22]"
                  >
                    <span>Hold in {zone.name}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </article>
              );
            })}
          </div>
        </section>

        {/* 3. Hours, Contact & Guest Note */}
        <section className="border-t border-white/10 bg-[#08201a]/55 py-14 sm:py-16">
          <div className="mx-auto grid max-w-6xl gap-6 px-5 lg:grid-cols-12">
            {/* Hours Card */}
            <div className="rounded-2xl border border-[#f7f2e7]/12 bg-[#0b2a22]/85 p-6 lg:col-span-6">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#f2a43a]">
                <Clock className="h-4 w-4" aria-hidden="true" />
                <span>Opening Hours</span>
              </div>
              <h2 className="kc-display mt-2 text-2xl font-bold text-[#f7f2e7]">
                When we brew
              </h2>

              <ul className="mt-5 divide-y divide-white/10 text-sm">
                {WEEKLY_HOURS.map((row) => {
                  const isToday = row.day === todayLabel;
                  return (
                    <li
                      key={row.day}
                      className={`flex items-center justify-between py-2.5 ${
                        isToday ? 'font-bold text-[#f2a43a]' : 'text-[#f7f2e7]/80'
                      }`}
                    >
                      <span>
                        {row.day}
                        {isToday ? ' (Today)' : ''}
                      </span>
                      <span>{row.hours}</span>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Location, Contact & Privacy Card */}
            <div className="flex flex-col justify-between gap-6 rounded-2xl border border-[#f7f2e7]/12 bg-[#0b2a22]/85 p-6 lg:col-span-6">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#f2a43a]">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span>Find Us &amp; Call</span>
                </div>
                <h2 className="kc-display text-2xl font-bold text-[#f7f2e7]">
                  Skardu stop details
                </h2>

                <div className="space-y-3 text-sm text-[#f7f2e7]/85">
                  <p>
                    <span className="block text-xs text-[#f7f2e7]/60">Address</span>
                    <span className="font-medium">{CAFE_INFO.address}</span>
                  </p>

                  <p>
                    <span className="block text-xs text-[#f7f2e7]/60">Phone</span>
                    <a
                      href={`tel:${CAFE_INFO.phone.replace(/\s/g, '')}`}
                      className="inline-flex items-center gap-1.5 font-semibold text-[#f2a43a] hover:underline"
                    >
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{CAFE_INFO.phone}</span>
                    </a>
                  </p>

                  <p className="text-xs leading-relaxed text-[#f7f2e7]/70">
                    Lightweight layout built for mountain connections—menu and seat hold
                    stay quick even when network speeds dip.
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-[#f7f2e7]/10 bg-[#071c16]/75 p-4 text-xs leading-relaxed text-[#f7f2e7]/75">
                <div className="flex items-start gap-2.5">
                  <ShieldCheck
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#f2a43a]"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="font-semibold text-[#f7f2e7]">Guest privacy:</strong>{' '}
                    We only ask for your name and phone number when placing an order or
                    holding a seat so the counter team can prepare your pickup.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Finale CTA Strip */}
        <section className="border-t border-white/10 bg-[#0f3d2e] py-12">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="kc-display text-2xl font-bold text-[#f7f2e7] sm:text-3xl">
                Ready for your cup?
              </h2>
              <p className="mt-1 text-sm text-[#f7f2e7]/80">
                Browse the menu or place a pickup order and reserve your seat ahead.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/menu"
                className="rounded-full border border-[#f7f2e7]/25 px-5 py-2.5 text-sm font-semibold text-[#f7f2e7] transition hover:border-[#f2a43a] hover:text-[#f2a43a]"
              >
                Explore Menu
              </Link>
              <Link
                href="/order"
                className="rounded-full bg-[#f2a43a] px-5 py-2.5 text-sm font-bold text-[#0b2a22] transition hover:brightness-110"
              >
                Order &amp; Hold Seat
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}