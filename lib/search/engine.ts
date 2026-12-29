/**
 * Lexical search engine.
 *
 * Deliberately small and dependency-free: an inverted index over the content
 * directory, prefix matching for half-typed words, one or two edits of typo
 * tolerance, cross-language concept expansion, and an intent classifier that
 * changes which result kinds are promoted.
 *
 * The engine only ever returns documents that exist, with the text that is
 * already on the page. It cannot produce a price, a cause or a service that
 * the site does not publish.
 */
import { locales, type Locale } from "@/lib/i18n/config";
import { popularQueries, searchUi } from "@/lib/search/i18n";
import { searchDocs, brandNames, INDEX_VERSION } from "@/lib/search/docs";
import {
  concepts,
  intentWords,
  safetyPhrases,
  stopwords,
  type Intent,
} from "@/lib/search/concepts";
import {
  containsAlias,
  containsPhrase,
  isSingleCjk,
  normalize,
  termMatches,
  tokenize,
} from "@/lib/search/text";
import type {
  AnswerBullet,
  AnswerPayload,
  DocKind,
  SearchDoc,
  SearchHit,
  SearchResponse,
  SuggestionItem,
} from "@/lib/search/types";

interface FieldPostings {
  title: Map<string, number[]>;
  keyword: Map<string, number[]>;
  body: Map<string, number[]>;
}

interface LocaleIndex extends FieldPostings {
  terms: string[];
  byFirstChar: Map<string, string[]>;
  titleText: string[];
  summaryText: string[];
  bodyText: string[];
}

function addPosting(map: Map<string, number[]>, term: string, docIndex: number) {
  const list = map.get(term);
  if (list) {
    if (list[list.length - 1] !== docIndex) list.push(docIndex);
  } else {
    map.set(term, [docIndex]);
  }
}

function buildLocaleIndex(locale: Locale): LocaleIndex {
  const index: LocaleIndex = {
    title: new Map(),
    keyword: new Map(),
    body: new Map(),
    terms: [],
    byFirstChar: new Map(),
    titleText: [],
    summaryText: [],
    bodyText: [],
  };

  searchDocs.forEach((doc, docIndex) => {
    const title = normalize(doc.title[locale]);
    const summary = normalize(doc.summary[locale]);
    const body = normalize(`${doc.body[locale]} ${doc.keywords[locale].join(" ")}`);
    index.titleText.push(title);
    index.summaryText.push(summary);
    index.bodyText.push(body);

    for (const term of new Set(tokenize(doc.title[locale]))) addPosting(index.title, term, docIndex);
    for (const term of new Set(tokenize(doc.keywords[locale].join(" ")))) {
      addPosting(index.keyword, term, docIndex);
    }
    for (const term of new Set(tokenize(`${doc.body[locale]} ${summary}`))) {
      addPosting(index.body, term, docIndex);
    }
  });

  const all = new Set<string>([...index.title.keys(), ...index.keyword.keys(), ...index.body.keys()]);
  index.terms = [...all].sort();

  for (const term of index.terms) {
    const first = term[0];
    const list = index.byFirstChar.get(first);
    if (list) list.push(term);
    else index.byFirstChar.set(first, [term]);
  }

  return index;
}

const indexes: Record<Locale, LocaleIndex> = Object.fromEntries(
  locales.map((locale) => [locale, buildLocaleIndex(locale)]),
) as Record<Locale, LocaleIndex>;

/** First index whose term is >= target. */
function lowerBound(terms: string[], target: string): number {
  let low = 0;
  let high = terms.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (terms[mid] < target) low = mid + 1;
    else high = mid;
  }
  return low;
}

/** Query terms expanded to indexed terms: exact, prefix, then fuzzy. */
function expand(term: string, index: LocaleIndex): { term: string; weight: number }[] {
  const exact = index.title.has(term) || index.keyword.has(term) || index.body.has(term);
  if (exact) return [{ term, weight: 1 }];

  const out: { term: string; weight: number }[] = [];
  if (term.length >= 3) {
    for (let i = lowerBound(index.terms, term); i < index.terms.length; i += 1) {
      const candidate = index.terms[i];
      if (!candidate.startsWith(term)) break;
      out.push({ term: candidate, weight: 0.8 });
      if (out.length >= 12) break;
    }
  }

  if (term.length >= 5 && out.length < 8) {
    const candidates = index.byFirstChar.get(term[0]) ?? [];
    for (const candidate of candidates) {
      if (Math.abs(candidate.length - term.length) > 2) continue;
      if (termMatches(term, candidate) >= 0.7) out.push({ term: candidate, weight: 0.62 });
      if (out.length >= 24) break;
    }
  }

  return out;
}

/** Concept ids present in a query. */
function detectConcepts(query: string): string[] {
  const haystack = normalize(query);
  const seen = new Set<string>();
  for (const concept of concepts) {
    for (const alias of concept.aliases) {
      if (containsAlias(haystack, alias)) {
        seen.add(concept.id);
        break;
      }
    }
  }
  return [...seen];
}

function detectBrands(query: string): string[] {
  const haystack = normalize(query);
  return brandNames
    .filter((brand) => containsPhrase(haystack, normalize(brand.name)) || containsPhrase(haystack, brand.slug))
    .map((brand) => brand.slug);
}

function detectIntent(query: string, conceptIds: string[], brands: string[]): Intent {
  const haystack = ` ${normalize(query)} `;
  const has = (words: string[]) => words.some((word) => haystack.includes(` ${word} `));

  if (brands.length) return "brand";

  // Sizing beats price when the query is about capacity (`berapa hp untuk bilik`),
  // but a genuine price question with a horsepower in it (`harga pasang 1.5hp`)
  // still reads as a price question.
  const sizingWord = has(intentWords.sizing) || conceptIds.includes("sizing") || conceptIds.includes("btu");
  const priceWord = has(intentWords.price);
  const capacityQuestion = conceptIds.includes("btu") || haystack.includes(" btu ") || haystack.includes(" hp ");
  if (priceWord && !capacityQuestion) return "price";
  if (sizingWord) return "sizing";
  if (priceWord) return "price";
  if (has(intentWords.problem)) return "problem";
  if (has(intentWords.compare)) return "compare";
  if (has(intentWords.contact)) return "contact";
  if (has(intentWords.service)) return "service";
  if (has(intentWords.howto)) return "howto";

  if (conceptIds.includes("price")) return "price";
  if (conceptIds.includes("booking") || conceptIds.includes("contact")) return "contact";
  if (
    conceptIds.some((id) =>
      [
        "not-cooling",
        "water-leaking",
        "noise",
        "smell",
        "no-power",
        "compressor",
        "freezing",
        "weak-airflow",
        "pcb",
        "remote",
        "switching-off",
        "tripping",
        "error-code",
      ].includes(id),
    )
  ) {
    return "problem";
  }
  if (conceptIds.some((id) => ["installation", "servicing", "chemical-wash", "chemical-overhaul", "gas-topup", "repair", "dismantle"].includes(id))) {
    return "service";
  }
  return "general";
}

const INTENT_BOOST: Record<Intent, Partial<Record<DocKind, number>>> = {
  price: { price: 12, service: 5, tool: 3 },
  /*
   * Sizing queries ("1.5HP aircon BTU", "1.5匹 多少 BTU") are calculation
   * requests: the visitor wants a number, not an argument. Tools therefore lead
   * by a wide margin and articles sit under them. Before this, a new bedroom
   * comparison whose title carries "1.5 HP" could outrank the BTU calculator on
   * a query the calculator answers exactly — relevance without usefulness.
   */
  sizing: { tool: 40, faq: 4, post: 3 },
  problem: { problem: 10, service: 4 },
  service: { service: 8, price: 3 },
  brand: { brand: 14, post: 2 },
  compare: { post: 8, faq: 4, tool: 3 },
  howto: { post: 6, faq: 5, problem: 3 },
  contact: { page: 8 },
  general: {},
};

function hasSafety(query: string): boolean {
  const haystack = ` ${normalize(query)} `;
  return safetyPhrases.some(({ phrase }) => haystack.includes(` ${normalize(phrase)} `));
}

const FIELD_WEIGHT = { title: 9, keyword: 6, body: 2 } as const;

/**
 * Words that appear on almost every page and in almost every query. They keep
 * their recall but must not decide the ranking on their own.
 */
const DOMAIN_COMMON = new Set(["aircon", "air", "cond", "unit", "units"]);

/** Concepts that name a fault the site has a dedicated page for. */
const SYMPTOM_CONCEPTS = new Set([
  "not-cooling",
  "water-leaking",
  "noise",
  "smell",
  "no-power",
  "compressor",
  "freezing",
  "weak-airflow",
  "pcb",
  "remote",
  "switching-off",
  "tripping",
  "error-code",
]);

/** Concepts that name a service the site sells. */
const SERVICE_CONCEPTS = new Set([
  "installation",
  "servicing",
  "chemical-wash",
  "chemical-overhaul",
  "gas-topup",
  "repair",
  "dismantle",
  "commercial",
  "residential",
]);

interface ScoredDoc {
  doc: SearchDoc;
  index: number;
  score: number;
  matchedConcepts: string[];
}

function scoreDocs(query: string, locale: Locale): {
  scored: ScoredDoc[];
  conceptIds: string[];
  brands: string[];
  intent: Intent;
} {
  const index = indexes[locale];
  const conceptIds = detectConcepts(query);
  const brands = detectBrands(query);
  const intent = detectIntent(query, conceptIds, brands);
  const normalised = normalize(query);
  const rawTokens = tokenize(query).filter((token) => !stopwords.has(token));
  const tokens = [...new Set(rawTokens)].slice(0, 12);

  const scores = new Map<number, number>();
  const counted = new Set<string>();

  for (const token of tokens) {
    const expanded = expand(token, index);
    for (const { term, weight } of expanded) {
      const fields: [keyof typeof FIELD_WEIGHT, Map<string, number[]>][] = [
        ["title", index.title],
        ["keyword", index.keyword],
        ["body", index.body],
      ];
      for (const [field, postings] of fields) {
        const docs = postings.get(term);
        if (!docs) continue;
        for (const docIndex of docs) {
          const key = `${token}|${docIndex}|${field}`;
          if (counted.has(key)) continue;
          counted.add(key);
          // A lone Chinese character is a weak signal compared with a bigram
          // or a whole Latin word.
          const damping = isSingleCjk(token)
            ? 0.3
            : DOMAIN_COMMON.has(token)
              ? 0.35
              : 1;
          const gain = FIELD_WEIGHT[field] * weight * damping;
          scores.set(docIndex, (scores.get(docIndex) ?? 0) + gain);
        }
      }
    }
  }

  // Phrase bonuses — a query that appears verbatim in a title beats scattered terms.
  if (normalised.length >= 3) {
    for (let docIndex = 0; docIndex < searchDocs.length; docIndex += 1) {
      const title = index.titleText[docIndex];
      if (containsPhrase(title, normalised)) scores.set(docIndex, (scores.get(docIndex) ?? 0) + 16);
      else if (index.summaryText[docIndex].includes(normalised)) {
        scores.set(docIndex, (scores.get(docIndex) ?? 0) + 7);
      } else if (normalised.length >= 4 && index.bodyText[docIndex].includes(normalised)) {
        scores.set(docIndex, (scores.get(docIndex) ?? 0) + 3);
      }
    }
  }

  const scored: ScoredDoc[] = [];
  searchDocs.forEach((doc, docIndex) => {
    let score = scores.get(docIndex) ?? 0;
    if (score <= 0 && !conceptIds.length && !brands.length) return;

    const matchedConcepts = conceptIds.filter(
      (id) => doc.concepts.includes(id) || (id === "brand" && doc.kind === "brand"),
    );
    if (matchedConcepts.length) score += Math.min(matchedConcepts.length, 3) * 5;

    // The page that is *about* the thing must beat an article that mentions it.
    if (doc.kind === "problem" && matchedConcepts.some((id) => SYMPTOM_CONCEPTS.has(id))) {
      score += 12;
    }
    // A page dedicated to exactly this fault outranks any article about it.
    if (doc.primaryConcept && conceptIds.includes(doc.primaryConcept)) score += 14;
    if (doc.kind === "price" && matchedConcepts.includes("price")) score += 6;
    if (doc.kind === "service" && matchedConcepts.some((id) => SERVICE_CONCEPTS.has(id))) {
      score += 8;
    }

    if (brands.length && doc.brand && brands.includes(doc.brand)) score += 18;
    if (brands.length && doc.kind === "brand" && !brands.includes(doc.brand ?? "")) score -= 6;

    score += INTENT_BOOST[intent][doc.kind] ?? 0;

    // Curated priority only nudges, it never outranks relevance.
    score += doc.priority / 40;

    // Hub pages are navigational: useful, but they must not stand in front of
    // the specific page that answers the query.
    if (doc.id.startsWith("page:")) score -= 6;

    if (score >= 5) scored.push({ doc, index: docIndex, score, matchedConcepts });
  });

  scored.sort((a, b) => b.score - a.score || b.doc.priority - a.doc.priority);

  return { scored, conceptIds, brands, intent };
}

function toHit(entry: ScoredDoc, locale: Locale): SearchHit {
  const { doc, score, matchedConcepts } = entry;
  const answer = doc.answer ? pickAnswer(doc.answer, locale) : undefined;
  return {
    id: doc.id,
    kind: doc.kind,
    title: doc.title[locale],
    summary: doc.summary[locale],
    href: doc.href[locale],
    score: Math.round(score * 10) / 10,
    matched: matchedConcepts,
    answer,
    serviceRoute: doc.serviceRoute,
    brand: doc.brand,
  };
}

function pickAnswer(answer: AnswerPayload, locale: Locale) {
  return {
    causes: answer.causes?.[locale],
    checks: answer.checks?.[locale],
    diagnostic: answer.diagnostic?.[locale],
    includes: answer.includes?.[locale],
    prices: answer.prices?.[locale],
    steps: answer.steps?.[locale],
    faqs: answer.faqs?.[locale],
    safety: answer.safety?.[locale],
    next: answer.next?.[locale],
  };
}

function suggestFor(query: string, locale: Locale, hits: SearchHit[]): SuggestionItem[] {
  const q = query.trim();
  if (!q) {
    return popularQueries[locale].slice(0, 6).map((item) => ({ label: item, query: item }));
  }

  const lowered = normalize(q);
  const out: SuggestionItem[] = [];
  const seen = new Set<string>();

  for (const hit of hits.slice(0, 4)) {
    out.push({ label: hit.title, href: hit.href, kind: hit.kind });
    seen.add(normalize(hit.title));
  }

  for (const item of popularQueries[locale]) {
    const label = normalize(item);
    if (label.startsWith(lowered) || (lowered.length >= 3 && label.includes(lowered))) {
      if (seen.has(label)) continue;
      out.push({ label: item, query: item });
      seen.add(label);
    }
  }

  return out.slice(0, 7);
}

function followUpsFor(intent: Intent, conceptsInQuery: string[], locale: Locale): string[] {
  const sets: Record<Locale, Record<string, string[]>> = {
    en: {
      price: ["What does the price include?", "How long does the job take?", "Can you quote in writing?"],
      problem: ["What can I check before booking?", "How much does the repair start at?", "Do you cover my area?"],
      sizing: ["How many HP for my room size?", "What is the difference between inverter and non-inverter?", "What temperature should I set?"],
      service: ["What is included in the service?", "How often should I service?", "What does it cost for 2 units?"],
      brand: ["Do you carry parts for this brand?", "Which faults are common on it?", "How much is installation?"],
      compare: ["Which option suits a bedroom?", "What is the price difference?", "How long does each last?"],
      howto: ["How often should this be done?", "Can I do it myself safely?", "When should I call a technician?"],
      contact: ["What details should I send?", "Do you need photos?", "When will the team reply?"],
      general: ["What services do you offer?", "How much is a chemical wash?", "Do you serve my area?"],
    },
    ms: {
      price: ["Apa yang termasuk dalam harga?", "Berapa lama kerja diambil?", "Boleh dapat sebut harga bertulis?"],
      problem: ["Apa yang boleh saya periksa dahulu?", "Berapa harga permulaan pembaikan?", "Adakah kawasan saya diliputi?"],
      sizing: ["Berapa HP untuk saiz bilik saya?", "Apa beza inverter dan bukan inverter?", "Suhu berapa yang sesuai?"],
      service: ["Apa termasuk dalam servis?", "Berapa kerap perlu servis?", "Berapa kos untuk 2 unit?"],
      brand: ["Adakah alat ganti jenama ini tersedia?", "Kerosakan biasa jenama ini?", "Berapa harga pemasangan?"],
      compare: ["Mana lebih sesuai untuk bilik tidur?", "Apa perbezaan harga?", "Berapa lama setiap satu bertahan?"],
      howto: ["Berapa kerap perlu dibuat?", "Boleh saya buat sendiri dengan selamat?", "Bila perlu panggil juruteknik?"],
      contact: ["Maklumat apa perlu dihantar?", "Perlu gambar?", "Bila pasukan akan membalas?"],
      general: ["Servis apa yang disediakan?", "Berapa harga cuci kimia?", "Adakah kawasan saya diliputi?"],
    },
    zh: {
      price: ["价格包含哪些项目？", "施工需要多久？", "可以提供书面报价吗？"],
      problem: ["预约前我可以先检查什么？", "维修起步价是多少？", "我的地区有服务吗？"],
      sizing: ["我的房间应该选几匹？", "变频和定频有什么区别？", "温度设多少合适？"],
      service: ["服务包含什么？", "多久需要保养一次？", "两台机器的价格？"],
      brand: ["这个品牌的零件有货吗？", "常见故障有哪些？", "安装价格多少？"],
      compare: ["卧室更适合哪一种？", "价格差多少？", "各自能用多久？"],
      howto: ["多久需要做一次？", "我可以自己安全操作吗？", "什么时候该找技师？"],
      contact: ["需要提供哪些资料？", "需要照片吗？", "团队何时回复？"],
      general: ["你们提供哪些服务？", "化学清洗多少钱？", "我的地区有服务吗？"],
    },
  };

  const set = sets[locale][intent] ?? sets[locale].general;
  const extra = conceptsInQuery.includes("electricity-bill")
    ? (locale === "en" ? ["How much electricity does it use?"] : locale === "ms" ? ["Berapa banyak elektrik digunakan?"] : ["耗电量是多少？"])
    : [];
  return [...set, ...extra].slice(0, 4);
}

/** Run a query. Pure and synchronous — the API route wraps it. */
export function runSearch(query: string, locale: Locale): SearchResponse {
  const trimmed = query.trim().slice(0, 160);
  const { scored, conceptIds, intent } = scoreDocs(trimmed, locale);
  // Relevance floor: everything returned has to be genuinely about the query.
  const top = scored[0]?.score ?? 0;
  const floor = Math.max(7, top * 0.16);
  const ranked = scored
    .filter((entry) => entry.score >= floor)
    .slice(0, 12)
    .map((entry) => toHit(entry, locale));

  // Only the top hit carries its answer payload: the results page renders that
  // block once, and shipping twelve of them would triple the response for no
  // gain.
  const hits = ranked.map((hit, index) => (index === 0 ? hit : { ...hit, answer: undefined }));

  const grouped = new Map<DocKind, SearchHit[]>();
  for (const hit of hits) {
    const list = grouped.get(hit.kind) ?? [];
    if (list.length < 5) list.push(hit);
    grouped.set(hit.kind, list);
  }

  const safety = hits[0]?.answer?.safety;
  const safetyAlert = hasSafety(trimmed) ? searchUi[locale].safetyStop : undefined;
  const needsInspection =
    intent === "problem" ||
    Boolean(safetyAlert) ||
    conceptIds.some((id) => ["compressor", "pcb", "tripping", "error-code", "freezing"].includes(id));

  const response: SearchResponse = {
    query: trimmed,
    locale,
    intent,
    matched: hits.length > 0,
    understood: conceptIds,
    needsInspection,
    total: hits.length,
    hits,
    groups: [...grouped.entries()]
      .sort((a, b) => b[1][0].score - a[1][0].score)
      .map(([kind, kindHits]) => ({ kind, label: kind, hits: kindHits })),
    suggestions: suggestFor(trimmed, locale, hits),
    followUps: followUpsFor(intent, conceptIds, locale),
    safety,
    safetyAlert,
    version: INDEX_VERSION,
  };

  return response;
}

/** Autocomplete only — cheap enough to call on every keystroke. */
export function runSuggest(query: string, locale: Locale): SuggestionItem[] {
  const trimmed = query.trim().slice(0, 80);
  if (!trimmed) return suggestFor("", locale, []);
  const { scored } = scoreDocs(trimmed, locale);
  // Autocomplete must not offer a weak match: a dropdown of near-misses looks
  // broken. Only confident hits become page suggestions.
  const hits = scored.filter((entry) => entry.score >= 10).slice(0, 4).map((entry) => toHit(entry, locale));
  return suggestFor(trimmed, locale, hits);
}

/**
 * The primary answer block for the results page and the assistant.
 *
 * Built only from the best-matching document, so the answer always matches the
 * page it links to.
 */
export function primaryAnswer(query: string, locale: Locale) {
  const response = runSearch(query, locale);
  const primary = response.hits[0];
  if (!primary) return { response, primary: undefined };
  return { response, primary };
}

export type { AnswerBullet };
