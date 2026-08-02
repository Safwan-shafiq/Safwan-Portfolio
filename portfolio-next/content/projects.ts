export type Project = {
  slug: string;
  title: string;
  summary: string;
  role: string;
  year: string;
  tech: string[];
  href?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "orbit",
    title: "Orbit",
    summary:
      "A real-time collaboration platform for distributed product teams — live cursors, async review threads, and a version-controlled canvas.",
    role: "Lead Engineer & Designer",
    year: "2025",
    tech: ["Next.js", "TypeScript", "WebSockets", "Postgres"],
    featured: true,
  },
  {
    slug: "ledger",
    title: "Ledger",
    summary:
      "A financial dashboard for indie founders — cash-flow forecasting and multi-currency reporting built on a custom charting engine.",
    role: "Full-Stack Engineer",
    year: "2024",
    tech: ["React", "Node.js", "D3", "Stripe"],
    featured: true,
  },
  {
    slug: "atlas",
    title: "Atlas",
    summary:
      "A component library and design-token pipeline shared across six product teams, with Figma-to-code sync.",
    role: "Design Systems Engineer",
    year: "2024",
    tech: ["TypeScript", "Radix", "Style Dictionary"],
    featured: true,
  },
  {
    slug: "signal",
    title: "Signal",
    summary:
      "A lightweight analytics tool for marketing sites — privacy-first, cookie-less, deployed at the edge.",
    role: "Solo Builder",
    year: "2023",
    tech: ["Next.js", "Edge Functions", "SQLite"],
  },
];
