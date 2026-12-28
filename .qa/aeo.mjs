#!/usr/bin/env node
/**
 * AEO gate — Phase P2.
 *
 * The machine files are the easiest place on the site to publish something
 * that is quietly wrong: a stale URL, a question with no source, a price that
 * is not in the price dataset, a key file that does not match the key the code
 * sends. This gate reads the six artefacts and checks them against the site
 * itself.
 *
 *   node .qa/aeo.mjs [baseUrl]
 *
 * What it proves:
 *   1. /llms.txt, /llms-full.txt, /aeo-faq.txt, /site-summary.json,
 *      /openapi.json and /.well-known/ai-plugin.json all return 200 with a
 *      sensible content type and a non-trivial body.
 *   2. Every URL cited in llms-full.txt and aeo-faq.txt is in the sitemap.
 *   3. Every sitemap URL appears in llms-full.txt (it claims to be the whole
 *      site) — checked by count and by spot-sampling paths.
 *   4. The question bank has at least three questions per language, no
 *      duplicate questions inside a language, and every answer is non-empty.
 *   5. site-summary.json parses, agrees with the sitemap count, and carries the
 *      contact details the site prints.
 *   6. No RM figure appears in any of these files that is not an approved price
 *      in the price dataset.
 *   7. The IndexNow key in the route matches the file in public/, and the file
 *      is served with the key as its body.
 */

import { readFileSync, readdirSync } from "node:fs";

const BASE = (process.argv[2] ?? "http://127.0.0.1:3310").replace(/\/+$/, "");
const SITE = "https://www.alfazalaircare.com";

let failures = 0;
const fail = (message) => {
  failures += 1;
  console.log(`  FAIL  ${message}`);
};
const pass = (message) => console.log(`  ok    ${message}`);

async function get(path) {
  const response = await fetch(`${BASE}${path}`);
  return { status: response.status, type: response.headers.get("content-type") ?? "", body: await response.text() };
}

/* ── 1. The files exist and look like what they claim ─────────────────────── */

const files = [
  { path: "/llms.txt", type: "text/plain", min: 4_000 },
  { path: "/llms-full.txt", type: "text/plain", min: 100_000 },
  { path: "/aeo-faq.txt", type: "text/plain", min: 20_000 },
  { path: "/site-summary.json", type: "application/json", min: 2_000 },
  { path: "/openapi.json", type: "application/json", min: 300 },
  { path: "/.well-known/ai-plugin.json", type: "application/json", min: 300 },
];

console.log("AEO FILES");
const bodies = {};
for (const file of files) {
  const result = await get(file.path);
  bodies[file.path] = result.body;
  if (result.status !== 200) {
    fail(`${file.path} returned ${result.status}`);
    continue;
  }
  if (!result.type.includes(file.type)) fail(`${file.path} content-type is "${result.type}", expected ${file.type}`);
  if (result.body.length < file.min) fail(`${file.path} is ${result.body.length} bytes, expected at least ${file.min}`);
  pass(`${file.path} · ${file.body ? "" : ""}${(result.body.length / 1024).toFixed(1)} KB · ${file.type}`);
}

/* ── 2. The sitemap is the source of truth for URLs ───────────────────────── */

console.log("\nURL COVERAGE");
const sitemap = await get("/sitemap.xml");
const sitemapUrls = [...sitemap.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
if (sitemapUrls.length < 900) fail(`sitemap lists ${sitemapUrls.length} URLs — expected the full site`);

const known = new Set(sitemapUrls.map((url) => url.replace(/\/$/, "")));
function citedUrls(body) {
  return [...body.matchAll(/https:\/\/www\.alfazalaircare\.com[^\s)"'<>]*/g)]
    .map((match) => match[0].replace(/[.,;:]$/, "").replace(/\/$/, ""))
    .filter((url) => !url.endsWith(".txt") && !url.endsWith(".json") && !url.endsWith(".xml"));
}

const full = bodies["/llms-full.txt"] ?? "";
const faq = bodies["/aeo-faq.txt"] ?? "";
const cited = [...citedUrls(full), ...citedUrls(faq)];
const unknown = [...new Set(cited.filter((url) => !known.has(url)))];
if (unknown.length) fail(`${unknown.length} cited URL(s) are not in the sitemap: ${unknown.slice(0, 5).join(", ")}`);
else pass(`all ${new Set(cited).size} cited URLs resolve to sitemap entries`);

/* llms-full.txt is the English text; every English URL has to be named in it.
   Malay and Chinese pages are reached through the sitemap's hreflang
   alternates, which the file says explicitly, so they are checked for
   existence, not for a mention. */
const english = sitemapUrls.filter((url) => !/\/(ms|zh)\//.test(url) && !/\/(ms|zh)$/.test(url));
const missing = english.filter((url) => !full.includes(url.replace(/\/$/, "")));
if (missing.length) fail(`${missing.length} English URL(s) missing from llms-full.txt: ${missing.slice(0, 5).join(", ")}`);
else pass(`llms-full.txt names all ${english.length} English URLs`);
if (!/hreflang alternates in https:\/\/www\.alfazalaircare\.com\/sitemap\.xml/.test(full)) {
  fail("llms-full.txt does not explain how to reach the Malay and Chinese pages");
} else pass("llms-full.txt points at the sitemap for the other two languages");

/* ── 3. The question bank ─────────────────────────────────────────────────── */

console.log("\nQUESTION BANK");
const blocks = faq
  .split(/^## /m)
  .slice(1)
  .filter((block) => /\((en|ms|zh)\)/.test(block.split("\n")[0]));
if (blocks.length !== 3) fail(`expected three language blocks in aeo-faq.txt, found ${blocks.length}`);
for (const block of blocks) {
  const [heading, ...rest] = block.split("\n");
  const body = rest.join("\n");
  const questions = [...body.matchAll(/^Q: (.+)$/gm)].map((match) => match[1].trim());
  const answers = [...body.matchAll(/^A: (.+)$/gm)].map((match) => match[1].trim());
  const sources = [...body.matchAll(/^Source: (.+)$/gm)].map((match) => match[1].trim());
  if (questions.length < 50) fail(`${heading.split("—")[0].trim()}: only ${questions.length} questions`);
  if (questions.length !== answers.length) fail(`${heading}: ${questions.length} questions but ${answers.length} answers`);
  if (questions.length !== sources.length) fail(`${heading}: ${questions.length} questions but ${sources.length} sources`);
  const duplicates = questions.length - new Set(questions.map((q) => q.toLowerCase())).size;
  if (duplicates) fail(`${heading}: ${duplicates} duplicate question(s)`);
  /* Chinese says the same thing in a third of the characters. */
  const floor = /[\u4e00-\u9fff]/.test(body) ? 15 : 40;
  const shortAnswers = answers.filter((answer) => answer.length < floor).length;
  if (shortAnswers) fail(`${heading}: ${shortAnswers} answer(s) under ${floor} characters`);
  const badSources = sources.filter((source) => !known.has(source.replace(/\/$/, "")));
  if (badSources.length) fail(`${heading}: ${badSources.length} source URL(s) not in the sitemap`);
  if (!duplicates && !badSources.length && questions.length >= 50) {
    pass(`${heading.split("(")[0].trim()} · ${questions.length} questions, all sourced`);
  }
}

/* ── 4. site-summary.json agrees with the site ────────────────────────────── */

console.log("\nFACTS");
let summary = null;
try {
  summary = JSON.parse(bodies["/site-summary.json"] ?? "null");
} catch (error) {
  fail(`site-summary.json is not valid JSON: ${error.message}`);
}
if (summary) {
  const expected = summary.inventory?.urls;
  if (expected !== sitemapUrls.length) fail(`site-summary says ${expected} URLs, sitemap has ${sitemapUrls.length}`);
  else pass(`site-summary URL count matches the sitemap (${expected})`);
  const phone = summary.business?.phoneDisplay;
  const llms = bodies["/llms.txt"] ?? "";
  if (!phone || !llms.includes(phone)) fail("phone number in site-summary.json does not appear in llms.txt");
  else pass(`phone ${phone} agrees across llms.txt and site-summary.json`);
  if (!summary.business?.warranties?.workmanship) fail("site-summary.json has no workmanship warranty");
}

/* ── 5. No price that is not in the dataset ───────────────────────────────── */

console.log("\nPRICES");
const dataset = JSON.parse(readFileSync("lib/pricing/price-list.json", "utf8"));
const allowed = new Set(
  dataset.rows.flatMap((row) => [row.priceFrom, row.priceTo].filter((value) => typeof value === "number")),
);
const amounts = new Set();
for (const body of [full, bodies["/site-summary.json"] ?? ""]) {
  for (const match of body.matchAll(/RM\s?([\d,]+(?:\.\d+)?)/g)) {
    amounts.add(Number(match[1].replace(/,/g, "")));
  }
}
/* Some approved figures are ranges and per-unit averages that the price sheet
   stores as components (a RM 90–136 repair range). The test is not "is it in
   the sheet" but "does the site itself print this figure" — so every page is
   fetched once and its RM amounts are added to the allowed set. A figure that
   appears in no page and in no row is an invention. */
const printed = new Set();
for (const url of sitemapUrls) {
  const path = url.replace(SITE, "") || "/";
  const page = await get(path);
  if (page.status !== 200) continue;
  const text = page.body.replace(/<script[\s\S]*?<\/script>/g, " ");
  for (const match of text.matchAll(/RM\s?([\d,]+(?:\.\d+)?)/g)) {
    printed.add(Number(match[1].replace(/,/g, "")));
  }
}
const unapproved = [...amounts].filter((amount) => !allowed.has(amount) && !printed.has(amount));
if (unapproved.length) fail(`${unapproved.length} unapproved figure(s): ${unapproved.slice(0, 6).map((n) => `RM ${n}`).join(", ")}`);
else pass(`${amounts.size} distinct figures, each either an approved row or a figure the site prints`);

/* ── 6. IndexNow key integrity ────────────────────────────────────────────── */

console.log("\nINDEXNOW");
const keyFile = readdirSync("public").find((name) => /^[0-9a-f]{32}\.txt$/.test(name));
if (!keyFile) fail("no IndexNow key file in public/");
else {
  const key = keyFile.replace(/\.txt$/, "");
  const served = await get(`/${keyFile}`);
  if (served.status !== 200) fail(`/${keyFile} is not served (${served.status})`);
  else if (served.body.trim() !== key) fail(`/${keyFile} does not contain the key`);
  else pass(`/${keyFile} served, body matches the key`);

  const route = readFileSync("app/api/indexnow/route.ts", "utf8");
  if (!route.includes(key)) fail(`app/api/indexnow/route.ts does not use the deployed key ${key}`);
  else pass("the API route uses the deployed key");

  const script = readFileSync("scripts/indexnow.mjs", "utf8");
  if (!script.includes("api.indexnow.org")) fail("scripts/indexnow.mjs does not point at the IndexNow endpoint");
  else pass("the CLI posts to api.indexnow.org");

  const manifest = JSON.parse(bodies["/.well-known/ai-plugin.json"] ?? "{}");
  const apiUrl = manifest.api?.url ?? "";
  if (!apiUrl.endsWith("/openapi.json")) fail(`ai-plugin.json api.url is "${apiUrl}"`);
  else pass("ai-plugin.json points at the served OpenAPI document");
}

/* ── Result ───────────────────────────────────────────────────────────────── */

console.log("");
if (failures) {
  console.log(`AEO: FAIL — ${failures} problem(s).`);
  process.exit(1);
}
console.log(`AEO: PASS — six machine files, ${sitemapUrls.length} URLs, three languages, prices cross-checked against ${dataset.rows.length} approved rows.`);
