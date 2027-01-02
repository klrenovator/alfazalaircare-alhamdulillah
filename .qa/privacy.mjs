/**
 * Privacy gate — the notice has to describe the site that is actually running.
 *
 * Phase 9 added button-level events and a GA4 loader that is dormant until the
 * owner sets an ID. None of that was in the privacy notice, which still said
 * "page views only, Vercel Analytics" — under the PDPA the notice *is* the
 * record of what the visitor agreed to, so a stale one is not cosmetic.
 *
 * This gate reads the rendered legal pages in all three locales and fails when:
 *
 *   1. the privacy notice does not describe the analytics actually in use
 *      (Vercel Analytics, Speed Insights, the conversion events, consent);
 *   2. it does not tell the visitor about Google Analytics and its `_ga`
 *      cookies — present or not, the notice must say which;
 *   3. the notice's on/off state disagrees with the build — the measurement ID
 *      may come from `NEXT_PUBLIC_GA_ID` or from `siteConfig.analytics` — so
 *      "we do not run Google Analytics" cannot survive the switch;
 *   4. Google's script appears in server HTML, which would mean it loads before
 *      the visitor has had the chance to press Decline.
 *
 *   node .qa/privacy.mjs
 */
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");

const BASE = "http://127.0.0.1:3310";

const PAGES = [
  { kind: "privacy", path: "/privacy", locale: "en" },
  { kind: "privacy", path: "/ms/dasar-privasi", locale: "ms" },
  { kind: "privacy", path: "/zh/privacy", locale: "zh" },
  { kind: "cookie", path: "/cookies", locale: "en" },
  { kind: "cookie", path: "/ms/kuki", locale: "ms" },
  { kind: "cookie", path: "/zh/cookies", locale: "zh" },
  { kind: "home", path: "/", locale: "en" },
];

const WORDS = {
  en: { anonymous: "anonymous", consent: "Cookie settings", updated: /last updated/i },
  ms: { anonymous: "tanpa nama", consent: "Tetapan Kuki", updated: /kemas kini terakhir/i },
  zh: { anonymous: "匿名", consent: "Cookie 设置", updated: /最后更新/ },
};

const STATE = {
  off: {
    en: "We do not run Google Analytics today",
    ms: "Kami tidak menjalankan Google Analytics",
    zh: "我们目前没有启用 Google Analytics",
  },
  on: {
    en: "Google Analytics is switched on",
    ms: "Google Analytics diaktifkan untuk laman ini",
    zh: "本站已启用 Google Analytics",
  },
};

const problems = [];
const pages = new Map();

for (const page of PAGES) {
  const res = await fetch(BASE + page.path, { redirect: "manual" });
  if (res.status !== 200) {
    problems.push(`${page.path} returned ${res.status}`);
    continue;
  }
  pages.set(page.path, await res.text());
}

const html = (p) => pages.get(p) ?? "";

// 1+2. Every privacy notice names what is running, in its own language.
for (const page of PAGES.filter((p) => p.kind === "privacy")) {
  const body = html(page.path);
  const words = WORDS[page.locale];

  for (const required of ["Vercel Analytics", "Speed Insights", "Google Analytics", "_ga"]) {
    if (!body.includes(required)) {
      problems.push(`${page.path} (${page.locale}) does not mention ${required}`);
    }
  }
  if (!body.toLowerCase().includes(words.anonymous.toLowerCase())) {
    problems.push(`${page.path} (${page.locale}) does not say the counts are anonymous`);
  }
  if (!body.includes(words.consent)) {
    problems.push(`${page.path} (${page.locale}) does not tell the visitor how to switch analytics off`);
  }
  if (!words.updated.test(body)) {
    problems.push(`${page.path} (${page.locale}) has no "last updated" date`);
  }
}

// 3. The cookie policy has to mention the optional cookies by name.
for (const page of PAGES.filter((p) => p.kind === "cookie")) {
  const body = html(page.path);
  for (const required of ["_ga", "Google Analytics", "Speed Insights"]) {
    if (!body.includes(required)) {
      problems.push(`${page.path} (${page.locale}) cookie policy does not mention ${required}`);
    }
  }
}

// 4. The notice's state must match the build. The measurement ID may come from
//    the environment or from `siteConfig.analytics` (lib/site.ts); both count,
//    or the notice would say "we do not run Google Analytics" on a site that
//    plainly does.
const GA_IN_CONFIG = /ga4MeasurementId:\s*"G-[A-Z0-9]+"/.test(read("lib/site.ts"));
const expected = process.env.NEXT_PUBLIC_GA_ID || GA_IN_CONFIG ? "on" : "off";
const seen = new Set();
for (const page of PAGES.filter((p) => p.kind === "privacy")) {
  const body = html(page.path);
  const on = body.includes(STATE.on[page.locale]);
  const off = body.includes(STATE.off[page.locale]);
  if (on === off) {
    problems.push(
      `${page.path} (${page.locale}) says neither "Google Analytics is on" nor "is not running" — the switch and the notice cannot both be unstated`,
    );
    continue;
  }
  seen.add(on ? "on" : "off");
}
if (seen.size > 1) {
  problems.push(`the three locales disagree about whether Google Analytics is running (${[...seen].join(", ")})`);
}
if (seen.size === 1 && !seen.has(expected)) {
  problems.push(
    `the notice says Google Analytics is ${[...seen][0]}, but NEXT_PUBLIC_GA_ID in this build is ${expected ? "set" : "empty"} — reword the notice or fix the variable`,
  );
}

// 5. Nothing from Google may appear in server HTML: the loader is client-side
//    and stops on a Decline, so a server-rendered gtag would be a consent breach.
for (const page of PAGES) {
  const body = html(page.path);
  for (const marker of ["googletagmanager.com", "gtag/js", "google-analytics.com"]) {
    if (body.includes(marker)) {
      problems.push(`${page.path} server-renders ${marker} — GA4 must stop on a Decline`);
    }
  }
}

console.log(
  `Legal pages: ${pages.size} · locales: 3 · Google Analytics state: ${[...seen].join("/") || "unstated"} (expected ${expected})`,
);

if (problems.length) {
  console.log(`\nPROBLEMS: ${problems.length}`);
  for (const problem of problems) console.log(" -", problem);
  process.exit(1);
}
console.log("\nPASS: the notice describes the analytics this build actually runs.");
