'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import type { Zone } from '@/types';
import { getZoneStatus } from '@/lib/pulse';

const ZONE_IMAGES: Record<string, string> = {
  'Work/Quiet': '/images/zone-work.jpg',
  Social: '/images/zone-social.jpg',
  Window: '/images/zone-window.jpg',
  Takeaway: '/images/zone-takeaway.jpg',
};

function ZoneGlassCard({ zone, index }: { zone: Zone; index: number }) {
  const status = getZoneStatus(zone);
  const imgSrc = ZONE_IMAGES[zone.name] ?? '/images/zone-work.jpg';
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handlePointerMove = (e: React.PointerEvent<HTMLLIElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 10, ry: nx * 12 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <li
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      className="kc-zone-card group relative flex flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0f3d2e]/90 shadow-2xl transition-transform duration-300 ease-out"
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transitionDelay: `${index * 40}ms`,
      }}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0b2a22]">
        <Image
          src={imgSrc}
          alt={`${zone.name} zone`}
          fill
          sizes="(min-width: 1024px) 260px, (min-width: 640px) 45vw, 90vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b2a22] via-transparent to-transparent" />
        <div className="absolute top-3 right-3 flex items-center gap-1.5">
          {status.hasPowerBadge && (
            <span className="rounded-full bg-[var(--kc-amber)] px-2.5 py-0.5 text-[11px] font-bold text-[#0b2a22]">
              Power
            </span>
          )}
        </div>
        <span className="absolute bottom-2.5 left-3 text-[11px] font-medium text-[var(--kc-cream)]/80">
          {status.updatedLabel}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <h3 className="kc-display text-lg font-extrabold uppercase tracking-tight text-[var(--kc-cream)]">
            {zone.name}
          </h3>

          {status.unavailable ? (
            <p className="mt-2 text-sm font-medium text-amber-300/90">
              Status unavailable
            </p>
          ) : (
            <div className="mt-2.5 space-y-1.5 text-xs text-[var(--kc-cream)]/85">
              <p className="font-semibold text-[var(--kc-amber)]">
                {status.seatsLabel}
              </p>
              <div className="flex items-center justify-between text-[var(--kc-cream)]/75">
                <span>{status.noiseLabel}</span>
                <span>{status.waitLabel}</span>
              </div>
            </div>
          )}
        </div>

        <Link
          href={`/order?zone=${encodeURIComponent(zone.id)}`}
          className="mt-4 inline-flex w-full items-center justify-center rounded-full border border-[var(--kc-amber)]/50 bg-[var(--kc-amber)]/15 px-4 py-2 text-xs font-bold text-[var(--kc-amber)] transition hover:bg-[var(--kc-amber)] hover:text-[#0b2a22]"
        >
          Hold Seat
        </Link>
      </div>
    </li>
  );
}

export function ZoneCards({ zones }: { zones: Zone[] }) {
  return (
    <section id="pulse" aria-labelledby="zones-title" className="mx-auto max-w-6xl px-5">
      <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--kc-amber)]">
            Live Cafe Pulse
          </p>
          <h2
            id="zones-title"
            className="kc-display mt-2 text-3xl font-black uppercase tracking-tight text-[var(--kc-cream)] sm:text-4xl"
          >
            Pick Your Spot
          </h2>
        </div>
        <p className="max-w-sm text-sm text-[var(--kc-cream)]/75">
          Four zones, live seat availability, noise level and wait time before you step out.
        </p>
      </div>

      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {zones.map((zone, i) => (
          <ZoneGlassCard key={zone.id} zone={zone} index={i} />
        ))}
      </ul>
    </section>
  );
}
