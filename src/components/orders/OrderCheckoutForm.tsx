'use client';

import { useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import {
  Armchair,
  CheckCircle2,
  Clock,
  Minus,
  Plus,
  Receipt,
  ShoppingBag,
  Sparkles,
  Timer,
  Trash2,
  Users,
  Volume2,
  Zap,
} from 'lucide-react';
import { useCart } from '@/hooks/UseCart';
import { MOCK_MENU_ITEMS, MOCK_ZONES } from '@/lib/mock-data';

const OrderHero3D = dynamic(
  () => import('@/components/orders/OrderHero3D').then((mod) => mod.OrderHero3D),
  {
    ssr: false,
    loading: () => (
      <div className="h-72 w-full animate-pulse rounded-3xl border border-stone-800 bg-stone-900/80 sm:h-80" />
    ),
  }
);

const PICKUP_SLOTS = [
  'ASAP (~10 mins)',
  'In 15 mins',
  'In 25 mins',
  'In 40 mins',
];

interface TiltZoneCardProps {
  zone: {
    id: string;
    name: string;
    totalSeats: number;
    freeSeats: number;
    noiseLevel: string;
    waitMinutes: number;
    hasPower: boolean;
  };
  isSelected: boolean;
  onSelect: () => void;
}

function TiltZoneCard({ zone, isSelected, onSelect }: TiltZoneCardProps) {
  const cardRef = useRef<HTMLButtonElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50 });
  const isFull = zone.freeSeats <= 0;

  function handleMouseMove(e: React.MouseEvent<HTMLButtonElement>) {
    if (!cardRef.current || isFull) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: (0.5 - y) * 8,
      rotateY: (x - 0.5) * 8,
      glowX: x * 100,
      glowY: y * 100,
    });
  }

  function handleMouseLeave() {
    setTilt({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50 });
  }

  const occupancyPct = Math.round(
    ((zone.totalSeats - zone.freeSeats) / zone.totalSeats) * 100
  );

  return (
    <button
      ref={cardRef}
      type="button"
      disabled={isFull}
      onClick={onSelect}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(850px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
      }}
      className={`group relative overflow-hidden rounded-2xl border p-4 text-left transition-all duration-200 ${
        isFull
          ? 'cursor-not-allowed border-stone-800/60 bg-stone-950/40 opacity-50'
          : isSelected
            ? 'border-amber-500 bg-amber-500/12 shadow-xl shadow-amber-500/10'
            : 'border-stone-800 bg-stone-950/75 hover:border-stone-700'
      }`}
    >
      {!isFull && (
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(240px circle at ${tilt.glowX}% ${tilt.glowY}%, rgba(245, 158, 11, 0.16), transparent 70%)`,
          }}
        />
      )}

      <div className="relative z-10">
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-bold text-stone-100">{zone.name}</p>
          <span
            className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
              isFull
                ? 'bg-stone-800 text-stone-400'
                : 'bg-emerald-500/15 text-emerald-300'
            }`}
          >
            {isFull ? 'Full' : `${zone.freeSeats} free`}
          </span>
        </div>

        <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-stone-800">
          <div
            className={`h-full rounded-full transition-all duration-300 ${
              isSelected ? 'bg-amber-400' : 'bg-stone-500'
            }`}
            style={{ width: `${occupancyPct}%` }}
          />
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-stone-400">
          <span className="inline-flex items-center gap-1">
            <Volume2 className="h-3.5 w-3.5 text-amber-400/80" />
            {zone.noiseLevel}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5 text-amber-400/80" />
            ~{zone.waitMinutes}m
          </span>
          {zone.hasPower && (
            <span className="inline-flex items-center gap-1 text-amber-300/90">
              <Zap className="h-3 w-3" />
              Power
            </span>
          )}
        </div>
      </div>
    </button>
  );
}

export function OrderCheckoutForm() {
  const router = useRouter();

  const cartItems = useCart((state) => state.items);
  const addItem = useCart((state) => state.addItem);
  const updateQty = useCart((state) => state.updateQty);
  const clearCart = useCart((state) => state.clearCart);

  const availableZones = useMemo(
    () =>
      MOCK_ZONES.map((zone) => {
        const freeSeats = Math.max(
          0,
          zone.totalSeats - zone.occupiedSeats - zone.heldSeats
        );
        return { ...zone, freeSeats };
      }),
    []
  );

  const firstSelectableZone =
    availableZones.find((z) => z.freeSeats > 0) ?? availableZones[0];

  const [selectedZoneId, setSelectedZoneId] = useState<string>(
    firstSelectableZone?.id ?? ''
  );
  const [holdSeatsCount, setHoldSeatsCount] = useState<number>(1);
  const [pickupTime, setPickupTime] = useState<string>(PICKUP_SLOTS[0]);
  const [customerName, setCustomerName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'COUNTER'>('COD');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const selectedZone =
    availableZones.find((z) => z.id === selectedZoneId) ?? firstSelectableZone;

  const maxAllowedSeats = Math.min(4, Math.max(1, selectedZone?.freeSeats ?? 1));

  const totalCount = cartItems.reduce((sum, entry) => sum + entry.qty, 0);
  const subtotal = cartItems.reduce(
    (sum, entry) => sum + entry.item.price * entry.qty,
    0
  );

  const quickPicks = useMemo(
    () => MOCK_MENU_ITEMS.filter((item) => item.isAvailable).slice(0, 6),
    []
  );

  function handleZoneSelect(zoneId: string) {
    setSelectedZoneId(zoneId);
    const target = availableZones.find((z) => z.id === zoneId);
    const cap = Math.min(4, Math.max(1, target?.freeSeats ?? 1));
    setHoldSeatsCount((prev) => Math.min(prev, cap));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg('');

    if (cartItems.length === 0) {
      setErrorMsg('Please add at least one item before placing an order.');
      return;
    }
    if (!customerName.trim()) {
      setErrorMsg('Please enter your name for pickup & seat hold.');
      return;
    }
    if (phone.trim().length < 7) {
      setErrorMsg('Please enter a valid phone number.');
      return;
    }
    if (!selectedZone || selectedZone.freeSeats <= 0) {
      setErrorMsg('Selected zone currently has no free seats.');
      return;
    }

    setIsSubmitting(true);

    const previewId = `preview-${Date.now().toString().slice(-5)}`;
    const params = new URLSearchParams({
      zone: selectedZone.name,
      seats: String(holdSeatsCount),
      pickup: pickupTime,
      total: String(subtotal),
      name: customerName.trim(),
    });

    clearCart();
    router.push(`/order/${previewId}?${params.toString()}`);
  }

  const hasItems = cartItems.length > 0;

  return (
    <div className="space-y-6">
      {/* Step Progress Ribbon */}
      <div className="grid grid-cols-3 gap-2 rounded-2xl border border-stone-800/80 bg-stone-900/60 p-2 text-xs backdrop-blur-md">
        <div
          className={`flex items-center justify-center gap-2 rounded-xl py-2.5 font-bold transition ${
            hasItems
              ? 'bg-amber-500/15 text-amber-300'
              : 'bg-amber-500 text-stone-950 shadow-md shadow-amber-500/20'
          }`}
        >
          <span>1. Build Order</span>
        </div>
        <div
          className={`flex items-center justify-center gap-2 rounded-xl py-2.5 font-bold transition ${
            hasItems
              ? 'bg-amber-500 text-stone-950 shadow-md shadow-amber-500/20'
              : 'text-stone-500'
          }`}
        >
          <span>2. Hold 3D Seat</span>
        </div>
        <div className="flex items-center justify-center gap-2 rounded-xl py-2.5 font-semibold text-stone-400">
          <span>3. Confirm &amp; Arrive</span>
        </div>
      </div>

      {/* Interactive 3D Cafe Lounge Floor */}
      <OrderHero3D
        zones={availableZones}
        selectedZoneId={selectedZone?.id ?? ''}
        onSelectZone={handleZoneSelect}
        heldSeats={holdSeatsCount}
        hasItems={hasItems}
        totalAmount={subtotal}
      />

      {!hasItems ? (
        <div className="space-y-8">
          <div className="rounded-3xl border border-stone-800 bg-stone-900/75 p-8 text-center shadow-2xl shadow-black/40 backdrop-blur-md sm:p-10">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-500/30 bg-amber-500/10 text-amber-400">
              <ShoppingBag className="h-7 w-7" />
            </div>

            <h2 className="mt-4 text-xl font-bold text-stone-100 sm:text-2xl">
              Your cart is empty
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-stone-400">
              Add a drink or fresh bake below — or explore our full 3D menu — to lock in your chosen table for 20 minutes.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/menu"
                className="rounded-xl bg-amber-500 px-6 py-3 text-xs font-bold text-stone-950 shadow-lg shadow-amber-500/20 transition hover:bg-amber-400 sm:text-sm"
              >
                Explore Full 3D Menu →
              </Link>
              <Link
                href="/"
                className="rounded-xl border border-stone-800 bg-stone-950/70 px-5 py-3 text-xs font-semibold text-stone-300 transition hover:border-stone-700 hover:text-white sm:text-sm"
              >
                Live Cafe Pulse
              </Link>
            </div>
          </div>

          {/* Instant Quick Add Grid */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
                <Sparkles className="h-4 w-4" />
                <span>Quick Add Popular Picks</span>
              </div>
              <span className="text-xs text-stone-500">
                1-tap add without leaving this page
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {quickPicks.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-stone-800/90 bg-stone-900/65 p-4 backdrop-blur-sm transition hover:border-amber-500/40"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-stone-100">
                      {item.name}
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-amber-400">
                      Rs. {item.price.toLocaleString()}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => addItem(item)}
                    className="shrink-0 rounded-xl bg-amber-500 px-3.5 py-2 text-xs font-bold text-stone-950 transition hover:bg-amber-400 active:scale-95"
                  >
                    + Add
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 gap-6 lg:grid-cols-12"
        >
          {/* Left Column: Cart + 3D Tilt Zones */}
          <div className="space-y-6 lg:col-span-7">
            <section className="rounded-3xl border border-stone-800 bg-stone-900/75 p-5 shadow-xl shadow-black/30 backdrop-blur-md sm:p-6">
              <div className="flex items-center justify-between border-b border-stone-800 pb-4">
                <h2 className="text-base font-bold text-stone-100 sm:text-lg">
                  Your Order Items ({totalCount})
                </h2>
                <Link
                  href="/menu"
                  className="text-xs font-semibold text-amber-400 hover:underline"
                >
                  + Add more items
                </Link>
              </div>

              <div className="mt-4 divide-y divide-stone-800/80">
                {cartItems.map(({ item, qty }) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-4 py-3.5 first:pt-0 last:pb-0"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-stone-100">
                        {item.name}
                      </p>
                      <p className="text-xs text-stone-400">
                        Rs. {item.price.toLocaleString()} each
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1.5 rounded-xl border border-stone-700/80 bg-stone-950 px-2 py-1">
                        <button
                          type="button"
                          aria-label={`Decrease ${item.name}`}
                          onClick={() => updateQty(item.id, qty - 1)}
                          className="flex h-6 w-6 items-center justify-center rounded-md bg-stone-800 text-stone-200 hover:bg-stone-700"
                        >
                          {qty === 1 ? (
                            <Trash2 className="h-3.5 w-3.5 text-rose-400" />
                          ) : (
                            <Minus className="h-3.5 w-3.5" />
                          )}
                        </button>
                        <span className="min-w-5 text-center text-xs font-bold text-amber-300">
                          {qty}
                        </span>
                        <button
                          type="button"
                          aria-label={`Increase ${item.name}`}
                          onClick={() => updateQty(item.id, qty + 1)}
                          className="flex h-6 w-6 items-center justify-center rounded-md bg-amber-500 text-stone-950 hover:bg-amber-400"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <p className="w-20 text-right text-sm font-bold text-stone-100">
                        Rs. {(item.price * qty).toLocaleString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 3D Tilt Zone & Seat Hold Selector */}
            <section className="rounded-3xl border border-stone-800 bg-stone-900/75 p-5 shadow-xl shadow-black/30 backdrop-blur-md sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-800 pb-4">
                <div className="flex items-center gap-2">
                  <Armchair className="h-5 w-5 text-amber-400" />
                  <h2 className="text-base font-bold text-stone-100 sm:text-lg">
                    Select Cafe Zone
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-0.5 text-[11px] font-semibold text-amber-300">
                  <Timer className="h-3 w-3" />
                  20-min hold • Max 4 seats
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {availableZones.map((zone) => (
                  <TiltZoneCard
                    key={zone.id}
                    zone={zone}
                    isSelected={zone.id === selectedZoneId}
                    onSelect={() => handleZoneSelect(zone.id)}
                  />
                ))}
              </div>

              {/* Seat Count Stepper + Visual Dots */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-stone-800 bg-stone-950/75 px-4 py-3.5">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs font-semibold text-stone-200 sm:text-sm">
                    <Users className="h-4 w-4 text-amber-400" />
                    <span>Hold seats in {selectedZone?.name}</span>
                  </div>
                  <div className="flex items-center gap-1.5 pl-6">
                    {[1, 2, 3, 4].map((dot) => (
                      <span
                        key={dot}
                        className={`h-2.5 w-2.5 rounded-full transition ${
                          dot <= holdSeatsCount
                            ? 'bg-amber-400 shadow-sm shadow-amber-400/50'
                            : 'bg-stone-800'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setHoldSeatsCount((c) => Math.max(1, c - 1))}
                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-stone-800 text-sm font-bold text-stone-100 hover:bg-stone-700"
                  >
                    -
                  </button>
                  <span className="min-w-4 text-center text-sm font-bold text-amber-300">
                    {holdSeatsCount}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setHoldSeatsCount((c) => Math.min(maxAllowedSeats, c + 1))
                    }
                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500 text-sm font-bold text-stone-950 hover:bg-amber-400"
                  >
                    +
                  </button>
                </div>
              </div>
            </section>
          </div>

          {/* Right Column: Cafe Pass Ticket & Guest Details */}
          <div className="space-y-6 lg:col-span-5">
            <section className="relative overflow-hidden rounded-3xl border border-stone-800 bg-stone-900/80 p-5 shadow-2xl shadow-black/40 backdrop-blur-md sm:p-6">
              <div className="flex items-center justify-between border-b border-stone-800 pb-4">
                <div className="flex items-center gap-2">
                  <Receipt className="h-4 w-4 text-amber-400" />
                  <h2 className="text-base font-bold text-stone-100 sm:text-lg">
                    Cafe Pass &amp; Checkout
                  </h2>
                </div>
                <span className="rounded-md bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
                  20:00 Hold Ready
                </span>
              </div>

              {/* Pickup Slots */}
              <div className="mt-4">
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-400">
                  Pickup Window
                </label>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {PICKUP_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setPickupTime(slot)}
                      className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                        pickupTime === slot
                          ? 'border-amber-500 bg-amber-500/15 text-amber-300'
                          : 'border-stone-800 bg-stone-950/70 text-stone-300 hover:border-stone-700'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              {/* Name & Phone */}
              <div className="mt-4 space-y-3">
                <div>
                  <label
                    htmlFor="customer-name"
                    className="block text-xs font-semibold text-stone-300"
                  >
                    Your Name
                  </label>
                  <input
                    id="customer-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Zara Batool"
                    className="mt-1.5 w-full rounded-xl border border-stone-800 bg-stone-950 px-3.5 py-2.5 text-sm text-stone-100 placeholder:text-stone-600 focus:border-amber-500/60 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="customer-phone"
                    className="block text-xs font-semibold text-stone-300"
                  >
                    Phone Number (1 active hold per phone)
                  </label>
                  <input
                    id="customer-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="03XX XXXXXXX"
                    className="mt-1.5 w-full rounded-xl border border-stone-800 bg-stone-950 px-3.5 py-2.5 text-sm text-stone-100 placeholder:text-stone-600 focus:border-amber-500/60 focus:outline-none"
                  />
                </div>
              </div>

              {/* Payment Method */}
              <div className="mt-4">
                <span className="block text-xs font-semibold uppercase tracking-wider text-stone-400">
                  Payment Method
                </span>
                <div className="mt-2 grid grid-cols-2 gap-2.5">
                  {(['COD', 'COUNTER'] as const).map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMethod(method)}
                      className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
                        paymentMethod === method
                          ? 'border-amber-500 bg-amber-500 text-stone-950'
                          : 'border-stone-800 bg-stone-950/70 text-stone-300 hover:border-stone-700'
                      }`}
                    >
                      {method === 'COD' ? 'Cash on Delivery' : 'Pay at Counter'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Perforated Ticket Divider */}
              <div className="relative my-5 border-t border-dashed border-stone-700">
                <span className="absolute -top-2.5 -left-8 h-5 w-5 rounded-full bg-stone-950" />
                <span className="absolute -top-2.5 -right-8 h-5 w-5 rounded-full bg-stone-950" />
              </div>

              {/* Live Ticket Summary */}
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-stone-400">
                  <span>Zone &amp; Seats</span>
                  <span className="font-semibold text-stone-200">
                    {selectedZone?.name} ({holdSeatsCount})
                  </span>
                </div>
                <div className="flex justify-between text-stone-400">
                  <span>Seat Hold Fee</span>
                  <span className="font-semibold text-emerald-400">
                    Free • 20 mins
                  </span>
                </div>
                <div className="flex justify-between pt-2 text-base font-bold text-stone-100">
                  <span>Total Payable</span>
                  <span className="text-amber-400">
                    Rs. {subtotal.toLocaleString()}
                  </span>
                </div>
              </div>

              {errorMsg && (
                <p className="mt-4 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs font-medium text-rose-300">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-amber-500 px-5 py-3.5 text-sm font-bold text-stone-950 shadow-lg shadow-amber-500/20 transition hover:bg-amber-400 active:scale-[0.99] disabled:opacity-60"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>
                  {isSubmitting
                    ? 'Confirming Seat & Order...'
                    : 'Confirm Order & Hold Seat'}
                </span>
              </button>
            </section>
          </div>
        </form>
      )}
    </div>
  );
}