"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, RevealGroup, fadeUp } from "@/components/motion/reveal";
import { bio, skills, timeline } from "@/content/about";

export function About() {
  return (
    <section id="about" className="relative py-28 sm:py-36">
      <Container>
        <Reveal>
          <SectionHeading index="About" title="A bit about me" />
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-16 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div className="flex flex-col gap-14">
            <Reveal className="flex flex-col gap-5" delay={0.05}>
              {bio.map((paragraph, i) => (
                <p
                  key={i}
                  className="max-w-2xl font-body text-base leading-relaxed text-muted-foreground sm:text-lg"
                >
                  {paragraph}
                </p>
              ))}
            </Reveal>

            <div className="flex flex-col gap-4">
              <span className="font-body text-[13px] font-medium text-ink-faint">
                Toolkit
              </span>
              <RevealGroup className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <motion.span
                    key={skill}
                    variants={fadeUp}
                    className="rounded-full border border-border bg-paper-raised px-4 py-2 font-body text-xs text-ink-dim transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-line-strong hover:text-foreground hover:shadow-[var(--shadow-soft)]"
                  >
                    {skill}
                  </motion.span>
                ))}
              </RevealGroup>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <Reveal
              delay={0.1}
              className="lift-on-hover glass-sheen relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-border bg-paper-sunken shadow-[var(--shadow-soft)]"
            >
              <div
                aria-hidden
                className="animate-float-gentle absolute inset-0 bg-[radial-gradient(110%_90%_at_20%_0%,var(--color-accent-soft)_0%,transparent_60%)]"
              />
            </Reveal>

            <RevealGroup className="flex flex-col divide-y divide-border border-y border-border">
              {timeline.map((item) => (
                <motion.div
                  key={item.year}
                  variants={fadeUp}
                  className="flex items-baseline justify-between gap-4 py-4"
                >
                  <div className="flex flex-col gap-0.5">
                    <span className="font-body text-sm text-foreground">{item.role}</span>
                    <span className="font-body text-xs text-ink-faint">{item.org}</span>
                  </div>
                  <span className="whitespace-nowrap font-body text-[11px] text-ink-faint">
                    {item.year}
                  </span>
                </motion.div>
              ))}
            </RevealGroup>
          </div>
        </div>
      </Container>
    </section>
  );
}
