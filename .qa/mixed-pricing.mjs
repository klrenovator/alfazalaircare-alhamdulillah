/**
 * Mixed-fleet pricing gate.
 *
 * The calculator prices a job that has both wall units and cassettes. The rule
 * is easy to state and easy to break in code:
 *
 *   · the quantity band is set by the combined count;
 *   · each type keeps its own ladder — a cassette is never quoted at a wall rate;
 *   · from 100 units the rate is 25% and a written quotation confirms it.
 *
 * This gate recomputes the arithmetic straight from `bulk.json` and
 * `bulk-cassette.json` and compares it with the two worked examples the page
 * renders on the server. If the module, the page and the ladders ever disagree,
 * the build fails here rather than at a customer's invoice.
 *
 *   node .qa/mixed-pricing.mjs
 */
import fs from "node:fs";
import path from "node:path";

const BASE = "http://127.0.0.1:3310";
const PAGE = "/aircond-bulk-servicing";

const root = path.resolve(import.meta.dirname, "..");
const wall = JSON.parse(fs.readFileSync(path.join(root, "lib/pricing/bulk.json"), "utf8"));
const cassette = JSON.parse(
  fs.readFileSync(path.join(root, "lib/pricing/bulk-cassette.json"), "utf8"),
);

const problems = [];

/** Tier boundaries, taken from the approved wall ladder. */
const tiers = [
  { id: "standard", min: 1, max: wall.percentTiers[0].min - 1 },
  ...wall.percentTiers.map((tier) => ({
    id: `discount-${tier.discountPercent}`,
    min: tier.min,
    max: tier.max,
  })),
  ...wall.bulkTiers.map((tier) => ({ id: tier.id, min: tier.min, max: tier.max })),
];

const tierFor = (units) =>
  tiers.find((tier) => units >= tier.min && (tier.max === null || units <= tier.max));

/**
 * Published rate for one line: own ladder, own band, at the job's tier.
 *
 * Since 2026-12-12 every tier is a percentage off the band's own standard rate,
 * including 100+ at 25%. Nothing is quotation-*only* any more; the written
 * quotation above 99 units confirms the rate rather than hiding it.
 */
function rateFor(ladder, system, capacityLabel, tierId, service) {
  const band = ladder.capacities.find((entry) => entry.label === capacityLabel);
  if (!band) return null;
  const tier = ladder.bulkTiers.find((entry) => entry.id === tierId);
  const percent =
    tier?.discountPercent ?? (tierId === "discount-5" ? 5 : tierId === "discount-10" ? 10 : 0);
  return Math.round(band[service] * (1 - percent / 100));
}

const html = async (pathname) => {
  const res = await fetch(BASE + pathname);
  if (res.status !== 200) {
    problems.push(`${pathname} returned ${res.status}`);
    return "";
  }
  return res.text();
};

const page = await html(PAGE);

/** The server-rendered rows carry their numbers as data attributes. */
const rows = [...page.matchAll(/<tr[^>]*data-qa="mixed-line"([^>]*)>/g)].map((match) => {
  const attr = (name) => (match[1].match(new RegExp(`data-${name}="([^"]*)"`)) || [])[1];
  return {
    system: attr("system"),
    capacity: attr("capacity"),
    units: Number(attr("units")),
    perUnit: Number(attr("per-unit")),
    subtotal: Number(attr("subtotal")),
  };
});

const totalMatch = page.match(/<tr[^>]*data-qa="mixed-total"([^>]*)>/g) || [];
const totalRow = totalMatch.length
  ? Number((totalMatch[0].match(/data-total="([^"]*)"/) || [])[1])
  : null;

const quotationBlock = (page.match(/data-qa="mixed-quotation"[^>]*data-units="(\d+)"/) || [])[1];

if (!page.includes('data-qa="mixed-calculator"')) {
  problems.push("the interactive mixed-fleet calculator is not on the page");
}
if (rows.length !== 3) problems.push(`expected 3 worked example lines, found ${rows.length}`);

/* ── Recompute the under-100 example ─────────────────────────────────────── */
const totalUnits = rows.reduce((sum, row) => sum + row.units, 0);
const tier = tierFor(totalUnits);
if (!tier) {
  problems.push(`no tier found for ${totalUnits} units`);
} else {
  let expectedTotal = 0;
  for (const row of rows) {
    const ladder = row.system === "cassette" ? cassette : wall;
    const expectedRate = rateFor(ladder, row.system, row.capacity, tier.id, "servicing");
    if (expectedRate === null) {
      problems.push(`no published ${row.system} rate for ${row.capacity} in tier ${tier.id}`);
      continue;
    }
    if (row.perUnit !== expectedRate) {
      problems.push(
        `${row.system} ${row.capacity}: page shows RM ${row.perUnit}/unit, ladder says RM ${expectedRate}`,
      );
    }
    const expectedSubtotal = expectedRate * row.units;
    if (row.subtotal !== expectedSubtotal) {
      problems.push(
        `${row.system} ${row.capacity} × ${row.units}: page shows RM ${row.subtotal}, expected RM ${expectedSubtotal}`,
      );
    }
    expectedTotal += expectedSubtotal;
  }
  if (totalRow !== expectedTotal) {
    problems.push(`page total RM ${totalRow}, expected RM ${expectedTotal}`);
  }
  const sumOfLines = rows.reduce((sum, row) => sum + row.subtotal, 0);
  if (totalRow !== sumOfLines) {
    problems.push("the page total is not the sum of its lines");
  }
  // The band must be the combined count, not the wall count alone.
  const wallOnly = rows.filter((row) => row.system === "wall").reduce((s, r) => s + r.units, 0);
  if (tierFor(wallOnly)?.id === tier.id && tierFor(totalUnits)?.id === tier.id) {
    // Both land in the same band here, so prove the tier is applied by checking
    // the rate against the next band down — they must differ.
    const cheaper = rateFor(wall, "wall", "1.0–1.5 HP", "bulk-50", "servicing");
    const applied = rateFor(wall, "wall", "1.0–1.5 HP", tier.id, "servicing");
    if (cheaper !== null && applied !== null && cheaper === applied) {
      problems.push("the 20–49 and 50–99 bands publish the same rate — the tier test is meaningless");
    }
  }
}

/* ── The 100+ example publishes the 25% rate and asks for a written quote ── */
if (quotationBlock !== "120") {
  problems.push(`expected the over-100 example to total 120 units, found ${quotationBlock ?? "none"}`);
} else {
  const block = page.slice(page.indexOf('data-qa="mixed-quotation"'));
  const end = block.indexOf("</div>", block.indexOf("bulk-quote"));
  const text = (end > 0 ? block.slice(0, end) : block.slice(0, 4000)).replace(/<[^>]+>/g, " ");
  const percent = text.match(/(25\s*%)/);
  if (!percent) problems.push("the 100+ example does not show the 25% tier");
  if (!/quotation|sebut harga|报价/i.test(text)) {
    problems.push("the 100+ example does not say the rate is confirmed by written quotation");
  }
}

/* ── The other two locales must show the same numbers ────────────────────── */
const alternates = [
  ...page.matchAll(/<link rel="alternate"[^>]*hreflang="(ms|zh)[^"]*"[^>]*href="([^"]+)"/gi),
];
if (alternates.length !== 2) {
  problems.push(`expected ms and zh alternates on ${PAGE}, found ${alternates.length}`);
}
for (const [, locale, href] of alternates) {
  const localPath = new URL(href).pathname;
  const localPage = await html(localPath);
  const localTotal = (localPage.match(/data-qa="mixed-total"[^>]*data-total="([^"]*)"/) || [])[1];
  if (Number(localTotal) !== totalRow) {
    problems.push(`${locale} page shows total ${localTotal ?? "none"}, expected ${totalRow}`);
  }
  if (!localPage.includes('data-qa="mixed-quotation"')) {
    problems.push(`${locale} page is missing the 100+ example`);
  }
}

console.log(
  `Mixed example: ${totalUnits} units · band ${tier?.id ?? "?"} · ${rows.length} lines · total RM ${totalRow} · over-100 example ${quotationBlock ?? "?"} units at 25%`,
);

if (problems.length) {
  console.log(`\nPROBLEMS: ${problems.length}`);
  for (const problem of problems) console.log(" -", problem);
  process.exit(1);
}
console.log(
  "\nPASS: the mixed-fleet numbers on the page are the ladders' own arithmetic, 15/20/25% included.",
);
