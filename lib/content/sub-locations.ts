import type { AreaContent, Faq } from "@/lib/content/types";
import { getArea, publishedAreas } from "@/lib/content/areas";
import { href } from "@/lib/i18n/routes";
import type { Locale } from "@/lib/i18n/config";
import { priceText, unitGroups, unitTypeLabels } from "@/lib/pricing";
import { SUB_LOCATIONS_A, type SubLocationData } from "@/lib/content/sub-locations-a";
import { SUB_LOCATIONS_B } from "@/lib/content/sub-locations-b";
import { chemicalWash } from "@/lib/content/services-a";

/**
 * Sub-locations — the fifth Wave 1 family.
 *
 * A sub-location is a named place *inside* a published area: the taman, the
 * shop-lot row, the block cluster that a customer actually says on the phone.
 * The rule for publishing one is the same rule the brand families use: the
 * place has to be named in our own area content — the `buildings` array or the
 * intro — because that line is the evidence the page quotes and the only reason
 * the page can say something the area page does not already say.
 *
 * URL: `/<areas-prefix>/<area>/<place-slug>`, three segments, sitting beside the
 * area × service pages whose leaf is one of three known words and the brand ×
 * area pages whose leaf is a published brand. A place slug is neither, so the
 * router can tell all three apart from the segment itself.
 */

export type SubLocation = SubLocationData;

export const subLocations: SubLocation[] = [...SUB_LOCATIONS_A, ...SUB_LOCATIONS_B];

export function subLocationHref(locale: Locale, areaSlug: string, slug: string): string {
  return `${href(locale, "serviceAreas")}/${areaSlug}/${slug}`;
}

export function getSubLocation(areaSlug: string, slug: string): SubLocation | undefined {
  return subLocations.find((entry) => entry.area === areaSlug && entry.slug === slug);
}

export function subLocationsForArea(areaSlug: string): SubLocation[] {
  return subLocations.filter((entry) => entry.area === areaSlug);
}

export function subLocationPairs(): { area: AreaContent; place: SubLocation }[] {
  return subLocations.flatMap((place) => {
    const area = getArea(place.area);
    return area ? [{ area, place }] : [];
  });
}

/** The line in our own area content that names this place, in the reader's language. */
function evidenceFor(area: AreaContent, place: SubLocation, locale: Locale): string | null {
  const needle = place.name.toLowerCase();
  const buildings = area.buildings?.[locale] ?? [];
  const hit = buildings.find((entry) => entry.toLowerCase().includes(needle));
  if (hit) return hit;
  const intro = area.intro?.[locale] ?? [];
  const introHit = intro.find((entry) => entry.toLowerCase().includes(needle));
  if (introHit) {
    /* Keep the sentence that carries the name, not the whole paragraph. */
    const sentences = introHit.split(/(?<=\.)\s+/);
    return sentences.find((sentence) => sentence.toLowerCase().includes(needle)) ?? null;
  }
  return null;
}

export interface SubLocationCopy {
  h1: string;
  lead: string;
  placeTitle: string;
  evidence: string | null;
  note: string;
  contextParagraphs: string[];
  includesTitle: string;
  includes: string[];
  issuesTitle: string;
  issues: { title: string; body: string }[];
  accessTitle: string;
  access: string[];
  priceTitle: string;
  priceRows: { label: string; price: string }[];
  priceNote: string;
  faqTitle: string;
  faqs: Faq[];
  siblingsTitle: string;
  siblings: { href: string; label: string }[];
  services: { href: string; label: string }[];
  parentAreaHref: string;
}

const COPY = {
  en: {
    placeTitle: "What this place is made of",
    issuesTitle: "Why units here need work",
    accessTitle: "Access we plan around",
    priceTitle: "Chemical wash price here",
    priceNote:
      "The same published rate as the rest of the area and the rest of the valley — capacity and unit type decide the figure, never the postcode.",
    includesTitle: "What a chemical wash here covers",
    faqTitle: "This place — answered",
    siblingsTitle: "Other places in this area",
    servicesTitle: "Book by service in this area",
    priceList: "Full price list",
  },
  ms: {
    placeTitle: "Apa yang membentuk tempat ini",
    issuesTitle: "Kenapa unit di sini perlukan kerja",
    accessTitle: "Akses yang kami rancang",
    priceTitle: "Harga cuci kimia di sini",
    priceNote:
      "Kadar diterbitkan yang sama seperti seluruh kawasan dan seluruh lembah — kapasiti dan jenis unit menentukan angka, bukan poskod.",
    includesTitle: "Apa yang diliputi cuci kimia di sini",
    faqTitle: "Tempat ini — dijawab",
    siblingsTitle: "Tempat lain di kawasan ini",
    servicesTitle: "Tempah mengikut perkhidmatan di kawasan ini",
    priceList: "Senarai harga penuh",
  },
  zh: {
    placeTitle: "这个地方由什么组成",
    issuesTitle: "这里的机器为什么要修",
    accessTitle: "我们会预先算好的进场条件",
    priceTitle: "这里的化学清洗价格",
    priceNote: "跟整个区域、整个谷一样，按公布价目表 —— 决定数字的是冷量和机型，不是邮编。",
    includesTitle: "这里的化学清洗包含什么",
    faqTitle: "这个地方 —— 答疑",
    siblingsTitle: "这一带的其他地方",
    servicesTitle: "按服务预约这个区域",
    priceList: "完整价目表",
  },
} as const;

function hash(value: string): number {
  let h = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    h ^= value.charCodeAt(index);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

export function subLocationCopy(area: AreaContent, place: SubLocation, locale: Locale): SubLocationCopy {
  const c = COPY[locale];
  const seed = hash(`${area.slug}:${place.slug}`);
  const evidence = evidenceFor(area, place, locale);

  const h1 =
    locale === "zh"
      ? `${place.name}空调服务`
      : locale === "ms"
        ? `Servis aircond ${place.name}`
        : `${place.name} air-cond service`;

  const priceRows = unitGroups("Chemical Wash")
    .filter((group) => group.unitType === "wall" || group.unitType === "cassette")
    .flatMap((group) =>
      group.rows.map((row) => ({
        label: `${unitTypeLabels[group.unitType][locale]} ${row.hp ?? ""}`.trim(),
        price: priceText(row),
      })),
    );

  const intro = area.intro?.[locale] ?? [];
  /* Two of the area's own paragraphs, never the same one twice. */
  const contextParagraphs = intro.length
    ? Array.from(new Set([intro[seed % intro.length], intro[(seed + 1) % intro.length]]))
    : [];
  const firstPrice = priceRows[0]?.price ?? "";
  const issue = area.localIssues?.[locale]?.[0];
  const issue2 = area.localIssues?.[locale]?.[1];
  const issue3 = area.localIssues?.[locale]?.[2];
  const excludes = chemicalWash.excludes[locale];

  const lead =
    locale === "zh"
      ? `${place.name}在${area.name.zh}内 —— 清洗、保养与安装，按公布价目表，壁挂机 ${firstPrice} 起。上门前书面报价。`
      : locale === "ms"
        ? `${place.name} terletak dalam ${area.name.ms} — cuci kimia, servis dan pemasangan pada kadar diterbitkan, unit dinding dari ${firstPrice}. Sebut harga bertulis sebelum lawatan.`
        : `${place.name} sits inside ${area.name.en} — chemical wash, servicing and installation at the published rate, a wall-mounted unit from ${firstPrice}, quoted in writing before the visit.`;

  const priceNote = c.priceNote;

  const faqs: Faq[] =
    locale === "zh"
      ? [
          {
            question: `${place.name} 有上门做空调吗？`,
            answer: `有。${place.name}在${area.name.zh}的范围内，收费跟区内其他地点一样。进出要看：${
              area.access?.zh?.[0]?.replace(/。$/, "") ?? "停车与门禁安排"
            }。`,
          },
          {
            question: `${place.name} 的机器大概多久要洗一次？`,
            answer: `${place.note.zh.split("。")[0]}。按经验，这一步做完，间隔就在 6–12 个月之间 —— 取决于风口有没有味、风量有没有掉。`,
          },
          {
            question: `${place.name} 报价怎么算？`,
            answer: `按台、按冷量，不按地址：壁挂机 ${firstPrice} 起，卡式机另有一行。加长铜管、挂架这些按公布价另计，加之前先讲清楚。`,
          },
        ]
      : locale === "ms"
        ? [
            {
              question: `Adakah anda datang ke ${place.name}?`,
              answer: `Ya. ${place.name} berada dalam ${area.name.ms}, pada kadar yang sama seperti seluruh kawasan. Yang perlu dirancang ialah akses: ${
                area.access?.ms?.[0]?.replace(/\.$/, "") ?? "peraturan parkir dan lif"
              }.`,
            },
            {
              question: `Berapa kerap unit di ${place.name} perlu dicuci?`,
              answer: `${place.note.ms.split(". ")[0]}. Berdasarkan itu, selang cucian di sini 6–12 bulan — bergantung pada sama ada penyembur berbau atau aliran udara menurun.`,
            },
            {
              question: `Apa yang tidak termasuk dalam harga cuci di ${place.name}?`,
              answer: `${excludes.join(" ")} Semua ini hanya ditambah selepas sebut harga bertulis, bukan pada hari lawatan.`,
            },
            {
              question: `Bagaimana harga di ${place.name} dikira?`,
              answer: `Setiap unit mengikut kapasiti, bukan alamat: unit dinding dari ${firstPrice}, cassette pada baris berasingan. Tembaga tambahan dan braket disebut pada kadar diterbitkan sebelum ditambah.`,
            },
          ]
        : [
            {
              question: `Do you come out to ${place.name}?`,
              answer: `Yes — ${place.name} is inside ${area.name.en}, at the same rate as the rest of the area. What needs planning is access: ${
                area.access?.en?.[0]?.replace(/\.$/, "") ?? "parking and lift rules"
              }.`,
            },
            {
              question: `How often does a unit in ${place.name} need washing?`,
              answer: `${place.note.en.split(". ")[0]}. On that basis the interval here is 6–12 months — set by whether the vent smells or the airflow has dropped, not by the calendar.`,
            },
            {
              question: `What is not included in a wash at ${place.name}?`,
              answer: `${excludes.join(" ")} None of these is added without a written quotation first — the wash itself stays at the published figure.`,
            },
            {
              question: `How is a ${place.name} job priced?`,
              answer: `Per unit by capacity, not by address: a wall-mounted unit from ${firstPrice}, cassettes on a separate row. Extra copper and brackets are quoted from the published line before anything is added.`,
            },
          ];

  const siblings = subLocationsForArea(area.slug)
    .filter((entry) => entry.slug !== place.slug)
    .map((entry) => ({ href: subLocationHref(locale, area.slug, entry.slug), label: entry.name }));

  return {
    h1,
    lead,
    placeTitle: c.placeTitle,
    evidence,
    note: place.note[locale],
    contextParagraphs,
    includesTitle: `${c.includesTitle} — ${place.name}`,
    includes: chemicalWash.includes[locale],
    issuesTitle: c.issuesTitle,
    issues: [issue, issue2, issue3].filter((entry): entry is { title: string; body: string } => Boolean(entry)),
    accessTitle: c.accessTitle,
    access: area.access?.[locale] ?? [],
    priceTitle: c.priceTitle,
    priceRows,
    priceNote,
    faqTitle: c.faqTitle,
    faqs,
    siblingsTitle: c.siblingsTitle,
    siblings,
    services: [],
    parentAreaHref: `${href(locale, "serviceAreas")}/${area.slug}`,
  };
}

/** Every published area that has at least one sub-location — used by the area page. */
export function areasWithSubLocations(): string[] {
  return [...new Set(subLocations.map((entry) => entry.area))];
}

/** Guard for the route: the parent area must be published too. */
export function hasSubLocations(areaSlug: string): boolean {
  return publishedAreas.some((area) => area.slug === areaSlug && subLocationsForArea(areaSlug).length > 0);
}
