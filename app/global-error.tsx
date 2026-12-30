"use client";

import Link from "next/link";

/**
 * Last-resort boundary.
 *
 * `global-error.tsx` replaces the root layout, which is the file that imports
 * `globals.css` — so Tailwind, the theme tokens and the fonts are all absent
 * here by definition. This page is therefore written with inline styles only:
 * a coloured heading, a retry button and three working links. It is the only
 * page on the site that is not allowed to depend on anything.
 *
 * It fires when the root layout itself throws. A failure inside a page is
 * caught by `app/(site)/[locale]/error.tsx`, which keeps the real design,
 * header and footer.
 */
const INK = "#050f2b";
const WHITE = "#ffffff";
const BRAND = "#22d3ee";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en-MY">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          background: INK,
          color: WHITE,
          fontFamily:
            "system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
        }}
      >
        <main style={{ margin: "0 auto", maxWidth: "40rem", padding: "3rem 1.5rem" }}>
          <p
            style={{
              margin: 0,
              fontSize: "0.7rem",
              fontWeight: 700,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: BRAND,
            }}
          >
            500
          </p>
          <h1 style={{ margin: "1.25rem 0 0", fontSize: "1.9rem", lineHeight: 1.2 }}>
            Something went wrong on our side
          </h1>
          <p style={{ margin: "0.75rem 0 0", fontSize: "0.95rem", lineHeight: 1.6, color: "rgba(255,255,255,0.72)" }}>
            This page failed to load. Nothing you sent was lost. Try again — and if it keeps
            happening, call <a href="tel:+601169839470" style={{ color: WHITE }}>+60 11-6983 9470</a>{" "}
            or message us on{" "}
            <a
              href="https://wa.me/601169839470"
              style={{ color: WHITE }}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
            .
          </p>
          <div style={{ marginTop: "1.75rem", display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
            <button
              type="button"
              onClick={reset}
              style={{
                cursor: "pointer",
                border: "1px solid rgba(255,255,255,0.25)",
                background: BRAND,
                color: INK,
                fontWeight: 700,
                fontSize: "0.9rem",
                padding: "0.75rem 1.25rem",
                borderRadius: "0.65rem",
              }}
            >
              Try again
            </button>
            <Link
              href="/"
              style={{
                border: "1px solid rgba(255,255,255,0.25)",
                background: "rgba(255,255,255,0.06)",
                color: WHITE,
                fontWeight: 600,
                fontSize: "0.9rem",
                padding: "0.75rem 1.25rem",
                borderRadius: "0.65rem",
                textDecoration: "none",
              }}
            >
              Home
            </Link>
            <Link
              href="/contact"
              style={{
                border: "1px solid rgba(255,255,255,0.25)",
                background: "rgba(255,255,255,0.06)",
                color: WHITE,
                fontWeight: 600,
                fontSize: "0.9rem",
                padding: "0.75rem 1.25rem",
                borderRadius: "0.65rem",
                textDecoration: "none",
              }}
            >
              Contact
            </Link>
          </div>
          {error.digest ? (
            <p
              style={{
                marginTop: "1.75rem",
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                fontSize: "0.7rem",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.35)",
              }}
            >
              Reference {error.digest}
            </p>
          ) : null}
        </main>
      </body>
    </html>
  );
}
