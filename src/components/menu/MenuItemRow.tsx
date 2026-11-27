'use client';

import { useCart } from '@/hooks/UseCart';
import { MenuItem } from '@/types';

interface MenuItemRowProps {
  item: MenuItem;
}

export function MenuItemRow({ item }: MenuItemRowProps) {
  const cartItem = useCart((state) =>
    state.items.find((entry) => entry.item.id === item.id)
  );
  const addItem = useCart((state) => state.addItem);
  const updateQty = useCart((state) => state.updateQty);

  const qty = cartItem?.qty ?? 0;

  return (
    <div className="flex items-start justify-between gap-4 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <h3 className="font-semibold text-stone-900">{item.name}</h3>
          {!item.isAvailable && (
            <span className="rounded bg-stone-200 px-2 py-0.5 text-xs font-medium text-stone-700">
              Sold out
            </span>
          )}
        </div>

        {item.note && (
          <p className="mt-1 text-sm text-stone-600">{item.note}</p>
        )}

        <p className="mt-2 text-sm font-bold text-stone-900">
          Rs. {item.price}
        </p>
      </div>

      <div className="shrink-0">
        {!item.isAvailable ? (
          <button
            type="button"
            disabled
            className="cursor-not-allowed rounded-xl bg-stone-100 px-3.5 py-2 text-xs font-semibold text-stone-400"
          >
            Unavailable
          </button>
        ) : qty === 0 ? (
          <button
            type="button"
            onClick={() => addItem(item)}
            className="rounded-xl bg-amber-800 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-amber-900"
          >
            + Add
          </button>
        ) : (
          <div className="flex items-center gap-2 rounded-xl border border-stone-300 bg-stone-50 px-2 py-1">
            <button
              type="button"
              aria-label={`Decrease quantity of ${item.name}`}
              onClick={() => updateQty(item.id, qty - 1)}
              className="h-7 w-7 rounded-lg bg-white text-sm font-bold text-stone-900 shadow-xs"
            >
              -
            </button>
            <span className="min-w-5 text-center text-sm font-semibold text-stone-900">
              {qty}
            </span>
            <button
              type="button"
              aria-label={`Increase quantity of ${item.name}`}
              onClick={() => updateQty(item.id, qty + 1)}
              className="h-7 w-7 rounded-lg bg-white text-sm font-bold text-stone-900 shadow-xs"
            >
              +
            </button>
          </div>
        )}
      </div>
    </div>
  );
}