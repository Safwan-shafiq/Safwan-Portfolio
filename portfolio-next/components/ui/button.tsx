import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { useMagnetic } from "@/hooks/use-magnetic";

const buttonVariants = cva(
  "group relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium tracking-tight transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-none hover:-translate-y-0.5 active:scale-[0.97] active:translate-y-0 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-foreground text-background shadow-[var(--shadow-soft)] hover:bg-accent-brand hover:text-white hover:shadow-[var(--shadow-accent)]",
        outline:
          "border border-border text-foreground hover:border-line-strong hover:bg-paper-raised hover:shadow-[var(--shadow-soft)]",
        ghost: "text-muted-foreground hover:text-foreground",
      },
      size: {
        default: "h-11 px-6",
        sm: "h-9 px-4 text-xs",
        lg: "h-12 px-8 text-base",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  },
);

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & {
    /** Eases toward the cursor on hover, snaps back on leave. Reserved
     * for standalone CTAs (hero, contact) — leave off for buttons that
     * sit tight against other controls (nav, forms), where the pull
     * would visually collide with neighbors. */
    magnetic?: boolean;
  };

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, magnetic, onMouseMove, onMouseLeave, ...props }, ref) => {
    const magnet = useMagnetic<HTMLButtonElement>();
    return (
      <button
        ref={magnetic ? magnet.ref : ref}
        className={cn(
          buttonVariants({ variant, size, className }),
          magnetic && "!transition-transform !duration-300 !ease-out",
        )}
        onMouseMove={
          magnetic
            ? (e) => {
                magnet.onMouseMove(e);
                onMouseMove?.(e);
              }
            : onMouseMove
        }
        onMouseLeave={
          magnetic
            ? (e) => {
                magnet.onMouseLeave();
                onMouseLeave?.(e);
              }
            : onMouseLeave
        }
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export type LinkButtonProps = React.AnchorHTMLAttributes<HTMLAnchorElement> &
  VariantProps<typeof buttonVariants> & {
    magnetic?: boolean;
  };

export const LinkButton = React.forwardRef<HTMLAnchorElement, LinkButtonProps>(
  ({ className, variant, size, magnetic, onMouseMove, onMouseLeave, ...props }, ref) => {
    const magnet = useMagnetic<HTMLAnchorElement>();
    return (
      <a
        ref={magnetic ? magnet.ref : ref}
        className={cn(buttonVariants({ variant, size, className }))}
        onMouseMove={
          magnetic
            ? (e) => {
                magnet.onMouseMove(e);
                onMouseMove?.(e);
              }
            : onMouseMove
        }
        onMouseLeave={
          magnetic
            ? (e) => {
                magnet.onMouseLeave();
                onMouseLeave?.(e);
              }
            : onMouseLeave
        }
        {...props}
      />
    );
  },
);
LinkButton.displayName = "LinkButton";

export { buttonVariants };
