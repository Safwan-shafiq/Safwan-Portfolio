import { siteConfig } from "@/content/site";

/**
 * Server-rendered (no "use client") — Next only ever mounts this for the
 * brief window before a route segment's data is ready, so it can't rely
 * on JS timers to "finish"; the progress bar's motion is a pure CSS
 * animation that loops for as long as this stays on screen; there's no
 * afterwards to "complete" here.
 */
export default function Loading() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background">
      <span className="font-display text-lg font-semibold tracking-tight text-foreground">
        {siteConfig.name}
      </span>
      <div className="relative h-px w-40 overflow-hidden bg-border">
        <span className="absolute inset-y-0 left-0 w-1/3 animate-[loading-sweep_1.1s_ease-in-out_infinite] bg-accent-brand" />
      </div>
      <span className="font-body text-[11px] font-medium text-ink-faint">
        Loading
      </span>
    </div>
  );
}
