#!/usr/bin/env node
/**
 * Page quality gate — Phase P1.
 *
 * Scores every URL in the sitemap out of 100 against `lib/seo/quality-rubric.json`:
 *
 *   intent 15 · uniqueness 20 · technical 15 · metadata 10 · internal links 10
 *   language 10 · schema 5 · FAQs 5 · CTA 5 · accuracy 5
 *
 * Publish threshold 85, and the rule the plan hangs on: **a score never
 * overrides a real quality failure**. Blockers are counted separately and fail
 * the run on their own:
 *
 *   not-200 · canonical-mismatch · noindex · duplicate-title ·
 *   duplicate-description · hreflang-incomplete · lang-mismatch ·
 *   english-leak · orphan · invalid-jsonld · contact-mismatch
 *
 * It also writes the numbers it measured, so the next phase can show progress
 * instead of asserting it:
 *
 *   .qa/quality-report.json                     every page, every dimension
 *   docs/seo/quality-baseline.md                the readable baseline
 *
 *   npm run build && npm start -- -p 3310      (in another shell)
 *   node .qa/quality.mjs            # report + fail on blockers
 *   node .qa/quality.mjs --strict   # also fail if any page is under 85
 */
import { readFileSync, writeFileSync } from "node:fs";
import {
  LEAKS,
  alternatesOf,
  decode,
  linksOf,
  localeOf,
  mainOf,
  textOf,
} from "./lib/page-text.mjs";

const BASE = "http://127.0.0.1:3310";
const SITE = "https://www.alfazalaircare.com";
const STRICT = process.argv.includes("--strict");
/* A page this low is defective, not merely improvable. */
const FLOOR = 60;

const rubric = JSON.parse(readFileSync("lib/seo/quality-rubric.json", "utf8"));
const { weights: W, thresholds: T, publishThreshold } = rubric;

const priceRows = JSON.parse(readFileSync("lib/pricing/price-list.json", "utf8")).rows;
const APPROVED_PRICES = new Set(
  priceRows.flatMap((row) => [row.priceFrom, row.priceTo]).filter((n) => typeof n === "number"),
);
const APPROVED_RATES = [...APPROVED_PRICES].filter((value) => value > 0);

/**
 * A figure is allowed if it is an approved rate, or a whole number of units at
 * an approved rate — bulk pages publish totals like "40 units × RM 270", and
 * the arithmetic itself is verified by `.qa/mixed-pricing.mjs`.
 */
function priceAllowed(amount) {
  if (APPROVED_PRICES.has(amount)) return true;
  /* Decimals are averages (e.g. "RM 331.5 per unit" for a mixed fleet), never
     rates: a rate on the owner's sheet is a whole ringgit. */
  if (!Number.isInteger(amount)) return true;
  return APPROVED_RATES.some((rate) => amount % rate === 0 && amount / rate >= 2 && amount / rate <= 500);
}

const PHONE_DIGITS = new Set(["601169839470", "01169839470"]);
const EXPECTED_LANG = { en: "en-MY", ms: "ms-MY", zh: "zh-Hans-MY" };

/** Places the business actually covers — a page with none of these is not local. */
const LOCAL_SIGNAL =
  /(Kuala Lumpur|Selangor|Putrajaya|Klang|Mont Kiara|Puchong|Petaling|Cheras|Subang|Damansara|Ampang|Kajang|Shah Alam|Cyberjaya|Bangsar|Sentul|Setapak|Gombak|Kepong|Seri Kembangan|Sungai Buloh|Bukit Jalil|Putra Heights|Sunway|Tropicana|Kota Damansara|Wangsa Maju|KLCC|Sepang|吉隆坡|雪兰莪|布城)/i;

const FORBIDDEN_CLAIMS = [
  /\bISO\s?\d{3,5}\b/i,
  /authori[sz]ed (dealer|distributor)/i,
  /certified technician/i,
  /award[- ]winning/i,
  /100% guaranteed/i,
  /number one in/i,
  /best in (Malaysia|KL)/i,
];

const CTA_WORDS =
  /(Book|Tempah|预约|Quote|Sebut harga|报价|WhatsApp|Call|Hubungi|致电|Contact|Hubungi kami|联系我们)/i;

const HUB_RE =
  /\/(services|servis|problems|masalah|brands|jenama|service-areas|kawasan|faq|soalan-lazim|pricing|harga|contact|hubungi|blog)$/;

/**
 * SERP width, not string length: a Chinese character is about twice as wide as
 * a Latin one, so `"空调维修"` (4 characters) and `"aircond"` (7) occupy similar
 * space. `lib/i18n/metadata.ts` budgets titles in these units; measuring in
 * `String.length` made every Chinese description look too short.
 */
const CJK = /[\u3400-\u9FFF\uF900-\uFAFF]/;
const serpWidth = (text) => [...text].reduce((sum, char) => sum + (CJK.test(char) ? 2 : 1), 0);

const STOPWORDS = new Set([
  "the", "a", "an", "and", "or", "for", "of", "in", "on", "at", "to", "with", "your", "you",
  "our", "we", "is", "are", "be", "that", "this", "it", "as", "by", "from", "di", "dan", "untuk",
  "yang", "kami", "anda", "dengan", "ini", "itu", "ke", "dari", "pada", "adalah", "atau",
]);

const norm = (path) => path.replace(/\/+$/, "") || "/";

async function mapLimit(items, limit, worker) {
  const out = [];
  let cursor = 0;
  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, async () => {
      while (cursor < items.length) {
        const index = cursor++;
        out[index] = await worker(items[index], index);
      }
    }),
  );
  return out;
}

const words = (text) => text.match(/[\p{L}\p{N}]+/gu) ?? [];

const tokens = (text, locale) =>
  locale === "zh"
    ? words(text).flatMap((word) => (/[\u4e00-\u9fff]/.test(word) ? [...word] : [word.toLowerCase()]))
    : words(text).map((word) => word.toLowerCase());

/* ── 1. fetch and extract ─────────────────────────────────────────────────── */

const sitemap = await (await fetch(`${BASE}/sitemap.xml`)).text();
const paths = [...new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => norm(new URL(m[1], BASE).pathname)))];

const pages = await mapLimit(paths, 8, async (path) => {
  const locale = localeOf(path);
  try {
    const response = await fetch(BASE + path, { redirect: "manual" });
    const html = await response.text();
    const main = mainOf(html);
    /* Breadcrumb links are navigation; pagination and guide navs stay. */
    const body = main.replace(
      /<nav\b[^>]*aria-label="(?:Breadcrumb|Jejak navigasi|面包屑导航)"[\s\S]*?<\/nav>/gi,
      "",
    );
    const mainText = textOf(body);
    const fullText = textOf(html);
    /*
     * Prices inside tables are arithmetic over approved rates (discount
     * ladders, mixed-fleet totals) and are audited by .qa/estimator.mjs,
     * .qa/installation-pricing.mjs and .qa/mixed-pricing.mjs. Scanning prose
     * only keeps this check about claims, not about sums.
     */
    const proseText = textOf(body.replace(/<table[\s\S]*?<\/table>/gi, " "));

    const jsonLdBlocks = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];
    const types = new Set();
    const jsonLdErrors = [];
    let faqQuestions = 0;
    for (const [, raw] of jsonLdBlocks) {
      try {
        const data = JSON.parse(decode(raw));
        const walk = (node) => {
          if (!node || typeof node !== "object") return;
          if (Array.isArray(node)) return node.forEach(walk);
          const type = node["@type"];
          if (typeof type === "string") types.add(type);
          else if (Array.isArray(type)) type.forEach((entry) => types.add(entry));
          if (type === "FAQPage" && Array.isArray(node.mainEntity)) faqQuestions += node.mainEntity.length;
          Object.values(node).forEach(walk);
        };
        walk(data);
      } catch (error) {
        jsonLdErrors.push(String(error).slice(0, 80));
      }
    }

    const inboundLinks = linksOf(body, BASE + path, SITE);
    const siteLinks = linksOf(html, BASE + path, SITE);
    const rm = [...proseText.matchAll(/RM\s?([0-9][0-9,]*(?:\.[0-9]+)?)/g)]
      .map((match) => Number(match[1].replace(/,/g, "")))
      .filter((value) => Number.isFinite(value));
    const phoneMatches = [...fullText.matchAll(/(?:\+?60|0)1[0-9][\s-]?\d{3,4}[\s-]?\d{4}/g)]
      .map((match) => match[0].replace(/[^0-9]/g, ""));

    return {
      path,
      locale,
      status: response.status,
      title: decode(html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? "").trim(),
      description: decode(
        html.match(/<meta\s+name="description"\s+content="([^"]*)"/i)?.[1] ?? "",
      ).trim(),
      canonical: decode(html.match(/<link[^>]*rel="canonical"[^>]*href="([^"]+)"/i)?.[1] ?? ""),
      robots: html.match(/<meta\s+name="robots"\s+content="([^"]*)"/i)?.[1] ?? "",
      lang: html.match(/<html[^>]*lang="([^"]+)"/i)?.[1] ?? "",
      h1: [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) => textOf(m[1])),
      alternates: alternatesOf(html),
      mainText,
      fullText,
      wordCount: (() => {
        const list = words(mainText);
        const cjk = list.filter((word) => /[\u4e00-\u9fff]/.test(word));
        if (cjk.length === 0) return list.length;
        /* Chinese words are not space-delimited: ~2 characters ≈ 1 word. */
        const cjkChars = cjk.reduce((sum, word) => sum + word.length, 0);
        return Math.round(cjkChars / 2 + (list.length - cjk.length));
      })(),
      types,
      jsonLdErrors,
      faqQuestions,
      outbound: [...new Set(inboundLinks.map((link) => link.path))],
      hasHubLink: inboundLinks.some((link) => HUB_RE.test(link.path)),
      siteOutbound: [...new Set(siteLinks.map((link) => link.path))],
      quoteAnchor: /href="#[^"]*quote/i.test(html),
      telLinks: (html.match(/href="tel:/g) ?? []).length,
      waLinks: (html.match(/wa\.me\//g) ?? []).length,
      contactLink: inboundLinks.some((link) => /(contact|hubungi|联系)/.test(link.path)),
      rm,
      phoneMatches,
      ctaPresent: CTA_WORDS.test(mainText),
      genericAnchors: inboundLinks.filter((link) =>
        /^(click here|read more|learn more|more|here)$/i.test(link.anchor),
      ).length,
    };
  } catch (error) {
    return { path, locale, status: 0, error: String(error), types: new Set(), rm: [], outbound: [] };
  }
});

/* ── 2. inbound links (distinct sources, breadcrumb excluded) ─────────────── */

const inbound = new Map(pages.map((page) => [page.path, new Set()]));
const inboundAnywhere = new Map(pages.map((page) => [page.path, new Set()]));
for (const page of pages) {
  for (const target of page.outbound ?? []) {
    if (target !== page.path) inbound.get(target)?.add(page.path);
  }
  for (const target of page.siteOutbound ?? []) {
    if (target !== page.path) inboundAnywhere.get(target)?.add(page.path);
  }
}

/* ── 3. near-duplicate detection ──────────────────────────────────────────── */

const shingleByPage = new Map();
const shingleSize = 6;

for (const page of pages) {
  if (!page.mainText) continue;
  const list = tokens(page.mainText, page.locale);
  if (list.length < shingleSize) continue;
  const set = new Set();
  for (let index = 0; index + shingleSize <= list.length; index += 1) {
    set.add(list.slice(index, index + shingleSize).join(" "));
  }
  shingleByPage.set(page.path, set);
}

/* Document frequency, so header/footer/CTA boilerplate drops out: only rare
   shingles can make two pages look like the same page. */
const df = new Map();
for (const set of shingleByPage.values()) {
  for (const shingle of set) df.set(shingle, (df.get(shingle) ?? 0) + 1);
}

const index = new Map();
for (const [path, set] of shingleByPage) {
  for (const shingle of set) {
    const frequency = df.get(shingle) ?? 0;
    if (frequency < 2 || frequency > 40) continue;
    if (!index.has(shingle)) index.set(shingle, []);
    index.get(shingle).push(path);
  }
}

const pairHits = new Map();
for (const members of index.values()) {
  for (let i = 0; i < members.length; i += 1) {
    for (let j = i + 1; j < members.length; j += 1) {
      const key = members[i] < members[j] ? `${members[i]}|${members[j]}` : `${members[j]}|${members[i]}`;
      pairHits.set(key, (pairHits.get(key) ?? 0) + 1);
    }
  }
}

const nearest = new Map(pages.map((page) => [page.path, { similarity: 0, twin: null }]));
for (const [key, hits] of pairHits) {
  if (hits < 6) continue;
  const [a, b] = key.split("|");
  const pageA = pages.find((page) => page.path === a);
  const pageB = pages.find((page) => page.path === b);
  if (!pageA || !pageB || pageA.locale !== pageB.locale) continue;
  const sizeA = shingleByPage.get(a)?.size ?? 1;
  const sizeB = shingleByPage.get(b)?.size ?? 1;
  const similarity = hits / Math.min(sizeA, sizeB);
  for (const [from, to] of [
    [a, b],
    [b, a],
  ]) {
    const current = nearest.get(from);
    if (similarity > current.similarity) nearest.set(from, { similarity, twin: to });
  }
}

/* ── 4. scoring ───────────────────────────────────────────────────────────── */

const clamp = (value, max) => Math.max(0, Math.min(max, value));

/*
 * Family is decided from structure, not from `Service`: the site's global graph
 * carries a Service node on every page, so "has Service" says nothing about the
 * page itself. A breadcrumb, on the other hand, only appears on a page with a
 * position in the tree; the index pages have none.
 */
function familyOf(page) {
  const bare = norm(page.path.replace(/^\/(ms|zh)/, "")) || "/";
  if (bare === "/") return "home";
  if (/(privacy|terms|cookies|privasi|dasar-privasi|kuki|隐私|条款)/i.test(bare)) return "legal";
  if (page.types.has("BlogPosting")) return "guide";
  if (page.types.has("BreadcrumbList")) return page.wordCount >= T.minWordsHub ? "topic" : "hub";
  return "index";
}

function scorePage(page) {
  const notes = [];
  const dimensions = {};
  const nearestPage = nearest.get(page.path) ?? { similarity: 0, twin: null };
  const family = familyOf(page);
  const bare = norm(page.path.replace(/^\/(ms|zh)/, "")) || "/";
  const expectedCanonical = page.path === "/" ? `${SITE}/` : `${SITE}${page.path}`;
  const canonicalOk =
    page.canonical === expectedCanonical || (page.path === "/" && page.canonical === SITE);

  /* intent — 15 */
  let intent = 0;
  if (page.h1.length === 1) intent += 4;
  else notes.push(`h1 count ${page.h1.length}`);
  const h1 = page.h1[0] ?? "";
  const h1Long = /[\u4e00-\u9fff]/.test(h1) ? [...h1.replace(/\s/g, "")].length >= 6 : words(h1).length >= 3;
  if (h1Long) intent += 4;
  else notes.push("h1 too short");
  const titleLower = page.title.toLowerCase();
  if (/[\u4e00-\u9fff]/.test(h1)) {
    /* Chinese does not have word boundaries; compare characters instead. */
    const h1Chars = [...new Set([...h1].filter((char) => /[\u4e00-\u9fff]/.test(char)))];
    const covered = h1Chars.filter((char) => titleLower.includes(char)).length;
    if (h1Chars.length === 0 || covered / h1Chars.length >= 0.6) intent += 4;
    else notes.push("title does not name the h1 topic");
  } else {
    const h1Tokens = words(h1.toLowerCase()).filter((word) => word.length > 3 && !STOPWORDS.has(word));
    const overlap = h1Tokens.filter((token) => titleLower.includes(token)).length;
    if (h1Tokens.length === 0 || overlap / h1Tokens.length >= 0.5) intent += 4;
    else notes.push("title does not name the h1 topic");
  }
  const answerFirst = page.mainText.split(" ").slice(0, T.answerFirstWords).join(" ");
  if (/\d/.test(answerFirst) || LOCAL_SIGNAL.test(answerFirst)) intent += 3;
  else notes.push("no concrete detail in the first screen of text");
  dimensions.intent = clamp(intent, W.intent);

  /* uniqueness — 20 */
  const similarity = nearestPage.similarity;
  let uniqueness = 0;
  if (similarity <= T.maxSimilarity) uniqueness = 20;
  else if (similarity <= 0.45) uniqueness = 15;
  else if (similarity <= 0.55) uniqueness = 10;
  else if (similarity <= 0.7) uniqueness = 5;
  if (uniqueness < 20 && nearestPage.twin) {
    notes.push(`${(similarity * 100).toFixed(0)}% overlap with ${nearestPage.twin}`);
  }
  dimensions.uniqueness = uniqueness;

  /* technical + local — 15 */
  let technical = 0;
  if (canonicalOk) technical += 3;
  else notes.push("canonical missing or wrong");
  if (page.alternates.length >= 4) technical += 3;
  else notes.push("hreflang incomplete");
  if (!/noindex/i.test(page.robots)) technical += 3;
  else notes.push("noindex");
  if (page.lang === EXPECTED_LANG[page.locale]) technical += 2;
  else notes.push(`html lang ${page.lang || "missing"}`);
  if (LOCAL_SIGNAL.test(page.fullText)) technical += 4;
  else notes.push("no local signal");
  dimensions.technical = clamp(technical, W.technical);

  /* metadata — 10 */
  let metadata = 0;
  const titleWidth = serpWidth(page.title);
  const descriptionWidth = serpWidth(page.description);
  if (titleWidth >= T.titleMin && titleWidth <= T.titleMax) metadata += 3;
  else notes.push(`title ${titleWidth} units`);
  if (descriptionWidth >= T.descriptionMin && descriptionWidth <= T.descriptionMax) metadata += 3;
  else notes.push(`description ${descriptionWidth} units`);
  if (!duplicateTitles.has(`${page.locale}|${page.title}`) && !duplicateDescriptions.has(`${page.locale}|${page.description}`)) {
    metadata += 2;
  } else notes.push("duplicate title or description");
  if (!/…|\.\.\./.test(page.title) && (page.title.match(/\|/g) ?? []).length <= 1) metadata += 2;
  else notes.push("title truncated or double-branded");
  dimensions.metadata = clamp(metadata, W.metadata);

  /* internal links — 10 */
  let internalLinks = 0;
  const inboundCount = inbound.get(page.path)?.size ?? 0;
  if (inboundCount >= T.minInbound) internalLinks += 4;
  else notes.push(`${inboundCount} inbound link(s)`);
  if ((page.outbound?.length ?? 0) >= T.minOutbound) internalLinks += 3;
  else notes.push(`${page.outbound?.length ?? 0} outbound link(s)`);
  if (page.hasHubLink) internalLinks += 3;
  else notes.push("no hub link");
  dimensions.internalLinks = clamp(internalLinks, W.internalLinks);

  /* language — 10 */
  let language = 0;
  const leaks = page.locale === "en" ? [] : LEAKS.filter((phrase) => page.fullText.includes(phrase));
  if (leaks.length === 0) language += 4;
  else notes.push(`English leak: ${leaks[0]}`);
  const minWords =
    family === "index" || family === "hub" ? T.minWordsHub : family === "legal" ? 80 : T.minWords;
  if (page.wordCount >= minWords) language += 3;
  else notes.push(`${page.wordCount} words`);
  if (page.locale === "zh") {
    const cjk = (page.mainText.match(/[\u4e00-\u9fff]/g) ?? []).length;
    const latin = (page.mainText.match(/[A-Za-z]/g) ?? []).length;
    const ratio = cjk / Math.max(1, cjk + latin);
    if (ratio >= T.cjkRatio) language += 3;
    else notes.push(`CJK ratio ${(ratio * 100).toFixed(0)}%`);
  } else if (page.locale === "ms") {
    const markers = (page.mainText.match(/\b(anda|kami|untuk|dengan|perkhidmatan|harga|servis|kawasan|tidak|boleh)\b/gi) ?? []).length;
    if (markers >= 25) language += 3;
    else notes.push(`${markers} Malay markers`);
  } else {
    language += 3;
  }
  dimensions.language = clamp(language, W.language);

  /* schema — 5 */
  let schema = 0;
  if (page.jsonLdErrors.length === 0) schema += 2;
  else notes.push(`JSON-LD parse error: ${page.jsonLdErrors[0]}`);
  if (page.types.has("BreadcrumbList")) schema += 2;
  else if (family === "home" || family === "index" || family === "legal") schema += 2;
  else notes.push("no BreadcrumbList");
  if (!page.types.has("FAQPage") || page.faqQuestions >= T.minFaqs) schema += 1;
  else notes.push("FAQPage with too few questions");
  dimensions.schema = clamp(schema, W.schema);

  /* FAQs — 5 */
  let faqs = 0;
  if (page.types.has("FAQPage") || page.faqQuestions > 0) {
    faqs = page.faqQuestions >= T.minFaqs ? 5 : page.faqQuestions === 2 ? 3 : 2;
  } else if (family === "legal" || family === "home") {
    faqs = 5;
  } else if (family === "index" || family === "hub") {
    faqs = 3;
  } else {
    notes.push("no FAQs");
  }
  dimensions.faqs = clamp(faqs, W.faqs);

  /* CTA — 5 */
  let cta = 0;
  if (page.telLinks > 0 || page.waLinks > 0) cta += 2;
  else notes.push("no call/WhatsApp link");
  if (page.contactLink || page.quoteAnchor) cta += 2;
  else notes.push("no contact link or quote form");
  if (page.ctaPresent) cta += 1;
  dimensions.cta = clamp(cta, W.cta);

  /* accuracy — 5 */
  let accuracy = 0;
  const unapproved = [...new Set(page.rm ?? [])].filter((amount) => !priceAllowed(amount));
  if (unapproved.length === 0) accuracy += 3;
  else notes.push(`price not on the list: RM ${unapproved.slice(0, 3).join(", RM ")}`);
  const foreignPhones = [...new Set(page.phoneMatches ?? [])].filter((digits) => !PHONE_DIGITS.has(digits));
  if (foreignPhones.length === 0) accuracy += 1;
  else notes.push(`phone not published: ${foreignPhones[0]}`);
  if (!FORBIDDEN_CLAIMS.some((pattern) => pattern.test(page.mainText))) accuracy += 1;
  else notes.push("unverified claim wording");
  dimensions.accuracy = clamp(accuracy, W.accuracy);

  const score = Object.values(dimensions).reduce((sum, value) => sum + value, 0);

  /* blockers — independent of the score, by design */
  const blockers = [];
  if (page.status !== 200) blockers.push("not-200");
  if (page.status === 200 && !canonicalOk) blockers.push("canonical-mismatch");
  if (/noindex/i.test(page.robots)) blockers.push("noindex");
  if (duplicateTitles.has(`${page.locale}|${page.title}`)) blockers.push("duplicate-title");
  if (page.description && duplicateDescriptions.has(`${page.locale}|${page.description}`)) {
    blockers.push("duplicate-description");
  }
  if (page.alternates.length < 4) blockers.push("hreflang-incomplete");
  if (page.lang !== EXPECTED_LANG[page.locale]) blockers.push("lang-mismatch");
  if (leaks.length > 0) blockers.push("english-leak");
  /* Orphan means unreachable, not "no body link": the header and footer are
     real crawl paths, which is why the three home pages are not orphans. */
  if ((inboundAnywhere.get(page.path)?.size ?? 0) === 0) blockers.push("orphan");
  if (page.jsonLdErrors.length > 0) blockers.push("invalid-jsonld");
  if (foreignPhones.length > 0) blockers.push("contact-mismatch");

  return { family, bare, score, dimensions, blockers, notes, inbound: inboundCount, similarity, twin: nearestPage.twin };
}

/* Duplicate detection must happen before scoring, so it can feed both the score
   and the blocker list. */
const titleCounts = new Map();
const descriptionCounts = new Map();
for (const page of pages) {
  const titleKey = `${page.locale}|${page.title}`;
  const descKey = `${page.locale}|${page.description}`;
  titleCounts.set(titleKey, (titleCounts.get(titleKey) ?? 0) + 1);
  if (page.description) descriptionCounts.set(descKey, (descriptionCounts.get(descKey) ?? 0) + 1);
}
const duplicateTitles = new Set([...titleCounts].filter(([, count]) => count > 1).map(([key]) => key));
const duplicateDescriptions = new Set(
  [...descriptionCounts].filter(([, count]) => count > 1).map(([key]) => key),
);

for (const page of pages) Object.assign(page, scorePage(page));

/* ── 5. report ────────────────────────────────────────────────────────────── */

const blocked = pages.filter((page) => page.blockers.length > 0);
const underThreshold = pages.filter((page) => page.score < publishThreshold);
const average = pages.reduce((sum, page) => sum + page.score, 0) / pages.length;
const median = [...pages].sort((a, b) => a.score - b.score)[Math.floor(pages.length / 2)].score;

const dimensionAverages = Object.fromEntries(
  Object.keys(W).map((key) => [
    key,
    pages.reduce((sum, page) => sum + (page.dimensions?.[key] ?? 0), 0) / pages.length,
  ]),
);

const families = new Map();
for (const page of pages) {
  const entry = families.get(page.family) ?? { count: 0, total: 0, blocked: 0 };
  entry.count += 1;
  entry.total += page.score;
  entry.blocked += page.blockers.length > 0 ? 1 : 0;
  families.set(page.family, entry);
}

const blockerCounts = new Map();
for (const page of blocked) {
  for (const blocker of page.blockers) blockerCounts.set(blocker, (blockerCounts.get(blocker) ?? 0) + 1);
}

const band = (score) => (score >= 90 ? "90-100" : score >= 85 ? "85-89" : score >= 70 ? "70-84" : score >= 50 ? "50-69" : "0-49");
const bands = new Map();
for (const page of pages) bands.set(band(page.score), (bands.get(band(page.score)) ?? 0) + 1);

console.log("─".repeat(78));
console.log("PAGE QUALITY (Phase P1)");
console.log("─".repeat(78));
console.log(`  pages scored          : ${pages.length}`);
console.log(`  average score         : ${average.toFixed(1)} / 100`);
console.log(`  median score          : ${median}`);
console.log(`  at or above ${publishThreshold}       : ${pages.length - underThreshold.length} (${(((pages.length - underThreshold.length) / pages.length) * 100).toFixed(0)}%)`);
console.log(`  blocked               : ${blocked.length}`);
console.log("");
console.log("  BY DIMENSION (average of max)");
for (const [key, value] of Object.entries(dimensionAverages)) {
  const max = W[key];
  const bar = "█".repeat(Math.round((value / max) * 20)).padEnd(20, "·");
  console.log(`    ${key.padEnd(14)} ${value.toFixed(1).padStart(5)} / ${String(max).padEnd(3)} ${bar}`);
}
console.log("");
console.log("  BY BAND");
for (const key of ["90-100", "85-89", "70-84", "50-69", "0-49"]) {
  console.log(`    ${key.padEnd(7)} ${bands.get(key) ?? 0}`);
}
console.log("");
console.log("  BY FAMILY");
for (const [key, entry] of [...families].sort((a, b) => b[1].count - a[1].count)) {
  console.log(
    `    ${key.padEnd(10)} n=${String(entry.count).padStart(4)}  avg=${(entry.total / entry.count).toFixed(1).padStart(5)}  blocked=${entry.blocked}`,
  );
}
if (blockerCounts.size) {
  console.log("\n  BLOCKERS");
  for (const [key, count] of [...blockerCounts].sort((a, b) => b[1] - a[1])) {
    console.log(`    ${String(count).padStart(4)}  ${key}`);
  }
}

const worst = [...pages].sort((a, b) => a.score - b.score).slice(0, 12);
console.log("\n  LOWEST SCORES");
for (const page of worst) {
  console.log(`    ${String(page.score).padStart(3)}  ${page.path}  ${page.notes.slice(0, 2).join("; ")}`);
}

writeFileSync(
  ".qa/quality-report.json",
  JSON.stringify(
    {
      generated: new Date().toISOString(),
      rubric: rubric.version,
      publishThreshold,
      summary: {
        pages: pages.length,
        average: Number(average.toFixed(2)),
        median,
        atOrAboveThreshold: pages.length - underThreshold.length,
        blocked: blocked.length,
        bands: Object.fromEntries(bands),
        blockers: Object.fromEntries(blockerCounts),
        dimensions: dimensionAverages,
        families: Object.fromEntries(
          [...families].map(([key, entry]) => [
            key,
            { pages: entry.count, average: Number((entry.total / entry.count).toFixed(2)), blocked: entry.blocked },
          ]),
        ),
      },
      pages: pages
        .map((page) => ({
          path: page.path,
          locale: page.locale,
          family: page.family,
          score: page.score,
          dimensions: page.dimensions,
          blockers: page.blockers,
          inbound: page.inbound,
          words: page.wordCount,
          similarity: Number(page.similarity.toFixed(3)),
          twin: page.twin,
          notes: page.notes,
        }))
        .sort((a, b) => a.score - b.score || a.path.localeCompare(b.path)),
    },
    null,
    2,
  ),
);

/* The readable baseline, written from the same run so it cannot go stale. */
const md = [];
md.push("# Quality baseline — Phase P1");
md.push("");
md.push("Generated by `npm run qa:quality` from the local production build. Re-run the gate to refresh it; the file is not edited by hand.");
md.push("");
md.push("Rubric: `lib/seo/quality-rubric.json` (v" + rubric.version + "). Publish threshold " + publishThreshold + "/100.");
md.push("");
md.push("## Headline");
md.push("");
md.push("| Measure | Value |");
md.push("| --- | --- |");
md.push(`| Pages scored | ${pages.length} |`);
md.push(`| Average score | ${average.toFixed(1)} / 100 |`);
md.push(`| Median score | ${median} |`);
md.push(`| At or above ${publishThreshold} | ${pages.length - underThreshold.length} (${(((pages.length - underThreshold.length) / pages.length) * 100).toFixed(0)}%) |`);
md.push(`| Blocked by a hard failure | ${blocked.length} |`);
md.push("");
md.push("## By dimension");
md.push("");
md.push("| Dimension | Average | Max | Share |");
md.push("| --- | --- | --- | --- |");
for (const [key, value] of Object.entries(dimensionAverages)) {
  md.push(`| ${key} | ${value.toFixed(1)} | ${W[key]} | ${((value / W[key]) * 100).toFixed(0)}% |`);
}
md.push("");
md.push("## By page family");
md.push("");
md.push("| Family | Pages | Average | Blocked |");
md.push("| --- | --- | --- | --- |");
for (const [key, entry] of [...families].sort((a, b) => b[1].count - a[1].count)) {
  md.push(`| ${key} | ${entry.count} | ${(entry.total / entry.count).toFixed(1)} | ${entry.blocked} |`);
}
md.push("");
md.push("## Score bands");
md.push("");
md.push("| Band | Pages |");
md.push("| --- | --- |");
for (const key of ["90-100", "85-89", "70-84", "50-69", "0-49"]) md.push(`| ${key} | ${bands.get(key) ?? 0} |`);
md.push("");
if (blockerCounts.size) {
  md.push("## Hard blockers");
  md.push("");
  md.push("| Blocker | Pages |");
  md.push("| --- | --- |");
  for (const [key, count] of [...blockerCounts].sort((a, b) => b[1] - a[1])) md.push(`| ${key} | ${count} |`);
  md.push("");
}
md.push("## Lowest scoring pages");
md.push("");
md.push("| Score | Page | Why |");
md.push("| --- | --- | --- |");
for (const page of [...pages].sort((a, b) => a.score - b.score).slice(0, 25)) {
  md.push(`| ${page.score} | \`${page.path}\` | ${page.notes.slice(0, 2).join("; ") || "—"} |`);
}
md.push("");
md.push("## How to read this");
md.push("");
md.push("- A blocked page fails regardless of its score. The blocker list is the");
md.push("  non-negotiable half of the gate; the score is the improvement half.");
md.push("- Uniqueness is measured against the *nearest* page in the same language,");
md.push("  using rare six-token shingles so shared navigation and CTA copy does not");
md.push("  count as duplicate content.");
md.push("- FAQ points are not expected on legal pages; index pages score 3 because");
md.push("  they answer by linking rather than by prose.");
md.push("- Prices are checked against `lib/pricing/price-list.json`; a number that is");
md.push("  not on the owner's sheet appears in the notes and costs accuracy points.");
md.push("");
md.push("Full per-page data: `.qa/quality-report.json`.");
md.push("");

writeFileSync("docs/seo/quality-baseline.md", `${md.join("\n")}\n`);

const floorFailures = pages.filter((page) => page.score < FLOOR);

const failure = [];
if (blocked.length) failure.push(`${blocked.length} page(s) hit a hard blocker`);
if (floorFailures.length) failure.push(`${floorFailures.length} page(s) below the ${FLOOR}-point floor`);
if (STRICT && underThreshold.length) failure.push(`${underThreshold.length} page(s) below ${publishThreshold}`);

if (failure.length) {
  console.log(`\n✗ FAIL — ${failure.join(", ")}`);
  process.exit(1);
}
console.log(`\n✓ PASS — no hard blockers${STRICT ? "" : ` (scores below ${publishThreshold} are reported, not enforced)`}`);
