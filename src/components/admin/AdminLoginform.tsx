'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Coffee, Lock, Mail, ShieldCheck } from 'lucide-react';
import { StaffRole, useStaffAuth } from '@/hooks/useStaffAuth';

export function AdminLoginForm() {
  const router = useRouter();
  const loginMock = useStaffAuth((state) => state.loginMock);

  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [role, setRole] = useState<StaffRole>('staff');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid staff or owner email address.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setIsSubmitting(true);

    // Frontend preview session until Supabase Auth + role check is wired
    loginMock(email, role);
    setIsSubmitting(false);
    router.push('/admin/orders');
  };

  return (
    <div className="w-full max-w-md rounded-2xl border border-stone-200 bg-white p-6 shadow-sm space-y-6">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-900 text-white">
          <Coffee className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-amber-800">
            Staff &amp; Owner Portal
          </p>
          <h1 className="text-xl font-bold text-stone-900">Admin Sign In</h1>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="admin-email"
            className="block text-xs font-semibold text-stone-700 mb-1.5"
          >
            Work Email
          </label>
          <div className="relative">
            <Mail
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400"
              aria-hidden="true"
            />
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="barista@cafe.pk"
              className="w-full rounded-xl border border-stone-300 py-2.5 pl-10 pr-3.5 text-sm text-stone-900 focus:border-amber-800 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="admin-password"
            className="block text-xs font-semibold text-stone-700 mb-1.5"
          >
            Password
          </label>
          <div className="relative">
            <Lock
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400"
              aria-hidden="true"
            />
            <input
              id="admin-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-xl border border-stone-300 py-2.5 pl-10 pr-3.5 text-sm text-stone-900 focus:border-amber-800 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <span className="block text-xs font-semibold text-stone-700 mb-1.5">
            Preview Role
          </span>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setRole('staff')}
              className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                role === 'staff'
                  ? 'border-amber-800 bg-amber-50 text-amber-950'
                  : 'border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100'
              }`}
            >
              Barista / Staff
            </button>
            <button
              type="button"
              onClick={() => setRole('owner')}
              className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                role === 'owner'
                  ? 'border-amber-800 bg-amber-50 text-amber-950'
                  : 'border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100'
              }`}
            >
              Owner
            </button>
          </div>
        </div>

        {error && (
          <p
            role="alert"
            className="rounded-xl bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
          >
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-xl bg-stone-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-stone-800 disabled:opacity-60"
        >
          {isSubmitting ? 'Signing in...' : 'Sign In to Dashboard'}
        </button>
      </form>

      <div className="flex items-start gap-2.5 rounded-xl bg-stone-50 p-3 text-xs text-stone-600 border border-stone-200/70">
        <ShieldCheck
          className="mt-0.5 h-4 w-4 shrink-0 text-amber-800"
          aria-hidden="true"
        />
        <p>
          Frontend UI preview active. Real Supabase authentication and
          server-side role verification will be connected in the backend phase.
        </p>
      </div>
    </div>
  );
}