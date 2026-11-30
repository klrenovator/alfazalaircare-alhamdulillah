import localFont from "next/font/local";

/**
 * Self-hosted variable fonts (SIL Open Font License, via @fontsource).
 *
 * They are vendored in the repository instead of fetched from Google Fonts at
 * build time so `next build` is deterministic, works offline / in CI without
 * egress to fonts.googleapis.com, and still delivers the `next/font`
 * zero-layout-shift + automatic preloading benefits with no third-party
 * request from the visitor's browser.
 *
 * Prefer Google Fonts instead? Swap to:
 *   import { Plus_Jakarta_Sans, Manrope } from "next/font/google"
 * and keep the same variable names.
 */
export const fontHeading = localFont({
  src: "../site/fonts/plus-jakarta-sans-latin-wght-normal.woff2",
  weight: "200 800",
  style: "normal",
  display: "swap",
  variable: "--font-heading",
  fallback: ["ui-sans-serif", "system-ui", "Segoe UI", "sans-serif"],
});

export const fontBody = localFont({
  src: "../site/fonts/manrope-latin-wght-normal.woff2",
  weight: "200 800",
  style: "normal",
  display: "swap",
  variable: "--font-body",
  fallback: ["ui-sans-serif", "system-ui", "Segoe UI", "sans-serif"],
});
