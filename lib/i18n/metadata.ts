import type { Metadata } from "next";
import { localeMeta, locales, type Locale } from "@/lib/i18n/config";
import { routes, type RouteKey } from "@/lib/i18n/routes";
import { siteConfig, siteUrl } from "@/lib/site";
import { widthOf } from "@/lib/i18n/description";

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

/** Google shows roughly 66 SERP width units before it truncates the title. */
const TITLE_BUDGET = 66;

/**
 * Fit a headline into the title, keeping the brand visible.
 *
 * The layout template appends `| ALFAZAL AIR CARE`, which costs 20 width units.
 * Three rules, in order:
 *
 *  1. It already fits with the brand — leave it alone.
 *  2. It ends a clause (`?`, `:`, an em dash or a comma) inside the budget — cut
 *     there. "Air-cond brands in Malaysia: what actually separates them, and…"
 *     becomes "Air-cond brands in Malaysia", a complete thought, no ellipsis.
 *  3. Nothing to cut on — take whole words up to the budget and mark it with an
 *     ellipsis, so the truncation is ours and visible rather than mid-word.
 *
 * The previous version cut in the middle of a phrase and left "Here…" and
 * "It…" inside 235 of the site's titles.
 */
function fitTitle(headline: string, brandSuffix: string): string {
  const trimmed = headline.trim();
  if (widthOf(`${trimmed}${brandSuffix}`) <= TITLE_BUDGET) return trimmed;

  const budget = TITLE_BUDGET - widthOf(brandSuffix);

  // Take the *last* clause boundary that still fits, not the first: cutting at
  // the first comma threw away half the phrase ("Kaodim, Recommend.my") and
  // made two different articles share a title.
  let clause = "";
  let width = 0;
  for (const char of trimmed) {
    width += widthOf(char);
    if ("?:—–,".includes(char) && width >= 20 && width <= budget - 1) {
      clause = trimmed.slice(0, trimmed.indexOf(char, clause.length + 1)).trim();
    }
  }
  if (clause && clause.length >= 12 && widthOf(clause) <= budget) {
    return clause.replace(/[?:—–,]$/, "").trim();
  }

  // No usable clause: cut on a word boundary inside the budget. Chinese has
  // no spaces between words, so it is cut per character instead — the ellipsis
  // is what marks the truncation there.
  const isCjk = /[\u3400-\u9FFF\uF900-\uFAFF\u3040-\u30FF]/.test(trimmed);
  const pieces = isCjk ? [...trimmed] : trimmed.split(/(\s+)/);

  let out = "";
  let outWidth = 0;
  for (const word of pieces) {
    const w = widthOf(word);
    if (outWidth + w > budget - 1) break;
    out += word;
    outWidth += w;
  }
  const cut = out.trim();
  return cut ? `${cut.replace(/[,;:—–-]$/, "")}…` : trimmed;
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
  /**
   * Explicit hreflang map. Needed where the alternate is not the same path with
   * a different prefix — the blog's page 2, for instance, must not claim to be
   * an alternate of the blog root.
   */
  languagesOverride?: Record<string, string>;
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
  languagesOverride,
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

  /**
   * Brand in the title, but only when it fits.
   *
   * The layout template appends `| ALFAZAL AIR CARE`, which costs 20 SERP
   * width units. On a long headline that pushed the visible title over Google's
   * ~60-unit cut, and the old fix was to shorten the *headline* and leave an
   * ellipsis in the middle of the phrase ("Air-cond running but not cooling?
   * Here… | ALFAZAL AIR CARE"). 235 of 840 titles ended that way.
   *
   * The rule now: if the headline plus the brand fits, use the template; if it
   * does not, drop the brand and keep the whole headline. Google truncates a
   * long title at a word boundary by itself, which reads far better than a
   * chopped sentence followed by a brand the searcher then has to parse too.
   */
  const brandSuffix = ` | ${siteConfig.name}`;
  const fitted = isHome || absoluteTitle ? title : fitTitle(title, brandSuffix);
  const fullTitle = isHome || absoluteTitle ? title : `${fitted}${brandSuffix}`;

  return {
    title: absoluteTitle || isHome ? { absolute: title } : fitted,
    description,
    keywords,
    alternates: {
      canonical,
      languages:
        languagesOverride ??
        (pathOverride && slugOverride
          ? slugLanguageAlternates(key, slugOverride)
          : languageAlternates(key)),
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
