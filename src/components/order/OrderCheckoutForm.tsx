'use client';

import { FormEvent, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCart } from '@/hooks/UseCart';
import { Zone } from '@/types';
import { ZonePicker } from '@/components/order/ZonePicker';

interface OrderCheckoutFormProps {
  zones: Zone[];
}

const PICKUP_SLOTS = [
  'ASAP (~10-15 min)',
  'In 20 minutes',
  'In 30 minutes',
  'In 45 minutes',
];

const MAX_SEATS_PER_ORDER = 4;

export function OrderCheckoutForm({ zones }: OrderCheckoutFormProps) {
  const router = useRouter();
  const items = useCart((state) => state.items);
  const updateQty = useCart((state) => state.updateQty);
  const removeItem = useCart((state) => state.removeItem);
  const clearCart = useCart((state) => state.clearCart);

  const [selectedZoneId, setSelectedZoneId] = useState<string | null>(
    zones[0]?.id ?? null
  );
  const [seatsToHold, setSeatsToHold] = useState<number>(1);
  const [pickupTime, setPickupTime] = useState<string>(PICKUP_SLOTS[0]);
  const [customerName, setCustomerName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'COUNTER'>('COD');
  const [error, setError] = useState<string | null>(null);

  const subtotal = items.reduce(
    (sum, entry) => sum + entry.item.price * entry.qty,
    0
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (items.length === 0) {
      setError('Please add at least one item from the menu first.');
      return;
    }
    if (!customerName.trim() || !phone.trim()) {
      setError('Please enter your name and phone number.');
      return;
    }

    const chosenZone = zones.find((z) => z.id === selectedZoneId);
    const heldSeatsCount =
      chosenZone && chosenZone.totalSeats > 0 ? seatsToHold : 0;

    // Temporary frontend preview params until backend /api/orders is connected
    const mockOrderId = 'preview-101';
    const params = new URLSearchParams({
      zone: chosenZone?.name ?? 'Takeaway',
      seats: String(heldSeatsCount),
      pickup: pickupTime,
      total: String(subtotal),
      payment: paymentMethod,
    });

    clearCart();
    router.push(`/order/${mockOrderId}?${params.toString()}`);
  };

  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-stone-200 bg-white p-6 text-center shadow-sm space-y-4">
        <p className="text-base font-semibold text-stone-900">
          Your cart is empty
        </p>
        <p className="text-sm text-stone-600">
          Pick a drink or bakery item from the menu to start an order.
        </p>
        <Link
          href="/menu"
          className="inline-block rounded-xl bg-amber-800 px-5 py-3 text-sm font-semibold text-white hover:bg-amber-900"
        >
          Go to Menu
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Cart Summary */}
      <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-stone-900">Your Items</h2>
          <Link
            href="/menu"
            className="text-xs font-semibold text-amber-800 hover:underline"
          >
            + Add more
          </Link>
        </div>

        <div className="divide-y divide-stone-100">
          {items.map(({ item, qty }) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
            >
              <div>
                <p className="text-sm font-semibold text-stone-900">
                  {item.name}
                </p>
                <p className="text-xs text-stone-600">
                  Rs. {item.price} each
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => updateQty(item.id, qty - 1)}
                  className="h-7 w-7 rounded-lg border border-stone-300 text-sm font-bold text-stone-900"
                >
                  -
                </button>
                <span className="min-w-5 text-center text-sm font-semibold">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => updateQty(item.id, qty + 1)}
                  className="h-7 w-7 rounded-lg border border-stone-300 text-sm font-bold text-stone-900"
                >
                  +
                </button>
                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  className="ml-1 text-xs font-medium text-stone-500 hover:text-stone-800"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-stone-200 pt-3">
          <span className="text-sm font-semibold text-stone-700">Subtotal</span>
          <span className="text-base font-bold text-stone-900">
            Rs. {subtotal}
          </span>
        </div>
      </div>

      {/* Zone + Seat Hold */}
      <ZonePicker  zones={zones}
        selectedZoneId={selectedZoneId}
        seatsToHold={seatsToHold}
        maxSeatsPerOrder={MAX_SEATS_PER_ORDER}
        onSelectZone={(id) => {
          setSelectedZoneId(id);
          setSeatsToHold(1);
        }}
        onChangeSeats={setSeatsToHold}
        />

      {/* Pickup, Details & Payment */}
      <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm space-y-4">
        <h2 className="text-base font-bold text-stone-900">
          Pickup &amp; Contact Details
        </h2>

        <div>
          <label className="block text-xs font-semibold text-stone-700 mb-1.5">
            Pickup Time
          </label>
          <div className="grid grid-cols-2 gap-2">
            {PICKUP_SLOTS.map((slot) => (
              <button
                key={slot}
                type="button"
                onClick={() => setPickupTime(slot)}
                className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                  pickupTime === slot
                    ? 'border-amber-800 bg-amber-50 text-amber-950'
                    : 'border-stone-200 bg-stone-50 text-stone-700'
                }`}
              >
                {slot}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label
              htmlFor="customer-name"
              className="block text-xs font-semibold text-stone-700 mb-1"
            >
              Your Name
            </label>
            <input
              id="customer-name"
              type="text"
              required
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="e.g. Ayesha Khan"
              className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm text-stone-900 focus:border-amber-800 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="customer-phone"
              className="block text-xs font-semibold text-stone-700 mb-1"
            >
              Phone Number
            </label>
            <input
              id="customer-phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="03XX-XXXXXXX"
              className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm text-stone-900 focus:border-amber-800 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <span className="block text-xs font-semibold text-stone-700 mb-1.5">
            Payment Method
          </span>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setPaymentMethod('COD')}
              className={`rounded-xl border p-3 text-left text-xs font-semibold ${
                paymentMethod === 'COD'
                  ? 'border-amber-800 bg-amber-50 text-amber-950'
                  : 'border-stone-200 bg-stone-50 text-stone-700'
              }`}
            >
              Cash on Delivery / Pickup
            </button>
            <button
              type="button"
              onClick={() => setPaymentMethod('COUNTER')}
              className={`rounded-xl border p-3 text-left text-xs font-semibold ${
                paymentMethod === 'COUNTER'
                  ? 'border-amber-800 bg-amber-50 text-amber-950'
                  : 'border-stone-200 bg-stone-50 text-stone-700'
              }`}
            >
              Pay at Counter
            </button>
          </div>
        </div>

        {error && (
          <p className="rounded-xl bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="w-full rounded-xl bg-stone-900 px-4 py-3.5 text-sm font-semibold text-white transition hover:bg-stone-800"
        >
          Place Order Preview · Rs. {subtotal}
        </button>
      </div>
    </form>
  );
}