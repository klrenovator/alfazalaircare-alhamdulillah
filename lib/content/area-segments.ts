import type { SegmentKey } from "@/lib/content/segments";
import type { AreaContent } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n/config";

/**
 * Which premises pages an area page should point at.
 *
 * The area pages were written before the twelve segment pages existed, so their
 * "services available" row pointed only at the generic service pages and a
 * reader in an industrial part of Shah Alam had no route to the factory page.
 *
 * Ten areas carry a hand-written list, because we know the stock: Cheras is
 * condominiums and shophouses, Klang is warehouses and factories, Putrajaya is
 * government offices. The remaining areas are inferred from the building list
 * that area page already publishes — not from a guess about the neighbourhood,
 * but from what our own copy says is built there. If the copy names nothing the
 * inference recognises, the row falls back to the three premises types that
 * exist almost everywhere.
 */
const curated: Record<string, SegmentKey[]> = {
  cheras: ["condominium", "retailShop", "restaurant", "school"],
  puchong: ["condominium", "retailShop", "office", "school"],
  "shah-alam": ["factory", "warehouse", "office", "school"],
  "petaling-jaya": ["office", "commercialBuilding", "clinic", "restaurant"],
  klang: ["warehouse", "factory", "retailShop", "school"],
  "mont-kiara": ["condominium", "office", "clinic"],
  putrajaya: ["office", "commercialBuilding", "school", "clinic"],
  "subang-jaya": ["office", "commercialBuilding", "retailShop", "clinic"],
  bangsar: ["restaurant", "retailShop", "clinic", "office"],
  setapak: ["condominium", "retailShop", "school", "clinic"],
};

const patterns: { test: RegExp; keys: SegmentKey[] }[] = [
  {
    test: /\b(factory|factories|industrial|warehouse|warehousing|kilang|perindustrian|gudang)\b|工厂|仓库|工业/i,
    keys: ["factory", "warehouse"],
  },
  {
    test: /\b(condominium|condo|apartment|high-rise|highrise|serviced residence|kondominium|pangsapuri)\b|公寓|共管/i,
    keys: ["condominium"],
  },
  {
    test: /\b(shophouse|shop-lot|shop lot|shopfront|shops|kedai|lot kedai)\b|店屋|店铺/i,
    keys: ["retailShop"],
  },
  {
    test: /\b(restaurant|kopitiam|food court|eatery|kedai makan|restoran)\b|餐厅|餐饮/i,
    keys: ["restaurant"],
  },
  {
    test: /\b(office|offices|office tower|corporate|pejabat|korporat)\b|办公/i,
    keys: ["office", "commercialBuilding"],
  },
  {
    test: /\b(school|schools|college|university|campus|sekolah|kolej|universiti)\b|学校|大学/i,
    keys: ["school"],
  },
  {
    test: /\b(clinic|clinics|hospital|medical|dental|klinik|hospital|pergigian)\b|诊所|医院/i,
    keys: ["clinic"],
  },
];

const fallback: SegmentKey[] = ["condominium", "office", "retailShop"];

export function segmentsForArea(area: AreaContent): SegmentKey[] {
  const hand = curated[area.slug];
  if (hand) return hand;

  const haystack = [
    ...area.buildings.en,
    ...area.buildings.ms,
    ...area.buildings.zh,
    area.summary.en,
  ].join(" ");

  const found: SegmentKey[] = [];
  for (const { test, keys } of patterns) {
    if (!test.test(haystack)) continue;
    for (const key of keys) {
      if (!found.includes(key)) found.push(key);
    }
  }

  return found.length ? found.slice(0, 4) : fallback;
}

/** Short chip labels — the full page titles are too long to sit in a row of tags. */
export const segmentShortLabel: Record<SegmentKey, Localized3> = {
  office: { en: "Offices", ms: "Pejabat", zh: "办公室" },
  commercialBuilding: {
    en: "Commercial buildings",
    ms: "Bangunan komersial",
    zh: "商业大楼",
  },
  condominium: { en: "Condominiums", ms: "Kondominium", zh: "公寓" },
  hotel: { en: "Hotels", ms: "Hotel", zh: "酒店" },
  restaurant: { en: "Restaurants", ms: "Restoran", zh: "餐厅" },
  shoppingMall: {
    en: "Shopping malls",
    ms: "Pusat beli-belah",
    zh: "购物中心",
  },
  retailShop: { en: "Shops", ms: "Kedai", zh: "店铺" },
  factory: { en: "Factories", ms: "Kilang", zh: "工厂" },
  warehouse: { en: "Warehouses", ms: "Gudang", zh: "仓库" },
  school: { en: "Schools", ms: "Sekolah", zh: "学校" },
  clinic: { en: "Clinics", ms: "Klinik", zh: "诊所" },
  propertyManagement: {
    en: "Property managers",
    ms: "Pengurusan hartanah",
    zh: "物业管理",
  },
  facilityManagement: {
    en: "Facility managers",
    ms: "Pengurusan fasiliti",
    zh: "设施管理",
  },
};

type Localized3 = Record<Locale, string>;

export const premisesRowLabel: Localized3 = {
  en: "Premises we look after here",
  ms: "Premis yang kami jaga di sini",
  zh: "我们在此服务的场所",
};
