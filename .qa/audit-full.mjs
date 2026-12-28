/**
 * Full-site audit against the brief (docs/phase-2-seo-architecture.md §5) and
 * the owner decisions (docs/phase-3-owner-decisions.md).
 *
 * Route slugs are parsed out of lib/i18n/routes.ts so that a Malay URL such as
 * /ms/servis/pembaikan resolves to the same page as /services/repair.
 */
import fs from "node:fs";

const decodeEntities = (s) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&nbsp;/g, " ");

const BASE = "http://127.0.0.1:3310";
const LOCALES = ["en", "ms", "zh"];
const PREFIX = { ms: "ms/", zh: "zh/" };

const routeSrc = fs.readFileSync("lib/i18n/routes.ts", "utf8");
const ROUTES = {};
for (const m of routeSrc.matchAll(
  /(\w+):\s*\{\s*en:\s*"([^"]*)",\s*ms:\s*"([^"]*)",\s*zh:\s*"([^"]*)"/g,
)) {
  ROUTES[m[1]] = { en: m[2], ms: m[3], zh: m[4] };
}

/** path → { locale, canonical, key, sub } using the route table. */
function identify(path) {
  let p = path.replace(/^\/+|\/+$/g, "");
  let locale = "en";
  if (p === "ms" || p.startsWith("ms/")) {
    locale = "ms";
    p = p.slice(3);
  } else if (p === "zh" || p.startsWith("zh/")) {
    locale = "zh";
    p = p.slice(3);
  }
  p = p.replace(/\/+$/, "");
  // Longest slug wins: "servis/pemasangan" must beat the "servis" hub prefix.
  const candidates = Object.entries(ROUTES)
    .map(([key, slugs]) => ({ key, slug: slugs[locale] }))
    .filter((c) => c.slug)
    .sort((a, b) => b.slug.length - a.slug.length);
  for (const { key, slug } of candidates) {
    if (p === slug) return { locale, key, sub: "" };
    if (p.startsWith(slug + "/")) return { locale, key, sub: p.slice(slug.length + 1) };
  }
  if (p === "") return { locale, key: "home", sub: "" };
  return { locale, key: "other", sub: p };
}

const FAMILY_OF_KEY = {
  home: "home",
  services: "servicesHub",
  problems: "problemsHub",
  serviceAreas: "areasHub",
  brands: "brandsHub",
  blog: "blogHub",
  blogCategory: "blogCategory",
  installation: "service",
  servicing: "service",
  chemicalWash: "service",
  chemicalOverhaul: "service",
  repair: "service",
  gasTopUp: "service",
  maintenance: "service",
  residential: "service",
  commercial: "service",
  wallMountServicing: "service",
  cassetteServicing: "service",
  wallBasic: "service",
  wallWash: "service",
  wallOverhaul: "service",
  wallInstall: "service",
  cassetteBasic: "service",
  cassetteWash: "service",
  cassetteOverhaul: "service",
  cassetteInstall: "service",
  bulkWall: "service",
  bulkCassette: "service",
  bulkChemicalWash: "service",
  bulkRoutineServicing: "service",
  commercialBulk: "service",
  corporateMaintenance: "service",
  maintenanceContract: "service",
  wallHp15: "service",
  wallHp25: "service",
  wallHp35: "service",
  cassetteHp15: "service",
  cassetteHp25: "service",
  cassetteHp35: "service",
  cassetteHp45: "service",
  cassetteHp56: "service",
  officeServicing: "service",
  commercialBuildingServicing: "service",
  condominiumMaintenance: "service",
  hotelMaintenance: "service",
  restaurantServicing: "service",
  shoppingMallMaintenance: "service",
  retailShopServicing: "service",
  factoryMaintenance: "service",
  warehouseMaintenance: "service",
  schoolServicing: "service",
  clinicMaintenance: "service",
  propertyManagementServices: "service",
  notCooling: "problem",
  waterLeaking: "problem",
  notTurningOn: "problem",
  noisy: "problem",
  badSmell: "problem",
  freezing: "problem",
  weakAirflow: "problem",
  compressor: "problem",
  pcb: "problem",
  remote: "problem",
  switchingOff: "problem",
  tripping: "problem",
};

function classify({ key, sub }) {
  if (key === "serviceAreas" && sub) return "area";
  if (key === "brands" && sub) return "brand";
  if (key === "blog" && sub) return "post";
  // Calculators are not in the route table — they live under `/tools/<slug>`
  // with a fixed slug in every locale, plus the hub at `/aircon-calculators`.
  if (key === "other" && sub.startsWith("tools/")) return "tool";
  if (key === "other" && sub === "aircon-calculators") return "toolsHub";
  return FAMILY_OF_KEY[key] || key;
}

const FLOOR = {
  home: 900,
  service: 800,
  problem: 700,
  area: 600,
  post: 1200,
  brand: 700,
  tool: 650,
  toolsHub: 450,
};

const latinWords = (t) => (t.match(/[A-Za-z][A-Za-z'’-]*/g) || []).length;
const cjkChars = (t) => (t.match(/[\u4e00-\u9fff]/g) || []).length;

function body(html) {
  const m = html.match(/<main[\s\S]*?<\/main>/i);
  let s = m ? m[0] : html;
  s = s
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ");
  return s.replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
}

const cache = new Map();
async function get(path) {
  if (cache.has(path)) return cache.get(path);
  const res = await fetch(BASE + path, { redirect: "follow" });
  const html = await res.text();
  const rec = { status: res.status, html };
  cache.set(path, rec);
  return rec;
}

const sitemap = await (await fetch(BASE + "/sitemap.xml")).text();
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);

/**
 * Meta descriptions are measured in SERP width units, not characters: a CJK
 * character takes about twice the horizontal space of a Latin one, so a
 * 55-character Chinese description fills the same line as ~110 Latin ones.
 * Comparing raw `length` across scripts produces false "too short" reports.
 */
const CJK_CHAR = /[\u3400-\u9FFF\uF900-\uFAFF\u3040-\u30FF\uAC00-\uD7AF]/;
function serpWidth(text) {
  let width = 0;
  for (const char of text) width += CJK_CHAR.test(char) ? 2 : 1;
  return width;
}

const pages = new Map(); // canonicalId -> {family, locales:{loc:path}}
for (const u of urls) {
  const id = identify(u);
  // canonicalId: route key + sub-slug (area/brand/post slugs are locale-independent)
  const canonicalId = id.key + (id.sub ? "/" + id.sub : "");
  if (!pages.has(canonicalId)) pages.set(canonicalId, { canonicalId, family: classify(id), locales: {}, key: id.key, sub: id.sub });
  pages.get(canonicalId).locales[id.locale] = u;
}

const rows = [];
for (const page of pages.values()) {
  const row = { ...page, missing: LOCALES.filter((l) => !page.locales[l]), metrics: {} };
  for (const loc of LOCALES.filter((l) => page.locales[l])) {
    const path = page.locales[loc];
    let r;
    try {
      r = await get(path);
    } catch (e) {
      row.metrics[loc] = { error: String(e) };
      continue;
    }
    const html = r.html;
    const text = body(html);
    const title = decodeEntities((html.match(/<title>([\s\S]*?)<\/title>/) || [, ""])[1].trim());
    const desc = (html.match(/<meta name="description" content="([^"]*)"/) || [, ""])[1];
    const canonical = (html.match(/<link rel="canonical" href="([^"]*)"/) || [, ""])[1];
    const h1 = [...html.matchAll(/<h1[\s>]/g)].length;
    const imgs = [...html.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]);
    const noAlt = imgs.filter((a) => !/\balt="/.test(a)).length;
    const links = new Set(
      [...html.matchAll(/href="(\/[^"#?]*)"/g)]
        .map((m) => m[1])
        .filter((h) => !h.startsWith("/_next")),
    );
    const ldBlobs = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
    const ld = new Set();
    for (const blob of ldBlobs) for (const t of blob.match(/"@type"\s*:\s*"([A-Za-z]+)"/g) || []) ld.add(t.replace(/.*"([A-Za-z]+)"$/, "$1"));
    const hl = [...new Set([...html.matchAll(/hreflang="([^"]+)"/g)].map((m) => m[1]))].sort();
    row.metrics[loc] = {
      status: r.status,
      path,
      words: latinWords(text),
      cjk: cjkChars(text),
      titleLen: title.length,
      descLen: desc.length,
      descWidth: serpWidth(desc),
      canonicalHref: canonical,
      h1,
      imgsNoAlt: noAlt,
      links: links.size,
      ld: [...ld].sort(),
      hreflang: hl,
    };
  }
  rows.push(row);
}

/* ── Rule checks ──────────────────────────────────────────────────────────── */
const issues = [];
const stats = {};

for (const row of rows) {
  const f = row.family;
  stats[f] ||= { count: 0, minWords: 1e9, maxWords: 0, minCjk: 1e9, noFaq: [], floorFails: [], parityFails: [], canonicalFails: [], h1Fails: [], altFails: [], linkShort: [] };
  const s = stats[f];
  s.count++;

  if (row.missing.length) {
    s.parityFails.push(`${row.canonicalId} missing ${row.missing.join(",")}`);
    issues.push({ id: row.canonicalId, kind: "locale-parity", detail: row.missing.join(",") });
  }

  const en = row.metrics.en;
  if (en && en.status === 200) {
    s.minWords = Math.min(s.minWords, en.words);
    s.maxWords = Math.max(s.maxWords, en.words);
    const floor = FLOOR[f];
    if (floor && en.words < floor) s.floorFails.push(`${row.canonicalId} ${en.words}<${floor}`);
    if (en.h1 !== 1) s.h1Fails.push(`${row.canonicalId} h1=${en.h1}`);
    if (en.imgsNoAlt) s.altFails.push(`${row.canonicalId} ${en.imgsNoAlt}`);
    if (en.links < 4) s.linkShort.push(`${row.canonicalId} ${en.links}`);
  }

  for (const loc of LOCALES) {
    const m = row.metrics[loc];
    if (!m || m.status !== 200) continue;
    if (m.descWidth < 80 || m.descWidth > 175)
      issues.push({ id: row.canonicalId, kind: "desc-width", detail: `${loc} ${m.descWidth}` });
    if (["service", "problem", "brand", "area", "post", "tool", "toolsHub"].includes(f)) {
      /* `en` is read inside the per-locale loop, so it can be missing when the
         English fetch fails; report that as a status issue rather than crash. */
      if (!en || en.status !== 200) {
        issues.push({ id: row.canonicalId, kind: "status", detail: `en ${en ? en.status : "fetch-failed"}` });
      } else if (!en.ld.includes("FAQPage")) {
        s.noFaq.push(row.canonicalId);
      }
    }
  }

  for (const loc of ["ms", "zh"]) {
    const mm = row.metrics[loc];
    if (!mm) continue;
    if (loc === "zh") s.minCjk = Math.min(s.minCjk, mm.cjk);
    if (row.metrics[loc].status !== 200) issues.push({ id: row.canonicalId, kind: "status", detail: `${loc} ${mm.status}` });
  }
}

/* ── Forbidden claims ─────────────────────────────────────────────────────── */
const FORBIDDEN = [
  { re: /Mitsubishi\s+Heavy/gi, note: "MHI" },
  { re: /\b24\s*\/\s*7\b/g, note: "24/7" },
  { re: /\b(emergency|kecemasan)\b/gi, note: "emergency" },
  { re: /\b(same[\s-]?day|hari\s+sama)\b/gi, note: "same-day" },
  {
    re: /\b(?:3|6|12|24|three|six|twelve)[\s-]*(?:month|months|bulan|year|years|tahun)\b[^.]{0,30}(?:warrant|waranti)|\b(?:warrant|waranti)\w*\b[^.]{0,30}\b(?:3|6|12|24|three|six|twelve)[\s-]*(?:month|months|bulan|year|years|tahun)\b|(?:保修|保用|保固)[^。]{0,20}(?:3|6|12|24)\s*(?:个月|月|年)/gi,
    note: "warranty >1 month",
  },
  { re: /\b(guaranteed|dijamin)\s+(to\s+be\s+)?cool/gi, note: "guarantee" },
  // Reply-time promises the owner has not committed to.
  { re: /within\s+15\s+minutes?/gi, note: "reply-time promise" },
  { re: /dalam\s+15\s+minit/gi, note: "reply-time promise" },
  { re: /15\s*分钟内(?:回复|答复)/g, note: "reply-time promise" },
  // Sunday hours contradict the Mon–Sat schedule the owner confirmed.
  { re: /Sun\s+10am|Ahad\s+10|周日[^。]{0,6}10\s*点/gi, note: "Sunday hours" },
  // Free on-site inspection was never agreed with the owner.
  { re: /free\s+site\s+inspection|pemeriksaan\s+tapak\s+percuma|免费上门检查/gi, note: "free inspection" },
  // Placeholder contact data must never ship.
  { re: /\+60\s*12-345\s*6789|60123456789|wa\.me\/6012345/i, note: "placeholder phone" },
];
/**
 * A forbidden phrase is not always a claim. "A rattling unit is usually not an
 * emergency", "we would rather not promise a same-day slot we cannot hold" and
 * "emergency replacement costs the equipment plus a week of lost business" all
 * contain a banned word and all are good writing — the honesty the site is
 * supposed to have. What actually matters is whether the sentence *promises*
 * the thing in the first person. So every hit is judged by its sentence:
 *
 *   limitation — it limits, denies or warns about the thing. Fine.
 *   promise    — we, or our team, offer it. This is the one that must be zero.
 *   mention    — a neutral, third-person or editorial use. Fine.
 */
const NEGATION =
  /\b(no|not|never|cannot|can't|isn't|aren't|won't|unable|rather than|we do not|is not|do not|does not)\b|\b(bukan|tidak|tiada|tanpa|jangan|bukanlah|tidak akan|tidak menjanjikan)\b|不是|不会|不能|没有|无法|而非|并不|不承诺|不保证|切勿|别/i;
/** First-person language that turns a mention into an offer. */
const PROMISE =
  /\b(we|our team|our technicians?|kami|juruteknik kami|我们的团队|我们)\b[^.]{0,60}\b(offer|offers|provide|provides|arrive|arrives|attend|send|promise|guarantee|sediakan|menyediakan|tawarkan|menawarkan|hantar|menghantar|janjikan|menjanjikan)\b|\b(24\/7|same[\s-]?day|emergency)\s+(service|support|call-?outs?|cover|response)\b|一站式|全天候|24小时上门/gi;
const sentencesOf = (t) =>
  t
    .split(/(?<=[.!?。！？])\s*/)
    .map((x) => x.replace(/\s+/g, " ").trim())
    .filter(Boolean);

const claimHits = [];
const claimCounts = { promise: 0, limitation: 0, mention: 0 };
for (const row of rows) {
  for (const loc of LOCALES) {
    const m = row.metrics[loc];
    if (!m || m.status !== 200) continue;
    const html = (await get(m.path)).html;
    // Visible <main> text only. Reading the raw HTML as well used to drag the
    // serialised React payload into the scan, where a class name or a route
    // string looked like a sentence and every hit became noise.
    const text = body(html);
    const seen = new Set();
    for (const sentence of sentencesOf(text)) {
      for (const f of FORBIDDEN) {
        const hit = sentence.match(f.re);
        if (!hit) continue;
        const key = `${f.note}|${sentence.slice(0, 80)}`;
        if (seen.has(key)) continue;
        seen.add(key);
        const kind = NEGATION.test(sentence)
          ? "limitation"
          : PROMISE.test(sentence)
            ? "promise"
            : "mention";
        claimCounts[kind] += 1;
        claimHits.push({ id: row.canonicalId, loc, note: f.note, kind, sample: hit[0].slice(0, 60), sentence: sentence.slice(0, 140) });
      }
    }
  }
}

const report = {
  urls: urls.length,
  canonicalPages: pages.size,
  stats,
  issueCount: issues.length,
  issues: issues.slice(0, 40),
  claimCounts,
  claimHits,
};
console.log(JSON.stringify(report, null, 1));
fs.writeFileSync("/tmp/audit.json", JSON.stringify({ report, rows }, null, 1));
