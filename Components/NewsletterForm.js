"use client";
import { useState } from "react";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <p className="text-sm text-[#bba179] font-semibold uppercase tracking-[0.2em]">
        ✓ Thank you for subscribing!
      </p>
    );
  }

  return (
    <form
      id="newsletter-form"
      onSubmit={handleSubmit}
      className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
    >
      <input
        id="newsletter-email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Your email address"
        required
        className="flex-1 bg-transparent border border-white/20 px-5 py-3 text-sm text-white placeholder-white/30 outline-none focus:border-[#bba179] transition-colors"
      />
      <button
        type="submit"
        className="text-[11px] uppercase tracking-[0.3em] bg-[#bba179] text-[#1A2D1F] px-8 py-3 font-bold hover:bg-[#d4b08a] transition-colors shrink-0"
      >
        Subscribe
      </button>
    </form>
  );
}
