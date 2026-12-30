import dataset from "@/lib/pricing/price-list.json";

/**
 * THE SINGLE SOURCE OF TRUTH FOR EVERY PRICE ON THIS WEBSITE.
 *
 * `price-list.json` holds exactly the rows of the owner master price list
 * (Google Sheet 1mO1dPbcvOs1KWfCTKcZ1qqBgBVK4hr_wJhDv8eYjUdo, tab "Price List",
 * 96 rows as at 2026-11-30). The tab and the dataset carry the same rows, so the
 * site cannot publish a row the sheet does not have, or miss one it does.
 *
 * RULES ENFORCED HERE, NOT IN THE PAGES:
 *  - Nothing is imported unless it is approved and describes a product that
 *    exists. Rows the owner never approved (red cross in column H) and rows for
 *    products that are not sold are kept out of the dataset entirely, with a
 *    written reason, in `lib/pricing/price-list-retired.json`. `publicRows`
 *    filters on the approval flag as a second lock, and every page table,
 *    calculator, FAQ, schema block and AI file reads from these helpers rather
 *    than writing its own figures.
 *  - A price keeps its type. Fixed is fixed, From is a starting figure, Range
 *    is a minimum and a maximum, Annual Package is yearly. Nothing is rounded,
 *    averaged or presented as a final price when it is not one.
 *  - When a category has no approved figure the answer is CONTACT_FOR_QUOTATION,
 *    never a guess.
 *
 * Changing a price means changing the sheet and the matching row here in the
 * same commit. Nothing else.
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

/**
 * Wall-mounted split units are not manufactured above 3.5 HP. The rows for
 * 4.0 HP and above were deleted from the sheet and from this dataset on
 * 30 November 2026 (owner instruction), so nothing should ever reach this guard.
 * It stays as a second lock for every public surface — the price list, the
 * service pages, the calculators, relocation, `/llms.txt` and the row counts —
 * so a re-import or a stray row can never publish a size that does not exist.
 */
export const MAX_PUBLISHED_WALL_HP = 3.5;

/** True for a wall-mounted capacity the site must not publish at all. */
export function isNonExistentBand(unitType: UnitType | null, hp: string | null): boolean {
  if (unitType !== "wall" || !hp) return false;
  const range = parseHp(hp);
  if (range) return range[0] > MAX_PUBLISHED_WALL_HP;
  const single = Number(hp);
  return Number.isFinite(single) && single > MAX_PUBLISHED_WALL_HP;
}

/** Approved rows only. Everything public is built from this array. */
export const publicRows: PriceRow[] = allRows.filter(
  (row) => row.approved && !isNonExistentBand(row.unitType, row.hp),
);

/** Rows the owner has withheld. Empty by construction since 30 Nov 2026: withheld
 * rows are no longer imported, they are retired with a reason instead. Kept as a
 * guard so an unapproved row can still never render if one is ever added back. */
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

/**
 * One or two amounts as they should read on a page: a single figure when the
 * band has one price, a range when it spans more than one approved row.
 */
export function spanText(values: (number | null)[]): string {
  const numbers = values.filter((value): value is number => typeof value === "number");
  if (numbers.length === 0) return "—";
  const min = Math.min(...numbers);
  const max = Math.max(...numbers);
  return min === max ? ringgit(min) : `${ringgit(min)}–${max.toLocaleString("en-MY")}`;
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
    "Standard outdoor bracket, fixed to a standard wall",
    "Power switch / plug point for the indoor unit",
    "Up to 7 ft copper piping, insulated",
    "Up to 7 ft electrical wiring, indoor unit to the power switch",
    "Up to 7 ft PVC casing on the wire run, indoor unit to switch",
    "Up to 7 ft copper casing on the copper, wire and insulation run, indoor unit to outdoor unit",
    "Up to 10 ft drain pipe, with fall — the drain is bare pipe, no insulation and no casing",
  ],
  ms: [
    "Braket luar standard, dipasang pada dinding standard",
    "Suis kuasa / titik plag untuk unit dalam",
    "Paip tembaga sehingga 7 kaki, bertebat",
    "Pendawaian elektrik sehingga 7 kaki, unit dalam ke suis kuasa",
    "Sarung PVC sehingga 7 kaki pada laluan wayar, unit dalam ke suis",
    "Sarung tembaga sehingga 7 kaki pada laluan tembaga, wayar dan penebat, unit dalam ke unit luar",
    "Paip saliran sehingga 10 kaki, dengan cerun — paip kosong, tanpa penebat dan tanpa sarung",
  ],
  zh: [
    "标准室外挂架，固定在标准墙面",
    "室内机电源开关 / 插座",
    "铜管最多 7 英尺，含保温",
    "电线最多 7 英尺（室内机至电源开关）",
    "电线线槽最多 7 英尺（室内机至开关）",
    "铜管线槽最多 7 英尺，包覆铜管、电线与保温（室内机至室外机）",
    "排水管最多 10 英尺，含坡度 —— 光管一条，不包保温、不加线槽",
  ],
};

export const installationExtrasNote: Record<"en" | "ms" | "zh", string> = {
  en: "The casing is not an upsell: the wire casing and the copper casing are each free up to the same 7 ft as the cable and pipe they cover. The drain pipe is bare pipe: no insulation and no casing on either side. It is clipped or run beside the copper, and all the price covers is its 10 ft. Work beyond those lengths — extra copper, extra cable, extra casing or trunking, wall hacking, a second bracket, lifting equipment — is quoted per foot or per job, on the approved rows, before work starts. No open-ended promise, no surprise bill.",
  ms: "Sarung bukan caj tambahan: sarung wayar dan sarung tembaga masing-masing percuma sehingga 7 kaki yang sama dengan kabel dan paip yang disarungnya. Paip saliran ialah paip kosong: tiada penebat dan tiada sarung di kedua-dua sisi. Ia diklip atau dilalukan di sisi tembaga, dan yang diliputi harga hanyalah 10 kaki paipnya. Kerja melebihi panjang itu — tembaga tambahan, kabel tambahan, sarung atau trunking tambahan, pemecahan dinding, braket kedua, peralatan angkat — disebut harga setiap kaki atau setiap kerja, mengikut baris yang diluluskan, sebelum kerja bermula. Tiada janji terbuka, tiada bil mengejut.",
  zh: "线槽不是追加销售：电线线槽与铜管线槽，各自免费到与所包覆电缆、铜管相同的 7 英尺。排水管就是一条光管：两侧都不包保温、不加线槽。它靠管夹固定或与铜管并排走，价格覆盖的只是这 10 英尺管身。超出这些长度的工程 —— 额外铜管、额外电线、线槽或桥架、打墙、第二个挂架、吊装设备 —— 会在动工前按尺或按项、依照核准价目报价。没有无限承诺，也不会出现意外账单。",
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
 * the sheet's reinstallation rows stay withheld. Transportation is RM 50 per
 * move, fixed by the owner.
 *
 * Rows follow the horsepower bands the sheet writes for relocation — cassette
 * 1.0–2.5, 3.0–4.5 and 5.0–6.0 are kept exactly as the owner wrote them, and the
 * dismantling figure shown against each is the sheet's own row for that band.
 * Where one relocation band contains more than one installation band, the
 * installation price and the total are shown as a range rather than inventing a
 * single figure.
 */
export const RELOCATION_TRANSPORT_RM = 50;

function parseHp(hp: string): [number, number] | null {
  const match = hp.replace(/\s/g, "").match(/^(\d+(?:\.\d+)?)[\u2013-](\d+(?:\.\d+)?)$/);
  if (!match) return null;
  return [Number(match[1]), Number(match[2])];
}

export interface RelocationQuote {
  unitType: UnitType;
  hp: string;
  dismantling: PriceRow | null;
  /** Installation rows whose capacity falls inside this relocation band. */
  installations: PriceRow[];
  transport: number;
  totalMin: number | null;
  totalMax: number | null;
  complete: boolean;
}

function uniqueInOrder(values: string[]): string[] {
  return values.filter((value, index) => values.indexOf(value) === index);
}

/** Every published relocation row, built from the approved components. */
export function relocationQuotes(): RelocationQuote[] {
  const quotes: RelocationQuote[] = [];

  for (const unitType of ["wall", "cassette"] as UnitType[]) {
    const bands = uniqueInOrder(
      allRows
        .filter((row) => row.category === "Relocation" && row.unitType === unitType && row.hp !== null)
        .map((row) => row.hp as string),
    );

    for (const hp of bands) {
      if (isNonExistentBand(unitType, hp)) continue;
      const range = parseHp(hp);
      if (!range) continue;

      const dismantling =
        publicRows.find(
          (row) =>
            row.category === "Dismantling" &&
            row.unitType === unitType &&
            row.hp === hp &&
            hasApprovedPrice(row),
        ) ?? null;

      const installations = publicRows.filter((row) => {
        if (row.category !== "New Installation" || row.unitType !== unitType || !row.hp) return false;
        if (!hasApprovedPrice(row)) return false;
        const band = parseHp(row.hp);
        if (!band) return false;
        return band[0] >= range[0] && band[0] < range[1];
      });

      const prices = installations.map((row) => row.priceFrom);
      const complete = dismantling !== null && prices.length > 0;
      quotes.push({
        unitType,
        hp,
        dismantling,
        installations,
        transport: RELOCATION_TRANSPORT_RM,
        totalMin: complete ? (dismantling as PriceRow).priceFrom + RELOCATION_TRANSPORT_RM + Math.min(...prices) : null,
        totalMax: complete ? (dismantling as PriceRow).priceFrom + RELOCATION_TRANSPORT_RM + Math.max(...prices) : null,
        complete,
      });
    }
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
