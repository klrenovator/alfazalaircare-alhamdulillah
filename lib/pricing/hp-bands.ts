import { hasApprovedPrice, publicRows, type PriceRow } from "@/lib/pricing";
import { quantityTiers, type BulkCapacityId, type QuantityTier } from "@/lib/pricing/bulk";

/**
 * Capacity (HP) pages: one band, every service, priced from that band's own
 * approved rows.
 *
 * The band is a *price* unit in the owner's sheet, so a page for a band prints
 * exactly the rows that carry it. Where a row covers a wider range than the
 * page's band — cassette dismantling is sold at 1.0–2.5 HP, for instance — the
 * row is still shown, with its own specification, because that is the figure a
 * customer in this band will actually be charged. It is never re-labelled to
 * look like a band price.
 */
export type HpSystem = "wall" | "cassette";

export interface HpBand {
  /** URL segment, e.g. "1-0-1-5-hp". Language-neutral. */
  id: string;
  system: HpSystem;
  /** The band exactly as the sheet writes it. */
  label: string;
  /** Wall only: the equivalent capacity in the approved bulk ladder. */
  bulkCapacity?: BulkCapacityId;
}

export const hpBands: Record<HpSystem, HpBand[]> = {
  wall: [
    { id: "1-0-1-5-hp", system: "wall", label: "1.0–1.5 HP", bulkCapacity: "w15" },
    { id: "2-0-2-5-hp", system: "wall", label: "2.0–2.5 HP", bulkCapacity: "w25" },
    { id: "3-0-3-5-hp", system: "wall", label: "3.0–3.5 HP", bulkCapacity: "w35" },
  ],
  cassette: [
    { id: "1-0-1-5-hp", system: "cassette", label: "1.0–1.5 HP" },
    { id: "2-0-2-5-hp", system: "cassette", label: "2.0–2.5 HP" },
    { id: "3-0-3-5-hp", system: "cassette", label: "3.0–3.5 HP" },
    { id: "4-0-6-0-hp", system: "cassette", label: "4.0–6.0 HP" },
  ],
};

/** The order a price table is read in: the visit, then the hardware work. */
const categoryOrder = [
  "Normal Servicing",
  "Chemical Wash",
  "Chemical Overhaul",
  "New Installation",
  "Dismantling",
  "Relocation",
];

/**
 * The first HP range in a string, so a sheet row ("1.0–1.5") and a band label
 * ("1.0–1.5 HP") both parse to the same pair.
 */
function parseBand(value: string): [number, number] | null {
  const match = value.match(/(\d+(?:\.\d+)?)\s*[\u2013-]\s*(\d+(?:\.\d+)?)/);
  if (!match) return null;
  return [Number(match[1]), Number(match[2])];
}

/** True when two HP ranges share any capacity at all. */
function overlaps(a: [number, number], b: [number, number]): boolean {
  return a[0] <= b[1] && b[0] <= a[1];
}

/** Every approved row for this system whose capacity falls inside the band. */
export function rowsForBand(system: HpSystem, label: string): PriceRow[] {
  const band = parseBand(label);
  if (!band) return [];
  return publicRows
    .filter((row) => {
      if (row.unitType !== system || !row.hp || !hasApprovedPrice(row)) return false;
      const rowBand = parseBand(row.hp);
      return rowBand ? overlaps(band, rowBand) : false;
    })
    .sort((a, b) => {
      const order = categoryOrder.indexOf(a.category) - categoryOrder.indexOf(b.category);
      return order !== 0 ? order : a.priceFrom - b.priceFrom;
    });
}

export function bandById(system: HpSystem, id: string): HpBand | undefined {
  return hpBands[system].find((band) => band.id === id);
}

/** The band's row in the approved bulk ladder, or null when it has none. */
export function bandBulkTiers(band: HpBand): QuantityTier[] | null {
  if (!band.bulkCapacity) return null;
  return quantityTiers(band.bulkCapacity);
}
