# Portfolio — Phase 0: Scaffold

Next.js 15 (App Router) + TypeScript + Tailwind CSS v4 + shadcn/ui
configuration. No section UI yet — see PROJECT_PLAN_V2.md for the full
spec and roadmap.

## Run it

```bash
npm install
npm run dev
```

## What's configured in this phase

- **Next.js 15.5, App Router, React 19, TypeScript** — strict mode on.
- **Tailwind CSS v4** (CSS-first config) — design tokens live in
  `app/globals.css`, not a `tailwind.config.ts` (v4's own convention).
- **shadcn/ui** — `components.json` + `lib/utils.ts` (`cn()` helper)
  configured by hand, since `ui.shadcn.com`'s registry wasn't reachable
  from this build environment. Functionally identical to what `shadcn init`
  would generate. No components added yet — that starts in Phase 2 (command
  palette) per the roadmap.
- **Fonts** — Space Grotesk (display), Inter (body), JetBrains Mono
  (functional/annotation only), self-hosted via `next/font/local` from
  `app/fonts/*.woff2` rather than `next/font/google`. See `app/fonts.ts`
  for the reasoning.
- **Color system** — full palette from the project spec, wired as both
  shadcn's semantic tokens (`bg-background`, `text-muted-foreground`, etc.)
  and the project's own raw tokens (`bg-ink-soft`, `text-spec`,
  `bg-signal`) in `app/globals.css`.
- **Folder structure** — see below.
- **Framer Motion + GSAP** installed; GSAP's `ScrollTrigger` registration
  centralized in `lib/gsap.ts`, SSR-guarded, not yet used by any component.

## Verified

- `tsc --noEmit` — no errors
- `eslint .` — no errors
- `next build` — clean production build, fully static, ~103 kB first-load JS
