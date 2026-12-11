# Bulk aircond installation — audit, price reconciliation and build plan

**Brief:** FINAL MASTER PROMPT — Alfazal Aircare bulk aircond installation & advanced SEO
**Audited build:** `3a7ae1f` (production, 2026-12-12)
**Auditor's rule for this document:** nothing below is "planned" unless it says *planned*.

---

## 0. Method

The brief orders an audit before any change. This is that audit, run against the
built site rather than against a wish list: 842 rendered pages, the three locale
trees, and the owner-approved price files in `lib/pricing/`.

| Source checked | What it told us |
| --- | --- |
| `.next/server/app/**/*.html` (full build) | 280 URLs per locale, 840 in the sitemap |
| `lib/pricing/price-list.json` | approved installation prices, already published |
| `lib/pricing/bulk.json`, `bulk-cassette.json` | the *servicing* bulk ladder, a different structure |
| `lib/content/**` | services, areas, brands, problems, posts, tools |
| `.qa/*.mjs` | 17 gates: crawl, locales, seo, a11y, schema, search, guides, mixed pricing, privacy, analytics, contrast, post links, segment audit, tool words, audit-full, titles, phases |

---

## 1. Live inventory (measured, not estimated)

| Section | EN URLs | Notes |
| --- | --- | --- |
| Home + legal (about, contact, faq, pricing, privacy, terms, cookies) | 8 | pricing page reads the approved sheet |
| Services (`/services/*`) | 9 | includes `/services/installation`, `/services/commercial`, `/services/residential` |
| Unit-type hubs (`/wall-mounted-*`, `/ceiling-cassette-*`) | 19 | capacity bands + service types, incl. `installation-dismantling` |
| Bulk servicing | 7 | `aircond-bulk-servicing`, `bulk-aircond-routine-servicing`, `bulk-aircond-chemical-wash`, `wall-mounted-…`, `ceiling-cassette-…`, `commercial-…` |
| Property segments | 15 | office, restaurant, retail shop, school, warehouse, factory, hotel, condominium, clinic, commercial building, shopping mall, property management, facility management, corporate, maintenance contract |
| Service areas | 91 | Kuala Lumpur, Selangor **and Putrajaya (+ precincts)** — already live |
| Brands | 21 | |
| Problems | 12 | |
| Tools / calculators | 8 | incl. `/tools/aircon-installation-cost-estimator` |
| Blog | 80 posts + 7 topic hubs | three locales, every post linked from a selling page |
| **Total per locale** | **280** | EN at root, `/ms`, `/zh` |

Sitemap: 840 URLs. Crawl gate: 0 broken links, 0 orphans.

---

## 2. Price reconciliation — the brief's prices are already live

Every standard installation price in the brief already exists in
`lib/pricing/price-list.json` under category **New Installation**, marked
`approved: true`, and is published on `/pricing` and the capacity pages.

| Type | Capacity | Brief | Live | Match |
| --- | --- | --- | --- | --- |
| Wall-mounted | 1.0–1.5 HP | RM360 | RM360 | ✅ |
| Wall-mounted | 2.0–2.5 HP | RM420 | RM420 | ✅ |
| Wall-mounted | 3.0–3.5 HP | RM460 | RM460 | ✅ |
| Ceiling cassette | 1.0–1.5 HP | RM390 | RM390 | ✅ |
| Ceiling cassette | 2.0–2.5 HP | RM450 | RM450 | ✅ |
| Ceiling cassette | 3.0–3.5 HP | RM520 | RM520 | ✅ |
| Ceiling cassette | 4.0–4.5 HP | RM580 | RM580 on band **4.0–5.0 HP** | ✅ price, ⚠ label |
| Ceiling cassette | 5.0–6.0 HP | RM650 | RM650 on band **5.5–6.0 HP** | ✅ price, ⚠ label |

**Decision on the two band labels.** The approved sheet splits the top cassette
as 4.0–5.0 HP (RM580) and 5.5–6.0 HP (RM650); the brief writes 4.0–4.5 and
5.0–6.0. The prices are identical, only the cut-off is drawn differently. The
sheet's labels ship today on `/pricing`, the cassette hub and two posts in three
languages. Changing them means rewriting published content with no price change,
so **the sheet's labels stay** unless the owner says otherwise. No installation
price on the site is edited by this project.

---

## 3. The discount structure — new, and it must not touch servicing

This is the one place where the brief could break something already approved.

| Quantity | Brief — *installation* discount | Live — *servicing* bulk ladder |
| --- | --- | --- |
| 1–4 | 0% | no bulk rate |
| 5–9 | 5% | 5% |
| 10–19 | 10% | 10% |
| 20–49 | **15%** | fixed RM105 service / RM140 wash (12.5% derived) |
| 50–99 | **20%** | fixed RM100 / RM135 (16.67% derived) |
| 100+ | **25%** | quotation |

The servicing ladder was approved separately on 2026-11-30 and is published in
all three languages on five bulk pages. The brief's tiers are for **installation
charges** and say nothing about servicing, so:

1. Installation gets **its own** price source (`lib/pricing/installation.json`)
   and its own calculator. The servicing ladder is not modified.
2. The two are never blended, never stacked, and each page states which ladder it
   is using. A 20-unit servicing job still pays RM105/unit; a 20-unit
   installation job gets 15% off installation charges.
3. The installation rule is the one the brief draws in capitals: the discount
   applies to eligible installation charges only, never to the total bill, and
   never to materials, wiring, piping, trunking, hacking, access equipment,
   dismantling, disposal or transport.

Approved wording (verbatim, already owner-supplied):

- **EN** — "Bulk discounts apply to eligible aircond installation charges only. Additional materials, accessories and separately charged services are excluded. The discount does not apply to the total bill."
- **MS** — "Diskaun pemasangan pukal hanya terpakai kepada caj pemasangan aircond yang layak. Bahan tambahan, aksesori dan perkhidmatan yang dikenakan caj berasingan tidak termasuk. Diskaun tidak terpakai kepada jumlah keseluruhan bil."
- **ZH** — "批量优惠仅适用于符合条件的冷气安装费用，不包括额外材料、配件及单独收费的服务。此折扣不适用于整张账单的总金额。"

---

## 4. URL architecture — preserve, do not rebuild

The brief proposes `/en/`, `/ms/`, `/zh-hans/`. The live site already ships a
consistent, indexed architecture:

| Live | Behaviour |
| --- | --- |
| `/` | English, canonical, `hreflang="en-MY"` |
| `/ms/…` | Bahasa Malaysia with **translated slugs** (`/ms/pemasangan…`, `/ms/masjid-…`) |
| `/zh/…` | Simplified Chinese, English slugs kept |
| `/en/…` | 308 → the same path without the prefix |

`hreflang` for all three plus `x-default` is emitted on every page and passes the
locale gate on 840 URLs. Renaming to `/zh-hans/` would rewrite 280 indexed URLs
for a cosmetic match with the brief's example, so **the existing structure
stays**; this is the "preserve the established architecture" clause in §6A.

### 4.1 Brief page → live page

| Brief asks for | Live today | Verdict |
| --- | --- | --- |
| `/aircond-installation/` | `/services/installation` | keep URL, expand content |
| `/commercial-aircond-installation/` | `/services/commercial` | keep, add installation depth |
| `/residential-aircond-installation/` | `/services/residential` | keep, add installation depth |
| `/wall-mounted-aircond-installation/` | `/wall-mounted-aircond-servicing` + `…/installation-dismantling` | **new hub needed** (installation is not servicing) |
| `/ceiling-cassette-aircond-installation/` | `/ceiling-cassette-aircond-servicing/installation-dismantling` | **new hub needed** |
| `/aircond-installation-bulk/` | — | **missing — build** |
| `/ceiling-cassette-installation-bulk/` | — | **missing — build** |
| 6 wall HP URLs | 3 approved capacity bands (1.0–1.5, 2.0–2.5, 3.0–3.5) | 3 band pages, not 6 near-duplicates |
| 10 cassette HP URLs | 4 approved bands (1.0–1.5, 2.0–2.5, 3.0–3.5, 4.0–5.0, 5.5–6.0) | 5 band pages, not 10 |
| 13 industry installation pages | 15 industry *servicing* pages exist | build installation pages, link both ways |
| 30+ location pages | 91 area pages exist (KL, Selangor, Putrajaya) | add installation sections to the strongest areas rather than 30 doorway pages |
| 20 blog topics | 80 posts exist; 6 of the 20 are already covered | 14 new posts, 6 mapped to existing |
| Production form | general quote form (name, phone, email, area, service, property type, message) | **bulk installation quote form missing** |

**Rule applied:** a page is only created where the search intent differs. Six
wall HP URLs become three band pages because the *price* is identical inside each
band — six pages would be six pages of the same RM360.

---

## 5. Gaps — what is genuinely missing

| # | Gap | Impact |
| --- | --- | --- |
| 1 | Two bulk installation landing pages | the brief's core commercial pages |
| 2 | Installation-only quantity discount (6 tiers) + calculator | nothing on the site discounts installation today |
| 3 | Bulk installation quote form (company, type, HP mix, timeline, file) | current form cannot capture a 40-unit project |
| 4 | Wall + cassette **installation** hubs and 8 band pages | installation intent currently lands on servicing pages |
| 5 | 13 industry installation pages | only servicing is covered per industry |
| 6 | Installation sections on high-value area pages | 91 areas are servicing-only |
| 7 | 14 blog posts from the brief's list | 6 already exist |
| 8 | GA4 / Search Console / Bing | owner IDs still missing — tracked, not invented |

---

## 6. Build order

| Phase | Deliverable | State |
| --- | --- | --- |
| A | `lib/pricing/installation.json` + `lib/pricing/installation.ts` (tier engine, 2-dp money, mixed type), boundary tests 4/5/9/10/19/20/49/50/99/100 + the brief's RM3,740 example | **this pass** |
| B | `/aircond-installation-bulk` + `/ceiling-cassette-installation-bulk`, calculator UI, 3 locales | next |
| C | Wall + cassette installation hubs, 8 capacity pages, internal links | |
| D | Bulk installation quote form (`/api/bulk-installation-quote`) with validation + honeypot | |
| E | 13 industry installation pages | |
| F | Installation block on the top 30 area pages | |
| G | 14 blog posts | |
| H | Schema (Service + FAQPage + BreadcrumbList), sitemap, full QA sweep, final report | |

---

## 7. Test plan (written before the code)

| Case | Expectation |
| --- | --- |
| 4 units | 0% |
| 5 / 9 units | 5% |
| 10 / 19 units | 10% |
| 20 / 49 units | 15% |
| 50 / 99 units | 20% |
| 100 / 250 units | 25% |
| Brief example | 10 × RM360 = RM3,600 → 10% = RM360 → RM3,240; + RM500 materials = **RM3,740** (never 10% of RM4,100) |
| Mixed project | 3 wall 1.0–1.5 + 7 cassette 2.0–2.5 = 10 units → 10% on (RM1,080 + RM3,150) = RM4,230 → discount RM423 → RM3,807 |
| Materials | never discounted, added after |
| 101 units, 100+ tier | 25%, no further discount promised, quotation offered |

---

## 8. Decisions recorded

1. Installation prices: unchanged, they already match the brief.
2. Cassette band labels: sheet's 4.0–5.0 / 5.5–6.0 stay.
3. Servicing bulk ladder: untouched; installation discounts are a separate ladder.
4. Locale URLs: unchanged (no `/zh-hans/` migration).
5. 16 HP URLs collapse to 8 capacity pages.
6. Location work goes into existing area pages, not new doorway URLs.
7. No fabricated projects, reviews, certifications or client logos — the brief's
   E-E-A-T section is honoured by publishing process and pricing facts, not by
   inventing cases.
