import { cn } from "@/lib/utils";

export function SectionHeading({
  index,
  title,
  description,
  className,
}: {
  index: string;
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <span className="flex items-center gap-2 font-body text-[13px] font-medium text-ink-faint">
        <span className="h-1.5 w-1.5 rounded-full bg-accent-brand" aria-hidden="true" />
        {index}
      </span>
      <h2 className="max-w-xl font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="max-w-md font-body text-base leading-relaxed text-muted-foreground">
          {description}
        </p>
      )}
    </div>
  );
}
