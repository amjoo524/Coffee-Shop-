"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  Trash2,
  Plus,
  Minus,
  Clock,
  User,
  Phone,
  MessageSquare,
  CreditCard,
  ChevronLeft,
  Users,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import { useCart } from "@/hooks/UseCart";
import { MOCK_ZONES } from "@/lib/mock-data";

const SAMPLE_COFFEE_IMAGES = [
  "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=150&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1534778101976-62847782c213?w=150&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=150&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=150&auto=format&fit=crop&q=80",
];

const PREVIEW_ITEMS = [
  {
    id: "preview-1",
    name: "Caramel Macchiato",
    price: 650,
    quantity: 1,
    image: SAMPLE_COFFEE_IMAGES[0],
  },
  {
    id: "preview-2",
    name: "Spanish Latte",
    price: 720,
    quantity: 2,
    image: SAMPLE_COFFEE_IMAGES[1],
  },
];

const FALLBACK_ZONES = [
  { id: "z1", name: "Work & Quiet Zone", total_seats: 10, occupied_seats: 4, noise_level: "Quiet" },
  { id: "z2", name: "Social Lounge", total_seats: 12, occupied_seats: 8, noise_level: "Moderate" },
  { id: "z3", name: "Mountain Window", total_seats: 6, occupied_seats: 2, noise_level: "Calm" },
  { id: "z4", name: "Quick Pickup Express", total_seats: 8, occupied_seats: 3, noise_level: "Lively" },
];

function OrderCheckoutContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialZone = searchParams.get("zone") || "";

  const { items: cartItems, updateQuantity, removeItem, clearCart, getTotalPrice } = useCart();

  const zonesToDisplay = MOCK_ZONES && MOCK_ZONES.length > 0 ? MOCK_ZONES : FALLBACK_ZONES;

  const [isMounted, setIsMounted] = useState(false);
  const [selectedZone, setSelectedZone] = useState<string>(initialZone || zonesToDisplay[0]?.id || "");
  const [seatsRequested, setSeatsRequested] = useState<number>(1);
  const [orderType, setOrderType] = useState<"dine-in" | "takeaway">("dine-in");
  const [pickupTime, setPickupTime] = useState<string>("15");
  const [customerName, setCustomerName] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");
  const [specialNotes, setSpecialNotes] = useState<string>("");
  const [paymentMethod, setPaymentMethod] = useState<"cod" | "counter">("cod");

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const displayedItems = isMounted && cartItems.length > 0 ? cartItems : PREVIEW_ITEMS;
  const usingPreviewItems = !isMounted || cartItems.length === 0;

  const subtotal = usingPreviewItems
    ? PREVIEW_ITEMS.reduce((sum, item) => sum + item.price * item.quantity, 0)
    : getTotalPrice();
  const tax = subtotal * 0.05;
  const grandTotal = subtotal + tax;

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const mockOrderId = "ORD-" + Math.floor(100000 + Math.random() * 900000);
    if (!usingPreviewItems) {
      clearCart();
    }
    router.push(`/order/${mockOrderId}`);
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 py-8 px-4 sm:px-6 lg:px-8 font-sans selection:bg-amber-500 selection:text-black">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex items-center justify-between bg-neutral-900/60 backdrop-blur-xl border border-neutral-800 p-4 rounded-2xl shadow-lg">
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-400 hover:text-amber-400 transition-colors"
          >
            <div className="p-1.5 rounded-lg bg-neutral-950 border border-neutral-800">
              <ChevronLeft className="w-4 h-4 text-amber-500" />
            </div>
            <span>Back to Menu</span>
          </Link>

          <div className="flex items-center gap-2">
            <div className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" /> Cafe Pulse Live
            </div>
          </div>
        </div>

        <div>
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Checkout & Seat Hold
          </h1>
          <p className="text-neutral-400 text-xs sm:text-sm mt-1">
            Review your order, reserve your preferred cafe spot, and set pickup timings.
          </p>
        </div>

        <form onSubmit={handleSubmitOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-neutral-900/70 border border-neutral-800 rounded-2xl p-5 shadow-xl space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-500 uppercase tracking-widest">
                <span className="w-6 h-6 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                  1
                </span>
                Experience Type
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setOrderType("dine-in")}
                  className={`p-4 rounded-xl border text-left transition-all flex items-center justify-between ${
                    orderType === "dine-in"
                      ? "border-amber-500 bg-amber-500/10 text-white shadow-md shadow-amber-500/5"
                      : "border-neutral-800 bg-neutral-950/60 text-neutral-400 hover:border-neutral-700"
                  }`}
                >
                  <div>
                    <p className="font-bold text-sm">Dine-In + Seat Hold</p>
                    <p className="text-[11px] text-neutral-500 mt-0.5">Reserve 20-min spot</p>
                  </div>
                  {orderType === "dine-in" && (
                    <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setOrderType("takeaway")}
                  className={`p-4 rounded-xl border text-left transition-all flex items-center justify-between ${
                    orderType === "takeaway"
                      ? "border-amber-500 bg-amber-500/10 text-white shadow-md shadow-amber-500/5"
                      : "border-neutral-800 bg-neutral-950/60 text-neutral-400 hover:border-neutral-700"
                  }`}
                >
                  <div>
                    <p className="font-bold text-sm">Quick Takeaway</p>
                    <p className="text-[11px] text-neutral-500 mt-0.5">Grab & go counter</p>
                  </div>
                  {orderType === "takeaway" && (
                    <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0" />
                  )}
                </button>
              </div>
            </div>

            {orderType === "dine-in" && (
              <div className="bg-neutral-900/70 border border-neutral-800 rounded-2xl p-5 shadow-xl space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-bold text-amber-500 uppercase tracking-widest">
                    <span className="w-6 h-6 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                      2
                    </span>
                    Select Cafe Zone
                  </div>
                  <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-neutral-800 text-neutral-400 font-semibold">
                    Live Status
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {zonesToDisplay.map((zone, idx) => {
                    const freeSeats = Math.max(1, (zone.total_seats || 10) - (zone.occupied_seats || 4));
                    const isSelected = selectedZone === zone.id || (!selectedZone && idx === 0);
                    const noise = zone.noise_level || (idx % 2 === 0 ? "Quiet & Cozy" : "Moderate");

                    return (
                      <button
                        type="button"
                        key={zone.id || idx}
                        onClick={() => setSelectedZone(zone.id)}
                        className={`p-3.5 rounded-xl border text-left transition-all relative ${
                          isSelected
                            ? "border-amber-500 bg-neutral-950 text-white ring-1 ring-amber-500"
                            : "border-neutral-800 bg-neutral-950/60 text-neutral-300 hover:border-neutral-700"
                        }`}
                      >
                        <div className="flex justify-between items-start mb-1.5">
                          <span className="font-bold text-xs sm:text-sm">{zone.name}</span>
                          <span className="text-[9px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                            {freeSeats} Free
                          </span>
                        </div>
                        <p className="text-[11px] text-neutral-500">
                          Noise: <span className="text-neutral-300 font-medium capitalize">{noise}</span>
                        </p>
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-neutral-800/80">
                  <span className="text-xs font-bold text-neutral-300 flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-amber-500" /> Seats Needed (Max 4):
                  </span>
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setSeatsRequested(num)}
                        className={`w-8 h-8 rounded-lg text-xs font-bold border transition-all ${
                          seatsRequested === num
                            ? "bg-amber-500 text-black border-amber-500 shadow-md shadow-amber-500/20"
                            : "bg-neutral-950 border-neutral-800 text-neutral-400 hover:border-neutral-700"
                        }`}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div className="bg-neutral-900/70 border border-neutral-800 rounded-2xl p-5 shadow-xl space-y-4">
              <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
                <div className="flex items-center gap-2 text-xs font-bold text-amber-500 uppercase tracking-widest">
                  <span className="w-6 h-6 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                    {orderType === "dine-in" ? "3" : "2"}
                  </span>
                  Your Order ({displayedItems.length})
                </div>
                {!usingPreviewItems && cartItems.length > 0 && (
                  <button
                    type="button"
                    onClick={clearCart}
                    className="text-xs text-neutral-500 hover:text-red-400 transition-colors"
                  >
                    Clear All
                  </button>
                )}
              </div>

              <div className="divide-y divide-neutral-800/80">
                {displayedItems.map((item, index) => {
                  const itemImg = item.image || SAMPLE_COFFEE_IMAGES[index % SAMPLE_COFFEE_IMAGES.length];
                  return (
                    <div key={item.id || index} className="py-3.5 flex items-center justify-between gap-3">
                      <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-xl border border-neutral-800 bg-neutral-950 overflow-hidden shrink-0">
                        <img
                          src={itemImg}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-xs sm:text-sm text-neutral-200 truncate">
                          {item.name}
                        </p>
                        <p className="text-[11px] text-neutral-500">
                          Rs. {item.price}
                        </p>
                      </div>

                      <div className="flex items-center border border-neutral-800 rounded-lg overflow-hidden bg-neutral-950">
                        <button
                          type="button"
                          disabled={usingPreviewItems}
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1.5 text-neutral-400 hover:text-white disabled:opacity-40"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 text-xs font-bold text-amber-400">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          disabled={usingPreviewItems}
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1.5 text-neutral-400 hover:text-white disabled:opacity-40"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="text-xs font-bold text-white min-w-[65px] text-right">
                        Rs. {item.price * item.quantity}
                      </span>

                      <button
                        type="button"
                        disabled={usingPreviewItems}
                        onClick={() => removeItem(item.id)}
                        className="text-neutral-600 hover:text-red-400 p-1 disabled:opacity-40"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-neutral-900/70 border border-neutral-800 rounded-2xl p-5 shadow-xl space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-500 uppercase tracking-widest">
                <span className="w-6 h-6 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                  {orderType === "dine-in" ? "4" : "3"}
                </span>
                Customer & Timing Details
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-neutral-400 mb-1">
                    Aapka Naam *
                  </label>
                  <div className="relative">
                    <User className="w-3.5 h-3.5 absolute left-3 top-3 text-neutral-500" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ali Ahmed"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-neutral-400 mb-1">
                    Phone Number *
                  </label>
                  <div className="relative">
                    <Phone className="w-3.5 h-3.5 absolute left-3 top-3 text-neutral-500" />
                    <input
                      type="tel"
                      required
                      placeholder="0300-1234567"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div>
                  <label className="block text-[11px] font-semibold text-neutral-400 mb-1 flex items-center gap-1">
                    <Clock className="w-3 h-3 text-amber-500" /> Pickup Timing
                  </label>
                  <select
                    value={pickupTime}
                    onChange={(e) => setPickupTime(e.target.value)}
                    className="w-full px-3 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-white focus:outline-none focus:border-amber-500"
                  >
                    <option value="10">10 Mins Mein</option>
                    <option value="15">15 Mins Mein</option>
                    <option value="20">20 Mins Mein</option>
                    <option value="30">30 Mins Mein</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-neutral-400 mb-1 flex items-center gap-1">
                    <MessageSquare className="w-3 h-3 text-amber-500" /> Barista Notes
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Extra hot, low sugar..."
                    value={specialNotes}
                    onChange={(e) => setSpecialNotes(e.target.value)}
                    className="w-full px-3 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-5 shadow-2xl sticky top-6 space-y-5">
              <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
                <h2 className="text-sm font-bold text-white uppercase tracking-wider">
                  Payment Summary
                </h2>
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-neutral-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                  <CreditCard className="w-3.5 h-3.5 text-amber-500" /> Payment Option
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("cod")}
                    className={`py-2.5 px-2 rounded-xl border text-[11px] font-bold transition-all ${
                      paymentMethod === "cod"
                        ? "border-amber-500 bg-amber-500/10 text-amber-400"
                        : "border-neutral-800 bg-neutral-950 text-neutral-400 hover:border-neutral-700"
                    }`}
                  >
                    Cash on Delivery
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("counter")}
                    className={`py-2.5 px-2 rounded-xl border text-[11px] font-bold transition-all ${
                      paymentMethod === "counter"
                        ? "border-amber-500 bg-amber-500/10 text-amber-400"
                        : "border-neutral-800 bg-neutral-950 text-neutral-400 hover:border-neutral-700"
                    }`}
                  >
                    Pay at Counter
                  </button>
                </div>
              </div>

              <div className="space-y-2 border-t border-neutral-800 pt-3 text-xs">
                <div className="flex justify-between text-neutral-400">
                  <span>Subtotal</span>
                  <span className="font-semibold text-neutral-200">
                    Rs. {subtotal}
                  </span>
                </div>
                <div className="flex justify-between text-neutral-400">
                  <span>GST / Tax (5%)</span>
                  <span className="font-semibold text-neutral-200">
                    Rs. {tax.toFixed(0)}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-black text-white border-t border-neutral-800 pt-2.5">
                  <span>Grand Total</span>
                  <span className="text-amber-400 text-base">
                    Rs. {grandTotal.toFixed(0)}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-neutral-950 font-black rounded-xl transition-all shadow-lg shadow-amber-500/10 text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Place Order & Hold Seat</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="text-[10px] text-neutral-500 text-center bg-neutral-950/60 p-2.5 rounded-xl border border-neutral-800/80">
                <p className="text-amber-400 font-semibold">
                  Seat 20 minutes ke liye auto-hold ho gi.
                </p>
                <p className="text-neutral-600 mt-0.5">No advance payment required for cash options.</p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function OrderPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-neutral-950 text-white p-10 flex items-center justify-center font-bold">
          Loading Checkout...
        </div>
      }
    >
      <OrderCheckoutContent />
    </Suspense>
  );
}