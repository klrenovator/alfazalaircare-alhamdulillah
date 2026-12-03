import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site";

/**
 * Brand lockup.
 *
 * The owner's artwork — the 3D emblem fused to the `AL-FAZAL / AIR CARE`
 * wordmark and the `COOLER HOME. HEALTHIER LIFE.` pill — is what customers
 * recognise, so the site shows that artwork rather than an approximation built
 * from type. `scripts/build-brand-assets.mjs` derives two web-sized versions
 * from the transparent master in `public/brand/logo.png`:
 *
 *   · `logo-lockup.webp` — transparent, 1000 px wide, for light surfaces
 *     (the header, the mobile menu, anywhere the page background is light);
 *   · `logo-lockup-plate.webp` — the same lockup on a white rounded plate, for
 *     dark surfaces such as the footer, where the navy wordmark would otherwise
 *     disappear into the background.
 *
 * The emblem-only mark is still generated and exported as `LogoMark` for
 * square contexts (app icon family, avatars) where the full lockup would render
 * the wordmark too small to read.
 *
 * Intrinsic ratios are duplicated here because `next/image` wants dimensions and
 * importing from `public/` is a build-order hazard. If the master is replaced,
 * `npm run brand` prints the new sizes — these two constants are the only lines
 * to update.
 */
const LOCKUP_RATIO = 1000 / 317;
const PLATE_RATIO = 1080 / 397;

/** Square-ish emblem, for contexts that cannot take the full lockup. */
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
  const width = tile ? height : Math.round(height * (277 / 200));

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
  showTagline = false,
  height = 44,
  ...props
}: {
  className?: string;
  invert?: boolean;
  href?: string;
  /** Localised tagline shown under the lockup when there is room for it. */
  tagline?: string;
  showTagline?: boolean;
  /** Intrinsic height used to keep the artwork's ratio; CSS sets the real size. */
  height?: number;
} & Omit<React.ComponentProps<typeof Link>, "href" | "className">) {
  const ratio = invert ? PLATE_RATIO : LOCKUP_RATIO;
  const width = Math.round(height * ratio);

  return (
    <Link
      href={href}
      {...props}
      className={cn(
        "group inline-flex shrink-0 flex-col rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        className,
      )}
      aria-label={siteConfig.name}
    >
      <Image
        src={invert ? "/brand/logo-lockup-plate.webp" : "/brand/logo-lockup.webp"}
        alt=""
        width={width}
        height={height}
        /* Header artwork is above the fold; the footer plate never is. */
        priority={!invert}
        sizes="(min-width: 768px) 180px, 140px"
        className={cn(
          "w-auto object-contain transition-transform duration-500 ease-out group-hover:scale-[1.015]",
          invert ? "h-12 sm:h-14" : "h-9 sm:h-11",
        )}
      />
      {showTagline && tagline ? (
        <span
          className={cn(
            "mt-2.5 text-[9.5px] font-semibold uppercase leading-none tracking-[0.2em]",
            invert ? "text-white/50" : "text-ink-400",
          )}
        >
          {tagline}
        </span>
      ) : null}
    </Link>
  );
}
