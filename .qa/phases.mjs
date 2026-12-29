/**
 * Phase completeness audit — rebuilds the URL inventory from the sitemap and
 * checks every page against the promises the roadmap made for its phase.
 *
 * For each phase group it reports: pages found, average body length, whether
 * every page returns 200, self-referencing canonical, exactly one H1, the full
 * en-MY / ms-MY / zh-Hans-MY / x-default hreflang set, and pages under the
 * thin-content floor.
 *
 * Run against a built site:  node .qa/phases.mjs
 */
import { readFileSync } from "node:fs";

const BASE = process.env.QA_BASE ?? "http://127.0.0.1:3310";
const SITE = "https://www.alfazalaircare.com";

// ── route table from source ────────────────────────────────────────────────
const src = readFileSync("lib/i18n/routes.ts", "utf8");
const routes = {};
for (const m of src.matchAll(
  /(\w+):\s*\{\s*en:\s*"([^"]*)",\s*ms:\s*"([^"]*)",\s*zh:\s*"([^"]*)",?\s*\}/g,
)) {
  routes[m[1]] = { en: m[2], ms: m[3], zh: m[4] };
}
const P2 = [
  "wallMountServicing",
  "cassetteServicing",
  "wallBasic",
  "wallWash",
  "wallOverhaul",
  "wallInstall",
  "cassetteBasic",
  "cassetteWash",
  "cassetteOverhaul",
  "cassetteInstall",
];
const P3 = [
  "bulkServicing",
  "bulkWall",
  "bulkCassette",
  "bulkChemicalWash",
  "bulkRoutineServicing",
  "commercialBulk",
  "corporateMaintenance",
  "maintenanceContract",
];
const P4 = [
  "wallHp15",
  "wallHp25",
  "wallHp35",
  "cassetteHp15",
  "cassetteHp25",
  "cassetteHp35",
  "cassetteHp45",
  "cassetteHp56",
];
const P5 = [
  "officeServicing",
  "commercialBuildingServicing",
  "condominiumMaintenance",
  "hotelMaintenance",
  "restaurantServicing",
  "shoppingMallMaintenance",
  "retailShopServicing",
  "factoryMaintenance",
  "warehouseMaintenance",
  "schoolServicing",
  "clinicMaintenance",
  "propertyManagementServices",
  "facilityManagementServices",
];
const groupOfKey = (k) =>
  P2.includes(k)
    ? "P2-systems"
    : P3.includes(k)
      ? "P3-bulk"
      : P4.includes(k)
        ? "P4-hp"
        : P5.includes(k)
          ? "P5-segments"
          : k === "serviceAreas"
            ? "P6-hub"
            : k === "blog"
              ? "P7-hub"
              : "other";
const keyByPath = new Map();
for (const [k, v] of Object.entries(routes))
  for (const loc of Object.keys(v))
    keyByPath.set((loc === "en" ? "/" : `/${loc}/`) + v[loc], k);

// ── crawl ──────────────────────────────────────────────────────────────────
const sm = await (await fetch(BASE + "/sitemap.xml")).text();
const urls = (sm.match(/<loc>[\s\S]*?<\/loc>/g) || []).map((t) =>
  t
    .replace(/<\/?loc>/g, "")
    .trim()
    .replace(SITE, ""),
);

const groupOf = (p) => {
  /* "/ms" and "/zh" are real paths (the home pages), not only prefixes. */
  const locale =
    p === "/ms" || p.startsWith("/ms/")
      ? "ms"
      : p === "/zh" || p.startsWith("/zh/")
        ? "zh"
        : "en";
  const rest = p.replace(/^\/(ms|zh)(?=\/)/, "") || "/";
  const areas = routes.serviceAreas[locale];
  if (rest.startsWith("/" + areas + "/")) return "P6-areas";
  if (
    rest.startsWith(
      "/" +
        routes.blog[locale] +
        "/" +
        routes.blogCategory[locale].split("/")[1] +
        "/",
    )
  )
    return "blog-topic";
  if (rest.startsWith("/" + routes.blog[locale] + "/")) return "P7-blog";
  const k = keyByPath.get(p) ?? keyByPath.get(rest);
  return k ? groupOfKey(k) : "other";
};

const attr = (h, re) => (h.match(re) || [])[1] || null;
const words = (h) => {
  const main = (h.match(/<main[\s\S]*?<\/main>/) || [h])[0];
  const txt = main
    .replace(/<script[\s\S]*?<\/script>/g, " ")
    .replace(/<[^>]+>/g, " ");
  return {
    en: (txt.match(/[A-Za-z][A-Za-z'-]*/g) || []).length,
    cjk: (txt.match(/[\u4e00-\u9fff]/g) || []).length,
  };
};

const rows = [];
const queue = urls.slice();
async function worker() {
  while (queue.length) {
    const path = queue.shift();
    const res = await fetch(BASE + path);
    const html = await res.text();
    const canon = attr(html, /<link rel="canonical" href="([^"]+)"/i);
    const hls = [
      ...html.matchAll(
        /<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/gi,
      ),
    ].map((m) => m[1].toLowerCase() + "=" + m[2].replace(SITE, ""));
    rows.push({
      path: path || "/",
      status: res.status,
      group: groupOf(path),
      canon: canon ? canon.replace(SITE, "") || "/" : null,
      hls,
      h1: (html.match(/<h1[\s>]/g) || []).length,
      title: attr(html, /<title>([\s\S]*?)<\/title>/),
      desc: attr(html, /<meta name="description" content="([^"]*)"/),
      ...words(html),
    });
  }
}
await Promise.all(Array.from({ length: 12 }, worker));

const by = {};
for (const r of rows) (by[r.group] ??= []).push(r);

for (const g of Object.keys(by).sort()) {
  const rs = by[g];
  const bad = rs.filter((r) => r.status !== 200);
  const noCanon = rs.filter((r) => r.canon !== r.path);
  const h1bad = rs.filter((r) => r.h1 !== 1);
  const hlBad = rs.filter(
    (r) =>
      r.hls
        .map((s) => s.split("=")[0])
        .sort()
        .join(",") !== "en-my,ms-my,x-default,zh-hans-my",
  );
  const isZh = (path) => path === "/zh" || path.startsWith("/zh/");
  const isMs = (path) => path === "/ms" || path.startsWith("/ms/");
  const thin = rs.filter((r) => (isZh(r.path) ? r.cjk < 900 : isMs(r.path) ? r.en < 600 : r.en < 700));
  const avg = Math.round(
    rs.reduce((a, r) => a + (isZh(r.path) ? r.cjk : r.en), 0) /
      rs.length,
  );
  console.log(
    `${g.padEnd(13)} n=${String(rs.length).padStart(3)} avg=${String(avg).padStart(4)}  200:${bad.length ? "FAIL" : "ok"}  canon:${noCanon.length}  h1:${h1bad.length}  hreflang:${hlBad.length}  thin:${thin.length}`,
  );
  for (const r of bad.slice(0, 3)) console.log("   STATUS", r.status, r.path);
  for (const r of noCanon.slice(0, 3))
    console.log("   CANON", r.path, "->", r.canon);
  for (const r of h1bad.slice(0, 3)) console.log("   H1", r.h1, r.path);
  for (const r of hlBad.slice(0, 3))
    console.log("   HREFLANG", r.path, JSON.stringify(r.hls));
  for (const r of thin.slice(0, 12))
    console.log("   THIN", r.path, r.en, "words /", r.cjk, "cjk");
}

const seen = new Map();
for (const r of rows)
  if (r.title) seen.set(r.title, (seen.get(r.title) || []).concat(r.path));
const dupT = [...seen].filter(([, v]) => v.length > 1);
const seenD = new Map();
for (const r of rows)
  if (r.desc) seenD.set(r.desc, (seenD.get(r.desc) || []).concat(r.path));
const dupD = [...seenD].filter(([, v]) => v.length > 1);
console.log(
  `\nSitemap URLs: ${urls.length} · fetched: ${rows.length} · duplicate titles: ${dupT.length} · duplicate descriptions: ${dupD.length}`,
);
for (const [t, v] of dupT.slice(0, 4))
  console.log("  T", JSON.stringify(t).slice(0, 90), v.slice(0, 3));
for (const [t, v] of dupD.slice(0, 4))
  console.log("  D", JSON.stringify(t).slice(0, 90), v.slice(0, 3));
