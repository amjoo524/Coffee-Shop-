import Link from 'next/link';
import { ArrowLeft, Clock, Coffee, Sparkles } from 'lucide-react';
import { CAFE_INFO } from '@/lib/mock-data';
import { AdminLoginForm } from '@/components/admin/AdminLoginform';

export default function AdminLoginPage() {
  const cafeName = CAFE_INFO?.name ?? 'Koh-e-Cup';
  const cafeHours =
    typeof CAFE_INFO === 'object' && CAFE_INFO && 'hours' in CAFE_INFO
      ? String(CAFE_INFO.hours)
      : null;

  return (
    <main
      style={{
        background:
          'radial-gradient(ellipse 85% 75% at 72% 28%, rgba(22, 83, 63, 0.92) 0%, #0f3d2e 46%, #0b2a22 100%)',
      }}
      className="kc-landing relative min-h-screen overflow-hidden text-[#f7f2e7] selection:bg-[#f2a43a] selection:text-[#0b2a22]"
    >
      {/* Warm Amber Hero Glow Matching Home */}
      <div
        aria-hidden="true"
        className="kc-hero-glow pointer-events-none absolute inset-0"
      />

      {/* Subtle Botanical / Crema Rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 -top-32 h-[380px] w-[380px] rounded-full border border-[#f2a43a]/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-36 -right-32 h-[440px] w-[440px] rounded-full border border-[#f7f2e7]/10"
      />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col justify-between px-4 py-6 sm:px-6 sm:py-8">
        {/* Top Bar: Matches Home Navbar Vibe */}
        <header className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#f7f2e7]/15 bg-[#0b2a22]/80 px-4 py-3 shadow-[0_14px_40px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#f2a43a]/40 bg-[#f2a43a]/15 text-[#f2a43a]">
              <Coffee className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <span className="kc-display block text-sm font-bold tracking-wide text-[#f7f2e7]">
                {cafeName}
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#f2a43a]">
                <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                <span>Staff &amp; Owner Access</span>
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {cafeHours && (
              <span className="hidden items-center gap-1.5 rounded-full border border-[#f7f2e7]/15 bg-[#f7f2e7]/[0.05] px-3.5 py-1.5 text-xs text-[#f7f2e7]/85 sm:inline-flex">
                <Clock className="h-3.5 w-3.5 text-[#f2a43a]" aria-hidden="true" />
                <span>{cafeHours}</span>
              </span>
            )}

            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-[#f2a43a]/45 bg-[#f7f2e7]/[0.06] px-4 py-2 text-xs font-semibold text-[#f7f2e7] transition hover:border-[#f2a43a] hover:bg-[#f2a43a] hover:text-[#0b2a22]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Home</span>
            </Link>
          </div>
        </header>

        {/* Centered Login Card */}
        <div className="my-6 flex w-full flex-1 items-center justify-center">
          <AdminLoginForm />
        </div>

        {/* Footer */}
        <footer className="text-center text-xs text-[#f7f2e7]/65">
          {cafeName} • Cafe Pulse &amp; Floor Console
        </footer>
      </div>
    </main>
  );
}