/**
 * Multilingual QA — Phase 8.
 *
 * Translations were written inside each phase, so the risk is not that a page
 * has no Malay version; it is that a small piece of English survives inside it:
 * a section heading added later, a card label, an aria string. Nothing else on
 * the site would catch that, because the page still has a translated title, a
 * translated description and correct hreflang.
 *
 * For every URL in the sitemap this script checks:
 *
 *   1. all three locale variants return 200;
 *   2. hreflang on each variant points at all three plus x-default, and is
 *      reciprocal — the ms page names the en page and the en page names it;
 *   3. <html lang> matches the locale;
 *   4. no visible text on an MS or ZH page contains a string that only exists
 *      in English (a short list of UI phrases, not content words).
 *
 *   node .qa/locales.mjs
 */
const BASE = "http://127.0.0.1:3310";
const SITE = "https://www.alfazalaircare.com";

/** English UI phrases that must never appear on an MS or ZH page. */
const LEAKS = [
  "Guides for this service",
  "Read this before you book a repair",
  "Guides for this kind of building",
  "Before you book in this area",
  "Guides worth reading first",
  "Read before you choose",
  "Guides for this system",
  "Read before you book",
  "Read the job before you book it",
  "More guides",
  "Related services and fixes",
  "In the same cluster",
  "Related problems",
  "Common problems this fixes",
  "What is included",
  "Common questions",
  "min read",
];

const problems = [];
const seen = new Set();

const get = async (path) => {
  const res = await fetch(BASE + path);
  return { status: res.status, html: await res.text() };
};

const text = (html) =>
  html
    .replace(/<script[\s\S]*?<\/script>/g, " ")
    .replace(/<style[\s\S]*?<\/style>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&[a-z]+;/g, " ");

const sitemap = await (await fetch(BASE + "/sitemap.xml")).text();
const urls = (sitemap.match(/<loc>[^<]+<\/loc>/g) || [])
  .map((tag) => tag.replace(/<\/?loc>/g, "").replace(SITE, ""))
  .filter(Boolean);
// The sitemap lists the bare domain for the home page, which normalises to ""
// — check it explicitly so the English home is covered like any other URL.
if (!urls.includes("/")) urls.unshift("/");

const expectedLang = { en: "en-MY", ms: "ms-MY", zh: "zh-Hans-MY" };

/** Locale of a path as the site defines it: prefix, not slug. */
const localeOf = (url) => (url.startsWith("/ms") ? "ms" : url.startsWith("/zh") ? "zh" : "en");

/** All hreflang alternates on a page, as { lang, href } pairs. */
const alternates = (html) =>
  [...html.matchAll(/<link[^>]*rel="alternate"[^>]*>/gi)]
    .map((tag) => ({
      lang: (tag[0].match(/hrefLang="([^"]+)"/i) || [])[1],
      href: (tag[0].match(/href="([^"]+)"/i) || [])[1],
    }))
    .filter((entry) => entry.lang && entry.href);

const attr = (html, name) => alternates(html).find((entry) => entry.lang === name)?.href;

const pages = new Map(); // path -> { html, status }
const groups = new Map(); // canonical path -> { en, ms, zh, xDefault }

for (const url of urls) {
  const page = await get(url);
  if (page.status !== 200) {
    problems.push(`${url} returned ${page.status}`);
    continue;
  }
  pages.set(url, page);

  const canonical = ((page.html.match(/<link rel="canonical" href="([^"]+)"/) || [])[1] ?? "").replace(SITE, "") || "/";
  if (!canonical) {
    problems.push(`${url} has no canonical`);
    continue;
  }
  if (canonical !== url) problems.push(`${url} canonicals to ${canonical}`);

  const group = groups.get(canonical) ?? {};
  const locale = localeOf(url);
  if (locale === "en") group.en = canonical;
  group[locale] = url;
  const x = attr(page.html, "x-default");
  if (x) group.xDefault = x.replace(SITE, "") || "/";
  for (const [key, name] of [
    ["en", "en-MY"],
    ["ms", "ms-MY"],
    ["zh", "zh-Hans-MY"],
  ]) {
    const href = attr(page.html, name);
    if (!href) {
      problems.push(`${url} is missing hreflang ${name}`);
      continue;
    }
    const target = href.replace(SITE, "") || "/";
    if (group[key] && group[key] !== target) {
      problems.push(`${url} disagrees with ${group[key]} about the ${key} URL (${target})`);
    }
    group[key] = target;
  }
  groups.set(canonical, group);
}

// Every group must be three pages that each point at the same three.
for (const [canonical, group] of groups) {
  for (const locale of ["en", "ms", "zh"]) {
    const path = group[locale];
    if (!path) {
      problems.push(`${canonical} has no ${locale} variant`);
      continue;
    }
    const page = pages.get(path) ?? (await get(path));
    if (page.status !== 200) {
      problems.push(`${locale} variant ${path} returned ${page.status}`);
      continue;
    }
    const lang = (page.html.match(/<html[^>]+lang="([^"]+)"/) || [])[1];
    if (lang !== expectedLang[locale]) {
      problems.push(`${path} has <html lang="${lang}">, expected ${expectedLang[locale]}`);
    }
    for (const [key, name] of [
      ["en", "en-MY"],
      ["ms", "ms-MY"],
      ["zh", "zh-Hans-MY"],
    ]) {
      const href = ((attr(page.html, name) ?? "").replace(SITE, "") || "/");
      if (href !== group[key]) {
        problems.push(`${path} points its ${name} hreflang at ${href || "nothing"}, expected ${group[key]}`);
      }
    }
    if (!attr(page.html, "x-default")) problems.push(`${path} is missing x-default`);

    if (locale !== "en") {
      const body = text(page.html);
      for (const phrase of LEAKS) {
        if (body.includes(phrase)) problems.push(`${path} still shows English UI copy: "${phrase}"`);
      }
    }
  }
}

const split = { en: 0, ms: 0, zh: 0 };
for (const url of urls) split[localeOf(url)] += 1;

console.log(`URLs in sitemap: ${urls.length} · canonical groups: ${groups.size}`);
console.log(`Locale split: en ${split.en} · ms ${split.ms} · zh ${split.zh}`);

if (problems.length) {
  const unique = [...new Set(problems)];
  console.log(`\nPROBLEMS: ${unique.length}`);
  for (const problem of unique.slice(0, 40)) console.log(" -", problem);
  process.exit(1);
}
console.log("\nPASS: three locales on every URL, reciprocal hreflang, no English UI copy on MS/ZH.");
