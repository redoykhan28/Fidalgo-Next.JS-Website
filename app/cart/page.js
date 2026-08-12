"use client";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { cartItems, removeFromCart, updateQuantity, totalPrice } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="bg-[#1A2D1F] min-h-screen text-white flex flex-col items-center justify-center px-4 text-center">
        <p className="text-xs uppercase tracking-[0.4em] text-[#bba179] mb-6">◊ Your Cart ◊</p>
        <h1 className="text-4xl md:text-5xl font-normal uppercase tracking-[0.2em] mb-6">
          Cart is Empty
        </h1>
        <p className="text-sm text-white/50 max-w-sm mb-10 leading-loose">
          You haven&apos;t added anything yet. Browse our menu and discover something delightful.
        </p>
        <Link
          href="/Products"
          id="browse-products-btn"
          className="text-[11px] uppercase tracking-[0.3em] border border-[#bba179] text-[#bba179] px-10 py-3 hover:bg-[#bba179] hover:text-[#1A2D1F] transition-all duration-300"
        >
          Browse Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#1A2D1F] min-h-screen text-white">
      {/* Page Header */}
      <div className="border-b border-[#8d7356]/40 py-16 px-6 text-center">
        <p className="text-xs uppercase tracking-[0.4em] text-[#bba179] mb-4">◊ Review Order ◊</p>
        <h1 className="text-4xl md:text-5xl font-normal uppercase tracking-[0.2em]">
          Your Cart
        </h1>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-0">
          {/* Table Header */}
          <div className="hidden sm:grid grid-cols-12 text-[10px] uppercase tracking-[0.2em] text-white/40 pb-4 border-b border-white/10">
            <span className="col-span-6">Product</span>
            <span className="col-span-2 text-center">Price</span>
            <span className="col-span-2 text-center">Qty</span>
            <span className="col-span-2 text-right">Subtotal</span>
          </div>

          {cartItems.map((item) => (
            <div key={item.id} className="grid grid-cols-1 sm:grid-cols-12 items-center gap-4 py-6 border-b border-white/10">
              {/* Image + Name */}
              <div className="sm:col-span-6 flex items-center gap-4">
                <div className="relative w-20 h-20 shrink-0 overflow-hidden bg-[#16261A]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#bba179] mt-1">{item.category}</p>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-[10px] uppercase tracking-wider text-white/30 hover:text-red-400 mt-2 transition-colors"
                  >
                    Remove
                  </button>
                </div>
              </div>

              {/* Price */}
              <div className="sm:col-span-2 text-sm text-white/60 sm:text-center">
                ${item.price.toFixed(2)}
              </div>

              {/* Quantity */}
              <div className="sm:col-span-2 flex items-center gap-2 sm:justify-center">
                <button
                  onClick={() => updateQuantity(item.id, -1)}
                  className="w-7 h-7 border border-[#8d7356]/60 text-[#bba179] hover:bg-[#bba179] hover:text-[#1A2D1F] transition-all flex items-center justify-center text-sm"
                >
                  −
                </button>
                <span className="text-sm w-6 text-center">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.id, 1)}
                  className="w-7 h-7 border border-[#8d7356]/60 text-[#bba179] hover:bg-[#bba179] hover:text-[#1A2D1F] transition-all flex items-center justify-center text-sm"
                >
                  +
                </button>
              </div>

              {/* Subtotal */}
              <div className="sm:col-span-2 text-sm font-semibold text-white sm:text-right">
                ${(item.price * item.quantity).toFixed(2)}
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="border border-[#8d7356]/40 p-6 sticky top-24">
            <h2 className="text-xs uppercase tracking-[0.3em] text-[#bba179] mb-6 pb-4 border-b border-[#8d7356]/30">
              Order Summary
            </h2>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm text-white/60">
                <span>Subtotal</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm text-white/60">
                <span>Delivery</span>
                <span className="text-[#bba179]">Cash on Delivery</span>
              </div>
              <div className="flex justify-between text-sm text-white/40 text-xs">
                <span>Delivery Fee</span>
                <span>Calculated at checkout</span>
              </div>
            </div>

            <div className="flex justify-between text-base font-semibold text-white border-t border-white/10 pt-4 mb-8">
              <span className="uppercase tracking-wider text-xs">Total</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>

            <Link
              href="/checkout"
              id="proceed-checkout-btn"
              className="block w-full text-center py-3.5 text-[11px] uppercase tracking-[0.3em] bg-[#bba179] text-[#1A2D1F] font-bold hover:bg-[#d4b08a] transition-colors duration-300 mb-4"
            >
              Proceed to Checkout
            </Link>

            <Link
              href="/Products"
              className="block w-full text-center py-3 text-[11px] uppercase tracking-[0.3em] border border-white/20 text-white/50 hover:border-[#bba179] hover:text-[#bba179] transition-all duration-300"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
