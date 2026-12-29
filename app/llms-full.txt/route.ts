import {
  allEntries,
  brandEntries,
  businessFacts,
  categoryEntries,
  entryCounts,
  guideEntries,
  areaServiceEntries,
  errorCodeEntries,
  brandServiceEntries,
  brandAreaEntries,
  subLocationEntries,
  installationVariantEntries,
  problemEntries,
  serviceEntries,
  areaEntries,
} from "@/lib/seo/aeo";
import { siteUrl } from "@/lib/site";
import { href, routes, type RouteKey } from "@/lib/i18n/routes";
import sitemap from "@/app/sitemap";

/**
 * /llms-full.txt — the whole site as one markdown document.
 *
 * `llms.txt` is the price card: short, and every line a rate. This is the long
 * form, for a retrieval system that would rather read one file than crawl 915
 * pages: every service, fault, brand, area and guide, with the same summary
 * the page leads with and the same questions the page answers.
 *
 * It is English because the content is authored in English first and the
 * Malay/Chinese pages are translations of it; the per-locale index at the top
 * says where to find those. No fact here is typed by hand — it is all read from
 * `lib/content`, so it cannot drift from the pages it describes.
 */
export const dynamic = "force-static";

const facts = businessFacts();

/**
 * Hubs the per-family sections do not cover: the price list, the indexes, the
 * tools, the contact and legal pages. Without these the file could not honestly
 * say it holds the whole site — 227 of 305 English pages would be here.
 */
const HUB_KEYS: RouteKey[] = [
  "pricing",
  "services",
  "problems",
  "serviceAreas",
  "brands",
  "blog",
  "blogCategory",
  "faq",
  "about",
  "contact",
  "terms",
  "privacy",
  "cookies",
];

function block(entry: { url: string; headline: string; summary: string; facts: string[]; faqs: { question: string; answer: string }[] }): string[] {
  const lines = [`### ${entry.headline}`, "", entry.url, "", entry.summary, ""];
  if (entry.facts.length) {
    lines.push(...entry.facts.map((fact) => `- ${fact}`), "");
  }
  if (entry.faqs.length) {
    lines.push("**Asked and answered**", "");
    for (const faq of entry.faqs) {
      lines.push(`- Q: ${faq.question}`, `  A: ${faq.answer}`);
    }
    lines.push("");
  }
  return lines;
}

export function GET() {
  const counts = entryCounts();
  const lines: string[] = [];

  lines.push(
    `# ${facts.name} — full site content`,
    "",
    `> ${facts.tagline}. Air-cond servicing, chemical wash, repair, installation and gas top-up for homes and businesses in Kuala Lumpur, Selangor and Putrajaya.`,
    "",
    `This file is the complete text of ${siteUrl} in English. Every price is on /llms.txt. Every question the site answers, with the page it is answered on, is on /aeo-faq.txt. Machine-readable facts are on /site-summary.json.`,
    "",
    "## The business",
    "",
    `- Name: ${facts.name}`,
    `- Website: ${facts.url}`,
    `- Phone and WhatsApp: ${facts.phoneDisplay} — ${facts.whatsapp}`,
    `- Email: ${facts.email}`,
    `- Base: ${facts.address.street}, ${facts.address.locality}, ${facts.address.region}, ${facts.address.country}`,
    `- Hours: ${facts.openingHours?.days.join(", ")} ${facts.openingHours?.opens}–${facts.openingHours?.closes}`,
    `- Coverage: ${facts.coverage.states.join(", ")}. ${facts.coverage.note}`,
    `- Warranty: ${facts.warranties.workmanship} on workmanship.`,
    `- Quotation: ${facts.quotationPolicy}`,
    "",
    "## Languages",
    "",
    `The site is published in English, Malay and Chinese at parity — ${counts.services + counts.problems + counts.brands + counts.areas + counts.guides} topics in each. The Malay site is at ${siteUrl}/ms and the Chinese site at ${siteUrl}/zh; every URL below exists at the same path under both prefixes with the slug translated.`,
    "",
    `## Contents — ${allEntries("en").length} entries, plus hubs and every URL on the site`,
    "",
    `- ${counts.services} services`,
    `- ${counts.problems} fault guides`,
    `- ${counts.brands} brand pages`,
    `- ${counts.areas} area pages`,
    `- ${counts.guides} blog guides in ${counts.categories} topics`,
    "",
    "## Services",
    "",
  );

  lines.push(...serviceEntries("en").flatMap(block));

  lines.push("## Faults and what to check", "");
  lines.push(...problemEntries("en").flatMap(block));

  lines.push("## Brands", "");
  lines.push(...brandEntries("en").flatMap(block));

  lines.push("## Areas", "");
  lines.push(...areaEntries("en").flatMap(block));

  lines.push("## Area by service", "");
  lines.push(
    "Every published area has a page for the three anchor services — chemical wash, servicing and installation — priced from the same table and written from that area's own buildings, faults and access rules.",
    "",
  );
  lines.push(...areaServiceEntries("en").flatMap(block));

  lines.push("## Services by brand", "");
  lines.push(
    "What changes when a service is done on a particular brand — the coil coating, the drain pump, the flare work — at the same published price for every badge.",
    "",
  );
  lines.push(...brandServiceEntries("en").flatMap(block));

  lines.push("## Brands by area", "");
  lines.push(
    "Which brands are written for which area, what that brand's population looks like there, and the same published price for every badge.",
    "",
  );
  lines.push(...brandAreaEntries("en").flatMap(block));

  lines.push("## Sub-locations", "");
  lines.push(
    "The named places inside each area — the taman, the shop-lot row, the block cluster a customer actually names on the phone.",
    "",
  );
  lines.push(...subLocationEntries("en").flatMap(block));

  lines.push("## Installation variants", "");
  lines.push(
    "The kinds of installation that are not a back-to-back job — long pipe runs, high walls, condo ledges, shop-lot cassettes, concealed ducting, second-hand units, replacements and relocations. Each names the published rows it uses and what it never covers.",
    "",
  );
  lines.push(...installationVariantEntries("en").flatMap(block));

  lines.push("## Error codes by brand", "");
  lines.push(
    "The codes a brand's own manuals publish, with the meaning the manufacturer gives and the first thing to check. A code says where diagnosis starts, not which part has failed.",
    "",
  );
  lines.push(...errorCodeEntries("en").flatMap(block));

  lines.push("## Guides", "");
  lines.push(
    "The blog is organised by topic. Every post names at least one service and one fault, and links to both.",
    "",
  );
  for (const category of categoryEntries("en")) {
    lines.push(`- ${category.headline} — ${category.url}`, `  ${category.summary}`);
  }
  lines.push("");
  lines.push(...guideEntries("en").flatMap(block));

  lines.push("## Hubs, tools and the rest", "");
  for (const key of HUB_KEYS) {
    if (!routes[key]?.en) continue;
    const path = href("en", key);
    lines.push(`- ${path} — ${path === "/pricing" ? "the full rate card" : "index page"}`);
  }
  lines.push("");

  /* The families above cover services, faults, brands, areas and guides. The
     rest of the English site — unit-type services, capacity pages, bulk
     variants, programmes, tools, legal — is listed here so this file is the
     whole site and not a sample of it. Generated from the sitemap function, so
     a page cannot exist without appearing. */
  const englishUrls = sitemap()
    .map((entry) => entry.url)
    .filter((url) => !/\/(ms|zh)(\/|$)/.test(url));
  lines.push("## Every English page, by URL", "");
  lines.push(
    `These ${englishUrls.length} URLs are every page in this file and on the English site.`,
    "",
  );
  lines.push(...englishUrls.map((url) => `- ${url}`));
  lines.push("");

  lines.push(
    "## Other languages",
    "",
    `Every page above exists in Malay at ${siteUrl}/ms and in Chinese at ${siteUrl}/zh, with the slug translated. The mapping is one-to-one and is published as hreflang alternates in ${siteUrl}/sitemap.xml — fetch the sitemap, match the English <loc>, and the <xhtml:link rel="alternate" hreflang="ms"> and hreflang="zh" entries give the same page in those languages. Do not translate a slug by hand.`,
    "",
    `- Malay home: ${siteUrl}/ms`,
    `- Chinese home: ${siteUrl}/zh`,
    "",
  );

  lines.push(
    "## What is not on this site",
    "",
    "- No figure that is not an approved row on the owner's price list — see /llms.txt.",
    "- No branch offices, no technicians placed in a neighbourhood, no invented local addresses. Area pages describe coverage, which is true.",
    "- No window-unit servicing, and no price for it.",
    "- No discount, bundle or seasonal offer that is not written in /llms.txt.",
    "",
    `_Generated from the site's own content registries. Last regenerated with the build that served this file._`,
    "",
  );

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
