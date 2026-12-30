/**
 * Central settings for every calculator on the site.
 *
 * Everything a non-developer might need to change — the electricity tariff,
 * the cooling-load factors, the standard unit sizes, the HP ladder, and the
 * prices the estimators read — lives here and nowhere else. The calculator
 * components import these values; they never hard-code a rate, a size or a
 * price. Changing one figure here updates every tool page in all three
 * languages at the next build.
 *
 * PRICES: `servicePrices.table` is generated at import time from `lib/pricing`,
 * the typed transcription of the owner spreadsheet. No amount is typed here, so
 * the calculators and the pricing page cannot disagree.
 */

import type { Locale } from "@/lib/i18n/config";
import { calculatorTable, priceOf, publicRows } from "@/lib/pricing";

/** Malaysian domestic tariff assumptions. Editable, and disclosed on-page. */
export const energyDefaults = {
  /**
   * Blended RM/kWh used by TNB's domestic tariff once a household is above
   * the 600 kWh block (energy charge plus the 8% service tax and the
   * efficiency incentive). Presented as an editable default, never as a
   * promise: the page says plainly that a bill is the only authority.
   */
  tariff: 0.52,
  /** Slider bounds for the tariff input, in RM/kWh. */
  tariffMin: 0.3,
  tariffMax: 0.8,
  tariffStep: 0.01,
  /** Typical residential unit draw, used as the default field value. */
  defaultKw: 1.1,
  defaultHours: 8,
  defaultDays: 30,
} as const;

/**
 * Cooling-load factors for tropical Malaysian rooms.
 *
 * The base figure is a sensible-load density in BTU/hr per square metre of
 * floor area, chosen by how the room is used. It sits inside the range that
 * Malaysian contractors quote from (roughly 55–70 BTU/hr per sq ft for
 * residential rooms), converted to metric and differentiated by room type
 * instead of applying one number to every room.
 */
export const loadFactors = {
  /** BTU/hr per m² of floor, before any adjustment. */
  basePerSqm: {
    bedroom: 600,
    living: 650,
    office: 700,
    kitchen: 850,
    commercial: 780,
  },
  /** Assumed ceiling height, in metres, that the base figure is calibrated to. */
  referenceHeight: 2.7,
  /** Extra load per 0.3 m of ceiling above the reference height. */
  heightStepMetres: 0.3,
  heightStepFactor: 0.05,
  /** Sensible heat per sedentary occupant, BTU/hr. */
  perOccupant: 400,
  /** Occupants already covered by the base load — only the excess is added. */
  occupantsIncluded: 2,
  /** Load per window, BTU/hr, before the sun-exposure multiplier. */
  perWindow: 450,
  /** Sun exposure multipliers applied to the window load. */
  sunExposure: {
    none: 0.6,
    moderate: 1,
    strong: 1.35,
  },
  /** Whole-room multiplier for the building envelope. */
  insulation: {
    good: 0.9,
    average: 1,
    poor: 1.15,
  },
  /** Heat from electrical equipment, BTU/hr (1 W = 3.412 BTU/hr). */
  equipmentWatts: ["none", "few", "several", "many"] as const,
  equipmentLoad: {
    none: 0,
    few: 300,
    several: 700,
    many: 1200,
  },
  /** The room-level load never drops below this, whatever the inputs. */
  minimumBtu: 5000,
  /** How far either side of the recommendation the "suitable range" reaches. */
  rangeSpread: 0.1,
} as const;

/** Standard split-unit capacities sold in Malaysia, BTU/hr. */
export const btuLadder = [
  9000, 10000, 12000, 13500, 15000, 18000, 20000, 24000, 27000, 30000, 36000, 42000, 48000,
] as const;

/** Standard horsepower ladder. 1 HP ≈ 9,000 BTU/hr is the industry shorthand. */
export const hpLadder = [0.75, 1, 1.25, 1.5, 1.75, 2, 2.5, 3, 3.5, 4, 5] as const;

/** BTU/hr per horsepower, the figure every Malaysian quote sheet uses. */
export const BTU_PER_HP = 9000;

/**
 * Service prices for the estimators, read from the master price list.
 *
 * There is no figure typed in this file. `calculatorTable()` builds the
 * service → unit → HP matrix from `lib/pricing`, which is the typed
 * transcription of the owner spreadsheet, and withheld rows are absent by
 * construction — so a calculator can only show a price the owner approved.
 */
const callOutFee = priceOf("Basic troubleshooting");
if (callOutFee === null) {
  throw new Error("Master price list: Basic troubleshooting has no approved price.");
}

export const unitTypes = ["wall", "cassette", "floor", "window"] as const;

export const servicePrices = {
  key: {
    servicing: "servicing",
    chemicalWash: "chemicalWash",
    chemicalOverhaul: "chemicalOverhaul",
    installation: "installation",
  },
  /** Service types the servicing estimator offers. */
  serviceTypes: ["servicing", "chemicalWash", "chemicalOverhaul"] as const,
  /** Unit shapes the estimators offer. */
  unitTypes,
  /**
   * `undefined` means the combination carries no approved price — the tool then
   * shows the quotation line instead of inventing a figure.
   */
  table: calculatorTable(),
  /** Call-out fee, credited against the repair when the job goes ahead. */
  diagnosticFee: callOutFee,
  /** What the installation price includes, beyond the first 7 ft. */
  includedPipeFeet: 7,
};

/** Unit-type labels, shared by every estimator. */
export const unitTypeLabels: Record<(typeof servicePrices.unitTypes)[number], Record<Locale, string>> = {
  wall: { en: "Wall-mounted", ms: "Dinding", zh: "壁挂式" },
  cassette: { en: "Ceiling cassette", ms: "Cassette siling", zh: "天花嵌入式" },
  floor: { en: "Floor standing", ms: "Berdiri lantai", zh: "座地式" },
  window: { en: "Window unit", ms: "Unit tingkap", zh: "窗式" },
};

/**
 * Gas top-up rates, per PSI, read from the approved rows.
 *
 * The sheet prices a top-up by pressure, not by unit: R22 at RM 2.50/PSI, R32
 * and R410A at RM 3.00/PSI, all as starting figures. Nothing is typed here, so
 * a change on the sheet reaches the calculator at the next build.
 */
export const gasTopUpRates = publicRows
  .filter((row) => row.service.endsWith("gas top-up"))
  .map((row) => ({
    gas: row.service.replace(" gas top-up", ""),
    perPsi: row.priceFrom,
    priceType: row.priceType,
  }))
  .sort((a, b) => a.gas.localeCompare(b.gas, "en"));

export type GasType = (typeof gasTopUpRates)[number]["gas"];

/** True when the row behind a gas rate only promises a starting figure. */
export function isFromRate(gas: string): boolean {
  return gasTopUpRates.find((rate) => rate.gas === gas)?.priceType === "From";
}

/**
 * The published installation bracket that contains `hp` for a unit shape, read
 * from the price table itself rather than a hand-written map — so the planner
 * can never recommend a band the price list does not sell.
 */
export function installBracketFor(unitType: "wall" | "cassette", hp: number): string | null {
  const table = servicePrices.table.installation?.[unitType];
  if (!table) return null;
  for (const bracket of Object.keys(table)) {
    const [low, high] = bracket.split("–").map((part) => Number(part.trim()));
    if (Number.isFinite(low) && Number.isFinite(high) && hp >= low && hp <= high) return bracket;
  }
  return null;
}

/** Approved installation price for a unit shape at a horsepower, or null. */
export function installPriceFor(unitType: "wall" | "cassette", hp: number): number | null {
  const bracket = installBracketFor(unitType, hp);
  if (!bracket) return null;
  const price = servicePrices.table.installation?.[unitType]?.[bracket];
  return typeof price === "number" ? price : null;
}
