# Safwan Portfolio

A personal portfolio website built with Next.js to present work in Artificial Intelligence, Agentic AI, automation, and web development.

## Overview

This repository contains a single-page portfolio site. The application code lives in [`portfolio-next/`](./portfolio-next) and is built with the Next.js App Router, TypeScript, and Tailwind CSS v4. Page content (site identity, projects, about/bio) is kept in typed content files under `portfolio-next/content/`, separate from the section components that render it, so updating the site's copy does not require touching component code.

> **Status note:** The site's structure and sections are complete, but the content currently in `portfolio-next/content/` is still sample/placeholder content (see [Status & limitations](#status--limitations)). It has not yet been personalised with real projects, links, or a resume.

## Features / sections

Verified from the codebase and `portfolio-next/FINAL_REPORT.md`:

- **Single-page layout** with anchored sections: Work (`#work`), Approach (`#approach`), About (`#about`), and Contact (`#contact`), plus a skip link to `#main-content`.
- **Hero section** with an animated headline (GSAP, with a fallback so the headline cannot stay invisible if animation fails to load) and a word-wrap fix for narrow screens.
- **Project cards** driven by `portfolio-next/content/projects.ts`; cards without a real project link safely render without a misleading link.
- **About section** with bio/timeline/skills from `portfolio-next/content/about.ts` and an abstract portrait panel (gradient + noise + corner brackets).
- **Contact section** with a resume button that only opens a new tab when a real resume link is configured.
- **Footer** with a reduced-motion-aware "Back to top" control.
- **Theme support** via `components/theme-provider.tsx`, with design tokens defined in `app/globals.css` (Tailwind CSS v4 CSS-first configuration, including shadcn/ui semantic tokens).
- **Motion system**: Framer Motion and GSAP (`ScrollTrigger` registration centralised in `lib/gsap.ts`), shared motion helpers in `lib/motion.ts`, motion components in `components/motion/`, and hooks for magnetic hover effects (`hooks/use-magnetic.ts`) and media queries (`hooks/use-media-query.ts`).
- **Accessibility touches**: skip link, `prefers-reduced-motion` handling, and responsive layout verified in the final pass at widths from 320px to 1440px with no horizontal overflow (per `FINAL_REPORT.md`).
- **SEO/metadata**: page metadata (including Twitter card fields) derived from a single source of truth in `content/site.ts`.
- **Self-hosted fonts**: Space Grotesk (display), Inter (body), and JetBrains Mono (annotation), loaded via `next/font/local`.

## Tech stack

From `portfolio-next/package.json`:

- **Framework:** Next.js 15.5 (App Router), React 19
- **Language:** TypeScript 5 (strict mode)
- **Styling:** Tailwind CSS v4 (via `@tailwindcss/postcss`), `tw-animate-css`, shadcn/ui configuration (`components.json`, `lib/utils.ts` `cn()` helper)
- **Animation:** Framer Motion 12, GSAP 3
- **Icons:** Lucide (`lucide-react`)
- **Utilities:** `clsx`, `tailwind-merge`, `class-variance-authority`
- **Tooling:** ESLint 9 with `eslint-config-next`, PostCSS

`next.config.ts` disables the `X-Powered-By` header (`poweredByHeader: false`) and enables React Strict Mode.

## Project structure

```text
Safwan-Portfolio/
├── README.md                  # This file (repository root)
└── portfolio-next/            # The Next.js application
    ├── app/                   # App Router: layout, page, globals.css, fonts
    ├── components/
    │   ├── sections/          # Page sections (hero, work, approach, about, contact, footer)
    │   ├── motion/            # Animation components
    │   ├── ui/                # UI primitives
    │   └── theme-provider.tsx # Theme context/provider
    ├── content/
    │   ├── site.ts            # Site identity: name, email, URL, socials, resume link
    │   ├── projects.ts        # Project cards data
    │   └── about.ts           # Bio, timeline, skills
    ├── hooks/
    │   ├── use-magnetic.ts    # Magnetic hover effect hook
    │   └── use-media-query.ts # Media query hook
    ├── lib/
    │   ├── gsap.ts            # GSAP + ScrollTrigger setup (SSR-guarded)
    │   ├── motion.ts          # Shared motion variants/helpers
    │   └── utils.ts           # cn() class-name helper
    ├── FINAL_REPORT.md        # Final-pass verification report and launch checklist
    ├── next.config.ts
    ├── package.json
    └── tsconfig.json
```

## Getting started

Prerequisites: Node.js and npm.

```bash
git clone https://github.com/Safwan-shafiq/Safwan-Portfolio.git
cd Safwan-Portfolio/portfolio-next
npm install
npm run dev
```

Then open <http://localhost:3000> in your browser.

### Available scripts

From `portfolio-next/package.json`:

| Command         | What it does                        |
| --------------- | ----------------------------------- |
| `npm run dev`   | Start the Next.js dev server        |
| `npm run build` | Create a production build           |
| `npm start`     | Serve the production build          |
| `npm run lint`  | Run ESLint                          |

Per `FINAL_REPORT.md`, the production build is fully static (the homepage is prerendered), and `tsc --noEmit`, `eslint .`, and `next build` were all clean in the final verification pass.

## Environment variables

None. No `.env` files are present in the repository, and no environment variables are required to run or build the site as currently committed.

## Customisation / usage

All personal content is edited in three files — no component changes needed:

1. **`portfolio-next/content/site.ts`** — name, email, site URL, social handles, and `resumeHref`.
2. **`portfolio-next/content/projects.ts`** — the project cards, including real `href` links for each project.
3. **`portfolio-next/content/about.ts`** — bio, timeline, and skills.

Design tokens (colours, fonts) live in `portfolio-next/app/globals.css` and the font setup in `app/fonts.ts`.

## Deployment

No live deployment URL is evidenced in the repository yet.

Because the build output is fully static, the site can be deployed to any static/Next.js host (for example Vercel or Netlify) with `portfolio-next/` set as the root directory.

## Status & limitations

Honest current state, based on `portfolio-next/FINAL_REPORT.md` and the committed files:

- ✅ Homepage structure, sections, animations, and responsive behaviour are complete and were verified (type-check, lint, production build, multi-breakpoint checks).
- ⚠️ **Content is still sample content.** `content/site.ts` contains a sample persona, `content/projects.ts` contains four sample projects without real links, and `content/about.ts` contains sample bio/timeline/skills. These must be replaced with real information before launch.
- ⚠️ **No resume yet.** `resumeHref` is still `"#"` and there is no `public/` directory; add a resume PDF (e.g. `public/resume.pdf`) and point `resumeHref` at it.
- ⚠️ **Default brand assets.** `app/favicon.ico` and the Open Graph image are framework defaults.
- ⚠️ **No screenshots** are committed in the repository yet.
- ⚠️ **No `.gitignore` or `LICENSE`** file is present at the repository root or in `portfolio-next/`. Adding a standard Next.js `.gitignore` is recommended before further commits (to avoid committing `node_modules/` or `.next/`).
- ⚠️ `portfolio-next/README.md` is stale — it still describes "Phase 0: Scaffold / No section UI yet", which no longer matches the finished homepage. It should be updated or removed in favour of this root README.

## Author

**Muhammad Safwan Shafique** — BS Artificial Intelligence student at UMT Lahore and Agentic AI developer building practical AI agents, chatbots, automation workflows, and web applications.

- GitHub: [https://github.com/Safwan-shafiq](https://github.com/Safwan-shafiq)
