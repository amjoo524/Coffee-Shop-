'use client';

import { useEffect, type MutableRefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { StoryProgressState } from '@/lib/storyProgress';

interface StoryControllerProps {
  progressRef: MutableRefObject<StoryProgressState>;
  onChapterChange: (chapter: number) => void;
}

export function StoryController({
  progressRef,
  onChapterChange,
}: StoryControllerProps) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const triggers: ScrollTrigger[] = [];
    let lastChapter = 0;

    const setChapter = (ch: number) => {
      progressRef.current.activeChapter = ch;
      if (ch !== lastChapter) {
        lastChapter = ch;
        onChapterChange(ch);
      }
    };

    const heroEl = document.getElementById('hero-section');
    if (heroEl) {
      triggers.push(
        ScrollTrigger.create({
          trigger: heroEl,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
          onUpdate: (self) => {
            progressRef.current.hero = self.progress;
            if (self.progress < 0.75) setChapter(0);
          },
        })
      );
    }

    const chapterIds: Array<{
      id: string;
      key: 'ch1' | 'ch2' | 'ch3' | 'ch4';
      index: number;
    }> = [
      { id: 'chapter-origin', key: 'ch1', index: 1 },
      { id: 'chapter-roasting', key: 'ch2', index: 2 },
      { id: 'chapter-extraction', key: 'ch3', index: 3 },
      { id: 'chapter-cup', key: 'ch4', index: 4 },
    ];

    chapterIds.forEach(({ id, key, index }) => {
      const el = document.getElementById(id);
      if (!el) return;
      triggers.push(
        ScrollTrigger.create({
          trigger: el,
          start: 'top center',
          end: 'bottom center',
          scrub: true,
          onUpdate: (self) => {
            progressRef.current[key] = self.progress;
            if (self.isActive) setChapter(index);
          },
        })
      );
    });

    const storyEl = document.getElementById('story-root');
    if (storyEl) {
      triggers.push(
        ScrollTrigger.create({
          trigger: storyEl,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
          onUpdate: (self) => {
            progressRef.current.total = self.progress;
          },
        })
      );
    }

    return () => {
      triggers.forEach((t) => t.kill());
    };
  }, [progressRef, onChapterChange]);

  return null;
}
