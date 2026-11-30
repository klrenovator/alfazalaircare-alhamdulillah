import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-all duration-200 disabled:pointer-events-none disabled:opacity-60 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 active:translate-y-px",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-soft hover:bg-ink-900 hover:shadow-lift",
        brand:
          "bg-brand-600 text-white shadow-[0_10px_30px_-10px_var(--color-brand-600)] hover:bg-brand-700",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-brand-100",
        outline:
          "border border-border bg-white text-foreground shadow-xs hover:border-brand-200 hover:bg-brand-50",
        ghost: "text-foreground hover:bg-muted",
        whatsapp:
          "bg-[#1faa53] text-white shadow-[0_10px_30px_-10px_#128c43] hover:bg-[#178f46]",
        light: "bg-white text-ink-950 shadow-soft hover:bg-brand-50",
        "outline-light":
          "border border-white/25 bg-white/5 text-white backdrop-blur hover:border-white/40 hover:bg-white/10",
        link: "text-brand-700 underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-9 px-3.5 text-[13px]",
        default: "h-11 px-5",
        lg: "h-12 px-6 text-[15px]",
        xl: "h-14 px-7 text-base",
        icon: "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
