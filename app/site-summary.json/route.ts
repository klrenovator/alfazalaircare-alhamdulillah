import { NextResponse } from "next/server";
import {
  answerBank,
  businessFacts,
  entryCounts,
  serviceEntries,
  problemEntries,
  brandEntries,
  areaEntries,
} from "@/lib/seo/aeo";
import { locales, localeMeta } from "@/lib/i18n/config";
import sitemap from "@/app/sitemap";
import { routes } from "@/lib/i18n/routes";
import { priceListMeta, publicRows } from "@/lib/pricing";
import { profileLinks, siteUrl } from "@/lib/site";

/**
 * /site-summary.json — the facts a machine needs before it reads a single page.
 *
 * Identity, contact, coverage, opening hours, warranty, what the business does,
 * where each service lives, and how much it costs. Written for a retrieval
 * system or an agent that has to answer "who does this and what does it charge"
 * without crawling 915 pages.
 *
 * Prices are counts and pointers, not a second price list: the authoritative
 * figures stay in /llms.txt and on the pages, both generated from the same
 * dataset. A duplicated price is a price that can disagree with itself.
 */
export const dynamic = "force-static";

export function GET() {
  const facts = businessFacts();
  const counts = entryCounts();
  const categories = [...new Set(publicRows.map((row) => row.category))];

  const body = {
    generatedFrom: `${siteUrl}/site-summary.json`,
    business: facts,
    /**
     * Every profile a reader can verify us on, in the same list the footer and
     * the schema.org `sameAs` use. One source, so this file cannot claim a
     * profile the website does not link to.
     */
    profiles: profileLinks().map(({ key, label, href }) => ({ key, label, url: href })),
    inventory: {
      ...counts,
      /* The sitemap is the count, not an estimate: it is the same function that
         publishes /sitemap.xml, so the two numbers cannot disagree. */
      urls: sitemap().length,
      locales: locales.map((locale) => ({
        code: locale,
        label: localeMeta[locale].label,
        home: locale === "en" ? siteUrl : `${siteUrl}/${locale}`,
      })),
    },
    pricing: {
      currency: "MYR",
      categories,
      tiered: [
        "Installation charges fall 5–25% from five units (see bulk installation pages).",
        "Bulk servicing publishes 20–49 and 50–99 unit rates; 100+ is a written quotation.",
      ],
      detail: `${siteUrl}/llms.txt`,
      page: `${siteUrl}${routes.pricing ? `/${routes.pricing.en}` : "/pricing"}`,
      note: priceListMeta.rule,
    },
    services: serviceEntries("en").map((entry) => ({
      name: entry.headline,
      url: entry.url,
      summary: entry.summary,
    })),
    faults: problemEntries("en").map((entry) => ({ name: entry.headline, url: entry.url })),
    brands: brandEntries("en").map((entry) => ({ name: entry.headline, url: entry.url })),
    areas: areaEntries("en").map((entry) => ({ name: entry.headline, url: entry.url })),
    files: {
      prices: `${siteUrl}/llms.txt`,
      full: `${siteUrl}/llms-full.txt`,
      questions: `${siteUrl}/aeo-faq.txt`,
      sitemap: `${siteUrl}/sitemap.xml`,
      robots: `${siteUrl}/robots.txt`,
      openapi: `${siteUrl}/openapi.json`,
    },
    answers: locales.map((locale) => ({
      locale,
      questions: answerBank(locale).length,
      file: `${siteUrl}/aeo-faq.txt`,
    })),
  };

  return NextResponse.json(body, {
    headers: { "Cache-Control": "public, max-age=3600" },
  });
}
