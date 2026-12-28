#!/usr/bin/env node
/**
 * Submit the sitemap to IndexNow.
 *
 *   node scripts/indexnow.mjs                      # all URLs, live
 *   node scripts/indexnow.mjs --dry                # print the payload, send nothing
 *   node scripts/indexnow.mjs --limit=50           # first 50 URLs only
 *   node scripts/indexnow.mjs --only=/pricing,/faq # just these paths
 *   node scripts/indexnow.mjs --site=https://www.alfazalaircare.com
 *
 * Why a script as well as `/api/indexnow`: the API route needs a secret in the
 * deployment, and a deploy should not be able to fail because a write-only
 * notification was unavailable. This runs from a laptop or CI after a deploy,
 * reads the live sitemap, and reports what it sent. The key file is in
 * `public/` and is deployed with the site, so nothing needs to be set up.
 */

import { readFileSync, readdirSync } from "node:fs";

const ENDPOINT = "https://api.indexnow.org/indexnow";
const MAX_PER_REQUEST = 10_000;

const args = process.argv.slice(2);
const flag = (name, fallback) => {
  const hit = args.find((arg) => arg.startsWith(`--${name}=`));
  return hit ? hit.slice(name.length + 3) : fallback;
};
const has = (name) => args.includes(`--${name}`);

const SITE = flag("site", "https://www.alfazalaircare.com").replace(/\/+$/, "");
const DRY = has("dry");
const LIMIT = Number(flag("limit", "0")) || 0;
const ONLY = flag("only", "")
  .split(",")
  .map((value) => value.trim())
  .filter(Boolean);

/* The key file is the source of truth: its name is the key. */
const keyFile = readdirSync("public").find((name) => /^[0-9a-f]{32}\.txt$/.test(name));
if (!keyFile) {
  console.error("No IndexNow key file in public/ (expected a 32-character hex name).");
  process.exit(1);
}
const KEY = keyFile.replace(/\.txt$/, "");
const keyOnDisk = readFileSync(`public/${keyFile}`, "utf8").trim();
if (keyOnDisk !== KEY) {
  console.error(`public/${keyFile} must contain the key itself, not "${keyOnDisk}".`);
  process.exit(1);
}

async function sitemapUrls() {
  const response = await fetch(`${SITE}/sitemap.xml`);
  if (!response.ok) throw new Error(`sitemap ${response.status}`);
  const xml = await response.text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
}

const all = await sitemapUrls();
let urls = all;
if (ONLY.length) {
  const wanted = ONLY.map((path) => (path.startsWith("http") ? path : `${SITE}${path}`));
  urls = all.filter((url) => wanted.some((want) => url === want || url.startsWith(`${want}/`)));
  if (!urls.length) {
    console.error(`None of ${ONLY.join(", ")} are in the sitemap.`);
    process.exit(1);
  }
}
if (LIMIT) urls = urls.slice(0, LIMIT);

console.log(`IndexNow · ${SITE}`);
console.log(`  sitemap: ${all.length} URLs · sending ${urls.length}${ONLY.length ? ` (filtered to ${ONLY.join(", ")})` : ""}`);
console.log(`  key:     ${KEY} · ${SITE}/${KEY}.txt`);

if (DRY) {
  console.log(`  dry run: would POST ${Math.ceil(urls.length / MAX_PER_REQUEST)} batch(es) to ${ENDPOINT}`);
  console.log(`  first: ${urls.slice(0, 3).join("\n         ")}`);
  process.exit(0);
}

const host = new URL(SITE).host;
let sent = 0;
for (let index = 0; index < urls.length; index += MAX_PER_REQUEST) {
  const batch = urls.slice(index, index + MAX_PER_REQUEST);
  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: batch }),
  });
  sent += batch.length;
  const note = response.status === 200 || response.status === 202 ? "accepted" : `HTTP ${response.status}`;
  console.log(`  batch ${index / MAX_PER_REQUEST + 1}: ${batch.length} URLs — ${note}`);
  if (!response.ok) {
    console.error(`  stopped: IndexNow did not accept the batch. Nothing else was sent.`);
    process.exit(1);
  }
}

console.log(`Done: ${sent} URLs submitted. IndexNow does not return per-URL results; check Bing Webmaster Tools for the crawl outcome.`);
