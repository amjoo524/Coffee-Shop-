'use client';

import { FormEvent, KeyboardEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Coffee,
  Eye,
  EyeOff,
  Flame,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { StaffRole, useStaffAuth } from '@/hooks/useStaffAuth';

const ROLE_META: Record<
  StaffRole,
  {
    label: string;
    subtitle: string;
    demoEmail: string;
    icon: typeof Coffee;
  }
> = {
  staff: {
    label: 'Barista / Staff',
    subtitle: 'Orders, holds & zone pulse',
    demoEmail: 'barista@cafe.pk',
    icon: Coffee,
  },
  owner: {
    label: 'Owner',
    subtitle: 'Full floor, pulse & menu',
    demoEmail: 'owner@cafe.pk',
    icon: ShieldCheck,
  },
};

export function AdminLoginForm() {
  const router = useRouter();
  const loginMock = useStaffAuth((state) => state.loginMock);

  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [role, setRole] = useState<StaffRole>('staff');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [capsLockOn, setCapsLockOn] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const handlePasswordKeyEvent = (e: KeyboardEvent<HTMLInputElement>) => {
    setCapsLockOn(e.getModifierState('CapsLock'));
  };

  const handleQuickFill = (targetRole: StaffRole) => {
    setRole(targetRole);
    setEmail(ROLE_META[targetRole].demoEmail);
    setPassword('cafe-preview-123');
    setError(null);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid staff or owner email address.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setIsSubmitting(true);

    // Frontend preview session until Supabase Auth + role check is wired
    loginMock(trimmedEmail, role);
    router.push('/admin/orders');
  };

  return (
    <div className="grid w-full max-w-5xl grid-cols-1 overflow-hidden rounded-[28px] border border-[#f7f2e7]/15 bg-[#09221b]/85 text-[#f7f2e7] shadow-[0_28px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl lg:grid-cols-12">
      {/* Left Brand & Cafe Pulse Story Panel */}
      <div className="relative flex flex-col justify-between border-b border-[#f7f2e7]/12 bg-gradient-to-br from-[#16533f] via-[#0f3d2e] to-[#0a261d] p-7 sm:p-10 lg:col-span-6 lg:border-b-0 lg:border-r">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#f2a43a]/35 bg-[#f2a43a]/15 px-3.5 py-1.5 text-xs font-medium tracking-wide text-[#f2a43a]">
              <Coffee className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Cafe Pulse &amp; Floor Control</span>
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f7f2e7]/20 bg-[#f7f2e7]/10 px-2.5 py-1 text-[11px] font-medium text-[#f7f2e7]">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#f2a43a]" />
              Preview Mode
            </span>
          </div>

          <h1 className="kc-display mt-7 text-3xl font-bold leading-[1.1] tracking-tight text-[#f7f2e7] sm:text-4xl">
            Fresh brews,
            <span className="mt-1.5 block text-[#f2a43a]">
              calm &amp; synced floor.
            </span>
          </h1>

          <p className="mt-4 max-w-md text-sm leading-relaxed text-[#f7f2e7]/80">
            Sign in to manage live pickup orders, update zone seat counts and noise
            levels, and keep incoming guests aligned with your cafe.
          </p>

          {/* Quick Feature Highlights */}
          <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#f7f2e7]/12 bg-[#0b2a22]/65 p-3.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#f2a43a]">
                <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Live Orders</span>
              </div>
              <p className="mt-1 text-[11px] leading-relaxed text-[#f7f2e7]/75">
                Track prep, ready pickups &amp; arrived seat holds fast.
              </p>
            </div>

            <div className="rounded-2xl border border-[#f7f2e7]/12 bg-[#0b2a22]/65 p-3.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#f2a43a]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Cafe Pulse</span>
              </div>
              <p className="mt-1 text-[11px] leading-relaxed text-[#f7f2e7]/75">
                Keep open seats, noise &amp; wait times honest for guests.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Notice */}
        <div className="mt-8 rounded-2xl border border-[#f7f2e7]/12 bg-[#071c16]/75 p-4 text-xs text-[#f7f2e7]/75">
          <div className="flex items-start gap-2.5">
            <ShieldCheck
              className="mt-0.5 h-4 w-4 shrink-0 text-[#f2a43a]"
              aria-hidden="true"
            />
            <span className="leading-relaxed">
              Frontend UI preview active. Real Supabase authentication and server-side
              role verification will be connected in the backend phase.
            </span>
          </div>
        </div>
      </div>

      {/* Right Sign-In Form */}
      <div className="flex flex-col justify-center bg-[#0b2920]/90 p-7 sm:p-10 lg:col-span-6">
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#f2a43a]">
            Staff &amp; Owner Portal
          </p>
          <h2 className="kc-display mt-1.5 text-2xl font-bold text-[#f7f2e7]">
            Admin Sign In
          </h2>
          <p className="mt-1 text-xs text-[#f7f2e7]/70">
            Pick a role and sign in to open the live operations board.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {/* Role Selector Cards */}
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <span className="text-xs font-semibold text-[#f7f2e7]/90">
                Select Role
              </span>
              <div className="flex items-center gap-2 text-[11px]">
                <button
                  type="button"
                  onClick={() => handleQuickFill('staff')}
                  className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[#f2a43a] transition hover:bg-[#f2a43a]/15"
                >
                  <UserCheck className="h-3 w-3" aria-hidden="true" />
                  <span>Demo Staff</span>
                </button>
                <span className="text-[#f7f2e7]/30">•</span>
                <button
                  type="button"
                  onClick={() => handleQuickFill('owner')}
                  className="rounded-md px-1.5 py-0.5 text-[#f2a43a] transition hover:bg-[#f2a43a]/15"
                >
                  Demo Owner
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {(['staff', 'owner'] as StaffRole[]).map((itemRole) => {
                const meta = ROLE_META[itemRole];
                const Icon = meta.icon;
                const active = role === itemRole;

                return (
                  <button
                    key={itemRole}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setRole(itemRole)}
                    className={`group relative flex flex-col items-start rounded-2xl border p-3.5 text-left transition-all duration-200 ${
                      active
                        ? 'border-[#f2a43a] bg-[#f2a43a]/15 text-[#f7f2e7] shadow-[0_10px_25px_rgba(242,164,58,0.14)]'
                        : 'border-[#f7f2e7]/12 bg-[#f7f2e7]/[0.03] text-[#f7f2e7]/80 hover:border-[#f2a43a]/45 hover:bg-[#f7f2e7]/[0.06]'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between">
                      <span
                        className={`flex h-8 w-8 items-center justify-center rounded-xl transition ${
                          active
                            ? 'bg-[#f2a43a] text-[#0b2a22]'
                            : 'bg-[#f7f2e7]/10 text-[#f2a43a]'
                        }`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      {active && (
                        <CheckCircle2
                          className="h-4 w-4 text-[#f2a43a]"
                          aria-hidden="true"
                        />
                      )}
                    </div>

                    <span className="mt-2.5 text-xs font-semibold text-[#f7f2e7]">
                      {meta.label}
                    </span>
                    <span className="mt-0.5 text-[11px] leading-snug text-[#f7f2e7]/65">
                      {meta.subtitle}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Email Input */}
          <div>
            <label
              htmlFor="admin-email"
              className="mb-1.5 block text-xs font-semibold text-[#f7f2e7]/90"
            >
              Work Email
            </label>
            <div className="relative">
              <Mail
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#f7f2e7]/55"
                aria-hidden="true"
              />
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError(null);
                }}
                placeholder={ROLE_META[role].demoEmail}
                className="w-full rounded-xl border border-[#f7f2e7]/15 bg-[#071c16]/75 py-3 pl-10 pr-3.5 text-sm text-[#f7f2e7] placeholder-[#f7f2e7]/40 transition focus:border-[#f2a43a] focus:bg-[#071c16] focus:outline-none focus:ring-2 focus:ring-[#f2a43a]/25"
              />
            </div>
          </div>

          {/* Password Input */}
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label
                htmlFor="admin-password"
                className="block text-xs font-semibold text-[#f7f2e7]/90"
              >
                Password
              </label>
              {capsLockOn && (
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#f2a43a]">
                  <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                  Caps Lock is on
                </span>
              )}
            </div>

            <div className="relative">
              <Lock
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#f7f2e7]/55"
                aria-hidden="true"
              />
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                required
                autoComplete="current-password"
                value={password}
                onKeyUp={handlePasswordKeyEvent}
                onKeyDown={handlePasswordKeyEvent}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="••••••••••••"
                className="w-full rounded-xl border border-[#f7f2e7]/15 bg-[#071c16]/75 py-3 pl-10 pr-11 text-sm text-[#f7f2e7] placeholder-[#f7f2e7]/40 transition focus:border-[#f2a43a] focus:bg-[#071c16] focus:outline-none focus:ring-2 focus:ring-[#f2a43a]/25"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-[#f7f2e7]/65 transition hover:bg-[#f7f2e7]/10 hover:text-[#f7f2e7]"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Eye className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {/* Validation Error */}
          {error && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-xl border border-red-400/35 bg-red-950/50 px-3.5 py-2.5 text-xs font-medium text-red-200"
            >
              <AlertTriangle
                className="mt-0.5 h-4 w-4 shrink-0 text-red-300"
                aria-hidden="true"
              />
              <span>{error}</span>
            </div>
          )}

          {/* Submit CTA: Matches Home Amber Accent */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="group mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-[#f2a43a] px-5 py-3.5 text-sm font-semibold text-[#0b2a22] shadow-[0_12px_28px_rgba(242,164,58,0.28)] transition duration-200 hover:bg-[#f6b456] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <span>{isSubmitting ? 'Signing in...' : 'Sign In to Dashboard'}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
        </form>
      </div>
    </div>
  );
}