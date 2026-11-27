'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

/**
 * Drives the scroll story.
 * - Writes --p (0 -> 1) onto each chapter "track" element (no React re-render).
 * - Returns `active` (chapter index, or -1 when the story is off screen).
 */
export function useChapterProgress(count: number) {
  const rootRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const tracks = useRef<Array<HTMLElement | null>>([]);
  const [active, setActive] = useState(-1);

  const register = useCallback(
    (index: number) => (el: HTMLElement | null) => {
      tracks.current[index] = el;
    },
    []
  );

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const scrollable: number[] = [];
    const lastP: number[] = [];
    let lastActive = -1;
    let frame = 0;

    // Distance each pinned stage can travel inside its track.
    const measure = () => {
      tracks.current.forEach((el, i) => {
        if (!el) return;
        const stage = el.firstElementChild as HTMLElement | null;
        scrollable[i] = Math.max(
          1,
          el.offsetHeight - (stage?.offsetHeight ?? window.innerHeight)
        );
        lastP[i] = -1; // force a rewrite after resize
      });
    };

    const update = () => {
      frame = 0;
      const vh = window.innerHeight;

      // Phase 1: read layout
      const tops = tracks.current.map((el) =>
        el ? el.getBoundingClientRect().top : 0
      );
      const rootRect = rootRef.current?.getBoundingClientRect();

      // Phase 2: write
      let sum = 0;
      let current = -1;
      tops.forEach((top, i) => {
        const el = tracks.current[i];
        if (!el) return;
        const p = clamp01(-top / scrollable[i]);
        sum += p;
        if (top <= vh * 0.5) current = i;

        const rounded = Math.round(p * 1000) / 1000;
        if (rounded !== lastP[i]) {
          lastP[i] = rounded;
          el.style.setProperty('--p', String(rounded));
        }
      });

      const visible = !!rootRect && rootRect.top <= vh * 0.5 && rootRect.bottom >= vh * 0.5;
      const next = visible ? current : -1;
      if (next !== lastActive) {
        lastActive = next;
        setActive(next);
      }

      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${(sum / count).toFixed(3)})`;
      }
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const remeasure = () => {
      measure();
      schedule();
    };

    measure();
    update();

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', remeasure);
    const ro = new ResizeObserver(remeasure);
    if (rootRef.current) ro.observe(rootRef.current);

    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', remeasure);
      ro.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [count]);

  return { rootRef, barRef, register, active };
}