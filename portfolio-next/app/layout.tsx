import type { Metadata, Viewport } from "next";
import { MotionConfig } from "framer-motion";
import { fontDisplay, fontBody, fontMono } from "./fonts";
import { siteConfig } from "@/content/site";
import { ThemeProvider, themeInitScript } from "@/components/theme-provider";
import "./globals.css";

const title = `${siteConfig.name} — ${siteConfig.role}`;
const xHandle = siteConfig.social.find((s) => s.label === "X")?.href.split("/").pop();

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: title,
    template: `%s — ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "full-stack engineer",
    "product designer",
    "portfolio",
    "web development",
    "design systems",
    siteConfig.name,
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  alternates: { canonical: siteConfig.url },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: siteConfig.description,
    creator: xHandle ? `@${xHandle}` : undefined,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#131211" },
    { media: "(prefers-color-scheme: light)", color: "#f7f6f2" },
  ],
  colorScheme: "dark light",
  width: "device-width",
  initialScale: 1,
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  jobTitle: siteConfig.role,
  url: siteConfig.url,
  email: siteConfig.email,
  sameAs: siteConfig.social.map((s) => s.href),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fontDisplay.variable} ${fontBody.variable} ${fontMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground [animation:page-in_0.4s_ease-out]">
        <ThemeProvider>
          <div
            aria-hidden
            className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(140%_90%_at_50%_-10%,var(--color-paper-raised)_0%,var(--color-paper)_60%)]"
          />
          <a
            href="#main-content"
            className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-full bg-foreground px-4 py-2 font-mono text-xs uppercase tracking-wider text-background transition-transform focus-visible:translate-y-0"
          >
            Skip to content
          </a>
          <MotionConfig reducedMotion="user">{children}</MotionConfig>
        </ThemeProvider>
      </body>
    </html>
  );
}
