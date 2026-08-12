"use client";
import { ReactLenis } from 'lenis/react';

export default function SmoothScroll({ children }) {
  return (
    <ReactLenis root options={{ lerp: 0.05, wheelMultiplier: 0.85, smoothWheel: true, normalizeWheel: true }}>
      {children}
    </ReactLenis>
  );
}
