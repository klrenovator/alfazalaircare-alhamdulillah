import type { Locale } from "@/lib/i18n/config";

/**
 * Every public route, keyed by a stable identifier.
 *
 * Each key holds the slug for all three languages. English stays at the root;
 * Malay uses localised words (Latin script); Chinese reuses the English slug
 * because translations in the URL add no ranking value and introduce encoding
 * and maintenance risk. See docs/phase-2-seo-architecture.md §4.2.
 */
export const routes = {
  home: { en: "", ms: "", zh: "" },

  // ── Company ───────────────────────────────────────────────────────────────
  about: { en: "about", ms: "tentang-kami", zh: "about" },
  contact: { en: "contact", ms: "hubungi", zh: "contact" },
  faq: { en: "faq", ms: "soalan-lazim", zh: "faq" },
  pricing: { en: "pricing", ms: "harga", zh: "pricing" },
  /**
   * Installation price by capacity — one page listing every published band,
   * pointing at the eight capacity pages that price each band in full. Kept as
   * its own URL because "how much to install a 1.5 HP unit" is a different
   * question from "what does this band cost for everything".
   */
  installByCapacity: {
    en: "aircond-installation-price",
    ms: "harga-pemasangan-aircond",
    zh: "aircond-installation-price",
  },
  /**
   * Coverage hub. Same path shape in all three languages because "near me" is
   * searched in English even by Malay and Chinese speakers; the page itself is
   * fully translated.
   */
  nearMe: { en: "aircond-service-near-me", ms: "servis-aircond-berdekatan", zh: "aircond-service-near-me" },
  /**
   * What the published price actually covers: the free lengths of copper, wire
   * and casing, the bare 10 ft of drain pipe, the extras that are charged per
   * foot, and the same-day rule. Built to answer the objection "why is your price higher than
   * the RM 199 advert", with figures rather than adjectives.
   */
  whatsIncluded: {
    en: "aircond-price-included",
    ms: "harga-aircond-termasuk-apa",
    zh: "aircond-price-included",
  },

  // ── Services ──────────────────────────────────────────────────────────────
  services: { en: "services", ms: "servis", zh: "services" },
  installation: { en: "services/installation", ms: "servis/pemasangan", zh: "services/installation" },
  servicing: { en: "services/servicing", ms: "servis/servis-biasa", zh: "services/servicing" },
  chemicalWash: { en: "services/chemical-wash", ms: "servis/cuci-kimia", zh: "services/chemical-wash" },
  chemicalOverhaul: { en: "services/chemical-overhaul", ms: "servis/overhaul-kimia", zh: "services/chemical-overhaul" },
  repair: { en: "services/repair", ms: "servis/pembaikan", zh: "services/repair" },
  gasTopUp: { en: "services/gas-top-up", ms: "servis/tambah-gas", zh: "services/gas-top-up" },
  maintenance: { en: "services/maintenance", ms: "servis/penyelenggaraan", zh: "services/maintenance" },
  residential: { en: "services/residential", ms: "servis/kediaman", zh: "services/residential" },
  commercial: { en: "services/commercial", ms: "servis/komersial", zh: "services/commercial" },

  // ── Segment pages (Phase 5) ───────────────────────────────────────────────
  officeServicing: {
    en: "office-aircond-servicing",
    ms: "servis-aircond-pejabat",
    zh: "office-aircond-servicing",
  },
  commercialBuildingServicing: {
    en: "commercial-building-aircond-servicing",
    ms: "servis-aircond-bangunan-komersial",
    zh: "commercial-building-aircond-servicing",
  },
  condominiumMaintenance: {
    en: "condominium-aircond-maintenance",
    ms: "penyelenggaraan-aircond-kondominium",
    zh: "condominium-aircond-maintenance",
  },
  hotelMaintenance: {
    en: "hotel-aircond-maintenance",
    ms: "penyelenggaraan-aircond-hotel",
    zh: "hotel-aircond-maintenance",
  },
  restaurantServicing: {
    en: "restaurant-aircond-servicing",
    ms: "servis-aircond-restoran",
    zh: "restaurant-aircond-servicing",
  },
  shoppingMallMaintenance: {
    en: "shopping-mall-aircond-maintenance",
    ms: "penyelenggaraan-aircond-pusat-beli-belah",
    zh: "shopping-mall-aircond-maintenance",
  },
  retailShopServicing: {
    en: "retail-shop-aircond-servicing",
    ms: "servis-aircond-kedai-runcit",
    zh: "retail-shop-aircond-servicing",
  },
  factoryMaintenance: {
    en: "factory-aircond-maintenance",
    ms: "penyelenggaraan-aircond-kilang",
    zh: "factory-aircond-maintenance",
  },
  warehouseMaintenance: {
    en: "warehouse-aircond-maintenance",
    ms: "penyelenggaraan-aircond-gudang",
    zh: "warehouse-aircond-maintenance",
  },
  schoolServicing: {
    en: "school-aircond-servicing",
    ms: "servis-aircond-sekolah",
    zh: "school-aircond-servicing",
  },
  clinicMaintenance: {
    en: "clinic-aircond-maintenance",
    ms: "penyelenggaraan-aircond-klinik",
    zh: "clinic-aircond-maintenance",
  },
  propertyManagementServices: {
    en: "property-management-aircond-services",
    ms: "perkhidmatan-aircond-pengurusan-hartanah",
    zh: "property-management-aircond-services",
  },
  facilityManagementServices: {
    en: "facility-management-aircond-services",
    ms: "perkhidmatan-aircond-pengurusan-fasiliti",
    zh: "facility-management-aircond-services",
  },

  // ── Equipment systems ─────────────────────────────────────────────────────
  /** Wall-mounted split units — the hub for everything wall-specific. */
  wallMountServicing: {
    en: "wall-mounted-aircond-servicing",
    ms: "servis/aircond-dinding",
    zh: "wall-mounted-aircond-servicing",
  },
  /** Ceiling cassette units — a separate system, never averaged with wall. */
  cassetteServicing: {
    en: "ceiling-cassette-aircond-servicing",
    ms: "servis/aircond-cassette",
    zh: "ceiling-cassette-aircond-servicing",
  },

  // ── Wall-mounted sub-services ─────────────────────────────────────────────
  wallBasic: {
    en: "wall-mounted-aircond-servicing/basic-servicing",
    ms: "servis/aircond-dinding/servis-asas",
    zh: "wall-mounted-aircond-servicing/basic-servicing",
  },
  wallWash: {
    en: "wall-mounted-aircond-servicing/chemical-wash",
    ms: "servis/aircond-dinding/cuci-kimia",
    zh: "wall-mounted-aircond-servicing/chemical-wash",
  },
  wallOverhaul: {
    en: "wall-mounted-aircond-servicing/chemical-overhaul",
    ms: "servis/aircond-dinding/overhaul-kimia",
    zh: "wall-mounted-aircond-servicing/chemical-overhaul",
  },
  wallInstall: {
    en: "wall-mounted-aircond-servicing/installation-dismantling",
    ms: "servis/aircond-dinding/pemasangan",
    zh: "wall-mounted-aircond-servicing/installation-dismantling",
  },

  // ── Ceiling cassette sub-services ─────────────────────────────────────────
  cassetteBasic: {
    en: "ceiling-cassette-aircond-servicing/basic-servicing",
    ms: "servis/aircond-cassette/servis-asas",
    zh: "ceiling-cassette-aircond-servicing/basic-servicing",
  },
  cassetteWash: {
    en: "ceiling-cassette-aircond-servicing/chemical-wash",
    ms: "servis/aircond-cassette/cuci-kimia",
    zh: "ceiling-cassette-aircond-servicing/chemical-wash",
  },
  cassetteOverhaul: {
    en: "ceiling-cassette-aircond-servicing/chemical-overhaul",
    ms: "servis/aircond-cassette/overhaul-kimia",
    zh: "ceiling-cassette-aircond-servicing/chemical-overhaul",
  },
  cassetteInstall: {
    en: "ceiling-cassette-aircond-servicing/installation-dismantling",
    ms: "servis/aircond-cassette/pemasangan",
    zh: "ceiling-cassette-aircond-servicing/installation-dismantling",
  },
  // ── Capacity (HP) pages ───────────────────────────────────────────────────
  /** One band, every service, priced from that band's own approved rows. */
  wallHp15: {
    en: "wall-mounted-aircond-servicing/1-0-1-5-hp",
    ms: "servis/aircond-dinding/1-0-1-5-hp",
    zh: "wall-mounted-aircond-servicing/1-0-1-5-hp",
  },
  wallHp25: {
    en: "wall-mounted-aircond-servicing/2-0-2-5-hp",
    ms: "servis/aircond-dinding/2-0-2-5-hp",
    zh: "wall-mounted-aircond-servicing/2-0-2-5-hp",
  },
  wallHp35: {
    en: "wall-mounted-aircond-servicing/3-0-3-5-hp",
    ms: "servis/aircond-dinding/3-0-3-5-hp",
    zh: "wall-mounted-aircond-servicing/3-0-3-5-hp",
  },

  cassetteHp15: {
    en: "ceiling-cassette-aircond-servicing/1-0-1-5-hp",
    ms: "servis/aircond-cassette/1-0-1-5-hp",
    zh: "ceiling-cassette-aircond-servicing/1-0-1-5-hp",
  },
  cassetteHp25: {
    en: "ceiling-cassette-aircond-servicing/2-0-2-5-hp",
    ms: "servis/aircond-cassette/2-0-2-5-hp",
    zh: "ceiling-cassette-aircond-servicing/2-0-2-5-hp",
  },
  cassetteHp35: {
    en: "ceiling-cassette-aircond-servicing/3-0-3-5-hp",
    ms: "servis/aircond-cassette/3-0-3-5-hp",
    zh: "ceiling-cassette-aircond-servicing/3-0-3-5-hp",
  },
  cassetteHp45: {
    en: "ceiling-cassette-aircond-servicing/4-0-4-5-hp",
    ms: "servis/aircond-cassette/4-0-4-5-hp",
    zh: "ceiling-cassette-aircond-servicing/4-0-4-5-hp",
  },
  cassetteHp56: {
    en: "ceiling-cassette-aircond-servicing/5-0-6-0-hp",
    ms: "servis/aircond-cassette/5-0-6-0-hp",
    zh: "ceiling-cassette-aircond-servicing/5-0-6-0-hp",
  },

  /**
   * One page per HP. These sit inside their band's ladder — a 1.0 HP page quotes
   * the 1.0–1.5 HP band rate, because that is the approved row — but each page
   * speaks about that one machine size: its BTU, the room it suits, and the
   * faults that size produces.
   */
  wallHp1_0: {
    en: "wall-mounted-aircond-servicing/1-0-hp",
    ms: "servis/aircond-dinding/1-0-hp",
    zh: "wall-mounted-aircond-servicing/1-0-hp",
  },
  wallHp1_5: {
    en: "wall-mounted-aircond-servicing/1-5-hp",
    ms: "servis/aircond-dinding/1-5-hp",
    zh: "wall-mounted-aircond-servicing/1-5-hp",
  },
  wallHp2_0: {
    en: "wall-mounted-aircond-servicing/2-0-hp",
    ms: "servis/aircond-dinding/2-0-hp",
    zh: "wall-mounted-aircond-servicing/2-0-hp",
  },
  wallHp2_5: {
    en: "wall-mounted-aircond-servicing/2-5-hp",
    ms: "servis/aircond-dinding/2-5-hp",
    zh: "wall-mounted-aircond-servicing/2-5-hp",
  },
  wallHp3_0: {
    en: "wall-mounted-aircond-servicing/3-0-hp",
    ms: "servis/aircond-dinding/3-0-hp",
    zh: "wall-mounted-aircond-servicing/3-0-hp",
  },
  wallHp3_5: {
    en: "wall-mounted-aircond-servicing/3-5-hp",
    ms: "servis/aircond-dinding/3-5-hp",
    zh: "wall-mounted-aircond-servicing/3-5-hp",
  },
  cassetteHp1_0: {
    en: "ceiling-cassette-aircond-servicing/1-0-hp",
    ms: "servis/aircond-cassette/1-0-hp",
    zh: "ceiling-cassette-aircond-servicing/1-0-hp",
  },
  cassetteHp1_5: {
    en: "ceiling-cassette-aircond-servicing/1-5-hp",
    ms: "servis/aircond-cassette/1-5-hp",
    zh: "ceiling-cassette-aircond-servicing/1-5-hp",
  },
  cassetteHp2_0: {
    en: "ceiling-cassette-aircond-servicing/2-0-hp",
    ms: "servis/aircond-cassette/2-0-hp",
    zh: "ceiling-cassette-aircond-servicing/2-0-hp",
  },
  cassetteHp2_5: {
    en: "ceiling-cassette-aircond-servicing/2-5-hp",
    ms: "servis/aircond-cassette/2-5-hp",
    zh: "ceiling-cassette-aircond-servicing/2-5-hp",
  },
  cassetteHp3_0: {
    en: "ceiling-cassette-aircond-servicing/3-0-hp",
    ms: "servis/aircond-cassette/3-0-hp",
    zh: "ceiling-cassette-aircond-servicing/3-0-hp",
  },
  cassetteHp3_5: {
    en: "ceiling-cassette-aircond-servicing/3-5-hp",
    ms: "servis/aircond-cassette/3-5-hp",
    zh: "ceiling-cassette-aircond-servicing/3-5-hp",
  },
  cassetteHp4_0: {
    en: "ceiling-cassette-aircond-servicing/4-0-hp",
    ms: "servis/aircond-cassette/4-0-hp",
    zh: "ceiling-cassette-aircond-servicing/4-0-hp",
  },
  cassetteHp5_0: {
    en: "ceiling-cassette-aircond-servicing/5-0-hp",
    ms: "servis/aircond-cassette/5-0-hp",
    zh: "ceiling-cassette-aircond-servicing/5-0-hp",
  },
  cassetteHp6_0: {
    en: "ceiling-cassette-aircond-servicing/6-0-hp",
    ms: "servis/aircond-cassette/6-0-hp",
    zh: "ceiling-cassette-aircond-servicing/6-0-hp",
  },

  /** Bulk servicing for 20+ units — its own landing page, not a service detail. */
  bulkServicing: {
    en: "aircond-bulk-servicing",
    ms: "servis-pukal-aircond",
    zh: "aircond-bulk-servicing",
  },

  /**
   * Bulk installation: one hub for both systems and one page per system, so a
   * building can quote the type it is actually buying. Separate from the
   * servicing ladder on purpose — the two ladders are never blended.
   */
  bulkInstallation: {
    en: "aircond-bulk-installation",
    ms: "pemasangan-pukal-aircond",
    zh: "aircond-bulk-installation",
  },
  bulkInstallWall: {
    en: "wall-mounted-aircond-bulk-installation",
    ms: "pemasangan-pukal-aircond-dinding",
    zh: "wall-mounted-aircond-bulk-installation",
  },
  bulkInstallCassette: {
    en: "ceiling-cassette-aircond-bulk-installation",
    ms: "pemasangan-pukal-aircond-cassette",
    zh: "ceiling-cassette-aircond-bulk-installation",
  },

  /** Bulk rates for one equipment system — the wall and cassette ladders differ. */
  bulkWall: {
    en: "wall-mounted-aircond-bulk-servicing",
    ms: "servis-pukal-aircond-dinding",
    zh: "wall-mounted-aircond-bulk-servicing",
  },
  bulkCassette: {
    en: "ceiling-cassette-aircond-bulk-servicing",
    ms: "servis-pukal-aircond-cassette",
    zh: "ceiling-cassette-aircond-bulk-servicing",
  },

  /** One service at volume, both equipment systems, wash or routine only. */
  bulkChemicalWash: {
    en: "bulk-aircond-chemical-wash",
    ms: "servis-pukal-aircond-cuci-kimia",
    zh: "bulk-aircond-chemical-wash",
  },
  bulkRoutineServicing: {
    en: "bulk-aircond-routine-servicing",
    ms: "servis-pukal-aircond-servis-rutin",
    zh: "bulk-aircond-routine-servicing",
  },

  /** Commercial programmes, corporate accounts and the annual packages. */
  commercialBulk: {
    en: "commercial-bulk-aircond-servicing",
    ms: "servis-pukal-komersial-aircond",
    zh: "commercial-bulk-aircond-servicing",
  },
  corporateMaintenance: {
    en: "corporate-aircond-maintenance",
    ms: "penyelenggaraan-aircond-korporat",
    zh: "corporate-aircond-maintenance",
  },
  maintenanceContract: {
    en: "aircond-maintenance-contract",
    ms: "kontrak-penyelenggaraan-aircond",
    zh: "aircond-maintenance-contract",
  },

  // ── Brands ────────────────────────────────────────────────────────────────
  brands: { en: "brands", ms: "jenama", zh: "brands" },

  // ── Problems ──────────────────────────────────────────────────────────────
  problems: { en: "problems", ms: "masalah", zh: "problems" },
  notCooling: { en: "problems/not-cooling", ms: "masalah/tidak-sejuk", zh: "problems/not-cooling" },
  waterLeaking: { en: "problems/water-leaking", ms: "masalah/bocor-air", zh: "problems/water-leaking" },
  notTurningOn: { en: "problems/not-turning-on", ms: "masalah/tidak-hidup", zh: "problems/not-turning-on" },
  noisy: { en: "problems/noisy", ms: "masalah/bising", zh: "problems/noisy" },
  badSmell: { en: "problems/bad-smell", ms: "masalah/bau", zh: "problems/bad-smell" },
  freezing: { en: "problems/freezing", ms: "masalah/berais", zh: "problems/freezing" },
  weakAirflow: { en: "problems/weak-airflow", ms: "masalah/angin-lemah", zh: "problems/weak-airflow" },
  compressor: { en: "problems/compressor", ms: "masalah/kompressor", zh: "problems/compressor" },
  pcb: { en: "problems/pcb", ms: "masalah/pcb", zh: "problems/pcb" },
  remote: { en: "problems/remote", ms: "masalah/alat-kawalan", zh: "problems/remote" },
  switchingOff: { en: "problems/switching-off", ms: "masalah/terpadam", zh: "problems/switching-off" },
  tripping: { en: "problems/tripping", ms: "masalah/trip-elektrik", zh: "problems/tripping" },
  gasLeak: { en: "problems/gas-leak", ms: "masalah/bocor-gas", zh: "problems/gas-leak" },
  outdoorNotRunning: { en: "problems/outdoor-unit-not-running", ms: "masalah/unit-luar-tidak-hidup", zh: "problems/outdoor-unit-not-running" },
  fanNotSpinning: { en: "problems/indoor-fan-not-spinning", ms: "masalah/kipas-dalam-tidak-berputar", zh: "problems/indoor-fan-not-spinning" },
  blinkingLight: { en: "problems/blinking-light", ms: "masalah/lampu-berkelip", zh: "problems/blinking-light" },
  drainPump: { en: "problems/drain-pump-failure", ms: "masalah/pam-saliran-rosak", zh: "problems/drain-pump-failure" },
  mouldInUnit: { en: "problems/mould-in-aircond", ms: "masalah/kulat-aircond", zh: "problems/mould-in-aircond" },
  shortCycling: { en: "problems/short-cycling", ms: "masalah/kerap-mula-henti", zh: "problems/short-cycling" },
  coolsThenWarm: { en: "problems/cools-then-warm", ms: "masalah-sejuk-kemudian-panas", zh: "problems/cools-then-warm" },
  burningSmell: { en: "problems/burning-smell", ms: "masalah/bau-terbakar", zh: "problems/burning-smell" },
  wontTurnOff: { en: "problems/wont-turn-off", ms: "masalah-tidak-mati", zh: "problems/wont-turn-off" },
  swingFlap: { en: "problems/swing-flap-stuck", ms: "masalah-flap-tersangkut", zh: "problems/swing-flap-stuck" },
  fanSpeedStuck: { en: "problems/fan-speed-stuck", ms: "masalah-laju-kipas-tersangkut", zh: "problems/fan-speed-stuck" },
  noisyOutdoor: { en: "problems/noisy-outdoor-unit", ms: "masalah-unit-luar-bising", zh: "problems/noisy-outdoor-unit" },
  oneRoomNotCooling: { en: "problems/one-room-not-cooling", ms: "masalah-satu-bilik-tidak-sejuk", zh: "problems/one-room-not-cooling" },
  dustFromVents: { en: "problems/dust-from-vents", ms: "masalah-habuk-dari-vent", zh: "problems/dust-from-vents" },
  clickingNoise: { en: "problems/clicking-noise", ms: "masalah-bunyi-klik", zh: "problems/clicking-noise" },
  ceilingStain: { en: "problems/ceiling-stain", ms: "masalah-siling-berbekas", zh: "problems/ceiling-stain" },
  highBill: { en: "problems/high-electricity-bill", ms: "masalah-bil-elektrik-tinggi", zh: "problems/high-electricity-bill" },
  undersizedUnit: { en: "problems/undersized-unit", ms: "masalah-unit-kurang-saiz", zh: "problems/undersized-unit" },
  frequentGasTopUp: { en: "problems/frequent-gas-top-up", ms: "masalah-kerap-tambah-gas", zh: "problems/frequent-gas-top-up" },
  wrongGas: { en: "problems/wrong-refrigerant", ms: "masalah-gas-salah", zh: "problems/wrong-refrigerant" },

  // ── Areas ─────────────────────────────────────────────────────────────────
  serviceAreas: { en: "service-areas", ms: "kawasan", zh: "service-areas" },

  // ── Area detail pages ─────────────────────────────────────────────────────
  // Area slugs are proper nouns and stay identical in every language, so the
  // URL prefix is localised instead (`/service-areas/bangsar`,
  // `/ms/kawasan/bangsar`, `/zh/service-areas/bangsar`). See docs/phase-3 §5.

  // ── Blog ──────────────────────────────────────────────────────────────────
  blog: { en: "blog", ms: "blog", zh: "blog" },
  /**
   * Blog category prefix only — never a page on its own. The full URL is
   * `<this>/<categoryKey>`, and the key is the English key in every locale.
   * Excluded from the generic static-params loop and given its own metadata
   * case, because a bare `/blog/topic` would 404 while being prerendered.
   */
  blogCategory: { en: "blog/topic", ms: "blog/kategori", zh: "blog/topic" },

  // ── Legal ─────────────────────────────────────────────────────────────────
  privacy: { en: "privacy", ms: "dasar-privasi", zh: "privacy" },
  terms: { en: "terms", ms: "terma", zh: "terms" },
  cookies: { en: "cookies", ms: "kuki", zh: "cookies" },
} as const;

export type RouteKey = keyof typeof routes;

/** Build the localised href for a route key. */
export function href(locale: Locale, key: RouteKey): string {
  const slug = routes[key][locale];
  if (!slug) return locale === "en" ? "/" : `/${locale}`;
  return locale === "en" ? `/${slug}` : `/${locale}/${slug}`;
}

/**
 * Blog category URL. The category key is always the English key — only the
 * prefix is localised — so `/blog/topic/maintenance` becomes
 * `/ms/blog/kategori/maintenance`.
 */
/** Page 1 stays at the blog root; every later page gets its own crawlable URL. */
export function blogPageHref(locale: Locale, page: number): string {
  return page <= 1 ? href(locale, "blog") : `${href(locale, "blog")}/page/${page}`;
}

export function blogCategoryHref(locale: Locale, key: string): string {
  return `${href(locale, "blogCategory")}/${key}`;
}

/** Service route keys in display order. */
export const serviceRouteKeys = [
  "installation",
  "servicing",
  "chemicalWash",
  "chemicalOverhaul",
  "repair",
  "gasTopUp",
  "maintenance",
  "residential",
  "commercial",
] as const satisfies readonly RouteKey[];

/** Problem route keys in display order. */
export const problemRouteKeys = [
  "notCooling",
  "waterLeaking",
  "notTurningOn",
  "noisy",
  "badSmell",
  "freezing",
  "weakAirflow",
  "compressor",
  "pcb",
  "remote",
  "switchingOff",
  "tripping",
  "gasLeak",
  "outdoorNotRunning",
  "fanNotSpinning",
  "blinkingLight",
  "drainPump",
  "mouldInUnit",
  "shortCycling",
  "coolsThenWarm",
  "burningSmell",
  "wontTurnOff",
  "swingFlap",
  "fanSpeedStuck",
  "noisyOutdoor",
  "oneRoomNotCooling",
  "dustFromVents",
  "clickingNoise",
  "ceilingStain",
  "highBill",
  "undersizedUnit",
  "frequentGasTopUp",
  "wrongGas",
] as const satisfies readonly RouteKey[];

/**
 * Given a pathname, find the equivalent path in another locale.
 * Used by the language switcher so it lands on the same page, not the home page.
 */
export function switchLocalePath(pathname: string, target: Locale): string {
  const segments = pathname.split("/").filter(Boolean);
  const currentLocale = (segments[0] === "ms" || segments[0] === "zh" ? segments[0] : "en") as Locale;
  if (currentLocale !== "en") segments.shift();
  const rest = segments.join("/");

  if (!rest) return href(target, "home");

  // Find the route key whose slug in the *current* locale matches.
  const match = (Object.keys(routes) as RouteKey[]).find(
    (key) => routes[key][currentLocale] === rest,
  );
  if (match) return href(target, match);

  // Area detail pages: localise the prefix, keep the (proper-noun) slug.
  for (const locale of ["en", "ms", "zh"] as const) {
    const prefix = routes.serviceAreas[locale];
    if (prefix && rest.startsWith(`${prefix}/`)) {
      const areaSlug = rest.slice(prefix.length + 1);
      return href(target, "serviceAreas") === "/"
        ? `/${areaSlug}`
        : `${href(target, "serviceAreas")}/${areaSlug}`;
    }
  }

  // Blog categories: localise the prefix, keep the English category key.
  for (const locale of ["en", "ms", "zh"] as const) {
    const prefix = routes.blogCategory[locale];
    if (prefix && rest.startsWith(`${prefix}/`)) {
      return blogCategoryHref(target, rest.slice(prefix.length + 1));
    }
  }

  // Blog posts and other dynamic segments share the same slug in every locale.
  if (rest.startsWith("blog") || rest.includes("blog/")) {
    return target === "en" ? `/${rest}` : `/${target}/${rest}`;
  }

  return target === "en" ? `/${rest}` : `/${target}/${rest}`;
}
