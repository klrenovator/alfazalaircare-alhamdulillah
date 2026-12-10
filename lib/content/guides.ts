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

/** Posts that name this key, most relevant first (position, then newest). */
function candidates(
  key: RouteKey,
  field: "services" | "problems",
): BlogPost[] {
  return posts
    .filter((post) => post.related[field].includes(key))
    .map((post) => ({ post, weight: post.related[field].indexOf(key) }))
    .sort((a, b) =>
      a.weight === b.weight ? byPriority(a.post, b.post) : a.weight - b.weight,
    )
    .map((entry) => entry.post);
}

/*
 * Allocation.
 *
 * Sixty posts, twenty-one selling pages. Simply taking the top N per page
 * leaves the tail of the library unlinked — which is exactly what happened
 * before this pass, when the only inbound links came from /blog. So the slots
 * are dealt rather than won:
 *
 *   1. every page takes its single most relevant guide first;
 *   2. remaining slots go to whichever candidate is currently least linked,
 *      so the pages between them cover the whole library;
 *   3. a final pass gives any post still under two placements a second home,
 *      even if that page has to carry one extra link.
 *
 * The result is computed once at module load, is deterministic, and is the
 * same in every build — no randomness, no per-request work.
 */
const SLOTS = { service: 6, problem: 4 } as const;
/** How far a page may go over its slots to keep a post reachable. */
const OVERFLOW = 3;
const MIN_PER_POST = 1;
/** The twelve Phase 7 articles get a second home: they are the newest work. */
const PRIORITY_PER_POST = 2;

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

const allocations = new Map<string, BlogPost[]>();
const placements = new Map<string, number>();

function bump(post: BlogPost) {
  placements.set(post.slug, (placements.get(post.slug) ?? 0) + 1);
}

function allocate() {
  const slots: { id: string; list: BlogPost[]; cap: number }[] = [
    ...serviceRouteKeys.map((key) => ({
      id: `service:${key}`,
      list: candidates(key, "services"),
      cap: SLOTS.service,
    })),
    ...problemRouteKeys.map((key) => ({
      id: `problem:${key}`,
      list: candidates(key, "problems"),
      cap: SLOTS.problem,
    })),
  ].filter((slot) => slot.list.length > 0);

  for (const slot of slots) allocations.set(slot.id, []);

  // 1. the closest match, on every page.
  for (const slot of slots) {
    const lead = slot.list[0];
    allocations.get(slot.id)!.push(lead);
    bump(lead);
  }

  // 2. fill the rest, least-linked first.
  let progress = true;
  while (progress) {
    progress = false;
    for (const slot of slots) {
      const chosen = allocations.get(slot.id)!;
      if (chosen.length >= slot.cap) continue;
      const next = slot.list
        .filter((post) => !chosen.includes(post))
        .sort(
          (a, b) =>
            (placements.get(a.slug) ?? 0) - (placements.get(b.slug) ?? 0) ||
            hash(`${a.slug}|${slot.id}`) - hash(`${b.slug}|${slot.id}`),
        )[0];
      if (!next) continue;
      chosen.push(next);
      bump(next);
      progress = true;
    }
  }

  // 3. guarantee: every guide is reachable from at least one selling page, and
  //    the Phase 7 articles from two, even if a page ends up a link longer.
  const boost = new Set<string>(PHASE_7);
  for (const post of posts) {
    const target = boost.has(post.slug) ? PRIORITY_PER_POST : MIN_PER_POST;
    while ((placements.get(post.slug) ?? 0) < target) {
      const home = slots
        .filter(
          (slot) =>
            slot.list.includes(post) &&
            !allocations.get(slot.id)!.includes(post) &&
            allocations.get(slot.id)!.length < slot.cap + OVERFLOW,
        )
        .sort((a, b) => allocations.get(a.id)!.length - allocations.get(b.id)!.length)[0];
      if (!home) break;
      allocations.get(home.id)!.push(post);
      bump(post);
    }
  }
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
    "commercial-hvac-maintenance",
    "aircond-scope-of-work-tender",
    "aircond-amc-vs-one-time-service",
  ],
  condominium: ["condo-aircond-installation-rules", "aircond-rental-airbnb-servicing"],
  hotel: ["commercial-hvac-maintenance", "cassette-aircond-drain-pump-failure"],
  restaurant: ["commercial-hvac-maintenance", "aircond-smelly-causes"],
  shoppingMall: ["commercial-hvac-maintenance", "ceiling-cassette-servicing"],
  retailShop: ["shoplot-office-aircond-installation", "commercial-vs-residential-aircond-service"],
  factory: ["commercial-hvac-maintenance", "aircond-scope-of-work-tender"],
  warehouse: ["commercial-hvac-maintenance", "aircond-scope-of-work-tender"],
  school: ["commercial-hvac-maintenance", "office-aircond-filter-duty"],
  clinic: ["commercial-hvac-maintenance", "aircond-mould-prevention"],
  propertyManagement: ["landlord-or-tenant-aircond-repairs", "aircond-handover-defects-dlp"],
  facilityManagement: ["aircond-scope-of-work-tender", "landlord-or-tenant-aircond-repairs"],
};

/**
 * Equipment-service pages (`/services/chemical-wash/ceiling-cassette`). The
 * right guide depends on both the system and the job, so this is a two-level
 * map: system → service → slugs, with a default per system.
 */
const unitGuideSlugs: Record<string, Record<string, string[]>> = {
  wall: {
    default: ["wall-mounted-aircond-service-walkthrough", "wall-mounted-aircond-monthly-check"],
    install: ["aircond-installation-checklist", "aircond-installation-mistakes"],
    overhaul: ["signs-aircond-needs-overhaul", "what-kills-a-wall-mounted-aircond"],
    wash: ["diy-cleaning-vs-chemical-wash", "wall-mounted-aircond-service-walkthrough"],
    basic: ["wall-mounted-aircond-monthly-check", "wall-mounted-aircond-water-dripping"],
  },
  cassette: {
    default: ["ceiling-cassette-1-way-2-way-4-way", "ceiling-cassette-servicing"],
    install: ["aircond-installation-checklist", "shoplot-office-aircond-installation"],
    overhaul: ["signs-aircond-needs-overhaul", "cassette-aircond-rattling-after-service"],
    wash: ["diy-cleaning-vs-chemical-wash", "cassette-aircond-drain-pump-failure"],
    basic: ["cassette-aircond-drain-pump-failure", "office-aircond-filter-duty"],
  },
};

const brandGuideSlugs: Record<string, string[]> = {
  daikin: ["daikin-vs-panasonic", "best-aircond-brands-malaysia-2026"],
  panasonic: ["daikin-vs-panasonic", "best-aircond-brands-malaysia-2026"],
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
    "aircond-repair-or-replace",
    "cheap-aircond-service-vouchers-and-ads",
  ],
  faq: ["aircond-installation-checklist", "how-often-to-service-aircond", "aircond-service-price-malaysia-2026"],
  areas: ["aircond-service-near-me-guide", "aircond-service-price-malaysia-2026"],
  bulk: ["bulk-aircond-servicing-malaysia", "aircond-scope-of-work-tender"],
  tools: ["aircond-hp-room-size-guide", "aircond-electricity-cost-per-hour"],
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
