import { problems, publishedAreas, services } from "@/lib/content";
import { publishedBrands } from "@/lib/content/brands";
import { areaFaqs } from "@/lib/content/areas";
import { categories, posts } from "@/lib/content/blog";
import {
  areaServiceCopy,
  areaServiceHref,
  areaServicePairs,
} from "@/lib/content/area-services";
import {
  brandErrorCodePages,
  brandErrorCodesHref,
} from "@/lib/content/brand-error-codes";
import {
  brandServiceCopy,
  brandServiceHref,
  brandServicePairs,
} from "@/lib/content/brand-services";
import { brandAreaCopy, brandAreaHref, brandAreaPairs } from "@/lib/content/brand-areas";
import {
  subLocationCopy,
  subLocationHref,
  subLocationPairs,
} from "@/lib/content/sub-locations";
import {
  installationVariantCopy,
  installationVariantHref,
  installationVariants,
} from "@/lib/content/installation-variants";
import { locales, type Locale } from "@/lib/i18n/config";
import { blogCategoryHref, href } from "@/lib/i18n/routes";
import { siteConfig, siteUrl } from "@/lib/site";
import type { Faq } from "@/lib/content/types";

/**
 * The answer surface — one module every machine file reads.
 *
 * `llms-full.txt`, `aeo-faq.txt`, `site-summary.json` and `openapi.json` are
 * all generated from here so a fact cannot appear in one file and be missing
 * from another. Nothing in this module is typed by hand: it reads the same
 * content registries the pages render, so if a page says a thing, the answer
 * surface says the same thing, and if a page does not exist, neither does its
 * entry.
 */

export interface AeoEntry {
  /** Absolute production URL. */
  url: string;
  /** Page path after the locale prefix, used for de-duplication. */
  path: string;
  headline: string;
  summary: string;
  /** Short factual bullets: what is included, what is not. */
  facts: string[];
  faqs: Faq[];
}

function absolute(path: string): string {
  return `${siteUrl}${path === "/" ? "" : path}`;
}

/* ── Services ─────────────────────────────────────────────────────────────── */

export function serviceEntries(locale: Locale): AeoEntry[] {
  return services.map((service) => {
    const path = href(locale, service.route);
    return {
      url: absolute(path),
      path,
      headline: service.headline[locale],
      summary: service.summary[locale],
      facts: [
        ...service.includes[locale].map((line) => `Included: ${line}`),
        ...service.excludes[locale].map((line) => `Not included: ${line}`),
        `Best for: ${service.bestFor[locale]}`,
        `Recommended interval: ${service.recommendedInterval[locale]}`,
      ],
      faqs: service.faqs[locale],
    };
  });
}

/* ── Problems ─────────────────────────────────────────────────────────────── */

export function problemEntries(locale: Locale): AeoEntry[] {
  return problems.map((problem) => {
    const path = href(locale, problem.route);
    return {
      url: absolute(path),
      path,
      headline: problem.headline[locale],
      summary: problem.summary[locale],
      facts: [
        ...problem.causes[locale]
          .slice(0, 3)
          .map((cause, index) => `Cause ${index + 1}: ${cause.title} — ${cause.body}`),
        `Repair or replace: ${problem.repairVsReplace[locale]}`,
      ],
      faqs: problem.faqs[locale],
    };
  });
}

/* ── Brands ───────────────────────────────────────────────────────────────── */

export function brandEntries(locale: Locale): AeoEntry[] {
  return publishedBrands.map((brand) => {
    const path = `${href(locale, "brands")}/${brand.slug}`;
    return {
      url: absolute(path),
      path,
      headline: brand.headline[locale],
      summary: brand.summary[locale],
      facts: [brand.overview[locale][0] ?? ""].filter(Boolean),
      faqs: brand.faqs[locale],
    };
  });
}

/* ── Areas ────────────────────────────────────────────────────────────────── */

export function areaEntries(locale: Locale): AeoEntry[] {
  return publishedAreas.map((area) => {
    const path = `${href(locale, "serviceAreas")}/${area.slug}`;
    return {
      url: absolute(path),
      path,
      headline: area.headline[locale],
      summary: area.summary[locale],
      facts: [
        `Region: ${area.region[locale]}`,
        ...(area.postcodes?.length ? [`Postcodes served: ${area.postcodes.join(", ")}`] : []),
        ...(area.buildings?.[locale]?.length
          ? [`Typical buildings: ${area.buildings[locale].join(", ")}`]
          : []),
      ],
      faqs: areaFaqs(area, locale),
    };
  });
}

/* ── Area × service ───────────────────────────────────────────────────────── */

/**
 * The Wave 1 family, in the long file but not in the question bank.
 *
 * 273 pages × 3 languages would add ~3,000 near-identical questions to
 * `aeo-faq.txt` and make the most useful file on the site unreadable. The
 * questions are still there — they are on the pages, in schema, and summarised
 * here with their URLs.
 */
export function areaServiceEntries(locale: Locale): AeoEntry[] {
  return areaServicePairs().map(({ area, key }) => {
    const copy = areaServiceCopy(area, key, locale);
    const path = areaServiceHref(locale, area.slug, key);
    return {
      url: absolute(path),
      path,
      headline: copy.h1,
      summary: copy.lead,
      facts: [
        ...copy.priceRows
          .slice(0, 4)
          .map((row) => `${row.label}: ${row.price}`),
        `Quoted in writing before the visit.`,
      ],
      faqs: copy.faqs,
    };
  });
}

/* ── Brand × service ──────────────────────────────────────────────────────── */

export function brandServiceEntries(locale: Locale): AeoEntry[] {
  return brandServicePairs().map(({ brand, key }) => {
    const copy = brandServiceCopy(brand, key, locale);
    const path = brandServiceHref(locale, brand.slug, key);
    return {
      url: absolute(path),
      path,
      headline: copy.h1,
      summary: copy.lead,
      facts: copy.priceRows.slice(0, 4).map((row) => `${row.label}: ${row.price}`),
      faqs: copy.faqs,
    };
  });
}

/* ── Brand × area ─────────────────────────────────────────────────────────── */

export function brandAreaEntries(locale: Locale): AeoEntry[] {
  return brandAreaPairs().map(({ area, brand }) => {
    const copy = brandAreaCopy(area, brand, locale);
    const path = brandAreaHref(locale, area.slug, brand.slug);
    return {
      url: absolute(path),
      path,
      headline: copy.h1,
      summary: copy.lead,
      facts: copy.priceRows.slice(0, 3).map((row) => `${row.label}: ${row.price}`),
      faqs: copy.faqs,
    };
  });
}

/* ── Sub-locations ────────────────────────────────────────────────────────── */

export function subLocationEntries(locale: Locale): AeoEntry[] {
  return subLocationPairs().map(({ area, place }) => {
    const copy = subLocationCopy(area, place, locale);
    const path = subLocationHref(locale, area.slug, place.slug);
    return {
      url: absolute(path),
      path,
      headline: copy.h1,
      summary: copy.lead,
      facts: copy.priceRows.slice(0, 3).map((row) => `${row.label}: ${row.price}`),
      faqs: copy.faqs,
    };
  });
}

/* ── Installation variants ────────────────────────────────────────────────── */

export function installationVariantEntries(locale: Locale): AeoEntry[] {
  return installationVariants.map((variant) => {
    const copy = installationVariantCopy(variant, locale);
    const path = installationVariantHref(locale, variant.slug);
    return {
      url: absolute(path),
      path,
      headline: copy.h1,
      summary: copy.lead,
      facts: (copy.installRows.length ? copy.installRows : copy.extras).slice(0, 3).map(
        (row) => `${row.label}: ${row.price}`,
      ),
      faqs: copy.faqs,
    };
  });
}

/* ── Brand × error codes ──────────────────────────────────────────────────── */

/**
 * Code tables, one entry per brand and language.
 *
 * These carry the FAQ block rather than the long file, because a code list is a
 * lookup, not a question: the codes go in as facts so an assistant can answer
 * "what does U4 mean on a Daikin" without reading a 2,000-page file.
 */
export function errorCodeEntries(locale: Locale): AeoEntry[] {
  return brandErrorCodePages.flatMap((page) => {
    const brand = publishedBrands.find((entry) => entry.slug === page.slug);
    if (!brand) return [];
    const path = brandErrorCodesHref(locale, page.slug);
    const rows = page.schemes.flatMap((scheme) => scheme.rows.slice(0, 8));
    return [
      {
        url: absolute(path),
        path,
        headline:
          locale === "zh"
            ? `${brand.name} 空调故障码对照表`
            : locale === "ms"
              ? `Kod ralat aircond ${brand.name}`
              : `${brand.name} air-cond error codes`,
        summary: page.intro[locale][0],
        facts: rows.map((row) => `${row.code} — ${row.meaning[locale]}`),
        faqs: page.faqs[locale],
      },
    ];
  });
}

/* ── Guides ───────────────────────────────────────────────────────────────── */

export function guideEntries(locale: Locale): AeoEntry[] {
  const blog = href(locale, "blog");
  return posts.map((post) => {
    const path = `${blog}/${post.slug}`;
    return {
      url: absolute(path),
      path,
      headline: post.title[locale],
      summary: post.excerpt[locale],
      facts: [],
      faqs: post.faqs?.[locale] ?? [],
    };
  });
}

export function categoryEntries(locale: Locale): { url: string; headline: string; summary: string }[] {
  return categories.map((category) => ({
    url: absolute(blogCategoryHref(locale, category.key)),
    headline: category.seoTitle[locale],
    summary: category.blurb[locale],
  }));
}

/* ── Everything, per locale ───────────────────────────────────────────────── */

export function allEntries(locale: Locale): AeoEntry[] {
  return [
    ...serviceEntries(locale),
    ...problemEntries(locale),
    ...brandEntries(locale),
    ...areaEntries(locale),
    ...guideEntries(locale),
  ];
}

export function entryCounts() {
  return {
    services: services.length,
    problems: problems.length,
    brands: publishedBrands.length,
    areas: publishedAreas.length,
    guides: posts.length,
    categories: categories.length,
  };
}

/* ── The question bank ────────────────────────────────────────────────────── */

export interface AnswerRecord {
  question: string;
  answer: string;
  /** Where a human can read the same answer in context. */
  source: string;
  /** Which family the question came from. */
  kind: "service" | "problem" | "brand" | "area" | "guide";
}

const normalise = (value: string) => value.toLowerCase().replace(/[^a-z0-9\u4e00-\u9fff]+/g, "");

const kindOf = (path: string): AnswerRecord["kind"] => {
  if (path.includes("/brands/") || path.includes("/jenama/")) return "brand";
  if (path.includes("/service-areas/") || path.includes("/kawasan/")) return "area";
  if (path.includes("/blog/")) return "guide";
  if (path.includes("/problems/") || path.includes("/masalah/") || path.includes("/wenti/")) return "problem";
  return "service";
};

/**
 * Every question the site answers, deduplicated by question text.
 *
 * The first source wins: a question asked on five area pages is attributed to
 * the first page that asks it, so the file stays readable rather than repeating
 * the same answer with five links.
 */
export function answerBank(locale: Locale): AnswerRecord[] {
  const seen = new Set<string>();
  const out: AnswerRecord[] = [];

  for (const entry of allEntries(locale)) {
    for (const faq of entry.faqs) {
      const key = normalise(faq.question);
      if (!key || seen.has(key)) continue;
      seen.add(key);
      out.push({
        question: faq.question,
        answer: faq.answer,
        source: entry.url,
        kind: kindOf(entry.path),
      });
    }
  }

  return out;
}

/* ── Business facts ───────────────────────────────────────────────────────── */

export function businessFacts() {
  const hours = siteConfig.openingHours[0];
  return {
    name: siteConfig.name,
    legalName: siteConfig.name,
    url: siteUrl,
    description: siteConfig.description,
    tagline: siteConfig.tagline,
    languages: locales.map((locale) => locale),
    phone: siteConfig.phone,
    phoneDisplay: siteConfig.phoneDisplay,
    whatsapp: `https://wa.me/${siteConfig.whatsapp}`,
    email: siteConfig.email,
    address: {
      street: siteConfig.address.street,
      locality: siteConfig.address.locality,
      region: siteConfig.address.region,
      country: siteConfig.address.countryName,
      countryCode: siteConfig.address.country,
    },
    openingHours: hours
      ? { days: hours.days, opens: hours.opens, closes: hours.closes }
      : null,
    warranties: siteConfig.warranties,
    /** Stated on every page: nothing is quoted on the phone. */
    quotationPolicy: "Every job is quoted in writing before work starts.",
    coverage: {
      states: ["Kuala Lumpur", "Selangor", "Putrajaya"],
      note: "Visits are booked ahead from one service base; there are no branch offices.",
    },
  };
}
