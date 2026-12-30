import type { BlogPost } from "./types";
import type { RouteKey } from "@/lib/i18n/routes";
import { posts } from "./blog";
import { problemRouteKeys, serviceRouteKeys } from "@/lib/i18n/routes";

/*
 * Guide links — the reverse of `post.related`.
 *
 * Every post already declares the services and problems it belongs to
 * (`related.services` / `related.problems`). Those links only pointed one way:
 * post → service. Nothing on a service or problem page pointed back to the
 * writing that answers the customer's question, so the guides were reachable
 * only from /blog and from other posts.
 *
 * This module builds the reverse index from that same data, so the two
 * directions can never drift: add a post with `related.services: ["repair"]`
 * and the repair page links to it on the next build. No second list to keep
 * in step.
 *
 * Ordering is deliberate and deterministic: a post that names the service
 * first is a closer match than one that mentions it third, and ties break on
 * date (newest first) then slug — the same rule the post template uses, so a
 * URL always renders the same links.
 */

const byPriority = (a: BlogPost, b: BlogPost) =>
  a.date === b.date ? a.slug.localeCompare(b.slug) : a.date < b.date ? 1 : -1;

/** Deterministic tie-break that does not depend on array order. */
function hash(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) % 100000;
}

/** Posts that name this key, with how early they name it. */
function candidates(
  key: RouteKey,
  field: "services" | "problems",
): { post: BlogPost; weight: number }[] {
  return posts
    .filter((post) => post.related[field].includes(key))
    .map((post) => ({ post, weight: post.related[field].indexOf(key) }))
    .sort((a, b) =>
      a.weight === b.weight ? byPriority(a.post, b.post) : a.weight - b.weight,
    );
}

/*
 * Allocation.
 *
 * Twenty-one selling pages, sixty guides. The order is deliberate:
 *
 *   1. every page opens with the post that names it first and most recently;
 *   2. the rest of a page's slots go to its next-closest candidates, and only
 *      between equally close candidates does the least-linked one win — a page
 *      never shows a distant post while a closer one is still unplaced;
 *   3. a guarantee pass then finds a home for any guide that no page picked,
 *      and a second home for the twelve Phase 7 articles.
 *
 * An earlier version sorted by least-linked first, which filled the water-leak
 * page with a cassette-shape guide and an installation-cost article. Relevance
 * leads here; coverage follows it.
 */
const SLOTS = { service: 6, problem: 4 } as const;
/** How far a page may go over its slots to keep a guide reachable. */
const OVERFLOW = 3;

/** Phase 7's twelve — see docs/expansion/phase-7-blog-plan.md. */
const PHASE_7 = [
  "wall-mounted-aircond-service-walkthrough",
  "wall-mounted-aircond-water-dripping",
  "wall-mounted-aircond-freezing-up",
  "wall-mounted-aircond-monthly-check",
  "what-kills-a-wall-mounted-aircond",
  "ceiling-cassette-1-way-2-way-4-way",
  "cassette-aircond-drain-pump-failure",
  "cassette-aircond-rattling-after-service",
  "office-aircond-filter-duty",
  "aircond-scope-of-work-tender",
  "landlord-or-tenant-aircond-repairs",
  "aircond-handover-defects-dlp",
];

/**
 * Pinned leads. The allocation is relevance-first, but most posts share the
 * same publication date, so ties between equally relevant guides fell to the
 * slug alphabet and the obvious article could miss its own page (the
 * wall-mounted dripping guide was not on /problems/water-leaking). These are
 * the one or two articles that must appear on their page, by editorial
 * judgement, before the dealing starts.
 */
const PINNED: Record<string, string[]> = {
  "service:installation": ["aircond-installation-checklist", "aircond-hp-room-size-guide"],
  "service:servicing": [
    "wall-mounted-aircond-service-walkthrough",
    "aircond-maintenance-checklist",
  ],
  "service:chemicalWash": ["diy-cleaning-vs-chemical-wash", "aircond-mould-prevention"],
  "service:chemicalOverhaul": ["signs-aircond-needs-overhaul"],
  "service:repair": ["aircond-troubleshooting-guide", "aircond-repair-or-replace"],
  "service:gasTopUp": ["aircond-gas-leak-check", "aircond-gas-price-malaysia-2026"],
  "service:maintenance": ["aircond-amc-vs-one-time-service", "wall-mounted-aircond-monthly-check"],
  "service:residential": ["aircond-rental-airbnb-servicing"],
  "service:commercial": ["commercial-vs-residential-aircond-service", "commercial-hvac-maintenance"],
  "problem:notCooling": ["aircond-not-cold-causes", "new-aircond-not-cold-first-month"],
  "problem:waterLeaking": ["wall-mounted-aircond-water-dripping", "aircond-water-leaking-causes"],
  "problem:notTurningOn": ["aircond-blinking-light-error-codes"],
  "problem:noisy": ["aircond-noise-causes", "cassette-aircond-rattling-after-service"],
  "problem:badSmell": ["aircond-smelly-causes", "aircond-mould-prevention"],
  "problem:freezing": ["wall-mounted-aircond-freezing-up", "aircond-gas-leak-check"],
  "problem:weakAirflow": ["diy-cleaning-vs-chemical-wash", "post-haze-aircond-cleaning"],
  "problem:compressor": ["aircond-repair-or-replace"],
  "problem:pcb": ["aircond-blinking-light-error-codes"],
  "problem:remote": ["aircond-remote-guide"],
  "problem:switchingOff": ["aircond-3-minute-rule"],
  "problem:tripping": ["aircond-tripping-breaker"],
};

const allocations = new Map<string, BlogPost[]>();
const placements = new Map<string, number>();

function bump(post: BlogPost) {
  placements.set(post.slug, (placements.get(post.slug) ?? 0) + 1);
}

function allocate() {
  const slots = [
    ...serviceRouteKeys.map((key) => ({
      id: `service:${key}`,
      entries: candidates(key, "services"),
      cap: SLOTS.service,
    })),
    ...problemRouteKeys.map((key) => ({
      id: `problem:${key}`,
      entries: candidates(key, "problems"),
      cap: SLOTS.problem,
    })),
  ].filter((slot) => slot.entries.length > 0);

  for (const slot of slots) allocations.set(slot.id, []);

  // Pinned leads first, so the obvious article is always on its own page.
  for (const slot of slots) {
    for (const slug of PINNED[slot.id] ?? []) {
      const entry = slot.entries.find((candidate) => candidate.post.slug === slug);
      if (!entry) continue;
      allocations.get(slot.id)!.push(entry.post);
      bump(entry.post);
    }
  }

  let progress = true;
  while (progress) {
    progress = false;
    for (const slot of slots) {
      const chosen = allocations.get(slot.id)!;
      if (chosen.length >= slot.cap) continue;
      const next = slot.entries
        .filter((entry) => !chosen.includes(entry.post))
        .sort(
          (a, b) =>
            a.weight - b.weight ||
            (placements.get(a.post.slug) ?? 0) - (placements.get(b.post.slug) ?? 0) ||
            hash(`${a.post.slug}|${slot.id}`) - hash(`${b.post.slug}|${slot.id}`),
        )[0];
      if (!next) continue;
      chosen.push(next.post);
      bump(next.post);
      progress = true;
    }
  }

  // Guarantee: every guide reachable from a selling page, the Phase 7 twelve
  // from two, even if a page runs a few links longer.
  const boost = new Set<string>(PHASE_7);
  const serviceSlots = slots.filter((slot) => slot.id.startsWith("service:"));

  /** How closely a slot's own list ranks this post — lower is a better fit. */
  const fit = (slot: (typeof slots)[number], post: BlogPost) =>
    slot.entries.find((entry) => entry.post === post)?.weight ?? Number.MAX_SAFE_INTEGER;

  /**
   * Three passes, widening each time.
   *
   *   roomy   — inside the overflow cap, emptiest page first (the original rule);
   *   service — service pages only, ignoring the cap, emptiest then closest;
   *   closest — any page, the one the post belongs to most closely.
   *
   * The archive outgrew what twenty-one pages can absorb inside the overflow
   * allowance: two guides ended up with no non-blog inbound link at all, and a
   * flat "closest page, no cap" fallback parked them on a low-traffic fault page
   * instead of a selling page. `.qa/guides.mjs` caught both on the seasonal
   * wave. A guide nobody links to is unreachable, and one extra link on a
   * relevant service page is the cheaper of the two problems.
   */
  function place(
    post: BlogPost,
    pool: typeof slots,
    mode: "roomy" | "service" | "closest",
  ) {
    const target = boost.has(post.slug) ? 2 : 1;
    while ((placements.get(post.slug) ?? 0) < target) {
      const homes = pool.filter(
        (slot) =>
          !allocations.get(slot.id)!.includes(post) &&
          slot.entries.some((entry) => entry.post === post) &&
          (mode !== "roomy" || allocations.get(slot.id)!.length < slot.cap + OVERFLOW),
      );
      if (homes.length === 0) return;
      homes.sort((a, b) => {
        if (mode === "closest") return fit(a, post) - fit(b, post);
        if (mode === "service")
          return (
            allocations.get(a.id)!.length - allocations.get(b.id)!.length ||
            fit(a, post) - fit(b, post)
          );
        return allocations.get(a.id)!.length - allocations.get(b.id)!.length;
      });
      allocations.get(homes[0].id)!.push(post);
      bump(post);
    }
  }

  for (const post of posts) place(post, slots, "roomy");
  for (const post of posts) place(post, serviceSlots, "service");
  for (const post of posts) place(post, slots, "closest");
}

allocate();

/** Guides for a service page — dealt by `allocate`, not simply the top N. */
export function guidesForService(key: RouteKey): BlogPost[] {
  return topUp(allocations.get(`service:${key}`) ?? []);
}

/** Guides for a problem page. */
export function guidesForProblem(key: RouteKey): BlogPost[] {
  return topUp(allocations.get(`problem:${key}`) ?? []);
}

/**
 * Two guides minimum. A few keys are named by only one post (the PCB and
 * remote fault pages, and /services/residential, which no post lists directly)
 * — those pages pad from the general set rather than showing an empty block,
 * because an empty block is the thing this pass exists to remove.
 */
function topUp(list: BlogPost[]): BlogPost[] {
  if (list.length >= 2) return list;
  const extra = resolve(guideSets.featured, 3).filter((post) => !list.includes(post));
  return [...list, ...extra].slice(0, 2);
}

const segmentGuideSlugs: Record<string, string[]> = {
  office: [
    "office-aircond-filter-duty",
    "office-aircond-service-kl",
    "commercial-vs-residential-aircond-service",
  ],
  commercialBuilding: [
    "bulk-aircond-servicing-building-plan",
    "aircond-maintenance-budget-per-building",
    "commercial-hvac-maintenance",
  ],
  condominium: ["condo-aircond-installation-rules", "aircond-rental-airbnb-servicing"],
  hotel: [
    "bulk-aircond-servicing-building-plan",
    "commercial-hvac-maintenance",
    "cassette-aircond-drain-pump-failure",
  ],
  restaurant: ["commercial-hvac-maintenance", "aircond-smelly-causes"],
  shoppingMall: ["commercial-hvac-maintenance", "ceiling-cassette-servicing"],
  retailShop: ["shoplot-office-aircond-installation", "commercial-vs-residential-aircond-service"],
  factory: ["commercial-hvac-maintenance", "aircond-scope-of-work-tender"],
  warehouse: ["commercial-hvac-maintenance", "aircond-scope-of-work-tender"],
  school: ["commercial-hvac-maintenance", "office-aircond-filter-duty"],
  clinic: ["commercial-hvac-maintenance", "aircond-mould-prevention"],
  propertyManagement: [
    "aircond-maintenance-budget-per-building",
    "bulk-aircond-servicing-building-plan",
    "landlord-or-tenant-aircond-repairs",
  ],
  facilityManagement: [
    "bulk-aircond-servicing-building-plan",
    "aircond-scope-of-work-tender",
    "aircond-maintenance-budget-per-building",
  ],
};

/**
 * Equipment-service pages (`/services/chemical-wash/ceiling-cassette`). The
 * right guide depends on both the system and the job, so this is a two-level
 * map: system → service → slugs, with a default per system.
 */
const unitGuideSlugs: Record<string, Record<string, string[]>> = {
  wall: {
    default: ["wall-mounted-aircond-service-walkthrough", "wall-mounted-aircond-monthly-check"],
    install: ["single-split-vs-multi-split", "aircond-installation-checklist"],
    overhaul: ["signs-aircond-needs-overhaul", "what-kills-a-wall-mounted-aircond"],
    wash: ["diy-cleaning-vs-chemical-wash", "wall-mounted-aircond-service-walkthrough"],
    basic: ["wall-mounted-aircond-monthly-check", "wall-mounted-aircond-water-dripping"],
  },
  cassette: {
    default: ["ceiling-cassette-1-way-2-way-4-way", "ceiling-cassette-servicing"],
    install: ["drain-pump-vs-gravity-drain", "single-split-vs-multi-split"],
    overhaul: ["signs-aircond-needs-overhaul", "cassette-aircond-rattling-after-service"],
    wash: ["diy-cleaning-vs-chemical-wash", "cassette-aircond-drain-pump-failure", "drain-pump-vs-gravity-drain"],
    basic: ["cassette-aircond-drain-pump-failure", "office-aircond-filter-duty"],
  },
};

/*
 * Brand pages carry the comparison that names that brand. Two slots each, and
 * the pair on a brand page always includes the comparison page it appears in,
 * so a reader who lands on a brand can see it argued against its nearest rival
 * instead of being told it is the best.
 */
const brandGuideSlugs: Record<string, string[]> = {
  daikin: ["daikin-vs-panasonic", "mitsubishi-electric-vs-daikin"],
  panasonic: ["daikin-vs-panasonic", "panasonic-vs-midea"],
  mitsubishi: ["mitsubishi-electric-vs-daikin", "daikin-vs-panasonic"],
  acson: ["acson-vs-york", "cassette-wash-vs-overhaul"],
  york: ["acson-vs-york", "cassette-wash-vs-overhaul"],
  midea: ["panasonic-vs-midea", "daikin-vs-panasonic"],
  haier: ["panasonic-vs-midea", "best-aircond-brands-malaysia-2026"],
};

const fallbackBrandGuideSlugs = ["best-aircond-brands-malaysia-2026", "aircond-warranty-guide"];

/**
 * Fixed sets. These are the pages where a customer is deciding rather than
 * troubleshooting, so the links are chosen for usefulness, not volume.
 */
export const guideSets = {
  pricing: [
    "aircond-service-price-malaysia-2026",
    "aircond-gas-price-malaysia-2026",
    "r32-vs-r410a",
    "aircond-repair-or-replace",
    "cheap-aircond-service-vouchers-and-ads",
  ],
  /* The FAQ page answers questions, so the band opens with the question people
     most often ask before booking anything: one outdoor unit or three. */
  faq: ["single-split-vs-multi-split", "aircond-installation-checklist", "how-often-to-service-aircond"],
  areas: ["aircond-service-near-me-guide", "aircond-service-price-malaysia-2026"],
  bulk: ["bulk-aircond-servicing-malaysia", "aircond-scope-of-work-tender"],
  /* The calculators hub is where someone is choosing a size, so the band opens
     with the two bedroom bands and how to tell them apart. */
  tools: ["1-0-hp-vs-1-5-hp-bedroom", "aircond-hp-room-size-guide", "aircond-electricity-cost-per-hour"],
  /** The three a first-time visitor should read before anything else. */
  featured: [
    "wall-mounted-aircond-monthly-check",
    "aircond-service-price-malaysia-2026",
    "aircond-not-cold-causes",
  ],
} as const;

const bySlug = new Map(posts.map((post) => [post.slug, post]));

function resolve(slugs: readonly string[], limit: number): BlogPost[] {
  const found: BlogPost[] = [];
  for (const slug of slugs) {
    const post = bySlug.get(slug);
    if (post && !found.includes(post)) found.push(post);
    if (found.length === limit) break;
  }
  return found;
}

/**
 * Area pages. An area's guide block is built from the kind of premises that
 * actually exist there — an area full of shoplots and offices gets the
 * commercial guides, a condo estate gets the condominium ones — so ninety
 * areas do not all point at the same two posts.
 */
export function guidesForArea(segmentKeys: readonly string[], limit = 2): BlogPost[] {
  const out: BlogPost[] = [];
  for (const key of segmentKeys) {
    for (const post of guidesForSegment(key, 3)) {
      if (!out.includes(post)) out.push(post);
      if (out.length === limit) return out;
    }
  }
  return out.length ? out : resolve(guideSets.areas, limit);
}

export function guidesForSegment(key: string, limit = 3): BlogPost[] {
  return resolve(segmentGuideSlugs[key] ?? [], limit);
}

export function guidesForUnit(systemKey: string, serviceKey: string, limit = 2): BlogPost[] {
  const perSystem = unitGuideSlugs[systemKey];
  if (!perSystem) return [];
  return resolve(perSystem[serviceKey] ?? perSystem.default ?? [], limit);
}

export function guidesForBrand(slug: string, limit = 2): BlogPost[] {
  return resolve(brandGuideSlugs[slug] ?? fallbackBrandGuideSlugs, limit);
}

export function guideSet(
  key: keyof typeof guideSets,
  limit = guideSets[key].length,
): BlogPost[] {
  return resolve(guideSets[key], limit);
}

/** Every slug this module can render — used by `.qa/guides.mjs`. */
export function allMappedSlugs(): { where: string; slug: string }[] {
  const out: { where: string; slug: string }[] = [];
  for (const [key, slugs] of Object.entries(segmentGuideSlugs)) {
    for (const slug of slugs) out.push({ where: `segment:${key}`, slug });
  }
  for (const [system, services] of Object.entries(unitGuideSlugs)) {
    for (const [service, slugs] of Object.entries(services)) {
      for (const slug of slugs) out.push({ where: `unit:${system}/${service}`, slug });
    }
  }
  for (const [key, slugs] of Object.entries(brandGuideSlugs)) {
    for (const slug of slugs) out.push({ where: `brand:${key}`, slug });
  }
  for (const slug of fallbackBrandGuideSlugs) out.push({ where: "brand:*", slug });
  for (const [key, slugs] of Object.entries(guideSets)) {
    for (const slug of slugs) out.push({ where: `set:${key}`, slug });
  }
  return out;
}
