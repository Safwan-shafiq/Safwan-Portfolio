"use client";

import * as React from "react";

type Theme = "light" | "dark" | "system";
type ResolvedTheme = "light" | "dark";

type ThemeContextValue = {
  /** What the user picked — may be "system" */
  theme: Theme;
  /** What's actually applied to the DOM right now — always light or dark */
  resolvedTheme: ResolvedTheme;
  setTheme: (theme: Theme) => void;
};

const STORAGE_KEY = "portfolio-theme";

const ThemeContext = React.createContext<ThemeContextValue | undefined>(undefined);

/**
 * Inline, blocking script injected into <head> (see app/layout.tsx). Runs
 * before React hydrates and before first paint, so the correct class is
 * already on <html> by the time anything renders — this is what prevents
 * the light-mode flash-of-dark (or vice versa) on load. Kept as a plain
 * string (not a component) because it must execute synchronously as a
 * classic script, not as part of the React tree.
 */
export const themeInitScript = `
(function () {
  try {
    var stored = localStorage.getItem("${STORAGE_KEY}");
    var theme = stored === "light" || stored === "dark" ? stored : "system";
    var resolved =
      theme === "system"
        ? window.matchMedia("(prefers-color-scheme: light)").matches
          ? "light"
          : "dark"
        : theme;
    var root = document.documentElement;
    root.classList.add(resolved);
    root.style.colorScheme = resolved;
    root.dataset.themePref = theme;
  } catch (e) {}
})();
`;

type Snapshot = { theme: Theme; resolvedTheme: ResolvedTheme };

/**
 * Matches the inline script's fallback for the very first server-rendered
 * HTML. React requires getServerSnapshot() to return this exact value so
 * the server render and the client's first (pre-hydration-settled) render
 * agree — no mismatch, no flash.
 */
const SERVER_SNAPSHOT: Snapshot = { theme: "system", resolvedTheme: "dark" };

let cached: Snapshot = SERVER_SNAPSHOT;

/**
 * Reads theme state straight off <html> — the same element the inline
 * head script (and applyTheme, below) writes to — instead of mirroring
 * it into useState from a mount effect. Paired with useSyncExternalStore,
 * this is what lets the provider pick up the *real*, already-applied
 * theme on the client immediately after hydration without ever calling
 * setState inside a useEffect: React calls this once post-hydration to
 * compare against getServerSnapshot() and re-renders on its own if they
 * differ — no manual setState, no react-hooks/set-state-in-effect.
 */
function readSnapshot(): Snapshot {
  if (typeof document === "undefined") return SERVER_SNAPSHOT;
  const root = document.documentElement;
  const theme = (root.dataset.themePref as Theme | undefined) ?? "system";
  const resolvedTheme: ResolvedTheme = root.classList.contains("light") ? "light" : "dark";
  // Reuse the previous object reference when nothing actually changed, so
  // useSyncExternalStore doesn't think the store updated on every read.
  if (cached.theme === theme && cached.resolvedTheme === resolvedTheme) return cached;
  cached = { theme, resolvedTheme };
  return cached;
}

function getServerSnapshot(): Snapshot {
  return SERVER_SNAPSHOT;
}

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function notify() {
  listeners.forEach((listener) => listener());
}

/**
 * Resolves and writes a theme choice to <html>, then notifies every
 * subscribed ThemeProvider instance — the one place DOM mutation
 * happens, used both by setTheme (user action) and by the
 * system-preference listener below (a real external event, not a
 * mount-time initialization).
 */
function applyTheme(theme: Theme) {
  const root = document.documentElement;
  const resolved: ResolvedTheme =
    theme === "system"
      ? window.matchMedia("(prefers-color-scheme: light)").matches
        ? "light"
        : "dark"
      : theme;

  // globals.css defines a transition on every element scoped under
  // html.light/html.dark, so this class swap is what animates the
  // whole page's colors smoothly rather than snapping instantly.
  root.classList.remove("light", "dark");
  root.classList.add(resolved);
  root.style.colorScheme = resolved;
  root.dataset.themePref = theme;
  notify();
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const { theme, resolvedTheme } = React.useSyncExternalStore(
    subscribe,
    readSnapshot,
    getServerSnapshot,
  );

  // Keeps the applied theme in sync with the OS setting while the user's
  // choice is "system" — driven entirely by matchMedia's own change
  // event (a real external event), not by anything running at mount.
  // The listener re-applies to the DOM and calls notify(); it never
  // calls setState directly, so useSyncExternalStore handles re-rendering
  // every subscriber on its own.
  React.useEffect(() => {
    const mql = window.matchMedia("(prefers-color-scheme: light)");
    function handleChange() {
      const stored = localStorage.getItem(STORAGE_KEY);
      const pref: Theme = stored === "light" || stored === "dark" ? stored : "system";
      if (pref === "system") applyTheme("system");
    }
    mql.addEventListener("change", handleChange);
    return () => mql.removeEventListener("change", handleChange);
  }, []);

  const setTheme = React.useCallback((next: Theme) => {
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage unavailable (private mode, etc.) — theme just won't persist.
    }
    applyTheme(next);
  }, []);

  const value = React.useMemo(
    () => ({ theme, resolvedTheme, setTheme }),
    [theme, resolvedTheme, setTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = React.useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within a ThemeProvider");
  return ctx;
}
