"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { LinkButton } from "@/components/ui/button";
import { HeroBackground } from "@/components/motion/hero-background";
import { siteConfig } from "@/content/site";
import { fadeUp, stagger, easeOut } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";

export function Hero() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion || !headingRef.current) return;

    const chars = headingRef.current.querySelectorAll<HTMLElement>("[data-char]");
    let ctx: { revert: () => void } | undefined;
    let cancelled = false;

    // Safety net: the CSS in globals.css hides [data-char] the moment
    // motion is allowed, on the assumption GSAP will immediately take
    // over and reveal it. If that chunk is slow (poor connection) or
    // fails to load at all, this guarantees the headline still becomes
    // visible instead of staying permanently blank — content should
    // never depend on JS succeeding to exist.
    const fallback = window.setTimeout(() => {
      chars.forEach((char) => {
        char.style.opacity = "1";
        char.style.transform = "none";
      });
    }, 1500);

    (async () => {
      try {
        const { gsap } = await import("@/lib/gsap");
        if (cancelled || !headingRef.current) return;
        window.clearTimeout(fallback);

        ctx = gsap.context(() => {
          gsap.set(chars, { yPercent: 110, opacity: 0 });
          gsap.to(chars, {
            yPercent: 0,
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
            stagger: 0.018,
            delay: 0.1,
          });
        }, headingRef);
      } catch {
        chars.forEach((char) => {
          char.style.opacity = "1";
          char.style.transform = "none";
        });
      }
    })();

    return () => {
      cancelled = true;
      window.clearTimeout(fallback);
      ctx?.revert();
    };
  }, [reducedMotion]);

  const line1 = "Full-Stack Engineer";
  const line2 = "& Product Designer";

  return (
    <section className="relative flex min-h-screen flex-col justify-center overflow-hidden pt-24">
      <HeroBackground />

      <Container>
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger(0.1, 0.05)}
          className="flex flex-col gap-9"
        >
          <motion.span
            variants={fadeUp}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-paper-raised/70 px-3.5 py-1.5 font-body text-[13px] font-medium text-ink-dim backdrop-blur-sm"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-brand opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent-brand" />
            </span>
            {siteConfig.availability}
          </motion.span>

          <h1
            ref={headingRef}
            aria-label={`${line1} ${line2}`}
            className="max-w-4xl font-display text-5xl font-semibold leading-[1.03] tracking-tight text-foreground sm:text-6xl md:text-7xl lg:text-[6.5rem]"
          >
            <span aria-hidden="true">
              <SplitLine text={line1} />
              <span className="highlight-mark block">
                <SplitLine text={line2} />
              </span>
            </span>
          </h1>

          <motion.p
            variants={fadeUp}
            className="max-w-lg font-body text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            {siteConfig.tagline}
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-4 pt-2">
            <LinkButton href="#work" size="lg" magnetic className="group">
              View work
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </LinkButton>
            <LinkButton href="#contact" size="lg" variant="outline" magnetic>
              Start a project
            </LinkButton>
          </motion.div>
        </motion.div>
      </Container>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8, ease: easeOut }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <a
          href="#work"
          className="flex flex-col items-center gap-2 text-ink-faint transition-colors hover:text-ink-dim"
        >
          <span className="font-body text-[11px] font-medium">Scroll</span>
          <ArrowDown size={14} className="animate-bounce" />
        </a>
      </motion.div>
    </section>
  );
}

function SplitLine({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <span className="block overflow-hidden">
      {words.map((word, wi) => (
        // Each word is its own non-wrapping unit (so its letters never
        // split mid-word), but a real, breakable space sits *between*
        // word spans in the DOM — that's the one thing the previous
        // version removed (via a non-breaking space), which left the
        // whole line with no legal line-break point at all on narrow
        // viewports.
        <span key={wi} className="inline-block whitespace-nowrap">
          {word.split("").map((char, ci) => (
            <span
              key={`${wi}-${ci}`}
              data-char
              className="inline-block will-change-transform"
            >
              {char}
            </span>
          ))}
          {wi < words.length - 1 ? " " : ""}
        </span>
      ))}
    </span>
  );
}
