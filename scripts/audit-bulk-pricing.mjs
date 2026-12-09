#!/usr/bin/env node
/**
 * Audit the bulk servicing ladder.
 *
 *   node scripts/audit-bulk-pricing.mjs
 *
 * The bulk page, the calculator, the quotation desk and `/llms.txt` all read
 * `lib/pricing/bulk.json`. This script exists so that data can be checked
 * without a browser:
 *
 *   1. The base rates still match the master rate card (wall-mounted 1.0–1.5 HP).
 *   2. The percentage tiers still produce the approved figures (114/152, 108/144).
 *   3. The bulk tiers are the approved fixed rates (105/140, 100/135).
 *   4. Nothing above 99 units publishes a fixed price.
 *   5. The bands are contiguous — no gap, no overlap, no off-by-one at the
 *      boundaries that generated this whole task (19/20, 49/50, 99/100).
 *
 * Failing here means a price on the live site no longer matches what the owner
 * approved, which is exactly the kind of error that must never ship quietly.
 */
import { readFileSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const bulk = JSON.parse(readFileSync(path.join(root, "lib/pricing/bulk.json"), "utf8"));
const master = JSON.parse(readFileSync(path.join(root, "lib/pricing/price-list.json"), "utf8"));

let failures = 0;
const fail = (message) => {
  failures += 1;
  console.error(`  ✗ ${message}`);
};
const pass = (message) => console.log(`  ✓ ${message}`);
const eq = (actual, expected, label) => {
  if (actual === expected) pass(`${label}: ${actual}`);
  else fail(`${label}: expected ${expected}, found ${actual}`);
};

console.log("\nBulk servicing pricing audit\n");

/* 1 ─ Base rates match the master rate card -------------------------------- */
console.log("Base rates vs master rate card");
for (const [category, key] of [
  ["Normal Servicing", "servicing"],
  ["Chemical Wash", "chemicalWash"],
]) {
  const row = master.rows.find(
    (item) =>
      item.category === category &&
      item.unitType === "wall" &&
      item.hp === "1.0–1.5" &&
      item.approved === true,
  );
  if (!row) fail(`no approved ${category} wall 1.0–1.5 HP row in the master list`);
  else eq(bulk.base[key], row.priceFrom, `${category} wall 1.0–1.5 HP`);
}

/* 2 ─ Percentage tiers ---------------------------------------------------- */
console.log("\nPercentage tiers");
const pct = Object.fromEntries(bulk.percentTiers.map((tier) => [tier.discountPercent, tier]));
eq(pct[5]?.min, 5, "5% band starts at");
eq(pct[5]?.max, 9, "5% band ends at");
eq(pct[10]?.min, 10, "10% band starts at");
eq(pct[10]?.max, 19, "10% band ends at");

const round = (value) => Math.round(value);
eq(round(bulk.base.servicing * 0.95), 114, "5% normal service per unit");
eq(round(bulk.base.chemicalWash * 0.95), 152, "5% chemical wash per unit");
eq(round(bulk.base.servicing * 0.9), 108, "10% normal service per unit");
eq(round(bulk.base.chemicalWash * 0.9), 144, "10% chemical wash per unit");

/* 3 ─ Bulk tiers ---------------------------------------------------------- */
console.log("\nBulk tiers");
const byMin = Object.fromEntries(bulk.bulkTiers.map((tier) => [tier.min, tier]));
eq(byMin[20]?.servicing, 105, "20–49 normal service");
eq(byMin[20]?.chemicalWash, 140, "20–49 chemical wash");
eq(byMin[50]?.servicing, 100, "50–99 normal service");
eq(byMin[50]?.chemicalWash, 135, "50–99 chemical wash");

for (const tier of bulk.bulkTiers.filter((item) => item.min >= 100)) {
  const published = tier.servicing !== undefined || tier.chemicalWash !== undefined;
  if (published) fail(`${tier.id} publishes a fixed price; 100+ units must be quotation-only`);
  else pass(`${tier.id} is quotation-only`);
}

/* 4 ─ Contiguity --------------------------------------------------------- */
console.log("\nBand coverage");
const bands = [
  { min: 1, max: bulk.percentTiers[0].min - 1 },
  ...bulk.percentTiers.map((tier) => ({ min: tier.min, max: tier.max })),
  ...bulk.bulkTiers.map((tier) => ({ min: tier.min, max: tier.max })),
];
let expectedMin = 1;
for (const band of bands) {
  if (band.min !== expectedMin) fail(`band starting at ${band.min} should start at ${expectedMin}`);
  if (band.max !== null && band.max < band.min) fail(`band ${band.min}–${band.max} is inverted`);
  expectedMin = band.max === null ? null : band.max + 1;
  if (expectedMin === null) break;
}
if (bands[bands.length - 1].max !== null) fail("the last band must be open-ended (500+)");
else pass("bands are contiguous from 1 to open-ended 500+");

/* 5 ─ Boundary resolution ------------------------------------------------- */
console.log("\nBoundary quantities");

// Minimal mirror of tierForQuantity — the JSON is the single source, this only
// proves the data can be resolved the way the page resolves it.
const tierFor = (units) => {
  const resolved = bands.find(
    (band) => units >= band.min && (band.max === null || units <= band.max),
  );
  return bulk.bulkTiers.find((tier) => tier.min === resolved?.min)?.id ?? `pct-${resolved?.min}`;
};

const boundaries = [
  [1, "pct-1"],
  [4, "pct-1"],
  [5, "pct-5"],
  [9, "pct-5"],
  [10, "pct-10"],
  [19, "pct-10"],
  [20, "bulk-20"],
  [49, "bulk-20"],
  [50, "bulk-50"],
  [99, "bulk-50"],
  [100, "custom-100"],
  [199, "custom-100"],
  [200, "corporate-200"],
  [499, "corporate-200"],
  [500, "enterprise-500"],
  [5000, "enterprise-500"],
];

for (const [units, expected] of boundaries) {
  const actual = tierFor(units);
  if (actual === expected) pass(`${units} units → ${expected}`);
  else fail(`${units} units → expected ${expected}, resolved ${actual}`);
}

console.log(
  failures === 0
    ? `\nAll bulk pricing checks passed.\n`
    : `\n${failures} bulk pricing check(s) failed.\n`,
);
process.exit(failures === 0 ? 0 : 1);
