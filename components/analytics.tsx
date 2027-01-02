"use client";

import * as React from "react";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import {
  ANALYTICS_CONSENT_EVENT,
  readStoredConsent,
  type AnalyticsConsent,
} from "@/lib/consent";
import { trackClick } from "@/lib/analytics";
import { siteConfig, siteUrl } from "@/lib/site";

/**
 * Analytics, in three layers:
 *
 *   1. Vercel Web Analytics + Speed Insights — cookieless, on unless the
 *      visitor has switched analytics off (the strip is a notice with a real
 *      opt-out, not a wall);
 *   2. GA4 — once a measurement ID exists and the visitor has not said
 *      Decline. It follows the same implied-consent rule as the cookieless
 *      layer, which is what the consent strip and the privacy notice describe:
 *      a notice with a real opt-out, not a wall. Decline stops it and deletes
 *      Google's cookies. The property is optional on purpose: the site measures
 *      conversions without it;
 *   3. a single delegated click listener that records calls, WhatsApp taps and
 *      guide clicks (see lib/analytics.ts).
 *
 * Both layers are suppressed when the visitor has chosen "off" — the same
 * switch the consent strip and the footer's "Cookie settings" use.
 *
 * The `gtag('config')` call is deliberately explicit rather than relying on
 * property defaults, because a property is a shared account setting somebody
 * can change without touching this repository: beacon transport (a WhatsApp or
 * `tel:` click leaves the page mid-request, and a beacon still lands), Google
 * signals off, ad personalisation off, IP anonymised. The two conversion events
 * that matter here — `whatsapp_click` and `call_click` — are exactly the ones
 * most likely to be lost on navigation.
 */
function allowed(): boolean {
  return readStoredConsent() !== "denied";
}

/** The stored choice, kept live so GA4 can load on Accept without a reload. */
function useStoredConsent(): AnalyticsConsent | null {
  const [consent, setConsent] = React.useState<AnalyticsConsent | null>(null);

  React.useEffect(() => {
    const sync = () => setConsent(readStoredConsent());
    sync();
    window.addEventListener(ANALYTICS_CONSENT_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(ANALYTICS_CONSENT_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return consent;
}

/**
 * Which measurement ID to use, if any.
 *
 * `NEXT_PUBLIC_GA_ID` wins when it is set. Otherwise the ID in `siteConfig` is
 * used, but only on the canonical host (see `ga` below): a preview deployment
 * or a laptop would otherwise write its own traffic into the property that
 * reports the real business, which is the kind of quiet wrong number nobody
 * notices again.
 */
const GA_ID = process.env.NEXT_PUBLIC_GA_ID || siteConfig.analytics.ga4MeasurementId;
/** An ID set in the environment was pinned to that environment on purpose. */
const GA_ID_FROM_ENV = Boolean(process.env.NEXT_PUBLIC_GA_ID);
const CANONICAL_HOST = new URL(siteUrl).host;
const isCanonicalHost = () => window.location.hostname === CANONICAL_HOST;
const isCanonicalHostOnServer = () => false;
/** Nothing to subscribe to: the host does not change between renders. */
const subscribeToNothing = () => () => {};

/** Best effort: someone who declines afterwards should not keep Google's cookies. */
function dropGaCookies(): void {
  if (typeof document === "undefined") return;
  const host = window.location.hostname;
  const domains = ["", host, `.${host}`, `.${host.replace(/^www\./, "")}`];

  for (const entry of document.cookie.split(";")) {
    const name = entry.split("=")[0]?.trim();
    if (!name || !/^_ga(_|$)/.test(name)) continue;
    for (const domain of domains) {
      document.cookie = `${name}=; path=/; max-age=0${domain ? `; domain=${domain}` : ""}`;
    }
  }
}

export function WebAnalytics() {
  const consent = useStoredConsent();
  /**
   * Read through `useSyncExternalStore` rather than an effect: the server has no
   * `location`, so the snapshot differs between server and client and this is
   * the hook built for exactly that. (An effect that setState'd would be a
   * cascading render, and the lint rule is right to refuse it.)
   */
  const onCanonicalHost = React.useSyncExternalStore(
    subscribeToNothing,
    isCanonicalHost,
    isCanonicalHostOnServer,
  );

  /*
   * Three conditions. The middle one is the same rule the cookieless counters
   * have always followed and the privacy notice now states plainly: measurement
   * runs unless the visitor has said Decline, and Declining also deletes
   * Google's cookies. The last condition keeps preview deployments and laptops
   * out of the production property.
   */
  const ga = Boolean(GA_ID) && consent !== "denied" && (GA_ID_FROM_ENV || onCanonicalHost);

  React.useEffect(() => {
    if (!allowed()) return;
    const handler = (event: MouseEvent) => trackClick(event);
    document.addEventListener("click", handler, { capture: true });
    return () => document.removeEventListener("click", handler, { capture: true });
  }, []);

  React.useEffect(() => {
    if (consent === "denied") dropGaCookies();
  }, [consent]);

  return (
    <>
      <Analytics
        mode={process.env.NODE_ENV === "production" ? "production" : "development"}
        beforeSend={(event) => (allowed() ? event : null)}
      />
      <SpeedInsights
        beforeSend={(event) => (allowed() ? event : null)}
      />
      {ga ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config','${GA_ID}',{
  send_page_view: true,                     // first view; later route changes are counted by enhanced measurement
  anonymize_ip: true,                       // GA4 hashes the IP anyway; stated here so it cannot drift
  transport_type: 'beacon',                 // a WhatsApp or call click navigates away — beacon still delivers
  allow_google_signals: false,              // no cross-device Google data; matches the property setting
  allow_ad_personalization_signals: false   // no remarketing audiences built from this traffic
});
window.gtag=gtag;`}
          </Script>
        </>
      ) : null}
    </>
  );
}
