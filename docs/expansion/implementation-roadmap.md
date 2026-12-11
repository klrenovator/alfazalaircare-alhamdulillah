# Implementation roadmap — two-system aircond architecture

Companion to `2026-11-30-website-audit.md` and `page-opportunity-matrix.csv`.
Nothing in this document is built yet. It is the plan to approve before mass page creation,
as the brief requires.

## 0. The idea in one line

Add the **equipment-type axis** (wall-mounted / ceiling cassette) on top of the existing
job-type and customer-type axes, then push depth under it: unit-type services, HP bands, bulk
per unit type, industry pages, a small set of local pages, and blog clusters that feed them.
Nothing existing is deleted, renamed or repriced.

## 1. URL architecture

English stays at the root, Malay localises the slug, Chinese reuses the English slug — the
convention already used across the site (`/servis/cuci-kimia`, `/zh/services/chemical-wash`).

```
/services                                   (existing hub — gains an equipment-type section)
├── /wall-mounted-aircond-servicing                        NEW  hub  (ms /servis/aircond-dinding)
│   ├── /basic-servicing                                   NEW
│   ├── /chemical-wash                                     NEW
│   ├── /chemical-overhaul                                 NEW
│   ├── /installation-dismantling                          NEW
│   ├── /1-0-1-5-hp                                        NEW
│   ├── /2-0-2-5-hp                                        NEW
│   └── /3-0-3-5-hp                                        NEW
├── /ceiling-cassette-aircond-servicing                    NEW  hub  (ms /servis/aircond-cassette)
│   ├── /basic-servicing  /chemical-wash                   NEW
│   ├── /chemical-overhaul  /installation-dismantling      NEW
│   └── /1-0-1-5-hp  /2-0-2-5-hp  /3-0-3-5-hp  /4-0-6-0-hp NEW
├── /services/servicing  /chemical-wash  /commercial       EXISTING — improved, not replaced
└── /aircond-bulk-servicing                                EXISTING — stays the bulk parent
    ├── /wall-mounted-bulk-aircond-servicing                NEW
    ├── /ceiling-cassette-bulk-servicing                    NEW
    ├── /bulk-aircond-chemical-wash                         NEW
    ├── /bulk-aircond-routine-servicing                     NEW
    ├── /commercial-bulk-aircond-servicing                  NEW
    ├── /corporate-aircond-maintenance                      NEW
    └── /aircond-maintenance-contract                       NEW (child of /services/maintenance)

Industry pages (12, new):  /office-  /commercial-building-  /condominium-  /hotel-
/restaurant-  /shopping-mall-  /retail-shop-  /factory-  /warehouse-  /school-  /clinic-
/property-management-  /facility-management-   (+ aircond-servicing / -maintenance)

Local pilots (6, new): /wall-mounted-aircond-servicing-mont-kiara,
/ceiling-cassette-aircond-servicing-bangsar, /bulk-aircond-servicing-petaling-jaya,
/wall-mounted-aircond-servicing-subang-jaya, /ceiling-cassette-aircond-servicing-puchong,
/commercial-aircond-maintenance-shah-alam

Blog (12, new): /blog/<slug> — wall cluster 5, cassette cluster 4, corporate cluster 3
```

54 new pages × 3 locales = **162 new URLs**; sitemap grows from ~688 to ~850 paths.
HP pages stop at 3.5 HP for wall-mounted: 4.0 and 5.0 HP wall units do not exist and stay out
of the site, the sheet and the dataset (see audit §6.1).

## 2. Phases, in build order

Each phase ships as its own branch → PR → merge → Vercel production → live verification, and
each is finished and validated before the next begins.

### Phase 2 — Equipment-type foundation (10 pages, 30 URLs)

| Deliverable                           | Detail                                                                                                                  |
| ------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `/wall-mounted-aircond-servicing`     | Wall-specific anatomy and scope, service table, HP price tables, what is excluded, access notes                         |
| `/ceiling-cassette-aircond-servicing` | Cassette-specific anatomy (panel, blower, drain pan, condensate pump, ceiling void), four HP tables, access notes       |
| 8 unit-type service pages             | basic, chemical wash, overhaul, installation-dismantling for each system                                                |
| Navigation                            | Add "Wall-mounted" and "Ceiling cassette" to the header Services menu (mega-menu on desktop, accordion on mobile)       |
| Existing pages                        | `/services`, `/services/servicing`, `/services/chemical-wash` gain a unit-type selector block; copy untouched otherwise |

Why first: every later page (HP, bulk, industry, local) needs a parent with real content, and
the two hubs are the pages this brief is actually about.

### Phase 3 — Bulk per system (7 pages, 21 URLs)

- Wall-mounted bulk page: HP-aware ladder (1–4 / 5–9 / 10–19 / 20–49 / 50–99 + 100+/200+/500+),
  wall calculator, mixed-HP example.
- Ceiling cassette bulk page: the four-band tables from the brief —
  20–49: 145/175, 180/210, 210/245, 265/290 · 50–99: 140/170, 175/205, 200/235, 255/280 —
  entered into `lib/pricing/bulk-cassette.json` (a separate module — the wall ladder is never
  reused or averaged) **and** the sheet's `Bulk & Discounts` tab in the same change, with the
  cassette calculator.
- Bulk chemical wash, bulk routine, commercial bulk, corporate maintenance, maintenance contract.
- `/aircond-bulk-servicing` keeps its URL and becomes the parent, with children linked.

**Phase 3 progress**

| Item                               | State                                                                                                                                                                                                               |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Wall bulk page (3 locales)         | Built — `/wall-mounted-aircond-bulk-servicing`, MS `servis-pukal-aircond-dinding`, ZH mirrors EN                                                                                                                    |
| Cassette bulk page (3 locales)     | Built — `/ceiling-cassette-aircond-bulk-servicing`, MS `servis-pukal-aircond-cassette`                                                                                                                              |
| Cassette ladder in code            | `lib/pricing/bulk-cassette.json` — bases, 5%/10%, pinned 20–49 and 50–99, quotation at 100+                                                                                                                         |
| Sheet `Bulk & Discounts`           | Cassette block + rules 10–15 written 2026-11-30                                                                                                                                                                     |
| Wall ladder widening               | Every wall band now carries its own published 20–49 / 50–99 row (105/140, 123/184, 149/219 · 100/135, 117/175, 142/208)                                                                                             |
| Parent page                        | `/aircond-bulk-servicing` links both system ladders; hub pages show their own system's table                                                                                                                        |
| Bulk chemical wash (3 locales)     | Built — `/bulk-aircond-chemical-wash`, MS `servis-pukal-aircond-cuci-kimia` · wash column only, wall + cassette                                                                                                     |
| Bulk routine servicing (3 locales) | Built — `/bulk-aircond-routine-servicing`, MS `servis-pukal-aircond-servis-rutin` · normal-service column only                                                                                                      |
| Commercial bulk (3 locales)        | Built — `/commercial-bulk-aircond-servicing`, MS `servis-pukal-komersial-aircond` · programme copy, not a second bulk ladder                                                                                        |
| Corporate maintenance (3 locales)  | Built — `/corporate-aircond-maintenance`, MS `penyelenggaraan-aircond-korporat` · multi-site accounts, one monthly invoice                                                                                          |
| Maintenance contract (3 locales)   | Built — `/aircond-maintenance-contract`, MS `kontrak-penyelenggaraan-aircond` · the seven approved annual packages read from `lib/pricing/maintenance.ts`, with per-unit-per-year arithmetic labelled as arithmetic |
| Remaining                          | None in Phase 3 — Phase 4 (HP pages) next                                                                                                                                                                           |
| Owner decision open                | Approved cassette 20–49 / 50–99 rates sit ~8.5% below standard, marginally _above_ the 10% band at 10–19 units. Published exactly as approved; owner to confirm.                                                    |

### Phase 4 — HP pages (7 pages, 21 URLs)

Wall 1.0–1.5 / 2.0–2.5 / 3.0–3.5 HP; cassette 1.0–1.5 / 2.0–2.5 / 3.0–3.5 / 4.0–6.0 HP.
Each page: the band's own price rows, what the band is used for, how long the work takes, how
often to service in Malaysian conditions, band-specific FAQs, links to the band's calculators.
No HP × service pages — those intents are anchors inside the HP page (matrix S4-09).

**Phase 4 progress**

| Item                            | State                                                                                                                                                                                       |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Wall 1.0–1.5 HP (3 locales)     | Built — `/wall-mounted-aircond-servicing/1-0-1-5-hp`, MS `servis/aircond-dinding/1-0-1-5-hp` · all six approved rows, bulk ladder, durations, bedroom rhythm                                |
| Wall 2.0–2.5 HP (3 locales)     | Built — `/2-0-2-5-hp` · living-room load, wash-vs-service guidance, two-person overhauls                                                                                                    |
| Wall 3.0–3.5 HP (3 locales)     | Built — `/3-0-3-5-hp` · top of the wall range; states plainly that no 4.0 HP wall split exists                                                                                              |
| Row selection                   | `lib/pricing/hp-bands.ts` — a band prints every approved row whose capacity overlaps it, keeping the row's own specification; nothing re-labelled                                           |
| Cassette 1.0–1.5 HP (3 locales) | Built — `/ceiling-cassette-aircond-servicing/1-0-1-5-hp`, MS `servis/aircond-cassette/1-0-1-5-hp` · four rows plus dismantle/relocation at their approved 1.0–2.5 HP range                  |
| Cassette 2.0–2.5 HP (3 locales) | Built — `/2-0-2-5-hp` · meeting rooms and retail floors; same 1.0–2.5 HP dismantle/relocation rows                                                                                          |
| Cassette 3.0–3.5 HP (3 locales) | Built — `/3-0-3-5-hp` · open floors and halls; dismantle/relocation move to the 3.0–4.5 HP rows                                                                                             |
| Cassette 4.0–6.0 HP (3 locales) | Built — `/4-0-6-0-hp` · the two-price band: install 4.0–5.0 (RM 580) and 5.5–6.0 (RM 650), dismantle/relocation at 3.0–4.5 and 5.0–6.0, with a `priceNote` saying so in all three languages |
| Hub linking                     | Each hub lists its own capacity pages only; pages link up to the hub and sideways to their siblings, plus the bulk, wash, overhaul and full-price pages                                     |
| Remaining                       | None in Phase 4 — Phase 5 (commercial and industry) next                                                                                                                                    |

### Phase 5 — Commercial and industry (12 pages, 36 URLs)

Office, commercial building, condominium, hotel, restaurant, shopping mall, retail, factory,
warehouse, school, clinic, property management, facility management, corporate maintenance.
Each: the segment's equipment mix, access and timing constraints, what is included, how a
programme is quoted, links to bulk and contract pages. No invented clients, SLAs or case studies.

**Phase 5 progress**

| Item                                  | State                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| ------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Offices (3 locales)                   | Built — `/office-aircond-servicing`, MS `servis-aircond-pejabat` · staggered bays, cassette-heavy stock, per-unit records for the landlord                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| Commercial buildings (3 locales)      | Built — `/commercial-building-aircond-servicing` · riser and lift access, common areas kept on a separate schedule from tenanted floors, asset register                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Condominiums (3 locales)              | Built — `/condominium-aircond-maintenance` · unit access, guardhouse and lift rules, per-unit or block invoicing, water containment in a home                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| Hotels (3 locales)                    | Built — `/hotel-aircond-maintenance` · rooms inside the checkout window, public areas overnight, a record per room, ducted and VRV stated as quote-only                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Restaurants (3 locales)               | Built — `/restaurant-aircond-servicing` · grease load, before-opening works, drain and odour first, kitchen exhaust explicitly not serviced                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| Shopping malls (3 locales)            | Built — `/shopping-mall-aircond-maintenance` · tenant lots against common areas, after-hours permits and inductions, central plant quoted separately                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Shared renderer                       | `components/pages/segment-page.tsx`; copy in `lib/content/segments.ts`, written per locale. Segment pages print no price table of their own — they link into the pages that own the figures, so nothing can drift ahead of the master list                                                                                                                                                                                                                                                                                                                                                                                                   |
| Hub linking                           | `/services/commercial` gained a six-card "by premises type" block, which is what gives the new pages their inbound links                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| Retail shops (3 locales)              | Built — `/retail-shop-aircond-servicing` · one to five units, before-opening visits, and a plain statement that four units is not a bulk job                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| Factories (3 locales)                 | Built — `/factory-aircond-maintenance` · office and control-room kit priced per unit; production-floor ducted plant surveyed, and heat load named as a load problem rather than a cleaning one                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| Warehouses (3 locales)                | Built — `/warehouse-aircond-maintenance` · spot-cooling reality, height access, and three things the trade does not do: whole-warehouse cooling, ducted/VRV on the floor, cold rooms                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Schools (3 locales)                   | Built — `/school-aircond-servicing` · holiday programmes, child-safety rules, a written per-unit quote and a per-room record for the office                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| Clinics (3 locales)                   | Built — `/clinic-aircond-maintenance` · drain hygiene and low-noise after-hours work, with an explicit line that cleaning is not air-quality certification                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| Property management (3 locales)       | Built — `/property-management-aircond-services` · several blocks on one account, per-unit billing split by block, a report pack for the AGM                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| Remaining                             | None in Phase 5 — S5-13 built 2026-11-30, Phase 5 now closed                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| S5-13 facility management (3 locales) | **Built 2026-11-30 on instruction** — `/facility-management-aircond-services`, MS `perkhidmatan-aircond-pengurusan-fasiliti`, ZH mirrors EN. Written as a _subcontracting_ page, not a thirteenth premises page: work orders in the client's reference format, a PPM calendar per site, per-unit records, one invoice split by site, vendor-registration documents supplied before a work order is raised, and a plain statement that a standing 24/7 promise is not sold. No invented SLAs, insurance levels or response times. Property management gained a reciprocal link; the commercial hub card grid picked it up from `segmentKeys`. |
| Audit of phases 2–7                   | Run 2026-11-30 — `docs/expansion/phases-audit-2026-11-30.md`, script `.qa/phases.mjs`. 801 URLs, all 200, 0 canonical / hreflang / H1 / duplicate-title defects; phases 2, 3, 4, 6 complete, 5 complete with S5-13, 7 at one article of twelve.                                                                                                                                                                                                                                                                                                                                                                                              |

### Phase 6 — Local depth, not local volume (executed 2026-11-30)

**The plan changed, on evidence.** The original brief was six location × service pages. When
the phase started, the site was found to carry **91 area pages in three locales (273 URLs)**,
each already titled "Air-Cond Service in <area>" and already structured with what work looks
like there, the buildings, local faults, access rules and area FAQs. Six new
`/aircond-servicing-<area>` pages would have competed with those for the same query and split
the internal links between two URLs for one intent.

Owner confirmation: coverage is area-wide — Selangor, Kuala Lumpur and Putrajaya, every
sub-area — so "where the team is nearest" cannot choose the pilot either.

What was done instead, on the owner's list of ten areas (Cheras, Puchong, Shah Alam, Petaling
Jaya, Klang, Mont Kiara, Putrajaya, Subang Jaya, Bangsar, Setapak):

| Change                                                                                                                                                                                                                                                                           | Applies to |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| Two more area-specific paragraphs per locale, written from the local constraint (Cheras traffic and back-lane condensers; Klang salt air; Shah Alam gate passes and student turnover; Mont Kiara fan-coil terminals and lift bookings; Putrajaya FM contracts; Setapak walk-ups) | the ten    |
| One more area question per locale, answered in full and carried in FAQPage schema                                                                                                                                                                                                | the ten    |
| "What a visit costs in this area" — a price block read from `lib/pricing`, so no figure is typed by hand                                                                                                                                                                         | the ten    |
| "Premises we look after here" — links from the area to the premises pages that match its buildings (hand-written for the ten; inferred from each area's own building list for the rest)                                                                                          | all 91     |

Result: the ten went from 665–773 to **938–1,055 words** (MS 836–952, ZH 1,367–1,578 CJK) with
no new URL, no new redirect, and no competition between two pages for one query. The remaining
81 areas keep their structure and gain the premises row.

### Phase 7 — Blog clusters (12 articles, 36 URLs)

Five wall-mounted, four cassette, three corporate articles, each linking to its service pages
and receiving links back. Existing 48 articles are audited for overlap first; anything that
duplicates a planned article is updated instead of adding a competitor page.

**Phase 7 progress**

| Item                                                                              | State                                                                                                                                                                                                                                                                   |
| --------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Overlap audit                                                                     | Done 2026-11-30 — 48 existing posts mapped by cluster; **three planned ideas dropped** (cassette-vs-wall, AMC maths for offices, inverter payback) because an existing post or the inverter calculator already owns them. Plan in `docs/expansion/phase-7-blog-plan.md` |
| Article 1 — wall-mounted service walkthrough                                      | Built in EN, MS and ZH — `/blog/wall-mounted-aircond-service-walkthrough` · the visit itself: baseline readings, dry service vs wash vs overhaul, blower and drain, what a report must contain                                                                          |
| Articles 2–3 — dripping water, freezing up                                        | Built in EN, MS and ZH — `/blog/wall-mounted-aircond-water-dripping` and `/blog/wall-mounted-aircond-freezing-up` · the four drip causes ordered by cost, and ice as a symptom of airflow or charge, with the do-not-chip-the-ice warning                               |
| Articles 4–5 — monthly check, what kills a unit                                   | Built in EN, MS and ZH — `/blog/wall-mounted-aircond-monthly-check` and `/blog/what-kills-a-wall-mounted-aircond` · five checks in ten minutes with a supply-air temperature record, and the nine causes of early death with a worth-fixing column                      |
| Articles 6–7 — cassette layout, drain pump                                        | Built in EN, MS and ZH — `/blog/ceiling-cassette-1-way-2-way-4-way` and `/blog/cassette-aircond-drain-pump-failure` · throw direction against room shape, and the four outcomes behind a wet ceiling tile                                                               |
| Articles 8–12 — rattling, office filters, tender scope, landlord/tenant, handover | Built in EN, MS and ZH — the last five. Phase 7 copy is complete: **12 articles, 36 URLs**                                                                                                                                                                              |
| Hero images                                                                       | Built — twelve 1200×630 photographs, one per article, with translated alt text. Slice 5 of the Phase 7 plan is complete.                                                                                                                                                |
| Cluster links                                                                     | Built — `related.posts` gives each Phase 7 article its two or three siblings in the same cluster (wall faults, cassette faults, office, corporate paperwork), rendered as "In the same cluster" above the generic related box. 36 cluster edges, gated by `qa:posts`.   |

### Phase 8–10 — Multilingual, QA, ongoing

Translations are written within each phase (not batched at the end) because the MS and ZH
versions are what makes these pages rank locally. Then: full QA sweep, then Search Console-led
expansion.

**Bulk and commercial depth — two guides added, 2026-11-30.**

`bulk-aircond-servicing-building-plan` answers how a sixty-unit job is actually
run (access, a three-day schedule, the tenant notice, the per-unit record) and
`aircond-maintenance-budget-per-building` turns the published ladders into one
number per unit per year, with the repairs and access lines that committees
forget. Both are wired into the commercial-building, property-management,
facility-management and hotel pages, and both carry the published rates so the
arithmetic can be checked. Report: `docs/expansion/bulk-commercial-depth-2026-11-30.md`.
The mixed-fleet calculator followed: one job, one quantity band, each type priced
from its own ladder, and a written quotation instead of a figure from 100 units up
(where both ladders stop publishing). The rule, the two worked examples and the
gate that checks the page against `bulk.json` and `bulk-cassette.json` are in
`docs/expansion/mixed-fleet-calculator.md`.

**Phase 9 (measurement) — the layer is built; two switches are the owner's.**

`lib/analytics.ts` plus one delegated click listener now record calls, WhatsApp
taps, guide clicks, pricing clicks and both halves of the quote funnel, with a
sanitiser that strips e-mails, phone numbers and free text before anything
leaves the browser. GA4 is wired but dormant: it loads only when
`NEXT_PUBLIC_GA_ID` is set *and* the visitor has pressed Accept, so the site
currently runs with no third-party analytics script at all. The privacy notice
now describes this layer — event names, consent, and the GA4 cookies — and
renders its "Google Analytics is on/off" sentence from the same variable, so the
page the visitor reads and the code that runs cannot drift apart.
`.qa/analytics.mjs` guards the code and `.qa/privacy.mjs` guards the notice.
What remains is not buildable: a GA4 measurement ID and Search Console
verification, both owned by the account holder. See
`docs/expansion/phase-9-measurement.md`.

**Phase 8 (multilingual QA) — complete as of 2026-11-30.**

Two things were done, and both are now gates rather than promises:

- **Internal links, reversed.** `lib/content/guides.ts` derives the reverse of every post's
  `related` array and deals the links across 9 service, 12 problem, 13 segment, 91 area, 2 bulk
  and 8 equipment pages plus pricing, FAQ, areas index, services index, problems index, tools,
  brands and the home page. `.qa/guides.mjs` (`npm run qa:guides`) enforces the result: 153 inbound
  non-blog links, median 2 per post, at least 2 for each of the twelve Phase 7
  articles. Report:
  `docs/expansion/internal-links-2026-11-30.md`.
- **Locale audit.** `.qa/locales.mjs` crawls all 834 sitemap URLs and proves each has three
  variants that return 200, agree on their canonical, point their hreflang at the same three
  URLs plus x-default, carry the right `<html lang>`, and show no English UI copy on the MS or
  ZH version. It immediately found a real defect: every `/blog/topic/<category>` page declared
  the bare `/blog/topic` as its English alternate, so the twelve topic hubs were telling Google
  their translations lived on a different page. Fixed by passing the shared category key as
  `slugOverride`.

## 3. Definition of done, every phase

- `tsc --noEmit`, `eslint`, `npm run build` clean; page count increases by the expected number.
- `audit-prices` and `audit-bulk-pricing` PASS; no new `RM` figure exists outside the master list.
- Every new page has a unique title, description, H1, breadcrumb, canonical,
  reciprocal hreflang across EN/MS/ZH, and schema that matches visible content.
- `.qa/crawl` 0 broken links, 0 orphans; `.qa/seo` 0 duplicate titles/descriptions;
  `.qa/schema` 0 collisions; `.qa/a11y` 0 issues; `.qa/search` passes.
- Pricing thresholds re-tested at 4, 5, 9, 10, 19, 20, 49, 50, 99, 100, 199, 200, 499, 500 for
  both systems, plus mixed-HP and mixed-service orders.
- Live verification on production after deploy (status 200, correct canonical, correct prices).

## 4. Decisions I need before building

1. **Wall-mounted 4.0 / 5.0 HP pages** — brief lists them, but those units do not exist and the
   owner deleted them from the sheet on 30 Nov. Plan: skip. Confirm.
2. **Cassette bulk prices** — publish the four-band tables exactly as given in the brief
   (this is the first time they appear in the sheet)? Confirm, or supply revised figures.
3. **Wall bulk presentation** — keep the HP-aware ladder (105/140 for 1.0–1.5 HP, 123/184 for
   2.0–2.5, 149/219 for 3.0–3.5) rather than one flat 105/140 for every wall unit. Confirm.
4. **Local pages** — six pilots only, extended on data. Confirm, or name the areas you want first.
5. **Analytics** — GA4 and Search Console IDs are still placeholders; the brief's tracking
   section cannot be completed until they are supplied.

## 4a. Status log

- **2026-11-30 — Phase 2a shipped.** `/wall-mounted-aircond-servicing` and
  `/ceiling-cassette-aircond-servicing` are live in EN, MS and ZH, built from
  `lib/content/unit-systems.ts` (separate copy per system, never shared),
  with prices read from `lib/pricing`. Header nav gained both hubs from 1280px and in
  the mobile sheet; the seven-link bar at 1024px is unchanged on purpose. Sitemap,
  hreflang, Service + FAQPage + Breadcrumb schema, and the audit floor (800 words,
  FAQ present, ≥4 internal links) all pass. Next: the eight unit-type service pages
  (Phase 2b), which will hang under these two hubs.

- **2026-11-30 — Phase 2b shipped.** The eight unit-type service pages are live:
  `basic-servicing`, `chemical-wash`, `chemical-overhaul` and
  `installation-dismantling` under each hub, in EN, MS and ZH (24 new URLs).
  Copy lives in `lib/content/unit-services-wall.ts` and
  `lib/content/unit-services-cassette.ts` — written separately, because a cassette
  job is a ceiling job (drop panel, blower inside the casing, drain pan, condensate
  pump, float switch, tiles and hanger rods) and a wall job is not. Prices are read
  from `lib/pricing` and filtered by `unitType`, so a cassette page can never print
  a wall figure and no wall page can print a 4.0 HP band. The two hubs now list
  their four children; `/services` carries a system selector, and the generic
  servicing, chemical-wash, chemical-overhaul and installation pages carry a
  two-link selector for their own service only. `app/llms.txt` gained the hubs and
  the eight pages; the sitemap gained 8 × 3 URLs at priority 0.8. Build: 734 pages.
  QA: audit-full 0 issues (239 canonical pages, 800-word floor held on all eight),
  a11y 0, crawl 0 broken / 0 orphans, schema 0 FAQPage collisions, seo 0 duplicate
  titles or descriptions, search 38/38, contrast 19/19, price audits pass. The QA
  crawler cap was raised from 500 to 2000 pages: at 717 sitemap paths it was
  skipping whole branches and reporting their pages as orphans.

- **2026-11-30 — Phase 4 shipped.** Seven HP pages live in EN, MS and ZH (21 URLs,
  build 776): wall 1.0–1.5 / 2.0–2.5 / 3.0–3.5 and cassette 1.0–1.5 / 2.0–2.5 /
  3.0–3.5 / 4.0–6.0. Every row is printed exactly as the sheet carries it —
  `lib/pricing/hp-bands.ts` selects rows by capacity overlap and keeps each row's
  own specification, so the 4.0–6.0 cassette page prints install 4.0–5.0
  (RM 580) and 5.5–6.0 (RM 650), dismantle 3.0–4.5 (RM 280) and 5.0–6.0
  (RM 350), relocation 3.0–4.5 (RM 850–910) and 5.0–6.0 (RM 1,050) on their own
  range labels rather than averaged into a single band figure. Row labels are the
  localised category name (the English sheet name and the badge were dropped after
  the MS 3.0–3.5 page printed both); the hub bulk headers print `100+ / 200+ /
500+` from the tier ladder, which closes the ZH cassette header note. Wall and
  cassette share the renderer (`components/pages/hp-page.tsx`) but never share
  copy or a ladder. QA: crawl 759 sitemap paths, 0 broken, 0 orphans; audit-full
  0 issues; schema 0 FAQPage collisions; a11y 0; seo 0 duplicate titles or
  descriptions; search 38/38; contrast 19/19; price and bulk-pricing audits pass.
  The wall 4.0 / 5.0 pages stay unbuilt: no such wall split exists in the sheet.

- **2026-11-30 — Phase 5, slice 1 shipped.** Six segment pages live in EN, MS and ZH
  (18 URLs, build 794): offices, commercial buildings, condominiums, hotels,
  restaurants and shopping malls. Each is written from what that premises type
  actually runs and what constrains the visit — access, hours, records — and each
  states plainly what it does not cover (kitchen exhaust on the restaurant page,
  chilled water and VRV on the hotel and mall pages). No segment page carries its
  own rate table: they link into the HP, bulk and contract pages that own the
  figures, so a segment page cannot drift ahead of the master price list. The
  `/services/commercial` hub gained a "by premises type" block, which is also what
  keeps the new pages out of the orphan report. QA: crawl 777 sitemap paths, 0
  broken, 0 orphans; audit-full 0 issues; schema 726 FAQPage @ids, 0 collisions;
  a11y 0; seo 0 duplicate titles or descriptions; search 38/38; contrast 19/19;
  price and bulk-pricing audits pass.

- **2026-11-30 — Phase 5 shipped (slice 2).** The remaining six segment pages are
  live in EN, MS and ZH (18 URLs, build 812): retail shops, factories,
  warehouses, schools, clinics and property management. Phase 5 now stands at
  twelve pages, 36 URLs. The two new pages that carry the most useful
  refusals are the warehouse (whole-warehouse cooling, floor ducted/VRV and
  cold rooms all named as out of scope) and the clinic (cleaning is not
  air-quality certification — a boundary worth writing down before a clinic
  assumes otherwise). Factory and warehouse both price the office kit per unit
  and put production-floor plant into survey-and-quote. S5-13 facility
  management is held deliberately: see the Phase 5 table. QA: crawl 795
  sitemap paths, 0 broken, 0 orphans; audit-full 0 issues; schema 0 FAQPage
  collisions; a11y 0; seo 0 duplicate titles or descriptions; search 38/38;
  contrast 19/19; price and bulk-pricing audits pass.

- **2026-11-30 — Segment audit, and the defect it found.** All 36 segment URLs were
  checked against `lib/pricing` rather than against their own prose: every ringgit
  figure matches an approved row (or a published bulk or contract rate), sits next to
  the system it belongs to, and appears in the right order. Full table and method in
  [`segments-audit-2026-11-30.md`](./segments-audit-2026-11-30.md); the check is now
  `.qa/segment-audit.mjs`. The audit found that every Malay and Chinese page — 530
  localised pages, not just the 24 segment ones — sent its call and WhatsApp buttons
  to the English `/contact`, because the placeholder-phone fallback in `lib/site.ts`
  was hardcoded. The fallback is now localised. Phase 6 is unchanged and still next.

- **2026-11-30 — Phase 6, rewritten and executed as local depth.** Coverage is area-wide, so
  the six-page location pilot could not be chosen by proximity; more importantly, 91 area
  pages already own the "air-cond service in <area>" intent. The ten areas the owner named were
  deepened in place — two more local paragraphs and one more local question per locale, plus a
  price block driven by `lib/pricing` — and every one of the 91 now links to the premises pages
  that match its buildings. No new URLs: still 795. Build 812/812, crawl 0 broken / 0 orphans,
  audit-full 0, a11y 0, schema 0 collisions, search 38/38, contrast 19/19.

## 5. What happens the moment this is approved

Phase 2 ships first: the two equipment-type hubs, their eight service pages, the navigation
entry, and the selector blocks on the three existing pages — 30 new URLs across three
languages, with the full QA sweep and live verification before Phase 3 starts.
