import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 text-center">
      <span className="flex items-center gap-2 font-body text-[13px] font-medium text-ink-faint">
        <span className="h-1.5 w-1.5 rounded-full bg-accent-brand" aria-hidden="true" />
        404 — Not found
      </span>
      <h1 className="max-w-md font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
        This page doesn&apos;t exist.
      </h1>
      <Link
        href="/"
        className="rounded-full bg-foreground px-6 py-3 font-body text-sm font-medium text-background transition-colors hover:bg-accent-brand hover:text-white"
      >
        Back home
      </Link>
    </div>
  );
}
