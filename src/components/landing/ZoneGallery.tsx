import Image from 'next/image';
import type { Zone } from '@/types';

const ZONE_IMAGES: Record<string, string> = {
  'Work/Quiet': '/images/zone-work.jpg',
  Social: '/images/zone-social.jpg',
  Window: '/images/zone-window.jpg',
  Takeaway: '/images/zone-takeaway.jpg',
};

export function ZoneGallery({ zones }: { zones: Zone[] }) {
  const items = zones.filter((z) => ZONE_IMAGES[z.name]);
  if (items.length === 0) return null;

  return (
    <section aria-labelledby="zones-title">
      <h2 id="zones-title" className="text-lg font-bold text-stone-900">
        Pick your spot
      </h2>
      <p className="mt-1 text-sm text-stone-600">
        Four zones, four moods. Choose one when you order.
      </p>
      <ul className="mt-4 grid grid-cols-2 gap-3">
        {items.map((zone) => (
          <li
            key={zone.id}
            className="relative aspect-[4/3] overflow-hidden rounded-xl bg-stone-200"
          >
            <Image
              src={ZONE_IMAGES[zone.name]}
              alt={`${zone.name} zone`}
              fill
              sizes="(min-width: 640px) 280px, 50vw"
              className="object-cover"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent" />
            <span className="absolute bottom-2.5 left-3 text-sm font-semibold text-white">
              {zone.name}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}