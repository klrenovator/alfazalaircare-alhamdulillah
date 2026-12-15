import { publicRows } from "@/lib/pricing";
import { bulkCapacities, quantityTiers, capacityLabel as wallLabel } from "@/lib/pricing/bulk";
import { cassetteBulkCapacities, cassetteQuantityTiers } from "@/lib/pricing/bulk-cassette";
import {
  installationRates,
  installationTierFor,
} from "@/lib/pricing/installation";

/**
 * One arithmetic for every price a customer can ask for.
 *
 * The site had three calculators pulling from three places (bulk servicing, the
 * cassette ladder, the installation estimator). This module is the single source
 * they all resolve to now, and the one the new all-in estimator reads:
 *
 *   servicing / chemical wash → the published bulk ladders (wall, cassette)
 *   chemical overhaul         → the approved per-unit row; never discounted
 *   installation              → the approved installation rows + the 5–25% ladder
 *
 * Nothing here invents a figure: every base rate comes out of price-list.json,
 * bulk.json, bulk-cassette.json or installation.json. Only the mapping from a
 * capacity band to a row lives here.
 */

export type EstimatorService =
  | "servicing"
  | "chemicalWash"
  | "chemicalOverhaul"
  | "installation";

export type EstimatorSystem = "wall" | "cassette";

export interface EstimatorBand {
  id: string;
  label: string;
}

/** Wall-mounted splits end at 3.5 HP; cassettes run to 6.0 HP with a 4.5 HP split. */
export const estimatorBands: Record<EstimatorSystem, EstimatorBand[]> = {
  wall: bulkCapacities.map((capacity) => ({ id: capacity.id, label: wallLabel(capacity.id) })),
  cassette: [
    { id: "c15", label: "1.0–1.5 HP" },
    { id: "c25", label: "2.0–2.5 HP" },
    { id: "c35", label: "3.0–3.5 HP" },
    { id: "c40", label: "4.0–4.5 HP" },
    { id: "c50", label: "5.0–6.0 HP" },
  ],
};

/** The cassette bulk ladder publishes 4.0–6.0 HP as one band; the install rows split it. */
const cassetteBulkBandFor = (bandId: string): "c15" | "c25" | "c35" | "c46" =>
  bandId === "c40" || bandId === "c50" ? "c46" : (bandId as "c15" | "c25" | "c35");

/**
 * The cassette overhaul rows are published in four bands, not five: 4.0–4.5 and
 * 5.0–6.0 share the single 4.0–6.0 overhaul price. Reading them with the install
 * split returned nothing at all for a 4.5 HP or 6.0 HP cassette.
 */
const cassetteOverhaulHpFor = (bandId: string): string =>
  bandId === "c40" || bandId === "c50" || bandId === "c46"
    ? "4.0–6.0"
    : bandId === "c15"
      ? "1.0–1.5"
      : bandId === "c25"
        ? "2.0–2.5"
        : bandId === "c35"
          ? "3.0–3.5"
          : "";

const WALL_OVERHAUL_HP: Record<string, string> = {
  w15: "1.0–1.5",
  w25: "2.0–2.5",
  w35: "3.0–3.5",
};

const WALL_INSTALL_RATE: Record<string, string> = {
  w15: "wall-1-0-1-5",
  w25: "wall-2-0-2-5",
  w35: "wall-3-0-3-5",
};

const CASSETTE_INSTALL_RATE: Record<string, string> = {
  c15: "cassette-1-0-1-5",
  c25: "cassette-2-0-2-5",
  c35: "cassette-3-0-3-5",
  c40: "cassette-4-0-4-5",
  c50: "cassette-5-0-6-0",
};



/** Price-list lookup for the overhaul rows, which are per unit and not on a ladder. */
function overhaulRate(system: EstimatorSystem, bandId: string): number | null {
  const hp = system === "wall" ? WALL_OVERHAUL_HP[bandId] : cassetteOverhaulHpFor(bandId);
  if (!hp) return null;
  const row = publicRows.find(
    (entry) =>
      entry.category === "Chemical Overhaul" &&
      entry.unitType === system &&
      entry.hp === hp,
  );
  return row ? row.priceFrom : null;
}

export function baseRate(
  service: EstimatorService,
  system: EstimatorSystem,
  bandId: string,
): number | null {
  if (service === "servicing" || service === "chemicalWash") {
    if (system === "wall") {
      const capacity = bulkCapacities.find((entry) => entry.id === bandId);
      return capacity ? capacity[service] : null;
    }
    const capacity = cassetteBulkCapacities.find((entry) => entry.id === cassetteBulkBandFor(bandId));
    return capacity ? capacity[service] : null;
  }

  if (service === "chemicalOverhaul") return overhaulRate(system, bandId);

  // Explicit maps: an unknown band must return nothing rather than quietly
  // quoting the largest unit in the range.
  const rateId = system === "wall" ? WALL_INSTALL_RATE[bandId] : CASSETTE_INSTALL_RATE[bandId];
  if (!rateId) return null;
  return installationRates.find((rate) => rate.id === rateId)?.price ?? null;
}

/** The percentage that applies, and whether a ladder exists for this service at all. */
export function discountFor(
  service: EstimatorService,
  system: EstimatorSystem,
  bandId: string,
  units: number,
): { percent: number; laddered: boolean } {
  if (service === "chemicalOverhaul") return { percent: 0, laddered: false };
  if (service === "installation") {
    // Wall and cassette units count together for the tier — one mobilisation.
    return { percent: installationTierFor(units).discountPercent, laddered: true };
  }
  const tiers =
    system === "wall"
      ? quantityTiers(bandId as never)
      : cassetteQuantityTiers(cassetteBulkBandFor(bandId) as never);
  const tier = [...tiers].reverse().find((entry) => units >= entry.min) ?? tiers[0];
  return { percent: tier.discountPercent, laddered: true };
}

export interface Estimate {
  service: EstimatorService;
  system: EstimatorSystem;
  bandId: string;
  bandLabel: string;
  units: number;
  basePerUnit: number;
  discountPercent: number;
  perUnit: number;
  total: number;
  /** The money the ladder took off, before materials. */
  saved: number;
}

export function estimate({
  service,
  system,
  bandId,
  units,
}: {
  service: EstimatorService;
  system: EstimatorSystem;
  bandId: string;
  units: number;
}): Estimate | null {
  const base = baseRate(service, system, bandId);
  if (base === null) return null;
  const count = Math.max(1, Math.floor(Number.isFinite(units) ? units : 1));
  const { percent } = discountFor(service, system, bandId, count);
  const perUnit = Math.round(base * (1 - percent / 100) * 100) / 100;
  const bandLabel =
    estimatorBands[system].find((band) => band.id === bandId)?.label ?? "";
  return {
    service,
    system,
    bandId,
    bandLabel,
    units: count,
    basePerUnit: base,
    discountPercent: percent,
    perUnit,
    total: Math.round(perUnit * count * 100) / 100,
    saved: Math.round((base - perUnit) * count * 100) / 100,
  };
}

/* ── What is included, and what costs extra ───────────────────────────────── */

/** Standard installation allowances, matching installation.json `meta.inclusions`. */
export const installationAllowance = {
  copperFt: 7,
  wiringFt: 7,
  drainFt: 10,
  insulationFt: 10,
} as const;

export interface ExtraMaterial {
  name: string;
  price: number;
  priceType: string;
  unit: string;
}

/**
 * Every "Extra Materials" row of the owner price list, in the sheet's own order.
 * Read from the sheet, never typed: a change there changes the estimator.
 */
export const extraMaterials: ExtraMaterial[] = publicRows
  .filter((row) => row.category === "Extra Materials")
  .map((row) => ({
    name: row.service,
    price: row.priceFrom,
    priceType: row.priceType,
    unit: row.unit,
  }));
