"use client";

import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { readStoredConsent } from "@/lib/consent";

/**
 * Vercel Web Analytics + Speed Insights.
 *
 * Both are cookieless, but they still record page paths and rough geography,
 * so they are treated as optional: when a visitor has switched analytics off,
 * `beforeSend` drops every event before it leaves the browser. Visitors can
 * change their choice at any time via “Cookie settings” in the footer.
 */
function allowed(): boolean {
  return readStoredConsent() !== "denied";
}

export function WebAnalytics() {
  return (
    <>
      <Analytics
        mode={process.env.NODE_ENV === "production" ? "production" : "development"}
        beforeSend={(event) => (allowed() ? event : null)}
      />
      <SpeedInsights
        beforeSend={(event) => (allowed() ? event : null)}
      />
    </>
  );
}
