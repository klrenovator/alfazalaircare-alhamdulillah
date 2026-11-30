import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site";

/**
 * Brand mark.
 *
 * Rendered from a raster asset, not drawn inline. The artwork lives at
 * `public/brand/logo-mark.png` and every size of it — favicon, app icon, OG
 * card — is produced from the same master by `scripts/build-brand-assets.mjs`,
 * so the tab icon and the header can never drift apart.
 *
 * To change the logo: drop the artwork at `public/brand/logo-source.png` and
 * re-run that script. Nothing in this file needs editing.
 */
export function LogoMark({
  className,
  rounded = "rounded-[10px]",
  size = 40,
}: {
  className?: string;
  rounded?: string;
  /** Rendered box in CSS pixels. */
  size?: number;
}) {
  return (
    <span
      className={cn(
        "logo-mark relative inline-flex shrink-0 items-center justify-center overflow-hidden",
        rounded,
        className,
      )}
      style={{ width: size, height: size }}
    >
      <Image
        src="/brand/logo-mark.png"
        alt=""
        aria-hidden
        width={size}
        height={size}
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
