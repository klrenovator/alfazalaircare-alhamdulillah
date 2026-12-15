import {
  bulkCapacities,
  quantityTiers,
  type BulkCapacityId,
  type BulkServiceKey,
  type QuantityTierId,
} from "./bulk";
import {
  cassetteBulkCapacities,
  cassetteQuantityTiers,
  type CassetteCapacityId,
} from "./bulk-cassette";

/**
 * Mixed-fleet pricing: one job, more than one kind of unit.
 *
 * The rule the market, and our own pages, already follow:
 *
 *   · the *quantity band* is set by the combined count, because one
 *     mobilisation services the whole job — that is what volume saves;
 *   · the *rate* for each type still comes from its own ladder, so a cassette
 *     is never quoted at a wall rate and the two are never averaged;
 *   · from 100 units neither ladder publishes a figure, so a mixed job that
 *     crosses that line returns a written quotation rather than an invented
 *     total.
 *
 * This module is the only place that arithmetic lives. The calculator, the
 * worked examples on the page and `.qa/mixed-pricing.mjs` all read it (or
 * recompute the same rule from the JSON ladders to check it).
 */

export type MixedSystem = "wall" | "cassette";

export interface MixedLineInput {
  system: MixedSystem;
  /** `w15`…`w35` for wall, `c15`…`c50` for cassette (five bands). */
  capacityId: string;
  units: number;
}

export interface MixedLine {
  system: MixedSystem;
  capacityLabel: string;
  units: number;
  /** `null` when the band is quotation-only. */
  perUnit: number | null;
  /** `null` when the band is quotation-only. */
  subtotal: number | null;
}

export interface MixedQuote {
  service: BulkServiceKey;
  totalUnits: number;
  tier: { id: QuantityTierId; min: number; max: number | null };
  lines: MixedLine[];
  /** `null` when any line is quotation-only — we never publish a partial total. */
  total: number | null;
  quotationOnly: boolean;
}

const count = (value: number) => (Number.isFinite(value) ? Math.max(0, Math.floor(value)) : 0);

function wallLabel(capacityId: string): string {
  return bulkCapacities.find((capacity) => capacity.id === capacityId)?.label ?? "";
}

function cassetteLabel(capacityId: string): string {
  return cassetteBulkCapacities.find((capacity) => capacity.id === capacityId)?.label ?? "";
}

function rateFor(line: MixedLineInput, tierId: QuantityTierId, service: BulkServiceKey) {
  if (line.system === "cassette") {
    return (
      cassetteQuantityTiers(line.capacityId as CassetteCapacityId).find((tier) => tier.id === tierId)
        ?.rates?.[service] ?? null
    );
  }
  return (
    quantityTiers(line.capacityId as BulkCapacityId).find((tier) => tier.id === tierId)?.rates?.[
      service
    ] ?? null
  );
}

export function mixedFleetQuote(input: {
  lines: MixedLineInput[];
  service: BulkServiceKey;
}): MixedQuote {
  const counted = input.lines
    .map((line) => ({ ...line, units: count(line.units) }))
    .filter((line) => line.units > 0);

  const totalUnits = counted.reduce((sum, line) => sum + line.units, 0);

  // Tier boundaries are identical on both ladders, so one lookup is enough.
  const tiers = quantityTiers();
  const tier =
    tiers.find(
      (entry) => totalUnits >= entry.min && (entry.max === null || totalUnits <= entry.max),
    ) ?? tiers[0];

  const lines: MixedLine[] = counted.map((line) => {
    const perUnit = rateFor(line, tier.id, input.service);
    return {
      system: line.system,
      capacityLabel:
        line.system === "cassette" ? cassetteLabel(line.capacityId) : wallLabel(line.capacityId),
      units: line.units,
      perUnit,
      subtotal: perUnit === null ? null : perUnit * line.units,
    };
  });

  const quotationOnly = lines.some((line) => line.perUnit === null);
  const total = quotationOnly
    ? null
    : lines.reduce((sum, line) => sum + (line.subtotal ?? 0), 0);

  return {
    service: input.service,
    totalUnits,
    tier: { id: tier.id, min: tier.min, max: tier.max },
    lines,
    total,
    quotationOnly,
  };
}

/** "20–49 units" / "500+ units", for the tier line above the result. */
export function mixedTierLabel(quote: MixedQuote, unitWord = "units"): string {
  const { min, max } = quote.tier;
  if (max === null) return `${min}+ ${unitWord}`;
  if (min === max) return `${min} ${unitWord}`;
  return `${min}–${max} ${unitWord}`;
}
