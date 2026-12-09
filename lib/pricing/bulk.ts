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
 *   20–49  fixed bulk rate
 *   50–99  fixed bulk rate
 *   100+   quotation only — never a published fixed price
 *
 * Bulk rates do not stack with the percentage discounts: once a job reaches 20
 * units the bulk rate replaces the discount entirely. The percentage tiers are
 * derived from the base rate (never typed by hand), and the fixed bulk rates are
 * the numbers the owner approved.
 */

export type BulkServiceKey = "servicing" | "chemicalWash";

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

export const bulkMeta = data.meta;

/** Standard published rates these tiers are calculated from. */
export const bulkBaseRates: Record<BulkServiceKey, number> = {
  servicing: data.base.servicing,
  chemicalWash: data.base.chemicalWash,
};

export const BULK_STARTS_AT: number = data.meta.bulkStartsAt;

const roundRinggit = (value: number) => Math.round(value);

function percentRate(base: number, discountPercent: number) {
  return roundRinggit(base * (1 - discountPercent / 100));
}

/** Every tier in order, standard first. */
export function quantityTiers(): QuantityTier[] {
  const standard: QuantityTier = {
    id: "standard",
    min: 1,
    max: data.percentTiers[0] ? data.percentTiers[0].min - 1 : null,
    pricing: "standard",
    discountPercent: 0,
    rates: { ...bulkBaseRates },
  };

  const percent = data.percentTiers.map((tier): QuantityTier => {
    const id: QuantityTierId = tier.discountPercent === 5 ? "discount-5" : "discount-10";
    return {
      id,
      min: tier.min,
      max: tier.max,
      pricing: "percent",
      discountPercent: tier.discountPercent,
      rates: {
        servicing: percentRate(bulkBaseRates.servicing, tier.discountPercent),
        chemicalWash: percentRate(bulkBaseRates.chemicalWash, tier.discountPercent),
      },
    };
  });

  const bulk = data.bulkTiers.map((tier): QuantityTier => {
    const fixed = tier.pricing === "fixed";
    return {
      id: tier.id as QuantityTierId,
      min: tier.min,
      max: tier.max ?? null,
      pricing: tier.pricing as TierPricing,
      discountPercent: 0,
      rates: fixed
        ? {
            servicing: Number(tier.servicing),
            chemicalWash: Number(tier.chemicalWash),
          }
        : null,
    };
  });

  return [standard, ...percent, ...bulk];
}

/** The tier a unit count falls into. Counts are whole units, minimum 1. */
export function tierForQuantity(units: number): QuantityTier {
  const count = Number.isFinite(units) ? Math.max(1, Math.floor(units)) : 1;
  const tiers = quantityTiers();
  return (
    tiers.find((tier) => count >= tier.min && (tier.max === null || count <= tier.max)) ??
    tiers[tiers.length - 1]
  );
}

export interface QuantityQuote {
  tier: QuantityTier;
  units: number;
  /** `null` when the tier is quotation-only. */
  perUnit: number | null;
  /** `null` when the tier is quotation-only. */
  total: number | null;
  /** True only for the 20–49 and 50–99 fixed bulk rates. */
  publishedBulkRate: boolean;
}

/** Per-unit and total for one service at a given unit count. */
export function quoteForUnits(units: number, service: BulkServiceKey): QuantityQuote {
  const count = Math.max(1, Math.floor(Number.isFinite(units) ? units : 1));
  const tier = tierForQuantity(count);
  const perUnit = tier.rates ? tier.rates[service] : null;
  return {
    tier,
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
export function publishedBulkTiers(): QuantityTier[] {
  return quantityTiers().filter((tier) => tier.min >= BULK_STARTS_AT);
}
