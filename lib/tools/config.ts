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
 * PRICES: the numbers in `servicePrices` are transcribed from
 * `lib/content/pricing.ts` (`unitPriceTable`), which is the verified company
 * price list. If that table changes, change this one with it — the audit
 * script (`.qa/tools.mjs`) fails when the two disagree.
 */

import type { Locale } from "@/lib/i18n/config";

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
 * Verified service prices, per unit, in RM.
 *
 * Key format: `<serviceKey>|<unitType>|<hpBracket>`. Values are the numbers
 * from `unitPriceTable`; where the published table has a range, the lower
 * figure is used and the page says so.
 */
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
  unitTypes: ["wall", "cassette", "floor", "window"] as const,
  /** HP brackets exactly as published on the pricing page. */
  hpBrackets: ["1.0–1.5", "2.0–2.5", "3.0–3.5", "2.0–3.0", "3.5–5.0", "3.0–5.0", "1.0–2.0", "3.0"] as const,
  /**
   * `null` means "this combination is not on the published price list" — the
   * tool then says the figure has to be quoted after a look at the unit
   * instead of inventing one.
   */
  table: {
    servicing: {
      wall: { "1.0–1.5": 99, "2.0–2.5": 150, "3.0–3.5": 180 },
      cassette: { "1.0–1.5": 150, "2.0–3.0": 200, "3.5–5.0": 250 },
    },
    chemicalWash: {
      wall: { "1.0–1.5": 160, "2.0–2.5": 220, "3.0–3.5": 250 },
      cassette: { "1.0–1.5": 220, "2.0–3.0": 280 },
      floor: { "3.0–5.0": 320 },
      window: { "1.0–2.0": 130 },
    },
    chemicalOverhaul: {
      wall: { "1.0–1.5": 220, "2.0–2.5": 280, "3.0": 350 },
      cassette: { "1.0–3.0": 380 },
    },
    installation: {
      wall: { "1.0–1.5": 250, "2.0–2.5": 280, "3.0–3.5": 350 },
      cassette: { "1.0–1.5": 250, "2.0–3.0": 350 },
    },
  } as Record<string, Partial<Record<string, Record<string, number>>>>,
  /** Diagnostic fee, credited against the repair when the job goes ahead. */
  diagnosticFee: 88,
  /** What the installation labour price includes, beyond the first 7 ft. */
  includedPipeFeet: 7,
} as const;

/** Unit-type labels, shared by every estimator. */
export const unitTypeLabels: Record<(typeof servicePrices.unitTypes)[number], Record<Locale, string>> = {
  wall: { en: "Wall-mounted", ms: "Dinding", zh: "壁挂式" },
  cassette: { en: "Ceiling cassette", ms: "Cassette siling", zh: "天花嵌入式" },
  floor: { en: "Floor standing", ms: "Berdiri lantai", zh: "座地式" },
  window: { en: "Window unit", ms: "Unit tingkap", zh: "窗式" },
};
