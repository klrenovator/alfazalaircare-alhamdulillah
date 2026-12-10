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
/** Fired when the footer's "Cookie settings" asks for the strip to re-open. */
export const ANALYTICS_SETTINGS_EVENT = "afc:analytics-settings";
/** Fired after the visitor's choice is saved, so live listeners can react. */
export const ANALYTICS_CONSENT_EVENT = "afc:analytics-consent";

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
  } catch {
    return false;
  }
  // Analytics may already be mounted; tell it the answer changed so GA4 can
  // load on "granted" without a reload, or be switched off on "denied".
  window.dispatchEvent(new Event(ANALYTICS_CONSENT_EVENT));
  return true;
}

/** Used by the "Cookie settings" buttons in the banner and footer. */
export function openAnalyticsSettings() {
  window.dispatchEvent(new Event(ANALYTICS_SETTINGS_EVENT));
}
