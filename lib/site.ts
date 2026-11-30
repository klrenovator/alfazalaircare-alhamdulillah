/**
 * Central business configuration.
 *
 * ── BEFORE YOU LAUNCH ──────────────────────────────────────────────────────
 * This is the single source of truth for every phone number, e-mail address
 * and URL on the site. Update the values below and the whole website
 * (header, footer, buttons, WhatsApp deep links, JSON-LD and sitemap) follows.
 * ──────────────────────────────────────────────────────────────────────────
 */

export const siteConfig = {
  name: "Al Fazal Air Care",
  shortName: "Al Fazal",
  tagline: "Klang Valley's air-cond care specialists",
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
  phoneDisplay: "+60 12-345 6789",
  /** E.164 format, used for tel: links and schema.org. */
  phone: "+60123456789",
  /** Digits only, used for wa.me deep links. */
  whatsapp: "60123456789",
  email: "hello@alfazalaircare.com",
  /**
   * Where data-protection (PDPA) enquiries are routed. Safe to publish —
   * a role address is preferable to a personal one. Falls back to `email`.
   */
  privacyEmail: "privacy@alfazalaircare.com",

  // ── Location & hours ─────────────────────────────────────────────────────
  address: {
    locality: "Kuala Lumpur",
    region: "Kuala Lumpur",
    country: "MY",
    countryName: "Malaysia",
  },
  /** Areas served, used by the LocalBusiness schema and footer. */
  mapCenter: { latitude: 3.139, longitude: 101.6869 }, // Kuala Lumpur
  openingHours: [
    {
      days: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      label: "Mon – Sat",
      opens: "09:00",
      closes: "19:00",
    },
    {
      days: ["Sunday"],
      label: "Sunday",
      opens: "10:00",
      closes: "17:00",
    },
  ],
  hoursNote: "WhatsApp messages outside these hours are answered first thing next morning.",
  responseNote: "Typical WhatsApp reply: within 15 minutes during working hours.",

  // ── Trust / commerce ─────────────────────────────────────────────────────
  currency: "MYR",
  priceRange: "$$",
  warranties: {
    workmanship: "12-month workmanship warranty",
  },
  socials: {
    facebook: "", // e.g. "https://facebook.com/alfazalaircare"
    instagram: "", // e.g. "https://instagram.com/alfazalaircare"
    tiktok: "",
  },
} as const;

export const siteUrl = siteConfig.url;

export const telLink = `tel:${siteConfig.phone}`;

export const DEFAULT_WHATSAPP_MESSAGE =
  "Hi Al Fazal Air Care, I'd like a free quotation for air-cond service. My area is:";

/** Build a wa.me deep link with an optional pre-filled message. */
export function whatsappLink(message: string = DEFAULT_WHATSAPP_MESSAGE): string {
  return `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const quoteMessage =
  "Hi Al Fazal Air Care, I'd like to book a free site inspection and quotation. Here are my details:";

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
    blurb: "Same-day visits across the city, subject to slot availability.",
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
