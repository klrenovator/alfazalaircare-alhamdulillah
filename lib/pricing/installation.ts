import data from "./installation.json";

/**
 * Installation pricing, and the one rule that decides every quote built on it.
 *
 * The owner approved two separate discount ladders:
 *   · servicing  — bulk.json / bulk-cassette.json, fixed per-unit rates
 *   · installation — this file, a percentage off the installation charge
 *
 * They are never blended. A percentage off an installation charge and a fixed
 * per-unit servicing rate are different instruments, and stacking or averaging
 * them would publish a price nobody approved.
 *
 * The second rule is the one that matters commercially: the discount is applied
 * to **eligible installation charges only**. Materials, extra piping, wiring,
 * trunking, hacking, access equipment, dismantling, disposal and transport are
 * quoted separately, added after the discount, and never reduced by it.
 */

export type InstallationType = "wall" | "cassette";

export interface InstallationRate {
  id: string;
  type: InstallationType;
  band: string;
  price: number;
}

export interface InstallationTier {
  id: string;
  min: number;
  max: number | null;
  discountPercent: number;
}

export interface InstallationLine {
  rateId: string;
  quantity: number;
}

export interface QuotedLine {
  rateId: string;
  type: InstallationType;
  band: string;
  unitPrice: number;
  quantity: number;
  /** Installation charge for this line, before any discount. */
  amount: number;
}

export interface InstallationQuote {
  lines: QuotedLine[];
  /** Total number of eligible installation units in the project. */
  units: number;
  /** Installation charges before discount. */
  eligibleSubtotal: number;
  tier: InstallationTier;
  discountPercent: number;
  discountAmount: number;
  /** Installation charges after the discount. */
  discountedSubtotal: number;
  /** Separately quoted materials and work — never discounted. */
  additionalCharge: number;
  /** Discounted installation + additional charges. An estimate, not a quotation. */
  total: number;
}

// The JSON is the owner-approved source of truth; the casts name its shape.
export const installationRates = data.rates as InstallationRate[];
export const installationTiers = data.tiers as InstallationTier[];
export const installationMeta = data.meta;

/** Money is kept to two decimals because percentages produce fractions. */
export const round2 = (value: number): number => Math.round(value * 100) / 100;

export function findInstallationRate(rateId: string): InstallationRate | undefined {
  return installationRates.find((rate) => rate.id === rateId);
}

export function installationRatesFor(type: InstallationType): InstallationRate[] {
  return installationRates.filter((rate) => rate.type === type);
}

/**
 * The tier for a project is decided by the total number of eligible
 * installation units in it — wall-mounted and ceiling cassette counts together,
 * exactly as approved. The highest applicable tier replaces the lower one; tiers
 * are never stacked.
 */
export function installationTierFor(units: number): InstallationTier {
  const count = Number.isFinite(units) ? Math.max(0, Math.floor(units)) : 0;
  for (let i = installationTiers.length - 1; i >= 0; i -= 1) {
    const tier = installationTiers[i];
    if (count >= tier.min) return tier;
  }
  return installationTiers[0];
}

/**
 * Build a quote from the selected capacities and quantities.
 *
 * `additionalCharge` is whatever the customer's extra materials and work come
 * to. It is added after the discount and is deliberately not part of the
 * discounted base: 10% of the bill is not 10% of the installation.
 */
export function quoteInstallation({
  lines,
  additionalCharge = 0,
}: {
  lines: InstallationLine[];
  additionalCharge?: number;
}): InstallationQuote {
  const quoted: QuotedLine[] = [];

  for (const line of lines) {
    const rate = findInstallationRate(line.rateId);
    const quantity = Number.isFinite(line.quantity) ? Math.max(0, Math.floor(line.quantity)) : 0;
    if (!rate || quantity === 0) continue;
    quoted.push({
      rateId: rate.id,
      type: rate.type,
      band: rate.band,
      unitPrice: rate.price,
      quantity,
      amount: round2(rate.price * quantity),
    });
  }

  const units = quoted.reduce((sum, line) => sum + line.quantity, 0);
  const eligibleSubtotal = round2(quoted.reduce((sum, line) => sum + line.amount, 0));
  const tier = installationTierFor(units);
  const discountPercent = tier.discountPercent;
  const discountAmount = round2((eligibleSubtotal * discountPercent) / 100);
  const discountedSubtotal = round2(eligibleSubtotal - discountAmount);
  const extra = Number.isFinite(additionalCharge) ? Math.max(0, additionalCharge) : 0;

  return {
    lines: quoted,
    units,
    eligibleSubtotal,
    tier,
    discountPercent,
    discountAmount,
    discountedSubtotal,
    additionalCharge: round2(extra),
    total: round2(discountedSubtotal + extra),
  };
}

/** Format money the way the rest of the site does: RM 3,240. */
export function formatRM(value: number): string {
  return `RM ${round2(value).toLocaleString("en-MY", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;
}
