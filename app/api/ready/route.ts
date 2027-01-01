import { NextResponse } from "next/server";
import { siteConfig, siteUrl } from "@/lib/site";

/**
 * Deployment readiness, answerable from the outside.
 *
 * The lead path fails silently by design: `/api/quote` returns a reference and
 * a `ok: true` whether or not Resend is configured. The only evidence used to
 * be a line in the build log, which nobody reads after the first deploy. This
 * endpoint is that line, on a URL: one request answers "are the keys actually
 * set in *this* deployment?" without exposing any of their values.
 *
 *   200  every required check passes
 *   503  something required is missing (the JSON still says which)
 *
 * It is behind the `/api/(.*)` header rule, so it is `no-store` and `noindex`
 * and never cached by a CDN. Every value here is a boolean or a public URL.
 */
export const dynamic = "force-dynamic";

export function GET() {
  const emailConfigured = Boolean(
    process.env.RESEND_API_KEY?.trim() && process.env.QUOTE_NOTIFY_EMAIL?.trim(),
  );
  const checks = {
    /** Without this pair the quote form accepts a lead and loses it. */
    emailDelivery: emailConfigured,
    /** Not required, but a verified sender is the difference from spam. */
    verifiedSender: Boolean(process.env.QUOTE_FROM_EMAIL?.trim()),
    /**
     * Measurement, not delivery. True when a tag can load on the canonical
     * host: either the environment variable is set, or the ID is configured in
     * `siteConfig.analytics`.
     */
    analytics: Boolean(
      process.env.NEXT_PUBLIC_GA_ID?.trim() || siteConfig.analytics.ga4MeasurementId,
    ),
    /** Lets `npm run indexnow` push changed URLs to Bing and friends. */
    indexNow: Boolean(process.env.INDEXNOW_SECRET?.trim()),
  };

  return NextResponse.json(
    {
      ok: emailConfigured,
      checks,
      canonicalHost: new URL(siteUrl).host,
      commit: process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) ?? null,
      environment: process.env.VERCEL_ENV ?? process.env.NODE_ENV ?? null,
      checkedAt: new Date().toISOString(),
    },
    { status: emailConfigured ? 200 : 503 },
  );
}
