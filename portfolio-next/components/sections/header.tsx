"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useMotionValueEvent,
} from "framer-motion";
import { Container } from "@/components/ui/container";
import { LinkButton } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { siteConfig } from "@/content/site";
import { cn } from "@/lib/utils";
import { useMediaQuery, usePrefersReducedMotion } from "@/hooks/use-media-query";

export function Header() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [elevated, setElevated] = useState(false);
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const reducedMotion = usePrefersReducedMotion();
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  // Hide the header on downward scroll past the hero, reveal it again on
  // any upward scroll — keeps it out of the way while reading, but never
  // more than one scroll gesture away. Disabled while the mobile menu is
  // open so it can't slide away mid-navigation.
  useMotionValueEvent(scrollY, "change", (current) => {
    setElevated(current > 8);
    if (open) return;
    const previous = scrollY.getPrevious() ?? 0;
    const delta = current - previous;
    if (current < 96) {
      setHidden(false);
    } else if (delta > 4) {
      setHidden(true);
    } else if (delta < -4) {
      setHidden(false);
    }
  });

  // The mobile menu should never be hidden behind a scrolled-away header —
  // rather than syncing `hidden` back to false in an effect whenever `open`
  // flips true (a render-cycle-late fix that also trips the
  // react-hooks/set-state-in-effect rule), derive the value the header
  // actually animates to directly from both pieces of state. `hidden`
  // still only tracks scroll direction; visibility is computed here.
  const isHeaderHidden = hidden && !open;

  return (
    <motion.header
      animate={{ y: isHeaderHidden && !reducedMotion ? "-100%" : "0%" }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b bg-background/80 backdrop-blur-md transition-colors duration-500",
        elevated ? "border-border" : "border-transparent",
      )}
    >
      <Container className="flex h-20 items-center justify-between">
        <a
          href="#"
          className="font-display text-base font-semibold tracking-tight text-foreground transition-colors hover:text-accent-brand"
        >
          {siteConfig.name}
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-9 md:flex">
          {siteConfig.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="link-underline font-body text-[13px] font-medium text-ink-dim transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />
          <LinkButton href="#contact" size="sm" variant="primary">
            Get in touch
          </LinkButton>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-line-strong"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {open && !isDesktop && (
          <motion.div
            id="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className={cn("overflow-hidden border-b border-border bg-background md:hidden")}
          >
            <Container as="nav" aria-label="Mobile" className="flex flex-col gap-1 py-4">
              {siteConfig.nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-3 font-body text-sm font-medium text-ink-dim transition-colors hover:bg-paper-sunken hover:text-foreground"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-full bg-foreground px-4 py-3 text-center font-medium text-background"
              >
                Get in touch
              </a>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        style={{ scaleX: progress }}
        className="absolute inset-x-0 bottom-0 h-px origin-left bg-accent-brand"
      />
    </motion.header>
  );
}
