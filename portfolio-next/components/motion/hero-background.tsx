"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";

/**
 * Signature hero visual for the "studio light" identity: two large, very
 * soft light fields drift slowly behind the copy, like daylight moving
 * across a room over the course of an hour. A single cursor-reactive
 * highlight adds a light physical response without turning the page into
 * an instrument panel — no grid, no telemetry, no scan lines.
 *
 * Pure background layer: no interactive content lives here, so it's
 * marked aria-hidden and never intercepts pointer events except for the
 * mousemove listener used to drive the cursor highlight.
 */
export function HeroBackground() {
  const reducedMotion = usePrefersReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.3);
  const smoothX = useSpring(mx, { stiffness: 40, damping: 22, mass: 0.6 });
  const smoothY = useSpring(my, { stiffness: 40, damping: 22, mass: 0.6 });
  const glowX = useTransform(smoothX, (v) => `${v * 100}%`);
  const glowY = useTransform(smoothY, (v) => `${v * 100}%`);

  useEffect(() => {
    if (reducedMotion) return;
    const el = containerRef.current;
    if (!el) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    function handleMove(e: MouseEvent) {
      const rect = el!.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      mx.set(Math.min(1, Math.max(0, px)));
      my.set(Math.min(1, Math.max(0, py)));
    }
    function handleEnter() {
      setActive(true);
    }
    function handleLeave() {
      setActive(false);
    }

    el.addEventListener("mousemove", handleMove);
    el.addEventListener("mouseenter", handleEnter);
    el.addEventListener("mouseleave", handleLeave);
    return () => {
      el.removeEventListener("mousemove", handleMove);
      el.removeEventListener("mouseenter", handleEnter);
      el.removeEventListener("mouseleave", handleLeave);
    };
  }, [reducedMotion, mx, my]);

  return (
    <div ref={containerRef} aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* Two large, soft light fields — the accent hue and a warm neutral,
          both heavily diffused so they read as light rather than shape. */}
      <div className="absolute inset-0 [mask-image:radial-gradient(80%_70%_at_50%_10%,black,transparent)]">
        <div
          className={`absolute -left-1/4 -top-1/3 h-[75%] w-[75%] rounded-full bg-[radial-gradient(closest-side,var(--color-accent-brand),transparent)] opacity-[0.09] blur-3xl ${
            reducedMotion ? "" : "animate-drift-a"
          }`}
        />
        <div
          className={`absolute -right-1/4 top-0 h-[60%] w-[60%] rounded-full bg-[radial-gradient(closest-side,var(--color-ink-faint),transparent)] opacity-[0.14] blur-3xl ${
            reducedMotion ? "" : "animate-drift-b"
          }`}
        />
      </div>

      {/* Cursor-reactive highlight — a faint, wide, very soft spotlight
          that eases toward the pointer. Barely perceptible; it should
          feel like the page is aware of you, not like a UI overlay. */}
      {!reducedMotion && (
        <motion.div
          className="absolute inset-0 transition-opacity duration-700"
          style={{
            opacity: active ? 1 : 0,
            background: `radial-gradient(720px circle at ${glowX} ${glowY}, var(--color-accent-soft), transparent 70%)`,
          }}
        />
      )}
    </div>
  );
}
