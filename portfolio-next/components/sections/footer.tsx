"use client";

import { ArrowUp } from "lucide-react";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/content/site";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";

export function Footer() {
  const year = new Date().getFullYear();
  const reducedMotion = usePrefersReducedMotion();

  return (
    <footer className="relative border-t border-border py-10">
      <Container className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <span className="font-display text-sm font-semibold text-foreground">
            {siteConfig.name}
          </span>
          <span className="font-body text-xs text-ink-faint">
            © {year}. Built from scratch with Next.js.
          </span>
        </div>

        <nav aria-label="Social links" className="flex flex-wrap gap-x-6 gap-y-2">
          {siteConfig.social.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline font-body text-xs font-medium text-ink-dim transition-colors hover:text-foreground"
            >
              {link.label}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ))}
        </nav>

        <button
          onClick={() =>
            window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" })
          }
          aria-label="Back to top"
          className="flex h-9 w-9 items-center justify-center self-start rounded-full border border-border text-ink-dim transition-all duration-300 hover:-translate-y-0.5 hover:border-line-strong hover:text-foreground hover:shadow-[var(--shadow-soft)] sm:self-auto"
        >
          <ArrowUp size={14} />
        </button>
      </Container>
    </footer>
  );
}
