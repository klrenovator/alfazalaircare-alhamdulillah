import type { Locale } from "@/lib/i18n/config";
import type { RouteKey } from "@/lib/i18n/routes";
import type { UnitSystemKey } from "./unit-systems";

/**
 * The four services under each equipment system. A wall unit and a cassette are
 * not the same job, so each system has its own copy and its own price rows —
 * `unitServiceMeta` maps each service to the master-list categories it may show.
 */

export type UnitServiceKey = "basic" | "wash" | "overhaul" | "install";

export interface UnitServiceCopy {
  /** Short label used in menus and hub listings. */
  navLabel: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  lead: string;
  intro: string[];
  priceTitle: string;
  priceNote: string;
  scopeTitle: string;
  scopeIntro: string;
  scope: { title: string; body: string }[];
  excludedTitle: string;
  excluded: string[];
  stepsTitle: string;
  steps: { title: string; body: string }[];
  guidanceTitle: string;
  guidance: string[];
  faqTitle: string;
  faqs: { question: string; answer: string }[];
  relatedTitle: string;
  related: { label: string; key: RouteKey }[];
  bookCta: string;
  quoteCta: string;
  backToHub: string;
}

export const unitServiceMeta: Record<
  UnitSystemKey,
  Record<UnitServiceKey, { route: RouteKey; categories: string[] }>
> = {
  wall: {
    basic: { route: "wallBasic", categories: ["Normal Servicing"] },
    wash: { route: "wallWash", categories: ["Chemical Wash"] },
    overhaul: { route: "wallOverhaul", categories: ["Chemical Overhaul"] },
    install: { route: "wallInstall", categories: ["New Installation", "Dismantling"] },
  },
  cassette: {
    basic: { route: "cassetteBasic", categories: ["Normal Servicing"] },
    wash: { route: "cassetteWash", categories: ["Chemical Wash"] },
    overhaul: { route: "cassetteOverhaul", categories: ["Chemical Overhaul"] },
    install: { route: "cassetteInstall", categories: ["New Installation", "Dismantling"] },
  },
};

export const unitServiceKeys: UnitServiceKey[] = ["basic", "wash", "overhaul", "install"];

/** Which system + service a route key belongs to, if any. */
export function unitServiceByRoute(
  route: RouteKey,
): { system: UnitSystemKey; service: UnitServiceKey } | undefined {
  for (const system of Object.keys(unitServiceMeta) as UnitSystemKey[]) {
    for (const service of unitServiceKeys) {
      if (unitServiceMeta[system][service].route === route) return { system, service };
    }
  }
  return undefined;
}

export type UnitServiceCopyTable = Record<
  UnitSystemKey,
  Record<UnitServiceKey, Record<Locale, UnitServiceCopy>>
>;
