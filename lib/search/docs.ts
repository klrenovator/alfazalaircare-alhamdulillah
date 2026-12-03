/**
 * Builds the search index at import time.
 *
 * SERVER ONLY. This module imports the whole content directory (services,
 * problems, brands, posts, FAQs, pricing, tools, areas), so it must never be
 * pulled into a client bundle — the browser only ever receives ranked results
 * from `/api/search`.
 *
 * Every document points at a page that exists in all three locales, and all
 * answer material is copied verbatim from that page. Nothing here is generated
 * at query time, which is why the search cannot invent a price or a cause.
 */
import { href, routes } from "@/lib/i18n/routes";
import { locales, type Locale } from "@/lib/i18n/config";
import type { RouteKey } from "@/lib/i18n/routes";
import { services, problems, publishedAreas } from "@/lib/content";
import { publishedBrands } from "@/lib/content/brands";
import { posts } from "@/lib/content/blog";
import { faqs } from "@/lib/content/faqs";
import { pricingHighlights, unitPriceTable } from "@/lib/content/pricing";
import { liveTools, toolHref, toolsHubHref } from "@/lib/tools/registry";
import { conceptAliasIndex } from "@/lib/search/concepts";
import { containsAlias, normalize, truncate } from "@/lib/search/text";
import type { DocKind, PriceLine, SearchDoc } from "@/lib/search/types";
import type { Faq, Localized } from "@/lib/content/types";

const eachLocale = <T>(build: (locale: Locale) => T): Record<Locale, T> =>
  Object.fromEntries(locales.map((locale) => [locale, build(locale)])) as Record<Locale, T>;

const join = (...parts: (string | string[] | undefined)[]): string =>
  parts
    .flatMap((part) => (Array.isArray(part) ? part : part ? [part] : []))
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();

/** Concept ids for a piece of copy, by matching the alias table. */
function conceptsIn(text: string, extra: string[] = []): string[] {
  const haystack = normalize(text);
  const seen = new Set<string>(extra);
  for (const { concept, alias } of conceptAliasIndex) {
    if (seen.has(concept)) continue;
    if (containsAlias(haystack, alias)) seen.add(concept);
  }
  return [...seen];
}

/** Aliases for a set of concepts, used as extra keywords (all languages). */
function aliasKeywords(concepts: string[]): string[] {
  const out = new Set<string>();
  for (const { concept, alias } of conceptAliasIndex) {
    if (concepts.includes(concept) && alias.length >= 3) out.add(alias);
  }
  return [...out].slice(0, 24);
}

const priceLine = (label: string, price: string): PriceLine => ({ label, price });

/** Starting rates for a pricing group, taken from the published table. */
function pricesFor(groupKey: string): Localized<PriceLine[]> {
  const group = unitPriceTable.find((entry) => entry.key === groupKey);
  if (!group) return eachLocale(() => []);
  return eachLocale((locale) =>
    group.rows.map((row) => priceLine(`${row.unit[locale]} ${row.hp} HP`, row.price)),
  );
}

const SERVICE_PRICE_GROUP: Partial<Record<string, string>> = {
  installation: "installation",
  servicing: "servicing",
  chemicalWash: "chemicalWash",
  chemicalOverhaul: "chemicalOverhaul",
  gasTopUp: "gas",
  maintenance: "servicing",
};

const PRICE_NOTE: Localized<string> = {
  en: "These are published starting rates. The final price depends on unit type, condition and access, and is confirmed in writing before any work starts.",
  ms: "Ini ialah kadar permulaan yang diterbitkan. Harga akhir bergantung pada jenis unit, keadaan dan akses, dan disahkan secara bertulis sebelum kerja bermula.",
  zh: "以上为公开的起步价。最终价格取决于机型、状况与施工条件，动工前会以书面形式确认。",
};

const INSPECTION_NOTE: Localized<string> = {
  en: "The technical team confirms the actual fault on site. Nothing here replaces an inspection, and no booking or arrival time is confirmed until the team has spoken to you.",
  ms: "Pasukan teknikal mengesahkan kerosakan sebenar di lokasi. Maklumat ini bukan pengganti pemeriksaan, dan tiada tempahan atau masa ketibaan disahkan sehingga pasukan menghubungi anda.",
  zh: "实际故障由技术团队到场确认。以上内容不能替代现场检查；在团队与您联系之前，不会确认预约或到达时间。",
};

/* ── Services ─────────────────────────────────────────────────────────────── */

const serviceDocs: SearchDoc[] = services.map((service) => {
  const groupKey = SERVICE_PRICE_GROUP[service.route];
  const concepts = conceptsIn(
    `${service.slug.replace(/-/g, " ")} ${service.name.en} ${service.headline.en} ${service.summary.en}`,
    [service.route === "chemicalWash" ? "chemical-wash" : service.route, "service"],
  );
  return {
    id: `service:${service.route}`,
    kind: "service",
    href: eachLocale((locale) => href(locale, service.route)),
    title: service.name,
    summary: service.summary,
    body: eachLocale((locale) =>
      truncate(
        join(
          service.headline[locale],
          service.summary[locale],
          service.description[locale],
          service.includes[locale],
          service.bestFor[locale],
          service.recommendedInterval[locale],
        ),
        1200,
      ),
    ),
    keywords: eachLocale(() => aliasKeywords(concepts)),
    concepts,
    serviceRoute: service.route,
    priority: service.popular ? 90 : 70,
    answer: {
      includes: service.includes,
      prices: groupKey ? pricesFor(groupKey) : undefined,
      faqs: eachLocale((locale) => service.faqs[locale].slice(0, 2)),
      next: groupKey ? PRICE_NOTE : INSPECTION_NOTE,
    },
  };
});

/* ── Problems ─────────────────────────────────────────────────────────────── */

/** Route key → the concept the page is dedicated to. */
const PROBLEM_CONCEPT: Record<string, string> = {
  notCooling: "not-cooling",
  waterLeaking: "water-leaking",
  noisy: "noise",
  badSmell: "smell",
  notTurningOn: "no-power",
  compressor: "compressor",
  freezing: "freezing",
  weakAirflow: "weak-airflow",
  pcb: "pcb",
  remote: "remote",
  switchingOff: "switching-off",
  tripping: "tripping",
};

const problemDocs: SearchDoc[] = problems.map((problem) => {
  const groupKey = problem.primaryService ? SERVICE_PRICE_GROUP[problem.primaryService] : undefined;
  const concepts = conceptsIn(
    `${problem.slug.replace(/-/g, " ")} ${problem.name.en} ${problem.headline.en} ${problem.summary.en}`,
    [problem.route === "notCooling" ? "not-cooling" : problem.route, "problem"],
  );
  return {
    id: `problem:${problem.route}`,
    kind: "problem",
    href: eachLocale((locale) => href(locale, problem.route)),
    title: problem.name,
    summary: problem.summary,
    body: eachLocale((locale) =>
      truncate(
        join(
          problem.headline[locale],
          problem.summary[locale],
          problem.causes[locale].map((cause) => `${cause.title} ${cause.body}`),
          problem.selfChecks[locale],
          problem.prevention[locale],
        ),
        1400,
      ),
    ),
    keywords: eachLocale(() => aliasKeywords(concepts)),
    concepts,
    serviceRoute: problem.primaryService,
    primaryConcept: PROBLEM_CONCEPT[problem.route],
    priority: 88,
    answer: {
      causes: eachLocale((locale) =>
        problem.causes[locale].slice(0, 4).map((cause) => ({ title: cause.title, body: cause.body })),
      ),
      checks: problem.selfChecks,
      diagnostic: problem.diagnostic,
      prices: groupKey ? pricesFor(groupKey) : undefined,
      faqs: eachLocale((locale) => problem.faqs[locale].slice(0, 2)),
      safety: problem.safety,
      next: INSPECTION_NOTE,
    },
  };
});

/* ── Brands ───────────────────────────────────────────────────────────────── */

const brandDocs: SearchDoc[] = publishedBrands.map((brand) => ({
  id: `brand:${brand.slug}`,
  kind: "brand",
  href: eachLocale((locale) => `${href(locale, "brands")}/${brand.slug}`),
  title: eachLocale(() => brand.name),
  summary: brand.summary,
  body: eachLocale((locale) =>
    truncate(
      join(
        brand.headline[locale],
        brand.summary[locale],
        brand.overview[locale],
        brand.faults[locale].map((fault) => `${fault.title} ${fault.body}`),
        brand.parts[locale],
      ),
      1100,
    ),
  ),
  keywords: eachLocale(() => [brand.name, brand.slug]),
  concepts: ["brand", `brand:${brand.slug}`],
  brand: brand.slug,
  priority: brand.tier === 1 ? 85 : brand.tier === 2 ? 75 : 65,
  answer: {
    causes: eachLocale((locale) =>
      brand.faults[locale].slice(0, 3).map((fault) => ({ title: fault.title, body: fault.body })),
    ),
    faqs: eachLocale((locale) => brand.faqs[locale].slice(0, 2)),
    next: INSPECTION_NOTE,
  },
}));

/* ── Blog posts ───────────────────────────────────────────────────────────── */

const postDocs: SearchDoc[] = posts.map((post) => ({
  id: `post:${post.slug}`,
  kind: "post",
  href: eachLocale((locale) => `${href(locale, "blog")}/${post.slug}`),
  title: post.title,
  summary: post.excerpt,
  body: eachLocale((locale) =>
    truncate(
      join(
        post.excerpt[locale],
        post.body[locale].map((section) => join(section.heading, section.paragraphs ?? [])),
      ),
      1500,
    ),
  ),
  keywords: eachLocale((locale) => [post.category[locale], post.categoryKey, post.slug.replace(/-/g, " ")]),
  concepts: conceptsIn(
    `${post.slug.replace(/-/g, " ")} ${post.title.en} ${post.excerpt.en} ${post.category.en}`,
  ),
  priority: 55,
  answer: post.faqs
    ? {
        faqs: eachLocale((locale) => post.faqs?.[locale].slice(0, 2) ?? []),
      }
    : undefined,
}));

/* ── Site FAQs ────────────────────────────────────────────────────────────── */

const faqDocs: SearchDoc[] = faqs.en.map((faq: Faq, index) => ({
  id: `faq:${index}`,
  kind: "faq",
  href: eachLocale((locale) => `${href(locale, "faq")}#q${index + 1}`),
  title: eachLocale((locale) => faqs[locale][index]?.question ?? faq.question),
  summary: eachLocale((locale) => truncate(faqs[locale][index]?.answer ?? faq.answer, 240)),
  body: eachLocale((locale) => truncate(faqs[locale][index]?.answer ?? faq.answer, 700)),
  keywords: eachLocale((locale) => [truncate(faqs[locale][index]?.question ?? faq.question, 60)]),
  concepts: conceptsIn(`${faq.question} ${faq.answer}`),
  priority: 60,
  answer: {
    faqs: eachLocale((locale) => (faqs[locale][index] ? [faqs[locale][index]] : [])),
  },
}));

/* ── Pricing ──────────────────────────────────────────────────────────────── */

const pricingTitles: Record<string, Localized> = {
  servicing: { en: "Air-cond servicing prices", ms: "Harga servis penghawa dingin", zh: "空调保养价格" },
  chemicalWash: { en: "Chemical wash prices", ms: "Harga cuci kimia", zh: "化学清洗价格" },
  chemicalOverhaul: { en: "Chemical overhaul prices", ms: "Harga overhaul kimia", zh: "化学大修价格" },
  installation: { en: "Installation prices", ms: "Harga pemasangan", zh: "安装价格" },
  gas: { en: "Gas top-up prices", ms: "Harga tambah gas", zh: "加注冷媒价格" },
};

const priceDocs: SearchDoc[] = unitPriceTable.map((group) => ({
  id: `price:${group.key}`,
  kind: "price",
  href: eachLocale((locale) => href(locale, "pricing")),
  title: pricingTitles[group.key] ?? eachLocale(() => group.title.en),
  summary: eachLocale((locale) =>
    group.rows
      .slice(0, 3)
      .map((row) => `${row.unit[locale]} ${row.hp} HP ${row.price}`)
      .join(" · "),
  ),
  body: eachLocale((locale) =>
    join(group.title[locale], pricingHighlights.map((highlight) => `${highlight.service[locale]} ${highlight.price}`)),
  ),
  keywords: eachLocale((locale) => [
    group.title[locale],
    "harga",
    "price",
    "价格",
    "cost",
    "berapa",
  ]),
  concepts: conceptsIn(`${group.key} ${group.title.en}`, ["price"]),
  priority: 80,
  answer: {
    prices: pricesFor(group.key),
    next: PRICE_NOTE,
  },
}));

/* ── Tools ────────────────────────────────────────────────────────────────── */

const toolDocs: SearchDoc[] = liveTools.map((tool) => ({
  id: `tool:${tool.slug}`,
  kind: "tool",
  href: eachLocale((locale) => toolHref(locale, tool.slug)),
  title: tool.title,
  summary: tool.short,
  body: eachLocale((locale) => join(tool.title[locale], tool.short[locale], tool.benefit[locale])),
  keywords: eachLocale((locale) => [tool.slug.replace(/-/g, " "), tool.title[locale]]),
  concepts: conceptsIn(`${tool.slug.replace(/-/g, " ")} ${tool.title.en} ${tool.short.en}`, ["tool"]),
  priority: 72,
}));

/* ── Areas ────────────────────────────────────────────────────────────────── */

const areaDocs: SearchDoc[] = publishedAreas.map((area) => ({
  id: `area:${area.slug}`,
  kind: "area",
  href: eachLocale((locale) => `${href(locale, "serviceAreas")}/${area.slug}`),
  title: area.name,
  summary: area.summary,
  body: eachLocale((locale) => truncate(join(area.headline[locale], area.intro[locale]), 500)),
  keywords: eachLocale(() => [area.slug.replace(/-/g, " "), area.region.en]),
  concepts: conceptsIn(`${area.slug.replace(/-/g, " ")} ${area.headline.en}`),
  priority: 40,
}));

/* ── Hub pages ────────────────────────────────────────────────────────────── */

interface HubPage {
  key: RouteKey;
  priority: number;
  title: Localized;
  summary: Localized;
  keywords: Localized<string[]>;
}

const hubPages: HubPage[] = [
  {
    key: "services",
    priority: 78,
    title: { en: "All air-cond services", ms: "Semua servis penghawa dingin", zh: "全部空调服务" },
    summary: {
      en: "Installation, servicing, chemical wash and overhaul, gas top-up, repair, maintenance and commercial work.",
      ms: "Pemasangan, servis, cuci kimia dan overhaul, tambah gas, pembaikan, penyelenggaraan dan kerja komersial.",
      zh: "安装、保养、化学清洗与大修、加注冷媒、维修、长期保养及商业工程。",
    },
    keywords: { en: ["services", "what do you do"], ms: ["servis", "perkhidmatan"], zh: ["服务", "项目"] },
  },
  {
    key: "problems",
    priority: 78,
    title: { en: "Air-cond problems", ms: "Masalah penghawa dingin", zh: "空调故障" },
    summary: {
      en: "Not cold, leaking water, noisy, bad smell, not switching on, frozen coil, error codes and tripping.",
      ms: "Tidak sejuk, bocor air, bising, bau, tidak hidup, gegelung berais, kod ralat dan trip elektrik.",
      zh: "不冷、漏水、噪音、异味、无法开机、结冰、故障码与跳电。",
    },
    keywords: { en: ["problems", "symptoms"], ms: ["masalah", "simptom"], zh: ["故障", "问题"] },
  },
  {
    key: "pricing",
    priority: 76,
    title: { en: "Price list and quotation", ms: "Senarai harga dan sebut harga", zh: "价格表与报价" },
    summary: {
      en: "Published starting rates by unit type and horsepower, what changes the price, and what a written quotation includes.",
      ms: "Kadar permulaan mengikut jenis unit dan kuasa kuda, apa yang mengubah harga, dan kandungan sebut harga bertulis.",
      zh: "按机型与匹数公开的起步价、影响价格的因素，以及书面报价包含的内容。",
    },
    keywords: { en: ["pricing", "price list", "quotation"], ms: ["harga", "senarai harga"], zh: ["价格", "报价单"] },
  },
  {
    key: "faq",
    priority: 74,
    title: { en: "Frequently asked questions", ms: "Soalan lazim", zh: "常见问题" },
    summary: {
      en: "Answers on prices, warranty, gas, response times, brands, commercial work and what happens on the day.",
      ms: "Jawapan tentang harga, waranti, gas, masa respons, jenama, kerja komersial dan apa yang berlaku pada hari servis.",
      zh: "关于价格、保修、冷媒、响应时间、品牌、商业工程与上门流程的解答。",
    },
    keywords: { en: ["faq", "questions"], ms: ["soalan", "faq"], zh: ["常见问题", "问答"] },
  },
  {
    key: "brands",
    priority: 70,
    title: { en: "Air-cond brands we service", ms: "Jenama penghawa dingin yang kami servis", zh: "我们服务的空调品牌" },
    summary: {
      en: "How parts, faults and installation differ across the brands installed in Malaysia.",
      ms: "Perbezaan alat ganti, kerosakan dan pemasangan antara jenama di Malaysia.",
      zh: "马来西亚常见品牌在零件、故障与安装上的差异。",
    },
    keywords: { en: ["brands"], ms: ["jenama"], zh: ["品牌"] },
  },
  {
    key: "about",
    priority: 50,
    title: { en: "About ALFAZAL AIR CARE", ms: "Tentang ALFAZAL AIR CARE", zh: "关于 ALFAZAL AIR CARE" },
    summary: {
      en: "Who we are, how we work, and the limits we are honest about.",
      ms: "Siapa kami, cara kami bekerja, dan had yang kami akui secara jujur.",
      zh: "我们是谁、如何工作，以及我们坦诚说明的局限。",
    },
    keywords: { en: ["about", "company"], ms: ["tentang", "syarikat"], zh: ["关于", "公司"] },
  },
  {
    key: "contact",
    priority: 66,
    title: { en: "Contact and enquiry", ms: "Hubungi dan pertanyaan", zh: "联系与咨询" },
    summary: {
      en: "Send unit details and photos, ask for a quotation, or arrange a visit. The team replies during working hours.",
      ms: "Hantar butiran unit dan gambar, minta sebut harga, atau atur lawatan. Pasukan membalas dalam waktu bekerja.",
      zh: "发送机型资料与照片、索取报价或安排上门。团队会在工作时间内回复。",
    },
    keywords: { en: ["contact", "whatsapp", "enquiry"], ms: ["hubungi", "whatsapp", "pertanyaan"], zh: ["联系", "咨询", "预约"] },
  },
];

const hubDocs: SearchDoc[] = hubPages.map((page) => ({
  id: `page:${page.key}`,
  kind: "page",
  href: eachLocale((locale) => href(locale, page.key)),
  title: page.title,
  summary: page.summary,
  body: eachLocale((locale) => join(page.title[locale], page.summary[locale], page.keywords[locale])),
  keywords: page.keywords,
  concepts: conceptsIn(`${page.key} ${page.summary.en}`),
  priority: page.priority,
}));

/** Calculators hub — the one hub whose route key is not in `routes`. */
const toolsHubDoc: SearchDoc = {
  id: "page:tools",
  kind: "tool",
  href: eachLocale((locale) => toolsHubHref(locale)),
  title: {
    en: "Air-cond calculators",
    ms: "Kalkulator penghawa dingin",
    zh: "空调计算器",
  },
  summary: {
    en: "BTU and HP sizing, electricity cost, gas pressure, refrigerant and installation checkers — all free.",
    ms: "Saiz BTU dan HP, kos elektrik, tekanan gas, penyejuk dan pemeriksa pemasangan — semuanya percuma.",
    zh: "BTU 与匹数选型、电费、冷媒压力、制冷剂与安装检查工具，全部免费。",
  },
  body: eachLocale((locale) =>
    join(
      locale === "en" ? "calculators btu hp sizing electricity cost" : "",
      locale === "ms" ? "kalkulator btu hp saiz bilik kos elektrik" : "",
      locale === "zh" ? "计算器 BTU 匹数 选型 电费" : "",
    ),
  ),
  keywords: {
    en: ["calculator", "calculators", "btu calculator", "hp calculator"],
    ms: ["kalkulator", "kira btu", "kira hp"],
    zh: ["计算器", "换算", "计算"],
  },
  concepts: ["btu", "hp", "sizing", "electricity-bill", "tool"],
  priority: 74,
};

export const searchDocs: SearchDoc[] = [
  ...serviceDocs,
  ...problemDocs,
  ...brandDocs,
  ...postDocs,
  ...faqDocs,
  ...priceDocs,
  ...toolDocs,
  ...areaDocs,
  ...hubDocs,
  toolsHubDoc,
];

/** Bumped whenever the index shape changes; surfaces in API responses. */
export const INDEX_VERSION = `docs-${searchDocs.length}-v1`;

/** Brand names that can be recognised in a query. */
export const brandNames: { slug: string; name: string }[] = publishedBrands.map((brand) => ({
  slug: brand.slug,
  name: brand.name,
}));

/** Kind labels for grouping on the results page. */
export const kindOrder: DocKind[] = [
  "problem",
  "service",
  "price",
  "tool",
  "brand",
  "faq",
  "post",
  "page",
  "area",
];

export { routes };
