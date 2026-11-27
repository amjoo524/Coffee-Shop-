'use client';

import Image from 'next/image';
import { useState } from 'react';
import type { Zone } from '@/types';
import { createStoryProgress } from '@/lib/storyProgress';
import { Hero } from './Hero';
import { ZoneCards } from './ZoneCards';
import { Finale } from './Finale';

interface LiteStoryProps {
  cafeInfo: {
    name: string;
    tagline: string;
    locationLabel: string;
    todayHours: string;
  };
  zones: Zone[];
}

export function LiteStory({ cafeInfo, zones }: LiteStoryProps) {
  const [activeDrinkIndex, setActiveDrinkIndex] = useState(0);
  const [progress] = useState(createStoryProgress);
  const progressRef = { current: progress };

  return (
    <div className="bg-[var(--kc-green-deep)] text-[var(--kc-cream)]">
      <Hero
        cafeName={cafeInfo.name}
        tagline={cafeInfo.tagline}
        locationLabel={cafeInfo.locationLabel}
        todayHours={cafeInfo.todayHours}
        activeDrinkIndex={activeDrinkIndex}
        onSelectDrink={setActiveDrinkIndex}
        progressRef={progressRef}
        showPosterFallback
      />

      <div className="mx-auto max-w-5xl space-y-12 px-5 py-16">
        <section className="rounded-2xl border border-white/10 bg-[#0f3d2e]/70 p-6 sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--kc-amber)]">
            Chapter 1 · Origin
          </p>
          <h2 className="kc-display mt-2 text-2xl font-black uppercase sm:text-3xl">
            It Starts On A Mountain
          </h2>
          <p className="mt-2 text-sm text-[var(--kc-cream)]/80">
            Coffee cherries ripen slowly on high slopes and are picked by hand before beginning their journey to your cup.
          </p>
        </section>

        <section className="rounded-2xl border border-white/10 bg-[#0f3d2e]/70 p-6 sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--kc-amber)]">
            Chapter 2 · Roasting
          </p>
          <h2 className="kc-display mt-2 text-2xl font-black uppercase sm:text-3xl">
            Heat Wakes The Flavour
          </h2>
          <p className="mt-2 text-sm text-[var(--kc-cream)]/80">
            Green beans darken, crackle, and release their aroma—turning grassy notes into rich caramel sweetness.
          </p>
        </section>

        <section className="grid items-center gap-6 rounded-2xl border border-white/10 bg-[#0f3d2e]/70 p-6 sm:grid-cols-[1.2fr_0.8fr] sm:p-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--kc-amber)]">
              Chapter 3 · Grind &amp; Extraction
            </p>
            <h2 className="kc-display mt-2 text-2xl font-black uppercase sm:text-3xl">
              Ground Fresh, Pulled Slow
            </h2>
            <p className="mt-2 text-sm text-[var(--kc-cream)]/80">
              Beans are ground to order and pressed with hot water for a thick, syrupy shot topped with golden crema.
            </p>
          </div>
          <div className="relative mx-auto h-44 w-44 overflow-hidden rounded-full border border-[var(--kc-amber)]/35">
            <Image
              src="/images/appuccino.jpg"
              alt="Freshly pulled cappuccino"
              fill
              sizes="176px"
              className="object-cover"
            />
          </div>
        </section>
      </div>

      <div className="py-8">
        <ZoneCards zones={zones} />
      </div>

      <Finale reducedMotion />
    </div>
  );
}
