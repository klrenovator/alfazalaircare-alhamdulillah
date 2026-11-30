import type { Locale } from "@/lib/i18n/config";

/**
 * Localised labels for the quote form's select options.
 * The option *values* stay in English because they are database values;
 * only what the visitor reads is translated.
 */
export const serviceOptionLabels: Record<string, Record<Locale, string>> = {
  "chemical-wash": {
    en: "Chemical wash",
    ms: "Cuci kimia",
    zh: "化学清洗",
  },
  "normal-service": {
    en: "Routine servicing",
    ms: "Servis berkala",
    zh: "常规保养",
  },
  "chemical-overhaul": {
    en: "Chemical overhaul",
    ms: "Overhaul kimia",
    zh: "化学大修",
  },
  installation: {
    en: "Installation / relocation",
    ms: "Pemasangan / pemindahan",
    zh: "安装／移机",
  },
  repair: {
    en: "Repair & troubleshooting",
    ms: "Pembaikan & penyelesaian masalah",
    zh: "维修与故障排查",
  },
  "gas-top-up": {
    en: "Gas top-up / piping",
    ms: "Tambah gas / paip",
    zh: "充注冷媒／管路",
  },
  "maintenance-plan": {
    en: "Maintenance plan (home or business)",
    ms: "Pelan penyelenggaraan (rumah atau perniagaan)",
    zh: "保养合约（住家或企业）",
  },
  "not-sure": {
    en: "Not sure — please advise",
    ms: "Tidak pasti — mohon nasihat",
    zh: "不确定 —— 请给我建议",
  },
};

export const propertyTypeLabels: Record<string, Record<Locale, string>> = {
  residential: { en: "Home / residential", ms: "Rumah / kediaman", zh: "住家／住宅" },
  commercial: { en: "Shop, office or commercial", ms: "Kedai, pejabat atau komersial", zh: "店铺、办公室或商业场所" },
};

/** Values accepted by the API — kept in sync with `quoteSchema`. */
export const formServiceValues = Object.keys(serviceOptionLabels);
export const formPropertyValues = Object.keys(propertyTypeLabels);

/**
 * Maps a site service route key to the closest quote-form value, so a visitor
 * arriving from a service page gets the right option pre-selected.
 */
export const routeToFormService: Record<string, string> = {
  installation: "installation",
  servicing: "normal-service",
  chemicalWash: "chemical-wash",
  chemicalOverhaul: "chemical-overhaul",
  repair: "repair",
  gasTopUp: "gas-top-up",
  maintenance: "maintenance-plan",
  residential: "not-sure",
  commercial: "maintenance-plan",
};
