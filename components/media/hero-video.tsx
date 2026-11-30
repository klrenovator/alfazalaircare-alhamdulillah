"use client";

import { useEffect, useRef } from "react";

/**
 * Decorative hero loop.
 *
 * Rules this component exists to enforce:
 *
 * 1. **Never the LCP.** The parent renders a `priority` still underneath and
 *    passes its URL as `poster`, so the frame is painted before any video byte
 *    is requested. The clip is `preload="none"` — no byte is fetched until we
 *    decide it is worth fetching.
 * 2. **Respect the user's connection.** `navigator.connection.saveData` or a
 *    `2g`/`slow-2g` estimate means we skip the clip entirely. Data Saver is a
 *    promise, not a hint.
 * 3. **Respect motion preferences.** `prefers-reduced-motion` means the clip is
 *    never fetched and never played.
 * 4. **Do not compete with the page.** Fetching starts on `requestIdleCallback`
 *    (with a timeout fallback), so the hero's own text and the still image are
 *    never delayed by a decorative download.
 * 5. **Fail silently.** A 404, a decode error or a blocked autoplay just leaves
 *    the poster visible. Nothing here is worth an error message to a customer.
 *
 * The src is assigned imperatively rather than through a conditional <source>
 * child: adding a <source> to an already-parsed video does not reliably restart
 * resource selection across browsers, whereas `video.load()` does.
 */
export function HeroVideo({
  poster,
  label,
  src = "/images/hero/hero-loop.mp4",
}: {
  poster: string;
  /** Small honesty badge shown over the frame, in the visitor's language. */
  label: string;
  src?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) return;

    // Network Information API is Chromium-only; absent means we assume fine.
    const connection = (
      navigator as Navigator & {
        connection?: { saveData?: boolean; effectiveType?: string };
      }
    ).connection;
    if (connection?.saveData) return;
    if (connection?.effectiveType && /(^|-)2g$/.test(connection.effectiveType)) {
      return;
    }

    let cancelled = false;

    const load = () => {
      if (cancelled) return;
      video.src = src;
      video.load();
      // Autoplay may be refused (battery saver, iOS Low Power Mode); the poster
      // is already the correct image, so there is nothing to recover from.
      void video.play().catch(() => {});
    };

    // If the visitor switches to reduced motion mid-session, stop the clip.
    const onMotionChange = (event: MediaQueryListEvent) => {
      if (!event.matches) return;
      video.pause();
      video.removeAttribute("src");
      video.load();
    };
    motionQuery.addEventListener("change", onMotionChange);

    let cleanup: () => void;

    if (typeof window.requestIdleCallback === "function") {
      const handle = window.requestIdleCallback(load, { timeout: 2500 });
      cleanup = () => window.cancelIdleCallback?.(handle);
    } else {
      const timer = window.setTimeout(load, 1200);
      cleanup = () => window.clearTimeout(timer);
    }

    return () => {
      cancelled = true;
      cleanup();
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, [src]);

  return (
    <>
      <video
        ref={videoRef}
        className="absolute inset-0 size-full object-cover motion-reduce:hidden"
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden
        tabIndex={-1}
        data-hero-video
      />
      <span className="absolute bottom-2.5 right-3 rounded-md bg-black/45 px-1.5 py-0.5 text-[10px] font-medium tracking-wide text-white/70 backdrop-blur-sm">
        {label}
      </span>
    </>
  );
}
