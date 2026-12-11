/**
 * Quote-form values and response shapes — deliberately zod-free.
 *
 * Why this file exists
 * ────────────────────
 * `lib/quote-schema.ts` builds a zod schema, and the quote form needs the
 * *lists* of accepted values (to render the `<select>`s) plus the API response
 * type. Importing those from the schema module dragged the whole zod runtime
 * into the browser bundle on every page — about 190 KB of JavaScript to
 * validate eight fields that the server validates again anyway.
 *
 * So: values and response shapes live here (no imports), the schema lives next
 * door and imports from here, and client components import only this file.
 * `QuoteInput` stays in the schema module because it is derived from zod —
 * type-only imports are erased at build time, so they cost nothing.
 *
 * The canonical list is `serviceValues` (a const tuple, which is what `z.enum`
 * needs). The `…Options` arrays the form maps over are derived from it, so a
 * value cannot be offered in a `<select>` and then rejected by the server.
 */

/**
 * Accepted service values. Labels live in `lib/i18n/form-options.ts` because
 * they are translated for every locale.
 */
export const serviceValues = [
  "chemical-wash",
  "normal-service",
  "chemical-overhaul",
  "installation",
  "repair",
  "gas-top-up",
  "maintenance-plan",
  "not-sure",
] as const;

export const propertyTypeValues = ["residential", "commercial"] as const;

export const serviceOptions = serviceValues.map((value) => ({ value }));
export const propertyTypeOptions = propertyTypeValues.map((value) => ({ value }));

export interface QuoteFieldErrors {
  [field: string]: string;
}

export interface QuoteApiResponse {
  ok: boolean;
  message: string;
  reference?: string;
  fieldErrors?: QuoteFieldErrors;
  emailed?: boolean;
}
