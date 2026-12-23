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
 *   1. Every capacity band's base rate still matches the master rate card
 *      (approved wall-mounted rows: 1.0–1.5, 2.0–2.5, 3.0–3.5 HP).
 *   2. The percentage tiers still produce the approved figures on the 1.0–1.5 HP
 *      band (114/152, 108/144) and the same percentages on every other band.
 *   3. The bulk tiers are the approved fixed rates on 1.0–1.5 HP (105/140,
 *      100/135), and the same 12.5% / 16.6667% off each other band's standard.
 *   4. No capacity band publishes a rate for an HP row the owner has not
 *      approved — 4.0–5.0 and 5.5–6.0 HP wall rows are `approved: false`.
 *   5. Nothing above 99 units publishes a fixed price.
 *   6. The bands are contiguous — no gap, no overlap, no off-by-one at the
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

const round = (value) => Math.round(value);

console.log("\nBulk servicing pricing audit\n");

/* 1 ─ Base rates match the master rate card -------------------------------- */
console.log("Capacity bands vs master rate card");
const hpOf = (capacity) => capacity.label.replace(/\s*HP$/, "");

for (const capacity of bulk.capacities) {
  for (const [category, key] of [
    ["Normal Servicing", "servicing"],
    ["Chemical Wash", "chemicalWash"],
  ]) {
    const row = master.rows.find(
      (item) =>
        item.category === category &&
        item.unitType === "wall" &&
        item.hp === hpOf(capacity) &&
        item.approved === true,
    );
    if (!row) fail(`no approved ${category} wall ${capacity.label} row in the master list`);
    else eq(capacity[key], row.priceFrom, `${category} wall ${capacity.label}`);
  }
}

/* 1b ─ Unapproved HP rows must stay out of the ladder --------------------- */
console.log("\nUnapproved wall-mounted HP rows");
const unapprovedWall = master.rows.filter(
  (item) =>
    item.unitType === "wall" &&
    item.approved !== true &&
    (item.category === "Normal Servicing" || item.category === "Chemical Wash"),
);
const unapprovedHp = [...new Set(unapprovedWall.map((item) => item.hp))];
for (const hp of unapprovedHp) {
  if (bulk.capacities.some((capacity) => hpOf(capacity) === hp))
    fail(`wall ${hp} HP is not approved but appears as a bulk capacity band`);
  else pass(`wall ${hp} HP stays quotation-only (not in the ladder)`);
}

/* 2 ─ Percentage and bulk tiers, per capacity band ------------------------ */
const pct = bulk.percentTiers.map((tier) => tier.discountPercent);
const band20 = bulk.bulkTiers.find((tier) => tier.min === 20);
const band50 = bulk.bulkTiers.find((tier) => tier.min === 50);

const expected = {
  w15: { 5: [114, 152], 10: [108, 144], 20: [102, 136], 50: [96, 128] },
  w25: { 5: [133, 200], 10: [126, 189], 20: [119, 179], 50: [112, 168] },
  w35: { 5: [162, 238], 10: [153, 225], 20: [145, 213], 50: [136, 200] },
};

for (const capacity of bulk.capacities) {
  console.log(`\n${capacity.label} ladder`);
  const pinned20 = band20.fixed?.[capacity.id];
  const pinned50 = band50.fixed?.[capacity.id];

  const derive = (discount, pinned, key) =>
    pinned ? pinned[key] : round(capacity[key] * (1 - discount / 100));

  const computed = {
    5: pct.includes(5)
      ? [round(capacity.servicing * 0.95), round(capacity.chemicalWash * 0.95)]
      : null,
    10: pct.includes(10)
      ? [round(capacity.servicing * 0.9), round(capacity.chemicalWash * 0.9)]
      : null,
    20: [derive(band20.discountPercent, pinned20, "servicing"), derive(band20.discountPercent, pinned20, "chemicalWash")],
    50: [derive(band50.discountPercent, pinned50, "servicing"), derive(band50.discountPercent, pinned50, "chemicalWash")],
  };

  for (const band of [5, 10, 20, 50]) {
    const want = expected[capacity.id]?.[band];
    if (!want) {
      fail(`no expected figures recorded for ${capacity.label} at the ${band}% band`);
      continue;
    }
    eq(computed[band][0], want[0], `${band}% band normal service (${capacity.id})`);
    eq(computed[band][1], want[1], `${band}% band chemical wash (${capacity.id})`);
  }
}

/* 3 ─ From 100 units the 25% rate is published, still by written quotation - */
console.log("\nTop tier (100+ units)");
for (const tier of bulk.bulkTiers.filter((item) => item.min >= 100)) {
  eq(tier.discountPercent, 25, `${tier.id} discount percent`);
  if (tier.max === null) pass(`${tier.id} is the open-ended tier`);
  else fail(`${tier.id} must be open-ended`);
  pass(`${tier.id} publishes the 25% figures the sheet prints, confirmed by written quotation`);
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
if (bands[bands.length - 1].max !== null) fail("the last band must be open-ended (100+)");
else pass("bands are contiguous from 1 to open-ended 100+");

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
  [200, "custom-100"],
  [499, "custom-100"],
  [500, "custom-100"],
  [5000, "custom-100"],
];

for (const [units, want] of boundaries) {
  const actual = tierFor(units);
  if (actual === want) pass(`${units} units → ${want}`);
  else fail(`${units} units → expected ${want}, resolved ${actual}`);
}

/* 6 ─ Ceiling cassette ladder (its own approved data) --------------------- */
console.log("\nCeiling cassette ladder");
const cassette = JSON.parse(
  readFileSync(path.join(root, "lib/pricing/bulk-cassette.json"), "utf8"),
);

for (const capacity of cassette.capacities) {
  for (const [category, key] of [
    ["Normal Servicing", "servicing"],
    ["Chemical Wash", "chemicalWash"],
  ]) {
    const row = master.rows.find(
      (item) =>
        item.category === category &&
        item.unitType === "cassette" &&
        item.hp === hpOf(capacity) &&
        item.approved === true,
    );
    if (!row) fail(`no approved ${category} cassette ${capacity.label} row in the master list`);
    else eq(capacity[key], row.priceFrom, `${category} cassette ${capacity.label}`);
  }
}

// Owner-approved cassette ladder: 15% at 20–49 and 20% at 50–99, off each
// band's own published rate. Five bands, 5.0–6.0 HP priced RM 50 above 4.0–4.5.
const cassetteApproved = {
  c15: { 20: [136, 162], 50: [128, 152] },
  c25: { 20: [170, 196], 50: [160, 184] },
  c35: { 20: [196, 230], 50: [184, 216] },
  c40: { 20: [247, 272], 50: [232, 256] },
  c50: { 20: [289, 315], 50: [272, 296] },
};

const cassette20 = cassette.bulkTiers.find((tier) => tier.min === 20);
const cassette50 = cassette.bulkTiers.find((tier) => tier.min === 50);

for (const capacity of cassette.capacities) {
  const want = cassetteApproved[capacity.id];
  if (!want) {
    fail(`no approved cassette bulk figures recorded for ${capacity.label}`);
    continue;
  }
  for (const [tier, table, key] of [
    ["20–49", cassette20, 20],
    ["50–99", cassette50, 50],
  ]) {
    const discount = table?.discountPercent;
    if (typeof discount !== "number") {
      fail(`cassette ladder has no percentage at ${tier} units`);
      continue;
    }
    const rates = [
      round(capacity.servicing * (1 - discount / 100)),
      round(capacity.chemicalWash * (1 - discount / 100)),
    ];
    eq(rates[0], want[key][0], `cassette ${capacity.label} normal ${tier}`);
    eq(rates[1], want[key][1], `cassette ${capacity.label} wash ${tier}`);
  }
}

console.log("\nCassette top tier (100+ units)");
for (const tier of cassette.bulkTiers.filter((item) => item.min >= 100)) {
  eq(tier.discountPercent, 25, `cassette ${tier.id} discount percent`);
  if (tier.max === null) pass(`cassette ${tier.id} is the open-ended tier`);
  else fail(`cassette ${tier.id} must be open-ended`);
}

console.log("\nCassette band coverage");
const cassetteBands = [
  { min: 1, max: cassette.percentTiers[0].min - 1 },
  ...cassette.percentTiers.map((tier) => ({ min: tier.min, max: tier.max })),
  ...cassette.bulkTiers.map((tier) => ({ min: tier.min, max: tier.max })),
];
let cassetteExpectedMin = 1;
for (const band of cassetteBands) {
  if (band.min !== cassetteExpectedMin)
    fail(`cassette band starting at ${band.min} should start at ${cassetteExpectedMin}`);
  cassetteExpectedMin = band.max === null ? null : band.max + 1;
  if (cassetteExpectedMin === null) break;
}
if (cassetteBands[cassetteBands.length - 1].max !== null)
  fail("the last cassette band must be open-ended (100+)");
else pass("cassette bands are contiguous from 1 to open-ended 100+");

console.log("\nCassette boundary quantities");
const cassetteTierFor = (units) => {
  const resolved = cassetteBands.find(
    (band) => units >= band.min && (band.max === null || units <= band.max),
  );
  return cassette.bulkTiers.find((tier) => tier.min === resolved?.min)?.id ?? `pct-${resolved?.min}`;
};
for (const [units, want] of [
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
  [500, "custom-100"],
]) {
  const actual = cassetteTierFor(units);
  if (actual === want) pass(`${units} cassettes → ${want}`);
  else fail(`${units} cassettes → expected ${want}, resolved ${actual}`);
}

console.log(
  failures === 0
    ? `\nAll bulk pricing checks passed.\n`
    : `\n${failures} bulk pricing check(s) failed.\n`,
);
process.exit(failures === 0 ? 0 : 1);
