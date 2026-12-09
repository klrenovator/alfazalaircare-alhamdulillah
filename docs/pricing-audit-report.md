# Pricing implementation — completion and audit report

**Date:** 30 November 2026
**Source:** `Alfazal_Air_Care_Simple_Price_List`
(Google Sheets `1mO1dPbcvOs1KWfCTKcZ1qqBgBVK4hr_wJhDv8eYjUdo`, tab `Price List`, retrieved 30 Nov 2026)
**Branch:** `arena/86fe14b4-alfazalaircare-Alhamdulillah`

---

## 1. What was built

| Layer | File | What it does |
|---|---|---|
| Transcription | `lib/pricing/price-list.json` | Sheet rows verbatim: category, service, specification, price from/to, price type, unit, `approved` flag. **96 rows since the 30 Nov 2026 cleanup** (was 148); the 52 rows that are not on the website are in `lib/pricing/price-list-retired.json` with a reason each |
| Importer | `scripts/import-master-price-list.mjs` | Rebuilds the JSON from `scripts/data/price-list-sheet.tsv`, a copy of the tab; the only place prices enter the repo, and it refuses a wall-mounted row above 3.5 HP |
| Engine | `lib/pricing/index.ts` | Types, `publicRows` filter, `priceText`, `unitGroups`, `findUnitRow`, `calculatorTable`, `overhaulBreakdown`, `relocationBreakdown`, installation inclusions |
| Pricing page | `components/pages/pricing-page.tsx` | Full per-category tables, inclusions, package explanations, contracts, materials, policies |
| Service pages | `components/pages/service-detail.tsx` | A price table per service, read from the same engine |
| Home page | `lib/content/pricing.ts`, `components/sections/home-pricing.tsx`, `components/sections/home-hero.tsx` | Highlights and hero figures derived, never typed |
| Calculators | `lib/tools/config.ts` | `servicePrices.table` is generated from the master list at import time |
| Search | `lib/search/docs.ts` | Price documents built from the same table |
| Structured data | `lib/structured-data.ts` | `Offer`/`PriceSpecification` now take the approved numeric figure (the old code stripped characters from a display string, which mangled `RM 2.50` and ranges) |
| Audit | `scripts/audit-prices.mjs` | Scans every `RM` amount in shipped source and confirms no red cross exists |

Commands: `npm run import:prices`, `npm run audit:prices`, `npm run build`.

## 2. Surfaces now reading the master list

- **Pricing page** (`/pricing`, `/ms/harga`, `/zh/pricing`): 11 tables — normal servicing,
  chemical wash, chemical overhaul, new installation, dismantling, gas & troubleshooting,
  parts & repairs, PCB, compressor, extra materials, maintenance contracts — plus the
  relocation block, the overhaul composition block and the installation inclusions.
- **Service pages** with their own price table: installation, servicing, chemical wash,
  chemical overhaul, gas top-up, maintenance.
- **Home page**: six highlights (service, wash, overhaul, installation, gas, troubleshooting)
  and the hero strip.
- **Calculators**: servicing cost estimator (service × unit × HP), installation cost
  estimator; unlisted combinations show "Please contact our team for a quotation".
- **FAQs, service copy, area pages, brand pages, blog posts, meta descriptions** updated to
  the same figures (see §4).
- **Structured data**: `hasOfferCatalog` on the pricing page carries the six approved
  starting figures.

## 3. Prices published (approved rows only)

Normal servicing: wall 120 / 140 / 170; cassette 160 / 200 / 230 / 290; floor 350.
Chemical wash: wall 160 / 210 / 250; cassette 190 / 230 / 270 / 320; floor 400.
Chemical overhaul: wall 640 / 780 / 890; cassette 780 / 880 / 1,070 / 1,250.
Installation: wall 360 / 420 / 460; cassette 390 / 450 / 520 / 580 / 650.
Dismantling: wall 120 / 150 / 180; cassette 200 / 280 / 350.
Gas: R22 from RM 2.50 per PSI, R32 and R410A from RM 3 per PSI.
Troubleshooting 120–180 per job; leak detection 120; copper leak repair from 180 / 300.
Parts, PCB and compressor ranges as listed; extra materials 7–85 per ft/set/point;
contracts 399–3,999 per year.

## 4. Old figures swept

Every company-owned price claim was rewritten. The ones that mattered most:

| Where | Was | Now |
|---|---|---|
| Home page hero + meta | RM 99 / RM 250 | RM 120 / RM 360 |
| Home highlights, pricing page | 99 / 160 / 220 / 250 / 130 / 88 | 120 / 160 / 640 / 360 / from RM 3 per PSI / 120 |
| Servicing FAQ (3 languages) | RM 99 / 160 / 220 | RM 120 / 160 / 640 |
| Service page: overhaul | "around RM 220 … budget RM 300–350" | RM 640, scope spelled out |
| Service page: repairs | capacitor 80–150, fan motor 180–350, board 300–600, drain pump 150–250, compressor 700–1,400 | 180–230, 550–1,050, 250–1,500, 350–550, compressor repair 450–800 |
| Service page: gas | "top-up around RM 130" | per PSI: 2.50 (R22), 3 (R32/R410A) |
| Diagnostic "RM 88, credited against the repair" | invented waiver | fixed troubleshooting fee 120 / 150 / 180, nothing credited |
| After-hours surcharge "RM 80–150" | invented | "confirmed before anyone travels" (surcharge rows are withheld) |
| "Multiple units qualify for a discount" | invented discount | each unit charged at its own published rate |
| Area pages (10 files) | RM 99 / RM 220 / four units RM 396 | RM 120 / RM 640 / RM 480 |
| Blog: service price guide | table of 6 rows, 3 languages | rebuilt from the master list, 8 rows |
| Blog: gas price guide | per-HP market table | per-PSI rate table |
| Blog: AMC, Daikin, cassette, window, tripping breaker, near-me | stale figures | matched to the list, or replaced with the quotation line where the category is withheld |

`RM<number>` was also normalised to `RM <number>` across 19 files (202 occurrences) so the
format is identical everywhere.

## 5. Deliberately excluded (red cross)

51 rows, in every surface: wall 4.0–5.0 and 5.5–6.0 servicing and wash; wall 4.0–5.0
overhaul and dismantling; **all** reinstallation; eight installation brackets incl. every
window unit; three full gas refills; compressor diagnosis and electrical testing; five parts
items; four compressor replacements; five extra materials; **all** additional charges;
window servicing and washing.

**Updated 30 Nov 2026 (owner instruction).** These rows are no longer merely withheld: they
are deleted from the sheet's `Price List` tab and from `lib/pricing/price-list.json`, and
recorded with a reason in `lib/pricing/price-list-retired.json`. The sheet and the site now
hold the same 96 rows. Section 2's "stay withheld" wording describes the state before that
cleanup.

Verified absent from the built site: see §6.

## 6. Audit results

- `npm run audit:prices`: 661 `RM` mentions in source — 601 match an approved row or a whole
  multiple of one (package totals); 60 are non-service arithmetic. **No red cross anywhere.**
- Built-site verification across all **684 URLs** in the sitemap:
  - red-cross character found on **0 pages**;
  - 1,453 `RM` mentions, of which **18 pages** contain a figure outside the master list — all
    of them non-service arithmetic (electricity tariff and computed bills, inverter savings,
    repair-vs-replacement example inputs, one competitor "RM 199" advert);
  - **0 service-price violations.**
- `npm run build`: 699 pages, clean. `tsc --noEmit`: clean. `eslint .`: clean.
- `.qa/a11y.mjs` 38 pages, 0 issues. `npm run qa:contrast` 19/19 AA. `.qa/search.mjs` 38/38.
  `.qa/schema.mjs` no collisions. `.qa/audit-full.mjs` 684 URLs, `issueCount: 0`.

## 7. Needs the owner's approval or a corrected sheet

1. **Relocation — resolved, two rows still need a figure.** The owner confirmed the rule on
   30 Nov 2026: dismantling (by HP) + RM 50 transportation + installation (by HP), with
   reinstallation sold only as dismantling + installation (no separate reinstallation price).
   Published totals: wall 530 / 620 / 690; cassette 640–700 / 850–910 / 1,050.
   Cassette rows keep the sheet's own bands (1.0–2.5, 3.0–4.5, 5.0–6.0) with the sheet's
   dismantling figure, and show a range where the band spans two installation sizes.
   **Wall-mounted 4.0–5.0 HP is no longer published at all** — the owner confirmed that
   wall-mounted units are not manufactured in that size, so the row was removed rather than
   quoted. Nothing about relocation is now waiting on the owner.
2. **Chemical overhaul — resolved on 30 Nov 2026, sheet wins.** The sheet's own package
   figures are published: wall 640 / 780 / 890, cassette 780 / 880 / 1,070 / 1,250. They
   replace the earlier 380 / 450 / 550 and 500 / 600 / 670 / 800 that the site had carried
   since the first import, and every published claim was re-pointed at the new figures.
   Every package now equals its components exactly: wall 1.0–1.5 is 120 + 160 + 360 = 640,
   and cassette 2.0–2.5 was corrected from 960 to 880 (200 + 230 + 450) by the owner on the
   same day, then re-published in all three languages.
3. **Reinstallation (7 rows, all withheld).** While it stays withheld, relocation cannot be
   computed from components even if rule 1 is settled.
4. **Gas — settled: per PSI stands.** The owner confirmed on 30 Nov 2026 that 2.50 / 3.00
   are ringgit per PSI as written, so gas is quoted per PSI actually used after a leak check.
   No flat refill price is published (the three full-refill rows stay withheld).
5. **Additional charges — settled: nothing published.** All eight rows (inspection visit,
   emergency, after-hours, public holiday, difficult access, high-rise access, old-unit
   disposal, additional technician) stay withheld. They are quoted per job when they apply.
6. **Window units — settled: not offered.** "Window unit ni rakhna" (owner, 30 Nov 2026).
   The four window rows stay withheld, and the window-servicing article was removed from the
   blog in all three languages rather than left describing a service we do not sell.
7. **Maintenance contracts — settled: keep the Malaysian convention.** The seven annual
   packages are published as they stand, priced by the number of units covered; visits are
   scheduled normal services at the published rate. No visit count is invented in the sheet.
8. **Notes tab — rewritten.** The truncated red-cross note is gone. The tab now carries seven
   numbered rules (withheld prices, relocation formula, relocation bands, reinstallation,
   overhaul, wall 4.0–5.0 HP, one source) plus a dated changelog.
9. **AI price file — shipped.** `/llms.txt` is generated from `lib/pricing` at build time, so
   its figures cannot drift from the pages. It lists every published row, the relocation
   formula and totals, and states plainly that window units are not serviced and that anything
   without an approved figure is a quotation. Withheld rows are filtered before rendering.

## 8. How to change a price from now on

Edit the sheet → `npm run import:prices` → `npm run audit:prices` → `npm run build`.
One file changes; every page, calculator, schema block and FAQ follows. Details in
`docs/pricing-master-list.md`.
