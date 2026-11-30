import { z } from "zod";

/**
 * Shared quote-request validation schema.
 *
 * Import the *type* in client components (`import type { QuoteInput }`) so the
 * zod runtime never ships to the browser — the form is validated again on the
 * server where it matters.
 */
export const serviceOptions = [
  { value: "chemical-wash", label: "Chemical wash" },
  { value: "normal-service", label: "Normal service" },
  { value: "installation", label: "Installation / relocation" },
  { value: "repair", label: "Repair & troubleshooting" },
  { value: "gas-top-up", label: "Gas top-up / piping" },
  { value: "maintenance-plan", label: "Maintenance plan (business)" },
  { value: "other", label: "Not sure — please advise" },
] as const;

export const propertyTypeOptions = [
  { value: "residential", label: "Home / residential" },
  { value: "commercial", label: "Shop, office or commercial" },
] as const;

const phoneRegex = /^\+?[0-9][0-9\s()-]{7,19}$/;

export const quoteSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(80, "That name is a little too long."),
  phone: z
    .string()
    .trim()
    .regex(phoneRegex, "Enter a valid phone number, e.g. 012-345 6789."),
  email: z
    .union([z.literal(""), z.email("Enter a valid e-mail address.")])
    .optional(),
  service: z.enum(
    [
      "chemical-wash",
      "normal-service",
      "installation",
      "repair",
      "gas-top-up",
      "maintenance-plan",
      "other",
    ],
    { message: "Please choose the service you need." },
  ),
  propertyType: z.enum(["residential", "commercial"], {
    message: "Please choose a property type.",
  }),
  area: z
    .string()
    .trim()
    .min(2, "Which area are you in?")
    .max(80, "Please keep the area name short."),
  message: z
    .string()
    .trim()
    .max(1200, "Please keep it under 1,200 characters.")
    .optional(),
  consent: z
    .boolean()
    .refine((value) => value, "Please agree to be contacted about your enquiry."),
  /**
   * Honeypot — real visitors never see or fill this. The route accepts and
   * silently discards submissions where it is populated.
   */
  website: z.string().max(200).optional(),
});

export type QuoteInput = z.infer<typeof quoteSchema>;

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
