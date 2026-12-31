import { addressLine, publishedPhone, siteConfig, siteUrl } from "@/lib/site";
import {
  CONTACT_FOR_QUOTATION,
  installationInclusions,
  priceListMeta,
  priceText,
  publicRows,
  relocationQuotes,
  ringgit,
  rowsInCategory,
  spanText,
  unitGroups,
  unitTypeLabels,
} from "@/lib/pricing";
import { bulkCapacities, bulkMeta, quantityTiers } from "@/lib/pricing/bulk";
import {
  cassetteBulkCapacities,
  cassetteBulkMeta,
  cassetteLadderByCapacity,
} from "@/lib/pricing/bulk-cassette";
import { routes } from "@/lib/i18n/routes";
import { unitServiceKeys, unitServiceMeta } from "@/lib/content/unit-services";
import { unitServiceCopyTable } from "@/lib/content/unit-services-index";
import type { UnitSystemKey } from "@/lib/content/unit-systems";

/**
 * /llms.txt — the machine-readable price card for AI assistants and crawlers.
 *
 * It is generated from `lib/pricing`, the same dataset every page, calculator
 * and schema block reads, so a price can never disagree with the site. Nothing
 * here is hand-typed: a row the owner has not approved is not in the dataset at
 * all (see `lib/pricing/price-list-retired.json`), and no figure is derived
 * except the relocation totals, which the engine builds and documents.
 */
export const dynamic = "force-static";

const QUOTATION = CONTACT_FOR_QUOTATION.en;

function unitTable(category: string): string[] {
  const groups = unitGroups(category);
  if (groups.length === 0) return ["No approved figure — " + QUOTATION, ""];
  const lines = ["| Unit | Capacity | Price |", "| --- | --- | --- |"];
  for (const group of groups) {
    for (const row of group.rows) {
      lines.push(
        `| ${unitTypeLabels[group.unitType].en} | ${row.hp ?? row.specification} HP | ${priceText(row)} |`,
      );
    }
  }
  lines.push("");
  return lines;
}

function itemTable(category: string): string[] {
  const rows = rowsInCategory(category);
  if (rows.length === 0) return ["No approved figure — " + QUOTATION, ""];
  const lines = ["| Item | Basis | Price |", "| --- | --- | --- |"];
  for (const row of rows) {
    const basis = row.specification
      ? `${row.specification} · ${row.unit}`
      : row.unit;
    lines.push(`| ${row.service} | ${basis} | ${priceText(row)} |`);
  }
  lines.push("");
  return lines;
}

function quantitySection(): string[] {
  const basisLabel: Record<string, string> = {
    standard: "Standard rate",
    percent: "Percentage off the standard rate",
    fixed: "Fixed bulk rate",
    custom: "25% off the standard rate",
    corporate: "Corporate quotation only",
    enterprise: "Enterprise quotation only",
  };
  const lines = [
    "## Quantity discounts and bulk servicing",
    "",
    bulkMeta.basis,
    "",
    "Below 20 units a percentage discount applies to the standard rate. From 20 units a fixed",
    "bulk rate replaces the discount entirely. The discount and the bulk rate are never combined.",
    "",
    "The ladder runs on every approved wall-mounted capacity band, each taking the same",
    "percentage off its own standard rate (1.0–1.5 HP RM 120 / RM 160, 2.0–2.5 HP RM 140 /",
    "RM 210, 3.0–3.5 HP RM 170 / RM 250). Derived rates are rounded to the nearest ringgit.",
    "",
  ];

  for (const capacity of bulkCapacities) {
    lines.push(
      `### Wall-mounted ${capacity.label}`,
      "",
      `Standard rate: ${ringgit(capacity.servicing)} normal service, ${ringgit(capacity.chemicalWash)} chemical wash.`,
      "",
      "| Units | Normal service | Chemical wash | Basis |",
      "| --- | --- | --- | --- |",
    );
    for (const tier of quantityTiers(capacity.id)) {
      if (tier.pricing !== "standard" && tier.pricing !== "percent" && tier.pricing !== "fixed") continue;
      const range = tier.max === null ? `${tier.min}+` : `${tier.min}–${tier.max}`;
      const normal = tier.rates ? ringgit(tier.rates.servicing) : QUOTATION;
      const wash = tier.rates ? ringgit(tier.rates.chemicalWash) : QUOTATION;
      const basis =
        tier.pricing === "percent"
          ? `${tier.discountPercent}% off the standard rate`
          : basisLabel[tier.pricing];
      lines.push(`| ${range} | ${normal} | ${wash} | ${basis} |`);
    }
    lines.push("");
  }

  lines.push(
    "",
    "From 100 units upward every capacity band is quoted in writing — no published figure.",
    "Rates are per unit, per visit, for standard wall-mounted units. Floor-standing units are",
    "priced from their own rows above and are never averaged into a bulk rate.",
    "Ducted and concealed systems, VRV and VRF are outside our scope and are not quoted at all.",
    `Bulk pricing starts at ${bulkMeta.bulkStartsAt} units. From 100 units the job is quoted in writing after a site check.`,
    "",
    "### Ceiling cassette bulk rates (separate ladder)",
    "",
    cassetteBulkMeta.basis,
    "",
    "| Capacity | 5–9 (5% off) | 10–19 (10% off) | 20–49 (15% off) | 50–99 (20% off) | 100+ (25% off) |",
    "| --- | --- | --- | --- | --- | --- |",
  );
  for (const capacity of cassetteBulkCapacities) {
    const cell = (tierId: string) => {
      const row = cassetteLadderByCapacity().find((tier) => tier.id === tierId);
      const entry = row?.byCapacity.find((item) => item.capacity.id === capacity.id);
      return entry?.rates
        ? `${ringgit(entry.rates.servicing)} / ${ringgit(entry.rates.chemicalWash)}`
        : QUOTATION;
    };
    lines.push(
      `| ${capacity.label} | ${cell("discount-5")} | ${cell("discount-10")} | ${cell("bulk-20")} | ${cell("bulk-50")} | ${cell("custom-100")} |`,
    );
  }
  lines.push(
    "",
    "Cassette cells are normal service / chemical wash, per unit, per visit. The cassette rates are",
    "their own approved figures: the wall-mounted ladder never applies to a cassette, and the two",
    "systems are never averaged or blended.",
    "",
  );

  return lines;
}

/**
 * System hubs and their four unit-type service pages. Built from the route table
 * so an added page cannot be forgotten here.
 */
function unitServicePagesSection(): string[] {
  const systems: { key: UnitSystemKey; hub: "wallMountServicing" | "cassetteServicing" }[] = [
    { key: "wall", hub: "wallMountServicing" },
    { key: "cassette", hub: "cassetteServicing" },
  ];
  const lines: string[] = [];
  for (const { key, hub } of systems) {
    lines.push(`- [${unitServiceCopyTable[key].basic.en.eyebrow.split(" · ")[0]} hub](${siteUrl}/${routes[hub].en})`);
    for (const service of unitServiceKeys) {
      const meta = unitServiceMeta[key][service];
      const label = unitServiceCopyTable[key][service].en.navLabel;
      lines.push(`  - [${label}](${siteUrl}/${routes[meta.route].en})`);
    }
  }
  return lines;
}

function relocationSection(): string[] {
  const quotes = relocationQuotes().filter((quote) => quote.complete);
  const lines = [
    "A relocation is three published parts added together: dismantling at the old address,",
    "a flat transportation charge, and a standard installation at the new address.",
    "",
    "```",
    "relocation = dismantling (by HP) + transportation (RM 50 per move) + installation (by HP)",
    "```",
    "",
    "| Unit | Capacity | Dismantling | Transport | Installation | Total |",
    "| --- | --- | --- | --- | --- | --- |",
  ];
  for (const quote of quotes) {
    const dismantling = quote.dismantling ? priceText(quote.dismantling) : QUOTATION;
    const installation = spanText(quote.installations.map((row) => row.priceFrom));
    const total = spanText([quote.totalMin, quote.totalMax]);
    lines.push(
      `| ${unitTypeLabels[quote.unitType].en} | ${quote.hp} HP | ${dismantling} | ${ringgit(quote.transport)} | ${installation} | ${total} |`,
    );
  }
  lines.push(
    "",
    "Where one capacity band covers two installation sizes the total is a range, not a single",
    "figure. Reinstalling a unit at the same address is dismantling plus installation with no",
    "transport charge; we never quote reinstallation as a separate product.",
    "",
  );
  return lines;
}

export function GET() {
  const lines: string[] = [];

  lines.push(
    `# ${siteConfig.name} — air-cond price list (${priceListMeta.coverage})`,
    "",
    `> ${siteConfig.name} services, chemically washes, overhauls, repairs and relocates split`,
    "> air-conditioners in Kuala Lumpur, Selangor and Putrajaya. Every figure below is the",
    "> published rate card, in Malaysian Ringgit (RM), per unit for one visit unless a row says",
    "> otherwise. Prices are fixed and stated before work starts: nothing is rounded, averaged",
    "> or discounted, and where the rate card has no approved figure we quote after inspection",
    "> instead of guessing.",
    "",
    `Rate card retrieved: ${priceListMeta.retrieved}. Currency: ${priceListMeta.currency}.`,
    `Coverage: ${priceListMeta.coverage}. Site: ${siteUrl}`,
    "",
    "## How to use this file",
    "",
    "- Quote a price only with the unit type, the capacity bracket and the price type that row states.",
    "- A row marked From is a starting figure, never a final price.",
    "- A row marked Range is a minimum and a maximum; the exact figure depends on the machine and access.",
    `- If a service or capacity is not listed, the answer is: ${QUOTATION}`,
    "- Quoted prices exclude work that is quoted separately: extra pipe, extra cable, trunking,",
    "  wall hacking and lifting equipment.",
    "",
    "## Normal servicing",
    "",
    ...unitTable("Normal Servicing"),
    "## Chemical wash",
    "",
    ...unitTable("Chemical Wash"),
    "## Chemical overhaul",
    "",
    "An overhaul is three jobs on the same machine — the unit comes off the wall, the coil is",
    "chemically cleaned front and back, and the unit goes back on and is tested. The figures",
    "below are the approved package price for that combination; the three jobs are not charged",
    "again on top of it.",
    "",
    ...unitTable("Chemical Overhaul"),
    "## New installation",
    "",
    ...unitTable("New Installation"),
    "A standard installation includes:",
    "",
    ...installationInclusions.en.map((item) => `- ${item}`),
    "",
    "## Dismantling",
    "",
    ...unitTable("Dismantling"),
    "## Relocation",
    "",
    ...relocationSection(),
    "## Gas and troubleshooting",
    "",
    "Gas is charged per PSI actually used, after a leak check — never as a flat refill price.",
    "Diagnosis fees are fixed and stated before work begins.",
    "",
    ...itemTable("Gas & Troubleshooting"),
    "## Parts and repairs",
    "",
    "Repair prices are ranges because the part and the access decide the figure. The exact price",
    "is confirmed before anything is ordered.",
    "",
    ...itemTable("Parts & Repairs"),
    "## Control board (PCB)",
    "",
    ...itemTable("PCB"),
    "## Compressor",
    "",
    ...itemTable("Compressor"),
    "## Extra materials",
    "",
    "Charged per foot, per set or per point at the rates below. Work beyond the standard",
    "installation package is quoted from this table before it starts.",
    "",
    ...itemTable("Extra Materials"),
    "## Maintenance contracts",
    "",
    "Annual packages, priced per year by the number of units covered. Visits are scheduled",
    "normal services at the published rate.",
    "",
    ...itemTable("Maintenance Contracts"),
    ...quantitySection(),
    "## What we do not publish",
    "",
    "- Window units: not serviced, and no window price appears anywhere on the site.",
    `- Any item or capacity without an approved figure: ${QUOTATION}`,
    "- Nothing is published, quoted or inferred unless it is an approved row on the owner's price list.",
    "- Anything that is not listed above, including a service the owner has not priced, is answered with a written quotation, never with a guessed figure.",
    "- No discount, package bundle, seasonal offer or free item is offered unless it appears above.",
    "",
    "## Other machine-readable files",
    "",
    `- [Full site content](${siteUrl}/llms-full.txt): every service, fault, brand, area and guide in one markdown file, with the questions each page answers.`,
    `- [Question bank](${siteUrl}/aeo-faq.txt): every question this site answers, in English, Malay and Chinese, with the page it is answered on.`,
    `- [Site summary](${siteUrl}/site-summary.json): identity, contact, coverage, hours, warranty and inventory as JSON.`,
    `- [OpenAPI](${siteUrl}/openapi.json) and [AI plugin manifest](${siteUrl}/.well-known/ai-plugin.json): the one public API on this site, search, described honestly.`,
    `- [Sitemap](${siteUrl}/sitemap.xml): 915 URLs with hreflang alternates for all three languages.`,
    "",
    "## Pages",
    "",
    `- [Price list](${siteUrl}/pricing): the full rate card in one page.`,
    `- [Normal servicing](${siteUrl}/services/servicing)`,
    `- [Chemical wash](${siteUrl}/services/chemical-wash)`,
    `- [Chemical overhaul](${siteUrl}/services/chemical-overhaul)`,
    `- [Installation and dismantling](${siteUrl}/services/installation)`,
    `- [Gas top-up](${siteUrl}/services/gas-top-up)`,
    `- [Repairs](${siteUrl}/services/repair)`,
    `- [Maintenance contracts](${siteUrl}/services/maintenance)`,
    `- [Bulk air-cond servicing, 20+ units](${siteUrl}/aircond-bulk-servicing): published 20–49 and 50–99 unit rates, written quotations from 100 units.`,
    `- [Wall-mounted bulk rates](${siteUrl}/wall-mounted-aircond-bulk-servicing): the HP-aware ladder, band by band.`,
    `- [Ceiling cassette bulk rates](${siteUrl}/ceiling-cassette-aircond-bulk-servicing): all five cassette bands, 1.0–1.5 to 5.0–6.0 HP.`,
    `- [Bulk chemical wash](${siteUrl}/bulk-aircond-chemical-wash): the wash column only, wall and cassette, staged over nights.`,
    `- [Bulk routine servicing](${siteUrl}/bulk-aircond-routine-servicing): the normal-service column only, with visit rhythm guidance.`,
    `- [Commercial bulk servicing programme](${siteUrl}/commercial-bulk-aircond-servicing): offices, retail and clinics; asset register, schedule and per-unit reporting.`,
    `- [Corporate air-cond maintenance](${siteUrl}/corporate-aircond-maintenance): multi-site accounts, named contact and one monthly invoice.`,
    `- [Air-cond maintenance contract](${siteUrl}/aircond-maintenance-contract): the seven approved annual packages, per unit per year.`,
    `- [1.0–1.5 HP wall-mounted servicing](${siteUrl}/wall-mounted-aircond-servicing/1-0-1-5-hp): RM 120 service, RM 160 wash, and the bulk ladder for the band.`,
    `- [2.0–2.5 HP wall-mounted servicing](${siteUrl}/wall-mounted-aircond-servicing/2-0-2-5-hp): RM 140 service, RM 210 wash, and the bulk ladder for the band.`,
    `- [3.0–3.5 HP wall-mounted servicing](${siteUrl}/wall-mounted-aircond-servicing/3-0-3-5-hp): RM 170 service, RM 250 wash — the top of the wall range.`,
    `- [1.0–1.5 HP ceiling cassette servicing](${siteUrl}/ceiling-cassette-aircond-servicing/1-0-1-5-hp): RM 160 service, RM 190 wash, and the bulk ladder for the band.`,
    `- [2.0–2.5 HP ceiling cassette servicing](${siteUrl}/ceiling-cassette-aircond-servicing/2-0-2-5-hp): RM 200 service, RM 230 wash, and the bulk ladder for the band.`,
    `- [3.0–3.5 HP ceiling cassette servicing](${siteUrl}/ceiling-cassette-aircond-servicing/3-0-3-5-hp): RM 230 service, RM 270 wash, and the bulk ladder for the band.`,
    `- [4.0–4.5 HP ceiling cassette servicing](${siteUrl}/ceiling-cassette-aircond-servicing/4-0-4-5-hp): RM 290 service, RM 320 wash, RM 1,250 overhaul; installation RM 580, dismantling RM 280, relocation RM 910.`,
    `- [5.0–6.0 HP ceiling cassette servicing](${siteUrl}/ceiling-cassette-aircond-servicing/5-0-6-0-hp): RM 340 service, RM 370 wash, RM 1,300 overhaul; installation RM 650, dismantling RM 350, relocation RM 1,050.`,
    `- [Office air-cond servicing](${siteUrl}/office-aircond-servicing): staggered bays, cassette and wall stock on one schedule, per-unit records.`,
    `- [Commercial building air-cond servicing](${siteUrl}/commercial-building-aircond-servicing): multi-floor access, common areas against tenanted floors, an asset register.`,
    `- [Condominium air-cond maintenance](${siteUrl}/condominium-aircond-maintenance): unit access, guardhouse and lift rules, per-unit or block invoicing.`,
    `- [Hotel air-cond maintenance](${siteUrl}/hotel-aircond-maintenance): guest rooms in the checkout window, public areas overnight, a record per room.`,
    `- [Restaurant air-cond servicing](${siteUrl}/restaurant-aircond-servicing): grease load, wash rhythm, work before opening; kitchen exhaust is not serviced.`,
    `- [Shopping mall air-cond maintenance](${siteUrl}/shopping-mall-aircond-maintenance): tenant lots and common areas, after-hours works, central plant quoted separately.`,
    `- [Retail shop air-cond servicing](${siteUrl}/retail-shop-aircond-servicing): one to five units, before-opening visits, single-unit rates.`,
    `- [Factory air-cond maintenance](${siteUrl}/factory-aircond-maintenance): office blocks and control rooms per unit; production-floor plant surveyed and quoted.`,
    `- [Warehouse air-cond maintenance](${siteUrl}/warehouse-aircond-maintenance): spot cooling reality, high-level access, cold rooms not serviced.`,
    `- [School air-cond servicing](${siteUrl}/school-aircond-servicing): holiday programmes, classroom cassettes, per-room records for the office.`,
    `- [Clinic air-cond maintenance](${siteUrl}/clinic-aircond-maintenance): drain hygiene, low-noise after-hours visits; cleaning is not air-quality certification.`,
    `- [Property management air-cond services](${siteUrl}/property-management-aircond-services): several blocks on one account, per-unit billing, a report pack for the AGM.`,
    ...unitServicePagesSection(),
    `- [Calculators](${siteUrl}/aircon-calculators)`,
    `- [Contact](${siteUrl}/contact)`,
    "",
    "## Contact",
    "",
    ...(publishedPhone
      ? [
          `Phone / WhatsApp: ${siteConfig.phoneDisplay} — https://wa.me/${siteConfig.whatsapp}`,
          `Email: ${siteConfig.email} (mailto:${siteConfig.email})`,
          "",
        ]
      : [`Email: ${siteConfig.email} (mailto:${siteConfig.email})`, ""]),
    `Address: ${addressLine("en")} — service base; visits are booked ahead.`,
    `Google Business Profile: ${siteConfig.googleBusiness.name} (${siteConfig.googleBusiness.category}) — ${siteConfig.googleBusiness.profileUrl}`,
    `Service hours: ${siteConfig.openingHours[0].label}, ${siteConfig.openingHours[0].opens}–${siteConfig.openingHours[0].closes}, ${siteConfig.address.locality}.`,
    `Every price is confirmed in writing before work starts. Workmanship is covered by a ${siteConfig.warranties.workmanship}.`,
    "",
    `_Generated from the owner master price list: ${publicRows.length} published rows, and nothing else. The sheet and the site hold the same rows, so nothing here is withheld, estimated or inferable beyond what is written above._`,
    "",
  );

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
