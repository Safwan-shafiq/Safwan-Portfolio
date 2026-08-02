"use client";

import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";
import { Reveal, RevealGroup, fadeUp } from "@/components/motion/reveal";
import { projects, type Project } from "@/content/projects";

const uniqueTech = Array.from(new Set(projects.flatMap((p) => p.tech)));

export function Work() {
  return (
    <section id="work" className="relative py-28 sm:py-36">
      <Container>
        <Reveal>
          <SectionHeading
            index="Work"
            title="Selected projects"
            description="A handful of products I've designed, built, and shipped end to end."
          />
        </Reveal>

        <RevealGroup className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </RevealGroup>

        <Reveal className="mt-16 overflow-hidden border-y border-border py-6" delay={0.1}>
          <div aria-hidden="true" className="flex w-max animate-[marquee_28s_linear_infinite] gap-10">
            {[...uniqueTech, ...uniqueTech].map((tech, i) => (
              <span
                key={`${tech}-${i}`}
                className="font-body text-sm text-ink-faint"
              >
                {tech}
              </span>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const cardRef = useRef<HTMLAnchorElement>(null);

  // Cursor-tracked highlight position via CSS custom properties — direct
  // style writes on mousemove rather than React state, so hovering
  // doesn't trigger a re-render. No-ops on touch devices, where there's
  // no cursor to justify the effect.
  function handleMouseMove(e: React.MouseEvent<HTMLAnchorElement>) {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    cardRef.current?.style.setProperty("--mx", `${px}px`);
    cardRef.current?.style.setProperty("--my", `${py}px`);
  }

  return (
    <motion.a
      ref={cardRef}
      href={project.href ?? "#"}
      target={project.href ? "_blank" : undefined}
      rel={project.href ? "noopener noreferrer" : undefined}
      variants={fadeUp}
      onMouseMove={handleMouseMove}
      className="lift-on-hover glass-sheen group relative flex flex-col gap-6 overflow-hidden rounded-2xl border border-border bg-paper-raised p-8 shadow-[var(--shadow-soft)] sm:p-10"
      style={{ "--mx": "15%", "--my": "0%" } as React.CSSProperties}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(480px circle at var(--mx) var(--my), var(--color-accent-brand) 0%, transparent 60%)",
          opacity: 0.06,
        }}
      />

      <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-xl bg-paper-sunken">
        <span className="relative font-display text-6xl font-semibold text-ink-faint/40 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 sm:text-7xl">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="relative flex items-start justify-between gap-4">
        <span className="font-body text-xs text-ink-faint">
          {project.year} · {project.role}
        </span>
        <ArrowUpRight
          size={18}
          className="shrink-0 text-ink-faint transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-accent-brand"
        />
      </div>

      <div className="relative flex flex-col gap-3">
        <h3 className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          {project.title}
          {project.href && <span className="sr-only"> (opens in a new tab)</span>}
        </h3>
        <p className="max-w-md font-body text-sm leading-relaxed text-muted-foreground">
          {project.summary}
        </p>
      </div>

      <div className="relative flex flex-wrap items-center gap-2">
        {project.tech.map((tech) => (
          <Badge key={tech}>{tech}</Badge>
        ))}
      </div>
    </motion.a>
  );
}
