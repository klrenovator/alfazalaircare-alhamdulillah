import { NextResponse } from "next/server";
import { locales, type Locale } from "@/lib/i18n/config";
import { askAssistant } from "@/lib/ai/assistant";
import { aiBudgetUsed, aiEnabled, aiProvider } from "@/lib/ai/provider";

/**
 * Assistant endpoint.
 *
 * POST { question, locale, history?, contextQuery? } → grounded answer.
 *
 * Works with no API key at all: the deterministic site answer is the default
 * path. A configured provider only adds phrasing; the retrieved pages, prices
 * and links are always the same.
 */

const WINDOW_MS = 60 * 1000;
const MAX_REQUESTS = 12;
const hits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (hits.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
  timestamps.push(now);
  hits.set(ip, timestamps);
  if (hits.size > 5_000) hits.clear();
  return timestamps.length > MAX_REQUESTS;
}

function parseLocale(value: unknown): Locale {
  return typeof value === "string" && locales.includes(value as Locale) ? (value as Locale) : "en";
}

interface Body {
  question?: unknown;
  locale?: unknown;
  contextQuery?: unknown;
  history?: unknown;
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  }

  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const question = typeof body.question === "string" ? body.question.trim().slice(0, 400) : "";
  if (question.length < 2) {
    return NextResponse.json({ error: "empty_question" }, { status: 400 });
  }

  const locale = parseLocale(body.locale);
  const contextQuery = typeof body.contextQuery === "string" ? body.contextQuery.slice(0, 160) : undefined;

  const history = Array.isArray(body.history)
    ? body.history
        .filter(
          (turn): turn is { role: "user" | "assistant"; content: string } =>
            typeof turn === "object" &&
            turn !== null &&
            (turn as { role?: unknown }).role !== undefined &&
            ((turn as { role?: unknown }).role === "user" ||
              (turn as { role?: unknown }).role === "assistant") &&
            typeof (turn as { content?: unknown }).content === "string",
        )
        .slice(-8)
        .map((turn) => ({ role: turn.role, content: turn.content.slice(0, 600) }))
    : [];

  const reply = await askAssistant({ question, locale, history, contextQuery });

  return NextResponse.json(
    {
      ...reply,
      engine: { provider: aiProvider, enabled: aiEnabled(), budget: aiBudgetUsed() },
    },
    { headers: { "cache-control": "no-store" } },
  );
}
