"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { 
  ShoppingBag, 
  Trash2, 
  Plus, 
  Minus, 
  Clock, 
  User, 
  Phone, 
  MapPin, 
  Coffee, 
  ChevronLeft,
  Sparkles,
  ShieldCheck,
  ArrowRight
} from "lucide-react";
import { useCart } from "@/hooks/UseCart";
import { MOCK_ZONES } from "@/lib/mock-data";

function PremiumCheckoutContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialZone = searchParams.get("zone") || "";

  const { items, updateQuantity, removeItem, clearCart, getTotalPrice } = useCart();

  const [selectedZone, setSelectedZone] = useState<string>(initialZone);
  const [seatsRequested, setSeatsRequested] = useState<number>(1);
  const [orderType, setOrderType] = useState<"dine-in" | "takeaway">("dine-in");
  const [pickupTime, setPickupTime] = useState<string>("15");
  const [customerName, setCustomerName] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");
  const [specialNotes, setSpecialNotes] = useState<string>("");
  const [paymentMethod, setPaymentMethod] = useState<"cod" | "counter">("cod");

  useEffect(() => {
    if (initialZone) {
      setSelectedZone(initialZone);
    } else if (MOCK_ZONES.length > 0) {
      const available = MOCK_ZONES.find((z) => z.total_seats - z.occupied_seats > 0);
      if (available) setSelectedZone(available.id);
    }
  }, [initialZone]);

  const subtotal = getTotalPrice();
  const tax = subtotal * 0.05; 
  const grandTotal = subtotal + tax;

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();

    if (items.length === 0) {
      alert("Aapki cart khali hai! Pehle menu se items add karein.");
      router.push("/menu");
      return;
    }

    if (orderType === "dine-in" && !selectedZone) {
      alert("Barae meharbani cafe ka zone select karein.");
      return;
    }

    const mockOrderId = "ORD-" + Math.floor(100000 + Math.random() * 900000);
    clearCart();
    router.push(`/order/${mockOrderId}`);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-neutral-100 py-12 px-4 sm:px-6 lg:px-8 font-sans selection:bg-amber-500 selection:text-black">
      <div className="max-w-5xl mx-auto space-y-10">
        
        {/* Top Minimalist Header */}
        <div className="flex items-center justify-between border-b border-neutral-800/60 pb-6">
          <Link 
            href="/menu" 
            className="inline-flex items-center gap-2 text-xs font-medium text-neutral-400 hover:text-white transition-colors"
          >
            <div className="p-2 rounded-lg bg-neutral-900 border border-neutral-800">
              <ChevronLeft className="w-4 h-4 text-amber-400" />
            </div>
            <span>Return to Menu</span>
          </Link>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-neutral-900 border border-neutral-800 text-xs text-amber-400 font-semibold">
            <Sparkles className="w-3.5 h-3.5" /> Secure Cafe Checkout
          </div>
        </div>

        {/* Title Section */}
        <div className="space-y-1">
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">Finalize Your Order</h1>
          <p className="text-neutral-400 text-sm">Review items, reserve seating, and schedule your pickup.</p>
        </div>

        {/* Main Grid Layout */}
        <form onSubmit={handleSubmitOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Form Sections */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* 1. Order Experience */}
            <div className="bg-neutral-900/50 border border-neutral-800/80 rounded-2xl p-6 backdrop-blur-sm space-y-4">
              <h2 className="text-xs font-bold uppercase tracking-widest text-neutral-400">1. Experience Type</h2>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setOrderType("dine-in")}
                  className={`p-4 rounded-xl border text-left transition-all ${
                    orderType === "dine-in"
                      ? "border-amber-500 bg-amber-500/10 text-white shadow-lg shadow-amber-500/5"
                      : "border-neutral-800 bg-neutral-950/40 text-neutral-400 hover:border-neutral-700"
                  }`}
                >
                  <p className="font-bold text-sm">Dine-In</p>
                  <p className="text-[11px] text-neutral-500 mt-0.5">20-Min Seat Hold</p>
                </button>

                <button
                  type="button"
                  onClick={() => setOrderType("takeaway")}
                  className={`p-4 rounded-xl border text-left transition-all ${
                    orderType === "takeaway"
                      ? "border-amber-500 bg-amber-500/10 text-white shadow-lg shadow-amber-500/5"
                      : "border-neutral-800 bg-neutral-950/40 text-neutral-400 hover:border-neutral-700"
                  }`}
                >
                  <p className="font-bold text-sm">Takeaway</p>
                  <p className="text-[11px] text-neutral-500 mt-0.5">Quick Counter Pickup</p>
                </button>
              </div>
            </div>

            {/* 2. Zone Selection (If Dine-In) */}
            {orderType === "dine-in" && (
              <div className="bg-neutral-900/50 border border-neutral-800/80 rounded-2xl p-6 backdrop-blur-sm space-y-4 animate-fadeIn">
                <h2 className="text-xs font-bold uppercase tracking-widest text-neutral-400 flex items-center justify-between">
                  <span>2. Select Cafe Zone</span>
                  <span className="text-[10px] text-amber-400 font-normal">Live Availability</span>
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {MOCK_ZONES.map((zone) => {
                    const freeSeats = Math.max(0, zone.total_seats - zone.occupied_seats);
                    const isSelected = selectedZone === zone.id;

                    return (
                      <button
                        type="button"
                        key={zone.id}
                        onClick={() => setSelectedZone(zone.id)}
                        disabled={freeSeats === 0}
                        className={`p-3.5 rounded-xl border text-left transition-all ${
                          isSelected
                            ? "border-amber-500 bg-neutral-950 text-white ring-1 ring-amber-500"
                            : freeSeats > 0
                            ? "border-neutral-800 bg-neutral-950/40 text-neutral-300 hover:border-neutral-700"
                            : "border-neutral-800/30 bg-neutral-950/20 opacity-40 cursor-not-allowed"
                        }`}
                      >
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-bold text-sm">{zone.name}</span>
                          <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${freeSeats > 0 ? "bg-emerald-500/10 text-emerald-400" : "bg-red-500/10 text-red-400"}`}>
                            {freeSeats > 0 ? `${freeSeats} Free` : "Full"}
                          </span>
                        </div>
                        <p className="text-xs text-neutral-500 capitalize">Noise: {zone.noise_level}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 3. Cart Items */}
            <div className="bg-neutral-900/50 border border-neutral-800/80 rounded-2xl p-6 backdrop-blur-sm space-y-4">
              <div className="flex items-center justify-between border-b border-neutral-800/80 pb-3">
                <h2 className="text-xs font-bold uppercase tracking-widest text-neutral-400 flex items-center gap-2">
                  <ShoppingBag className="w-4 h-4 text-amber-500" /> Cart Items ({items.length})
                </h2>
                {items.length > 0 && (
                  <button type="button" onClick={clearCart} className="text-xs text-neutral-500 hover:text-red-400 transition-colors">
                    Clear
                  </button>
                )}
              </div>

              {items.length === 0 ? (
                <div className="py-8 text-center space-y-2">
                  <Coffee className="w-10 h-10 mx-auto text-neutral-600" />
                  <p className="text-sm text-neutral-400">Your cart is empty.</p>
                  <Link href="/menu" className="inline-block text-xs text-amber-400 hover:underline">
                    Browse Menu →
                  </Link>
                </div>
              ) : (
                <div className="divide-y divide-neutral-800/60">
                  {items.map((item) => (
                    <div key={item.id} className="py-3 flex items-center justify-between gap-4">
                      <div>
                        <p className="font-semibold text-sm text-white">{item.name}</p>
                        <p className="text-xs text-neutral-500">Rs. {item.price}</p>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="flex items-center border border-neutral-800 rounded-lg bg-neutral-950">
                          <button type="button" onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-1.5 text-neutral-400 hover:text-white">
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2.5 text-xs font-bold text-amber-400">{item.quantity}</span>
                          <button type="button" onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-1.5 text-neutral-400 hover:text-white">
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <span className="text-sm font-bold w-16 text-right">Rs. {item.price * item.quantity}</span>
                        <button type="button" onClick={() => removeItem(item.id)} className="text-neutral-600 hover:text-red-400 p-1">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* 4. Customer Details */}
            <div className="bg-neutral-900/50 border border-neutral-800/80 rounded-2xl p-6 backdrop-blur-sm space-y-4">
              <h2 className="text-xs font-bold uppercase tracking-widest text-neutral-400">Customer Details</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-neutral-400 mb-1">Name *</label>
                  <div className="relative">
                    <User className="w-4 h-4 absolute left-3.5 top-3 text-neutral-600" />
                    <input
                      type="text"
                      required
                      placeholder="Ali Ahmed"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full pl-10 pr-3.5 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-white focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-neutral-400 mb-1">Phone *</label>
                  <div className="relative">
                    <Phone className="w-4 h-4 absolute left-3.5 top-3 text-neutral-600" />
                    <input
                      type="tel"
                      required
                      placeholder="0300-1234567"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full pl-10 pr-3.5 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-white focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-neutral-400 mb-1">Pickup Time</label>
                  <select
                    value={pickupTime}
                    onChange={(e) => setPickupTime(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-white focus:outline-none focus:border-amber-500"
                  >
                    <option value="10">10 Minutes</option>
                    <option value="15">15 Minutes</option>
                    <option value="20">20 Minutes</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-neutral-400 mb-1">Barista Note</label>
                  <input
                    type="text"
                    placeholder="Less sugar..."
                    value={specialNotes}
                    onChange={(e) => setSpecialNotes(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Sticky Summary Box */}
          <div className="lg:col-span-5">
            <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 sticky top-6 space-y-6 shadow-2xl">
              
              <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">Payment Summary</h3>
                <ShieldCheck className="w-5 h-5 text-emerald-500" />
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-400 uppercase tracking-widest mb-2.5">Payment Method</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("cod")}
                    className={`py-3 px-3 rounded-xl border text-xs font-bold transition-all ${
                      paymentMethod === "cod" ? "border-amber-500 bg-amber-500/10 text-amber-400" : "border-neutral-800 bg-neutral-950 text-neutral-400"
                    }`}
                  >
                    COD
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("counter")}
                    className={`py-3 px-3 rounded-xl border text-xs font-bold transition-all ${
                      paymentMethod === "counter" ? "border-amber-500 bg-amber-500/10 text-amber-400" : "border-neutral-800 bg-neutral-950 text-neutral-400"
                    }`}
                  >
                    At Counter
                  </button>
                </div>
              </div>

              <div className="space-y-3 border-t border-neutral-800 pt-4 text-xs">
                <div className="flex justify-between text-neutral-400">
                  <span>Subtotal</span>
                  <span className="font-semibold text-white">Rs. {subtotal}</span>
                </div>
                <div className="flex justify-between text-neutral-400">
                  <span>Tax (5%)</span>
                  <span className="font-semibold text-white">Rs. {tax.toFixed(0)}</span>
                </div>
                <div className="flex justify-between text-base font-extrabold text-white border-t border-neutral-800 pt-3">
                  <span>Total</span>
                  <span className="text-amber-400 text-lg">Rs. {grandTotal.toFixed(0)}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={items.length === 0}
                className="w-full py-4 bg-amber-500 hover:bg-amber-400 disabled:bg-neutral-800 disabled:text-neutral-600 text-neutral-950 font-black rounded-xl transition-all shadow-lg shadow-amber-500/10 text-sm tracking-wide uppercase flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Place Order & Hold Seat</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <p className="text-[11px] text-neutral-500 text-center">
                ⚡ Seat will be automatically held for 20 minutes.
              </p>

            </div>
          </div>

        </form>

      </div>
    </div>
  );
}

export default function OrderPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-black text-white p-10 flex items-center justify-center">Loading...</div>}>
      <PremiumCheckoutContent />
    </Suspense>
  );
}