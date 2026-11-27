'use client';

import Image from 'next/image';
import Link from 'next/link';

const FINALE_TITLE = 'YOUR SEAT IS WAITING';

export function Finale({ reducedMotion = false }: { reducedMotion?: boolean }) {
  return (
    <section
      aria-labelledby="finale-title"
      className="relative z-20 mx-auto max-w-6xl px-5 py-20"
    >
      <div className="relative isolate overflow-hidden rounded-3xl border border-white/15 bg-[#0f3d2e] shadow-2xl">
        <Image
          src="/images/order-pickup.jpg"
          alt="Fresh coffee and pastries ready for pickup"
          fill
          sizes="(min-width: 1024px) 1152px, 100vw"
          className="object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b2a22]/95 via-[#0b2a22]/80 to-[#0b2a22]/55" />

        <div className="relative z-10 max-w-2xl p-8 sm:p-14">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--kc-amber)]">
            Order Ahead · Gilgit-Baltistan
          </p>

          <h2
            id="finale-title"
            className="kc-display mt-3 text-3xl font-black uppercase leading-[0.98] tracking-tight text-[var(--kc-cream)] sm:text-5xl"
            aria-label={FINALE_TITLE}
          >
            {reducedMotion ? (
              FINALE_TITLE
            ) : (
              FINALE_TITLE.split('').map((ch, idx) => (
                <span
                  key={idx}
                  aria-hidden="true"
                  className="inline-block transition-transform duration-300 hover:-translate-y-1"
                >
                  {ch === ' ' ? '\u00A0' : ch}
                </span>
              ))
            )}
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-[var(--kc-cream)]/85 sm:text-base">
            Pick your pickup time, choose a zone, and we hold your seat while your espresso is pulled.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/order"
              className="rounded-full bg-[var(--kc-amber)] px-7 py-3.5 text-sm font-bold text-[#0b2a22] transition hover:brightness-110"
            >
              Order + Hold Seat
            </Link>
            <Link
              href="/menu"
              className="rounded-full border border-[var(--kc-cream)]/40 bg-white/10 px-7 py-3.5 text-sm font-semibold text-[var(--kc-cream)] transition hover:bg-white/20"
            >
              Browse Menu
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
