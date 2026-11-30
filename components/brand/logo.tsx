import Link from "next/link";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site";

/**
 * Brand mark.
 *
 * An "A" formed by two airflow strokes rising into a cooling wave — the
 * monogram reads at 24 px, the wave reads at 16 px (favicon), and neither
 * depends on a gradient to survive monochrome printing.
 *
 * Drawn as pure SVG paths with `currentColor`, so the same component works on
 * white, on the navy footer and inverted without a second asset.
 */
export function LogoMark({
  className,
  rounded = "rounded-[10px]",
}: {
  className?: string;
  rounded?: string;
}) {
  return (
    <span
      aria-hidden
      className={cn(
        "logo-mark relative inline-flex size-10 shrink-0 items-center justify-center overflow-hidden text-white",
        rounded,
        className,
      )}
    >
      {/* Subtle inner highlight — reads as a physical badge, not a flat square */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_120%_at_20%_0%,rgba(255,255,255,0.28),transparent_58%)]"
      />
      <svg
        viewBox="0 0 32 32"
        fill="none"
        className="relative size-[22px]"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* The A: two legs meeting, drawn thick so it survives at 16 px */}
        <path
          d="M8.6 25.4 15.2 7.4a.9.9 0 0 1 1.7 0l6.6 18"
          stroke="currentColor"
          strokeWidth="2.9"
        />
        {/*
          Crossbar. Positioned where the two legs are ~11 units apart so the
          bar meets both with no overhang, and drawn fully opaque — at 16 px
          the 0.9 opacity made it disappear entirely.
        */}
        <path d="M11.6 20.6h8.8" stroke="currentColor" strokeWidth="2.6" />
        {/* Cooling wave rising off the monogram */}
        <path
          d="M5.6 27.6c2.6-1.6 5.2-1.6 7.8 0s5.2 1.6 7.8 0 5.2-1.6 5.2-1.6"
          stroke="currentColor"
          strokeWidth="1.9"
          opacity="0.55"
        />
      </svg>
    </span>
  );
}

export function Logo({
  className,
  invert = false,
  href = "/",
  tagline,
  showTagline = true,
  ...props
}: {
  className?: string;
  invert?: boolean;
  href?: string;
  /** Localised tagline. Falls back to the English default. */
  tagline?: string;
  showTagline?: boolean;
} & Omit<React.ComponentProps<typeof Link>, "href" | "className">) {
  return (
    <Link
      href={href}
      {...props}
      className={cn(
        "group flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        className,
      )}
      aria-label={`${siteConfig.name} — ${tagline ?? "home"}`}
    >
      <LogoMark className="transition-transform duration-500 ease-out group-hover:-rotate-3 group-hover:scale-[1.04]" />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[16.5px] font-extrabold leading-none tracking-[-0.015em]",
            invert ? "text-white" : "text-ink-950",
          )}
        >
          ALFAZAL
          <span className={cn("ml-1.5", invert ? "text-brand-300" : "text-brand-700")}>
            AIR CARE
          </span>
        </span>
        {showTagline ? (
          <span
            className={cn(
              "mt-[5px] text-[9.5px] font-semibold uppercase leading-none tracking-[0.2em]",
              invert ? "text-white/50" : "text-ink-400",
            )}
          >
            {tagline ?? "Air-cond specialists"}
          </span>
        ) : null}
      </span>
    </Link>
  );
}
