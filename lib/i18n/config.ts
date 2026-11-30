/**
 * Locale configuration for the trilingual ALFAZAL AIR CARE site.
 *
 * English is served from the root (`/`) and is also the `x-default` target.
 * Bahasa Malaysia lives under `/ms/`, Simplified Chinese under `/zh/`.
 * Keeping the default language at the root preserves all existing equity.
 */

export const locales = ["en", "ms", "zh"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

interface LocaleMeta {
  /** Value for `<html lang>`. */
  htmlLang: string;
  /** Value for `og:locale`. */
  ogLocale: string;
  /** Values for `og:locale:alternate`. */
  ogAlternates: string[];
  /** Endonym shown in the language switcher. */
  label: string;
  /** Two-letter badge shown on compact switchers. */
  short: string;
  /** BCP-47 tag used by hreflang. */
  hreflang: string;
  dir: "ltr" | "rtl";
}

export const localeMeta: Record<Locale, LocaleMeta> = {
  en: {
    htmlLang: "en-MY",
    ogLocale: "en_MY",
    ogAlternates: ["ms_MY", "zh_MY"],
    label: "English",
    short: "EN",
    hreflang: "en-MY",
    dir: "ltr",
  },
  ms: {
    htmlLang: "ms-MY",
    ogLocale: "ms_MY",
    ogAlternates: ["en_MY", "zh_MY"],
    label: "Bahasa Malaysia",
    short: "BM",
    hreflang: "ms-MY",
    dir: "ltr",
  },
  zh: {
    htmlLang: "zh-Hans-MY",
    ogLocale: "zh_MY",
    ogAlternates: ["en_MY", "ms_MY"],
    label: "中文",
    short: "中文",
    hreflang: "zh-Hans-MY",
    dir: "ltr",
  },
} as const;

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Prefix a root-relative path with the locale segment. */
export function localePath(locale: Locale, path = "/"): string {
  const clean = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  if (locale === defaultLocale) return clean || "/";
  return `/${locale}${clean}`;
}
