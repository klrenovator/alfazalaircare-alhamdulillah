/**
 * Central business configuration.
 *
 * ── BEFORE YOU LAUNCH ──────────────────────────────────────────────────────
 * This is the single source of truth for every phone number, e-mail address
 * and URL on the site. Update the values below and the whole website
 * (header, footer, buttons, WhatsApp deep links, JSON-LD and sitemap) follows.
 * ──────────────────────────────────────────────────────────────────────────
 */

import type { Locale } from "@/lib/i18n/config";
import { href } from "@/lib/i18n/routes";

export const siteConfig = {
  name: "ALFAZAL AIR CARE",
  shortName: "ALFAZAL",
  tagline: "Klang Valley air-cond specialists",
  description:
    "Professional air-cond chemical wash, servicing, repair, installation and gas top-up for homes and businesses across the Klang Valley — Kuala Lumpur, Selangor, Cheras, Puchong, Shah Alam and more.",
  /**
   * Canonical production URL — no trailing slash.
   *
   * Production domain is the `www` host: the apex `alfazalaircare.com`
   * 308-redirects to it, and Vercel enables Deployment Protection on
   * *.vercel.app URLs (so they are not good canonicals).
   *
   * Set NEXT_PUBLIC_SITE_URL in Vercel to override without a code change.
   */
  url:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ??
    "https://www.alfazalaircare.com",
  locale: "en_MY",

  // ── Contact details ──────────────────────────────────────────────────────
  /** How the number is displayed on the page. */
  phoneDisplay: "+60 11-6983 9470",
  /** E.164 format, used for tel: links and schema.org. */
  phone: "+601169839470",
  /** Digits only, used for wa.me deep links. */
  whatsapp: "601169839470",
  email: "hello@alfazalaircare.com",
  /**
   * Where data-protection (PDPA) enquiries are routed. Safe to publish —
   * a role address is preferable to a personal one. Falls back to `email`.
   */
  privacyEmail: "privacy@alfazalaircare.com",

  // ── Location & hours ─────────────────────────────────────────────────────
  /**
   * Service base, exactly as the owner supplied it: neighbourhood, road, city,
   * country. There is no street number, building name, unit or postcode — none
   * is invented here, and `postalCode` is deliberately absent from the schema.
   */
  address: {
    street: "Mont Kiara, Jalan Kiara",
    locality: "Kuala Lumpur",
    region: "Kuala Lumpur",
    country: "MY",
    countryName: "Malaysia",
  },
  /** Areas served, used by the LocalBusiness schema and footer. */
  mapCenter: { latitude: 3.139, longitude: 101.6869 }, // Kuala Lumpur
  /**
   * Seven days, 9am–6pm — the owner's decision when the Google listing
   * (Mon–Sun 9am–6pm) disagreed with the site (Mon–Sat 9am–7pm). The listing
   * won, so every page, the schema and the e-mail replies now say the same
   * thing: open every day, closing at six.
   */
  openingHours: [
    {
      days: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      label: "Mon – Sun",
      opens: "09:00",
      closes: "18:00",
    },
  ],
  hoursNote: "Messages outside these hours are answered the next working morning.",
  responseNote: "Enquiries are answered during working hours, Mon–Sun 9am–6pm.",

  // ── Trust / commerce ─────────────────────────────────────────────────────
  currency: "MYR",
  priceRange: "$$",
  warranties: {
    workmanship: "one-month workmanship warranty",
  },
  /**
   * Google Business Profile — the listing this business actually owns, verified
   * on 30 December 2026 from its knowledge panel (kgmid /g/11p84024lc, CID
   * 2945458308060496298, category "Air conditioning repair service").
   *
   * `profileUrl` is the CID form of the Maps URL, which is the stable one: the
   * `share.google/...` short link expires, and a `q=` search URL is not a claim
   * to a specific listing. `reviewUrl` opens the same listing, where Google
   * shows its own "write a review" affordance — we do not fabricate one.
   *
   * The listing had no reviews at the time of writing, so no `aggregateRating`
   * is emitted anywhere. When reviews exist, `ratingValue` and `reviewCount`
   * get added here with the date they were read, and nowhere else.
   */
  googleBusiness: {
    /** The name on the listing. The site brand is styled differently — see alternateName. */
    name: "Alfazal Aircare",
    /** Knowledge graph id, used by Google to disambiguate the entity. */
    kgmid: "/g/11p84024lc",
    /** Customer id in decimal form. */
    cid: "2945458308060496298",
    profileUrl: "https://maps.google.com/?cid=2945458308060496298",
    category: "Air conditioning repair service",
  },
  /**
   * Public profiles. Each filled-in value appears in the footer, the contact
   * page, `sameAs` and /site-summary.json — one list, four readers.
   *
   * Facebook: the owner sent a `share/` short link, which redirects to a
   * people-URL. The numeric id is the stable part, so the redirect target is
   * what is stored here and not the short link.
   */
  /**
   * Analytics.
   *
   * The GA4 measurement ID is public by design — it ships in the page source of
   * every site that has one, and it grants nothing. It lives here rather than in
   * a Vercel environment variable so that the deployment cannot lose it, and so
   * that `NEXT_PUBLIC_GA_ID` stays free to override it per environment:
   *
   *   · Vercel production  → this ID is used;
   *   · preview deploys    → nothing loads, so test traffic never lands in the
   *                          property that reports the real business;
   *   · a laptop           → nothing loads unless .env.local sets the variable.
   *
   * The consent gate is unchanged: GA4 still waits for an explicit Accept.
   */
  analytics: {
    ga4MeasurementId: "G-R0RP1PH4X8",
  },
  socials: {
    facebook: "https://www.facebook.com/people/Alfazal-Aircare/61597885847966/",
    /**
     * Instagram: supplied with a `?cnvx=` share token on the end. The token is
     * per-share tracking, so it is stripped and only the canonical handle is
     * published. The profile itself is login-walled from a server, so the
     * handle is the owner's word, not a scrape.
     */
    instagram: "https://www.instagram.com/alfazalaircare/",
    tiktok: "",
  },
} as const;

export const siteUrl = siteConfig.url;

/**
 * Contact details are published only once the owner has confirmed them.
 *
 * The scaffold shipped with a placeholder mobile number. Publishing it would
 * send every "Call us" and "WhatsApp" tap to a stranger, so while the value in
 * `siteConfig.phone` is still the placeholder, every contact link and button
 * points at the enquiry form instead, the number is not printed anywhere, and
 * `telephone` is omitted from the structured data.
 *
 * The owner confirmed +60 11-6983 9470 on 30 November 2026, so the guard below
 * is now open: every call, WhatsApp and schema.org field renders. The check is
 * deliberately kept — if this config is ever re-scaffolded, a placeholder can
 * never reach production by accident.
 */
const PLACEHOLDER_PHONE_DIGITS = "60123456789";

export const phoneIsPlaceholder =
  siteConfig.phone.replace(/\D/g, "") === PLACEHOLDER_PHONE_DIGITS;

/** Display number, or an empty string while it is still unconfirmed. */
export const publishedPhone = phoneIsPlaceholder ? "" : siteConfig.phoneDisplay;

/**
 * Where the contact page lives for a locale.
 *
 * The fallbacks below have to be localised: while the phone number is still a
 * placeholder every "call" and "WhatsApp" button points at the enquiry form,
 * and a Malay or Chinese reader should land on the contact page in their own
 * language, not on the English one.
 */
export function contactHref(locale: Locale = "en"): string {
  return href(locale, "contact");
}

/** Country name in the reader's language — the only word in the address that translates. */
const countryByLocale: Record<Locale, string> = {
  en: "Malaysia",
  ms: "Malaysia",
  zh: "马来西亚",
};

/**
 * The full address on one line — footer, contact page, FAQ, llms.txt.
 *
 * The street, neighbourhood and city stay in Latin script in every language;
 * only the country is written in the reader's own words, matching how the rest
 * of the site treats place names.
 */
export function addressLine(locale: Locale = "en"): string {
  const { street, locality } = siteConfig.address;
  return `${street}, ${locality}, ${countryByLocale[locale]}`;
}

/**
 * Google Maps search for the address. No API key, no embed, no tracking pixel —
 * the link simply opens whatever maps app the visitor already has.
 */
export function mapsLink(): string {
  // The verified listing beats a search for the address: `hasMap` should point
  // at the place a customer can read, call and review, not at a query.
  if (siteConfig.googleBusiness.profileUrl) return siteConfig.googleBusiness.profileUrl;
  const { street, locality, countryName } = siteConfig.address;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${street}, ${locality}, ${countryName}`,
  )}`;
}

/**
 * Every public profile a visitor can check us on, in one list.
 *
 * Google is always present; the social networks appear the moment their URL is
 * filled in `socials`, so adding Facebook or TikTok later is one line here and
 * nothing in the components changes. Used by the footer, the contact page and
 * the `sameAs` array in the structured data — the same list, so the site cannot
 * claim a profile it does not link to.
 */
export type ProfileKey = "google" | "facebook" | "instagram" | "tiktok";

export interface ProfileLink {
  key: ProfileKey;
  href: string;
  /** Brand name, not translated. */
  label: string;
}

export function profileLinks(): ProfileLink[] {
  const links: ProfileLink[] = [
    { key: "google", href: siteConfig.googleBusiness.profileUrl, label: "Google" },
  ];
  const { facebook, instagram, tiktok } = siteConfig.socials;
  if (facebook) links.push({ key: "facebook", href: facebook, label: "Facebook" });
  if (instagram) links.push({ key: "instagram", href: instagram, label: "Instagram" });
  if (tiktok) links.push({ key: "tiktok", href: tiktok, label: "TikTok" });
  return links;
}

/** Where a "call" button should go: the dialler, or the enquiry form. */
export function callHref(locale: Locale = "en"): string {
  return phoneIsPlaceholder ? contactHref(locale) : `tel:${siteConfig.phone}`;
}

/**
 * Default subject for a plain "Email us" click. Page-specific subjects come
 * from the dictionary (`email.service`, `email.problem`, …) so the owner can
 * triage the inbox without opening the mail.
 */
export const EMAIL_DEFAULT_SUBJECT = "Website enquiry — ALFAZAL AIR CARE";

/**
 * Build a `mailto:` link with a pre-filled subject (and optional body).
 *
 * `URLSearchParams` encodes spaces as `+`, which several mail clients show
 * literally in a subject line, so they are re-encoded as `%20`. Line breaks in
 * the body are already percent-encoded by the same call.
 */
export function mailtoLink(
  subject: string = EMAIL_DEFAULT_SUBJECT,
  body?: string,
  email: string = siteConfig.email,
): string {
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const query = params.toString().replace(/\+/g, "%20");
  return query ? `mailto:${email}?${query}` : `mailto:${email}`;
}

export const DEFAULT_WHATSAPP_MESSAGE =
  "Hi ALFAZAL AIR CARE, I'd like a free quotation for air-cond service. My area is:";

/** Build a wa.me deep link, or fall back to the enquiry form while unconfirmed. */
export function whatsappLink(
  message: string = DEFAULT_WHATSAPP_MESSAGE,
  locale: Locale = "en",
): string {
  if (phoneIsPlaceholder) return contactHref(locale);
  return `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;
}

/** Kept for existing imports; follows the same rule as `callHref`. */
export const telLink = callHref;

export const quoteMessage =
  "Hi ALFAZAL AIR CARE, I'd like a quotation for air-cond service. Here are my details:";

/** Primary navigation shared by the header, footer and mobile menu. */
export const navLinks = [
  { label: "Services", href: "/services" },
  { label: "Why us", href: "/about" },
  { label: "Service areas", href: "/service-areas" },
  { label: "FAQs", href: "/faq" },
  { label: "Contact", href: "/contact" },
] as const;

/** Service areas grouped for display and local SEO. */
export const coverageGroups = [
  {
    name: "Kuala Lumpur",
    blurb: "Booked visits across the city, with the date confirmed before we set out.",
    areas: [
      "Bangsar",
      "Cheras",
      "Ampang",
      "Setapak",
      "Wangsa Maju",
      "Kepong",
      "Mont Kiara",
      "Sri Petaling",
      "Bukit Jalil",
      "Desa Petaling",
      "Taman Melawati",
      "KL City Centre",
    ],
  },
  {
    name: "Selangor",
    blurb: "Our home turf — wide daily coverage from Shah Alam to Kajang.",
    areas: [
      "Petaling Jaya",
      "Subang Jaya",
      "Puchong",
      "Shah Alam",
      "Klang",
      "Cheras Selatan",
      "Kajang",
      "Bangi",
      "Seri Kembangan",
      "Cyberjaya",
      "Putrajaya",
      "Semenyih",
      "Rawang",
      "Kota Damansara",
    ],
  },
] as const;

export const flatCoverageAreas: string[] = coverageGroups.flatMap((group) => [
  ...group.areas,
]);
