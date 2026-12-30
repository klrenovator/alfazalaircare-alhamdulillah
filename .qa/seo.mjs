const BASE = "http://127.0.0.1:3310";
const SITE = "https://www.alfazalaircare.com";

const decodeEntities = (s) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&nbsp;/g, " ");

const norm = (u) => {
  try {
    const x = new URL(u, BASE);
    if (x.origin !== BASE && x.origin !== SITE) return null;
    return x.pathname || "/";
  } catch {
    return null;
  }
};

const sm = await (await fetch(BASE + "/sitemap.xml")).text();
const paths = (sm.match(/<loc>[\s\S]*?<\/loc>/g) || [])
  .map((t) => norm(t.replace(/<\/?loc>/g, "").trim()))
  .filter(Boolean);

const CJK = /[\u3400-\u9FFF\uF900-\uFAFF\u3040-\u30FF\uAC00-\uD7AF]/;
const widthOf = (t) => { let w = 0; for (const c of t) w += CJK.test(c) ? 2 : 1; return w; };

const issues = [];
/** Length opinions, not defects: reported, but they do not fail the gate. */
const soft = [];
const stats = { titles: new Map(), descriptions: new Map() };

for (const path of paths) {
  const res = await fetch(BASE + path, { redirect: "manual" });
  const html = await res.text();

  const title = decodeEntities((html.match(/<title>([\s\S]*?)<\/title>/) || [])[1]?.trim() || "");
  const desc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
  const canonical = (html.match(/<link rel="canonical" href="([^"]*)"/) || [])[1] || "";
  const robots = (html.match(/<meta name="robots" content="([^"]*)"/) || [])[1] || "";
  const lang = (html.match(/<html[^>]*\slang="([^"]*)"/) || [])[1] || "";
  const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((m) =>
    m[1].replace(/<[^>]+>/g, "").trim(),
  );
  const alternates = [...html.matchAll(/<link rel="alternate"[^>]*hrefLang="([^"]*)"[^>]*href="([^"]*)"/g)];
  const ogImage = (html.match(/<meta property="og:image" content="([^"]*)"/) || [])[1] || "";
  const imgsNoAlt = [...html.matchAll(/<img\b[^>]*>/g)].filter((m) => !/\balt="/.test(m[0])).length;

  // ── title
  if (!title) issues.push([path, "MISSING title"]);
  else {
    const tw = widthOf(title);
    if (tw > 66) soft.push([path, `title too long (${tw} units, ${title.length} chars)`]);
    if (tw < 20) soft.push([path, `title too short (${tw} units)`]);
    const n = stats.titles.get(title) || [];
    n.push(path);
    stats.titles.set(title, n);
  }

  // ── description
  if (!desc) issues.push([path, "MISSING meta description"]);
  else {
    const dw = widthOf(desc);
    if (dw > 168) soft.push([path, `description too long (${dw} units)`]);
    if (dw < 90) soft.push([path, `description too short (${dw} units, ${desc.length} chars)`]);
    const n = stats.descriptions.get(desc) || [];
    n.push(path);
    stats.descriptions.set(desc, n);
  }

  // ── canonical must be self-referencing
  const expected = SITE + (path === "/" ? "" : path);
  if (!canonical) issues.push([path, "MISSING canonical"]);
  else if (canonical !== expected) issues.push([path, `canonical mismatch: ${canonical} != ${expected}`]);

  // ── robots
  if (/noindex/.test(robots)) issues.push([path, `NOINDEX (${robots})`]);

  // ── lang
  const wantLang = path.startsWith("/ms") ? "ms-MY" : path.startsWith("/zh") ? "zh-Hans-MY" : "en-MY";
  if (lang !== wantLang) issues.push([path, `html lang="${lang}" expected "${wantLang}"`]);

  // ── h1
  if (h1s.length === 0) issues.push([path, "MISSING h1"]);
  else if (h1s.length > 1) issues.push([path, `${h1s.length} h1 tags`]);

  // ── hreflang set
  const langs = alternates.map((a) => a[1]).sort();
  const want = ["en-MY", "ms-MY", "x-default", "zh-Hans-MY"].sort();
  if (JSON.stringify(langs) !== JSON.stringify(want))
    issues.push([path, `hreflang set [${langs.join(",")}]`]);

  // ── og:image
  if (!ogImage) issues.push([path, "MISSING og:image"]);

  // ── img alt
  if (imgsNoAlt > 0) issues.push([path, `${imgsNoAlt} <img> without alt`]);
}

// duplicate titles / descriptions
const dupTitles = [...stats.titles].filter(([, v]) => v.length > 1);
const dupDescs = [...stats.descriptions].filter(([, v]) => v.length > 1);

console.log(`Audited: ${paths.length} pages\n`);
console.log(`ISSUES: ${issues.length}`);
for (const [p, msg] of issues.slice(0, 60)) console.log(`  ${p}\n      ${msg}`);

console.log(`\nLENGTH NOTES (not enforced): ${soft.length}`);
for (const [p, msg] of soft.slice(0, 60)) console.log(`  ${p}\n      ${msg}`);

console.log(`\nDUPLICATE TITLES: ${dupTitles.length}`);
for (const [t, v] of dupTitles.slice(0, 10)) console.log(`  "${t}"\n      ${v.join(", ")}`);

console.log(`\nDUPLICATE DESCRIPTIONS: ${dupDescs.length}`);
for (const [d, v] of dupDescs.slice(0, 10)) console.log(`  "${d.slice(0, 60)}…"\n      ${v.join(", ")}`);

/*
 * Same problem `crawl.mjs` had: a report that cannot fail. Canonical, hreflang,
 * `lang`, `<h1>`, `noindex`, `og:image`, missing `alt` and duplicates are all
 * defects, so they fail the run. Title and description lengths are judgement
 * calls and only get counted.
 */
const hardFailures = issues.length + dupTitles.length + dupDescs.length;
console.log(
  hardFailures === 0
    ? "PASS: canonicals, hreflang, lang, h1, robots, og:image, alt and uniqueness all hold."
    : `FAIL: ${hardFailures} defect(s).`,
);
process.exit(hardFailures === 0 ? 0 : 1);
