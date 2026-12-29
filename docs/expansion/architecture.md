# Expansion architecture — proposed, pending approval

This is the plan the brief asks for in Part 20: databases first, opportunity
maps and URL structure next, mass production only after approval.

## Where the site stands today

| Template | Count  | Words     | Status                               |
| -------- | ------ | --------- | ------------------------------------ |
| Home     | 3      | 1,366     | Passes floor                         |
| Services | 9 × 3  | 846–1,134 | **Passes floor (raised this phase)** |
| Problems | 12 × 3 | 586–688   | Slightly under 700                   |
| Areas    | 48 × 3 | 535–679   | Thinnest 11% under 600               |
| Blog     | 66 × 3 | 650–1,400 | Passes                               |
| Pricing  | 3      | —         | Now carries OfferCatalog schema      |

**Routes:** 470 · **sitemap URLs:** ~460 · **QA:** 0 broken links, 0 orphans,
0 duplicate titles/descriptions, 0 a11y issues, 0 schema collisions.

## Proposed URL structure

Brand pages live under one localised prefix, with the service as a child:

| English                       | Malay                       | Chinese                       |
| ----------------------------- | --------------------------- | ----------------------------- |
| `/brands`                     | `/jenama`                   | `/brands`                     |
| `/brands/daikin`              | `/jenama/daikin`            | `/brands/daikin`              |
| `/brands/daikin/installation` | `/jenama/daikin/pemasangan` | `/brands/daikin/installation` |
| `/brands/daikin/servicing`    | `/jenama/daikin/servis`     | `/brands/daikin/servicing`    |

Locations keep the existing pattern (`/service-areas/<slug>`, `/ms/kawasan/<slug>`),
because 144 live URLs already rank there and moving them would cost more than
any structure gain.

**No brand × location URLs in this phase.** See the policy below.

## Opportunity maps

### 1. Brand pages (Database A)

| Tier | Brands                                                                                    | Pages each                     | Total    |
| ---- | ----------------------------------------------------------------------------------------- | ------------------------------ | -------- |
| 1    | Daikin, Panasonic, Mitsubishi Electric, Acson                                             | hub + installation + servicing | 12       |
| 2    | Midea, LG, Samsung, Sharp, Haier, Hisense, Gree                                           | hub + installation + servicing | 21       |
| 3    | Toshiba, Hitachi, York, Carrier, AUX, TCL, Fujitsu, Fujiaire, Isonic (after confirmation) | hub + installation + servicing | up to 27 |
| 4    | Repair pages for Daikin, Panasonic, Acson, Midea only                                     | —                              | 4        |

Pages are built only when the brand state is `confirmed`. Tier 4 repair pages
need evidence of demand (Search Console) before they are written.

### 2. System / type pages

Genuinely distinct, and we can support all of them:

- Wall-mounted (already covered inside installation — do not duplicate)
- Ceiling cassette installation and servicing
- Ceiling exposed installation
- Multi-split installation
- Portable unit servicing (repair only; no installation)

**Excluded:** VRF, VRV, ducted and concealed systems, per the owner's
instruction — the business does not take that work and publishes no rows for it.
No page, no section, no offer, no price. The site mentions them only to say so.

### 3. Capacity (HP) pages

`1.0 / 1.5 / 2.0 / 2.5 / 3.0 HP installation`, plus cassette equivalents.
Six pages, each explaining heat load, room size, glazing, occupancy and the
cost of oversizing. They link to `/blog/aircond-hp-room-size-guide` rather than
repeating it.

### 4. Property-type pages

Condominium, apartment, landed terrace, semi-D, bungalow; office, retail,
restaurant, commercial building. These are thin as standalone pages unless they
carry real rules — JMB submissions, lift bookings, work-permit windows,
after-hours constraints. Build them **only** where we can name the rules.

### 5. Problem pages

Twelve exist. Proposed additions that are genuinely distinct: ice formation,
PCB failure, fan motor failure, drain blockage, refrigerant leak. Each must
separate _possible causes_ from _confirmed diagnosis_ — no page will assert a
component has failed without inspection.

### 6. Pricing and comparison pages

Existing: installation price, servicing price, gas price, wash vs overhaul,
repair or replace, AMC vs one-time. Proposed: repair cost by fault, installation
labour vs materials, installation package comparison, servicing vs wash (a
comparison page, distinct from the existing explainer).

### 7. Educational pages

Mostly already covered by the 66-post library. Remaining genuine gaps: how to
prepare a condo for installation, what to check before installation day, how to
read an electricity bill with an air-cond on it.

### 8. Commercial / customer-intent pages

Emergency repair, same-day service, weekend servicing, relocation and
dismantling, preventive maintenance contracts, property-management services,
landlord services. **Only published if the owner confirms the business can
reliably deliver them.** An "emergency 24-hour" page that rings out at 2 am
costs more trust than it earns.

## Brand × location policy

The brief lists brand × location as an opportunity, then warns against
generating thousands. The rule here:

> A brand × location page is approved only when it carries information that
> exists at **neither** the brand page **nor** the area page.

In practice that means almost never at launch. Two legitimate future cases:
a brand whose regional distributor or service network differs by area, or an
area where one brand dominates new handovers (for example a township built with
one brand's units). Both require evidence we do not have yet.

## Three-language keyword map (pattern, not a dump)

Each page's three versions are researched separately, not translated:

| Intent        | English                      | Bahasa Malaysia            | Chinese          |
| ------------- | ---------------------------- | -------------------------- | ---------------- |
| Brand service | Daikin aircond service       | servis aircond Daikin      | Daikin 冷气维修  |
| Brand install | Daikin aircond installation  | pemasangan aircond Daikin  | Daikin 冷气安装  |
| Area service  | aircond service Bangsar      | servis aircond Bangsar     | Bangsar 冷气维修 |
| Area install  | aircond installation Bangsar | pemasangan aircond Bangsar | Bangsar 冷气安装 |
| Near-me       | aircond service near me      | servis aircond berhampiran | 附近冷气维修     |

Note the Chinese market searches "空调" and "冷气" with different frequency in
Malaysia; both are recorded per page, and the chosen primary term is noted in
the page's content file so it can be revisited with Search Console data.

## Quality gate before publication

Every page is scored on the brief's 100-point scale. Below 70: not published.
70–84: revision. 85+: publish after normal QA.

Hard blockers regardless of score:

1. Service availability not confirmed by the owner.
2. Any invented specification, price, review, project or credential.
3. Duplicate-title or duplicate-description collision with an existing page.
4. Fewer than 600 words in English, or a Malay/Chinese version that is a
   mechanical translation.
5. Missing image, alt text, canonical, or hreflang.
6. Internal links that orphan the page or create a link loop.

## Proposed phase order

| Phase | Work                                                                    | Why first                                  |
| ----- | ----------------------------------------------------------------------- | ------------------------------------------ |
| A     | Finish existing gaps: problem pages to 700 words, thinnest areas to 600 | Cheapest ranking gain; no new URLs         |
| B     | Brand tier 1 (4 brands × 3 pages × 3 languages)                         | Highest commercial intent                  |
| C     | Brand tier 2 (7 brands)                                                 | Depth without thin pages                   |
| D     | System and HP pages (6–9 pages)                                         | Distinct intent, real differentiation      |
| E     | Location additions (top 12 by demand)                                   | Only where the real-difference test passes |
| F     | Tier 3 brands, repair pages, commercial intents                         | After Search Console evidence              |

## Owner inputs: what is settled, what is still open

Settled by the owner in this session, and now the rule for every page:

1. **Brands** — all 21 in `brand-database.md` are serviced and may be named.
   Mitsubishi Heavy Industries is not serviced and never appears; "Mitsubishi"
   means Mitsubishi Electric.
2. **Coverage** — the whole of the Klang Valley plus Putrajaya, including every
   sub-area and neighbourhood inside it. No locality in that footprint is
   excluded from a page on grounds of distance.
3. **Workmanship warranty** — **1 month** on every job. Stated the same way on
   every service, brand and area page. Never described as longer.

Still open:

4. Real phone, WhatsApp, email and business address (currently placeholders).
5. Price sign-off, so brand pages can quote the same figures as `pricing.ts`.
6. Whether emergency, same-day and weekend service are genuinely offered. Until
   confirmed, no page promises any of them.
   **Status, 30 Nov 2026:** the whole site has been made consistent with the
   unclaimed position — no same-day, no Sunday, no 24-hour dispatch, no
   night-premium promise anywhere in `app/`, `components/` or `lib/`. Hours are
   stated as Monday–Saturday 09:00–19:00, after-hours work is "scheduled and
   quoted separately", and the workmanship warranty is one month everywhere.
   `.qa/audit-full.mjs` now scans 657 rendered pages for `24/7`, `emergency`,
   `same-day` and warranty-over-one-month wording, so a regression fails the
   audit instead of being found later by the owner. If the owner confirms the
   service later, the claim goes back in one place (`lib/site.ts`) and the
   scanner's policy list, not into 40 pages of prose.

Brand and area pages may be published with 1–3 in place; 4–5 are placeholder
values that must be swapped before launch, and 6 must stay unclaimed.
