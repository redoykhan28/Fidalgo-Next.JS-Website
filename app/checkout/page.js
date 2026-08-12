"use client";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import Image from "next/image";
import Link from "next/link";

export default function CheckoutPage() {
  const { cartItems, totalPrice, clearCart } = useCart();
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    notes: "",
  });
  const [errors, setErrors] = useState({});

  const [paymentMethod, setPaymentMethod] = useState("cod");

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.phone.trim()) e.phone = "Phone number is required";
    if (!form.address.trim()) e.address = "Delivery address is required";
    if (!form.city.trim()) e.city = "City is required";
    return e;
  };

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setOrderPlaced(true);
      clearCart();
    }, 1500);
  };

  if (cartItems.length === 0 && !orderPlaced) {
    return (
      <div className="bg-[#1A2D1F] min-h-screen text-white flex flex-col items-center justify-center px-4 text-center">
        <p className="text-xs uppercase tracking-[0.4em] text-[#bba179] mb-6">◊ Checkout ◊</p>
        <h1 className="text-4xl font-normal uppercase tracking-[0.2em] mb-6">Your cart is empty</h1>
        <Link href="/Products" className="text-[11px] uppercase tracking-[0.3em] border border-[#bba179] text-[#bba179] px-10 py-3 hover:bg-[#bba179] hover:text-[#1A2D1F] transition-all">
          Browse Menu
        </Link>
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <div className="bg-[#1A2D1F] min-h-screen text-white flex flex-col items-center justify-center px-4 text-center">
        <div className="mb-8">
          <div className="w-20 h-20 rounded-full border-2 border-[#bba179] flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-[#bba179]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
            </svg>
          </div>
          <p className="text-xs uppercase tracking-[0.4em] text-[#bba179] mb-4">◊ Order Confirmed ◊</p>
          <h1 className="text-4xl md:text-5xl font-normal uppercase tracking-[0.2em] text-white mb-6">
            Thank You!
          </h1>
          <p className="text-sm text-white/60 max-w-md mx-auto leading-loose mb-3">
            Your order has been placed successfully. Our team will contact you shortly to confirm your delivery.
          </p>
          <p className="text-sm text-[#bba179] font-semibold mb-10 uppercase tracking-wider">
            Payment: {paymentMethod === "cod" ? "Cash on Delivery" : "bKash Pending"}
          </p>
          <Link
            href="/"
            id="back-to-home-btn"
            className="inline-block text-[11px] uppercase tracking-[0.3em] border border-[#bba179] text-[#bba179] px-10 py-3 hover:bg-[#bba179] hover:text-[#1A2D1F] transition-all duration-300"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const inputClass = (field) =>
    `w-full bg-transparent border px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition-colors ${
      errors[field]
        ? "border-red-500/60 focus:border-red-400"
        : "border-white/20 focus:border-[#bba179]"
    }`;

  return (
    <div className="bg-[#1A2D1F] min-h-screen text-white">
      {/* Page Header */}
      <div className="border-b border-[#8d7356]/40 py-16 px-6 text-center">
        <p className="text-xs uppercase tracking-[0.4em] text-[#bba179] mb-4">◊ Almost There ◊</p>
        <h1 className="text-4xl md:text-5xl font-normal uppercase tracking-[0.2em]">Checkout</h1>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Delivery Form */}
        <div>
          <h2 className="text-xs uppercase tracking-[0.3em] text-[#bba179] mb-8 pb-4 border-b border-[#8d7356]/30">
            Delivery Information
          </h2>
          <form onSubmit={handleSubmit} className="space-y-5" id="checkout-form">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="text-[10px] uppercase tracking-[0.2em] text-white/40 block mb-2">Full Name *</label>
                <input id="input-name" name="name" value={form.name} onChange={handleChange} placeholder="Your full name" className={inputClass("name")} />
                {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-[0.2em] text-white/40 block mb-2">Phone Number *</label>
                <input id="input-phone" name="phone" value={form.phone} onChange={handleChange} placeholder="+1 234 567 890" className={inputClass("phone")} />
                {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
              </div>
            </div>

            <div>
              <label className="text-[10px] uppercase tracking-[0.2em] text-white/40 block mb-2">Email Address</label>
              <input id="input-email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="your@email.com (optional)" className={inputClass("email")} />
            </div>

            <div>
              <label className="text-[10px] uppercase tracking-[0.2em] text-white/40 block mb-2">Delivery Address *</label>
              <input id="input-address" name="address" value={form.address} onChange={handleChange} placeholder="Street, building, apartment" className={inputClass("address")} />
              {errors.address && <p className="text-red-400 text-xs mt-1">{errors.address}</p>}
            </div>

            <div>
              <label className="text-[10px] uppercase tracking-[0.2em] text-white/40 block mb-2">City *</label>
              <input id="input-city" name="city" value={form.city} onChange={handleChange} placeholder="Your city" className={inputClass("city")} />
              {errors.city && <p className="text-red-400 text-xs mt-1">{errors.city}</p>}
            </div>

            <div>
              <label className="text-[10px] uppercase tracking-[0.2em] text-white/40 block mb-2">Order Notes</label>
              <textarea id="input-notes" name="notes" value={form.notes} onChange={handleChange} rows={3} placeholder="Any special instructions or allergies..." className={`${inputClass("notes")} resize-none`} />
            </div>

            {/* Payment Method */}
            <div className="border border-[#8d7356]/40 p-5 bg-[#16261A] space-y-4">
              <h3 className="text-[10px] uppercase tracking-[0.3em] text-[#bba179] mb-4 border-b border-[#8d7356]/30 pb-2">Payment Method</h3>
              
              <label className="flex items-center gap-3 cursor-pointer group">
                <input 
                  type="radio" 
                  name="paymentMethod" 
                  value="cod"
                  checked={paymentMethod === "cod"}
                  onChange={() => setPaymentMethod("cod")}
                  className="hidden"
                />
                <div className="w-4 h-4 rounded-full border-2 border-[#bba179] flex items-center justify-center shrink-0">
                  {paymentMethod === "cod" && <div className="w-2 h-2 rounded-full bg-[#bba179]" />}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white group-hover:text-[#bba179] transition-colors">Cash on Delivery</p>
                  <p className="text-xs text-white/40 mt-0.5">Pay when your order arrives at your door</p>
                </div>
              </label>

              <label className="flex items-center gap-3 cursor-pointer group">
                <input 
                  type="radio" 
                  name="paymentMethod" 
                  value="bkash"
                  checked={paymentMethod === "bkash"}
                  onChange={() => setPaymentMethod("bkash")}
                  className="hidden"
                />
                <div className="w-4 h-4 rounded-full border-2 border-[#bba179] flex items-center justify-center shrink-0">
                  {paymentMethod === "bkash" && <div className="w-2 h-2 rounded-full bg-[#bba179]" />}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white group-hover:text-[#e1136f] transition-colors">bKash Payment</p>
                  <p className="text-xs text-white/40 mt-0.5">Pay securely via bKash API (Placeholder)</p>
                </div>
              </label>

              {paymentMethod === "bkash" && (
                <div className="mt-4 p-4 border border-[#e1136f]/30 bg-[#e1136f]/5 rounded-sm">
                  <p className="text-xs text-white/80 mb-3 leading-relaxed">
                    Please send <strong className="text-white">${totalPrice.toFixed(2)}</strong> to our bKash Merchant Number: <strong className="text-[#e1136f]">01712-345678</strong>.
                    <br/>After payment, enter your bKash number and Transaction ID below.
                  </p>
                  <div className="space-y-3">
                    <input 
                      type="text" 
                      placeholder="Your bKash Number (e.g. 018...)" 
                      className="w-full bg-[#1A2D1F] border border-white/10 px-3 py-2 text-xs text-white placeholder-white/30 outline-none focus:border-[#e1136f] transition-colors"
                    />
                    <input 
                      type="text" 
                      placeholder="Transaction ID (TrxID)" 
                      className="w-full bg-[#1A2D1F] border border-white/10 px-3 py-2 text-xs text-white placeholder-white/30 outline-none focus:border-[#e1136f] transition-colors"
                    />
                  </div>
                  <p className="text-[9px] text-[#e1136f]/70 mt-3 uppercase tracking-wider">* This is a placeholder UI. Real API integration handles this automatically.</p>
                </div>
              )}
            </div>

            <button
              id="place-order-btn"
              type="submit"
              disabled={loading}
              className={`w-full py-4 text-[11px] uppercase tracking-[0.3em] font-bold disabled:opacity-60 transition-all duration-300 mt-4 ${
                paymentMethod === "bkash"
                  ? "bg-[#e1136f] text-white hover:bg-[#b50f59]"
                  : "bg-[#bba179] text-[#1A2D1F] hover:bg-[#d4b08a]"
              }`}
            >
              {loading ? "Processing..." : `Place Order — ${paymentMethod === "cod" ? "Cash on Delivery" : "Pay with bKash"}`}
            </button>
          </form>
        </div>

        {/* Order Review */}
        <div>
          <h2 className="text-xs uppercase tracking-[0.3em] text-[#bba179] mb-8 pb-4 border-b border-[#8d7356]/30">
            Order Review
          </h2>

          <div className="space-y-4 mb-8">
            {cartItems.map((item) => (
              <div key={item.id} className="flex items-center gap-4 py-3 border-b border-white/10">
                <div className="relative w-16 h-16 shrink-0 overflow-hidden bg-[#16261A]">
                  <Image src={item.image} alt={item.title} fill className="object-cover" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-white uppercase tracking-wide">{item.title}</p>
                  <p className="text-xs text-white/40">Qty: {item.quantity}</p>
                </div>
                <p className="text-sm text-white font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
              </div>
            ))}
          </div>

          <div className="border border-[#8d7356]/40 p-6 bg-[#16261A]">
            <div className="space-y-3 mb-4">
              <div className="flex justify-between text-sm text-white/60">
                <span>Subtotal</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm text-white/60">
                <span>Delivery</span>
                <span>TBD</span>
              </div>
            </div>
            <div className="flex justify-between text-base font-semibold text-white border-t border-white/10 pt-4">
              <span className="text-xs uppercase tracking-wider">Total</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
