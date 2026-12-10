'use client';

import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { MenuItem } from '@/types';

export interface CartEntry {
  item: MenuItem;
  qty: number;
}

interface CartStore {
  items: CartEntry[];
  addItem: (item: MenuItem) => void;
  updateQty: (itemId: string, qty: number) => void;
  removeItem: (itemId: string) => void;
  clearCart: () => void;
}

function isValidCartEntry(entry: unknown): entry is CartEntry {
  if (!entry || typeof entry !== 'object') return false;
  const candidate = entry as CartEntry;
  return (
    Boolean(candidate.item) &&
    typeof candidate.item.id === 'string' &&
    typeof candidate.item.price === 'number' &&
    Number.isFinite(candidate.item.price) &&
    typeof candidate.qty === 'number' &&
    candidate.qty > 0
  );
}

export const useCart = create<CartStore>()(
  persist(
    (set) => ({
      items: [],

      addItem: (item) => {
        if (!item || typeof item.id !== 'string' || typeof item.price !== 'number') {
          return;
        }

        set((state) => {
          const cleanItems = state.items.filter(isValidCartEntry);
          const existingIndex = cleanItems.findIndex(
            (entry) => entry.item.id === item.id
          );

          if (existingIndex > -1) {
            const next = [...cleanItems];
            next[existingIndex] = {
              ...next[existingIndex],
              qty: next[existingIndex].qty + 1,
            };
            return { items: next };
          }

          return {
            items: [...cleanItems, { item, qty: 1 }],
          };
        });
      },

      updateQty: (itemId, qty) => {
        set((state) => {
          const cleanItems = state.items.filter(isValidCartEntry);

          if (qty <= 0) {
            return {
              items: cleanItems.filter((entry) => entry.item.id !== itemId),
            };
          }

          return {
            items: cleanItems.map((entry) =>
              entry.item.id === itemId ? { ...entry, qty } : entry
            ),
          };
        });
      },

      removeItem: (itemId) => {
        set((state) => ({
          items: state.items
            .filter(isValidCartEntry)
            .filter((entry) => entry.item.id !== itemId),
        }));
      },

      clearCart: () => set({ items: [] }),
    }),
    {
      name: 'k2-roastery-cart',
      storage: createJSONStorage(() => localStorage),
      onRehydrateStorage: () => (state) => {
        if (state && Array.isArray(state.items)) {
          state.items = state.items.filter(isValidCartEntry);
        }
      },
    }
  )
);