'use client';

import { create } from 'zustand';
import { MenuItem } from '@/types';

export interface CartItem {
  item: MenuItem;
  qty: number;
}

interface CartStore {
  items: CartItem[];
  addItem: (item: MenuItem) => void;
  removeItem: (itemId: string) => void;
  updateQty: (itemId: string, qty: number) => void;
  clearCart: () => void;
}

export const useCart = create<CartStore>((set) => ({
  items: [],

  addItem: (item) =>
    set((state) => {
      const existing = state.items.find((entry) => entry.item.id === item.id);
      if (existing) {
        return {
          items: state.items.map((entry) =>
            entry.item.id === item.id
              ? { ...entry, qty: entry.qty + 1 }
              : entry
          ),
        };
      }
      return { items: [...state.items, { item, qty: 1 }] };
    }),

  removeItem: (itemId) =>
    set((state) => ({
      items: state.items.filter((entry) => entry.item.id !== itemId),
    })),

  updateQty: (itemId, qty) =>
    set((state) => {
      if (qty <= 0) {
        return {
          items: state.items.filter((entry) => entry.item.id !== itemId),
        };
      }
      return {
        items: state.items.map((entry) =>
          entry.item.id === itemId ? { ...entry, qty } : entry
        ),
      };
    }),

  clearCart: () => set({ items: [] }),
}));