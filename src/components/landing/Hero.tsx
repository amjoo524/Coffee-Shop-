'use client';

import Image from 'next/image';
import Link from 'next/link';
import type { MutableRefObject } from 'react';
import { HERO_DRINKS, type StoryProgressState } from '@/lib/storyProgress';

interface HeroProps {
  cafeName: string;
  tagline: string;
  locationLabel: string;
  todayHours: string;
  activeDrinkIndex: number;
  onSelectDrink: (index: number) => void;
  progressRef: MutableRefObject<StoryProgressState>;
  showPosterFallback: boolean;
}

export function Hero({
  cafeName,
  tagline,
  locationLabel,
  todayHours,
  activeDrinkIndex,
  onSelectDrink,
  progressRef,
  showPosterFallback,
}: HeroProps) {
  const activeDrink = HERO_DRINKS[activeDrinkIndex] ?? HERO_DRINKS[0];

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    progressRef.current.pointerX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    progressRef.current.pointerY = ((e.clientY - rect.top) / rect.height) * 2 - 1;
  };

  return (
    <section
      id="hero-section"
      aria-labelledby="hero-title"
      onPointerMove={handlePointerMove}
      className="kc-hero relative isolate flex min-h-[96svh] items-center overflow-hidden pt-20 pb-14"
    >
      {/* LCP poster background (subtle atmospheric blend behind the 3D green stage) */}
      <Image
        src="/images/hero-cafe.jpg"
        alt="Inside Koh-e-Cup Cafe"
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-20 mix-blend-luminosity"
      />
      <div className="kc-hero-glow pointer-events-none absolute inset-0" />

      <div className="relative z-20 mx-auto grid w-full max-w-6xl items-center gap-10 px-5 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[var(--kc-cream)]">
            <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1">
              {locationLabel}
            </span>
            <span className="rounded-full border border-[var(--kc-amber)]/35 bg-[var(--kc-amber)]/15 px-3 py-1 text-[var(--kc-amber)]">
              Today: {todayHours}
            </span>
          </div>

          <p className="mt-5 text-xs font-bold uppercase tracking-[0.22em] text-[var(--kc-amber)]">
            {cafeName}
          </p>

          <h1
            id="hero-title"
            className="kc-display mt-2 whitespace-pre-line text-4xl font-black uppercase leading-[0.96] tracking-tight text-[var(--kc-cream)] sm:text-6xl lg:text-7xl"
          >
            {activeDrink.headline}
          </h1>

          <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--kc-cream)]/80 sm:text-base">
            {tagline} {activeDrink.subline}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/menu"
              className="rounded-full bg-[var(--kc-amber)] px-6 py-3 text-sm font-bold text-[#0b2a22] transition hover:brightness-110"
            >
              Browse Menu
            </Link>
            <Link
              href="/order"
              className="rounded-full border border-[var(--kc-cream)]/40 bg-white/10 px-6 py-3 text-sm font-semibold text-[var(--kc-cream)] transition hover:bg-white/20"
            >
              Order + Hold Seat
            </Link>
          </div>

          {/* 4-drink thumbnail switcher */}
          <div
            role="group"
            aria-label="Featured drinks"
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            {HERO_DRINKS.map((drink, index) => {
              const selected = index === activeDrinkIndex;
              return (
                <button
                  key={drink.id}
                  type="button"
                  onClick={() => onSelectDrink(index)}
                  aria-pressed={selected}
                  className={`group flex items-center gap-2.5 rounded-full border p-1 pr-3.5 text-left transition ${
                    selected
                      ? 'border-[var(--kc-amber)] bg-[var(--kc-amber)]/20 text-[var(--kc-cream)]'
                      : 'border-white/15 bg-white/5 text-[var(--kc-cream)]/75 hover:border-white/35 hover:bg-white/10'
                  }`}
                >
                  <span className="relative h-9 w-9 overflow-hidden rounded-full bg-[#0b2a22]">
                    <Image
                      src={drink.photoSrc}
                      alt={drink.name}
                      fill
                      sizes="36px"
                      className="object-cover"
                    />
                  </span>
                  <span className="text-xs font-semibold">{drink.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right visual slot: WebGL DrinkPlane renders here; lite/SSR fallback shows framed cutout */}
        <div className="relative flex min-h-[280px] items-center justify-center lg:min-h-[420px]">
          {showPosterFallback && (
            <div className="relative h-64 w-64 overflow-hidden rounded-full border border-[var(--kc-amber)]/35 shadow-2xl sm:h-80 sm:w-80">
              <Image
                src={activeDrink.photoSrc}
                alt={activeDrink.name}
                fill
                sizes="320px"
                className="object-cover"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
