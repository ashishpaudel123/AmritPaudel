import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-medium tracking-wide transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-900",
        secondary:
          "border-stone-200 dark:border-stone-800 bg-stone-100 dark:bg-stone-800/80 text-stone-700 dark:text-stone-300",
        destructive:
          "border-transparent bg-destructive text-destructive-foreground",
        outline:
          "border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
