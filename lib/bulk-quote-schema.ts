import { z } from "zod";

/**
 * Validation for the bulk quotation form.
 *
 * The unit bands are the published bands — a request can only arrive inside one
 * of them, which keeps the quotation desk from receiving "about 150 or so" and
 * having to re-ask. Everything else mirrors the single-unit quote schema.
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

const phoneRegex = /^\+?[0-9][0-9\s()-]{7,19}$/;
const dateRegex = /^\d{4}-\d{2}-\d{2}$/;

export const bulkQuoteSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(80, "That name is a little too long."),
  company: z
    .string()
    .trim()
    .min(2, "Please enter the company or organisation.")
    .max(120, "Please keep the company name short."),
  phone: z
    .string()
    .trim()
    .regex(phoneRegex, "Enter a valid phone number, e.g. 012-345 6789."),
  whatsapp: z
    .union([z.literal(""), z.string().trim().regex(phoneRegex, "Enter a valid WhatsApp number.")])
    .optional(),
  email: z
    .union([z.literal(""), z.email("Enter a valid e-mail address.")])
    .optional(),
  location: z
    .string()
    .trim()
    .min(2, "Please tell us where the project is.")
    .max(160, "Please keep the location short."),
  propertyType: z.enum(bulkPropertyTypes, { message: "Please choose a property type." }),
  units: z.enum(bulkUnitBands, { message: "Please choose how many units are involved." }),
  serviceType: z.enum(bulkServiceTypes, { message: "Please choose the service you need." }),
  acType: z.enum(bulkAcTypes, { message: "Please choose the aircond type." }),
  hp: z.string().trim().max(80, "Please keep this short.").optional(),
  date: z
    .union([z.literal(""), z.string().trim().regex(dateRegex, "Please pick a valid date.")])
    .optional(),
  frequency: z.enum(bulkFrequencies, { message: "Please choose one-time or recurring." }),
  details: z
    .string()
    .trim()
    .max(2000, "Please keep it under 2,000 characters.")
    .optional(),
  consent: z
    .boolean()
    .refine((value) => value, "Please agree to be contacted about this enquiry."),
  /** Honeypot — real visitors never see or fill this. */
  website: z.string().max(200).optional(),
});

export type BulkQuoteInput = z.infer<typeof bulkQuoteSchema>;

export interface BulkQuoteApiResponse {
  ok: boolean;
  message: string;
  reference?: string;
  fieldErrors?: Record<string, string>;
  emailed?: boolean;
}
