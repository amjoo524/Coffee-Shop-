'use client';

import { Zone } from '@/types';

interface ZonePickerProps {
  zones: Zone[];
  selectedZoneId: string | null;
  seatsToHold: number;
  maxSeatsPerOrder: number;
  onSelectZone: (zoneId: string) => void;
  onChangeSeats: (seats: number) => void;
}

const STALE_THRESHOLD_MINUTES = 15;

export function ZonePicker({
  zones,
  selectedZoneId,
  seatsToHold,
  maxSeatsPerOrder,
  onSelectZone,
  onChangeSeats,
}: ZonePickerProps) {
  const availableZones = zones.filter((zone) => {
    const isUnavailable =
      zone.isStale || zone.updatedMinutesAgo > STALE_THRESHOLD_MINUTES;
    if (isUnavailable) return false;
    if (zone.totalSeats === 0) return true; // Takeaway / pickup option
    const freeSeats = Math.max(
      0,
      zone.totalSeats - zone.occupiedSeats - zone.activeHolds
    );
    return freeSeats > 0;
  });

  const selectedZone = availableZones.find((z) => z.id === selectedZoneId);
  const selectedFreeSeats = selectedZone
    ? Math.max(
        0,
        selectedZone.totalSeats -
          selectedZone.occupiedSeats -
          selectedZone.activeHolds
      )
    : 0;
  const maxAllowedForZone =
    selectedZone && selectedZone.totalSeats > 0
      ? Math.min(maxSeatsPerOrder, selectedFreeSeats)
      : 0;

  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm space-y-4">
      <div>
        <h2 className="text-base font-bold text-stone-900">
          Choose Zone &amp; Seat Hold
        </h2>
        <p className="mt-1 text-xs text-stone-600">
          Held seats stay reserved for 20 minutes once your order is placed.
        </p>
      </div>

      {availableZones.length === 0 ? (
        <p className="rounded-xl bg-stone-100 p-3 text-sm text-stone-700">
          No live seating zones available right now—you can still place a pickup
          order.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {availableZones.map((zone) => {
            const freeSeats = Math.max(
              0,
              zone.totalSeats - zone.occupiedSeats - zone.activeHolds
            );
            const isSelected = zone.id === selectedZoneId;

            return (
              <button
                key={zone.id}
                type="button"
                onClick={() => onSelectZone(zone.id)}
                className={`rounded-xl border p-3.5 text-left transition ${
                  isSelected
                    ? 'border-amber-800 bg-amber-50/70 ring-1 ring-amber-800'
                    : 'border-stone-200 bg-stone-50 hover:bg-stone-100'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-stone-900">
                    {zone.name}
                  </span>
                  <span className="text-xs font-medium text-stone-600">
                    {zone.noiseLevel}
                  </span>
                </div>
                <p className="mt-1.5 text-xs font-semibold text-emerald-900">
                  {zone.totalSeats > 0
                    ? `${freeSeats} seats free`
                    : 'Takeaway / counter pickup'}
                </p>
              </button>
            );
          })}
        </div>
      )}

      {selectedZone && selectedZone.totalSeats > 0 && maxAllowedForZone > 0 && (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-stone-200 bg-stone-50 px-4 py-3">
          <div>
            <p className="text-sm font-semibold text-stone-900">
              Seats to hold (max {maxSeatsPerOrder})
            </p>
            <p className="text-xs text-stone-600">
              {selectedFreeSeats} available in {selectedZone.name}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Decrease seats to hold"
              onClick={() => onChangeSeats(Math.max(1, seatsToHold - 1))}
              className="h-8 w-8 rounded-lg border border-stone-300 bg-white text-sm font-bold text-stone-900"
            >
              -
            </button>
            <span className="min-w-5 text-center text-sm font-bold text-stone-900">
              {Math.min(seatsToHold, maxAllowedForZone)}
            </span>
            <button
              type="button"
              aria-label="Increase seats to hold"
              onClick={() =>
                onChangeSeats(Math.min(maxAllowedForZone, seatsToHold + 1))
              }
              className="h-8 w-8 rounded-lg border border-stone-300 bg-white text-sm font-bold text-stone-900"
            >
              +
            </button>
          </div>
        </div>
      )}
    </div>
  );
}