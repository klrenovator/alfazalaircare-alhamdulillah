/**
 * Calculation engine for every tool on the site.
 *
 * Pure functions, no imports, no React, no locale — the same numbers are
 * produced in English, Malay and Chinese because the maths never sees a
 * language. `ServicePrices` is passed in (rather than imported) so this module
 * can be compiled and unit-tested on its own; see `.qa/tools.mjs`.
 *
 * Every function clamps its inputs into a sane range instead of trusting the
 * caller, and every function returns the intermediate steps as well as the
 * final figure, so a page can show the customer how the number was reached.
 */

export type RoomType = "bedroom" | "living" | "office" | "kitchen" | "commercial";
export type SunExposure = "none" | "moderate" | "strong";
export type Insulation = "good" | "average" | "poor";
export type EquipmentLevel = "none" | "few" | "several" | "many";
export type UnitType = "wall" | "cassette" | "floor" | "window";
export type ServiceType = "servicing" | "chemicalWash" | "chemicalOverhaul";

export interface LoadFactors {
  basePerSqm: Record<RoomType, number>;
  referenceHeight: number;
  heightStepMetres: number;
  heightStepFactor: number;
  perOccupant: number;
  occupantsIncluded: number;
  perWindow: number;
  sunExposure: Record<SunExposure, number>;
  insulation: Record<Insulation, number>;
  equipmentLoad: Record<EquipmentLevel, number>;
  minimumBtu: number;
  rangeSpread: number;
}

export interface ServicePrices {
  table: Record<string, Partial<Record<string, Record<string, number>>>>;
  diagnosticFee: number;
  includedPipeFeet: number;
}

const clamp = (value: number, min: number, max: number) =>
  Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : min;

export const round = (value: number, step = 1) =>
  Number.isFinite(value) ? Number((Math.round(value / step) * step).toFixed(6)) : 0;

/** Convert a length/area measurement pair into square metres. */
export function toSquareMetres(length: number, width: number, unit: "m" | "ft"): number {
  const factor = unit === "ft" ? 0.092903 : 1;
  return clamp(length, 0.5, 60) * clamp(width, 0.5, 60) * factor;
}

export const sqftToSqm = (sqft: number) => sqft * 0.092903;
export const sqmToSqft = (sqm: number) => sqm / 0.092903;
export const cToF = (c: number) => (c * 9) / 5 + 32;
export const fToC = (f: number) => ((f - 32) * 5) / 9;
export const kwToBtuPerHour = (kw: number) => kw * 3412.142;
export const btuPerHourToKw = (btu: number) => btu / 3412.142;
export const cfmToCubicMetresPerHour = (cfm: number) => cfm * 1.699;
export const cubicMetresPerHourToCfm = (m3h: number) => m3h / 1.699;

export interface BtuInput {
  length: number;
  width: number;
  unit: "m" | "ft";
  ceilingHeight: number;
  occupants: number;
  windows: number;
  sunExposure: SunExposure;
  roomType: RoomType;
  equipment: EquipmentLevel;
  insulation: Insulation;
}

export interface BtuResult {
  areaSqm: number;
  baseBtu: number;
  heightFactor: number;
  heightBtu: number;
  occupantBtu: number;
  windowBtu: number;
  equipmentBtu: number;
  insulationFactor: number;
  totalBtu: number;
  recommendedBtu: number;
  rangeMin: number;
  rangeMax: number;
  recommendedHp: number;
  hpMin: number;
  hpMax: number;
}

/** BTU/hr per horsepower — the shorthand every quote sheet in Malaysia uses. */
export const BTU_PER_HP = 9000;

/** Standard split-unit capacities sold here, BTU/hr, ascending. */
export const BTU_LADDER = [
  9000, 10000, 12000, 13500, 15000, 18000, 20000, 24000, 27000, 30000, 36000, 42000, 48000,
] as const;

/** Standard horsepower ladder. */
export const HP_LADDER = [0.75, 1, 1.25, 1.5, 1.75, 2, 2.5, 3, 3.5, 4, 5] as const;

/**
 * Nominal horsepower for each standard capacity, as units are actually sold in
 * Malaysia: a 24,000 BTU/hr unit is a "2.5 HP" machine even though 24,000 /
 * 9,000 = 2.67. Dividing BTU by 9,000 and rounding up would call it 3 HP and
 * overstate the equipment the room needs.
 */
export const CAPACITY_HP: Record<number, number> = {
  9000: 1,
  10000: 1,
  12000: 1.5,
  13500: 1.5,
  15000: 1.75,
  18000: 2,
  20000: 2,
  24000: 2.5,
  27000: 3,
  30000: 3,
  36000: 3.5,
  42000: 4,
  48000: 5,
};

/** Nominal horsepower for a standard capacity. */
export function capacityToHp(btu: number): number {
  return CAPACITY_HP[btu] ?? Math.ceil((btu / BTU_PER_HP) * 2) / 2;
}

/** Nominal horsepower needed to cover a load, via the capacity ladder. */
export function hpForLoad(btu: number): number {
  return capacityToHp(pickCapacity(btu));
}

/** Smallest standard capacity that covers the load (largest if it exceeds them all). */
export function pickCapacity(btu: number): number {
  const match = BTU_LADDER.find((capacity) => capacity >= btu);
  return match ?? BTU_LADDER[BTU_LADDER.length - 1];
}

/** Smallest standard horsepower that covers the load. */
export function pickHp(btu: number): number {
  const needed = btu / BTU_PER_HP;
  const match = HP_LADDER.find((hp) => hp >= needed);
  return match ?? HP_LADDER[HP_LADDER.length - 1];
}

/**
 * Room cooling load, in BTU/hr.
 *
 * Method: a floor-area base load chosen by room use (tropical Malaysian
 * densities), adjusted for ceiling height, extra occupants, glazing and sun
 * exposure, heat-producing equipment, and envelope quality. The load is then
 * rounded up to the next standard capacity — the same logic a site survey
 * follows, minus the measurements only a technician can take.
 */
export function estimateBtu(input: BtuInput, factors: LoadFactors): BtuResult {
  const areaSqm = toSquareMetres(input.length, input.width, input.unit);
  const baseBtu = areaSqm * (factors.basePerSqm[input.roomType] ?? 0);

  const extraHeight = Math.max(0, clamp(input.ceilingHeight, 2.2, 5) - factors.referenceHeight);
  const heightFactor = 1 + (extraHeight / factors.heightStepMetres) * factors.heightStepFactor;

  const extraOccupants = Math.max(0, clamp(input.occupants, 1, 30) - factors.occupantsIncluded);
  const occupantBtu = extraOccupants * factors.perOccupant;

  const windowBtu =
    Math.max(0, clamp(input.windows, 0, 12)) *
    factors.perWindow *
    factors.sunExposure[input.sunExposure];

  const equipmentBtu = factors.equipmentLoad[input.equipment];
  const insulationFactor = factors.insulation[input.insulation];

  const subtotal = baseBtu * heightFactor + occupantBtu + windowBtu + equipmentBtu;
  const totalBtu = Math.max(factors.minimumBtu, subtotal * insulationFactor);

  const recommendedBtu = pickCapacity(totalBtu);
  const rangeMin = round(totalBtu * (1 - factors.rangeSpread), 100);
  const rangeMax = round(
    Math.min(recommendedBtu * 1.15, totalBtu * (1 + factors.rangeSpread) + 1500),
    100,
  );

  return {
    areaSqm: round(areaSqm, 0.1),
    baseBtu: round(baseBtu),
    heightFactor,
    heightBtu: round(baseBtu * heightFactor - baseBtu),
    occupantBtu,
    windowBtu: round(windowBtu),
    equipmentBtu,
    insulationFactor,
    totalBtu: round(totalBtu),
    recommendedBtu,
    rangeMin: Math.min(rangeMin, recommendedBtu),
    rangeMax: Math.max(rangeMax, recommendedBtu),
    recommendedHp: capacityToHp(recommendedBtu),
    hpMin: hpForLoad(rangeMin),
    hpMax: capacityToHp(pickCapacity(rangeMax)),
  };
}

export interface EnergyInput {
  kw: number;
  hoursPerDay: number;
  daysPerMonth: number;
  tariff: number;
  units: number;
}

export interface EnergyResult {
  kw: number;
  units: number;
  dailyKwh: number;
  monthlyKwh: number;
  annualKwh: number;
  dailyCost: number;
  monthlyCost: number;
  annualCost: number;
  costPerHour: number;
}

/** Running cost from rated draw × hours × days × tariff × units. */
export function energyCost(input: EnergyInput): EnergyResult {
  const kw = clamp(input.kw, 0.1, 15);
  const hoursPerDay = clamp(input.hoursPerDay, 0.5, 24);
  const daysPerMonth = clamp(input.daysPerMonth, 1, 31);
  const tariff = clamp(input.tariff, 0.1, 1.2);
  const units = clamp(input.units, 1, 30);

  const dailyKwh = kw * hoursPerDay * units;
  const monthlyKwh = dailyKwh * daysPerMonth;

  return {
    kw,
    units,
    dailyKwh: round(dailyKwh, 0.1),
    monthlyKwh: round(monthlyKwh, 0.1),
    annualKwh: round(monthlyKwh * 12, 1),
    dailyCost: round(dailyKwh * tariff, 0.01),
    monthlyCost: round(monthlyKwh * tariff, 0.01),
    annualCost: round(monthlyKwh * 12 * tariff, 0.01),
    costPerHour: round(kw * units * tariff, 0.01),
  };
}

export interface InverterInput extends EnergyInput {
  /** Assumed reduction in consumption when the same room is served by an inverter unit, %. */
  savingPercent: number;
  /** Price difference between the inverter and non-inverter model, RM. */
  priceDifference: number;
}

export interface InverterResult {
  standardMonthlyCost: number;
  inverterMonthlyCost: number;
  monthlySaving: number;
  annualSaving: number;
  paybackMonths: number | null;
  savingPercent: number;
}

/**
 * Inverter vs non-inverter running cost.
 *
 * The saving is an assumption, not a measurement: real inverter economy
 * depends on how long the unit runs, how well the room holds temperature and
 * how oversized the unit is. The page presents the percentage as an editable
 * assumption with the reason stated.
 */
export function inverterSavings(input: InverterInput): InverterResult {
  const base = energyCost(input);
  const savingPercent = clamp(input.savingPercent, 0, 60);
  const inverterMonthlyCost = round(base.monthlyCost * (1 - savingPercent / 100), 0.01);
  const monthlySaving = round(base.monthlyCost - inverterMonthlyCost, 0.01);
  const annualSaving = round(monthlySaving * 12, 0.01);
  const priceDifference = clamp(input.priceDifference, 0, 20000);

  return {
    standardMonthlyCost: base.monthlyCost,
    inverterMonthlyCost,
    monthlySaving,
    annualSaving,
    paybackMonths:
      priceDifference > 0 && monthlySaving > 0
        ? Math.ceil(priceDifference / monthlySaving)
        : null,
    savingPercent,
  };
}

export interface PriceResult {
  perUnit: number | null;
  total: number | null;
  /** False when the combination is not on the published price list. */
  listed: boolean;
  includedPipeFeet: number;
}

/** Per-unit price lookup against the verified table; never invents a figure. */
export function lookupPrice(
  prices: ServicePrices,
  service: string,
  unitType: string,
  hpBracket: string,
  units: number,
): PriceResult {
  const perUnit = prices.table?.[service]?.[unitType]?.[hpBracket];
  const count = clamp(units, 1, 20);

  return {
    perUnit: typeof perUnit === "number" ? perUnit : null,
    total: typeof perUnit === "number" ? perUnit * count : null,
    listed: typeof perUnit === "number",
    includedPipeFeet: prices.includedPipeFeet,
  };
}

export interface RepairInput {
  repairQuote: number;
  ageYears: number;
  remainingYears: number;
  newUnitCost: number;
  annualRunningCost: number;
  efficiencySavingPercent: number;
  horizonYears?: number;
}

export interface RepairResult {
  repairPerYear: number;
  replacementPerYear: number;
  runningSavingPerYear: number;
  netReplacementPerYear: number;
  verdict: "repair" | "replace" | "close";
  repairTotal: number;
  replacementTotal: number;
  fiveYearRepair: number;
  fiveYearReplace: number;
}

/**
 * Repair vs replace.
 *
 * Compares cost per year of useful life: the repair spread over the years the
 * unit is expected to last afterwards, against the installed price of a new
 * unit spread over the planning horizon, minus the annual running-cost saving
 * a more efficient unit brings.
 */
export function repairVsReplace(input: RepairInput): RepairResult {
  const horizon = clamp(input.horizonYears ?? 8, 5, 15);
  const repairQuote = clamp(input.repairQuote, 0, 20000);
  const ageYears = clamp(input.ageYears, 0, 25);
  const remaining = clamp(input.remainingYears, 0.5, 15);
  const newUnitCost = clamp(input.newUnitCost, 0, 30000);
  const running = clamp(input.annualRunningCost, 0, 20000);
  const efficiency = clamp(input.efficiencySavingPercent, 0, 60);

  const repairPerYear = repairQuote / remaining;
  const runningSavingPerYear = (running * efficiency) / 100;
  const replacementPerYear = newUnitCost / horizon;
  const netReplacementPerYear = replacementPerYear - runningSavingPerYear;

  const difference = Math.abs(repairPerYear - netReplacementPerYear);
  const verdict: RepairResult["verdict"] =
    difference < Math.max(60, (repairPerYear + netReplacementPerYear) * 0.08)
      ? "close"
      : repairPerYear < netReplacementPerYear
        ? "repair"
        : "replace";

  return {
    repairPerYear: round(repairPerYear, 1),
    replacementPerYear: round(replacementPerYear, 1),
    runningSavingPerYear: round(runningSavingPerYear, 1),
    netReplacementPerYear: round(netReplacementPerYear, 1),
    verdict: ageYears >= horizon && verdict === "repair" ? "close" : verdict,
    repairTotal: round(repairQuote),
    replacementTotal: round(newUnitCost),
    // Five-year cash view: keep the old unit (repair now, old running cost) vs
    // replace (installed price now, cheaper running cost afterwards).
    fiveYearRepair: round(repairQuote + running * 5),
    fiveYearReplace: round(newUnitCost + running * (1 - efficiency / 100) * 5),
  };
}

/* ── Gas top-up ───────────────────────────────────────────────────────────── */

export interface GasTopUpInput {
  /** Approved rate per PSI for the refrigerant gas. */
  perPsi: number;
  psi: number;
  units: number;
}

export interface GasTopUpResult {
  perUnit: number;
  total: number;
  psi: number;
  units: number;
}

/**
 * Top-up cost from the approved per-PSI rows.
 *
 * The sheet prices a top-up by pressure added, not by unit size, so the figure
 * is pressure × rate × units. It is returned as a starting figure: on R22 the
 * row itself is a "From" price, and on every gas the final charge depends on how
 * much pressure the system actually takes once the leak test is done.
 */
export function gasTopUp(input: GasTopUpInput): GasTopUpResult {
  const psi = clamp(input.psi, 0, 60);
  const units = clamp(input.units, 1, 10);
  const perUnit = round(input.perPsi * psi, 0.5);
  return { perUnit, total: round(perUnit * units, 0.5), psi, units };
}

/* ── Multi-room planning ──────────────────────────────────────────────────── */

export interface RoomPlanInput {
  areaSqm: number;
  roomType: RoomType;
  sunExposure: SunExposure;
  insulation: Insulation;
  occupants: number;
}

export interface RoomPlanResult {
  areaSqm: number;
  totalBtu: number;
  recommendedBtu: number;
  hp: number;
}

/**
 * Cooling load for a room described by floor area alone.
 *
 * Square feet are the unit contractors quote in and the unit this site's BTU
 * calculator uses, so the area is expanded into a square footprint and handed to
 * the same load model. Nothing new is assumed here — the factors all live in
 * `lib/tools/config.ts`.
 */
export function planRoomByArea(input: RoomPlanInput, factors: LoadFactors): RoomPlanResult {
  const side = Math.sqrt(Math.max(input.areaSqm, 1));
  const result = estimateBtu(
    {
      length: side,
      width: side,
      unit: "m",
      ceilingHeight: factors.referenceHeight,
      occupants: input.occupants,
      windows: 1,
      sunExposure: input.sunExposure,
      roomType: input.roomType,
      equipment: "few",
      insulation: input.insulation,
    },
    factors,
  );
  return {
    areaSqm: result.areaSqm,
    totalBtu: result.totalBtu,
    recommendedBtu: result.recommendedBtu,
    hp: pickHp(result.recommendedBtu),
  };
}
