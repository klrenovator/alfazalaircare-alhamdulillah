"use client";

import * as React from "react";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { readStoredConsent } from "@/lib/consent";
import { trackClick } from "@/lib/analytics";

/**
 * Analytics, in three layers:
 *
 *   1. Vercel Web Analytics + Speed Insights — cookieless, always on unless the
 *      visitor has switched analytics off;
 *   2. GA4 — only when NEXT_PUBLIC_GA_ID is set, and only after consent. The
 *      property is optional on purpose: the site measures conversions without
 *      it, and the owner can paste an ID into Vercel later without a code
 *      change;
 *   3. a single delegated click listener that records calls, WhatsApp taps and
 *      guide clicks (see lib/analytics.ts).
 *
 * Everything is suppressed when the visitor has chosen "off" — the same switch
 * the consent strip and the footer's "Cookie settings" use.
 */
function allowed(): boolean {
  return readStoredConsent() !== "denied";
}

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export function WebAnalytics() {
  React.useEffect(() => {
    if (!allowed()) return;
    const handler = (event: MouseEvent) => trackClick(event);
    document.addEventListener("click", handler, { capture: true });
    return () => document.removeEventListener("click", handler, { capture: true });
  }, []);

  return (
    <>
      <Analytics
        mode={process.env.NODE_ENV === "production" ? "production" : "development"}
        beforeSend={(event) => (allowed() ? event : null)}
      />
      <SpeedInsights
        beforeSend={(event) => (allowed() ? event : null)}
      />
      {GA_ID ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config','${GA_ID}',{send_page_view:true,anonymize_ip:true});
window.gtag=gtag;`}
          </Script>
        </>
      ) : null}
    </>
  );
}
