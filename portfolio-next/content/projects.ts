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
    slug: "ai-chatbot-agent",
    title: "AI Chatbot Agent",
    summary:
      "A conversational AI agent with calculator and web-search tools, built with LangGraph and served through a Streamlit interface.",
    role: "AI Developer",
    year: "2026",
    tech: ["Python", "LangChain", "LangGraph", "Groq", "Streamlit"],
    href: "https://github.com/Safwan-shafiq/Chatbot",
    featured: true,
  },
  {
    slug: "safwan-royale-hotel",
    title: "Safwan Royale Hotel",
    summary:
      "A hotel booking and management web app with room availability, reservations, check-in/check-out, guest records, and reporting dashboards.",
    role: "Web Developer",
    year: "2026",
    tech: ["JavaScript", "HTML", "CSS", "Firebase Firestore", "Chart.js"],
    href: "https://github.com/Safwan-shafiq/Safwan-Royale-Hotel-",
    featured: true,
  },
  {
    slug: "interactive-birthday-experience",
    title: "Interactive Birthday Experience",
    summary:
      "A mobile-first interactive birthday website with photo galleries, films, gifts, music, wishes, and a hold-to-blow candles finale.",
    role: "Web Developer & Designer",
    year: "2026",
    tech: ["HTML", "CSS", "JavaScript"],
    href: "https://github.com/Safwan-shafiq/Abdul-Hayyee",
    featured: true,
  },
  {
    slug: "personal-portfolio",
    title: "Personal Portfolio",
    summary:
      "This portfolio website — a fast, animated Next.js site presenting my AI, automation, and web development work.",
    role: "Developer & Designer",
    year: "2026",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "GSAP"],
    href: "https://github.com/Safwan-shafiq/Safwan-Portfolio",
  },
];
