import type { Locale } from "@/lib/i18n/config";

/**
 * Build a meta description that fits what Google actually shows.
 *
 * Latin scripts are pixel-limited around 155–160 **characters**; Chinese
 * characters are roughly twice as wide, so a CJK description of 50 characters
 * occupies about the same line space as 100 Latin ones. Comparing raw
 * `string.length` across scripts is therefore meaningless.
 *
 * This helper measures in "SERP width units": a CJK character counts as 2, a
 * Latin character as 1. A description is trimmed to `max` units, and if the
 * source is shorter than `min` units it is extended with the fallback sentence
 * so a page never ships a six-word description.
 */
const CJK = /[\u3400-\u9FFF\uF900-\uFAFF\u3040-\u30FF\uAC00-\uD7AF]/;

function widthOf(text: string): number {
  let width = 0;
  for (const char of text) width += CJK.test(char) ? 2 : 1;
  return width;
}

/** Trim to a maximum width, cutting on a sentence or word boundary. */
function trimTo(text: string, max: number): string {
  if (widthOf(text) <= max) return text;

  let out = "";
  let width = 0;
  const words = CJK.test(text) ? [...text] : text.split(/(\s+)/);

  for (const word of words) {
    const w = widthOf(word);
    if (width + w > max - 1) break;
    out += word;
    width += w;
  }

  // Prefer to end on a full sentence if one is close to the cut.
  const sentenceEnd = Math.max(out.lastIndexOf(". "), out.lastIndexOf("。"), out.lastIndexOf("！"));
  if (sentenceEnd > out.length * 0.6) return out.slice(0, sentenceEnd + 1).trim();

  return `${out.trim().replace(/[,;:—–-]$/, "")}…`;
}

export interface DescriptionOptions {
  /** Primary text — usually the entity summary. */
  primary: string;
  /** Appended when the primary text is too short to fill the SERP line. */
  fallback?: string;
  /** Maximum width in SERP units. Default 156 (≈ a full Latin line). */
  max?: number;
  /** Minimum width in SERP units before the fallback is appended. Default 110. */
  min?: number;
}

export function serpDescription({
  primary,
  fallback,
  max = 156,
  min = 110,
}: DescriptionOptions): string {
  const base = primary.trim();
  let text = base;

  if (fallback && widthOf(base) < min) {
    const joiner = CJK.test(base) ? "" : " ";
    text = `${base.replace(/[.。]$/, "")}.${joiner}${fallback}`.trim();
  }

  return trimTo(text, max);
}

/** Width in SERP units — exported so the audit script can assert against it. */
export function serpWidth(text: string): number {
  return widthOf(text);
}

/**
 * Per-locale fallback used when a page's own summary is too short.
 * One line each, factual, no keyword stuffing.
 */
export const areaDescriptionFallback: Record<Locale, string> = {
  en: "WhatsApp your postcode for availability, a starting price and access notes for the building.",
  ms: "WhatsApp poskod anda untuk ketersediaan, harga permulaan dan nota akses bangunan.",
  zh: "WhatsApp 传邮区编号，即可取得可预约时段、起价与大楼进出说明。",
};

export const serviceDescriptionFallback: Record<Locale, string> = {
  en: "Fixed price agreed before work, written workmanship warranty, across Kuala Lumpur and Selangor.",
  ms: "Harga tetap dipersetujui sebelum kerja, waranti kerja bertulis, di seluruh Kuala Lumpur dan Selangor.",
  zh: "动工前敲定固定价格，附书面施工保修，覆盖吉隆坡与雪兰莪。",
};

export const problemDescriptionFallback: Record<Locale, string> = {
  en: "Likely causes in order, safe checks you can do yourself, and what a technician tests before quoting.",
  ms: "Punca mengikut urutan, semakan selamat yang anda boleh buat sendiri, dan apa yang juruteknik uji sebelum sebut harga.",
  zh: "按可能性排列的原因、可自行安全检查的项目，以及技师报价前会检测的内容。",
};

/* ── Page titles ─────────────────────────────────────────────────────────── */

const BRAND = "ALFAZAL AIR CARE";

/**
 * Build a title that survives the SERP without losing the brand.
 *
 * The layout template appends `| ALFAZAL AIR CARE`, so a long headline pushes
 * the brand past Google's ~60-character cut and the snippet ends in "…". This
 * trims the *headline* to keep the brand visible, cutting on a clause boundary
 * rather than mid-word. If the headline is short enough it is returned intact.
 */
export function serpTitle(headline: string, max = 62): string {
  const suffix = ` | ${BRAND}`;
  if (widthOf(`${headline}${suffix}`) <= max) return headline;

  const budget = max - widthOf(suffix) - 1; // room for the ellipsis
  if (budget < 20) return headline;

  // Cut on a clause boundary first: colon, dash, comma, then a word.
  const clauseMatch = headline.match(/^.{0,20,}?[?:—–,]/);
  if (clauseMatch && clauseMatch[0].length <= budget) {
    return clauseMatch[0].replace(/[?:—–,]$/, "").trim();
  }

  // Character-accurate cut that respects CJK width.
  let cut = "";
  let width = 0;
  for (const char of headline) {
    const w = CJK.test(char) ? 2 : 1;
    if (width + w > budget - 1) break;
    cut += char;
    width += w;
  }
  const lastSpace = cut.lastIndexOf(" ");
  if (!CJK.test(headline) && lastSpace > cut.length * 0.6) cut = cut.slice(0, lastSpace);
  return `${cut.trim().replace(/[,;:—–-]$/, "")}…`;
}
