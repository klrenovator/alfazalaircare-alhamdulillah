/**
 * Segment-page audit.
 *
 * Thirteen segment pages exist in three locales (39 URLs) and they are the only
 * pages on the site that quote figures inside body copy rather than reading them
 * out of a table. That makes them the one place a hand-typed price can be wrong,
 * so this script checks every RM figure on them against lib/pricing, checks the
 * figure is attached to the right system, and checks the locale plumbing while
 * it has the pages open.
 *
 *   node .qa/segment-audit.mjs            # against http://localhost:3310
 *   BASE=https://www.alfazalaircare.com node .qa/segment-audit.mjs
 */
import fs from "node:fs";
import path from "node:path";

const BASE = process.env.BASE || "http://localhost:3310";
const root = path.resolve(import.meta.dirname, "..");
const read = (p) => JSON.parse(fs.readFileSync(path.join(root, p), "utf8"));

const priceList = read("lib/pricing/price-list.json");
const bulkWall = read("lib/pricing/bulk.json");
const bulkCassette = read("lib/pricing/bulk-cassette.json");

const SEGMENTS = [
  { key: "office", en: "office-aircond-servicing", ms: "servis-aircond-pejabat" },
  { key: "commercialBuilding", en: "commercial-building-aircond-servicing", ms: "servis-aircond-bangunan-komersial" },
  { key: "condominium", en: "condominium-aircond-maintenance", ms: "penyelenggaraan-aircond-kondominium" },
  { key: "hotel", en: "hotel-aircond-maintenance", ms: "penyelenggaraan-aircond-hotel" },
  { key: "restaurant", en: "restaurant-aircond-servicing", ms: "servis-aircond-restoran" },
  { key: "shoppingMall", en: "shopping-mall-aircond-maintenance", ms: "penyelenggaraan-aircond-pusat-beli-belah" },
  { key: "retailShop", en: "retail-shop-aircond-servicing", ms: "servis-aircond-kedai-runcit" },
  { key: "factory", en: "factory-aircond-maintenance", ms: "penyelenggaraan-aircond-kilang" },
  { key: "warehouse", en: "warehouse-aircond-maintenance", ms: "penyelenggaraan-aircond-gudang" },
  { key: "school", en: "school-aircond-servicing", ms: "servis-aircond-sekolah" },
  { key: "clinic", en: "clinic-aircond-maintenance", ms: "penyelenggaraan-aircond-klinik" },
  { key: "propertyManagement", en: "property-management-aircond-services", ms: "perkhidmatan-aircond-pengurusan-hartanah" },
  { key: "facilityManagement", en: "facility-management-aircond-services", ms: "perkhidmatan-aircond-pengurusan-fasiliti" },
];

// ---------------------------------------------------------------- published set
const rows = priceList.rows.filter((r) => r.approved);
const amountsOf = (filter) =>
  new Set(
    rows
      .filter(filter)
      .flatMap((r) => [r.priceFrom, r.priceTo])
      .filter((v) => typeof v === "number"),
  );

const wallUnit = (r) => r.unitType === "wall";
const cassetteUnit = (r) => r.unitType === "cassette";
const serviceOrWash = (r) => r.category === "Normal Servicing" || r.category === "Chemical Wash";

const published = {
  wallServiceWash: amountsOf((r) => wallUnit(r) && serviceOrWash(r)),
  cassetteServiceWash: amountsOf((r) => cassetteUnit(r) && serviceOrWash(r)),
  contracts: amountsOf((r) => r.category === "Maintenance Contracts"),
  everything: amountsOf(() => true),
};

// Bulk ladders, whatever shape each file uses.
function collectNumbers(node, out = new Set()) {
  if (Array.isArray(node)) node.forEach((n) => collectNumbers(n, out));
  else if (node && typeof node === "object") Object.values(node).forEach((n) => collectNumbers(n, out));
  else if (typeof node === "number") out.add(node);
  return out;
}
const bulkAmounts = new Set([...collectNumbers(bulkWall), ...collectNumbers(bulkCassette)]);
const anyPublished = new Set([...published.everything, ...bulkAmounts]);

// ------------------------------------------------------------------- page text
const get = async (p) => {
  const res = await fetch(BASE + p, { redirect: "follow" });
  return { status: res.status, html: await res.text() };
};

const decode = (s) =>
  s
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#x27;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)));

function mainText(html) {
  const m = html.match(/<main[\s\S]*?<\/main>/i);
  const body = m ? m[0] : html;
  return decode(
    body
      .replace(/<(script|style)[\s\S]*?<\/\1>/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " "),
  ).trim();
}

const metaOf = (html, name) => {
  const m = html.match(new RegExp(`<meta name="${name}" content="([^"]*)"`, "i"));
  return m ? decode(m[1]) : "";
};
const titleOf = (html) => {
  const m = html.match(/<title>([\s\S]*?)<\/title>/i);
  return m ? decode(m[1]) : "";
};
const descWidth = (s) => [...s].reduce((n, ch) => n + (/[\u3000-\u9fff\uff00-\uffef]/.test(ch) ? 2 : 1), 0);

const systems = {
  wall: /wall[- ]?mounted|wall unit|wall split|dinding|壁挂/gi,
  cassette: /cassette|ceiling cassette|卡式|天花/gi,
  contract: /contract|package|maintenance plan|kontrak|pakej|合约|套餐/gi,
};

const RM = /RM\s?([0-9][0-9,]*)/g;
const num = (s) => Number(s.replace(/,/g, ""));

// ------------------------------------------------------------------------ run
const problems = [];
const notes = [];
const seenTitles = new Map();
const seenDescs = new Map();
const sentencePages = new Map(); // sentence -> Set(pageKey)
const linkTargets = new Map(); // href -> Set(locale)

for (const seg of SEGMENTS) {
  for (const locale of ["en", "ms", "zh"]) {
    const slug = locale === "ms" ? seg.ms : seg.en;
    const url = locale === "en" ? `/${slug}` : `/${locale}/${slug}`;
    const { status, html } = await get(url);
    if (status !== 200) {
      problems.push(`${url} → HTTP ${status}`);
      continue;
    }
    const text = mainText(html);
    const words = (text.match(/[A-Za-z][A-Za-z'’-]*/g) || []).length;
    const cjk = (text.match(/[\u4e00-\u9fff]/g) || []).length;

    // length + meta hygiene
    if (locale === "zh") {
      if (cjk < 1200) problems.push(`${url} thin: ${cjk} CJK characters`);
    } else if (words < 700) {
      problems.push(`${url} thin: ${words} words`);
    }

    const title = titleOf(html);
    const desc = metaOf(html, "description");
    const dw = descWidth(desc);
    if (dw < 80 || dw > 175) problems.push(`${url} description width ${dw} (want 80–175)`);
    if (title.length > 70) notes.push(`${url} title ${title.length} chars`);

    const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
    if (!h1) problems.push(`${url} has no h1`);

    for (const [map, value, label] of [
      [seenTitles, title, "title"],
      [seenDescs, desc, "description"],
    ]) {
      if (!value) continue;
      if (map.has(value)) problems.push(`duplicate ${label}: ${url} and ${map.get(value)}`);
      else map.set(value, url);
    }

    // prices
    const hits = [...text.matchAll(RM)];
    for (const hit of hits) {
      const value = num(hit[1]);
      const start = Math.max(0, hit.index - 46);
      const context = text.slice(start, hit.index + 24);
      // Contract wording wins: a package figure is often quoted right after a
      // line about cassettes, and a 90-character window would misread it.
      const system = systems.contract.test(context)
        ? "contract"
        : systems.cassette.test(context)
          ? "cassette"
          : systems.wall.test(context)
            ? "wall"
            : null;
      const okSet =
        system === "cassette"
          ? published.cassetteServiceWash.has(value) || bulkAmounts.has(value)
          : system === "wall"
            ? published.wallServiceWash.has(value) || bulkAmounts.has(value)
            : system === "contract"
              ? published.contracts.has(value) || anyPublished.has(value)
              : anyPublished.has(value);
      if (!okSet) {
        problems.push(`${url} price RM ${value} not in the published set${system ? ` for ${system}` : ""} — “…${context.trim()}…”`);
      }
    }

    // ranges read in the right order
    for (const m of text.matchAll(/RM\s?([0-9][0-9,]*)\s?[–-]\s?(?:RM\s?)?([0-9][0-9,]*)/g)) {
      if (num(m[1]) > num(m[2])) problems.push(`${url} reversed range ${m[0]}`);
    }

    // locale plumbing on internal links
    const hrefs = [...html.matchAll(/href="(\/[^"#?]*)"/g)].map((m) => m[1]);
    for (const href of new Set(hrefs)) {
      if (href.startsWith("/_next") || href.startsWith("/api")) continue;
      // Static assets and the manifest are not localised pages.
      if (/\.(webmanifest|png|jpg|svg|ico|txt|xml|json|css|js)$/.test(href)) continue;
      const isMs = href === "/ms" || href.startsWith("/ms/");
      const isZh = href === "/zh" || href.startsWith("/zh/");
      if (locale === "ms" && (isZh || !isMs)) {
        problems.push(`${url} links out of locale → ${href}`);
      }
      if (locale === "zh" && !isZh) {
        problems.push(`${url} links out of locale → ${href}`);
      }
      if (locale === "en" && (isMs || isZh)) {
        problems.push(`${url} links out of locale → ${href}`);
      }
      if (!linkTargets.has(href)) linkTargets.set(href, new Set());
      linkTargets.get(href).add(locale);
    }

    // shared sentences (templated copy across many pages reads thin to a search engine)
    for (const sentence of text.split(/(?<=[.!?。])\s+/)) {
      const s = sentence.trim();
      if (s.length < 90) continue;
      if (!sentencePages.has(s)) sentencePages.set(s, new Set());
      sentencePages.get(s).add(seg.key + ":" + locale);
    }

    notes.push(`${url} ${locale === "zh" ? cjk + " CJK" : words + " words"} · desc ${dw} · ${new Set(hrefs).size} links`);
  }
}

// link targets must resolve
for (const [href, locales] of linkTargets) {
  const res = await fetch(BASE + href, { redirect: "manual" });
  if (res.status !== 200) problems.push(`internal link ${href} → HTTP ${res.status} (linked from ${[...locales].join(",")})`);
}

// sentences reused on four or more segment pages
for (const [sentence, pages] of sentencePages) {
  if (pages.size >= 4) notes.push(`reused on ${pages.size} pages: “${sentence.slice(0, 110)}”`);
}

console.log(notes.join("\n"));
console.log("\n" + (problems.length ? `PROBLEMS (${problems.length}):\n` + problems.map((p) => " ✗ " + p).join("\n") : "PROBLEMS: 0"));
process.exit(problems.length ? 1 : 0);
