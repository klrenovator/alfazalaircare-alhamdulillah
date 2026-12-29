import { href } from "@/lib/i18n/routes";
import type { Locale } from "@/lib/i18n/config";
import { problems, services } from "@/lib/content";
import { publishedAreas } from "@/lib/content/areas";
import { publishedBrands } from "@/lib/content/brands";
import { segments, segmentKeys, type SegmentKey } from "@/lib/content/segments";
import type { AreaContent } from "@/lib/content/types";
import { anchorFor, hashString } from "./anchors";

/**
 * The internal-link graph.
 *
 * Before this module the site linked in one direction only: services pointed at
 * problems, areas pointed at neighbouring areas, and nothing pointed from a
 * service back to the places it is performed. That left 91 area pages with no
 * inbound link from the money pages, and left every service page as a leaf.
 *
 * Everything here is derived from content that already exists — no hand-written
 * link lists to drift out of date, no invented locations, no "related" filler.
 * The ranking rules are deliberate and testable:
 *
 *   service → areas     the 10 areas that rotate into view for this service
 *   problem → services  the primary fix, then the two that usually follow it
 *   area    → services  the three services 80 % of customers book
 *   brand   → areas     four areas, rotated so coverage is not all Mont Kiara
 *
 * `.qa/internal-links.mjs` proves the result: every page in the sitemap has at
 * least two inbound body links, and no anchor text dominates a single target.
 */

export interface RelatedLink {
  href: string;
  label: string;
}

/** Areas are grouped so a rotation still starts from a sensible place. */
const AREA_KIND_ORDER: Record<AreaContent["kind"], number> = {
  metro: 0,
  city: 1,
  subcity: 2,
  town: 3,
  subtown: 4,
  district: 5,
  landmark: 6,
  commercial: 7,
  kampung: 8,
};

/**
 * Stable order: biggest settlement first, then alphabetically. Rotating over a
 * stable list means every area eventually appears on a service page instead of
 * the same eight names doing all the linking.
 */
const orderedAreas: AreaContent[] = [...publishedAreas].sort((a, b) => {
  const kindDiff = AREA_KIND_ORDER[a.kind] - AREA_KIND_ORDER[b.kind];
  return kindDiff !== 0 ? kindDiff : a.slug.localeCompare(b.slug);
});

function areaHref(locale: Locale, slug: string): string {
  return `${href(locale, "serviceAreas")}/${slug}`;
}

function takeRotated<T>(items: T[], seed: string, count: number): T[] {
  if (items.length === 0) return [];
  const start = hashString(seed) % items.length;
  return Array.from({ length: Math.min(count, items.length) }, (_, index) => {
    return items[(start + index) % items.length];
  });
}

/* ── service → areas ──────────────────────────────────────────────────────── */

/**
 * "Where we do this": ten areas, rotated per service.
 *
 * Every area listed is genuinely covered, so the rotation changes emphasis, not
 * truth. Ten links is the ceiling — a service page should stay a service page,
 * not an index of Malaysia.
 */
export function serviceAreaLinks(
  serviceSlug: string,
  locale: Locale,
  count = 10,
): RelatedLink[] {
  return takeRotated(orderedAreas, `service-area:${serviceSlug}`, count).map((area, index) => ({
    href: areaHref(locale, area.slug),
    label: anchorFor("area", `${serviceSlug}:${area.slug}`, area.name[locale], locale, index),
  }));
}

/** Areas linked from a service page, so callers can avoid repeating them. */
export function serviceAreaSlugs(serviceSlug: string, count = 10): string[] {
  return takeRotated(orderedAreas, `service-area:${serviceSlug}`, count).map((area) => area.slug);
}

/* ── problem → services ───────────────────────────────────────────────────── */

/**
 * The service that fixes the reported fault, then the two that usually follow.
 *
 * `repair` is deliberately not hard-coded: the primary service comes from the
 * problem's own `primaryService`, and the alternates are the deep-clean and the
 * routine visit, which is what a technician actually recommends afterwards.
 */
export function problemServiceLinks(
  primaryRoute: string,
  problemSlug: string,
  locale: Locale,
): RelatedLink[] {
  const alternates = ["chemicalWash", "servicing", "gasTopUp", "repair"].filter(
    (route) => route !== primaryRoute,
  );
  const picked = alternates.slice(0, 2);

  return [primaryRoute, ...picked]
    .map((route) => services.find((service) => service.route === route))
    .filter((service): service is (typeof services)[number] => Boolean(service))
    .map((service, index) => ({
      href: href(locale, service.route),
      label: anchorFor("service", `${problemSlug}:${service.route}`, service.name[locale], locale, index),
    }));
}

/* ── area → services ──────────────────────────────────────────────────────── */

/**
 * The three services that cover most bookings, in the order a customer needs
 * them: clean it, service it, install it.
 */
const AREA_SERVICE_ROUTES = ["servicing", "chemicalWash", "installation"] as const;

export function areaServiceLinks(areaSlug: string, locale: Locale, count = 3): RelatedLink[] {
  return AREA_SERVICE_ROUTES.slice(0, count)
    .map((route) => services.find((service) => service.route === route))
    .filter((service): service is (typeof services)[number] => Boolean(service))
    .map((service, index) => ({
      href: href(locale, service.route),
      label: anchorFor("service", `${areaSlug}:${service.route}`, service.name[locale], locale, index),
    }));
}

/* ── brand → areas ────────────────────────────────────────────────────────── */

/** Four areas per brand, rotated so 21 brands do not all point at the same list. */
export function brandAreaLinks(brandSlug: string, locale: Locale, count = 4): RelatedLink[] {
  return takeRotated(orderedAreas, `brand-area:${brandSlug}`, count).map((area, index) => ({
    href: areaHref(locale, area.slug),
    label: anchorFor("area", `${brandSlug}:${area.slug}`, area.name[locale], locale, index),
  }));
}

/* ── guides → problems (used by blog posts that already declare services) ─── */

/** The problems most often linked from a service page, de-duplicated. */
export function problemsForService(route: string, limit = 4) {
  return problems.filter((problem) => problem.primaryService === route).slice(0, limit);
}

/* ── service → brands ─────────────────────────────────────────────────────── */

/**
 * "Brands we service": six brands per service, rotated.
 *
 * Before this, twenty-one brand pages had exactly one inbound link — the brands
 * index — so the whole brand tier sat two clicks deep with nothing pointing at
 * it from the pages that actually earn the traffic.
 */
export function brandLinksForService(
  serviceSlug: string,
  locale: Locale,
  count = 6,
): RelatedLink[] {
  /*
   * Chunked, not hashed. Nine services × six brands is 54 slots across 21
   * brands: a hash rotation can leave a brand with a single inbound link,
   * whereas consecutive six-brand windows advance with the service index and
   * cover every brand at least twice.
   */
  const ordered = [...publishedBrands].sort((a, b) => a.slug.localeCompare(b.slug));
  const serviceIndex = services.findIndex((service) => service.slug === serviceSlug);
  const start =
    serviceIndex >= 0 ? (serviceIndex * count) % ordered.length : hashString(serviceSlug) % ordered.length;
  const picked = Array.from({ length: Math.min(count, ordered.length) }, (_, index) => {
    return ordered[(start + index) % ordered.length];
  });

  return picked.map(
    (brand, index) => ({
      href: `${href(locale, "brands")}/${brand.slug}`,
      label: anchorFor("brand", `${serviceSlug}:${brand.slug}`, brand.name, locale, index),
    }),
  );
}

/* ── area → more areas ────────────────────────────────────────────────────── */

/**
 * Areas the neighbouring list does not already cover.
 *
 * `getNearbyAreas` only returns areas that explicitly name each other, so the
 * eight newest areas had a single inbound link between them. This rotation over
 * the full published set fixes the coverage without inventing a relationship:
 * every area here is genuinely served, only the emphasis rotates.
 */
export function moreAreasLinks(
  areaSlug: string,
  locale: Locale,
  exclude: readonly string[] = [],
  count = 8,
): RelatedLink[] {
  const pool = orderedAreas.filter(
    (area) => area.slug !== areaSlug && !exclude.includes(area.slug),
  );
  return takeRotated(pool, `more-areas:${areaSlug}`, count).map((area, index) => ({
    href: areaHref(locale, area.slug),
    label: anchorFor("area", `${areaSlug}:more:${area.slug}`, area.name[locale], locale, index),
  }));
}

/* ── premises → premises ──────────────────────────────────────────────────── */

/**
 * Short, localised names for the thirteen premises pages. Deliberately not the
 * page `<h1>`: an anchor should name the thing, not repeat a headline.
 */
const PREMISES_NAME: Record<SegmentKey, Record<Locale, string>> = {
  office: { en: "Office air-cond servicing", ms: "Servis aircond pejabat", zh: "办公室空调保养" },
  commercialBuilding: {
    en: "Commercial buildings",
    ms: "Bangunan komersial",
    zh: "商业大楼",
  },
  condominium: { en: "Condominiums", ms: "Kondominium", zh: "公寓" },
  hotel: { en: "Hotels", ms: "Hotel", zh: "酒店" },
  restaurant: { en: "Restaurants", ms: "Restoran", zh: "餐厅" },
  shoppingMall: { en: "Shopping malls", ms: "Pusat beli-belah", zh: "购物中心" },
  retailShop: { en: "Retail shops", ms: "Kedai runcit", zh: "零售店" },
  factory: { en: "Factories", ms: "Kilang", zh: "工厂" },
  warehouse: { en: "Warehouses", ms: "Gudang", zh: "仓库" },
  school: { en: "Schools", ms: "Sekolah", zh: "学校" },
  clinic: { en: "Clinics", ms: "Klinik", zh: "诊所" },
  propertyManagement: { en: "Property management", ms: "Pengurusan hartanah", zh: "物业管理" },
  facilityManagement: { en: "Facility management", ms: "Pengurusan fasiliti", zh: "设施管理" },
};

/** The other premises pages, so the thirteen form a cluster instead of a list. */
export function otherPremisesLinks(
  pageKey: SegmentKey,
  locale: Locale,
  count = 6,
): RelatedLink[] {
  return takeRotated(
    segmentKeys.filter((key) => key !== pageKey),
    `premises:${pageKey}`,
    count,
  ).map((key) => ({
    href: href(locale, segments[key].route),
    label: PREMISES_NAME[key][locale],
  }));
}

/* ── hub links ────────────────────────────────────────────────────────────── */

export type HubKey =
  | "services"
  | "problems"
  | "brands"
  | "areas"
  | "faq"
  | "about"
  | "pricing"
  | "contact"
  | "guides"
  | "installation";

const HUB_LABELS: Record<HubKey, Record<Locale, string>> = {
  services: { en: "All air-cond services", ms: "Semua servis aircond", zh: "全部空调服务" },
  problems: { en: "All air-cond problems", ms: "Semua masalah aircond", zh: "全部空调故障" },
  brands: {
    en: "All brands we service",
    ms: "Semua jenama yang kami servis",
    zh: "我们服务的品牌",
  },
  areas: { en: "All areas we cover", ms: "Semua kawasan liputan", zh: "全部服务地区" },
  faq: { en: "Air-cond FAQs", ms: "Soalan lazim aircond", zh: "空调常见问题" },
  about: { en: "About Alfazal Aircare", ms: "Tentang Alfazal Aircare", zh: "关于 Alfazal Aircare" },
  pricing: { en: "Price list", ms: "Senarai harga", zh: "价目表" },
  contact: { en: "Contact us", ms: "Hubungi kami", zh: "联系我们" },
  guides: { en: "Air-cond guides", ms: "Panduan aircond", zh: "空调指南" },
  installation: { en: "Installation", ms: "Pemasangan", zh: "安装" },
};

/** One hub link, labelled in the reader's language. */
export function hubLink(locale: Locale, key: HubKey): RelatedLink {
  const route = key === "guides" ? "blog" : key === "areas" ? "serviceAreas" : key;
  return { href: href(locale, route), label: HUB_LABELS[key][locale] };
}

/** A short set of hub links, de-duplicated by href. */
export function hubLinks(locale: Locale, keys: readonly HubKey[]): RelatedLink[] {
  const seen = new Set<string>();
  return keys
    .map((key) => hubLink(locale, key))
    .filter((link) => (seen.has(link.href) ? false : (seen.add(link.href), true)));
}
