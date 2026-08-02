import { cn } from "@/lib/utils";

export function Badge({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-border bg-paper-raised px-3 py-1 font-mono text-[11px] text-ink-dim transition-colors duration-300 group-hover:border-line-strong group-hover:text-foreground",
        className,
      )}
    >
      {children}
    </span>
  );
}
