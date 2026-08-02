"use client";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, RevealGroup, fadeUp } from "@/components/motion/reveal";
import { approachSteps } from "@/content/about";
import { motion } from "framer-motion";

export function Approach() {
  return (
    <section id="approach" className="relative py-28 sm:py-36">
      <Container>
        <Reveal>
          <SectionHeading
            index="Approach"
            title="How I work"
            description="A consistent process, adapted to the size and shape of the problem."
          />
        </Reveal>

        <RevealGroup className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {approachSteps.map((step) => (
            <motion.div
              key={step.index}
              variants={fadeUp}
              className="lift-on-hover group flex flex-col gap-4 rounded-2xl border border-border bg-paper-raised p-8 shadow-[var(--shadow-soft)] sm:p-10"
            >
              <span className="font-display text-sm font-semibold text-accent-brand">
                {step.index}
              </span>
              <h3 className="font-display text-xl font-semibold tracking-tight text-foreground">
                {step.title}
              </h3>
              <p className="max-w-sm font-body text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </motion.div>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
