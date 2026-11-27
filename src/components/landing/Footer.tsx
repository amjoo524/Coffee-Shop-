import Image from 'next/image';
import Link from 'next/link';
import { CAFE_INFO } from '@/lib/mock-data';

export function Footer() {
  return (
    <footer className="relative z-20 border-t border-white/10 bg-[#08201a] text-[#f7f2e7]">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:grid-cols-[1fr_auto]">
        <div>
          <div className="flex items-center gap-2.5">
            <Image
              src="/images/logo.png"
              alt=""
              width={32}
              height={32}
              className="h-8 w-8 rounded-full object-contain"
            />
            <p className="font-extrabold uppercase tracking-wider text-[#f7f2e7]">
              {CAFE_INFO.name}
            </p>
          </div>
          <address className="mt-4 space-y-1 text-sm not-italic text-[#f7f2e7]/75">
            <p>{CAFE_INFO.address}</p>
            <p>Today: {CAFE_INFO.todayHours}</p>
            <p>
              <a
                href={`tel:${CAFE_INFO.phone.replace(/\s/g, '')}`}
                className="font-semibold text-[#f2a43a] hover:underline"
              >
                {CAFE_INFO.phone}
              </a>
            </p>
          </address>
          <nav
            aria-label="Footer"
            className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-[#f7f2e7]/85"
          >
            <Link href="/menu" className="hover:text-[#f2a43a]">
              Menu
            </Link>
            <Link href="/order" className="hover:text-[#f2a43a]">
              Order
            </Link>
            <Link href="/visit" className="hover:text-[#f2a43a]">
              Visit
            </Link>
            <Link href="/admin/login" className="text-[#f7f2e7]/60 hover:text-[#f7f2e7]">
              Staff login
            </Link>
          </nav>
        </div>

        <Link
          href="/visit"
          className="group relative hidden h-32 w-56 overflow-hidden rounded-2xl border border-white/15 sm:block"
        >
          <Image
            src="/images/visit-cafe.jpg"
            alt=""
            fill
            sizes="224px"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
          <span className="absolute inset-0 bg-[#0b2a22]/55" />
          <span className="absolute bottom-3 left-3 text-sm font-semibold text-[#f7f2e7]">
            Plan your visit →
          </span>
        </Link>
      </div>
      <p className="border-t border-white/10 py-4 text-center text-xs text-[#f7f2e7]/55">
        © {CAFE_INFO.name}. All rights reserved.
      </p>
    </footer>
  );
}
