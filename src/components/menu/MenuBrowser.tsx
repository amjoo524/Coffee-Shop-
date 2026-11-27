'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { MenuItemRow } from '@/components/menu/MenuItemRow';
import { useCart } from '@/hooks/UseCart';
import { MenuCategory, MenuItem } from '@/types';

interface MenuBrowserProps {
  categories: MenuCategory[];
  items: MenuItem[];
}

export function MenuBrowser({ categories, items }: MenuBrowserProps) {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('all');

  const cartItems = useCart((state) => state.items);
  const totalCount = cartItems.reduce((sum, entry) => sum + entry.qty, 0);
  const subtotal = cartItems.reduce(
    (sum, entry) => sum + entry.item.price * entry.qty,
    0
  );

  const sortedCategories = useMemo(
    () => [...categories].sort((a, b) => a.sortOrder - b.sortOrder),
    [categories]
  );

  const filteredItems = useMemo(() => {
    if (selectedCategoryId === 'all') return items;
    return items.filter((item) => item.categoryId === selectedCategoryId);
  }, [items, selectedCategoryId]);

  return (
    <div className="space-y-5 pb-24">
      <div
        role="tablist"
        aria-label="Menu categories"
        className="flex gap-2 overflow-x-auto pb-1"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedCategoryId === 'all'}
          onClick={() => setSelectedCategoryId('all')}
          className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${
            selectedCategoryId === 'all'
              ? 'bg-stone-900 text-white'
              : 'border border-stone-200 bg-white text-stone-700 hover:bg-stone-50'
          }`}
        >
          All
        </button>

        {sortedCategories.map((cat) => {
          const active = selectedCategoryId === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategoryId(cat.id)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${
                active
                  ? 'bg-stone-900 text-white'
                  : 'border border-stone-200 bg-white text-stone-700 hover:bg-stone-50'
              }`}
            >
              {cat.name}
            </button>
          );
        })}
      </div>

      <div className="space-y-3">
        {filteredItems.map((item) => (
          <MenuItemRow key={item.id} item={item} />
        ))}
      </div>

      {totalCount > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-20 border-t border-stone-200 bg-white/95 backdrop-blur">
          <div className="mx-auto flex max-w-xl items-center justify-between gap-4 px-4 py-3">
            <div>
              <p className="text-xs font-medium text-stone-600">
                {totalCount} {totalCount === 1 ? 'item' : 'items'} in cart
              </p>
              <p className="text-base font-bold text-stone-900">
                Rs. {subtotal}
              </p>
            </div>

            <Link
              href="/order"
              className="rounded-xl bg-amber-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-amber-900"
            >
              Continue to Order
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}