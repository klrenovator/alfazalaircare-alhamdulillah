#!/usr/bin/env node
/**
 * Price audit for the public site.
 *
 * Every ringgit amount that appears in shipped source is compared against the
 * master price list (lib/pricing/price-list.json). Anything outside the approved
 * set is reported so it can be either rewritten to match the rate card or
 * confirmed as clearly-labelled market context.
 *
 * It also asserts the one thing that must never ship: a red cross.
 *
 * Usage: node scripts/audit-prices.mjs [--strict]
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = process.cwd();
const SOURCE_DIRS = ["app", "components", "lib", "public"];
const EXTENSIONS = [".ts", ".tsx", ".md", ".txt", ".json"];

const dataset = JSON.parse(readFileSync(join(ROOT, "lib/pricing/price-list.json"), "utf8"));
const approved = new Set();
const approvedValues = [];
for (const row of dataset.rows) {
  if (!row.approved) continue;
  approvedValues.push(Number(row.priceFrom));
  if (row.priceTo) approvedValues.push(Number(row.priceTo));
}
for (const value of approvedValues) approved.add(Number(value).toString());
/*
 * Relocation totals are computed, not typed: dismantling (sheet band) + RM 50
 * transport + the installation rows whose capacity opens inside that band.
 * Every resulting endpoint is allowed, including the ends of a range.
 */
const TRANSPORT = 50;
const parseHp = (hp) => {
  const match = String(hp ?? "").replace(/\s/g, "").match(/^(\d+(?:\.\d+)?)[\u2013-](\d+(?:\.\d+)?)$/);
  return match ? [Number(match[1]), Number(match[2])] : null;
};
for (const unitType of ["wall", "cassette"]) {
  const bands = dataset.rows
    .filter((row) => row.category === "Relocation" && row.unitType === unitType && row.hp)
    .map((row) => row.hp)
    .filter((hp, index, all) => all.indexOf(hp) === index);
  const dismantle = dataset.rows.filter(
    (row) => row.approved && row.category === "Dismantling" && row.unitType === unitType && row.hp,
  );
  const install = dataset.rows.filter(
    (row) => row.approved && row.category === "New Installation" && row.unitType === unitType && row.hp,
  );
  for (const hp of bands) {
    const range = parseHp(hp);
    const ds = dismantle.find((row) => row.hp === hp);
    if (!range || !ds) continue;
    for (const row of install) {
      const band = parseHp(row.hp);
      if (!band) continue;
      if (band[0] >= range[0] && band[0] < range[1]) {
        approved.add(String(ds.priceFrom + TRANSPORT + row.priceFrom));
      }
    }
  }
}
approved.add(String(TRANSPORT));

/* Bundle totals are sums of approved rows, so allow whole multiples of them. */
for (const value of approvedValues) {
  for (let multiple = 2; multiple <= 12; multiple += 1) {
    approved.add(Number((value * multiple).toFixed(2)).toString());
  }
}

function walk(dir, out = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (entry === "node_modules" || entry === ".next" || entry === ".git") continue;
    const stats = statSync(full);
    if (stats.isDirectory()) walk(full, out);
    else if (EXTENSIONS.some((ext) => entry.endsWith(ext))) out.push(full);
  }
  return out;
}

const files = SOURCE_DIRS.flatMap((dir) => {
  try {
    return walk(join(ROOT, dir));
  } catch {
    return [];
  }
}).filter((file) => !file.includes("lib/pricing/price-list.json"));

const PRICE = /RM\s?([0-9][0-9,]*(?:\.[0-9]{1,2})?)/g;
const findings = [];
const redCross = [];

for (const file of files) {
  const text = readFileSync(file, "utf8");
  const lines = text.split("\n");
  lines.forEach((line, index) => {
    for (const match of line.matchAll(PRICE)) {
      const value = Number(match[1].replace(/,/g, "")).toString();
      findings.push({
        file: relative(ROOT, file),
        line: index + 1,
        amount: `RM ${match[1]}`,
        approved: approved.has(value),
      });
    }
    if (line.includes("\u274c")) {
      redCross.push({ file: relative(ROOT, file), line: index + 1 });
    }
  });
}

const approvedCount = findings.filter((item) => item.approved).length;
const reviewCount = findings.length - approvedCount;
const byFile = new Map();
for (const item of findings.filter((entry) => !entry.approved)) {
  byFile.set(item.file, (byFile.get(item.file) ?? 0) + 1);
}

console.log(`Master rows: ${dataset.rows.length} (approved ${approved.size} distinct amounts)`);
console.log(`RM mentions found: ${findings.length} — approved ${approvedCount}, needs review ${reviewCount}`);
console.log("");
console.log("Needs review, by file:");
for (const [file, count] of [...byFile.entries()].sort((a, b) => b[1] - a[1])) {
  console.log(`  ${count.toString().padStart(3)}  ${file}`);
}

if (process.argv.includes("--verbose")) {
  console.log("");
  for (const item of findings.filter((entry) => !entry.approved)) {
    console.log(`  ${item.file}:${item.line}  ${item.amount}`);
  }
}

console.log("");
if (redCross.length) {
  console.log(`FAIL: red cross characters found in ${redCross.length} place(s):`);
  for (const item of redCross) console.log(`  ${item.file}:${item.line}`);
} else {
  console.log("PASS: no red-cross marker appears anywhere in the shipped source.");
}

const strict = process.argv.includes("--strict");
if (strict && (redCross.length > 0 || reviewCount > 0)) process.exitCode = 1;
