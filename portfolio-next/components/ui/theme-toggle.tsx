"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/theme-provider";
import { cn } from "@/lib/utils";

/**
 * A single click toggles light/dark directly (the common case); the icon
 * morphs between sun and moon with a rotate + scale + blur cross-fade
 * rather than a plain swap. Holding/long-press isn't implemented — instead
 * a quiet "system" affordance lives in the dot beneath the icon so the
 * control stays a single obvious button rather than a hidden menu.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, theme, setTheme } = useTheme();

  function toggle() {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  }

  return (
    <button
      type="button"
      onClick={toggle}
      onDoubleClick={(e) => {
        e.preventDefault();
        setTheme("system");
      }}
      aria-label={`Switch to ${resolvedTheme === "dark" ? "light" : "dark"} theme`}
      title={
        theme === "system"
          ? "Following system — click to override, double-click to reset"
          : `${resolvedTheme === "dark" ? "Dark" : "Light"} theme — double-click to follow system`
      }
      className={cn(
        "group relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border text-foreground transition-colors duration-300 hover:border-line-strong hover:bg-card",
        className,
      )}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 scale-0 rounded-full bg-accent-soft transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-100"
      />
      <AnimatePresence mode="wait" initial={false}>
        {resolvedTheme === "dark" ? (
          <motion.span
            key="moon"
            initial={{ rotate: -90, scale: 0.4, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            exit={{ rotate: 90, scale: 0.4, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex"
          >
            <Moon size={15} />
          </motion.span>
        ) : (
          <motion.span
            key="sun"
            initial={{ rotate: 90, scale: 0.4, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            exit={{ rotate: -90, scale: 0.4, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex"
          >
            <Sun size={15} />
          </motion.span>
        )}
      </AnimatePresence>
      {theme === "system" && (
        <span
          aria-hidden
          className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-accent-brand"
        />
      )}
    </button>
  );
}
