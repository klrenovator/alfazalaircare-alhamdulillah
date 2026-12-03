/**
 * Optional language-model layer.
 *
 * Off by default. The site runs entirely on the local lexical engine; this file
 * only activates when an operator deliberately sets a provider and a key, and
 * it is bounded by a monthly request budget so a forgotten key cannot turn into
 * an open-ended bill.
 *
 * Nothing here is required for search, suggestions, answers or the assistant to
 * work — every caller falls back to the deterministic engine on any failure.
 */
import type { Locale } from "@/lib/i18n/config";

export type AiProvider = "none" | "openai" | "gemini";

const rawProvider = (process.env.ASSISTANT_PROVIDER ?? "none").toLowerCase();
export const aiProvider: AiProvider =
  rawProvider === "openai" || rawProvider === "gemini" ? rawProvider : "none";

export const aiModel = process.env.ASSISTANT_MODEL ?? "";

/** Requests allowed per server instance per calendar month. 0 disables calls. */
const monthlyRequestCap = Number(process.env.ASSISTANT_MONTHLY_REQUEST_CAP ?? "0");
const monthlySpendCapUsd = Number(process.env.ASSISTANT_MONTHLY_CAP_USD ?? "0");

let counter = { month: "", requests: 0 };

function currentMonth(): string {
  return new Date().toISOString().slice(0, 7);
}

export function aiEnabled(): boolean {
  if (aiProvider === "none") return false;
  if (!process.env.ASSISTANT_API_KEY) return false;
  if (!aiModel) return false;
  if (!Number.isFinite(monthlyRequestCap) || monthlyRequestCap <= 0) return false;
  return true;
}

export function aiBudgetUsed(): { requests: number; cap: number; month: string } {
  if (counter.month !== currentMonth()) counter = { month: currentMonth(), requests: 0 };
  return { requests: counter.requests, cap: monthlyRequestCap, month: counter.month };
}

/** Reserve one call. Returns false when the budget is spent. */
function takeBudget(): boolean {
  if (!aiEnabled()) return false;
  if (counter.month !== currentMonth()) counter = { month: currentMonth(), requests: 0 };
  if (counter.requests >= monthlyRequestCap) return false;
  counter.requests += 1;
  return true;
}

export interface AiTurn {
  role: "user" | "assistant";
  content: string;
}

export interface AiRequest {
  locale: Locale;
  system: string;
  history: AiTurn[];
  prompt: string;
}

const LANGUAGE: Record<Locale, string> = {
  en: "English",
  ms: "Bahasa Malaysia",
  zh: "Simplified Chinese",
};

/**
 * Calls the configured provider. Throws on any problem so the caller can fall
 * back to the local answer without the visitor noticing.
 */
export async function callAssistant({ locale, system, history, prompt }: AiRequest): Promise<string> {
  if (!takeBudget()) throw new Error("assistant budget exhausted");

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12_000);

  try {
    if (aiProvider === "openai") {
      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        signal: controller.signal,
        headers: {
          "content-type": "application/json",
          authorization: `Bearer ${process.env.ASSISTANT_API_KEY}`,
        },
        body: JSON.stringify({
          model: aiModel,
          temperature: 0.2,
          max_tokens: 420,
          messages: [
            { role: "system", content: `${system}\nReply in ${LANGUAGE[locale]}.` },
            ...history.slice(-6),
            { role: "user", content: prompt },
          ],
        }),
      });
      if (!response.ok) throw new Error(`openai ${response.status}`);
      const data = (await response.json()) as {
        choices?: { message?: { content?: string } }[];
      };
      const text = data.choices?.[0]?.message?.content?.trim();
      if (!text) throw new Error("openai empty");
      return text;
    }

    if (aiProvider === "gemini") {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
        aiModel,
      )}:generateContent?key=${encodeURIComponent(process.env.ASSISTANT_API_KEY ?? "")}`;
      const response = await fetch(url, {
        method: "POST",
        signal: controller.signal,
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: `${system}\nReply in ${LANGUAGE[locale]}.` }] },
          contents: [
            ...history.slice(-6).map((turn) => ({
              role: turn.role === "assistant" ? "model" : "user",
              parts: [{ text: turn.content }],
            })),
            { role: "user", parts: [{ text: prompt }] },
          ],
          generationConfig: { temperature: 0.2, maxOutputTokens: 420 },
        }),
      });
      if (!response.ok) throw new Error(`gemini ${response.status}`);
      const data = (await response.json()) as {
        candidates?: { content?: { parts?: { text?: string }[] } }[];
      };
      const text = data.candidates?.[0]?.content?.parts?.map((part) => part.text ?? "").join("").trim();
      if (!text) throw new Error("gemini empty");
      return text;
    }
  } finally {
    clearTimeout(timer);
  }

  throw new Error("assistant disabled");
}

/** Documented budget, surfaced in the docs and the health payload. */
export const aiBudget = {
  spendCapUsd: Number.isFinite(monthlySpendCapUsd) ? monthlySpendCapUsd : 0,
  requestCap: Number.isFinite(monthlyRequestCap) ? monthlyRequestCap : 0,
};
