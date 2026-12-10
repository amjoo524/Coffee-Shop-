'use client';

import { Suspense, useMemo, useState } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { useRouter, useSearchParams } from 'next/navigation';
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
import { CAFE_INFO, MOCK_MENU_ITEMS, MOCK_ZONES } from '@/lib/mock-data';

const OrderHero3D = dynamic(
  () => import('@/components/order/OrderHero3D').then((mod) => mod.OrderHero3D),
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

function PremiumCheckoutContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialZone = searchParams.get('zone');

  const items = useCart((state) => state.items);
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

  const defaultZone = useMemo(() => {
    if (initialZone) {
      const matched = availableZones.find(
        (z) =>
          z.id.toLowerCase() === initialZone.toLowerCase() ||
          z.name.toLowerCase().includes(initialZone.toLowerCase())
      );
      if (matched && matched.freeSeats > 0) return matched;
    }
    return availableZones.find((z) => z.freeSeats > 0) ?? availableZones[0];
  }, [availableZones, initialZone]);

  const [selectedZoneId, setSelectedZoneId] = useState<string>(
    defaultZone?.id ?? ''
  );
  const [holdSeatsCount, setHoldSeatsCount] = useState<number>(1);
  const [pickupTime, setPickupTime] = useState<string>(PICKUP_SLOTS[0]);
  const [customerName, setCustomerName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'COUNTER'>('COD');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const validItems = useMemo(
    () =>
      (Array.isArray(items) ? items : []).filter(
        (entry) =>
          entry &&
          entry.item &&
          typeof entry.item.price === 'number' &&
          typeof entry.qty === 'number' &&
          entry.qty > 0
      ),
    [items]
  );

  const subtotal = validItems.reduce(
    (sum, entry) => sum + entry.item.price * entry.qty,
    0
  );
  const tax = Math.round(subtotal * 0.05);
  const grandTotal = subtotal + tax;
  const totalCount = validItems.reduce((sum, entry) => sum + entry.qty, 0);

  const selectedZone =
    availableZones.find((z) => z.id === selectedZoneId) ?? defaultZone;

  const maxAllowedSeats = Math.min(4, Math.max(1, selectedZone?.freeSeats ?? 1));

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

    if (validItems.length === 0) {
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
      subtotal: String(subtotal),
      tax: String(tax),
      total: String(grandTotal),
      payment: paymentMethod,
      name: customerName.trim(),
    });

    clearCart();
    router.push(`/order/${previewId}?${params.toString()}`);
  }

  const hasItems = validItems.length > 0;

  return (
    <div className="relative mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6">
      {/* Header */}
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-800/80 pb-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
            {CAFE_INFO.name}
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-stone-100 sm:text-3xl">
            Order &amp; Hold Seat
          </h1>
          <p className="mt-1 text-xs text-stone-400 sm:text-sm">
            Pick your items, lock in a 20-minute zone hold, and schedule pickup.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            href="/menu"
            className="rounded-xl border border-stone-800 bg-stone-900 px-4 py-2.5 text-xs font-semibold text-stone-300 transition hover:border-stone-700 hover:text-white"
          >
            ← Menu
          </Link>
          <Link
            href="/"
            className="rounded-xl border border-stone-800 bg-stone-900 px-4 py-2.5 text-xs font-semibold text-stone-300 transition hover:border-stone-700 hover:text-white"
          >
            Home
          </Link>
        </div>
      </header>

      {/* Step Ribbon */}
      <div className="grid grid-cols-3 gap-2 rounded-2xl border border-stone-800/80 bg-stone-900/60 p-2 text-xs backdrop-blur-md">
        <div
          className={`flex items-center justify-center rounded-xl py-2.5 font-bold transition ${
            hasItems
              ? 'bg-amber-500/15 text-amber-300'
              : 'bg-amber-500 text-stone-950 shadow-md shadow-amber-500/20'
          }`}
        >
          <span>1. Cart &amp; Items</span>
        </div>
        <div
          className={`flex items-center justify-center rounded-xl py-2.5 font-bold transition ${
            hasItems
              ? 'bg-amber-500 text-stone-950 shadow-md shadow-amber-500/20'
              : 'text-stone-500'
          }`}
        >
          <span>2. Hold 3D Seat</span>
        </div>
        <div className="flex items-center justify-center rounded-xl py-2.5 font-semibold text-stone-400">
          <span>3. Pickup &amp; Confirm</span>
        </div>
      </div>

      {/* 3D Lounge Stage */}
      <OrderHero3D
        zones={availableZones}
        selectedZoneId={selectedZone?.id ?? ''}
        onSelectZone={handleZoneSelect}
        heldSeats={holdSeatsCount}
        hasItems={hasItems}
        totalAmount={grandTotal}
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
              Add a drink or pastry below — or browse the full menu — to start your order and hold a seat for 20 minutes.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/menu"
                className="rounded-xl bg-amber-500 px-6 py-3 text-xs font-bold text-stone-950 shadow-lg shadow-amber-500/20 transition hover:bg-amber-400 sm:text-sm"
              >
                Browse Full Menu →
              </Link>
              <Link
                href="/visit"
                className="rounded-xl border border-stone-800 bg-stone-950/70 px-5 py-3 text-xs font-semibold text-stone-300 transition hover:border-stone-700 hover:text-white sm:text-sm"
              >
                Visit Info
              </Link>
            </div>
          </div>

          {/* Quick Add */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
                <Sparkles className="h-4 w-4" />
                <span>Quick Add Favorites</span>
              </div>
              <span className="text-xs text-stone-500">Tap + Add to begin</span>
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
                    className="shrink-0 rounded-xl bg-amber-500 px-3.5 py-2 text-xs font-bold text-stone-950 transition hover:bg-amber-400"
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
          {/* Left Column */}
          <div className="space-y-6 lg:col-span-7">
            <section className="rounded-3xl border border-stone-800 bg-stone-900/75 p-5 shadow-xl shadow-black/30 backdrop-blur-md sm:p-6">
              <div className="flex items-center justify-between border-b border-stone-800 pb-4">
                <h2 className="text-base font-bold text-stone-100 sm:text-lg">
                  Order Items ({totalCount})
                </h2>
                <Link
                  href="/menu"
                  className="text-xs font-semibold text-amber-400 hover:underline"
                >
                  + Add more items
                </Link>
              </div>

              <div className="mt-4 divide-y divide-stone-800/80">
                {validItems.map(({ item, qty }) => (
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

            {/* Zone & Seats */}
            <section className="rounded-3xl border border-stone-800 bg-stone-900/75 p-5 shadow-xl shadow-black/30 backdrop-blur-md sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-800 pb-4">
                <div className="flex items-center gap-2">
                  <Armchair className="h-5 w-5 text-amber-400" />
                  <h2 className="text-base font-bold text-stone-100 sm:text-lg">
                    Hold Cafe Zone
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-0.5 text-[11px] font-semibold text-amber-300">
                  <Timer className="h-3 w-3" />
                  20-min hold • Max 4 seats
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {availableZones.map((zone) => {
                  const isSelected = zone.id === selectedZoneId;
                  const isFull = zone.freeSeats <= 0;

                  return (
                    <button
                      key={zone.id}
                      type="button"
                      disabled={isFull}
                      onClick={() => handleZoneSelect(zone.id)}
                      className={`rounded-2xl border p-4 text-left transition ${
                        isFull
                          ? 'cursor-not-allowed border-stone-800/60 bg-stone-950/40 opacity-50'
                          : isSelected
                            ? 'border-amber-500 bg-amber-500/12 shadow-lg shadow-amber-500/10'
                            : 'border-stone-800 bg-stone-950/75 hover:border-stone-700'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-bold text-stone-100">
                          {zone.name}
                        </p>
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

                      <div className="mt-2.5 flex flex-wrap items-center gap-3 text-xs text-stone-400">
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
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-stone-800 bg-stone-950/75 px-4 py-3.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-stone-200 sm:text-sm">
                  <Users className="h-4 w-4 text-amber-400" />
                  <span>Seats to hold in {selectedZone?.name}</span>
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

          {/* Right Column */}
          <div className="space-y-6 lg:col-span-5">
            <section className="rounded-3xl border border-stone-800 bg-stone-900/80 p-5 shadow-2xl shadow-black/40 backdrop-blur-md sm:p-6">
              <div className="flex items-center justify-between border-b border-stone-800 pb-4">
                <div className="flex items-center gap-2">
                  <Receipt className="h-4 w-4 text-amber-400" />
                  <h2 className="text-base font-bold text-stone-100 sm:text-lg">
                    Pickup &amp; Checkout
                  </h2>
                </div>
                <span className="rounded-md bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
                  20:00 Hold
                </span>
              </div>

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
                    Phone Number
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

              <div className="mt-6 space-y-2 border-t border-stone-800 pt-4 text-sm">
                <div className="flex justify-between text-stone-400">
                  <span>Subtotal</span>
                  <span>Rs. {subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-stone-400">
                  <span>Tax (5%)</span>
                  <span>Rs. {tax.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-stone-400">
                  <span>
                    Seat Hold ({holdSeatsCount} in {selectedZone?.name})
                  </span>
                  <span className="font-semibold text-emerald-400">
                    Free • 20m
                  </span>
                </div>
                <div className="flex justify-between border-t border-stone-800/80 pt-2 text-base font-bold text-stone-100">
                  <span>Total</span>
                  <span className="text-amber-400">
                    Rs. {grandTotal.toLocaleString()}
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
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-amber-500 px-5 py-3.5 text-sm font-bold text-stone-950 shadow-lg shadow-amber-500/20 transition hover:bg-amber-400 disabled:opacity-60"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>
                  {isSubmitting
                    ? 'Confirming Order...'
                    : 'Place Order & Hold Seat'}
                </span>
              </button>
            </section>
          </div>
        </form>
      )}
    </div>
  );
}

export default function OrderPage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-stone-950 text-stone-100">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-gradient-to-b from-amber-950/25 via-stone-950/0 to-transparent" />
      <Suspense
        fallback={
          <div className="mx-auto max-w-6xl px-4 py-8 text-sm text-stone-400">
            Loading checkout...
          </div>
        }
      >
        <PremiumCheckoutContent />
      </Suspense>
    </main>
  );
}