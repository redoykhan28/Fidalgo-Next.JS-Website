"use client";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useState } from "react";

export default function Header() {
  const { totalItems } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Menu", href: "/menu" },
    { label: "Shop", href: "/Products" },
    { label: "Blogs", href: "/blogs" },
  ];

  return (
    <div className="bg-[#1A2D1F] text-white sticky top-0 z-50">
      {/* Top Bar — hidden on mobile */}
      <div className="hidden md:flex justify-between items-center px-6 py-2 border-b border-[#bba179] text-xs font-light">
        <div>Monday to Saturday from 10am to 7pm</div>
        <div className="flex items-center gap-3">
          <span>On Whatsapp +12 344 0567899</span>
          <span className="text-[#bba179]">♦</span>
          <span>Our Locations: eight avenue 487, NY</span>
        </div>
      </div>

      {/* Main Header */}
      <div className="flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link href="/" className="text-2xl md:text-3xl font-serif tracking-widest hover:text-[#bba179] transition-colors">
          FIDALGO
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:block">
          <ul className="flex gap-8 text-xs uppercase tracking-wide font-semibold">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="hover:text-[#bba179] transition-colors relative after:block after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-[#bba179] after:transition-all hover:after:w-full"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right: Cart + Hamburger */}
        <div className="flex items-center gap-4">
          <Link
            href="/cart"
            id="cart-icon"
            className="flex items-center gap-2 text-xs uppercase font-semibold tracking-wide hover:text-[#bba179] transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
            </svg>
            <span>
              Cart
              {totalItems > 0 && (
                <span className="ml-1 bg-[#bba179] text-[#1A2D1F] rounded-full w-5 h-5 inline-flex items-center justify-center text-[10px] font-bold">
                  {totalItems}
                </span>
              )}
            </span>
          </Link>

          {/* Hamburger — mobile only */}
          <button
            id="mobile-menu-toggle"
            className="md:hidden flex flex-col gap-1.5 p-1"
            onClick={() => setMobileOpen((p) => !p)}
            aria-label="Toggle menu"
          >
            <span className={`block w-6 h-px bg-[#bba179] transition-all ${mobileOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-4 h-px bg-[#bba179] ml-auto transition-all ${mobileOpen ? "opacity-0" : ""}`} />
            <span className={`block w-6 h-px bg-[#bba179] transition-all ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <nav className="md:hidden border-t border-[#bba179]/30 px-6 py-4 bg-[#16261A]">
          <ul className="flex flex-col gap-4 text-sm uppercase tracking-widest font-semibold">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block py-1 hover:text-[#bba179] transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
