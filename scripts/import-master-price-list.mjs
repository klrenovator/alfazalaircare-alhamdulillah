#!/usr/bin/env node
/**
 * Rebuild lib/pricing/price-list.json from the owner master price list.
 *
 *   npm run import:prices            # uses scripts/data/price-list-sheet.tsv
 *   npm run import:prices -- <file>  # or any tab separated export of the tab
 *
 * The TSV is a straight copy of the "Price List" tab of
 * 1mO1dPbcvOs1KWfCTKcZ1qqBgBVK4hr_wJhDv8eYjUdo (columns A:G, header row 1,
 * currency formatting and all). Copy the tab out with Sheets -> Download ->
 * Tab separated values, drop it in, run this. Nothing is typed by hand and
 * nothing is invented: every figure in the JSON comes from a cell.
 *
 * Guard rails, because this file is the only place a price can enter the site:
 *  - a row whose price cannot be parsed stops the import instead of guessing;
 *  - a duplicate (category, service, specification) stops the import;
 *  - a wall-mounted row above 3.5 HP stops the import: those units are not made,
 *    so such a row means the sheet has drifted and has to be fixed first;
 *  - the retired rows file is never touched and never imported.
 */
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const SOURCE = resolve(process.argv[2] ?? "scripts/data/price-list-sheet.tsv");
const OUT = resolve("lib/pricing/price-list.json");
const RETIRED = resolve("lib/pricing/price-list-retired.json");
const MAX_WALL_HP = 3.5;

const UNIT_MAP = {
  "wall mounted": "wall",
  "ceiling cassette": "cassette",
  "floor standing": "floor",
  "window unit": "window",
};

/** "RM 1,070.00" -> 1070, "2.50" -> 2.5, "" -> null */
function money(cell, where) {
  const raw = (cell ?? "").trim();
  if (!raw) return null;
  const cleaned = raw.replace(/RM/gi, "").replace(/,/g, "").trim();
  const value = Number(cleaned);
  if (!Number.isFinite(value)) throw new Error(`unreadable price "${raw}" at ${where}`);
  return value;
}

/** "1.0-1.5 HP" -> "1.0\u20131.5", "R22" -> "R22", "" -> null */
function normaliseHp(spec) {
  const trimmed = (spec ?? "").trim();
  if (!trimmed) return null;
  const withoutHp = trimmed.replace(/\s*HP\s*$/i, "").replace(/\s+/g, "");
  return withoutHp.replace(/(\d)-(\d)/g, "$1\u2013$2");
}

function parseSpecification(spec) {
  const value = (spec ?? "").trim();
  if (!value) return { unitType: null, hp: null };
  if (value.includes("|")) {
    const [left, right] = value.split("|", 2).map((part) => part.trim());
    const unitType = UNIT_MAP[left.toLowerCase()];
    if (!unitType) throw new Error(`unknown unit type "${left}" in "${value}"`);
    return { unitType, hp: normaliseHp(right) };
  }
  return { unitType: null, hp: normaliseHp(value) };
}

function maxHp(hp) {
  const numbers = (hp ?? "").match(/\d+(?:\.\d+)?/g);
  return numbers ? Math.max(...numbers.map(Number)) : 0;
}

if (!existsSync(SOURCE)) {
  console.error(`No sheet export at ${SOURCE}. Download the "Price List" tab as TSV first.`);
  process.exit(1);
}

const [rawHeader, ...rawRows] = readFileSync(SOURCE, "utf8").replace(/\r\n/g, "\n").split("\n").filter(Boolean);
const header = rawHeader.split("\t").map((cell) => cell.trim().toLowerCase());
const expected = ["category", "service / item", "specification", "price from (rm)", "price to (rm)", "price type", "unit"];
if (expected.some((name, index) => header[index] !== name)) {
  console.error(`Unexpected header: ${rawHeader}`);
  console.error(`Expected: ${expected.join(" | ")}`);
  process.exit(1);
}

const rows = [];
const seen = new Set();
for (const [index, line] of rawRows.entries()) {
  const cells = line.split("\t");
  const where = `row ${index + 2} of the tab`;
  const [category, service, specification, from, to, priceType, unit] = cells;
  if (!category?.trim() || !service?.trim()) throw new Error(`empty category or service at ${where}`);

  const { unitType, hp } = parseSpecification(specification);
  if (unitType === "wall" && maxHp(hp) > MAX_WALL_HP) {
    throw new Error(
      `wall-mounted ${hp} HP at ${where}: wall-mounted split units are not made above ${MAX_WALL_HP} HP. ` +
        `Remove the row from the sheet before importing.`,
    );
  }

  const priceFrom = money(from, where);
  if (priceFrom === null) throw new Error(`missing price at ${where}`);

  const key = `${category}|${service}|${specification}`;
  if (seen.has(key)) throw new Error(`duplicate row at ${where}: ${key}`);
  seen.add(key);

  rows.push({
    category: category.trim(),
    service: service.trim(),
    specification: (specification ?? "").trim().replace(/(\d)-(\d)/g, "$1\u2013$2"),
    priceFrom,
    priceTo: money(to, where),
    priceType: priceType.trim(),
    unit: unit.trim(),
    approved: true,
    unitType,
    hp,
  });
}

const categories = [];
for (const row of rows) if (!categories.includes(row.category)) categories.push(row.category);

const dataset = {
  meta: {
    title: "Alfazal_Air_Care_Simple_Price_List",
    spreadsheetId: "1mO1dPbcvOs1KWfCTKcZ1qqBgBVK4hr_wJhDv8eYjUdo",
    sheet: "Price List",
    retrieved: process.env.PRICE_LIST_DATE ?? new Date().toISOString().slice(0, 10),
    currency: "RM",
    coverage: "Kuala Lumpur + Selangor + Putrajaya",
    rule:
      "Every row in this file is an approved row of the owner's Price List tab, and the site publishes exactly these rows. " +
      "Rows the owner did not approve, and rows for products that do not exist, are not imported at all \u2014 they are recorded with a reason in lib/pricing/price-list-retired.json.",
    importedRows: rows.length,
    retiredRows: existsSync(RETIRED) ? JSON.parse(readFileSync(RETIRED, "utf8")).rows.length : 0,
    retiredFile: "lib/pricing/price-list-retired.json",
  },
  categories,
  rows,
};

writeFileSync(OUT, `${JSON.stringify(dataset, null, 2)}\n`, "utf8");
console.log(`Imported ${rows.length} rows in ${categories.length} categories from ${SOURCE}`);
for (const category of categories) {
  const count = rows.filter((row) => row.category === category).length;
  console.log(`  ${category}: ${count}`);
}
