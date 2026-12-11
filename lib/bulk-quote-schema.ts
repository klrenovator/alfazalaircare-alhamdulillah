import { z } from "zod";
import {
  bulkAcTypes,
  bulkFrequencies,
  bulkPropertyTypes,
  bulkServiceTypes,
  bulkUnitBands,
} from "@/lib/bulk-quote-options";

/**
 * Validation for the bulk quotation form — server only.
 *
 * The value lists and the response shape live in `lib/bulk-quote-options.ts`;
 * client components import from there. Importing values from *this* module is
 * what used to put zod in the browser bundle.
 */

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
