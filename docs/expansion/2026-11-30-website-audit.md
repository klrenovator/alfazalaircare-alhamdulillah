# Alfazal Aircare — website audit, 30 November 2026

Scope: the live site at `https://www.alfazalaircare.com` and the repository that builds it
(`klrenovator/alfazalaircare-alhamdulillah`, Next.js 16 App Router, trilingual, 704 prerendered
pages). This audit was produced from the code, the build output and the live site, not from
assumptions.

## 1. Page inventory — what exists today

| Group           | URLs (English)                                                                                                                                                                                                                  | Notes                                                                                                                                                        |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Home            | `/`                                                                                                                                                                                                                             | Hero, service grid, pricing highlights, coverage, FAQ, CTA                                                                                                   |
| Service details | `/services/servicing`, `/services/chemical-wash`, `/services/chemical-overhaul`, `/services/installation`, `/services/gas-top-up`, `/services/repair`, `/services/maintenance`, `/services/residential`, `/services/commercial` | 9 pages, each with its own price table from the master list                                                                                                  |
| Services hub    | `/services`                                                                                                                                                                                                                     | Directory of the nine                                                                                                                                        |
| Bulk servicing  | `/aircond-bulk-servicing`                                                                                                                                                                                                       | 20–49 and 50–99 rates, 100+/200+/500+ quotation tiers, calculator, bulk quote form, 20+ FAQs                                                                 |
| Pricing         | `/pricing`                                                                                                                                                                                                                      | Full rate card: servicing, chemical wash, overhaul, installation, dismantling, relocation, gas, parts, PCB, compressor, materials, maintenance contracts     |
| Problems        | `/problems` + 12 detail pages (`not-cooling`, `water-leaking`, `not-turning-on`, `noisy`, `bad-smell`, `freezing`, `weak-airflow`, `compressor`, `pcb`, `remote`, `switching-off`, `tripping`)                                  | Diagnosis-led pages with repair CTAs                                                                                                                         |
| Brands          | `/brands` + 21 brand pages                                                                                                                                                                                                      | Daikin, Mitsubishi, Panasonic, etc.                                                                                                                          |
| Service areas   | `/service-areas` + 91 area pages                                                                                                                                                                                                | KL, Selangor, Putrajaya; each with local context, property types, FAQs                                                                                       |
| Blog            | `/blog`, topic hubs, 48 articles                                                                                                                                                                                                | Guides, price explainers, maintenance, buying                                                                                                                |
| Tools           | `/aircon-calculators` + 11 calculators                                                                                                                                                                                          | BTU, HP, electricity cost, inverter savings, install estimator, servicing estimator, repair-vs-replacement, troubleshooting, conversions, multi-room planner |
| Trust / company | `/about`, `/faq`, `/contact`, `/search`                                                                                                                                                                                         | FAQ page is a long-form Q&A hub                                                                                                                              |
| Legal           | `/privacy`, `/terms`, `/cookies`                                                                                                                                                                                                |                                                                                                                                                              |
| Machine         | `/llms.txt`, `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`                                                                                                                                                             | `/llms.txt` generated from the same price dataset at build time                                                                                              |

Every page exists in **English, Bahasa Malaysia and Simplified Chinese** (`/`, `/ms/...`, `/zh/...`)
with reciprocal `hreflang` (including `x-default`), self-referencing canonicals and localised
slugs where the existing architecture does so (MS localised, ZH reuses the EN slug).

## 2. Pricing state

- One dataset, `lib/pricing/price-list.json` — **96 rows, exactly the owner's `Price List` tab**,
  every row approved, no withheld row imported (`lib/pricing/price-list-retired.json` keeps the
  52 removed rows with reasons).
- Wall-mounted: servicing 120 / 140 / 170 by HP band; chemical wash 160 / 210 / 250.
- Ceiling cassette: servicing 160 / 200 / 230 / 290; chemical wash 190 / 230 / 270 / 320.
- Quantity ladder is HP-aware and modelled once in `lib/pricing/bulk.ts`:
  1–4 standard, 5–9 −5%, 10–19 −10%, **20–49 = RM 105 / RM 140**, **50–99 = RM 100 / RM 135**,
  100+ quotation; 200+/500+ corporate tiers. A percentage and a bulk rate are never stacked.
- Wall-mounted 4.0 HP and above is **deleted** from the sheet, the dataset and the site.
- `/llms.txt` states "96 published rows, and nothing else" and is build-generated, so it cannot
  drift from the pages.

## 3. Technical SEO state

| Item                  | State                                                                                                                                                                                                                    |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Sitemap               | Generated, trilingual, `xhtml:link` alternates, truthful `lastmod`                                                                                                                                                       |
| Robots                | `app/robots.ts`, sitemap referenced, no stray disallows                                                                                                                                                                  |
| Canonicals + hreflang | Present on every route, reciprocal, `x-default` on EN                                                                                                                                                                    |
| Structured data       | `HVACBusiness`, `Organization`, `WebSite`, `Service`, `Offer`/`OfferCatalog` with real prices, `BreadcrumbList`, `Article`, `FAQPage` (636 distinct FAQ `@id`s, 0 collisions), `City`/`AdministrativeArea` on area pages |
| Internal linking      | Services ↔ pricing ↔ tools ↔ problems ↔ areas; blog ↔ services. Verified 0 orphan pages, 0 broken internal links across 688 sitemap paths                                                                                |
| Duplicate risk        | 0 duplicate titles, 0 duplicate descriptions, 0 duplicate FAQs                                                                                                                                                           |
| Performance           | Static prerender, system fonts (`next/font`), AVIF/WebP images, no third-party scripts beyond analytics placeholders                                                                                                     |
| Accessibility         | 38-page sample, 0 issues; contrast 19/19 AA                                                                                                                                                                              |
| Analytics             | GA4 / GSC placeholders in `lib/site.ts` are **not** real IDs — nothing is fired until the owner supplies them                                                                                                            |
| QA tooling            | `scripts/audit-prices.mjs`, `scripts/audit-bulk-pricing.mjs`, `.qa/{schema,a11y,seo,crawl,audit-full,search,contrast,titles,perf}.mjs`                                                                                   |

## 4. Conversion state

- Two API routes: `/api/quote` (service enquiry) and `/api/bulk-quote` (bulk/corporate), both
  validated with zod, honeypot + rate limit, email via Resend **once `RESEND_API_KEY` and
  `QUOTE_NOTIFY_EMAIL` are set** (currently unset, so submissions are stored/logged only).
- WhatsApp/phone buttons fall back to the contact form while the number is a placeholder.
- Calculators on `/aircon-calculators` (11), bulk calculator on the bulk page, pricing tables on
  every service page.

## 5. Gaps against the master prompt

| #   | Missing                                                                                                                                                                                                                                                                   | Priority                  |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| 1   | **Unit-type hubs**: no `/wall-mounted-aircond-servicing` and no `/ceiling-cassette-aircond-servicing`. Services are organised by _job_ (wash, overhaul) and by _customer_ (residential, commercial), never by _equipment type_ — which is the axis this brief is built on | 1                         |
| 2   | **Unit-type × service pages**: wall/dismantle/overhaul/wash pages per equipment type with genuinely different scope (cassette panel, blower, drain pan, condensate pump, ceiling access)                                                                                  | 1                         |
| 3   | **HP-specific pages**: none exist for either system                                                                                                                                                                                                                       | 2                         |
| 4   | **Separate bulk landing pages**: one bulk page covers wall-mounted only; no cassette bulk page, no cassette bulk price table in the dataset                                                                                                                               | 1                         |
| 5   | **Cassette bulk pricing**: approved figures supplied in the brief (20–49 and 50–99, four HP bands) are not in the master list yet                                                                                                                                         | 1                         |
| 6   | **Industry/segment pages**: only a generic `/services/commercial`; no office, restaurant, hotel, mall, factory, warehouse, school, clinic, condominium, property-management, facility-management pages                                                                    | 3                         |
| 7   | **Corporate maintenance contracts page**: `/services/maintenance` exists (annual packages) but no property-manager/facility-manager contracts page                                                                                                                        | 3                         |
| 8   | **Blog clusters** for wall-mounted and ceiling cassette: 48 articles exist, none framed as the two equipment systems                                                                                                                                                      | 4                         |
| 9   | **Navigation**: menu is Services / Why us / Service areas / FAQs / Contact — no wall-mounted, cassette or bulk entry points                                                                                                                                               | 1                         |
| 10  | **Analytics**: no real GA4/GSC IDs (owner input)                                                                                                                                                                                                                          | blocker for tracking only |

## 6. Conflicts found — owner decision needed

1. **Wall-mounted 4.0 HP and 5.0 HP pages (brief §4B).** Wall-mounted split units are not
   manufactured above 3.5 HP. On the owner's instruction on 30 November the 4.0/5.0/5.5/6.0 rows
   were deleted from the sheet and the site, and the code blocks them at render and import time.
   This brief lists them again. **Recommendation: do not build them.** The two HP bands that do
   exist (1.0–1.5, 2.0–2.5, 3.0–3.5) get pages instead.
2. **Bulk pricing scope (brief §3A / §14).** The brief gives wall-mounted bulk as a single
   pair of figures (105/140, 100/135) while the live ladder is HP-aware (105/140 for 1.0–1.5 HP,
   123/184 for 2.0–2.5 HP, 149/219 for 3.0–3.5 HP). Both are the same discount (−12.5% / −16.7%)
   applied to each band's own rate, and the owner approved the HP-aware ladder on 30 November.
   **Recommendation: keep the HP-aware ladder**, and present the 105/140 pair as the 1.0–1.5 HP
   row so the brief's figures still appear on the page.
3. **Cassette bulk rates are new prices.** They will be added to the sheet's `Bulk & Discounts`
   tab, to `lib/pricing/bulk.ts` and to the cassette bulk page in the same change, so the
   "sheet and site hold the same rows" rule still holds. Approval to publish is taken from this
   brief; the owner can revise the figures before the cassette bulk page ships.
4. **Existing bulk URL.** `/aircond-bulk-servicing` (trilingual, indexed, internally linked) will
   stay as the parent. The two new pages are children that link up to it; nothing is renamed.
5. **Prices in the brief vs live table.** Wall servicing RM 120 / wash RM 160 is the 1.0–1.5 HP
   row on the live table; the site also publishes 140/210 and 170/250 for larger wall units, as
   the owner approved. No price is being changed by this project.

## 7. Risk register

| Risk                                                                    | Mitigation                                                                                                                                             |
| ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Cannibalisation between new HP pages and existing `/services/servicing` | HP pages target "1.5 HP aircond service price" style intent, link _up_ to the service page, never duplicate the full scope text                        |
| Cannibalisation between cassette bulk page and the existing bulk page   | Distinct parent/child URLs, distinct scope (cassette equipment), cross-links, one canonical each                                                       |
| Sheet/data drift when cassette bulk rates are added                     | Bulk rates live in `lib/pricing/bulk.ts` + the sheet's `Bulk & Discounts` tab, changed together; `/llms.txt` regenerates                               |
| Wall 4 HP+ content creeping back in                                     | `MAX_PUBLISHED_WALL_HP` guard + importer refusal (already shipped)                                                                                     |
| Thin pages multiplying                                                  | Every URL in the matrix carries its own scope, FAQ set and internal links; anything that cannot be made distinct is marked _consolidate_ and not built |
| Translation quality                                                     | New pages written in EN first, then MS and ZH with locale-specific keyword choices, verified by the trilingual metadata and hreflang checks            |
