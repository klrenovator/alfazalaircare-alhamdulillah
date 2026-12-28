import type { AreaContent, Faq } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n/config";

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
import {
  klSentral,
  kampungSungaiPenchala,
  sentul,
  tamanTunDrIsmail,
  titiwangsa,
} from "@/lib/content/areas/kl-tiers";
import {
  ampangJaya,
  bangi,
  banting,
  kualaSelangor,
  rawang,
  semenyih,
  sepang,
} from "@/lib/content/areas/selangor-tiers";
import {
  kampungMelayuAmpang,
  kotaDamansara,
  kotaKemuning,
  portKlang,
  setiaAlam,
  ss15SubangJaya,
} from "@/lib/content/areas/selangor-local";
import {
  bandarMenjalara,
  bukitJalil,
  desaParkcity,
  keramat,
  segambut,
  sriHartamas,
} from "@/lib/content/areas/kl-expansion";
import {
  jinjang,
  salakSouth,
  setiawangsa,
  sungaiBesi,
} from "@/lib/content/areas/kl-expansion-b";
import {
  dengkil,
  kundang,
  kuang,
  putrajayaPrecincts,
  salakTinggi,
} from "@/lib/content/areas/selangor-expansion-f";
import {
  elmina,
  kapar,
  meru,
  setiaEcoPark,
} from "@/lib/content/areas/selangor-expansion-e";
import {
  denaiAlam,
  mutiaraDamansara,
  pandanIndah,
  pandanPerdana,
  tropicana,
} from "@/lib/content/areas/selangor-expansion-d";
import {
  balakong,
  bandarMahkotaCheras,
  beranang,
  serdang,
  sungaiLong,
  tamanEquine,
} from "@/lib/content/areas/selangor-expansion-c";
import {
  bandarBotanic,
  bukitAntarabangsa,
  bukitTinggi,
  gombakSetia,
  pandamaran,
  tamanMelawati,
  uluKlang,
} from "@/lib/content/areas/selangor-expansion-b";
import {
  araDamansara,
  bandarSriDamansara,
  bukitJelutong,
  damansaraDamai,
  kelanaJaya,
  sungaiBuloh,
} from "@/lib/content/areas/selangor-expansion";
import {
  bandarUtama,
  kampungAttap,
  kampungJawa,
  kampungPandan,
  putraHeights,
  sriPetaling,
  tamanDesa,
} from "@/lib/content/areas/tiers-fill";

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
  sentul,
  titiwangsa,
  tamanTunDrIsmail,
  tamanDesa,
  sriPetaling,
  kampungSungaiPenchala,
  kampungPandan,
  kampungAttap,
  kampungJawa,
  klSentral,
  bukitJalil,
  sriHartamas,
  desaParkcity,
  bandarMenjalara,
  segambut,
  keramat,
  setiawangsa,
  sungaiBesi,
  salakSouth,
  jinjang,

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
  kotaDamansara,
  kampungMelayuAmpang,
  ampangJaya,
  bangi,
  semenyih,
  rawang,
  kualaSelangor,
  banting,
  sepang,
  kotaKemuning,
  setiaAlam,
  ss15SubangJaya,
  portKlang,
  bandarUtama,
  putraHeights,
  kelanaJaya,
  araDamansara,
  bandarSriDamansara,
  damansaraDamai,
  bukitJelutong,
  sungaiBuloh,
  tamanMelawati,
  gombakSetia,
  bukitAntarabangsa,
  uluKlang,
  bukitTinggi,
  bandarBotanic,
  pandamaran,
  balakong,
  sungaiLong,
  bandarMahkotaCheras,
  serdang,
  tamanEquine,
  beranang,
  pandanIndah,
  pandanPerdana,
  tropicana,
  mutiaraDamansara,
  denaiAlam,
  setiaEcoPark,
  elmina,
  meru,
  kapar,
  kuang,
  kundang,
  dengkil,
  salakTinggi,
  putrajayaPrecincts,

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

/**
 * Every area page has to answer at least three questions in FAQPage schema.
 *
 * The hand-written pairs are the local ones — the letter of the estate, which
 * blocks take a ladder. Where a page carries fewer than three, these fill the
 * gap from the area's own data: what the building needs before the van
 * arrives, which fault is more common here, and which unit types dominate.
 * Nothing below invents a fact the page does not already state.
 */
const accessQuestion: Record<Locale, (name: string) => string> = {
  en: (name) => `What does the building need before you arrive in ${name}?`,
  ms: (name) => `Apa yang perlu disediakan oleh bangunan sebelum kami tiba di ${name}?`,
  zh: (name) => `${name}的楼宇在你们上门之前需要办哪些手续？`,
};

const faultQuestion: Record<Locale, (name: string) => string> = {
  en: (name) => `Which faults come up more often in ${name}?`,
  ms: (name) => `Kerosakan apa yang lebih kerap berlaku di ${name}?`,
  zh: (name) => `${name}更常见的是哪些故障？`,
};

const unitQuestion: Record<Locale, (name: string) => string> = {
  en: (name) => `Which unit types do you meet most in ${name}?`,
  ms: (name) => `Jenis unit apa yang paling banyak kami temui di ${name}?`,
  zh: (name) => `${name}最常见的机组类型有哪些？`,
};

export function areaFaqs(area: AreaContent, locale: Locale): Faq[] {
  const written = area.faqs?.[locale] ?? [];
  if (written.length >= 3) return written;

  const end = locale === "zh" ? "。" : ".";
  const connector = locale === "zh" ? "；" : "; ";
  const list = locale === "zh" ? "、" : ", ";
  const strip = (line: string) => line.trim().replace(/[.;。；]+$/, "");
  const name = area.name[locale];

  const pool: Faq[] = [];

  const access = (area.access?.[locale] ?? []).slice(0, 2);
  if (access.length) {
    pool.push({
      question: accessQuestion[locale](name),
      answer: access.map(strip).join(connector) + end,
    });
  }

  const issue = area.localIssues?.[locale]?.[0];
  if (issue) {
    pool.push({
      question: faultQuestion[locale](name),
      answer: `${strip(issue.title)}: ${strip(issue.body)}${end}`,
    });
  }

  const buildings = (area.buildings?.[locale] ?? []).slice(0, 4);
  if (buildings.length) {
    pool.push({
      question: unitQuestion[locale](name),
      answer: buildings.map(strip).join(list) + end,
    });
  }

  return [...written, ...pool.slice(0, 3 - written.length)];
}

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

/**
 * Settlement tiers, largest to smallest. This is the order the index page uses,
 * because "where do you cover" is a question people ask by scale: the city they
 * live in, then the neighbourhood inside it, then the shop-lot row they work in.
 */
export const kindOrder: AreaContent["kind"][] = [
  "metro",
  "city",
  "subcity",
  "town",
  "subtown",
  "commercial",
  "kampung",
  "district",
  "landmark",
];

export interface AreaTierGroup {
  kind: AreaContent["kind"];
  areas: AreaContent[];
}

export interface AreaGroup {
  region: string;
  regionLabel: Record<"en" | "ms" | "zh", string>;
  areas: AreaContent[];
  /** The same areas, split by settlement tier, in `kindOrder`. */
  tiers: AreaTierGroup[];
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
    .map(([region, list]) => {
      const byName = [...list].sort((a, b) => a.name.en.localeCompare(b.name.en));
      const tiers = kindOrder
        .map((kind) => ({ kind, areas: byName.filter((area) => area.kind === kind) }))
        .filter((tier) => tier.areas.length > 0);

      return {
        region,
        regionLabel: list[0].region,
        areas: byName,
        tiers,
      };
    });
}
