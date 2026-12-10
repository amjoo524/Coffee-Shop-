'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { Search, ShoppingBag, X } from 'lucide-react';
import { MenuItemRow } from '@/components/menu/MenuItemRow';
import { useCart } from '@/hooks/UseCart';
import { MenuCategory, MenuItem } from '@/types';

const MenuHero3D = dynamic(
  () => import('@/components/menu/MenuHero3D').then((mod) => mod.MenuHero3D),
  {
    ssr: false,
    loading: () => (
      <div className="h-56 w-full animate-pulse rounded-3xl border border-stone-800 bg-stone-900/80 sm:h-64" />
    ),
  }
);

interface MenuBrowserProps {
  categories: MenuCategory[];
  items: MenuItem[];
}

export function MenuBrowser({ categories, items }: MenuBrowserProps) {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const cartItems = useCart((state) => state.items);

  const validCartItems = useMemo(
    () =>
      (Array.isArray(cartItems) ? cartItems : []).filter(
        (entry) =>
          entry &&
          entry.item &&
          typeof entry.item.price === 'number' &&
          typeof entry.qty === 'number' &&
          entry.qty > 0
      ),
    [cartItems]
  );

  const totalCount = validCartItems.reduce((sum, entry) => sum + entry.qty, 0);
  const subtotal = validCartItems.reduce(
    (sum, entry) => sum + entry.item.price * entry.qty,
    0
  );

  const sortedCategories = useMemo(
    () => [...categories].sort((a, b) => a.sortOrder - b.sortOrder),
    [categories]
  );

  const categoryMap = useMemo(() => {
    const map = new Map<string, string>();
    categories.forEach((cat) => map.set(cat.id, cat.name));
    return map;
  }, [categories]);

  const countsByCategory = useMemo(() => {
    const counts: Record<string, number> = { all: items.length };
    for (const item of items) {
      counts[item.categoryId] = (counts[item.categoryId] ?? 0) + 1;
    }
    return counts;
  }, [items]);

  const filteredItems = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return items.filter((item) => {
      const matchesCategory =
        selectedCategoryId === 'all' || item.categoryId === selectedCategoryId;

      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;

      return (
        item.name.toLowerCase().includes(normalizedQuery) ||
        (item.note?.toLowerCase().includes(normalizedQuery) ?? false)
      );
    });
  }, [items, selectedCategoryId, searchQuery]);

  return (
    <div className="space-y-6 pb-28">
      {/* Interactive 3D Hero Stage */}
      <MenuHero3D activeCategory={selectedCategoryId} />

      {/* Search + Filter Controls */}
      <div className="space-y-4">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-stone-500" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search espresso, cold brew, matcha, croissant..."
            aria-label="Search menu items"
            className="w-full rounded-2xl border border-stone-800 bg-stone-900/90 py-3.5 pr-10 pl-11 text-sm text-stone-100 placeholder:text-stone-500 focus:border-amber-500/60 focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute top-1/2 right-3.5 -translate-y-1/2 rounded-full p-1 text-stone-400 hover:bg-stone-800 hover:text-stone-200"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Category Pills */}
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
            className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold tracking-wide transition ${
              selectedCategoryId === 'all'
                ? 'bg-amber-500 text-stone-950 shadow-md shadow-amber-500/20'
                : 'border border-stone-800 bg-stone-900/70 text-stone-300 hover:border-stone-700 hover:text-white'
            }`}
          >
            All ({countsByCategory.all ?? 0})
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
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold tracking-wide transition ${
                  active
                    ? 'bg-amber-500 text-stone-950 shadow-md shadow-amber-500/20'
                    : 'border border-stone-800 bg-stone-900/70 text-stone-300 hover:border-stone-700 hover:text-white'
                }`}
              >
                {cat.name} ({countsByCategory[cat.id] ?? 0})
              </button>
            );
          })}
        </div>
      </div>

      {/* 3D Tilt Cards Grid */}
      {filteredItems.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-stone-800 bg-stone-900/50 p-10 text-center">
          <p className="text-sm font-medium text-stone-300">
            No items matched &ldquo;{searchQuery}&rdquo;
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategoryId('all');
            }}
            className="mt-4 rounded-xl bg-amber-500 px-4 py-2 text-xs font-bold text-stone-950 hover:bg-amber-400"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <MenuItemRow
              key={item.id}
              item={item}
              categoryName={
                selectedCategoryId === 'all'
                  ? categoryMap.get(item.categoryId)
                  : undefined
              }
            />
          ))}
        </div>
      )}

      {/* Floating Glass Cart Dock */}
      {totalCount > 0 && (
        <div className="fixed inset-x-0 bottom-4 z-30 px-4">
          <div className="mx-auto flex max-w-2xl items-center justify-between gap-4 rounded-2xl border border-amber-500/30 bg-stone-900/90 px-5 py-3.5 shadow-2xl shadow-black/70 backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400">
                <ShoppingBag className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-stone-400">
                  {totalCount} {totalCount === 1 ? 'item' : 'items'} selected
                </p>
                <p className="text-base font-bold text-stone-100">
                  Rs. {subtotal.toLocaleString()}
                </p>
              </div>
            </div>

            <Link
              href="/order"
              className="rounded-xl bg-amber-500 px-5 py-3 text-xs font-bold text-stone-950 shadow-lg shadow-amber-500/20 transition hover:bg-amber-400 sm:text-sm"
            >
              Order &amp; Hold Seat →
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}