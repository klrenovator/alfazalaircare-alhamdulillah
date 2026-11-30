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

export interface AreaContent {
  route: RouteKey;
  slug: string;
  name: Localized;
  /** State / territory for display. */
  region: Localized;
  headline: Localized;
  summary: Localized;
  intro: Localized<string[]>;
  /** Building stock and unit types typical of this area. */
  buildings: Localized<string[]>;
  /** Faults we see most often there. */
  localIssues: Localized<string[]>;
  /** Nearby areas for internal linking. */
  nearby: string[];
  confirmed: boolean;
}

export interface BlogPost {
  slug: string;
  category: Localized;
  title: Localized;
  excerpt: Localized;
  /** ISO date. */
  date: string;
  readingMinutes: number;
  body: Localized<{ heading: string; paragraphs: string[] }[]>;
  faqs?: Localized<Faq[]>;
}
