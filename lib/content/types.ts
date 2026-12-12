import type { Locale } from "@/lib/i18n/config";
import type { RouteKey } from "@/lib/i18n/routes";

/** A string translated into every supported locale. */
export type Localized<T = string> = Record<Locale, T>;

export interface Faq {
  question: string;
  answer: string;
}

export interface ServiceContent {
  /** Route key, used to build the URL in every locale. */
  route: RouteKey;
  slug: string;
  name: Localized;
  shortName: Localized;
  headline: Localized;
  summary: Localized;
  description: Localized<string[]>;
  /** 4–6 bullets: what the price includes. */
  includes: Localized<string[]>;
  /** 2–4 bullets: explicitly NOT included, so the quote is honest. */
  excludes: Localized<string[]>;
  bestFor: Localized;
  recommendedInterval: Localized;
  popular?: boolean;
  faqs: Localized<Faq[]>;
}

/**
 * One page per air-conditioner brand we service.
 *
 * Deliberately not a doorway page: every entry has to say something a
 * technician would actually act on for that brand — what it is usually
 * installed as, which faults come first, how parts are sourced, and what the
 * installation has to get right. Model numbers are never named until one has
 * been seen in a Malaysian catalogue.
 */
export interface BrandContent {
  /** URL slug — the brand name in Latin script, identical in every locale. */
  slug: string;
  /** Display name exactly as the manufacturer writes it. */
  name: string;
  /** 1 = the four most common, 2 = the next seven, 3 = the long tail. */
  tier: 1 | 2 | 3;
  /** Country of origin, shown as a trust detail, not a claim about quality. */
  origin: Localized;
  headline: Localized;
  summary: Localized;
  /** 2–3 paragraphs on this brand specifically. */
  overview: Localized<string[]>;
  /** What usually goes wrong first on this brand, and why. */
  faults: Localized<{ title: string; body: string }[]>;
  /** How parts and boards are obtained for this brand in Malaysia. */
  parts: Localized;
  /** What the installation has to get right on this brand. */
  installation: Localized;
  faqs: Localized<Faq[]>;
  confirmed: boolean;
}

export interface ProblemContent {
  route: RouteKey;
  slug: string;
  name: Localized;
  headline: Localized;
  summary: Localized;
  /** Ranked causes, most likely first. */
  causes: Localized<{ title: string; body: string }[]>;
  /** Safe checks the customer can do before calling. */
  selfChecks: Localized<string[]>;
  /** What our technician actually tests. */
  diagnostic: Localized<string[]>;
  /** Honest guide on repair vs replace. */
  repairVsReplace: Localized;
  prevention: Localized<string[]>;
  /** Safety warning where relevant (electrical, refrigerant, water). */
  safety?: Localized;
  /** Route key of the service that fixes it most often. */
  primaryService: RouteKey;
  faqs: Localized<Faq[]>;
}

/**
 * What kind of place an area page describes. Drives grouping on the index page
 * and the copy used on the detail page.
 *
 * `city` / `district` / `town` are administrative. `kampung` covers traditional
 * villages and *taman*-level micro-locations. `commercial` covers business parks,
 * industrial estates and shop-lot zones. `landmark` covers places customers name
 * by destination (KLCC, Bukit Bintang).
 */
export type AreaKind =
  | "metro"
  | "city"
  | "subcity"
  | "town"
  | "subtown"
  | "kampung"
  | "commercial"
  | "district"
  | "landmark";

export interface AreaContent {
  /** URL slug — identical across all three languages (proper noun). */
  slug: string;
  kind: AreaKind;
  /** Canonical display name in each language. */
  name: Localized;
  /** State or federal territory, e.g. "Kuala Lumpur" / "雪兰莪". */
  region: Localized;
  /** Parent locality for grouping, e.g. "Petaling" for "Subang Jaya". */
  parent?: Localized;
  /** H1 — names the area and its dominant building type. */
  headline: Localized;
  /** The one-sentence answer shown under the H1 and in the meta description. */
  summary: Localized;
  /** 2–3 paragraphs that could not be swapped onto another area. */
  intro: Localized<string[]>;
  /** Concrete property and unit types found in this area. */
  buildings: Localized<string[]>;
  /** Faults genuinely more common here, and why. */
  localIssues: Localized<{ title: string; body: string }[]>;
  /** Parking, lift access, management-office rules, working-hour limits. */
  access: Localized<string[]>;
  /** Slugs of neighbouring areas for internal linking. */
  nearby: string[];
  /**
   * Deepened areas also carry the price-by-system block. Off everywhere else,
   * because ninety-one identical tables would be filler on pages that are
   * otherwise specific.
   */
  showPrices?: boolean;
  /** Optional: postal districts served, shown as a trust detail. */
  postcodes?: string[];
  /**
   * Two or three area-specific questions, answered in full on the page.
   * They carry the local detail that does not fit the intro — pricing bands,
   * what the management office asks for, which floor-level access matters.
   */
  faqs?: Localized<Faq[]>;
  /**
   * False while the copy still needs owner confirmation of coverage.
   * Unconfirmed areas are not generated and are not in the sitemap.
   */
  confirmed: boolean;
}

/**
 * The photograph that sits with a post.
 *
 * One image per post, generated for that topic, always 1200 × 675 (16:9). The
 * alt text is translated: a screen reader in Malay should not be read English.
 */
export interface BlogImage {
  /** Public path, e.g. `/blog/aircond-not-cold.jpg`. */
  src: string;
  width: number;
  height: number;
  alt: Localized;
}

export interface BlogPost {
  slug: string;
  /** Stable grouping key; also used for the blog index filter. */
  categoryKey: string;
  category: Localized;
  title: Localized;
  excerpt: Localized;
  /** ISO date. */
  date: string;
  /**
   * ISO date the RM figures in this guide were last reconciled with
   * `lib/pricing`. Only set it on posts that quote prices, and only after the
   * numbers have actually been checked — it renders as a dated claim.
   */
  pricesChecked?: string;
  /**
   * One sentence telling the reader how this guide differs from its nearest
   * sibling. Four pairs of posts answer adjacent questions (HP vs BTU, brands
   * vs how to judge brands, wash vs overhaul, not cold vs not cold after a
   * service); without this line the pairs read as duplicates of each other.
   */
  differentiator?: Localized<string>;
  readingMinutes: number;
  /**
   * Body sections. `bullets` renders as a checklist, `table` as a simple
   * two-to-four column table — the architecture doc asks every post for at
   * least one table or checklist, and both are plain text so they stay
   * translatable and crawlable.
   */
  body: Localized<
    {
      heading: string;
      paragraphs: string[];
      bullets?: string[];
      table?: { head: string[]; rows: string[][] };
    }[]
  >;
  /** Hero photograph and card thumbnail for the post. */
  image?: BlogImage;
  faqs?: Localized<Faq[]>;
  /**
   * The cross-links the architecture doc requires of every post: at least one
   * service, one problem, plus `/pricing` which the template adds itself.
   */
  related: {
    services: RouteKey[];
    problems: RouteKey[];
    /**
     * Sibling guides in the same cluster. Phase 7 shipped four clusters — wall
     * faults, cassette faults, office/commercial, corporate paperwork — and the
     * generic "more guides" strip at the bottom of a post mixes categories.
     * This is the explicit cluster edge, rendered before the generic list.
     */
    posts?: string[];
  };
}
