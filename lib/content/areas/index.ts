import type { AreaContent } from "@/lib/content/types";

import { bukitBintang, kualaLumpurCity } from "@/lib/content/areas/kl-core";
import {
  ampang,
  bangsar,
  cheras,
  kampungBaru,
  kepong,
  montKiara,
  setapak,
  wangsaMaju,
} from "@/lib/content/areas/kl-suburbs";
import {
  batuCaves,
  klang,
  petalingJaya,
  puchong,
  selayang,
  shahAlam,
  subangJaya,
} from "@/lib/content/areas/selangor-core";
import {
  cyberjaya,
  damansara,
  kajang,
  putrajaya,
  seriKembangan,
  sunway,
} from "@/lib/content/areas/selangor-towns";

/**
 * Every published area page.
 *
 * Add a new locality by creating its `AreaContent` object and appending it here.
 * Nothing else needs to change: the catch-all route, the sitemap, the language
 * switcher and the area index all read from this array.
 *
 * ORDER: the index page groups by `region`, then by `kind`, then by name, so
 * source order only affects the "nearby" fallback — not the rendered order.
 */
export const areas: AreaContent[] = [
  // ── Kuala Lumpur ────────────────────────────────────────────────────────
  kualaLumpurCity,
  bukitBintang,
  kampungBaru,
  montKiara,
  bangsar,
  cheras,
  setapak,
  wangsaMaju,
  kepong,
  ampang,

  // ── Selangor ────────────────────────────────────────────────────────────
  petalingJaya,
  subangJaya,
  shahAlam,
  puchong,
  klang,
  damansara,
  sunway,
  selayang,
  batuCaves,
  seriKembangan,
  kajang,
  cyberjaya,

  // ── Federal territory ───────────────────────────────────────────────────
  putrajaya,
];

export const areaBySlug = Object.fromEntries(
  areas.map((area) => [area.slug, area]),
) as Record<string, AreaContent>;

export function getArea(slug: string): AreaContent | undefined {
  return areaBySlug[slug];
}

/** Only confirmed areas are generated — see AreaContent.confirmed. */
export const publishedAreas = areas.filter((area) => area.confirmed);

/** Look up several slugs at once, skipping any that are not published. */
export function getNearbyAreas(slugs: string[]): AreaContent[] {
  return slugs
    .map((slug) => areaBySlug[slug])
    .filter((area): area is AreaContent => Boolean(area?.confirmed));
}

/**
 * Group published areas for the index page.
 *
 * Regions are ordered Kuala Lumpur → Selangor → Putrajaya, matching how a
 * customer thinks about "where do you cover".
 */
const regionOrder = ["Kuala Lumpur", "Selangor", "Putrajaya"];

export interface AreaGroup {
  region: string;
  regionLabel: Record<"en" | "ms" | "zh", string>;
  areas: AreaContent[];
}

export function groupedAreas(): AreaGroup[] {
  const buckets = new Map<string, AreaContent[]>();

  for (const area of publishedAreas) {
    const key = area.region.en;
    const bucket = buckets.get(key);
    if (bucket) bucket.push(area);
    else buckets.set(key, [area]);
  }

  return [...buckets.entries()]
    .sort(([a], [b]) => {
      const ai = regionOrder.indexOf(a);
      const bi = regionOrder.indexOf(b);
      return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
    })
    .map(([region, list]) => ({
      region,
      regionLabel: list[0].region,
      areas: [...list].sort((a, b) => a.name.en.localeCompare(b.name.en)),
    }));
}
