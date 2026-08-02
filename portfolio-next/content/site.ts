export const siteConfig = {
  name: "Maya Chen",
  role: "Full-Stack Engineer & Product Designer",
  tagline: "I design and build products end to end — interface, system, and code.",
  description:
    "Portfolio of Maya Chen, a full-stack engineer and product designer working across web, design systems, and motion.",
  url: "https://mayachen.dev",
  email: "hello@mayachen.dev",
  location: "Available worldwide · Remote",
  availability: "Open to select freelance & full-time roles",
  // No resume on file yet — "#" is a safe no-op (scrolls to top, never
  // 404s) rather than a link to a file that doesn't exist. Point this at
  // a real PDF path (e.g. "/resume.pdf") once one is added to /public.
  resumeHref: "#",
  social: [
    { label: "GitHub", href: "https://github.com/mayachen" },
    { label: "LinkedIn", href: "https://linkedin.com/in/mayachen" },
    { label: "X", href: "https://x.com/mayachen" },
    { label: "Read.cv", href: "https://read.cv/mayachen" },
  ],
  nav: [
    { label: "Work", href: "#work" },
    { label: "Approach", href: "#approach" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],
} as const;
