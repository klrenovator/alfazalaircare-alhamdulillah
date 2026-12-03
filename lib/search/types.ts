import type { Locale } from "@/lib/i18n/config";
import type { Faq, Localized } from "@/lib/content/types";

/** What a result is, so the UI can label and group it honestly. */
export type DocKind =
  | "service"
  | "problem"
  | "brand"
  | "post"
  | "faq"
  | "price"
  | "tool"
  | "area"
  | "page";

export interface AnswerBullet {
  title: string;
  body?: string;
}

export interface PriceLine {
  label: string;
  price: string;
}

/**
 * Pre-extracted, already-localised answer material.
 *
 * Only content that exists on the site goes in here. Nothing is generated at
 * query time, so the search cannot invent a cause, a price or a service.
 */
export interface AnswerPayload {
  /** Most likely causes, in rank order (problems). */
  causes?: Localized<AnswerBullet[]>;
  /** Safe customer checks before calling. */
  checks?: Localized<string[]>;
  /** What the technician tests. */
  diagnostic?: Localized<string[]>;
  /** What the job covers (services). */
  includes?: Localized<string[]>;
  /** Published starting rates — never a confirmed quotation. */
  prices?: Localized<PriceLine[]>;
  /** Job order for a service or tool. */
  steps?: Localized<string[]>;
  /** Two or three relevant questions already answered on the page. */
  faqs?: Localized<Faq[]>;
  /** Safety notice shown before anything else when relevant. */
  safety?: Localized<string>;
  /** One-line closing guidance. */
  next?: Localized<string>;
}

export interface SearchDoc {
  id: string;
  kind: DocKind;
  /** Locale-specific URL. Every doc links to a page that really exists. */
  href: Localized;
  title: Localized;
  /** One sentence, used in the result list. */
  summary: Localized;
  /** Extra searchable text — not shown. */
  body: Localized;
  /** Curated synonyms and aliases per locale. */
  keywords: Localized<string[]>;
  concepts: string[];
  /** Route key of the service that resolves this item, when there is one. */
  serviceRoute?: string;
  /** The one concept this page is dedicated to, when it has one. */
  primaryConcept?: string;
  /** Brand slug, when the doc belongs to a brand page. */
  brand?: string;
  /** Curated importance, used only to break ties. */
  priority: number;
  answer?: AnswerPayload;
}

/** A ranked hit returned by the engine (locale already applied). */
export interface SearchHit {
  id: string;
  kind: DocKind;
  title: string;
  summary: string;
  href: string;
  score: number;
  /** Matched concepts, used to explain why a result is relevant. */
  matched: string[];
  answer?: {
    causes?: AnswerBullet[];
    checks?: string[];
    diagnostic?: string[];
    includes?: string[];
    prices?: PriceLine[];
    steps?: string[];
    faqs?: Faq[];
    safety?: string;
    next?: string;
  };
  serviceRoute?: string;
  brand?: string;
}

export interface SuggestionItem {
  /** What the visitor sees. */
  label: string;
  /** Present when the suggestion jumps straight to a page. */
  href?: string;
  /** Present when the suggestion runs a query instead. */
  query?: string;
  kind?: DocKind;
  hint?: string;
}

export interface SearchResponse {
  query: string;
  locale: Locale;
  intent: string;
  /** False when the query produced nothing usable. */
  matched: boolean;
  /** Concept ids understood in the query. */
  understood: string[];
  /** True when the query mentions something only a technician can settle. */
  needsInspection: boolean;
  total: number;
  hits: SearchHit[];
  /** Grouped view for the results page. */
  groups: { kind: DocKind; label: string; hits: SearchHit[] }[];
  suggestions: SuggestionItem[];
  /** Follow-up questions offered under the results / in the assistant. */
  followUps: string[];
  /** Safety notice from the matched page, when it has one. */
  safety?: string;
  /** Stop-use warning, when the query itself describes a hazard. */
  safetyAlert?: string;
  /** Server version of the index, for debugging and caches. */
  version: string;
}
