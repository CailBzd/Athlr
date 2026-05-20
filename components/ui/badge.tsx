import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils/cn";

const badgeVariants = cva(
  "inline-flex items-center rounded-sm px-2.5 py-0.5 text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        default: "bg-[var(--primary)] text-white",
        secondary: "bg-[var(--surface-high)] text-[var(--foreground)]",
        outline: "border border-[var(--border)] text-[var(--foreground)]",
        success: "bg-[var(--success)]/20 text-[var(--success)]",
        warning: "bg-[var(--accent)]/20 text-[var(--accent)]",
        destructive: "bg-[var(--destructive)]/20 text-[var(--destructive)]",
        info: "bg-[var(--info)]/20 text-[var(--info)]",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
