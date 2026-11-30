import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Native select styled to match the rest of the form controls.
 * Native = best mobile UX (native picker), zero JS, fully accessible.
 */
function Select({ className, children, ...props }: React.ComponentProps<"select">) {
  return (
    <div className="relative">
      <select
        data-slot="select"
        className={cn(
          "h-11 w-full appearance-none rounded-xl border border-input bg-white pl-3.5 pr-10 text-sm text-foreground shadow-xs transition-[color,box-shadow,border-color] outline-none",
          "focus-visible:border-brand-500 focus-visible:ring-4 focus-visible:ring-brand-500/15",
          "aria-[invalid=true]:border-destructive aria-[invalid=true]:ring-destructive/15",
          "disabled:cursor-not-allowed disabled:opacity-50",
          className,
        )}
        {...props}
      >
        {children}
      </select>
      <ChevronDown
        aria-hidden
        className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-ink-400"
      />
    </div>
  );
}

export { Select };
