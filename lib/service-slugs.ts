/**
 * Canonical service slugs. Kept dependency-free so they can be shared by the
 * data layer, the dynamic route and the quote-form validation schema.
 */
export const SERVICE_SLUGS = [
  "chemical-wash",
  "normal-service",
  "installation",
  "repair",
  "gas-top-up",
  "maintenance-plan",
] as const;

export type ServiceSlug = (typeof SERVICE_SLUGS)[number];
