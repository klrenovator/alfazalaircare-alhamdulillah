import data from "./bulk-cassette.json";

/**
 * Quantity pricing for ceiling cassette fleets.
 *
 * Deliberately a separate dataset from the wall-mounted ladder in `bulk.ts`:
 * a cassette costs more to service, and the owner's approved cassette rates are
 * their own published figures — they are **not** a percentage of the wall
 * rates, and the two systems are never averaged or blended on the site.
 *
 *   1–4    standard cassette rate, no discount
 *   5–9    5% off that band's own cassette rate (derived, rounded)
 *   10–19  10% off that band's own cassette rate (derived, rounded)
 *   20–49  fixed published cassette rate — owner brief, pinned in the JSON
 *   50–99  fixed published cassette rate — owner brief, pinned in the JSON
 *   100+   quotation only — never a published fixed price
 *
 * Only the 20–49 and 50–99 figures are typed by hand, and only in
 * `bulk-cassette.json`, exactly as the owner supplied them. Everything else is
 * arithmetic on this file, so the page, the calculator and the quotation desk
 * cannot drift apart.
 */

export type CassetteCapacityId = "c15" | "c25" | "c35" | "c40" | "c50";

export type CassetteTierId =
  | "standard"
  | "discount-5"
  | "discount-10"
  | "bulk-20"
  | "bulk-50"
  | "custom-100"
  | "corporate-200"
  | "enterprise-500";

export type CassetteTierPricing =
  | "standard"
  | "percent"
  | "fixed"
  | "custom"
  | "corporate"
  | "enterprise";

export type CassetteServiceKey = "servicing" | "chemicalWash";

export interface CassetteCapacity {
  id: CassetteCapacityId;
  label: string;
  servicing: number;
  chemicalWash: number;
}

export interface CassetteTier {
  id: CassetteTierId;
  min: number;
  max: number | null;
  pricing: CassetteTierPricing;
  discountPercent: number;
  rates: Record<CassetteServiceKey, number> | null;
}

type CassetteJson = {
  meta: {
    title: string;
    source: string;
    approved: string;
    currency: string;
    bulkStartsAt: number;
    basis: string;
    note: string;
    sourceRows: string;
  };
  capacities: { id: string; label: string; servicing: number; chemicalWash: number }[];
  percentTiers: { min: number; max: number; discountPercent: number }[];
  bulkTiers: {
    id: string;
    min: number;
    max: number | null;
    pricing: string;
    discountPercent?: number;
    fixed?: Record<string, { servicing: number; chemicalWash: number }>;
  }[];
};

const json = data as unknown as CassetteJson;

export const cassetteBulkMeta = json.meta;

export const cassetteBulkCapacities: CassetteCapacity[] = json.capacities.map((capacity) => ({
  id: capacity.id as CassetteCapacityId,
  label: capacity.label,
  servicing: capacity.servicing,
  chemicalWash: capacity.chemicalWash,
}));

export const CASSETTE_BULK_STARTS_AT: number = json.meta.bulkStartsAt;

export const DEFAULT_CASSETTE_CAPACITY: CassetteCapacityId = "c15";

export function isCassetteCapacityId(value: unknown): value is CassetteCapacityId {
  return cassetteBulkCapacities.some((capacity) => capacity.id === value);
}

const roundRinggit = (value: number) => Math.round(value);

function capacityRates(id: CassetteCapacityId): Record<CassetteServiceKey, number> {
  const capacity =
    cassetteBulkCapacities.find((entry) => entry.id === id) ?? cassetteBulkCapacities[0];
  return { servicing: capacity.servicing, chemicalWash: capacity.chemicalWash };
}

/** Every tier in order for one cassette capacity band. */
export function cassetteQuantityTiers(
  capacityId: CassetteCapacityId = DEFAULT_CASSETTE_CAPACITY,
): CassetteTier[] {
  const base = capacityRates(capacityId);

  const standard: CassetteTier = {
    id: "standard",
    min: 1,
    max: json.percentTiers[0] ? json.percentTiers[0].min - 1 : null,
    pricing: "standard",
    discountPercent: 0,
    rates: { ...base },
  };

  const percent = json.percentTiers.map((tier): CassetteTier => ({
    id: tier.discountPercent === 5 ? "discount-5" : "discount-10",
    min: tier.min,
    max: tier.max,
    pricing: "percent",
    discountPercent: tier.discountPercent,
    rates: {
      servicing: roundRinggit(base.servicing * (1 - tier.discountPercent / 100)),
      chemicalWash: roundRinggit(base.chemicalWash * (1 - tier.discountPercent / 100)),
    },
  }));

  const bulk = json.bulkTiers.map((tier): CassetteTier => {
    const percent = tier.discountPercent ?? 0;
    return {
      id: tier.id as CassetteTierId,
      min: tier.min,
      max: tier.max,
      pricing: tier.pricing as CassetteTierPricing,
      discountPercent: percent,
      rates: {
        servicing: roundRinggit(base.servicing * (1 - percent / 100)),
        chemicalWash: roundRinggit(base.chemicalWash * (1 - percent / 100)),
      },
    };
  });

  return [standard, ...percent, ...bulk];
}

export function cassetteTierForQuantity(
  units: number,
  capacityId: CassetteCapacityId = DEFAULT_CASSETTE_CAPACITY,
): CassetteTier {
  const count = Number.isFinite(units) ? Math.max(1, Math.floor(units)) : 1;
  const tiers = cassetteQuantityTiers(capacityId);
  return (
    tiers.find((tier) => count >= tier.min && (tier.max === null || count <= tier.max)) ??
    tiers[tiers.length - 1]
  );
}

export interface CassetteQuote {
  tier: CassetteTier;
  capacity: CassetteCapacity;
  units: number;
  perUnit: number | null;
  total: number | null;
  publishedBulkRate: boolean;
}

export function cassetteQuoteForUnits(
  units: number,
  service: CassetteServiceKey,
  capacityId: CassetteCapacityId = DEFAULT_CASSETTE_CAPACITY,
): CassetteQuote {
  const count = Math.max(1, Math.floor(Number.isFinite(units) ? units : 1));
  const tier = cassetteTierForQuantity(count, capacityId);
  const perUnit = tier.rates ? tier.rates[service] : null;
  return {
    tier,
    capacity:
      cassetteBulkCapacities.find((entry) => entry.id === capacityId) ?? cassetteBulkCapacities[0],
    units: count,
    perUnit,
    total: perUnit === null ? null : perUnit * count,
    publishedBulkRate: tier.rates !== null && tier.min >= CASSETTE_BULK_STARTS_AT,
  };
}

export interface CassetteLadderRow {
  id: CassetteTierId;
  min: number;
  max: number | null;
  pricing: CassetteTierPricing;
  discountPercent: number;
  byCapacity: { capacity: CassetteCapacity; rates: Record<CassetteServiceKey, number> | null }[];
}

/** The whole cassette ladder, band by band, in one structure. */
export function cassetteLadderByCapacity(): CassetteLadderRow[] {
  return cassetteQuantityTiers(DEFAULT_CASSETTE_CAPACITY).map((tier) => ({
    id: tier.id,
    min: tier.min,
    max: tier.max,
    pricing: tier.pricing,
    discountPercent: tier.discountPercent,
    byCapacity: cassetteBulkCapacities.map((capacity) => ({
      capacity,
      rates: cassetteQuantityTiers(capacity.id).find((entry) => entry.id === tier.id)?.rates ?? null,
    })),
  }));
}

/** The published fixed-rate tiers (20–49 and 50–99) plus the quotation tiers. */
export function cassettePublishedBulkTiers(
  capacityId: CassetteCapacityId = DEFAULT_CASSETTE_CAPACITY,
): CassetteTier[] {
  return cassetteQuantityTiers(capacityId).filter(
    (tier) => tier.min >= CASSETTE_BULK_STARTS_AT,
  );
}
