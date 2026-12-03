/**
 * Search analytics, without a third-party service or a database.
 *
 * Every search emits one structured log line (readable in Vercel → Logs) and
 * increments an in-memory counter. The counter is best-effort: serverless
 * instances are recycled, so it reflects the life of the instance, not the
 * month. The log line is the durable record, and the counters are enough to
 * answer the two questions that matter day to day — what people search for,
 * and what they search for that the site cannot answer.
 */
import type { Locale } from "@/lib/i18n/config";

interface Aggregate {
  count: number;
  zero: number;
  locales: Record<Locale, number>;
  queries: Map<string, number>;
  misses: Map<string, number>;
  lastSeen: string;
}

const aggregate: Aggregate = {
  count: 0,
  zero: 0,
  locales: { en: 0, ms: 0, zh: 0 },
  queries: new Map(),
  misses: new Map(),
  lastSeen: "",
};

const MAX_KEYS = 800;

function bump(map: Map<string, number>, key: string) {
  if (map.size >= MAX_KEYS && !map.has(key)) return;
  map.set(key, (map.get(key) ?? 0) + 1);
}

export interface SearchEvent {
  query: string;
  locale: Locale;
  intent: string;
  total: number;
  mode?: "page" | "api" | "assistant";
}

export function recordSearch(event: SearchEvent): void {
  const query = event.query.trim().slice(0, 120);
  if (query.length < 2) return;

  aggregate.count += 1;
  aggregate.locales[event.locale] += 1;
  aggregate.lastSeen = new Date().toISOString();
  bump(aggregate.queries, query.toLowerCase());

  if (event.total === 0) {
    aggregate.zero += 1;
    bump(aggregate.misses, query.toLowerCase());
  }

  console.info(
    JSON.stringify({
      type: "search.query",
      q: query,
      locale: event.locale,
      intent: event.intent,
      results: event.total,
      mode: event.mode ?? "page",
      at: aggregate.lastSeen,
    }),
  );
}

export interface Insights {
  instance: { queries: number; zeroResult: number; locales: Record<Locale, number>; lastSeen: string };
  top: { query: string; count: number }[];
  misses: { query: string; count: number }[];
  note: string;
}

export function getInsights(limit = 25): Insights {
  const top = [...aggregate.queries.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([query, count]) => ({ query, count }));

  const misses = [...aggregate.misses.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([query, count]) => ({ query, count }));

  return {
    instance: {
      queries: aggregate.count,
      zeroResult: aggregate.zero,
      locales: aggregate.locales,
      lastSeen: aggregate.lastSeen,
    },
    top,
    misses,
    note: "Per-instance counters. Durable records are the search.query lines in the server logs.",
  };
}
