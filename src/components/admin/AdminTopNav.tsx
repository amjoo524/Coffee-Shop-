'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Activity,
  ClipboardList,
  Coffee,
  ExternalLink,
  LogOut,
  UtensilsCrossed,
} from 'lucide-react';
import { useStaffAuth } from '@/hooks/useStaffAuth';
import { CAFE_INFO } from '@/lib/mock-data';

export function AdminTopNav() {
  const pathname = usePathname();
  const user = useStaffAuth((state) => state.user);
  const logoutMock = useStaffAuth((state) => state.logoutMock);

  const navItems = [
    { href: '/admin/orders', label: 'Orders', icon: ClipboardList },
    { href: '/admin/pulse', label: 'Cafe Pulse', icon: Activity },
    { href: '/admin/menu', label: 'Menu', icon: UtensilsCrossed },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-stone-800 bg-stone-950 text-stone-100">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-600 text-stone-950 shadow-xs">
            <Coffee className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold tracking-tight text-white">
                {CAFE_INFO.name}
              </span>
              <span className="rounded-md bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-amber-300 border border-amber-500/30">
                Ops Console
              </span>
            </div>
            <p className="text-[11px] text-stone-400">
              {user
                ? `${user.email} · ${user.role.toUpperCase()}`
                : 'Shift Session · Barista & Owner'}
            </p>
          </div>
        </div>

        <nav
          aria-label="Admin sections"
          className="flex items-center gap-1 rounded-xl bg-stone-900 p-1 border border-stone-800"
        >
          {navItems.map(({ href, label, icon: Icon }) => {
            const isActive = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  isActive
                    ? 'bg-amber-600 text-stone-950 shadow-xs'
                    : 'text-stone-300 hover:bg-stone-800 hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/"
            className="inline-flex items-center gap-1 rounded-xl border border-stone-800 bg-stone-900 px-3 py-1.5 text-xs font-medium text-stone-300 transition hover:border-stone-700 hover:text-white"
          >
            <span>Live Site</span>
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </Link>

          {user ? (
            <button
              type="button"
              onClick={logoutMock}
              className="inline-flex items-center gap-1 rounded-xl border border-stone-800 bg-stone-900 px-3 py-1.5 text-xs font-medium text-stone-300 transition hover:border-red-900/60 hover:bg-red-950/50 hover:text-red-200"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Logout</span>
            </button>
          ) : (
            <Link
              href="/admin/login"
              className="rounded-xl bg-stone-100 px-3 py-1.5 text-xs font-semibold text-stone-950 transition hover:bg-white"
            >
              Sign In
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}