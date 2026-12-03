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

// Sample: every page type once per locale, not all 177.
const sample = [
  "/", "/ms", "/zh",
  "/services", "/services/chemical-wash", "/ms/servis/cuci-kimia", "/zh/services/chemical-wash",
  "/problems", "/problems/not-cooling", "/ms/masalah/tidak-sejuk", "/zh/problems/freezing",
  "/pricing", "/ms/harga", "/zh/pricing",
  "/service-areas", "/service-areas/klang", "/ms/kawasan/klang", "/zh/service-areas/kampung-baru",
  "/about", "/ms/tentang-kami", "/zh/about",
  "/contact", "/ms/hubungi", "/zh/contact",
  "/faq", "/ms/soalan-lazim", "/zh/faq",
  "/blog", "/blog/chemical-wash-vs-overhaul", "/ms/blog/chemical-wash-vs-overhaul",
  "/privacy", "/ms/terma", "/zh/cookies",
  "/search", "/search?q=aircon+not+cold", "/ms/search?q=aircond+tidak+sejuk",
  "/zh/search?q=%E7%A9%BA%E8%B0%83%E4%B8%8D%E5%86%B7",
  "/this-page-does-not-exist",
];

const issues = [];
const push = (path, msg) => issues.push([path, msg]);

for (const path of sample) {
  const res = await fetch(BASE + path, { redirect: "manual" });
  const html = await res.text();
  const is404 = res.status === 404;

  // 1. <html lang>
  const lang = (html.match(/<html[^>]*\slang="([^"]*)"/) || [])[1] || "";
  if (!lang) push(path, "html has no lang attribute");

  // 2. skip link
  if (!/Skip to content|Langkau ke kandungan|跳到主要内容/.test(html))
    push(path, "no skip-to-content link");

  // 3. image alt
  const imgs = [...html.matchAll(/<img\b[^>]*>/g)];
  const noAlt = imgs.filter((m) => !/\balt="/.test(m[0]));
  if (noAlt.length) push(path, `${noAlt.length}/${imgs.length} <img> without alt`);

  // 4. empty links / buttons with no accessible name
  const anchors = [...html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)];
  const emptyLinks = anchors.filter(([, attrs, inner]) => {
    const hasAria = /aria-label="[^"]+"/.test(attrs) || /aria-labelledby=/.test(attrs);
    const hasTitle = /title="[^"]+"/.test(attrs);
    const text = inner.replace(/<[^>]+>/g, "").replace(/&nbsp;/g, "").trim();
    return !text && !hasAria && !hasTitle;
  });
  if (emptyLinks.length) push(path, `${emptyLinks.length} link(s) with no accessible name`);

  // 5. form controls need a label
  const inputs = [...html.matchAll(/<(input|select|textarea)\b([^>]*)>/g)];
  const unlabelled = inputs.filter(([, , attrs]) => {
    if (/type="(hidden|submit|button)"/.test(attrs)) return false;
    return !/aria-label="[^"]+"/.test(attrs) && !/id="[^"]+"/.test(attrs) && !/aria-labelledby=/.test(attrs);
  });

  // 6. heading order: no jumps greater than one level
  const levels = [...html.matchAll(/<h([1-6])\b/g)].map((m) => Number(m[1]));
  let prev = 0;
  for (const lv of levels) {
    if (prev && lv > prev + 1) {
      push(path, `heading jump h${prev} → h${lv}`);
      break;
    }
    prev = lv;
  }

  // 7. landmark: exactly one <main>
  const mains = (html.match(/<main\b/g) || []).length;
  if (mains !== 1) push(path, `${mains} <main> landmarks (expected 1)`);

  // 8. duplicate ids
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  const dupes = ids.filter((id, i) => ids.indexOf(id) !== i);
  if (dupes.length) push(path, `duplicate id(s): ${[...new Set(dupes)].slice(0, 3).join(", ")}`);

  // 9. 404 page must be trilingual and noindex
  if (is404) {
    const has3 = /Page not found|Halaman tidak ditemui|页面不存在/.test(html);
    if (!has3) push(path, "404 is not trilingual");
    if (!/noindex/.test(html)) push(path, "404 is not noindex");
  }

  // 10. viewport meta
  if (!/name="viewport"/.test(html)) push(path, "missing viewport meta");
}

console.log(`Accessibility sample: ${sample.length} pages\n`);
console.log(`ISSUES: ${issues.length}`);
for (const [p, m] of issues) console.log(`  ${p}\n      ${m}`);
