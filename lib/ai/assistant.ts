/**
 * The assistant.
 *
 * Two layers, in this order:
 *  1. A deterministic answer composed from the retrieved page — always works,
 *     never invents anything, and is what visitors get today.
 *  2. An optional language model, if and only if an operator has configured one
 *     and the monthly request budget still has room. It is given the retrieved
 *     material as its only source and its reply is still paired with real links.
 *
 * If the model errors, times out or is over budget, layer 1 answers instead.
 */
import type { Locale } from "@/lib/i18n/config";
import { searchUi } from "@/lib/search/i18n";
import { runSearch } from "@/lib/search/engine";
import type { SearchHit, SearchResponse } from "@/lib/search/types";
import { aiEnabled, callAssistant, type AiTurn } from "@/lib/ai/provider";
import { truncate } from "@/lib/search/text";

export interface AssistantLink {
  title: string;
  href: string;
  kind: string;
}

export interface AssistantReply {
  reply: string;
  links: AssistantLink[];
  followUps: string[];
  clarifying?: string;
  safety?: string;
  source: "site" | "ai";
  disclaimer: string;
  intent: string;
}

const MAX_QUESTION = 400;

function link(hit: SearchHit): AssistantLink {
  return { title: hit.title, href: hit.href, kind: hit.kind };
}

function uniqueLinks(hits: SearchHit[], limit = 4): AssistantLink[] {
  const seen = new Set<string>();
  const out: AssistantLink[] = [];
  for (const hit of hits) {
    if (seen.has(hit.href)) continue;
    seen.add(hit.href);
    out.push(link(hit));
    if (out.length >= limit) break;
  }
  return out;
}

/** A useful question back, only when the answer genuinely depends on it. */
function clarifyingQuestion(response: SearchResponse, locale: Locale, history: AiTurn[]): string | undefined {
  if (history.filter((turn) => turn.role === "assistant").length >= 2) return undefined;
  const asked = history.some((turn) => turn.role === "assistant" && turn.content.includes("?"));
  if (asked) return undefined;

  const text = response.query;
  const mentionsUnit = /(\d+(\.\d+)?\s*(hp|匹|马力))|wall|cassette|window|floor|dinding|siling|tingkap|berdiri|壁挂|天花|窗|座地/i.test(
    text,
  );

  switch (response.intent) {
    case "problem":
      return mentionsUnit
        ? locale === "en"
          ? "When did it start, and does it happen all the time or only at night or on hot afternoons?"
          : locale === "ms"
            ? "Bila ia bermula, dan adakah ia berlaku sepanjang masa atau hanya pada waktu malam atau petang panas?"
            : "什么时候开始的？是一直发生，还是只在夜间或午后炎热时出现？"
        : locale === "en"
          ? "To narrow it down: which brand and horsepower is the unit, and is it a wall-mounted, cassette or window type?"
          : locale === "ms"
            ? "Untuk mengecilkan skop: jenama dan kuasa kuda unit itu, dan jenisnya dinding, cassette atau tingkap?"
            : "为了缩小范围：这台空调是什么品牌、几匹？壁挂、天花嵌入式还是窗式？";
    case "sizing":
      return locale === "en"
        ? "How large is the room in square metres, is it a bedroom or living room, and does the afternoon sun hit the window?"
        : locale === "ms"
          ? "Berapa luas bilik dalam meter persegi, bilik tidur atau ruang tamu, dan adakah matahari petang masuk ke tingkap?"
          : "房间大约多少平方米？是卧室还是客厅？下午的阳光会照进窗户吗？";
    case "price":
      return locale === "en"
        ? "How many units, what type and horsepower are they, and which area are you in? That is what the written quotation turns on."
        : locale === "ms"
          ? "Berapa unit, jenis dan kuasa kudanya, dan di kawasan mana? Itu yang menentukan sebut harga bertulis."
          : "需要处理几台？机型与匹数是多少？在哪个地区？这些决定书面报价。";
    case "service":
      return locale === "en"
        ? "How many units, what type, and when was the last chemical wash? Servicing and a wash are different jobs."
        : locale === "ms"
          ? "Berapa unit, jenis apa, dan bila cuci kimia terakhir? Servis biasa dan cuci kimia ialah kerja berbeza."
          : "几台、什么机型、上次化学清洗是什么时候？常规保养与化学清洗是不同的工作。";
    default:
      return undefined;
  }
}

/** The deterministic answer. */
function composeSiteAnswer(
  response: SearchResponse,
  locale: Locale,
  history: AiTurn[],
): { reply: string; hits: SearchHit[]; clarifying?: string; safety?: string } {
  const ui = searchUi[locale];
  const hits = response.hits;
  const primary = hits[0];

  if (!primary) {
    const suggestions = response.suggestions.slice(0, 4).map((item) => item.label);
    return {
      reply:
        locale === "en"
          ? `I could not find that in the site content. Try one of these: ${suggestions.join(", ")}. For anything the pages do not cover, the technical team can confirm it once they see the unit.`
          : locale === "ms"
            ? `Saya tidak menemui itu dalam kandungan laman. Cuba salah satu: ${suggestions.join(", ")}. Untuk perkara yang tiada dalam halaman, pasukan teknikal boleh mengesahkannya selepas melihat unit.`
            : `本站内容中没有找到相关资料。可以试试：${suggestions.join("、")}。页面未涵盖的问题，技术团队查看机器后可以确认。`,
      hits,
    };
  }

  const lines: string[] = [];
  lines.push(`${primary.title} — ${primary.summary}`);

  const answer = primary.answer;
  if (answer?.causes?.length) {
    lines.push("");
    lines.push(`${ui.causesTitle}:`);
    for (const cause of answer.causes.slice(0, 3)) {
      lines.push(`• ${cause.title}${cause.body ? ` — ${truncate(cause.body, 170)}` : ""}`);
    }
  }

  if (answer?.checks?.length) {
    lines.push("");
    lines.push(`${ui.checksTitle}:`);
    for (const check of answer.checks.slice(0, 3)) lines.push(`• ${check}`);
  }

  if (answer?.includes?.length && !answer.causes?.length) {
    lines.push("");
    lines.push(`${ui.includesTitle}:`);
    for (const item of answer.includes.slice(0, 4)) lines.push(`• ${item}`);
  }

  if (answer?.prices?.length) {
    lines.push("");
    lines.push(`${ui.pricesTitle}:`);
    for (const line of answer.prices.slice(0, 3)) lines.push(`• ${line.label} — ${line.price}`);
    lines.push(ui.priceNote);
  }

  if (answer?.next && answer.next !== ui.priceNote) {
    lines.push("");
    lines.push(answer.next);
  }

  if (response.safetyAlert) lines.unshift(`${ui.safetyTitle}: ${response.safetyAlert}`, "");

  return {
    reply: lines.join("\n"),
    hits,
    clarifying: clarifyingQuestion(response, locale, history),
    safety: response.safetyAlert ?? answer?.safety,
  };
}

const RULES = `You are the ALFAZAL AIR CARE air-conditioning assistant for a Malaysian air-cond service company in Kuala Lumpur and Selangor.
Rules, without exception:
- Use only the SITE MATERIAL below. If it does not contain the answer, say the technical team must confirm it. Never guess.
- Never invent or adjust prices, warranties, certifications, phone numbers, response times or availability.
- Prices in the material are published starting rates; say the final figure is confirmed in writing before work starts.
- Never state a diagnosis as certain, and never tell anyone to open an electrical panel, handle refrigerant or work on a live unit.
- Never confirm a booking, a date or an arrival time. Collect name, area, phone, brand, horsepower and photos, and say the technical team will contact them.
- Working hours are Monday to Saturday, 09:00 to 19:00. The workmanship warranty is one month. Do not promise more.
- Answer in the language requested, in at most 150 words, plain text, at most one short list.
- End with one useful follow-up question when details are missing.`;

function buildMaterial(hits: SearchHit[]): string {
  return hits
    .slice(0, 5)
    .map((hit, index) => {
      const parts = [`[${index + 1}] ${hit.title} (${hit.kind}) — ${hit.href}`, hit.summary];
      if (hit.answer?.causes?.length) {
        parts.push(
          `Causes: ${hit.answer.causes
            .slice(0, 3)
            .map((cause) => cause.title)
            .join("; ")}`,
        );
      }
      if (hit.answer?.includes?.length) parts.push(`Includes: ${hit.answer.includes.slice(0, 4).join("; ")}`);
      if (hit.answer?.prices?.length) {
        parts.push(
          `Published rates: ${hit.answer.prices
            .slice(0, 4)
            .map((line) => `${line.label} ${line.price}`)
            .join("; ")}`,
        );
      }
      if (hit.answer?.faqs?.length) {
        parts.push(
          `FAQ: ${hit.answer.faqs
            .slice(0, 2)
            .map((faq) => `${faq.question} ${truncate(faq.answer, 220)}`)
            .join(" | ")}`,
        );
      }
      return parts.join("\n");
    })
    .join("\n\n");
}

export interface AskInput {
  question: string;
  locale: Locale;
  history?: AiTurn[];
  /** The query the visitor arrived with, so a follow-up keeps its context. */
  contextQuery?: string;
}

export async function askAssistant({ question, locale, history = [], contextQuery }: AskInput): Promise<AssistantReply> {
  const ui = searchUi[locale];
  const clean = question.replace(/\s+/g, " ").trim().slice(0, MAX_QUESTION);

  const direct = runSearch(clean, locale);
  const response =
    direct.hits.length > 0
      ? direct
      : contextQuery
        ? runSearch(`${contextQuery} ${clean}`, locale)
        : direct;

  const site = composeSiteAnswer(response, locale, history);
  const links = uniqueLinks(site.hits);

  if (aiEnabled()) {
    try {
      const text = await callAssistant({
        locale,
        system: `${RULES}\n\nSITE MATERIAL:\n${buildMaterial(site.hits)}`,
        history,
        prompt: clean,
      });
      return {
        reply: text,
        links,
        followUps: response.followUps,
        clarifying: undefined,
        safety: site.safety,
        source: "ai",
        disclaimer: ui.assistantDisclaimer,
        intent: response.intent,
      };
    } catch {
      // Fall through to the deterministic answer — visitors never see the error.
    }
  }

  return {
    reply: site.reply,
    links,
    followUps: response.followUps,
    clarifying: site.clarifying,
    safety: site.safety,
    source: "site",
    disclaimer: ui.assistantDisclaimer,
    intent: response.intent,
  };
}
