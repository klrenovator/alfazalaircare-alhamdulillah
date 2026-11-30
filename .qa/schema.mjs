const BASE = "http://127.0.0.1:3310";
const SITE = "https://www.alfazalaircare.com";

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

const faqIds = new Map(); // @id -> [pages]
const problems = [];
const typesSeen = new Map();

for (const path of paths) {
  const html = await (await fetch(BASE + path)).text();
  // JSON-LD appears both as a <script type="application/ld+json"> node AND
  // escaped inside the RSC payload. Only parse the real script tags.
  const blocks = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];

  const ids = [];
  for (const [, json] of blocks) {
    let data;
    try {
      data = JSON.parse(json);
    } catch {
      problems.push([path, "JSON-LD does not parse"]);
      continue;
    }
    const nodes = data["@graph"] ? data["@graph"] : [data];
    for (const node of nodes) {
      const type = node["@type"];
      if (type) typesSeen.set(type, (typesSeen.get(type) || 0) + 1);
      if (node["@id"]) ids.push(node["@id"]);
      if (type === "FAQPage") {
        if (!faqIds.has(node["@id"])) faqIds.set(node["@id"], []);
        faqIds.get(node["@id"]).push(path);
      }
      if (type === "AggregateRating" || type === "Review")
        problems.push([path, `FORBIDDEN: ${type} present (no real reviews exist)`]);
    }
  }

  // duplicate @id within one page is also invalid
  const dupes = ids.filter((id, i) => ids.indexOf(id) !== i);
  if (dupes.length) problems.push([path, `duplicate @id within page: ${[...new Set(dupes)].join(", ")}`]);
}

const collisions = [...faqIds].filter(([, pages]) => pages.length > 1);

console.log(`Schema audit — ${paths.length} pages\n`);
console.log("Node types emitted:");
for (const [t, n] of [...typesSeen].sort((a, b) => b[1] - a[1])) console.log(`  ${String(n).padStart(4)}  ${t}`);

console.log(`\nDistinct FAQPage @ids: ${faqIds.size}`);
console.log(`FAQPage @id COLLISIONS: ${collisions.length}`);
for (const [id, pages] of collisions.slice(0, 8)) {
  console.log(`  ${id}\n      shared by ${pages.length} pages: ${pages.slice(0, 4).join(", ")}`);
}

console.log(`\nOTHER PROBLEMS: ${problems.length}`);
for (const [p, m] of problems.slice(0, 20)) console.log(`  ${p}\n      ${m}`);
