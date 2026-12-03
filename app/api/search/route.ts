import { NextResponse } from "next/server";
import { locales, type Locale } from "@/lib/i18n/config";
import { runSearch, runSuggest } from "@/lib/search/engine";
import { INDEX_VERSION } from "@/lib/search/docs";
import { recordSearch } from "@/lib/search/analytics";

/**
 * Search endpoint.
 *
 * `?q=` runs the full search, `?mode=suggest` returns autocomplete only. Both
 * are deterministic functions of the content directory and answer in single-digit
 * milliseconds, so they run live; `next.config.ts` keeps `/api/*` uncached and
 * noindex for every endpoint on the site.
 */

const WINDOW_MS = 60 * 1000;
const MAX_REQUESTS = 240;

const hits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (hits.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
  timestamps.push(now);
  hits.set(ip, timestamps);
  if (hits.size > 5_000) hits.clear();
  return timestamps.length > MAX_REQUESTS;
}

function parseLocale(value: string | null): Locale {
  return locales.includes((value ?? "") as Locale) ? ((value ?? "en") as Locale) : "en";
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const q = (url.searchParams.get("q") ?? "").slice(0, 160);
  const locale = parseLocale(url.searchParams.get("locale"));
  const mode = url.searchParams.get("mode");
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  }

  if (mode === "suggest") {
    return NextResponse.json({
      query: q,
      locale,
      suggestions: runSuggest(q, locale),
      version: INDEX_VERSION,
    });
  }

  const response = runSearch(q, locale);
  if (q.trim().length > 1) {
    recordSearch({ query: q, locale, intent: response.intent, total: response.total, mode: "api" });
  }
  return NextResponse.json(response);
}
