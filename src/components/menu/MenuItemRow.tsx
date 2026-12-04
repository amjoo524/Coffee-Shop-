'use client';

import { useRef, useState } from 'react';
import { useCart } from '@/hooks/UseCart';
import { MenuItem } from '@/types';

interface MenuItemRowProps {
  item: MenuItem;
  categoryName?: string;
}

export function MenuItemRow({ item, categoryName }: MenuItemRowProps) {
  const cartItem = useCart((state) =>
    state.items.find((entry) => entry.item.id === item.id)
  );
  const addItem = useCart((state) => state.addItem);
  const updateQty = useCart((state) => state.updateQty);

  const qty = cartItem?.qty ?? 0;

  const cardRef = useRef<HTMLElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50 });

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    if (!cardRef.current || !item.isAvailable) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    setTilt({
      rotateX: (0.5 - y) * 8,
      rotateY: (x - 0.5) * 8,
      glowX: x * 100,
      glowY: y * 100,
    });
  }

  function handleMouseLeave() {
    setTilt({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50 });
  }

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
      }}
      className={`group relative flex flex-col justify-between gap-4 overflow-hidden rounded-2xl border p-5 transition-all duration-200 ease-out ${
        item.isAvailable
          ? 'border-stone-800 bg-stone-900/75 shadow-lg shadow-black/30 backdrop-blur-md hover:border-amber-500/40'
          : 'border-stone-800/60 bg-stone-900/35 opacity-65'
      }`}
    >
      {/* Dynamic Cursor Spotlight Glow */}
      {item.isAvailable && (
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(280px circle at ${tilt.glowX}% ${tilt.glowY}%, rgba(245, 158, 11, 0.12), transparent 70%)`,
          }}
        />
      )}

      <div className="relative z-10 min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          {categoryName && (
            <span className="rounded-full border border-amber-500/25 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300">
              {categoryName}
            </span>
          )}
          {!item.isAvailable && (
            <span className="rounded-full border border-stone-700 bg-stone-800 px-2.5 py-0.5 text-[11px] font-semibold text-stone-400">
              Sold out
            </span>
          )}
        </div>

        <h3 className="mt-2.5 text-base font-bold tracking-tight text-stone-100 group-hover:text-amber-200 transition-colors">
          {item.name}
        </h3>

        {item.note && (
          <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-stone-400">
            {item.note}
          </p>
        )}
      </div>

      <div className="relative z-10 flex items-center justify-between gap-3 border-t border-stone-800/80 pt-3.5">
        <p className="text-sm font-bold text-amber-400">
          Rs. {item.price.toLocaleString()}
        </p>

        <div className="shrink-0">
          {!item.isAvailable ? (
            <button
              type="button"
              disabled
              className="cursor-not-allowed rounded-xl border border-stone-800 bg-stone-900 px-3.5 py-2 text-xs font-semibold text-stone-500"
            >
              Unavailable
            </button>
          ) : qty === 0 ? (
            <button
              type="button"
              onClick={() => addItem(item)}
              className="rounded-xl bg-amber-600 px-4 py-2 text-xs font-bold text-stone-950 shadow-md shadow-amber-900/30 transition hover:bg-amber-500 active:scale-95"
            >
              + Add
            </button>
          ) : (
            <div className="flex items-center gap-2 rounded-xl border border-amber-500/40 bg-stone-950/90 px-2 py-1">
              <button
                type="button"
                aria-label={`Decrease quantity of ${item.name}`}
                onClick={() => updateQty(item.id, qty - 1)}
                className="flex h-7 w-7 items-center justify-center rounded-lg bg-stone-800 text-sm font-bold text-stone-100 transition hover:bg-stone-700"
              >
                -
              </button>
              <span className="min-w-5 text-center text-sm font-bold text-amber-300">
                {qty}
              </span>
              <button
                type="button"
                aria-label={`Increase quantity of ${item.name}`}
                onClick={() => updateQty(item.id, qty + 1)}
                className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-600 text-sm font-bold text-stone-950 transition hover:bg-amber-500"
              >
                +
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}