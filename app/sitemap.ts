import type { MetadataRoute } from "next";
import { blogPageCount, categories, posts, postsNewestFirst } from "@/lib/content/blog";
import { problems, publishedAreas, services } from "@/lib/content";
import { publishedBrands } from "@/lib/content/brands";
import { locales, localeMeta, type Locale } from "@/lib/i18n/config";
import { routes, type RouteKey } from "@/lib/i18n/routes";
import { unitServiceKeys, unitServiceMeta } from "@/lib/content/unit-services";
import type { UnitSystemKey } from "@/lib/content/unit-systems";
import { siteUrl } from "@/lib/site";
import { liveTools, toolsHubHref } from "@/lib/tools/registry";
import { areaServiceKeys, areaServiceSlug } from "@/lib/content/area-services";
import { errorCodePairs, errorCodeSlugs } from "@/lib/content/brand-error-codes";
import { brandServicePairs } from "@/lib/content/brand-services";
import { brandAreaPairs } from "@/lib/content/brand-areas";
import { subLocationPairs } from "@/lib/content/sub-locations";
import { installationVariants } from "@/lib/content/installation-variants";

/**
 * Trilingual sitemap with `xhtml:link` alternates.
 *
 * Next.js emits `<xhtml:link rel="alternate" hreflang="…">` entries when an
 * `alternates.languages` object is present, which is exactly what Google
 * requires for a multilingual site.
 */
export const revalidate = 3600;

/** Every unit-type service page — 4 services × 2 systems. */
const unitServiceRoutes = (Object.keys(unitServiceMeta) as UnitSystemKey[]).flatMap((system) =>
  unitServiceKeys.map((service) => unitServiceMeta[system][service].route),
);

const priorities: Partial<Record<RouteKey, number>> = {
  home: 1,
  pricing: 0.95,
  services: 0.9,
  bulkServicing: 0.9,
  bulkInstallation: 0.9,
  bulkInstallWall: 0.85,
  bulkInstallCassette: 0.85,
  bulkWall: 0.85,
  bulkCassette: 0.85,
  bulkChemicalWash: 0.8,
  bulkRoutineServicing: 0.8,
  commercialBulk: 0.8,
  corporateMaintenance: 0.8,
  maintenanceContract: 0.8,
  wallHp15: 0.8,
  wallHp25: 0.8,
  wallHp35: 0.8,
  cassetteHp15: 0.8,
  cassetteHp25: 0.8,
  cassetteHp35: 0.8,
  cassetteHp45: 0.8,
  cassetteHp56: 0.8,
  wallHp1_0: 0.75,
  wallHp1_5: 0.75,
  wallHp2_0: 0.75,
  wallHp2_5: 0.75,
  wallHp3_0: 0.75,
  wallHp3_5: 0.75,
  cassetteHp1_0: 0.75,
  cassetteHp1_5: 0.75,
  cassetteHp2_0: 0.75,
  cassetteHp2_5: 0.75,
  cassetteHp3_0: 0.75,
  cassetteHp3_5: 0.75,
  cassetteHp4_0: 0.75,
  cassetteHp5_0: 0.75,
  cassetteHp6_0: 0.75,
  officeServicing: 0.8,
  commercialBuildingServicing: 0.8,
  condominiumMaintenance: 0.8,
  hotelMaintenance: 0.8,
  restaurantServicing: 0.8,
  shoppingMallMaintenance: 0.8,
  retailShopServicing: 0.8,
  factoryMaintenance: 0.8,
  warehouseMaintenance: 0.8,
  schoolServicing: 0.8,
  clinicMaintenance: 0.8,
  propertyManagementServices: 0.8,
  facilityManagementServices: 0.8,
  wallMountServicing: 0.9,
  cassetteServicing: 0.9,
  wallBasic: 0.8,
  wallWash: 0.8,
  wallOverhaul: 0.8,
  wallInstall: 0.8,
  cassetteBasic: 0.8,
  cassetteWash: 0.8,
  cassetteOverhaul: 0.8,
  cassetteInstall: 0.8,
  problems: 0.85,
  contact: 0.9,
  serviceAreas: 0.8,
  brands: 0.85,
  faq: 0.75,
  blog: 0.7,
  about: 0.65,
  privacy: 0.3,
  terms: 0.3,
  cookies: 0.3,
};

function pathFor(locale: Locale, key: RouteKey): string {
  const slug = routes[key][locale];
  const prefix = locale === "en" ? "" : `/${locale}`;
  return `${siteUrl}${prefix}${slug ? `/${slug}` : ""}` || siteUrl;
}

function alternatesFor(key: RouteKey): Record<string, string> {
  const map: Record<string, string> = {};
  for (const locale of locales) {
    map[localeMeta[locale].hreflang] = pathFor(locale, key);
  }
  map["x-default"] = pathFor("en", key);
  return map;
}

/**
 * `lastmod` has to be truthful to be useful: it should move when a page's
 * content changes, not every hour. This file used to stamp `new Date()` on
 * every URL at each revalidation, which eventually teaches Google to ignore
 * `lastmod` across the whole domain. Bump this date at the end of a content
 * release; blog posts and topic hubs still use their own newest article date.
 */
const LAST_CONTENT_REVIEW = "2026-11-30";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date(LAST_CONTENT_REVIEW);
  const entries: MetadataRoute.Sitemap = [];

  const push = (key: RouteKey, frequency: MetadataRoute.Sitemap[number]["changeFrequency"]) => {
    for (const locale of locales) {
      entries.push({
        url: pathFor(locale, key),
        lastModified: now,
        changeFrequency: frequency,
        priority: priorities[key] ?? 0.5,
        alternates: { languages: alternatesFor(key) },
      });
    }
  };

  push("home", "weekly");
  push("services", "monthly");
  for (const service of services) push(service.route, "monthly");
  push("wallMountServicing", "monthly");
  push("cassetteServicing", "monthly");
  for (const key of unitServiceRoutes) push(key, "monthly");
  push("pricing", "monthly");
  push("installByCapacity", "monthly");
  push("nearMe", "monthly");
  push("whatsIncluded", "monthly");
  push("bulkServicing", "monthly");
  push("bulkInstallation", "monthly");
  push("bulkInstallWall", "monthly");
  push("bulkInstallCassette", "monthly");
  push("bulkWall", "monthly");
  push("bulkCassette", "monthly");
  push("bulkChemicalWash", "monthly");
  push("bulkRoutineServicing", "monthly");
  push("commercialBulk", "monthly");
  push("corporateMaintenance", "monthly");
  push("maintenanceContract", "monthly");
  push("wallHp15", "monthly");
  push("wallHp25", "monthly");
  push("wallHp35", "monthly");
  push("cassetteHp15", "monthly");
  push("cassetteHp25", "monthly");
  push("cassetteHp35", "monthly");
  push("cassetteHp45", "monthly");
  push("cassetteHp56", "monthly");
  push("wallHp1_0", "monthly");
  push("wallHp1_5", "monthly");
  push("wallHp2_0", "monthly");
  push("wallHp2_5", "monthly");
  push("wallHp3_0", "monthly");
  push("wallHp3_5", "monthly");
  push("cassetteHp1_0", "monthly");
  push("cassetteHp1_5", "monthly");
  push("cassetteHp2_0", "monthly");
  push("cassetteHp2_5", "monthly");
  push("cassetteHp3_0", "monthly");
  push("cassetteHp3_5", "monthly");
  push("cassetteHp4_0", "monthly");
  push("cassetteHp5_0", "monthly");
  push("cassetteHp6_0", "monthly");
  push("officeServicing", "monthly");
  push("commercialBuildingServicing", "monthly");
  push("condominiumMaintenance", "monthly");
  push("hotelMaintenance", "monthly");
  push("restaurantServicing", "monthly");
  push("shoppingMallMaintenance", "monthly");
  push("retailShopServicing", "monthly");
  push("factoryMaintenance", "monthly");
  push("warehouseMaintenance", "monthly");
  push("schoolServicing", "monthly");
  push("clinicMaintenance", "monthly");
  push("propertyManagementServices", "monthly");
  push("facilityManagementServices", "monthly");
  push("problems", "monthly");
  for (const problem of problems) push(problem.route, "monthly");
  push("serviceAreas", "monthly");
  push("brands", "monthly");
  push("blog", "weekly");
  push("about", "yearly");
  push("contact", "yearly");
  push("faq", "monthly");
  push("privacy", "yearly");
  push("terms", "yearly");
  push("cookies", "yearly");

  // Blog pagination — page 1 is the blog root, so pages start at 2.
  for (let pageNo = 2; pageNo <= blogPageCount; pageNo += 1) {
    const languages: Record<string, string> = {};
    for (const locale of locales) {
      const prefix = locale === "en" ? "" : `/${locale}`;
      languages[localeMeta[locale].hreflang] =
        `${siteUrl}${prefix}/${routes.blog[locale]}/page/${pageNo}`;
    }
    languages["x-default"] = `${siteUrl}/blog/page/${pageNo}`;

    for (const locale of locales) {
      const prefix = locale === "en" ? "" : `/${locale}`;
      entries.push({
        url: `${siteUrl}${prefix}/${routes.blog[locale]}/page/${pageNo}`,
        // A page of the archive moves only when a newer article lands.
        lastModified: new Date(postsNewestFirst[0]?.date ?? Date.now()),
        changeFrequency: "weekly",
        priority: 0.6,
        alternates: { languages },
      });
    }
  }

  // Blog posts — identical slug in every locale, localised prefix.
  for (const post of posts) {
    const languages: Record<string, string> = {};
    for (const locale of locales) {
      const prefix = locale === "en" ? "" : `/${locale}`;
      languages[localeMeta[locale].hreflang] =
        `${siteUrl}${prefix}/${routes.blog[locale]}/${post.slug}`;
    }
    languages["x-default"] = `${siteUrl}/blog/${post.slug}`;

    for (const locale of locales) {
      const prefix = locale === "en" ? "" : `/${locale}`;
      entries.push({
        url: `${siteUrl}${prefix}/${routes.blog[locale]}/${post.slug}`,
        lastModified: new Date(post.date),
        changeFrequency: "yearly",
        priority: 0.6,
        alternates: { languages },
      });
    }
  }

  // Blog categories — English key in every locale, localised prefix. Their
  // lastModified is the newest article in the category, so a busy topic looks
  // fresh to a crawler and an idle one does not pretend to be.
  for (const category of categories) {
    const languages: Record<string, string> = {};
    for (const locale of locales) {
      const prefix = locale === "en" ? "" : `/${locale}`;
      languages[localeMeta[locale].hreflang] =
        `${siteUrl}${prefix}/${routes.blogCategory[locale]}/${category.key}`;
    }
    languages["x-default"] = `${siteUrl}/blog/topic/${category.key}`;

    const newest = category.posts
      .map((post) => post.date)
      .sort()
      .at(-1);

    for (const locale of locales) {
      const prefix = locale === "en" ? "" : `/${locale}`;
      entries.push({
        url: `${siteUrl}${prefix}/${routes.blogCategory[locale]}/${category.key}`,
        lastModified: new Date(newest ?? Date.now()),
        changeFrequency: "weekly",
        priority: 0.6,
        alternates: { languages },
      });
    }
  }

  // Brand pages — shared Latin-script slug, localised route prefix.
  for (const brand of publishedBrands) {
    const languages: Record<string, string> = {};
    for (const locale of locales) {
      const prefix = locale === "en" ? "" : `/${locale}`;
      languages[localeMeta[locale].hreflang] = `${siteUrl}${prefix}/${routes.brands[locale]}/${brand.slug}`;
    }
    languages["x-default"] = `${siteUrl}/${routes.brands.en}/${brand.slug}`;

    for (const locale of locales) {
      const prefix = locale === "en" ? "" : `/${locale}`;
      entries.push({
        url: `${siteUrl}${prefix}/${routes.brands[locale]}/${brand.slug}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.75,
        alternates: { languages },
      });
    }
  }

  // Area detail pages — shared proper-noun slug, localised route prefix.
  for (const area of publishedAreas) {
    const languages: Record<string, string> = {};
    for (const locale of locales) {
      const prefix = locale === "en" ? "" : `/${locale}`;
      languages[localeMeta[locale].hreflang] = `${siteUrl}${prefix}/${routes.serviceAreas[locale]}/${area.slug}`;
    }
    languages["x-default"] = `${siteUrl}/${routes.serviceAreas.en}/${area.slug}`;

    for (const locale of locales) {
      const prefix = locale === "en" ? "" : `/${locale}`;
      entries.push({
        url: `${siteUrl}${prefix}/${routes.serviceAreas[locale]}/${area.slug}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.7,
        alternates: { languages },
      });
    }
  }

  // Area × service — Wave 1, three anchor services under every area page.
  for (const area of publishedAreas) {
    for (const serviceKey of areaServiceKeys) {
      const languages: Record<string, string> = {};
      for (const locale of locales) {
        const prefix = locale === "en" ? "" : `/${locale}`;
        languages[localeMeta[locale].hreflang] =
          `${siteUrl}${prefix}/${routes.serviceAreas[locale]}/${area.slug}/${areaServiceSlug(locale, serviceKey)}`;
      }
      languages["x-default"] = `${siteUrl}/${routes.serviceAreas.en}/${area.slug}/${areaServiceSlug("en", serviceKey)}`;

      for (const locale of locales) {
        const prefix = locale === "en" ? "" : `/${locale}`;
        entries.push({
          url: `${siteUrl}${prefix}/${routes.serviceAreas[locale]}/${area.slug}/${areaServiceSlug(locale, serviceKey)}`,
          lastModified: now,
          changeFrequency: "monthly",
          priority: 0.65,
          alternates: { languages },
        });
      }
    }
  }

  // Brand × service — three anchor services under every published brand.
  for (const { brand, key } of brandServicePairs()) {
    const languages: Record<string, string> = {};
    for (const locale of locales) {
      const prefix = locale === "en" ? "" : `/${locale}`;
      languages[localeMeta[locale].hreflang] =
        `${siteUrl}${prefix}/${routes.brands[locale]}/${brand.slug}/${areaServiceSlug(locale, key)}`;
    }
    languages["x-default"] = `${siteUrl}/${routes.brands.en}/${brand.slug}/${areaServiceSlug("en", key)}`;

    for (const locale of locales) {
      const prefix = locale === "en" ? "" : `/${locale}`;
      entries.push({
        url: `${siteUrl}${prefix}/${routes.brands[locale]}/${brand.slug}/${areaServiceSlug(locale, key)}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.68,
        alternates: { languages },
      });
    }
  }

  // Installation variants — one page per kind of install, under the
  // installation route. The leaf is English in every locale.
  for (const variant of installationVariants) {
    const languages: Record<string, string> = {};
    for (const locale of locales) {
      const prefix = locale === "en" ? "" : `/${locale}`;
      languages[localeMeta[locale].hreflang] =
        `${siteUrl}${prefix}/${routes.installation[locale]}/${variant.slug}`;
    }
    languages["x-default"] = `${siteUrl}/${routes.installation.en}/${variant.slug}`;

    for (const locale of locales) {
      const prefix = locale === "en" ? "" : `/${locale}`;
      entries.push({
        url: `${siteUrl}${prefix}/${routes.installation[locale]}/${variant.slug}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.66,
        alternates: { languages },
      });
    }
  }

  // Sub-locations — the named places inside an area, under the area page.
  for (const { area, place } of subLocationPairs()) {
    const languages: Record<string, string> = {};
    for (const locale of locales) {
      const prefix = locale === "en" ? "" : `/${locale}`;
      languages[localeMeta[locale].hreflang] =
        `${siteUrl}${prefix}/${routes.serviceAreas[locale]}/${area.slug}/${place.slug}`;
    }
    languages["x-default"] = `${siteUrl}/${routes.serviceAreas.en}/${area.slug}/${place.slug}`;

    for (const locale of locales) {
      const prefix = locale === "en" ? "" : `/${locale}`;
      entries.push({
        url: `${siteUrl}${prefix}/${routes.serviceAreas[locale]}/${area.slug}/${place.slug}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.62,
        alternates: { languages },
      });
    }
  }

  // Brand × area — the brands written for each area, under the area page.
  for (const { area, brand } of brandAreaPairs()) {
    const languages: Record<string, string> = {};
    for (const locale of locales) {
      const prefix = locale === "en" ? "" : `/${locale}`;
      languages[localeMeta[locale].hreflang] =
        `${siteUrl}${prefix}/${routes.serviceAreas[locale]}/${area.slug}/${brand.slug}`;
    }
    languages["x-default"] = `${siteUrl}/${routes.serviceAreas.en}/${area.slug}/${brand.slug}`;

    for (const locale of locales) {
      const prefix = locale === "en" ? "" : `/${locale}`;
      entries.push({
        url: `${siteUrl}${prefix}/${routes.serviceAreas[locale]}/${area.slug}/${brand.slug}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.66,
        alternates: { languages },
      });
    }
  }

  // Brand × error codes — one page per brand whose code list is published.
  for (const brand of errorCodePairs()) {
    const languages: Record<string, string> = {};
    for (const locale of locales) {
      const prefix = locale === "en" ? "" : `/${locale}`;
      languages[localeMeta[locale].hreflang] =
        `${siteUrl}${prefix}/${routes.brands[locale]}/${brand.slug}/${errorCodeSlugs[locale]}`;
    }
    languages["x-default"] = `${siteUrl}/${routes.brands.en}/${brand.slug}/${errorCodeSlugs.en}`;

    for (const locale of locales) {
      const prefix = locale === "en" ? "" : `/${locale}`;
      entries.push({
        url: `${siteUrl}${prefix}/${routes.brands[locale]}/${brand.slug}/${errorCodeSlugs[locale]}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.7,
        alternates: { languages },
      });
    }
  }

  // Calculator hub — one page per locale, same path in all three.
  {
    const languages: Record<string, string> = {};
    for (const locale of locales) {
      languages[localeMeta[locale].hreflang] = `${siteUrl}${toolsHubHref(locale)}`;
    }
    languages["x-default"] = `${siteUrl}/aircon-calculators`;

    for (const locale of locales) {
      entries.push({
        url: `${siteUrl}${toolsHubHref(locale)}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.85,
        alternates: { languages },
      });
    }
  }

  // Tool pages — identical slug in every locale, localised prefix.
  for (const tool of liveTools) {
    const languages: Record<string, string> = {};
    for (const locale of locales) {
      const prefix = locale === "en" ? "" : `/${locale}`;
      languages[localeMeta[locale].hreflang] = `${siteUrl}${prefix}/tools/${tool.slug}`;
    }
    languages["x-default"] = `${siteUrl}/tools/${tool.slug}`;

    for (const locale of locales) {
      const prefix = locale === "en" ? "" : `/${locale}`;
      entries.push({
        url: `${siteUrl}${prefix}/tools/${tool.slug}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.75,
        alternates: { languages },
      });
    }
  }

  return entries;
}
