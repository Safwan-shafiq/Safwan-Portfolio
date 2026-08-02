"use client";

import * as React from "react";

/**
 * Classic "magnetic button" interaction: the element eases toward the
 * cursor within a radius around it, and snaps back once the cursor
 * leaves. Returns a ref to attach and the handlers to spread onto the
 * element — kept as a hook rather than a wrapping component so it can
 * be applied directly to <button>/<a> without an extra DOM node (which
 * would break existing layout/gap assumptions in nav bars, button
 * groups, etc.).
 *
 * Strength is deliberately small (max ~10px pull) — this should read as
 * the element having weight and responding to you, not as it chasing
 * the cursor around the screen.
 */
export function useMagnetic<T extends HTMLElement>(strength = 0.35, max = 10) {
  const ref = React.useRef<T>(null);

  const onMouseMove = React.useCallback(
    (e: React.MouseEvent<T>) => {
      if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const px = e.clientX - (rect.left + rect.width / 2);
      const py = e.clientY - (rect.top + rect.height / 2);
      const x = Math.max(-max, Math.min(max, px * strength));
      const y = Math.max(-max, Math.min(max, py * strength));
      el.style.transform = `translate(${x}px, ${y}px)`;
    },
    [strength, max],
  );

  const onMouseLeave = React.useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "translate(0px, 0px)";
  }, []);

  return { ref, onMouseMove, onMouseLeave };
}
