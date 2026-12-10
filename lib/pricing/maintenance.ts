import { rowsInCategory } from "@/lib/pricing";

/**
 * The seven approved annual packages.
 *
 * Read straight out of the master dataset, so a change to the sheet changes
 * this table in the same commit. Nothing here is derived except the per-unit
 * arithmetic, which is labelled as arithmetic and not as a discount.
 */
export interface MaintenancePackage {
  name: string;
  /** Units covered per year, from the approved row's specification. */
  units: number;
  /** Approved annual price, RM. */
  annual: number;
  /** Annual price divided by the units it covers — arithmetic, not a promise. */
  perUnitYear: number;
  /** Home packages are the four cheap ones; office/commercial follow. */
  segment: "home" | "office" | "commercial";
}

const segmentOf = (name: string): MaintenancePackage["segment"] => {
  if (name.startsWith("Home")) return "home";
  if (name.startsWith("Office")) return "office";
  return "commercial";
};

export const maintenancePackages: MaintenancePackage[] = rowsInCategory("Maintenance Contracts", {
  approvedOnly: true,
}).map((row) => {
  const units = Number((row.specification.match(/\d+/) ?? ["0"])[0]);
  return {
    name: row.service,
    units,
    annual: row.priceFrom,
    perUnitYear: units > 0 ? row.priceFrom / units : row.priceFrom,
    segment: segmentOf(row.service),
  };
});

export const maintenancePackageNames = maintenancePackages.map((pkg) => pkg.name);
