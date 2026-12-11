/**
 * Bulk-quotation values and response shapes — deliberately zod-free.
 *
 * Same reason as `lib/quote-options.ts`: the bulk form needs these lists to
 * render its selects, and importing them from the schema module shipped the zod
 * runtime to the browser on every bundle. Values here, validation next door.
 */

/**
 * The unit bands are the published bands — a request can only arrive inside one
 * of them, which keeps the quotation desk from receiving "about 150 or so" and
 * having to re-ask. Everything else mirrors the single-unit quote form.
 */
export const bulkUnitBands = ["20-49", "50-99", "100-199", "200-499", "500+"] as const;

export const bulkPropertyTypes = [
  "condominium",
  "residential",
  "office",
  "commercial",
  "retail",
  "restaurant",
  "hotel",
  "factory",
  "school",
  "other",
] as const;

export const bulkServiceTypes = ["normal", "chemical", "both", "advice"] as const;
export const bulkAcTypes = ["wall", "cassette", "floor", "mixed", "unsure"] as const;
export const bulkFrequencies = ["one-time", "recurring"] as const;

export interface BulkQuoteApiResponse {
  ok: boolean;
  message: string;
  reference?: string;
  fieldErrors?: Record<string, string>;
  emailed?: boolean;
}
