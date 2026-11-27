import type { Zone } from '@/types';

const STALE_THRESHOLD_MINUTES = 15;

export interface ZoneStatus {
  freeSeats: number;
  unavailable: boolean;
  isTakeaway: boolean;
  hasPowerBadge: boolean;
  seatsLabel: string;
  noiseLabel: string;
  waitLabel: string;
  updatedLabel: string;
}

export function getZoneStatus(zone: Zone): ZoneStatus {
  const freeSeats = Math.max(
    0,
    zone.totalSeats - zone.occupiedSeats - zone.activeHolds
  );
  const unavailable = Boolean(
    zone.isStale || zone.updatedMinutesAgo > STALE_THRESHOLD_MINUTES
  );
  const isTakeaway = zone.totalSeats === 0;
  const hasPowerBadge = Boolean(zone.hasPower && zone.totalSeats > 0);

  return {
    freeSeats,
    unavailable,
    isTakeaway,
    hasPowerBadge,
    seatsLabel: isTakeaway
      ? 'Quick pickup'
      : `${freeSeats} free / ${zone.totalSeats} seats`,
    noiseLabel: `Noise: ${zone.noiseLevel}`,
    waitLabel: `Wait ~${zone.waitMinutes} min`,
    updatedLabel: `Updated ${zone.updatedMinutesAgo}m ago`,
  };
}
