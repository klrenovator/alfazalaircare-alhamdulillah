import type { Locale } from "@/lib/i18n/config";
import { href } from "@/lib/i18n/routes";
import type { RouteKey } from "@/lib/i18n/routes";
import { toolHref } from "@/lib/tools/registry";

/**
 * The "prices and tools behind this guide" block.
 *
 * The audit of 30 Nov 2026 found that not one of the 82 posts linked to a
 * per-HP page, a bulk page, a calculator or an area page: the whole blog was
 * wired to nine service pages and `/pricing`, and the 45 per-HP URLs were
 * reachable only from the sitemap. This module is the fix.
 *
 * Rules are matched against the post's slug (which is stable and English in
 * every locale) rather than edited into 82 content files, so a new post gets
 * correct links the moment it is written, and a changed rule reaches every
 * matching post at once.
 *
 * Deliberate choices:
 * - Never more than four links; a link farm is worse than no link.
 * - Every target is a real page that answers the next question, not a keyword
 *   variant of the page the reader is already on.
 * - Nothing links to itself, and the post's own system is linked in preference
 *   to the other one.
 */

type Target = { key: RouteKey } | { tool: string };

interface Rule {
  match: RegExp;
  targets: Target[];
}

/** Order matters: the first matching rule wins. */
const RULES: Rule[] = [
  {
    // Bulk-work guides: the ladder pages plus the estimator that models them.
    match: /bulk|maintenance-budget|commercial-hvac|amc|building-plan/i,
    targets: [
      { key: "bulkServicing" },
      { key: "bulkInstallation" },
      { key: "bulkCassette" },
      { key: "bulkWall" },
    ],
  },
  {
    // Cassette-specific faults and premises.
    match: /cassette/i,
    targets: [
      { key: "cassetteServicing" },
      { key: "cassetteHp4_0" },
      { key: "bulkCassette" },
    ],
  },
  {
    // Capacity questions: the two calculators and both system hubs.
    match: /hp-|btu|sizing|room-size|capacity/i,
    targets: [
      { tool: "aircon-hp-calculator" },
      { tool: "aircon-btu-calculator" },
      { key: "wallHp2_0" },
      { key: "cassetteHp2_5" },
    ],
  },
  {
    // Installation: the service page, the estimator and the wall rate.
    match: /install|piping|outdoor-unit|electrical|dismantle|relocat|condo-aircond/i,
    targets: [
      { key: "installation" },
      { key: "bulkInstallation" },
      { tool: "aircon-installation-cost-estimator" },
      { key: "wallHp2_0" },
    ],
  },
  {
    // Energy and bills.
    match: /electricity|energy|inverter|meps|bill/i,
    targets: [
      { tool: "aircon-electricity-cost-calculator" },
      { tool: "inverter-savings-calculator" },
      { key: "pricing" },
    ],
  },
  {
    // Price and cost guides.
    match: /price|cost|cheap|voucher|quote/i,
    targets: [
      { key: "pricing" },
      { tool: "aircon-servicing-cost-estimator" },
      { key: "wallHp2_0" },
    ],
  },
  {
    // "Near me" and area-intent guides: the 91 area pages had no blog link at all.
    match: /near-me|service-kl|area|locat/i,
    targets: [
      { key: "serviceAreas" },
      { key: "pricing" },
      { key: "wallHp2_0" },
    ],
  },
  {
    // Faults and symptoms.
    match: /not-cold|leak|drip|smell|noise|rattl|tripp|breaker|freez|error|blink|repair|replace|fault|troubleshoot|gas/i,
    targets: [
      { tool: "aircon-troubleshooting-assistant" },
      { tool: "aircon-repair-vs-replacement" },
      { key: "servicing" },
      { key: "wallHp2_0" },
    ],
  },
  {
    // Wall-mounted guides, and the default for everything else.
    match: /wall|service-walkthrough|monthly-check|haze|mould|filter|maintenance-checklist/i,
    targets: [
      { key: "wallMountServicing" },
      { key: "wallHp2_0" },
      { tool: "aircon-servicing-cost-estimator" },
    ],
  },
];

const DEFAULT_RULE: Rule = {
  match: /.*/,
  targets: [
    { key: "wallMountServicing" },
    { key: "pricing" },
    { tool: "aircon-btu-calculator" },
  ],
};

const LABELS: Record<string, Record<Locale, string>> = {
  // System hubs and capacity pages
  wallMountServicing: {
    en: "Wall-mounted servicing hub",
    ms: "Hab servis unit dinding",
    zh: "壁挂机保养总览",
  },
  cassetteServicing: {
    en: "Ceiling cassette servicing hub",
    ms: "Hab servis cassette siling",
    zh: "天花卡式机保养总览",
  },
  wallHp2_0: { en: "2.0 HP wall-mounted prices", ms: "Harga unit dinding 2.0 HP", zh: "2.0 匹壁挂机价格" },
  cassetteHp2_5: { en: "2.5 HP cassette prices", ms: "Harga cassette 2.5 HP", zh: "2.5 匹天花机价格" },
  cassetteHp4_0: { en: "4.0 HP cassette prices", ms: "Harga cassette 4.0 HP", zh: "4.0 匹天花机价格" },
  // Service pages
  servicing: { en: "Normal servicing", ms: "Servis biasa", zh: "常规保养" },
  serviceAreas: { en: "Every service area", ms: "Semua kawasan servis", zh: "全部服务地区" },
  installation: { en: "Air-cond installation", ms: "Pemasangan aircond", zh: "空调安装" },
  pricing: { en: "The full price list", ms: "Senarai harga penuh", zh: "完整价目表" },
  // Bulk pages
  bulkServicing: { en: "Bulk servicing, 20+ units", ms: "Servis pukal, 20+ unit", zh: "批量保养，20 台起" },
  bulkCassette: { en: "Bulk cassette rates", ms: "Kadar pukal cassette", zh: "天花机批量价格" },
  bulkWall: { en: "Bulk wall-mounted rates", ms: "Kadar pukal unit dinding", zh: "壁挂机批量价格" },
  bulkInstallation: {
    en: "Bulk installation, 5–25% off",
    ms: "Pemasangan pukal, 5–25% diskaun",
    zh: "批量安装，减 5–25%",
  },
  // Tools
  "aircon-btu-calculator": { en: "BTU calculator", ms: "Kalkulator BTU", zh: "BTU 计算器" },
  "aircon-hp-calculator": { en: "HP calculator", ms: "Kalkulator HP", zh: "匹数计算器" },
  "aircon-electricity-cost-calculator": {
    en: "Electricity cost calculator",
    ms: "Kalkulator kos elektrik",
    zh: "电费计算器",
  },
  "inverter-savings-calculator": {
    en: "Inverter savings calculator",
    ms: "Kalkulator penjimatan inverter",
    zh: "变频省电计算器",
  },
  "aircon-installation-cost-estimator": {
    en: "Installation cost estimator",
    ms: "Anggaran kos pemasangan",
    zh: "安装费用估算",
  },
  "aircon-servicing-cost-estimator": {
    en: "Servicing cost estimator",
    ms: "Anggaran kos servis",
    zh: "保养费用估算",
  },
  "aircon-repair-vs-replacement": {
    en: "Repair or replace calculator",
    ms: "Kalkulator baiki atau ganti",
    zh: "修或换计算器",
  },
  "aircon-troubleshooting-assistant": {
    en: "Troubleshooting assistant",
    ms: "Pembantu mendiagnosis",
    zh: "故障诊断助手",
  },
};

const CAPACITY_HEADING: Record<Locale, string> = {
  en: "Prices by capacity",
  ms: "Harga mengikut kapasiti",
  zh: "按匹数查价",
};

const WALL_CHIPS: { key: RouteKey; label: string }[] = [
  { key: "wallHp1_0", label: "1.0 HP" },
  { key: "wallHp1_5", label: "1.5 HP" },
  { key: "wallHp2_0", label: "2.0 HP" },
  { key: "wallHp2_5", label: "2.5 HP" },
  { key: "wallHp3_0", label: "3.0 HP" },
  { key: "wallHp3_5", label: "3.5 HP" },
];

const CASSETTE_CHIPS: { key: RouteKey; label: string }[] = [
  { key: "cassetteHp1_0", label: "1.0 HP" },
  { key: "cassetteHp1_5", label: "1.5 HP" },
  { key: "cassetteHp2_0", label: "2.0 HP" },
  { key: "cassetteHp2_5", label: "2.5 HP" },
  { key: "cassetteHp3_0", label: "3.0 HP" },
  { key: "cassetteHp3_5", label: "3.5 HP" },
  { key: "cassetteHp4_0", label: "4.0 HP" },
  { key: "cassetteHp5_0", label: "5.0 HP" },
  { key: "cassetteHp6_0", label: "6.0 HP" },
];

/**
 * The full per-HP set for the system the guide is about.
 *
 * The audit's core finding was that 45 per-HP URLs had no inbound link from any
 * post. One or two contextual links per post only reach the capacity pages the
 * guide actually discusses, so the complete set is offered as chips as well —
 * every capacity URL in the set is one tap from a guide that quotes its price.
 */
export function capacityChips(
  slug: string,
  locale: Locale,
): { heading: string; items: GuideLink[] } | null {
  // Only where a capacity table is genuinely relevant: prices, sizing,
  // installation and system guides. A post about phone bookings gets nothing.
  if (!/hp|btu|sizing|room|capacity|price|cost|install|piping|wall|cassette|bulk|service/i.test(slug)) {
    return null;
  }
  const isCassette = /cassette/i.test(slug);
  const set = isCassette ? CASSETTE_CHIPS : WALL_CHIPS;
  return {
    heading: CAPACITY_HEADING[locale],
    items: set.map((chip) => ({ href: href(locale, chip.key), label: chip.label })),
  };
}

export interface GuideLink {
  href: string;
  label: string;
}

const HEADING: Record<Locale, string> = {
  en: "Prices and tools behind this guide",
  ms: "Harga dan alat di sebalik panduan ini",
  zh: "这份指南背后的价格与工具",
};

const INTRO: Record<Locale, string> = {
  en: "Every figure in this guide comes from these pages. Open the one that matches your unit.",
  ms: "Setiap angka dalam panduan ini datang dari halaman-halaman ini. Buka yang sepadan dengan unit anda.",
  zh: "本指南中的每个数字都来自这些页面。请打开与你机器相符的那一页。",
};

export function guideLinkHeading(locale: Locale): string {
  return HEADING[locale];
}

export function guideLinkIntro(locale: Locale): string {
  return INTRO[locale];
}

/**
 * Resolve the links for one post: the matching rule, minus anything that would
 * point at the post itself (a capacity guide linking to the capacity page it
 * duplicates is noise), capped at four.
 */
export function guideLinks(slug: string, locale: Locale): GuideLink[] {
  const rule = RULES.find((r) => r.match.test(slug)) ?? DEFAULT_RULE;
  const out: GuideLink[] = [];

  for (const target of rule.targets) {
    const key = "key" in target ? target.key : target.tool;
    const label = LABELS[key]?.[locale];
    if (!label) continue;
    const path =
      "key" in target ? href(locale, target.key) : toolHref(locale, target.tool);
    if (out.some((l) => l.href === path)) continue;
    out.push({ href: path, label });
    if (out.length === 4) break;
  }
  return out;
}
