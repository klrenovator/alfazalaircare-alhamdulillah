import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-wide transition-colors [&_svg]:size-3.5",
  {
    variants: {
      variant: {
        default: "bg-secondary text-secondary-foreground",
        brand: "bg-brand-50 text-brand-800 ring-1 ring-brand-100",
        teal: "bg-teal-500/10 text-teal-700 ring-1 ring-teal-500/20",
        amber: "bg-amber-400/15 text-amber-700 ring-1 ring-amber-500/25",
        outline: "border border-border text-muted-foreground",
        "outline-light": "border border-white/20 bg-white/5 text-white/90",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

function Badge({
  className,
  variant,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return (
    <span
      data-slot="badge"
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  );
}

export { Badge, badgeVariants };
