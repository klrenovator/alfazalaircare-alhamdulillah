import data from "./bulk.json";

/**
 * Quantity pricing for multi-unit jobs.
 *
 * Owner-approved rules, kept in one place so the landing page, the calculator,
 * the quotation form and the AI price file can never disagree:
 *
 *   1–4    standard rate, no discount
 *   5–9    5% off the standard rate
 *   10–19  10% off the standard rate
 *   20–49  fixed bulk rate (12.5% off the standard rate)
 *   50–99  fixed bulk rate (16.6667% off the standard rate)
 *   100+   quotation only — never a published fixed price
 *
 * The ladder runs on every approved wall-mounted capacity band, each one taking
 * the same percentage off *its own* standard rate: 1.0–1.5 HP (RM 120 / RM 160),
 * 2.0–2.5 HP (RM 140 / RM 210) and 3.0–3.5 HP (RM 170 / RM 250). The
 * 1.0–1.5 HP figures are the numbers the owner approved first and are pinned in
 * `bulk.json`; the other capacity bands are derived, never typed by hand.
 *
 * Bulk rates do not stack with the percentage discounts: once a job reaches 20
 * units the bulk rate replaces the discount entirely.
 *
 * Wall-mounted splits are not manufactured above 3.5 HP, so nothing above that
 * band is published anywhere on the site — those rows are absent from
 * `capacities` and blocked in `isNonExistentBand()` (lib/pricing/index.ts).
 */

export type BulkServiceKey = "servicing" | "chemicalWash";

export type BulkCapacityId = "w15" | "w25" | "w35";

export type QuantityTierId =
  | "standard"
  | "discount-5"
  | "discount-10"
  | "bulk-20"
  | "bulk-50"
  | "custom-100"
  | "corporate-200"
  | "enterprise-500";

export type TierPricing = "standard" | "percent" | "fixed" | "custom" | "corporate" | "enterprise";

export interface QuantityTier {
  id: QuantityTierId;
  min: number;
  /** `null` = no upper bound. */
  max: number | null;
  pricing: TierPricing;
  /** 5 or 10 on the percentage tiers, 0 everywhere else. */
  discountPercent: number;
  /** Per-unit rates, or `null` where the tier is quotation-only. */
  rates: Record<BulkServiceKey, number> | null;
}

export interface BulkCapacity {
  id: BulkCapacityId;
  /** Language-neutral, e.g. "2.0–2.5 HP". */
  label: string;
  servicing: number;
  chemicalWash: number;
}

type BulkJson = {
  meta: {
    title: string;
    source: string;
    approved: string;
    currency: string;
    bulkStartsAt: number;
    basis: string;
    rounding?: string;
    capacityExtension?: string;
  };
  capacities: { id: string; label: string; servicing: number; chemicalWash: number }[];
  base: { servicing: number; chemicalWash: number; reference: string };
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

const json = data as unknown as BulkJson;

export const bulkMeta = json.meta;

/** Every approved wall-mounted capacity band the ladder runs on. */
export const bulkCapacities: BulkCapacity[] = json.capacities.map((capacity) => ({
  id: capacity.id as BulkCapacityId,
  label: capacity.label,
  servicing: capacity.servicing,
  chemicalWash: capacity.chemicalWash,
}));

export const DEFAULT_CAPACITY: BulkCapacityId = "w15";

export function isCapacityId(value: unknown): value is BulkCapacityId {
  return bulkCapacities.some((capacity) => capacity.id === value);
}

export function capacityLabel(id: BulkCapacityId): string {
  return bulkCapacities.find((capacity) => capacity.id === id)?.label ?? "";
}

function capacityRates(id: BulkCapacityId): Record<BulkServiceKey, number> {
  const capacity = bulkCapacities.find((entry) => entry.id === id) ?? bulkCapacities[0];
  return { servicing: capacity.servicing, chemicalWash: capacity.chemicalWash };
}

/** Standard published rates the ladder starts from — the 1.0–1.5 HP band. */
export const bulkBaseRates: Record<BulkServiceKey, number> = {
  servicing: json.base.servicing,
  chemicalWash: json.base.chemicalWash,
};

export const BULK_STARTS_AT: number = json.meta.bulkStartsAt;

const roundRinggit = (value: number) => Math.round(value);

/** Same percentage off the band's own standard rate, rounded to the ringgit. */
function discountedRate(base: number, discountPercent: number) {
  return roundRinggit(base * (1 - discountPercent / 100));
}

/**
 * Every tier in order, standard first, for one capacity band.
 * Call with no argument for the 1.0–1.5 HP band.
 */
export function quantityTiers(capacityId: BulkCapacityId = DEFAULT_CAPACITY): QuantityTier[] {
  const base = capacityRates(capacityId);

  const standard: QuantityTier = {
    id: "standard",
    min: 1,
    max: json.percentTiers[0] ? json.percentTiers[0].min - 1 : null,
    pricing: "standard",
    discountPercent: 0,
    rates: { ...base },
  };

  const percent = json.percentTiers.map((tier): QuantityTier => {
    const id: QuantityTierId = tier.discountPercent === 5 ? "discount-5" : "discount-10";
    return {
      id,
      min: tier.min,
      max: tier.max,
      pricing: "percent",
      discountPercent: tier.discountPercent,
      rates: {
        servicing: discountedRate(base.servicing, tier.discountPercent),
        chemicalWash: discountedRate(base.chemicalWash, tier.discountPercent),
      },
    };
  });

  const bulk = json.bulkTiers.map((tier): QuantityTier => {
    const fixed = tier.pricing === "fixed";
    const pinned = tier.fixed?.[capacityId];
    return {
      id: tier.id as QuantityTierId,
      min: tier.min,
      max: tier.max ?? null,
      pricing: tier.pricing as TierPricing,
      discountPercent: 0,
      rates: fixed
        ? pinned
          ? { servicing: pinned.servicing, chemicalWash: pinned.chemicalWash }
          : {
              servicing: discountedRate(base.servicing, tier.discountPercent ?? 0),
              chemicalWash: discountedRate(base.chemicalWash, tier.discountPercent ?? 0),
            }
        : null,
    };
  });

  return [standard, ...percent, ...bulk];
}

/** The tier a unit count falls into. Counts are whole units, minimum 1. */
export function tierForQuantity(units: number, capacityId: BulkCapacityId = DEFAULT_CAPACITY): QuantityTier {
  const count = Number.isFinite(units) ? Math.max(1, Math.floor(units)) : 1;
  const tiers = quantityTiers(capacityId);
  return (
    tiers.find((tier) => count >= tier.min && (tier.max === null || count <= tier.max)) ??
    tiers[tiers.length - 1]
  );
}

export interface QuantityQuote {
  tier: QuantityTier;
  capacity: BulkCapacity;
  units: number;
  /** `null` when the tier is quotation-only. */
  perUnit: number | null;
  /** `null` when the tier is quotation-only. */
  total: number | null;
  /** True only for the 20–49 and 50–99 fixed bulk rates. */
  publishedBulkRate: boolean;
}

/** Per-unit and total for one service, one capacity band, at a unit count. */
export function quoteForUnits(
  units: number,
  service: BulkServiceKey,
  capacityId: BulkCapacityId = DEFAULT_CAPACITY,
): QuantityQuote {
  const count = Math.max(1, Math.floor(Number.isFinite(units) ? units : 1));
  const tier = tierForQuantity(count, capacityId);
  const perUnit = tier.rates ? tier.rates[service] : null;
  return {
    tier,
    capacity: bulkCapacities.find((entry) => entry.id === capacityId) ?? bulkCapacities[0],
    units: count,
    perUnit,
    total: perUnit === null ? null : perUnit * count,
    publishedBulkRate: tier.pricing === "fixed",
  };
}

/** Human unit range for a tier, e.g. "20–49 units" or "500+ units". */
export function tierRangeLabel(tier: QuantityTier, unitWord = "units"): string {
  if (tier.max === null) return `${tier.min}+ ${unitWord}`;
  if (tier.min === tier.max) return `${tier.min} ${unitWord}`;
  return `${tier.min}–${tier.max} ${unitWord}`;
}

/** The five bulk cards on the landing page: two fixed, three quotation-only. */
export function publishedBulkTiers(capacityId: BulkCapacityId = DEFAULT_CAPACITY): QuantityTier[] {
  return quantityTiers(capacityId).filter((tier) => tier.min >= BULK_STARTS_AT);
}

/** One ladder row with the rate for every capacity band — used by the page tables. */
export interface LadderRow {
  id: QuantityTierId;
  min: number;
  max: number | null;
  pricing: TierPricing;
  discountPercent: number;
  /** Per capacity band, or `null` when the row is quotation-only. */
  byCapacity: { capacity: BulkCapacity; rates: Record<BulkServiceKey, number> | null }[];
}

/** The whole ladder, band by band, in one structure. */
export function ladderByCapacity(): LadderRow[] {
  return quantityTiers(DEFAULT_CAPACITY).map((tier) => ({
    id: tier.id,
    min: tier.min,
    max: tier.max,
    pricing: tier.pricing,
    discountPercent: tier.discountPercent,
    byCapacity: bulkCapacities.map((capacity) => ({
      capacity,
      rates: quantityTiers(capacity.id).find((entry) => entry.id === tier.id)?.rates ?? null,
    })),
  }));
}
