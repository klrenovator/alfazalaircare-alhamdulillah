import { services } from "@/lib/content";
import {
  flatCoverageAreas,
  mapsLink,
  profileLinks,
  phoneIsPlaceholder,
  siteConfig,
  siteUrl,
} from "@/lib/site";
import type { Faq } from "@/lib/content/types";
import { localeMeta, type Locale } from "@/lib/i18n/config";
import { href } from "@/lib/i18n/routes";
import { heroImage } from "@/components/media/illustration";

const organizationId = `${siteUrl}/#organization`;
const websiteId = `${siteUrl}/#website`;
const businessId = `${siteUrl}/#localbusiness`;

/*
 * Schema policy (see docs/phase-2-seo-architecture.md §6.2):
 *  • Organization / WebSite / HVACBusiness on every page.
 *  • Service + areaServed on service pages, BreadcrumbList on all inner pages.
 *  • FAQPage only where the questions are genuinely visible on the page.
 *  • NO AggregateRating and NO Review markup until the owner supplies real,
 *    verifiable reviews. Sample or invented reviews would breach Google's
 *    structured-data policy and destroy trust.
 */

const localizedDescriptions: Record<Locale, string> = {
  en: "Air-cond servicing, chemical wash, repair, gas top-up and installation across Kuala Lumpur and Selangor.",
  ms: "Servis aircond, cuci kimia, pembaikan, tambah gas dan pemasangan di seluruh Kuala Lumpur dan Selangor.",
  zh: "吉隆坡与雪兰莪的空调保养、化学清洗、维修、充注冷媒与安装服务。",
};

export function getOrganizationSchema() {
  return {
    "@type": "Organization",
    "@id": organizationId,
    name: siteConfig.name,
    url: siteUrl,
    logo: {
      "@type": "ImageObject",
      url: `${siteUrl}/icon.svg`,
      width: 512,
      height: 512,
    },
    email: siteConfig.email,
    // Published once `siteConfig.phone` stops being the scaffold placeholder (lib/site.ts).
    ...(phoneIsPlaceholder ? {} : { telephone: siteConfig.phone }),
    /*
     * One contact point covering the three channels the site actually offers.
     * Google and the answer engines read this before they read the footer, and
     * it is the only place in the markup that says we answer in three languages.
     */
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      ...(phoneIsPlaceholder ? {} : { telephone: siteConfig.phone }),
      email: siteConfig.email,
      availableLanguage: ["English", "Malay", "Chinese"],
      areaServed: "MY",
    },
    sameAs: profileLinks().map((link) => link.href),
  };
}

export function getWebsiteSchema(locale: Locale = "en") {
  return {
    "@type": "WebSite",
    "@id": `${websiteId}-${locale}`,
    url: locale === "en" ? siteUrl : `${siteUrl}/${locale}`,
    name: siteConfig.name,
    description: localizedDescriptions[locale],
    inLanguage: localeMeta[locale].htmlLang,
    publisher: { "@id": organizationId },
  };
}

export function getLocalBusinessSchema(locale: Locale = "en") {
  return {
    "@type": "HVACBusiness",
    "@id": businessId,
    name: siteConfig.name,
    description: localizedDescriptions[locale],
    url: siteUrl,
    ...(phoneIsPlaceholder ? {} : { telephone: siteConfig.phone }),
    email: siteConfig.email,
    // The hero photograph is the only image that actually shows the service
    // being performed, and it is already in the build for the LCP. The old
    // team-van.jpg was a leftover from the pre-rebuild site.
    image: `${siteUrl}${heroImage.src}`,
    logo: `${siteUrl}/icon.svg`,
    priceRange: siteConfig.priceRange,
    currenciesAccepted: "MYR",
    paymentAccepted: "Cash, Bank Transfer, DuitNow QR",
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.locality,
      addressRegion: siteConfig.address.region,
      addressCountry: siteConfig.address.country,
    },
    hasMap: mapsLink(),
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.mapCenter.latitude,
      longitude: siteConfig.mapCenter.longitude,
    },
    areaServed: flatCoverageAreas.map((area) => ({
      "@type": "City",
      name: area,
    })),
    openingHoursSpecification: siteConfig.openingHours.map((entry) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: entry.days,
      opens: entry.opens,
      closes: entry.closes,
    })),
    knowsLanguage: ["en-MY", "ms-MY", "zh-Hans-MY"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Air-cond services",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.name[locale],
          description: service.summary[locale],
          url: `${siteUrl}${href(locale, service.route)}`,
        },
      })),
    },
    // The brand is styled "ALFAZAL AIR CARE"; the listing says "Alfazal Aircare".
    // Naming both keeps the entity unambiguous instead of looking like two firms.
    alternateName: siteConfig.googleBusiness.name,
    sameAs: profileLinks().map((link) => link.href),
  };
}

/** Service page schema, tied to the business entity and the serving area. */
export function getServiceSchema({
  locale,
  name,
  description,
  path,
  serviceType,
  areas,
}: {
  locale: Locale;
  name: string;
  description: string;
  path: string;
  serviceType: string;
  /** Override the default KL + Selangor coverage, e.g. on a single area page. */
  areas?: string[];
}) {
  return {
    "@type": "Service",
    name,
    description,
    serviceType,
    url: `${siteUrl}${path}`,
    inLanguage: localeMeta[locale].htmlLang,
    provider: { "@id": businessId },
    areaServed: (areas ?? ["Kuala Lumpur", "Selangor"]).map((area) => ({
      "@type": "AdministrativeArea",
      name: area,
    })),
    audience: { "@type": "Audience", audienceType: "Residential and commercial air-cond owners" },
  };
}

/**
 * FAQPage schema for one page.
 *
 * `path` must be the page's own path. Every FAQPage node needs a unique `@id`
 * — if service and problem pages all reuse "#home-faq" they claim the same
 * entity and Google sees twenty pages asserting one ID, which is invalid.
 */
export function getFaqSchema(items: Faq[], path = "/") {
  const normalised = path === "/" ? "" : path.replace(/\/$/, "");
  return {
    "@type": "FAQPage",
    "@id": `${siteUrl}${normalised}/#faq`,
    mainEntity: items.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

/** Home page FAQ schema — unique to the root path. */
export const faqPageSchema = (items: Faq[], path = "/") => getFaqSchema(items, path);

export function getBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  };
}

export function getArticleSchema({
  locale,
  headline,
  description,
  path,
  datePublished,
  dateModified,
  image,
}: {
  locale: Locale;
  headline: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified?: string;
  /** Absolute URL of the post's photograph. */
  image?: string;
}) {
  return {
    "@type": "Article",
    headline,
    description,
    url: `${siteUrl}${path}`,
    inLanguage: localeMeta[locale].htmlLang,
    datePublished,
    dateModified: dateModified ?? datePublished,
    author: { "@id": organizationId },
    publisher: { "@id": organizationId },
    isPartOf: { "@id": `${websiteId}-${locale}` },
    ...(image ? { image: [image] } : {}),
  };
}

/**
 * Pricing page schema: one Service that owns an OfferCatalog of the published
 * starting prices. Prices are strings in the content ("RM 160"), so the number
 * is parsed here and the currency is fixed to MYR — never invent a figure.
 */
export function getPricingSchema({
  locale,
  path,
  offers,
}: {
  locale: Locale;
  path: string;
  /** `price` is the approved numeric figure from the master price list. */
  offers: { name: string; description: string; price: number; unit?: string }[];
}) {
  return {
    "@type": "Service",
    "@id": `${siteUrl}${path}#pricing`,
    name:
      locale === "en"
        ? "Air-cond servicing, installation and repair pricing"
        : locale === "ms"
          ? "Harga servis, pemasangan dan pembaikan aircond"
          : "空调保养、安装与维修价格",
    serviceType: "Air-cond servicing, installation and repair",
    url: `${siteUrl}${path}`,
    inLanguage: localeMeta[locale].htmlLang,
    provider: { "@id": businessId },
    areaServed: [
      { "@type": "AdministrativeArea", name: "Kuala Lumpur" },
      { "@type": "AdministrativeArea", name: "Selangor" },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: locale === "en" ? "Starting prices" : locale === "ms" ? "Harga permulaan" : "起始价格",
      itemListElement: offers.map((offer) => ({
        "@type": "Offer",
        name: offer.unit ? `${offer.name} — ${offer.unit}` : offer.name,
        description: offer.description,
        price: String(offer.price),
        priceCurrency: "MYR",
        availability: "https://schema.org/InStock",
        priceSpecification: {
          "@type": "PriceSpecification",
          price: String(offer.price),
          priceCurrency: "MYR",
          valueAddedTaxIncluded: true,
        },
        itemOffered: { "@type": "Service", name: offer.name },
      })),
    },
  };
}

/** Wrap any number of schema nodes in a single @graph document. */

export function graph(nodes: object[]) {
  return {
    "@context": "https://schema.org",
    "@graph": nodes,
  };
}
