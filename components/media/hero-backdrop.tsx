"use client";

import * as React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { HeroVideo } from "@/components/media/hero-video";

export interface HeroFrame {
  /** Path under /public. */
  src: string;
}

/**
 * Full-bleed hero backdrop: three stills that cross-fade like a short clip —
 * indoor installation, outdoor compressor, water-jet chemical wash.
 *
 * Rules:
 *  - The first frame is the LCP: `priority`, `fetchPriority="high"`, everything
 *    else lazy so the hero paints before the later frames are requested.
 *  - `prefers-reduced-motion` or `saveData` freeze it on frame one; nothing
 *    moves and nothing extra is fetched.
 *  - The frames are decorative (`alt=""` + aria-hidden): the hero's meaning is
 *    in the heading and copy, and the section carries an "illustrative" note.
 *  - If a real clip is dropped in at `videoSrc`, it plays over the stills and
 *    the stills remain the poster while it loads or if it never plays.
 */
export function HeroBackdrop({
  frames,
  videoSrc,
  label,
  intervalMs = 6000,
}: {
  frames: readonly HeroFrame[];
  videoSrc?: string;
  /** Language-appropriate honesty badge, shown by the video component. */
  label: string;
  intervalMs?: number;
}) {
  const [active, setActive] = React.useState(0);
  const [frozen, setFrozen] = React.useState(false);

  React.useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (
      navigator as Navigator & {
        connection?: { saveData?: boolean; effectiveType?: string };
      }
    ).connection;

    const sync = () => {
      setFrozen(
        motion.matches ||
          Boolean(connection?.saveData) ||
          Boolean(connection?.effectiveType && /(^|-)2g$/.test(connection.effectiveType)),
      );
    };

    sync();
    motion.addEventListener("change", sync);
    return () => motion.removeEventListener("change", sync);
  }, []);

  React.useEffect(() => {
    if (frozen || videoSrc || frames.length < 2) return;

    const id = window.setInterval(() => {
      // Do not animate a tab nobody is looking at.
      if (document.visibilityState !== "visible") return;
      setActive((current) => (current + 1) % frames.length);
    }, intervalMs);

    return () => window.clearInterval(id);
  }, [frozen, videoSrc, frames.length, intervalMs]);

  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden">
      {frames.map((frame, index) => (
        <div
          key={frame.src}
          className={cn(
            "absolute inset-0 transition-opacity duration-[1400ms] ease-in-out motion-reduce:transition-none",
            // Frame one stays underneath so the first paint is never blank.
            index === 0
              ? "opacity-100"
              : index === active
                ? "opacity-100"
                : "opacity-0",
          )}
        >
          <Image
            src={frame.src}
            alt=""
            fill
            preload={index === 0}
            fetchPriority={index === 0 ? "high" : "low"}
            sizes="100vw"
            className="object-cover object-center saturate-[0.92] contrast-[1.04]"
          />
        </div>
      ))}

      {videoSrc ? <HeroVideo poster={frames[0].src} src={videoSrc} label={label} /> : null}
    </div>
  );
}
