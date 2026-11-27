'use client';

import Image from 'next/image';
import type { CSSProperties, ReactNode } from 'react';
import { useChapterProgress } from '@/hooks/useChapterProgress';

/* NOTE: chapter copy is placeholder storytelling. Edit it to match the cafe's real beans/roast. */
const CHAPTERS = [
  {
    id: 'ch1-title',
    label: 'Origin',
    kicker: 'Chapter 1 · Origin',
    title: 'It starts on a mountain',
    text: 'Coffee cherries ripen slowly on high slopes and are picked by hand. The best green beans begin their journey to your cup.',
  },
  {
    id: 'ch2-title',
    label: 'Roasting',
    kicker: 'Chapter 2 · Roasting',
    title: 'Heat wakes the flavour',
    text: 'Green beans darken, crackle and release their aroma. Grassy and earthy turns into rich and sweet.',
  },
  {
    id: 'ch3-title',
    label: 'Grind & Pull',
    kicker: 'Chapter 3 · Grind & Extraction',
    title: 'Ground fresh, pulled slow',
    text: 'Beans are ground to order, then hot water is pressed through for a thick, syrupy shot of espresso.',
  },
  {
    id: 'ch4-title',
    label: 'Cup & Pulse',
    kicker: 'Chapter 4 · Cup, Pulse & Seat',
    title: 'Your cup is ready. Is your seat?',
    text: 'Check the room live, pick your zone and hold a seat with your order.',
  },
] as const;

const vars = (o: Record<string, number | string>) => o as CSSProperties;

/* ---------- small building blocks ---------- */

function BeanSvg() {
  return (
    <svg viewBox="0 0 60 90" aria-hidden="true">
      <ellipse cx="30" cy="45" rx="25" ry="41" fill="currentColor" />
      <ellipse
        cx="20"
        cy="30"
        rx="6"
        ry="12"
        fill="rgba(255,255,255,.18)"
        transform="rotate(-20 20 30)"
      />
      <path
        d="M30 6C12 30 48 60 30 84"
        fill="none"
        stroke="rgba(0,0,0,.38)"
        strokeWidth="6"
        strokeLinecap="round"
      />
    </svg>
  );
}

// x, y = offset from scene centre (px) · r = rotation · s = scale · d = depth (0-1)
const BEANS = [
  { x: -86, y: 34, r: -28, s: 0.95, d: 0.5 },
  { x: -40, y: 52, r: 18, s: 1.05, d: 0.9 },
  { x: 14, y: 56, r: -8, s: 1, d: 0.7 },
  { x: 64, y: 40, r: 32, s: 0.95, d: 0.6 },
  { x: -62, y: -14, r: 40, s: 0.9, d: 1 },
  { x: -6, y: 6, r: -24, s: 1.1, d: 1 },
  { x: 48, y: -8, r: 10, s: 1, d: 0.8 },
  { x: -24, y: -50, r: -40, s: 0.9, d: 0.7 },
  { x: 26, y: -46, r: 28, s: 0.95, d: 0.9 },
];

function BeanPile({ tone }: { tone: 'green' | 'roast' }) {
  return (
    <div className={`bean-pile bean-pile--${tone}`}>
      {BEANS.map((b, i) => (
        <span
          key={i}
          className="bean"
          style={vars({ '--x': b.x, '--y': b.y, '--r': b.r, '--s': b.s, '--d': b.d })}
        >
          <BeanSvg />
        </span>
      ))}
    </div>
  );
}

function Copy({
  id,
  kicker,
  title,
  text,
  tone,
}: {
  id: string;
  kicker: string;
  title: string;
  text: string;
  tone: 'light' | 'dark';
}) {
  const dark = tone === 'dark';
  return (
    <div className="relative z-[3] max-w-sm text-center">
      <p
        className={`text-[11px] font-bold uppercase tracking-[0.16em] ${
          dark ? 'text-amber-300' : 'text-amber-800'
        }`}
      >
        {kicker}
      </p>
      <h2
        id={id}
        className="mt-1.5 text-[1.7rem] font-extrabold leading-tight tracking-tight sm:text-4xl"
      >
        {title}
      </h2>
      <p
        className={`mt-2 text-sm leading-relaxed sm:text-base ${
          dark ? 'text-orange-100/85' : 'text-stone-700'
        }`}
      >
        {text}
      </p>
    </div>
  );
}

const AROMAS = [
  { ax: -70, ay: 50 },
  { ax: 0, ay: 80 },
  { ax: 70, ay: 60 },
];

/* ---------- the story ---------- */

export function ScrollStory({ children }: { children?: ReactNode }) {
  const { rootRef, barRef, register, active } = useChapterProgress(CHAPTERS.length);
  const current = active >= 0 ? CHAPTERS[active] : null;
  const [c1, c2, c3, c4] = CHAPTERS;

  return (
    <div ref={rootRef} className="relative">
      {/* ============ Chapter 1 — Origin & Green Beans ============ */}
      <section
        ref={register(0)}
        id="chapter-origin"
        aria-labelledby={c1.id}
        className="story-track ch1"
      >
        <div className="story-stage">
          <div className="sun" aria-hidden="true" />
          <div className="mtn mtn--far" aria-hidden="true">
            <svg viewBox="0 0 400 200" preserveAspectRatio="none">
              <path fill="currentColor" d="M0 120 L60 60 L110 100 L170 40 L240 105 L300 55 L400 120 L400 200 L0 200Z" />
            </svg>
          </div>
          <div className="mtn mtn--mid" aria-hidden="true">
            <svg viewBox="0 0 400 200" preserveAspectRatio="none">
              <path fill="currentColor" d="M0 150 L70 95 L130 135 L200 80 L270 140 L340 100 L400 145 L400 200 L0 200Z" />
            </svg>
          </div>
          <div className="mtn mtn--near" aria-hidden="true">
            <svg viewBox="0 0 400 200" preserveAspectRatio="none">
              <path fill="currentColor" d="M0 180 L80 135 L160 170 L240 130 L320 168 L400 140 L400 200 L0 200Z" />
            </svg>
          </div>

          <Copy {...c1} tone="light" />
          <div className="story-visual" aria-hidden="true">
            <div className="scene-box bean-scene">
              <BeanPile tone="green" />
            </div>
          </div>
        </div>
      </section>

      {/* ============ Chapter 2 — Roasting ============ */}
      <section
        ref={register(1)}
        id="chapter-roasting"
        aria-labelledby={c2.id}
        className="story-track ch2"
      >
        <div className="story-stage">
          <Copy {...c2} tone="dark" />
          <div className="story-visual" aria-hidden="true">
            <div className="roast-glow" />
            {AROMAS.map((a, i) => (
              <div key={i} className="aroma" style={vars({ '--ax': a.ax, '--ay': a.ay })}>
                <svg viewBox="0 0 40 90">
                  <path
                    d="M20 90 C5 70 35 55 20 38 S5 12 20 0"
                    fill="none"
                    stroke="rgba(255,237,213,.85)"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            ))}
            <div className="scene-box bean-scene">
              <BeanPile tone="green" />
              <BeanPile tone="roast" />
            </div>
          </div>
        </div>
      </section>

      {/* ============ Chapter 3 — Grinding & Extraction ============ */}
      <section
        ref={register(2)}
        id="chapter-extraction"
        aria-labelledby={c3.id}
        className="story-track ch3"
      >
        <div className="story-stage">
          <Copy {...c3} tone="light" />
          <div className="story-visual" aria-hidden="true">
            <div className="scene-box extract-scene">
              <div className="grinder">
                <span className="drop-bean" style={vars({ '--dx': -30, '--k': 1 })}>
                  <BeanSvg />
                </span>
                <span className="drop-bean" style={vars({ '--dx': 0, '--k': 0.8 })}>
                  <BeanSvg />
                </span>
                <span className="drop-bean" style={vars({ '--dx': 30, '--k': 0.9 })}>
                  <BeanSvg />
                </span>
                <div className="hopper" />
                <div className="burr">
                  <svg viewBox="0 0 120 120">
                    <circle cx="60" cy="60" r="50" fill="none" stroke="#2b1a10" strokeWidth="14" strokeDasharray="8 7.708" />
                    <circle cx="60" cy="60" r="42" fill="#6b4328" />
                    <circle cx="60" cy="60" r="16" fill="#2b1a10" />
                    <path d="M60 28v20M60 72v20M28 60h20M72 60h20" stroke="#2b1a10" strokeWidth="5" strokeLinecap="round" />
                  </svg>
                </div>
              </div>
              <div className="grounds" />
              <div className="portafilter" />
              <div className="stream" />
              <div className="shot">
                <div className="shot-fill" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ Chapter 4 — Cup, Pulse & Seat Hold ============ */}
      <section
        ref={register(3)}
        id="chapter-cup"
        aria-labelledby={c4.id}
        className="story-track story-track--long ch4"
      >
        <div className="story-stage">
          <Copy {...c4} tone="light" />
          <div className="story-visual" aria-hidden="true">
            <div className="scene-box cup-scene">
              <div className="pour" />
              <div className="cup-group">
                <div className="steam steam--a">
                  <svg viewBox="0 0 30 70">
                    <path d="M15 70 C2 52 28 40 15 24 S4 6 15 0" fill="none" stroke="rgba(43,26,16,.35)" strokeWidth="4" strokeLinecap="round" />
                  </svg>
                </div>
                <div className="steam steam--b">
                  <svg viewBox="0 0 30 70">
                    <path d="M15 70 C2 52 28 40 15 24 S4 6 15 0" fill="none" stroke="rgba(43,26,16,.35)" strokeWidth="4" strokeLinecap="round" />
                  </svg>
                </div>
                <div className="cup">
                  <div className="cup-fill" />
                </div>
                <div className="cup-rim" />
                <div className="cup-handle" />
                <div className="saucer" />
              </div>
              <div className="cup-photo">
                <Image
                  src="/images/appuccino.jpg"
                  alt=""
                  fill
                  sizes="220px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
          <p className="scroll-cue text-xs font-semibold text-stone-600">
            Scroll to check the room ↓
          </p>
        </div>
      </section>

      {/* Server-rendered content (Pulse section) is passed in from page.tsx */}
      {children}

      {/* ============ Progress pill ============ */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center transition-opacity duration-300 ${
          current ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="w-48 overflow-hidden rounded-full bg-stone-900/90 text-white shadow-lg">
          <p className="px-4 pt-2 text-center text-[11px] font-semibold tracking-wide">
            {current ? `${active + 1} / ${CHAPTERS.length} · ${current.label}` : '\u00A0'}
          </p>
          <div className="mt-1.5 h-0.5 bg-white/20">
            <div
              ref={barRef}
              className="h-full origin-left bg-amber-400 [transform:scaleX(0)]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}