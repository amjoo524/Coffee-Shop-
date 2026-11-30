'use client';

import { create } from 'zustand';

export type StaffRole = 'staff' | 'owner';

export interface StaffUser {
  email: string;
  role: StaffRole;
}

interface StaffAuthStore {
  user: StaffUser | null;
  loginMock: (email: string, role: StaffRole) => void;
  logoutMock: () => void;
}

export const useStaffAuth = create<StaffAuthStore>((set) => ({
  user: null,

  loginMock: (email, role) =>
    set({
      user: {
        email: email.trim(),
        role,
      },
    }),

  logoutMock: () => set({ user: null }),
}));