'use client';

import { useState } from 'react';
import { Check, Copy, MapPin, MessageCircle, Navigation } from 'lucide-react';

interface VisitActionsProps {
  cafeName: string;
  address: string;
  phone: string;
}

export function VisitActions({ cafeName, address, phone }: VisitActionsProps) {
  const [copied, setCopied] = useState(false);

  const encodedQuery = encodeURIComponent(`${cafeName}, ${address}`);
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodedQuery}`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodedQuery}`;

  const cleanPhone = phone.replace(/[^\d]/g, '');
  const whatsappText = encodeURIComponent(
    `Assalam-o-Alaikum ${cafeName}, I would like to ask about visiting and live seating today.`
  );
  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${whatsappText}`;

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <a
        href={directionsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-full bg-[#f2a43a] px-4 py-2.5 text-xs font-bold text-[#0b2a22] transition hover:brightness-110 sm:text-sm"
      >
        <Navigation className="h-4 w-4" aria-hidden="true" />
        <span>Get Directions</span>
      </a>

      <a
        href={mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-full border border-[#f7f2e7]/20 bg-[#f7f2e7]/[0.06] px-4 py-2.5 text-xs font-semibold text-[#f7f2e7] transition hover:border-[#f2a43a] hover:text-[#f2a43a] sm:text-sm"
      >
        <MapPin className="h-4 w-4 text-[#f2a43a]" aria-hidden="true" />
        <span>Open in Maps</span>
      </a>

      <button
        type="button"
        onClick={handleCopyAddress}
        className="inline-flex items-center gap-2 rounded-full border border-[#f7f2e7]/20 bg-[#f7f2e7]/[0.06] px-4 py-2.5 text-xs font-semibold text-[#f7f2e7] transition hover:border-[#f2a43a] hover:text-[#f2a43a] sm:text-sm"
      >
        {copied ? (
          <>
            <Check className="h-4 w-4 text-emerald-300" aria-hidden="true" />
            <span>Address Copied</span>
          </>
        ) : (
          <>
            <Copy className="h-4 w-4 text-[#f2a43a]" aria-hidden="true" />
            <span>Copy Address</span>
          </>
        )}
      </button>

      {cleanPhone && (
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-[#f7f2e7]/20 bg-[#f7f2e7]/[0.06] px-4 py-2.5 text-xs font-semibold text-[#f7f2e7] transition hover:border-[#f2a43a] hover:text-[#f2a43a] sm:text-sm"
        >
          <MessageCircle className="h-4 w-4 text-[#f2a43a]" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      )}
    </div>
  );
}