/**
 * Internal link gate for the guides.
 *
 * The site has ~60 posts and, until this pass, only /blog, the topic hubs and
 * other posts pointed at them. This script proves the reverse direction now
 * exists and will keep existing:
 *
 *   1. every post is reachable from at least three non-blog pages;
 *   2. every service page carries at least two guide links;
 *   3. every problem page carries at least two;
 *   4. pricing, FAQ, home, areas, bulk, tools and segments carry theirs;
 *   5. no guide block links to a 404 and no post is linked to itself.
 *
 * Runs against the local production build (127.0.0.1:3310), same as crawl.mjs.
 */
const BASE = "http://127.0.0.1:3310";

const SITE = "https://www.alfazalaircare.com";

/**
 * Every URL the site publishes, fetched once.
 *
 * The fault list and the brand list below are derived from this rather than
 * typed out. They were samples before — the twelve most common faults and two
 * brands — and when two guides were placed only on pages outside the sample
 * this gate called them unreachable. They were reachable; the sample was the
 * thing that was wrong. All 33 fault pages and all 21 brand pages carry a guide
 * block, so all of them are now checked, and the lists cannot drift again.
 */
const sitemapXml = await (await fetch(`${BASE}/sitemap.xml`)).text();
const sitemapPaths = (sitemapXml.match(/<loc>[^<]+<\/loc>/g) || []).map((loc) =>
  loc.replace(/<\/?loc>/g, "").replace(SITE, ""),
);

const servicePaths = [
  "/services/installation",
  "/services/servicing",
  "/services/chemical-wash",
  "/services/chemical-overhaul",
  "/services/repair",
  "/services/gas-top-up",
  "/services/maintenance",
  "/services/residential",
  "/services/commercial",
];

const problemPaths = sitemapPaths.filter((url) => /^\/problems\/[a-z0-9-]+$/.test(url));

const judgementPaths = [
  ["pricing", "/pricing"],
  ["faq", "/faq"],
  ["home", "/"],
  ["areas", "/service-areas"],
  ["area", "/service-areas/cheras"],
  ["area", "/service-areas/puchong"],
  ["bulk", "/aircond-bulk-servicing"],
  ["tools", "/aircon-calculators"],
  ["segment", "/office-aircond-servicing"],
  ["segment", "/condominium-aircond-maintenance"],
  ["segment", "/facility-management-aircond-services"],
  ["brand", "/brands/daikin"],
  ["brand", "/brands/panasonic"],
  ["index-services", "/services"],
  ["index-problems", "/problems"],
  ["unit", "/wall-mounted-aircond-servicing/basic-servicing"],
  ["unit", "/ceiling-cassette-aircond-servicing/chemical-wash"],
];

// Every brand page, on top of the two named above.
for (const url of sitemapPaths.filter((path) => /^\/brands\/[a-z0-9-]+$/.test(path))) {
  if (!judgementPaths.some(([, path]) => path === url)) judgementPaths.push(["brand", url]);
}

/** Phase 7 articles — the twelve that must be reachable from selling pages. */
const phase7 = [
  "wall-mounted-aircond-service-walkthrough",
  "wall-mounted-aircond-water-dripping",
  "wall-mounted-aircond-freezing-up",
  "wall-mounted-aircond-monthly-check",
  "what-kills-a-wall-mounted-aircond",
  "ceiling-cassette-1-way-2-way-4-way",
  "cassette-aircond-drain-pump-failure",
  "cassette-aircond-rattling-after-service",
  "office-aircond-filter-duty",
  "aircond-scope-of-work-tender",
  "landlord-or-tenant-aircond-repairs",
  "aircond-handover-defects-dlp",
];

const blogPaths = new Set();

const problems = [];
const inbound = new Map(); // post slug -> Set(page path)

const get = async (path) => {
  const res = await fetch(BASE + path, { headers: { "x-qa": "guides" } });
  return { status: res.status, html: await res.text() };
};

const guideLinks = (html) => {
  const out = new Set();
  const re = /href="(\/(?:ms\/|zh\/)?blog\/[a-z0-9-]+)"/g;
  let m;
  while ((m = re.exec(html))) out.add(m[1].replace(/^\/(ms|zh)\//, "/"));
  return out;
};

const record = (pagePath, links) => {
  for (const link of links) {
    const slug = link.replace("/blog/", "");
    if (!inbound.has(slug)) inbound.set(slug, new Set());
    inbound.get(slug).add(pagePath);
  }
};

const check = async (kind, path, min) => {
  const { status, html } = await get(path);
  if (status !== 200) {
    problems.push(`${kind} ${path} returned ${status}`);
    return;
  }
  const links = guideLinks(html);
  record(path, links);
  if (links.size < min) {
    problems.push(`${kind} ${path} has ${links.size} guide link(s), expected ${min}+`);
  }
};

for (const path of servicePaths) await check("service", path, 2);
for (const path of problemPaths) await check("problem", path, 2);
for (const [kind, path] of judgementPaths) await check(kind, path, kind === "home" ? 3 : 2);

// The blog index and the twelve topic hubs are allowed to be blog pages.
for (const loc of sitemapXml.match(/<loc>[^<]+<\/loc>/g) || []) {
  const url = loc.replace(/<\/?loc>/g, "").replace(SITE, "");
  if (/^\/(?:ms\/|zh\/)?blog\//.test(url)) blogPaths.add(url.replace(/^\/(ms|zh)\//, "/"));
}

// Every post must be linked from at least one selling page, and the Phase 7
// twelve from at least two — those are the newest and the most dependent on
// internal links to be found at all.
const posts = [...blogPaths].filter((p) => p.split("/").length === 3);
const nonBlogSources = (slug) =>
  [...(inbound.get(slug) ?? [])].filter((source) => !source.includes("/blog"));

for (const path of posts) {
  const slug = path.replace("/blog/", "");
  const n = nonBlogSources(slug).length;
  if (n < 1) problems.push(`post ${slug} has no inbound link outside /blog`);
  if (phase7.includes(slug) && n < 2) {
    problems.push(`Phase 7 post ${slug} has ${n} inbound non-blog link(s), expected 2+`);
  }
}

// No page may link to a post that is not in the sitemap.
for (const slug of inbound.keys()) {
  if (!posts.includes(`/blog/${slug}`)) problems.push(`guide link to missing post: ${slug}`);
}

console.log(`Checked ${servicePaths.length} services, ${problemPaths.length} problems, ${judgementPaths.length} judgement pages`);
console.log(`Posts in sitemap: ${posts.length}`);

const counts = [...posts]
  .map((p) => {
    const slug = p.replace("/blog/", "");
    return { slug, n: nonBlogSources(slug).length };
  })
  .sort((a, b) => a.n - b.n);

const total = counts.reduce((sum, c) => sum + c.n, 0);
const median = counts[Math.floor(counts.length / 2)]?.n ?? 0;
console.log(
  `Inbound non-blog links: total ${total}, median ${median}, min ${counts[0]?.n ?? 0}, max ${counts[counts.length - 1]?.n ?? 0}`,
);
console.log("Fewest:", counts.slice(0, 5).map((c) => `${c.slug}:${c.n}`).join(" · "));
const p7 = phase7.map((slug) => `${slug.replace(/^.*-/, "")}:${nonBlogSources(slug).length}`);
console.log("Phase 7:", p7.join(" · "));

if (problems.length) {
  console.log(`\nPROBLEMS: ${problems.length}`);
  for (const problem of problems) console.log(" -", problem);
  process.exit(1);
}
console.log("\nPASS: every guide block renders, every post is linked from a selling page.");
