import { z } from "zod";
import { propertyTypeValues, serviceValues } from "@/lib/quote-options";

/**
 * Shared quote-request validation schema — server only.
 *
 * This module must never be imported by a client component for its *values*:
 * that is what put the zod runtime in the browser bundle. The value lists and
 * the response shape live in `lib/quote-options.ts`; client components import
 * from there, and take `QuoteInput` from here as a `import type` (erased at
 * build time).
 */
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
  service: z.enum(serviceValues, {
    message: "Please choose the service you need.",
  }),
  propertyType: z.enum(propertyTypeValues, {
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
