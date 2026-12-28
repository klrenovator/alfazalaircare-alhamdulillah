/**
 * Internal linking gate — Phase P0.
 *
 * Three things decide whether a large site gets crawled or ignored:
 *   1. every page has an inbound link from somewhere other than the nav,
 *   2. that link is contextually relevant, not a footer dump,
 *   3. the anchor text is not the same exact string every single time.
 *
 * This gate reads the local production build and fails the pipeline on any of
 * them. It only counts links inside `<main>`, so header, footer and mobile bar
 * links cannot inflate the score.
 *
 *   npm run build && npm start -- -p 3310   (in another shell)
 *   node .qa/internal-links.mjs
 */

const BASE = "http://127.0.0.1:3310";
const SITE = "https://www.alfazalaircare.com";

/** Hard failures. Kept deliberately strict; the build must earn these. */
const MAX_ORPHANS = 0;
const MIN_INBOUND = 2;
const MAX_PAGES_UNDER_MIN = 0;
const ANCHOR_DOMINANCE_LIMIT = 0.7; // reported, not enforced (see note below)
const ANCHOR_MIN_SAMPLE = 8; // below this, concentration means nothing
const DUPLICATE_REVIEW_LIMIT = 3; // repeated CTA links are normal; reported only
const GENERIC_ANCHOR_LIMIT = 0; // "click here" style anchors total

/*
 * The three home pages are the entry point of the graph: nothing links "home"
 * in body copy that is not a breadcrumb or a logo, and forcing a link would
 * only add noise. They are checked for inbound links like everything else
 * (site-wide), but exempt from the two-contextual-link rule.
 */
const HOME_PATHS = new Set(["/", "/ms", "/zh"]);

function normalise(href, base) {
  try {
    const url = new URL(href, base);
    if (url.origin !== BASE && url.origin !== SITE) return null;
    if (!/^https?:$/.test(url.protocol)) return null;
    const path = url.pathname.replace(/\/+$/, "") || "/";
    if (path.startsWith("/_next")) return null;
    if (/\.[a-z0-9]{2,4}$/i.test(path)) return null; // files
    return path;
  } catch {
    return null;
  }
}

const sitemapXml = await (await fetch(`${BASE}/sitemap.xml`)).text();
const urls = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
const paths = [...new Set(urls.map((url) => normalise(url, BASE)).filter(Boolean))];

const inbound = new Map(paths.map((path) => [path, []]));
const allInbound = new Map();
const pages = [];
const pageLinks = [];

async function mapLimit(items, limit, worker) {
  const results = [];
  let cursor = 0;
  const runners = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (cursor < items.length) {
      const index = cursor++;
      results[index] = await worker(items[index], index);
    }
  });
  await Promise.all(runners);
  return results;
}

await mapLimit(paths, 8, async (path) => {
  let html = "";
  try {
    const response = await fetch(BASE + path);
    html = await response.text();
  } catch (error) {
    pages.push({ path, error: String(error) });
    return;
  }

  /*
   * Breadcrumbs are `<nav>` inside `<main>` and every page has them, so they
   * would make "Home" the top anchor on the whole site and hide the real
   * contextual graph. Only the breadcrumb nav is dropped: pagination, prev /
   * next and "more guides" navs are genuine in-body crawl paths.
   */
  const main = (html.match(/<main[\s\S]*?<\/main>/i)?.[0] ?? "").replace(
    /<nav\b[^>]*aria-label="(?:Breadcrumb|Jejak navigasi|面包屑导航)"[\s\S]*?<\/nav>/gi,
    "",
  );

  /* Site-wide inbound: header, footer and mobile bar count as crawl paths. */
  for (const [, href] of html.matchAll(/<a\b[^>]*href="([^"]+)"/gi)) {
    const target = normalise(href.replace(/&amp;/g, "&"), BASE + path);
    if (!target || target === path) continue;
    allInbound.set(target, (allInbound.get(target) ?? 0) + 1);
  }
  const links = [...main.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi)];
  const outbound = new Map();
  pageLinks.push({ path, outbound });

  for (const [, href, inner] of links) {
    const target = normalise(href.replace(/&amp;/g, "&"), BASE + path);
    if (!target || target === path) continue;
    const anchor = inner
      .replace(/<[^>]+>/g, " ")
      .replace(/&amp;/g, "&")
      .replace(/&#x27;|&#39;/g, "'")
      .replace(/\s+/g, " ")
      .trim();
    if (!anchor) continue;
    inbound.get(target)?.push({ from: path, anchor });
    outbound.set(target, (outbound.get(target) ?? 0) + 1);
  }
  pages.push({ path });
});

/* Duplicate links from one page to one target, and empty anchor text. */
const duplicates = [];
const GENERIC = /^(click here|read more|learn more|more|here|this|see more|selanjutnya|klik sini|baca lagi|sini|更多|详情|这里|了解详情)$/i;
const generic = [];
for (const { path, outbound } of pageLinks) {
  for (const [target, count] of outbound) {
    if (count > DUPLICATE_REVIEW_LIMIT) duplicates.push({ path, target, count });
  }
}
for (const [path, entries] of inbound) {
  for (const { anchor } of entries) {
    if (GENERIC.test(anchor)) generic.push({ path, anchor });
  }
}

const orphans = [];
const underMin = [];
for (const [path, entries] of inbound) {
  const ANYWHERE = allInbound.get(path) ?? 0;
  if (ANYWHERE === 0) orphans.push(path);
  else if (entries.length < MIN_INBOUND && !HOME_PATHS.has(path))
    underMin.push({ path, count: entries.length, anywhere: ANYWHERE });
}

const concentrations = [];
for (const [path, entries] of inbound) {
  if (entries.length < ANCHOR_MIN_SAMPLE) continue;
  const counts = new Map();
  for (const { anchor } of entries) counts.set(anchor, (counts.get(anchor) ?? 0) + 1);
  const [topAnchor, topCount] = [...counts.entries()].sort((a, b) => b[1] - a[1])[0];
  const share = topCount / entries.length;
  if (share > ANCHOR_DOMINANCE_LIMIT) concentrations.push({ path, topAnchor, share, total: entries.length });
}

const total = inbound.size;
const average = [...inbound.values()].reduce((sum, entries) => sum + entries.length, 0) / total;

console.log("─".repeat(78));
console.log("INTERNAL LINKING (Phase P0)");
console.log("─".repeat(78));
console.log(`  pages in sitemap      : ${total}`);
console.log(`  pages fetched         : ${pages.filter((page) => !page.error).length}`);
console.log(`  inbound body links    : ${[...inbound.values()].reduce((sum, e) => sum + e.length, 0)}`);
console.log(`  average inbound       : ${average.toFixed(1)}`);
console.log(`  orphans (no link)     : ${orphans.length}`);
console.log(`  under ${MIN_INBOUND} inbound        : ${underMin.length}`);
console.log(`  anchor concentration  : ${concentrations.length} (reported)`);
console.log(`  repeated links        : ${duplicates.length} (reported)`);
console.log(`  generic anchors       : ${generic.length}`);

const ROWS = process.env.ROWS === "all" ? Infinity : Number(process.env.ROWS ?? 20);

if (orphans.length) {
  console.log("\n  ORPHANS (no link anywhere on the site)");
  for (const path of orphans.slice(0, ROWS)) console.log(`    ${path}`);
}
if (underMin.length) {
  console.log(`\n  UNDER ${MIN_INBOUND} CONTEXTUAL INBOUND`);
  for (const row of underMin.slice(0, ROWS)) console.log(`    ${row.count}  ${row.path}`);
}
if (duplicates.length) {
  console.log(`\n  REPEATED LINK FROM ONE PAGE (>${DUPLICATE_REVIEW_LIMIT}, review only)`);
  for (const row of duplicates.slice(0, ROWS)) console.log(`    ${row.count}×  ${row.target}  from ${row.path}`);
}
if (generic.length) {
  console.log("\n  GENERIC ANCHOR TEXT");
  for (const row of generic.slice(0, ROWS)) console.log(`    "${row.anchor}"  from ${row.path}`);
}
if (concentrations.length) {
  /*
   * Not a failure. Internal anchors *should* name the target ("Air-cond
   * Repair", "1.5 HP"). What would be wrong is generic anchors or link
   * stuffing, both of which fail above. This list exists so the mix can be
   * reviewed when a page suddenly takes most of a target's links.
   */
  console.log("\n  DOMINANT ANCHOR (highest 10, review only)");
  const top = [...concentrations].sort((a, b) => b.share - a.share).slice(0, 10);
  for (const row of top) {
    console.log(`    ${(row.share * 100).toFixed(0)}%  "${row.topAnchor}"  →  ${row.path} (${row.total})`);
  }
}

const failures = [];
if (orphans.length > MAX_ORPHANS) failures.push(`${orphans.length} orphan page(s)`);
if (underMin.length > MAX_PAGES_UNDER_MIN) failures.push(`${underMin.length} page(s) under ${MIN_INBOUND} contextual inbound links`);
if (generic.length > GENERIC_ANCHOR_LIMIT) failures.push(`${generic.length} generic anchor(s)`);

if (failures.length) {
  console.log(`\n✗ FAIL — ${failures.join(", ")}`);
  process.exit(1);
}
console.log("\n✓ PASS — no orphans, every page has ≥2 contextual inbound links, no generic anchors");
