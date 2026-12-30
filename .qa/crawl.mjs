const BASE = "http://127.0.0.1:3310";

const SITE = "https://www.alfazalaircare.com";

/** Map any absolute or relative URL to a local path, or null if external. */
const norm = (u) => {
  try {
    const x = new URL(u, BASE);
    const isLocal = x.origin === BASE || x.origin === SITE;
    if (!isLocal) return null;
    return x.pathname || "/";
  } catch {
    return null;
  }
};

const seen = new Set();
const linkTargets = new Map(); // path -> Set(sources)
const httpErrors = [];

const sm = await (await fetch(BASE + "/sitemap.xml")).text();
const seedMatches = sm.match(/<loc>[\s\S]*?<\/loc>/g) || [];
const seeds = seedMatches
  .map((tag) => tag.replace(/<\/?loc>/g, "").trim())
  .map(norm)
  .filter(Boolean);

console.log("Sitemap <loc> entries:", seedMatches.length, "| usable paths:", seeds.length);

const queue = seeds.slice();
for (const s of seeds) seen.add(s);

let crawled = 0;
const pages = [];

while (queue.length && crawled < 2000) {
  const path = queue.shift();
  let res;
  try {
    res = await fetch(BASE + path, { redirect: "manual" });
  } catch (e) {
    httpErrors.push(`${path} fetch threw ${e.message}`);
    continue;
  }
  crawled++;
  if (res.status >= 400) {
    httpErrors.push(`${res.status} ${path}`);
    continue;
  }
  const ct = res.headers.get("content-type") || "";
  if (!ct.includes("text/html")) continue;
  const html = await res.text();
  pages.push(path);

  for (const m of html.matchAll(/href="([^"]+)"/g)) {
    const href = m[1];
    if (!href || href.startsWith("#")) continue;
    if (/^(mailto:|tel:|https:\/\/wa\.me|http:\/\/wa\.me|javascript:)/.test(href)) continue;
    if (href.startsWith("https://www.alfazalaircare.com")) {
      const p = norm(href);
      if (p && !seen.has(p)) { seen.add(p); queue.push(p); }
      continue;
    }
    if (/^https?:\/\//.test(href)) continue;
    const p = norm(href);
    if (!p) continue;
    if (!linkTargets.has(p)) linkTargets.set(p, new Set());
    linkTargets.get(p).add(path);
    if (!seen.has(p)) { seen.add(p); queue.push(p); }
  }
}

console.log(`Crawled HTML pages: ${pages.length} | unique paths seen: ${seen.size} | distinct link targets: ${linkTargets.size}`);

// Probe every link target we discovered
const broken = [];
for (const [target, sources] of linkTargets) {
  const res = await fetch(BASE + target, { redirect: "manual" });
  if (res.status >= 400) {
    broken.push({ target, status: res.status, on: [...sources].slice(0, 3) });
  }
}

console.log(`\nHTTP errors while crawling: ${httpErrors.length}`);
for (const e of httpErrors) console.log("  " + e);

console.log(`\nBROKEN INTERNAL LINKS: ${broken.length}`);
for (const b of broken) console.log(`  ${b.status}  ${b.target}\n      linked from: ${b.on.join(", ")}`);

// Orphan check: pages in sitemap that nothing links to
const orphans = seeds.filter((s) => s !== "/" && !linkTargets.has(s));
console.log(`\nORPHANS (in sitemap, no inbound internal link): ${orphans.length}`);
for (const o of orphans.slice(0, 20)) console.log("  " + o);

/*
 * This gate used to print its findings and exit 0, which made it a report
 * rather than a gate: three 404s (`/blog/topic/repair` in three locales) sat in
 * its output for a whole release because nothing read the exit code. Broken
 * links are hard failures, so they fail the run.
 */
if (broken.length > 0 || httpErrors.length > 0 || orphans.length > 0) {
  console.log(
    `\nFAIL: ${broken.length} broken link(s), ${httpErrors.length} crawl error(s), ${orphans.length} orphan(s).`,
  );
  process.exit(1);
}
console.log("\nPASS: 0 broken links, 0 crawl errors, 0 orphans.");
process.exit(0);
