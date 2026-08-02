"use client";

import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { LinkButton } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { siteConfig } from "@/content/site";

const hasResume = siteConfig.resumeHref !== "#";

export function Contact() {
  return (
    <section id="contact" className="relative py-28 sm:py-36">
      <Container>
        <Reveal className="glass-sheen relative overflow-hidden rounded-[2rem] border border-border bg-paper-raised px-6 py-16 text-center shadow-[var(--shadow-lifted)] sm:px-16 sm:py-24">
          <div
            aria-hidden
            className="animate-float-gentle pointer-events-none absolute inset-0 bg-[radial-gradient(65%_65%_at_50%_0%,var(--color-accent-soft)_0%,transparent_65%)]"
          />

          <span className="relative inline-flex items-center gap-2 font-body text-[13px] font-medium text-ink-faint">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-brand" aria-hidden="true" />
            Contact
          </span>

          <h2 className="relative mx-auto mt-6 max-w-2xl font-display text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Have a project in mind? <span className="highlight-mark">Let&apos;s build it.</span>
          </h2>

          <p className="relative mx-auto mt-5 max-w-md font-body text-base text-muted-foreground">
            {siteConfig.availability}. {siteConfig.location}.
          </p>

          <div className="relative mt-10 flex flex-wrap items-center justify-center gap-4">
            <LinkButton href={`mailto:${siteConfig.email}`} size="lg" magnetic className="group">
              {siteConfig.email}
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </LinkButton>
            <LinkButton
              href={siteConfig.resumeHref}
              target={hasResume ? "_blank" : undefined}
              rel={hasResume ? "noopener noreferrer" : undefined}
              size="lg"
              variant="outline"
              magnetic
            >
              View resume
              {hasResume && <span className="sr-only"> (opens in a new tab)</span>}
            </LinkButton>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
