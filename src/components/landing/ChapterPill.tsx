'use client';

interface ChapterPillProps {
  activeChapter: number;
  progress: number;
}

const CHAPTER_LABELS = [
  'Hero',
  '1 / 4 · Origin',
  '2 / 4 · Roasting',
  '3 / 4 · Extraction',
  '4 / 4 · Cup & Pulse',
];

export function ChapterPill({ activeChapter, progress }: ChapterPillProps) {
  if (activeChapter <= 0) return null;

  const label = CHAPTER_LABELS[activeChapter] ?? '';

  return (
    <>
      {/* Bottom minimal chapter pill + progress bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 bottom-5 z-30 flex justify-center px-4"
      >
        <div className="w-52 overflow-hidden rounded-full border border-white/15 bg-[#0b2a22]/90 text-[var(--kc-cream)] shadow-xl">
          <p className="px-4 pt-2 text-center text-[11px] font-semibold tracking-wider uppercase">
            {label}
          </p>
          <div className="mt-1.5 h-0.5 bg-white/15">
            <div
              className="h-full origin-left bg-[var(--kc-amber)] transition-transform duration-150"
              style={{ transform: `scaleX(${Math.min(1, Math.max(0.05, progress))})` }}
            />
          </div>
        </div>
      </div>

      {/* Desktop dot indicator */}
      <nav
        aria-label="Story chapters"
        className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-2.5 md:flex"
      >
        {[
          { id: 'chapter-origin', idx: 1, name: 'Origin' },
          { id: 'chapter-roasting', idx: 2, name: 'Roasting' },
          { id: 'chapter-extraction', idx: 3, name: 'Extraction' },
          { id: 'chapter-cup', idx: 4, name: 'Cup & Pulse' },
        ].map((item) => {
          const isCurrent = activeChapter === item.idx;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-label={item.name}
              title={item.name}
              className={`h-2.5 w-2.5 rounded-full border transition-all ${
                isCurrent
                  ? 'scale-125 border-[var(--kc-amber)] bg-[var(--kc-amber)]'
                  : 'border-white/40 bg-white/15 hover:bg-white/40'
              }`}
            />
          );
        })}
      </nav>
    </>
  );
}
