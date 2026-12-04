'use client';

import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export type StaffRole = 'staff' | 'owner';

export interface StaffUser {
  email: string;
  name: string;
  role: StaffRole;
  signedInAt: string;
}

interface StaffAuthStore {
  user: StaffUser | null;
  loginMock: (email: string, role: StaffRole) => void;
  logoutMock: () => void;
}

function deriveNameFromEmail(email: string): string {
  const localPart = email.split('@')[0] ?? '';
  const cleaned = localPart.replace(/[._-]+/g, ' ').trim();
  if (!cleaned) return 'Cafe Team';

  return cleaned
    .split(/\s+/)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

export const useStaffAuth = create<StaffAuthStore>()(
  persist(
    (set) => ({
      user: null,

      loginMock: (email, role) => {
        const cleanEmail = email.trim().toLowerCase();
        set({
          user: {
            email: cleanEmail,
            name: deriveNameFromEmail(cleanEmail),
            role,
            signedInAt: new Date().toISOString(),
          },
        });
      },

      logoutMock: () => set({ user: null }),
    }),
    {
      name: 'cafe-staff-auth',
      storage: createJSONStorage(() => localStorage),
    }
  )
);