import dataset from "@/lib/pricing/price-list.json";

/**
 * THE SINGLE SOURCE OF TRUTH FOR EVERY PRICE ON THIS WEBSITE.
 *
 * `price-list.json` is a verbatim transcription of the owner master price list
 * (Google Sheet 1mO1dPbcvOs1KWfCTKcZ1qqBgBVK4hr_wJhDv8eYjUdo, tab "Price List",
 * retrieved 2026-11-30) produced by `scripts/import-master-price-list.py`.
 *
 * RULES ENFORCED HERE, NOT IN THE PAGES:
 *  - A row the owner marked with a red cross is stored with `approved: false`
 *    and can never reach a public surface: `publicRows` filters it, and every
 *    page table, calculator, FAQ, schema block and AI file reads from these
 *    helpers rather than writing its own figures.
 *  - A price keeps its type. Fixed is fixed, From is a starting figure, Range
 *    is a minimum and a maximum, Annual Package is yearly. Nothing is rounded,
 *    averaged or presented as a final price when it is not one.
 *  - When a category has no approved figure the answer is CONTACT_FOR_QUOTATION,
 *    never a guess.
 *
 * Changing a price means changing the sheet, re-running the import script and
 * committing the regenerated JSON. Nothing else.
 */

export type PriceType = "Fixed" | "From" | "Range" | "Annual Package" | "need to change" | "need change" | "need to change ";

export type UnitType = "wall" | "cassette" | "floor" | "window";

export interface PriceRow {
  category: string;
  service: string;
  specification: string;
  priceFrom: number;
  priceTo: number | null;
  priceType: PriceType;
  unit: string;
  /** False when the owner marked the row with a red cross — never publish. */
  approved: boolean;
  unitType: UnitType | null;
  hp: string | null;
}

interface PriceListFile {
  meta: {
    title: string;
    spreadsheetId: string;
    sheet: string;
    retrieved: string;
    currency: string;
    coverage: string;
    rule: string;
  };
  categories: string[];
  rows: PriceRow[];
}

const file = dataset as PriceListFile;

export const priceListMeta = file.meta;
export const priceCategories = file.categories;
export const allRows: PriceRow[] = file.rows;

/** Approved rows only. Everything public is built from this array. */
export const publicRows: PriceRow[] = allRows.filter((row) => row.approved);

/** Rows the owner has withheld. Kept for the audit report, never rendered. */
export const withheldRows: PriceRow[] = allRows.filter((row) => !row.approved);

/**
 * Relocation is listed in the owner sheet with a zero placeholder and the price
 * type "need to change", so it carries no approved figure. Rows like that are
 * never shown as a number — the site asks for a quotation instead.
 */
export function hasApprovedPrice(row: PriceRow): boolean {
  if (!row.approved) return false;
  if (row.priceType.toLowerCase().startsWith("need")) return false;
  return row.priceFrom > 0;
}

export const CONTACT_FOR_QUOTATION: Record<"en" | "ms" | "zh", string> = {
  en: "Please contact our team for a quotation",
  ms: "Sila hubungi pasukan kami untuk sebut harga",
  zh: "请联系我们的团队获取报价",
};

/* ── Formatting ───────────────────────────────────────────────────────────── */

/** RM 120 / RM 2.50 / RM 1,499 — no rounding, no currency conversion. */
export function ringgit(amount: number): string {
  const formatted = Number.isInteger(amount)
    ? amount.toLocaleString("en-MY")
    : amount.toFixed(2);
  return `RM ${formatted}`;
}

/**
 * The price exactly as its type allows it to be stated.
 * Fixed → RM 120 · From → From RM 180 · Range → RM 180–230
 * Annual Package → RM 399 · unapproved → the quotation line.
 */
export function priceText(row: PriceRow, locale: "en" | "ms" | "zh" = "en"): string {
  if (!hasApprovedPrice(row)) return CONTACT_FOR_QUOTATION[locale];
  switch (row.priceType) {
    case "Range":
      return row.priceTo !== null && row.priceTo > row.priceFrom
        ? `${ringgit(row.priceFrom)}–${row.priceTo.toLocaleString("en-MY")}`
        : ringgit(row.priceFrom);
    case "From":
      return `${locale === "ms" ? "Dari" : locale === "zh" ? "起价" : "From"} ${ringgit(row.priceFrom)}`;
    default:
      return ringgit(row.priceFrom);
  }
}

/* ── Labels ───────────────────────────────────────────────────────────────── */

export const unitTypeLabels: Record<UnitType, Record<"en" | "ms" | "zh", string>> = {
  wall: { en: "Wall-mounted", ms: "Dinding", zh: "壁挂式" },
  cassette: { en: "Ceiling cassette", ms: "Cassette siling", zh: "天花嵌入式" },
  floor: { en: "Floor standing", ms: "Berdiri lantai", zh: "座地式" },
  window: { en: "Window unit", ms: "Unit tingkap", zh: "窗式" },
};

export const categoryLabels: Record<string, Record<"en" | "ms" | "zh", string>> = {
  "Normal Servicing": { en: "Normal servicing", ms: "Servis biasa", zh: "常规保养" },
  "Chemical Wash": { en: "Chemical wash", ms: "Cuci kimia", zh: "化学清洗" },
  "Chemical Overhaul": { en: "Chemical overhaul", ms: "Overhaul kimia", zh: "化学大修" },
  "New Installation": { en: "New installation", ms: "Pemasangan baharu", zh: "新机安装" },
  Dismantling: { en: "Dismantling", ms: "Tanggal unit", zh: "拆机" },
  Reinstallation: { en: "Reinstallation", ms: "Pasang semula", zh: "重新安装" },
  Relocation: { en: "Relocation", ms: "Pindah unit", zh: "移机" },
  "Gas & Troubleshooting": { en: "Gas and troubleshooting", ms: "Gas dan penyelesaian masalah", zh: "冷媒与故障排查" },
  "Parts & Repairs": { en: "Parts and repairs", ms: "Alat ganti dan pembaikan", zh: "零件与维修" },
  PCB: { en: "Control board (PCB)", ms: "Papan kawalan (PCB)", zh: "控制板（PCB）" },
  Compressor: { en: "Compressor", ms: "Kompresor", zh: "压缩机" },
  "Extra Materials": { en: "Extra materials", ms: "Bahan tambahan", zh: "额外材料" },
  "Additional Charges": { en: "Additional charges", ms: "Caj tambahan", zh: "额外收费" },
  "Maintenance Contracts": { en: "Maintenance contracts", ms: "Kontrak penyelenggaraan", zh: "保养合约" },
};

/* ── Lookups ──────────────────────────────────────────────────────────────── */

export function rowsInCategory(category: string, options?: { approvedOnly?: boolean }): PriceRow[] {
  const source = options?.approvedOnly === false ? allRows : publicRows;
  return source.filter((row) => row.category === category);
}

/**
 * One approved unit-configured row, looked up by category, unit shape and HP
 * bracket. Returns null rather than a nearby figure — a 2.0 HP price is never
 * used for a 2.5 HP unit.
 */
export function findUnitRow(
  category: string,
  unitType: UnitType,
  hp: string,
): PriceRow | null {
  return (
    publicRows.find(
      (row) =>
        row.category === category &&
        row.unitType === unitType &&
        row.hp === hp &&
        hasApprovedPrice(row),
    ) ?? null
  );
}

/** Every approved unit-configured row in a category, grouped by unit shape. */
export interface UnitGroup {
  unitType: UnitType;
  rows: PriceRow[];
}

export function unitGroups(category: string): UnitGroup[] {
  const order: UnitType[] = ["wall", "cassette", "floor", "window"];
  return order
    .map((unitType) => ({
      unitType,
      rows: publicRows.filter(
        (row) =>
          row.category === category &&
          row.unitType === unitType &&
          hasApprovedPrice(row),
      ),
    }))
    .filter((group) => group.rows.length > 0);
}

/* ── Headline prices used by the home page, cards and schema ──────────────── */

/**
 * A headline figure only ever names an approved row. These are the entry points
 * quoted on the home page and in service cards — the same strings the pricing
 * page renders, because both call priceText on the same row.
 */
export const headline = {
  servicing: findUnitRow("Normal Servicing", "wall", "1.0–1.5"),
  chemicalWash: findUnitRow("Chemical Wash", "wall", "1.0–1.5"),
  chemicalOverhaul: findUnitRow("Chemical Overhaul", "wall", "1.0–1.5"),
  installation: findUnitRow("New Installation", "wall", "1.0–1.5"),
  gasTopUp: findUnitRow("Gas & Troubleshooting", "wall", "1.0–1.5") ??
    publicRows.find((row) => row.service === "R32 gas top-up") ??
    null,
  troubleshooting:
    publicRows.find((row) => row.service === "Basic troubleshooting") ?? null,
};

/* ── Installation package inclusions (owner brief) ────────────────────────── */

/**
 * What a standard installation covers. Stated plainly so nothing is sold as
 * "unlimited"; work beyond it is quoted transparently before it starts.
 */
export const installationInclusions: Record<"en" | "ms" | "zh", string[]> = {
  en: [
    "Standard outdoor bracket",
    "Power switch",
    "Up to 7 ft copper piping",
    "Up to 7 ft electrical wiring",
    "Up to 10 ft drain pipe",
    "Up to 10 ft insulation",
  ],
  ms: [
    "Braket luar standard",
    "Suis kuasa",
    "Paip tembaga sehingga 7 kaki",
    "Pendawaian elektrik sehingga 7 kaki",
    "Paip saliran sehingga 10 kaki",
    "Penebat sehingga 10 kaki",
  ],
  zh: [
    "标准室外挂架",
    "电源开关",
    "铜管最多 7 英尺",
    "电线最多 7 英尺",
    "排水管最多 10 英尺",
    "保温管最多 10 英尺",
  ],
};

export const installationExtrasNote: Record<"en" | "ms" | "zh", string> = {
  en: "Anything beyond that — extra copper, extra cable, trunking, wall hacking, lifting equipment — is quoted per foot or per job before work starts. No open-ended promise, no surprise bill.",
  ms: "Sebarang lebihan — tembaga tambahan, kabel tambahan, trunking, pemecahan dinding, peralatan angkat — disebut harga setiap kaki atau setiap kerja sebelum kerja bermula. Tiada janji terbuka, tiada bil mengejut.",
  zh: "超出部分 —— 额外铜管、电线、线槽、打墙、吊装设备 —— 会在动工前按尺或按项报价。没有无限承诺，也不会出现意外账单。",
};

/* ── Calculated packages ──────────────────────────────────────────────────── */

/**
 * Chemical overhaul, per the owner brief, is Dismantling + Chemical service +
 * Reinstallation for the same horsepower. The sheet also states an approved
 * overhaul price for each bracket, and that stated price is what gets published
 * — the arithmetic below exists to check it, not to replace it.
 *
 * Where the components cannot be added up (Reinstallation is withheld in the
 * sheet), `complete` is false and nothing is derived for the public site.
 */
export interface PackageBreakdown {
  hp: string;
  unitType: UnitType;
  components: { label: string; row: PriceRow | null }[];
  total: number | null;
  complete: boolean;
  publishedRow: PriceRow | null;
}

function componentTotal(rows: (PriceRow | null)[]): { total: number | null; complete: boolean } {
  if (rows.some((row) => row === null || !hasApprovedPrice(row))) {
    return { total: null, complete: false };
  }
  return {
    total: rows.reduce((sum, row) => sum + (row as PriceRow).priceFrom, 0),
    complete: true,
  };
}

export function overhaulBreakdown(unitType: UnitType, hp: string): PackageBreakdown {
  const dismantling = findUnitRow("Dismantling", unitType, hp);
  const chemical = findUnitRow("Chemical Wash", unitType, hp);
  const reinstallation = findUnitRow("Reinstallation", unitType, hp);
  const { total, complete } = componentTotal([dismantling, chemical, reinstallation]);
  return {
    hp,
    unitType,
    components: [
      { label: "Dismantling", row: dismantling },
      { label: "Chemical service", row: chemical },
      { label: "Reinstallation", row: reinstallation },
    ],
    total,
    complete,
    publishedRow: findUnitRow("Chemical Overhaul", unitType, hp),
  };
}

/**
 * Relocation, per the owner brief, is Dismantling + combined labour and moving +
 * Transportation + Installation. The sheet has no approved labour-and-moving or
 * transportation figure and marks relocation itself "need to change", so the
 * package is incomplete and the site asks for a quotation instead of showing a
 * partial total.
 */
/**
 * Relocation, as directed by the owner on 30 November 2026.
 *
 *   relocation = dismantling (by HP) + transportation + installation (by HP)
 *
 * Reinstallation is not a separate product: putting a unit back where it was is
 * the same dismantling-plus-installation sum without the transport charge, and
 * the sheet's reinstallation rows stay withheld. The owner fixed transportation
 * at RM 50 per move.
 *
 * The transport figure and the arithmetic live here and nowhere else. Cassette
 * relocation is quoted on the horsepower bands the installation table uses,
 * because that is the machine the customer actually has; where two dismantling
 * bands meet inside one installation band the answer would depend on which side
 * of the join the unit sits, and the row asks for a quotation instead.
 */
export const RELOCATION_TRANSPORT_RM = 50;

function parseHp(hp: string): [number, number] | null {
  const match = hp.replace(/\s/g, "").match(/^(\d+(?:\.\d+)?)[\u2013-](\d+(?:\.\d+)?)$/);
  if (!match) return null;
  return [Number(match[1]), Number(match[2])];
}

function bandCovers(band: string, range: [number, number]): boolean {
  const parsed = parseHp(band);
  return parsed !== null && parsed[0] <= range[0] && parsed[1] >= range[1];
}

export interface RelocationQuote {
  unitType: UnitType;
  hp: string;
  dismantling: PriceRow | null;
  installation: PriceRow | null;
  transport: number;
  total: number | null;
  complete: boolean;
}

/** Every published relocation row, built from the approved components. */
export function relocationQuotes(): RelocationQuote[] {
  const quotes: RelocationQuote[] = [];
  for (const unitType of ["wall", "cassette"] as UnitType[]) {
    const bands: string[] = [];
    for (const row of publicRows) {
      if (row.category !== "New Installation" || row.unitType !== unitType) continue;
      if (!row.hp || !hasApprovedPrice(row)) continue;
      if (!bands.includes(row.hp)) bands.push(row.hp);
    }
    for (const hp of bands) {
      const range = parseHp(hp);
      const installation = findUnitRow("New Installation", unitType, hp);
      const dismantling =
        range === null
          ? null
          : (publicRows.find(
              (row) =>
                row.category === "Dismantling" &&
                row.unitType === unitType &&
                row.hp !== null &&
                hasApprovedPrice(row) &&
                bandCovers(row.hp, range),
            ) ?? null);
      const complete = dismantling !== null && installation !== null;
      const total = complete
        ? (dismantling as PriceRow).priceFrom + RELOCATION_TRANSPORT_RM + (installation as PriceRow).priceFrom
        : null;
      quotes.push({ unitType, hp, dismantling, installation, transport: RELOCATION_TRANSPORT_RM, total, complete });
    }
  }
  /*
   * Every horsepower band the sheet lists for relocation must appear, even when
   * a component inside it is withheld — silence would look like we do not move
   * those units. A band is only added when no published row already covers it,
   * which keeps the cassette list from doubling up.
   */
  for (const row of allRows) {
    if (row.category !== "Relocation" || !row.unitType || !row.hp) continue;
    const range = parseHp(row.hp);
    if (!range) continue;
    const covered = quotes.some((quote) => {
      if (quote.unitType !== row.unitType) return false;
      const other = parseHp(quote.hp);
      return other !== null && other[0] <= range[1] && other[1] >= range[0];
    });
    if (covered) continue;
    const dismantling =
      publicRows.find(
        (item) => item.category === "Dismantling" && item.unitType === row.unitType && item.hp === row.hp && hasApprovedPrice(item),
      ) ?? null;
    const installation =
      publicRows.find(
        (item) => item.category === "New Installation" && item.unitType === row.unitType && item.hp === row.hp && hasApprovedPrice(item),
      ) ?? null;
    quotes.push({
      unitType: row.unitType,
      hp: row.hp,
      dismantling,
      installation,
      transport: RELOCATION_TRANSPORT_RM,
      total: null,
      complete: false,
    });
  }

  return quotes;
}

/** Reinstallation in the same place: dismantling plus installation, no transport. */
export function reinstallationTotal(unitType: UnitType, hp: string): number | null {
  const dismantling = findUnitRow("Dismantling", unitType, hp);
  const installation = findUnitRow("New Installation", unitType, hp);
  if (!dismantling || !installation) return null;
  return dismantling.priceFrom + installation.priceFrom;
}

/* ── Calculator support ───────────────────────────────────────────────────── */

export const servicingServices = [
  { key: "servicing", category: "Normal Servicing" },
  { key: "chemicalWash", category: "Chemical Wash" },
  { key: "chemicalOverhaul", category: "Chemical Overhaul" },
] as const;

/** Categories the estimators can read a per-unit figure from. */
const calculatorCategories = [
  ...servicingServices,
  { key: "installation", category: "New Installation" },
] as const;

/**
 * Flat lookup used by the cost estimators: `service → unitType → hp → RM`.
 * Only approved rows appear, so a withheld bracket returns undefined and the
 * calculator shows the quotation line.
 */
export function calculatorTable(): Record<string, Record<string, Record<string, number>>> {
  const table: Record<string, Record<string, Record<string, number>>> = {};
  for (const { key, category } of calculatorCategories) {
    table[key] = {};
    for (const row of publicRows) {
      if (row.category !== category) continue;
      if (!row.unitType || !row.hp || !hasApprovedPrice(row)) continue;
      const byUnit = table[key][row.unitType] ?? {};
      byUnit[row.hp] = row.priceFrom;
      table[key][row.unitType] = byUnit;
    }
  }
  return table;
}

/** First approved figure for a named item, used for the diagnostic fee. */
export function priceOf(service: string): number | null {
  const row = publicRows.find((item) => item.service === service && hasApprovedPrice(item));
  return row ? row.priceFrom : null;
}

/** HP brackets that actually carry an approved price, in sheet order. */
export function approvedHpBrackets(unitType: UnitType): string[] {
  const seen: string[] = [];
  for (const row of publicRows) {
    if (row.unitType !== unitType || !row.hp || !hasApprovedPrice(row)) continue;
    if (!seen.includes(row.hp)) seen.push(row.hp);
  }
  return seen;
}
