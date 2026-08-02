"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * Reads a media query through useSyncExternalStore rather than the
 * classic "useState + useEffect that calls setState once on mount"
 * pattern — that mount-time call is exactly what
 * react-hooks/set-state-in-effect flags, since it's really initial
 * state being computed after the fact instead of derived directly.
 * getServerSnapshot returns false (matching the old default state) so
 * server render and the client's first render still agree; React syncs
 * to the real value on its own immediately after hydration.
 */
export function useMediaQuery(query: string) {
  const subscribe = useCallback(
    (callback: () => void) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", callback);
      return () => mql.removeEventListener("change", callback);
    },
    [query],
  );

  const getSnapshot = useCallback(() => window.matchMedia(query).matches, [query]);
  const getServerSnapshot = useCallback(() => false, []);

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function usePrefersReducedMotion() {
  return useMediaQuery("(prefers-reduced-motion: reduce)");
}
