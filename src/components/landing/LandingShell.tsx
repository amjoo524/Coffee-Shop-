'use client';

import dynamic from 'next/dynamic';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { Zone } from '@/types';
import { detectDeviceTier, type DeviceTier } from '@/lib/deviceTier';
import { createStoryProgress } from '@/lib/storyProgress';
import { ChapterPill } from './ChapterPill';
import { Finale } from './Finale';
import { Hero } from './Hero';
import { LiteStory } from './LiteStory';
import { SmoothScroll } from './SmoothScroll';
import { StoryController } from './StoryController';
import { ZoneCards } from './ZoneCards';

const SceneCanvas = dynamic(
  () => import('./SceneCanvas').then((m) => m.SceneCanvas),
  { ssr: false }
);

interface LandingShellProps {
  cafeInfo: {
    name: string;
    tagline: string;
    locationLabel: string;
    todayHours: string;
  };
  zones: Zone[];
}

export function LandingShell({ cafeInfo, zones }: LandingShellProps) {
  const progressRef = useRef(createStoryProgress());
  const [tier, setTier] = useState<DeviceTier>('mid');
  const [mounted, setMounted] = useState(false);
  const [canvasReady, setCanvasReady] = useState(false);
  const [activeDrinkIndex, setActiveDrinkIndex] = useState(0);
  const [activeChapter, setActiveChapter] = useState(0);
  const [scrollFraction, setScrollFraction] = useState(0);

  useEffect(() => {
    setMounted(true);
    const detected = detectDeviceTier();
    setTier(detected);
    if (detected === 'low') return;

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === 'function') {
      const id = win.requestIdleCallback(() => setCanvasReady(true), { timeout: 1200 });
      return () => win.cancelIdleCallback?.(id);
    }

    const timer = window.setTimeout(() => setCanvasReady(true), 250);
    return () => window.clearTimeout(timer);
  }, []);

  const handleChapterChange = useCallback((ch: number) => {
    setActiveChapter(ch);
    setScrollFraction(ch / 4);
  }, []);

  const handleSelectDrink = useCallback((index: number) => {
    setActiveDrinkIndex(index);
    progressRef.current.activeDrinkIndex = index;
    progressRef.current.swapTrigger += 1;
  }, []);

  if (mounted && tier === 'low') {
    return <LiteStory cafeInfo={cafeInfo} zones={zones} />;
  }

  const showCanvas = mounted && tier !== 'low' && canvasReady;

  return (
    <SmoothScroll>
      <div id="story-root" className="relative bg-[var(--kc-green-deep)] text-[var(--kc-cream)]">
        {showCanvas && (
          <SceneCanvas
            progressRef={progressRef}
            tier={tier}
            activeDrinkIndex={activeDrinkIndex}
          />
        )}

        <StoryController
          progressRef={progressRef}
          onChapterChange={handleChapterChange}
        />

        <Hero
          cafeName={cafeInfo.name}
          tagline={cafeInfo.tagline}
          locationLabel={cafeInfo.locationLabel}
          todayHours={cafeInfo.todayHours}
          activeDrinkIndex={activeDrinkIndex}
          onSelectDrink={handleSelectDrink}
          progressRef={progressRef}
          showPosterFallback={!showCanvas}
        />

        <div className="relative z-20">
          {/* Chapter 1: Origin & Green Beans (3-depth mountain silhouettes) */}
          <section
            id="chapter-origin"
            aria-labelledby="ch1-heading"
            className="relative flex min-h-[140vh] flex-col justify-center overflow-hidden px-5 py-28"
          >
            {/* 3-depth mountain silhouettes */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1200 320"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-64 w-full text-[#144736]/50"
            >
              <path fill="currentColor" d="M0 240 L180 110 L360 190 L580 65 L820 175 L1030 95 L1200 185 L1200 320 L0 320Z" />
            </svg>
            <svg
              aria-hidden="true"
              viewBox="0 0 1200 280"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-48 w-full text-[#0f3d2e]/75"
            >
              <path fill="currentColor" d="M0 220 L220 130 L450 200 L690 95 L930 185 L1200 125 L1200 280 L0 280Z" />
            </svg>
            <svg
              aria-hidden="true"
              viewBox="0 0 1200 220"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-32 w-full text-[#0b2a22]"
            >
              <path fill="currentColor" d="M0 175 L260 120 L510 170 L780 105 L1040 160 L1200 125 L1200 220 L0 220Z" />
            </svg>

            <div className="relative z-10 mx-auto max-w-4xl">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--kc-amber)]">
                Chapter 1 · Origin
              </p>
              <h2
                id="ch1-heading"
                className="kc-display mt-3 text-4xl font-black uppercase leading-[0.96] tracking-tight text-[var(--kc-cream)] sm:text-6xl"
              >
                Pure Joy In Every Sip
              </h2>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-[var(--kc-cream)]/80">
                Coffee cherries ripen slowly on high slopes and are picked by hand. The finest green beans begin their journey to Gilgit.
              </p>
            </div>
          </section>

          {/* Chapter 2: Roasting */}
          <section
            id="chapter-roasting"
            aria-labelledby="ch2-heading"
            className="relative flex min-h-[140vh] flex-col justify-center overflow-hidden px-5 py-28"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle 480px at 50% 50%, rgba(242, 164, 58, 0.16) 0%, rgba(11, 42, 34, 0) 70%)',
              }}
            />
            <div className="relative z-10 mx-auto max-w-4xl">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--kc-amber)]">
                Chapter 2 · Roasting
              </p>
              <h2
                id="ch2-heading"
                className="kc-display mt-3 text-4xl font-black uppercase leading-[0.96] tracking-tight text-[var(--kc-cream)] sm:text-6xl"
              >
                Heat Wakes The Flavour
              </h2>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-[var(--kc-cream)]/80">
                Green beans darken, crackle, and release their aroma—turning grassy notes into deep caramel sweetness.
              </p>
            </div>
          </section>

          {/* Chapter 3: Grind & Extraction */}
          <section
            id="chapter-extraction"
            aria-labelledby="ch3-heading"
            className="relative flex min-h-[140vh] flex-col justify-center px-5 py-28"
          >
            <div className="mx-auto max-w-4xl">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--kc-amber)]">
                Chapter 3 · Grind &amp; Extraction
              </p>
              <h2
                id="ch3-heading"
                className="kc-display mt-3 text-4xl font-black uppercase leading-[0.96] tracking-tight text-[var(--kc-cream)] sm:text-6xl"
              >
                Ground Fresh, Pulled Slow
              </h2>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-[var(--kc-cream)]/80">
                Beans are ground to order and pressed with hot water for a thick, syrupy shot topped with golden crema.
              </p>
            </div>
          </section>

          {/* Chapter 4: Cup, Cafe Pulse & Seat Hold */}
          <section
            id="chapter-cup"
            aria-labelledby="ch4-heading"
            className="relative space-y-16 pt-28 pb-10"
          >
            <div className="mx-auto max-w-6xl px-5">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--kc-amber)]">
                Chapter 4 · Cup, Pulse &amp; Seat Hold
              </p>
              <h2
                id="ch4-heading"
                className="kc-display mt-3 text-4xl font-black uppercase leading-[0.96] tracking-tight text-[var(--kc-cream)] sm:text-6xl"
              >
                Your Cup Is Ready. Is Your Seat?
              </h2>
            </div>

            <ZoneCards zones={zones} />
            <Finale />
          </section>
        </div>

        <ChapterPill activeChapter={activeChapter} progress={scrollFraction} />
      </div>
    </SmoothScroll>
  );
}
