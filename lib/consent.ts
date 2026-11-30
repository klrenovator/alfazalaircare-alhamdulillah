/**
 * Analytics consent (Malaysian PDPA 2010 + platform best practice).
 *
 * Vercel Analytics and Speed Insights are cookieless, but they do record the
 * page path and approximate region. We therefore treat them as optional:
 * nothing is sent until the visitor either accepts, or simply keeps browsing
 * (implied consent) — and they can switch it off permanently here or from the
 * footer.
 */

export const ANALYTICS_CONSENT_KEY = "afc-analytics-consent";
export const ANALYTICS_SETTINGS_EVENT = "afc:analytics-settings";

export type AnalyticsConsent = "granted" | "denied";

export function readStoredConsent(): AnalyticsConsent | null {
  try {
    const value = window.localStorage.getItem(ANALYTICS_CONSENT_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

export function storeConsent(consent: AnalyticsConsent): boolean {
  try {
    window.localStorage.setItem(ANALYTICS_CONSENT_KEY, consent);
    return true;
  } catch {
    return false;
  }
}

/** Used by the "Cookie settings" buttons in the banner and footer. */
export function openAnalyticsSettings() {
  window.dispatchEvent(new Event(ANALYTICS_SETTINGS_EVENT));
}
