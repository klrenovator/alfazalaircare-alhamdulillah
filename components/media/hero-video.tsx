"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Decorative hero loop.
 *
 * Rules this component exists to enforce:
 *
 * 1. **Never the LCP.** The parent renders a `priority` still underneath and
 *    passes its URL as `poster`, so the frame is painted before any video byte
 *    is requested.
 * 2. **Respect the user's connection.** `navigator.connection.saveData` or a
 *    `2g`/`slow-2g` estimate means we skip the clip entirely.
 * 3. **Respect motion preferences.** `prefers-reduced-motion` means the clip is
 *    never fetched and never played — the poster is the correct frame anyway.
 * 4. **Fail silently — but retry once.** A 404 or a decode error should leave
 *    the poster visible, but a transient stall should not. A watchdog re-issues
 *    `load()` if nothing is decodable after three seconds, which is what the
 *    first version was missing: it called `play()` once and swallowed the
 *    rejection, so a single aborted attempt looked exactly like "no video".
 * 5. **Show that it is a video.** The clip fades in only once it is actually
 *    playing, so the poster is never replaced by a black rectangle, and a
 *    static hero is indistinguishable from a broken one no longer.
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
  label?: string;
  src?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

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
    let watchdog: number | undefined;

    const attemptPlayback = () => {
      if (cancelled) return;
      // `muted` must be a property, not just an attribute, before play() —
      // Safari ignores the attribute for autoplay purposes.
      video.muted = true;
      // A "none" preload plus an imperative src does not always schedule a
      // fetch outside Chromium; widen it before we ask to play.
      video.preload = "auto";
      const started = video.play();
      if (started) started.catch(() => {});
    };

    const load = () => {
      if (cancelled) return;

      if (video.getAttribute("src") !== src) {
        video.src = src;
        video.load();
      }
      attemptPlayback();

      // If nothing decodable has arrived, try once more. One aborted resource
      // selection should not be the difference between a video and no video.
      watchdog = window.setTimeout(() => {
        if (cancelled || video.readyState >= 2) return;
        video.load();
        attemptPlayback();
      }, 3000);
    };

    const onPlaying = () => setPlaying(true);
    const onError = () => setPlaying(false);
    video.addEventListener("playing", onPlaying);
    video.addEventListener("error", onError);

    // If the visitor switches to reduced motion mid-session, stop the clip.
    const onMotionChange = (event: MediaQueryListEvent) => {
      if (!event.matches) return;
      video.pause();
      video.removeAttribute("src");
      video.load();
      setPlaying(false);
    };
    motionQuery.addEventListener("change", onMotionChange);

    let cleanup: () => void;

    if (typeof window.requestIdleCallback === "function") {
      const handle = window.requestIdleCallback(load, { timeout: 1200 });
      cleanup = () => window.cancelIdleCallback?.(handle);
    } else {
      const timer = window.setTimeout(load, 300);
      cleanup = () => window.clearTimeout(timer);
    }

    return () => {
      cancelled = true;
      cleanup();
      if (watchdog) window.clearTimeout(watchdog);
      video.removeEventListener("playing", onPlaying);
      video.removeEventListener("error", onError);
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, [src]);

  return (
    <>
      <video
        ref={videoRef}
        className={`absolute inset-0 z-10 size-full object-cover transition-opacity duration-700 motion-reduce:hidden ${
          playing ? "opacity-100" : "opacity-0"
        }`}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        disablePictureInPicture
        aria-hidden
        tabIndex={-1}
        data-hero-video
        data-hero-video-state={playing ? "playing" : "idle"}
      />
      {label ? (
        <span className="absolute bottom-2.5 right-3 z-20 rounded-md bg-black/45 px-1.5 py-0.5 text-[10px] font-medium tracking-wide text-white/70 backdrop-blur-sm">
          {label}
        </span>
      ) : null}
    </>
  );
}
