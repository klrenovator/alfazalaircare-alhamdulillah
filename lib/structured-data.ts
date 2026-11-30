import { services } from "@/lib/data/services";
import { faqs } from "@/lib/data/faqs";
import { flatCoverageAreas, siteConfig, siteUrl } from "@/lib/site";

const organizationId = `${siteUrl}/#organization`;
const websiteId = `${siteUrl}/#website`;
const businessId = `${siteUrl}/#localbusiness`;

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
    telephone: siteConfig.phone,
    sameAs: Object.values(siteConfig.socials).filter(Boolean),
  };
}

export function getWebsiteSchema() {
  return {
    "@type": "WebSite",
    "@id": websiteId,
    url: siteUrl,
    name: siteConfig.name,
    description: siteConfig.description,
    inLanguage: "en-MY",
    publisher: { "@id": organizationId },
  };
}

export function getLocalBusinessSchema() {
  return {
    "@type": "HVACBusiness",
    "@id": businessId,
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteUrl,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    image: `${siteUrl}/images/team-van.jpg`,
    logo: `${siteUrl}/icon.svg`,
    priceRange: siteConfig.priceRange,
    currenciesAccepted: "MYR",
    paymentAccepted: "Cash, Bank Transfer, DuitNow QR",
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.address.locality,
      addressRegion: siteConfig.address.region,
      addressCountry: siteConfig.address.country,
    },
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
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Air-cond services",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.name,
          description: service.summary,
          url: `${siteUrl}/services/${service.slug}`,
        },
      })),
    },
    sameAs: Object.values(siteConfig.socials).filter(Boolean),
  };
}

export function getFaqSchema(items: { question: string; answer: string }[] = faqs) {
  return {
    "@type": "FAQPage",
    "@id": `${siteUrl}/faq#faq`,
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

/** Wrap any number of schema nodes in a single @graph document. */
export function graph(nodes: object[]) {
  return {
    "@context": "https://schema.org",
    "@graph": nodes,
  };
}
