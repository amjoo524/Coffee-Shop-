import Image from 'next/image';
import Link from 'next/link';
import { CAFE_INFO } from '@/lib/mock-data';

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0b2a22]/92 text-[#f7f2e7]">
      <nav
        aria-label="Main"
        className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-5"
      >
        <Link
          href="/"
          aria-label={`${CAFE_INFO.name} home`}
          className="flex items-center gap-2.5 font-bold tracking-tight text-[#f7f2e7]"
        >
          <Image
            src="/images/logo.png"
            alt=""
            width={32}
            height={32}
            className="h-8 w-8 rounded-full object-contain"
          />
          <span className="hidden text-sm font-extrabold uppercase tracking-wider min-[480px]:inline">
            {CAFE_INFO.name}
          </span>
        </Link>

        <div className="flex items-center gap-1.5 text-xs font-semibold sm:text-sm">
          <Link
            href="/"
            className="rounded-full bg-white/15 px-3 py-1.5 text-[#f7f2e7]"
          >
            Story
          </Link>
          <Link
            href="/menu"
            className="rounded-full px-3 py-1.5 text-[#f7f2e7]/80 transition hover:bg-white/10 hover:text-[#f7f2e7]"
          >
            Menu
          </Link>
          <Link
            href="/visit"
            className="rounded-full px-3 py-1.5 text-[#f7f2e7]/80 transition hover:bg-white/10 hover:text-[#f7f2e7]"
          >
            Visit
          </Link>
          <Link
            href="/order"
            className="rounded-full bg-[#f2a43a] px-3.5 py-1.5 font-bold text-[#0b2a22] transition hover:brightness-110"
          >
            Order
          </Link>
          <Link
            href="/admin/login"
            className="ml-1 px-2 py-1.5 text-xs text-[#f7f2e7]/60 hover:text-[#f7f2e7]"
          >
            Staff
          </Link>
        </div>
      </nav>
    </header>
  );
}
