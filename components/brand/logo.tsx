import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site";

/**
 * Brand mark.
 *
 * The owner's artwork is a horizontal lockup — emblem fused to a wordmark — so
 * `scripts/build-brand-assets.mjs` derives a standalone emblem from it and this
 * component renders that emblem at a natural aspect ratio rather than forcing
 * it into a square. The wordmark next to it is live text, which keeps the
 * business name selectable, translatable and legible at any zoom.
 *
 * The source render is 281 × 200; the ratio is duplicated here because
 * `next/image` wants intrinsic dimensions, and the alternative — importing from
 * `public/` — is a build-order hazard. If the master artwork is replaced, the
 * script prints the new size and this constant is the one line to update.
 *
 * On dark surfaces `tile` swaps in the same emblem on a white plate, because
 * the roof's dark face disappears against a navy footer. The plate is the same
 * one used for the app icon and the favicon, so footer, tab icon and any social
 * avatar read as one system.
 */
const MARK_RATIO = 277 / 200;

export function LogoMark({
  className,
  height = 40,
  tile = false,
}: {
  className?: string;
  /** Rendered height in CSS pixels; width follows the artwork ratio. */
  height?: number;
  /** Render the plated variant, for dark surfaces. */
  tile?: boolean;
}) {
  // The plated variant is square, so it keeps its own ratio.
  const width = tile ? height : Math.round(height * MARK_RATIO);

  return (
    <span
      className={cn("logo-mark inline-flex shrink-0 items-center", className)}
      style={{ width, height }}
    >
      <Image
        src={tile ? "/brand/logo-mark-tile.png" : "/brand/logo-mark.png"}
        alt=""
        aria-hidden
        width={width}
        height={height}
        // Above the fold and part of the brand lockup: never lazy.
        priority
        className="size-full object-contain"
      />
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
      <LogoMark
        tile={invert}
        height={40}
        className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />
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
