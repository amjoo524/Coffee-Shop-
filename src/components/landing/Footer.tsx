import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Phone, ArrowUpRight } from 'lucide-react';
import { CAFE_INFO } from '@/lib/mock-data';

export function Footer() {
  const cafeInfo = CAFE_INFO as Record<string, unknown>;

  const cafeName =
    typeof cafeInfo.name === 'string' && cafeInfo.name.trim()
      ? cafeInfo.name.trim()
      : 'Cafe';

  const cafeAddress =
    typeof cafeInfo.address === 'string' && cafeInfo.address.trim()
      ? cafeInfo.address.trim()
      : '';

  const rawPhone =
    typeof cafeInfo.phone === 'string' && cafeInfo.phone.trim()
      ? cafeInfo.phone.trim()
      : '';

  const cleanPhone = rawPhone.replace(/[^\d+]/g, '');

  const rawHours =
    typeof cafeInfo.todayHours === 'string'
      ? cafeInfo.todayHours
      : typeof cafeInfo.hours === 'string'
        ? cafeInfo.hours
        : '';

  const todayHours = rawHours.trim()
    ? rawHours.replace(/^today:\s*/i, '').trim()
    : '8:00 AM - 10:00 PM';

  const mapHref =
    typeof cafeInfo.mapUrl === 'string' && cafeInfo.mapUrl.trim()
      ? cafeInfo.mapUrl.trim()
      : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(cafeAddress)}`;

  return (
    <footer className="relative z-20 border-t border-white/10 bg-[#08201a] text-[#f7f2e7]">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-[1.2fr_auto] md:items-center">
        <div>
          <div className="flex items-center gap-3">
            <Image
              src="/images/logo.png"
              alt={`${cafeName} logo`}
              width={36}
              height={36}
              className="h-9 w-9 rounded-full border border-white/15 bg-[#0b2a22] object-contain p-0.5"
            />
            <div>
              <p className="font-extrabold uppercase tracking-wider text-[#f7f2e7]">
                {cafeName}
              </p>
              <p className="text-xs text-[#f7f2e7]/65">
                Today: {todayHours}
              </p>
            </div>
          </div>

          <address className="mt-4 space-y-2 text-sm not-italic text-[#f7f2e7]/80">
            {cafeAddress ? (
              <div className="flex flex-wrap items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#f2a43a]" aria-hidden="true" />
                <span>{cafeAddress}</span>
                <a
                  href={mapHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 text-xs font-semibold text-[#f2a43a] hover:underline"
                >
                  Directions
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            ) : null}

            {rawPhone ? (
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-[#f2a43a]" aria-hidden="true" />
                <a
                  href={`tel:${cleanPhone}`}
                  className="font-semibold text-[#f2a43a] transition hover:underline"
                >
                  {rawPhone}
                </a>
              </div>
            ) : null}
          </address>

          <nav
            aria-label="Footer navigation"
            className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm font-medium text-[#f7f2e7]/85"
          >
            <Link href="/menu" className="transition hover:text-[#f2a43a]">
              Menu
            </Link>
            <Link href="/order" className="transition hover:text-[#f2a43a]">
              Order & Hold Seat
            </Link>
            <Link href="/visit" className="transition hover:text-[#f2a43a]">
              Visit
            </Link>
            <Link
              href="/admin/login"
              className="text-xs uppercase tracking-wider text-[#f7f2e7]/55 transition hover:text-[#f7f2e7]"
            >
              Staff login
            </Link>
          </nav>
        </div>

        <Link
          href="/visit"
          className="group relative block h-36 w-full overflow-hidden rounded-2xl border border-white/15 focus:outline-none focus:ring-2 focus:ring-[#f2a43a] sm:h-36 sm:w-64"
        >
          <Image
            src="/images/visit-cafe.jpg"
            alt={`Visit ${cafeName}`}
            fill
            sizes="(max-width: 640px) 100vw, 256px"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#051511]/85 via-[#0b2a22]/45 to-transparent"
          />
          <span className="relative z-10 flex h-full flex-col justify-end p-4">
            <span className="text-xs font-medium uppercase tracking-wider text-[#f2a43a]">
              Hours, Map & Zones
            </span>
            <span className="mt-0.5 inline-flex items-center gap-1 text-sm font-semibold text-[#f7f2e7]">
              Plan your visit
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </span>
        </Link>
      </div>

      <div className="border-t border-white/10 px-5 py-4">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 text-center text-xs text-[#f7f2e7]/55 sm:flex-row sm:text-left">
          <p>© 2026 {cafeName}. All rights reserved.</p>
          <p>Direct pickup & live cafe seating</p>
        </div>
      </div>
    </footer>
  );
}