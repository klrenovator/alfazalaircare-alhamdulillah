import Link from "next/link";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site";

/**
 * Wordmark + snowflake/cooling-wave mark.
 * Pure SVG/CSS — crisp at every size, no image request.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "logo-mark inline-flex size-10 shrink-0 items-center justify-center rounded-xl text-white shadow-[0_6px_18px_-6px_rgba(11,45,79,0.6)]",
        className,
      )}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        className="size-6"
      >
        {/* snowflake core */}
        <path d="M12 2.5v19M3.8 7.25l16.4 9.5M3.8 16.75l16.4-9.5" opacity="0.95" />
        <path d="M12 6.2 9.6 3.8M12 6.2l2.4-2.4M12 17.8l-2.4 2.4M12 17.8l2.4 2.4" />
      </svg>
    </span>
  );
}

export function Logo({
  className,
  invert = false,
  href = "/",
  tagline,
  ...props
}: {
  className?: string;
  invert?: boolean;
  href?: string;
  /** Localised tagline. Falls back to the English default. */
  tagline?: string;
} & Omit<React.ComponentProps<typeof Link>, "href" | "className">) {
  return (
    <Link
      href={href}
      {...props}
      className={cn(
        "group flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
      aria-label={`${siteConfig.name} — ${tagline ?? "home"}`}
    >
      <LogoMark className="transition-transform duration-300 group-hover:rotate-[8deg]" />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[17px] font-extrabold tracking-tight",
            invert ? "text-white" : "text-ink-950",
          )}
        >
          ALFAZAL <span className={invert ? "text-brand-300" : "text-brand-700"}>AIR CARE</span>
        </span>
        <span
          className={cn(
            "mt-1 text-[10px] font-semibold uppercase tracking-[0.18em]",
            invert ? "text-white/55" : "text-ink-400",
          )}
        >
          {tagline ?? "Air-cond specialists"}
        </span>
      </span>
    </Link>
  );
}
