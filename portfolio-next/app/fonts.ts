/**
 * Font configuration — self-hosted via next/font/local.
 *
 * Why local instead of next/font/google: this repo self-hosts the exact
 * variable-font files (copied from the @fontsource-variable packages,
 * SIL Open Font License) rather than fetching from Google's CDN at build
 * time. That removes an external network dependency from the build itself
 * and guarantees the build is reproducible in restricted/offline CI
 * environments — a strictly safer default for a production pipeline.
 *
 * Each font is assigned to exactly one role, matching the type system
 * from the project spec (§9): Space Grotesk never appears in body copy,
 * JetBrains Mono is reserved for functional/annotation text only.
 */

import localFont from "next/font/local";

export const fontDisplay = localFont({
  src: "./fonts/space-grotesk-variable.woff2",
  variable: "--font-display",
  weight: "500 700",
  display: "swap",
});

export const fontBody = localFont({
  src: "./fonts/inter-variable.woff2",
  variable: "--font-body",
  weight: "400 600",
  display: "swap",
});

export const fontMono = localFont({
  src: "./fonts/jetbrains-mono-variable.woff2",
  variable: "--font-mono",
  weight: "400 500",
  display: "swap",
});
