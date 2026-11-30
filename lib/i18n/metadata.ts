import type { Metadata } from "next";
import { localeMeta, locales, type Locale } from "@/lib/i18n/config";
import { routes, type RouteKey } from "@/lib/i18n/routes";
import { siteConfig, siteUrl } from "@/lib/site";

/** Absolute URL for a route key in a given locale. */
export function localizedUrl(locale: Locale, key: RouteKey): string {
  const slug = routes[key][locale];
  const prefix = locale === "en" ? "" : `/${locale}`;
  const tail = slug ? `/${slug}` : "";
  return `${siteUrl}${prefix}${tail}` || siteUrl;
}

/** Absolute URL from an explicit path (used by dynamic blog routes). */
export function absoluteUrl(path: string): string {
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

/**
 * hreflang map for a dynamic path whose slug is shared across languages
 * (area pages). The slug is the same proper noun everywhere; only the parent
 * route prefix is localised.
 */
export function slugLanguageAlternates(parent: RouteKey, slug: string): Record<string, string> {
  const alternates: Record<string, string> = {};
  for (const locale of locales) {
    const prefix = routes[parent][locale];
    const tail = prefix ? `${prefix}/${slug}` : slug;
    alternates[localeMeta[locale].hreflang] = `${siteUrl}/${locale === "en" ? "" : `${locale}/`}${tail}`;
  }
  const enPrefix = routes[parent].en;
  alternates["x-default"] = `${siteUrl}/${enPrefix ? `${enPrefix}/` : ""}${slug}`;
  return alternates;
}

/**
 * hreflang map for a route key: every language variant plus x-default → English.
 */
export function languageAlternates(key: RouteKey): Record<string, string> {
  const alternates: Record<string, string> = {};
  for (const locale of locales) {
    alternates[localeMeta[locale].hreflang] = localizedUrl(locale, key);
  }
  alternates["x-default"] = localizedUrl("en", key);
  return alternates;
}

interface LocalizedMetaOptions {
  locale: Locale;
  key: RouteKey;
  /**
   * Explicit path (no leading slash) for dynamic pages such as
   * `<areas-prefix>/<slug>`. When set, it overrides the route-key path and the
   * hreflang map is built from the shared slug.
   */
  pathOverride?: string;
  /** Shared slug for hreflang when `pathOverride` is used. */
  slugOverride?: string;
  title: string;
  description: string;
  /** Home page bypasses the title template. */
  absoluteTitle?: boolean;
  image?: string;
  imageAlt?: string;
  keywords?: string[];
  noIndex?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
}

/**
 * Build a complete, locale-aware Metadata object:
 * self-referencing canonical, hreflang alternates for all three languages,
 * per-language OpenGraph locale + alternates, and Twitter card.
 */
export function localizedMetadata({
  locale,
  key,
  pathOverride,
  slugOverride,
  title,
  description,
  absoluteTitle,
  image = "/og-image.png",
  imageAlt,
  keywords,
  noIndex,
  type = "website",
  publishedTime,
  modifiedTime,
}: LocalizedMetaOptions): Metadata {
  const meta = localeMeta[locale];
  const canonical = pathOverride
    ? `${siteUrl}/${locale === "en" ? "" : `${locale}/`}${pathOverride}`
    : localizedUrl(locale, key);
  const ogImage = image.startsWith("http") ? image : `${siteUrl}${image}`;
  const isHome = key === "home";
  const fullTitle = isHome || absoluteTitle ? title : `${title} | ${siteConfig.name}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords,
    alternates: {
      canonical,
      languages:
        pathOverride && slugOverride
          ? slugLanguageAlternates(key, slugOverride)
          : languageAlternates(key),
    },
    openGraph: {
      type,
      locale: meta.ogLocale,
      alternateLocale: meta.ogAlternates,
      url: canonical,
      siteName: siteConfig.name,
      title: fullTitle,
      description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: imageAlt ?? `${siteConfig.name} — ${description.slice(0, 90)}`,
        },
      ],
      ...(type === "article" && publishedTime
        ? { publishedTime, modifiedTime: modifiedTime ?? publishedTime }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
  };
}
