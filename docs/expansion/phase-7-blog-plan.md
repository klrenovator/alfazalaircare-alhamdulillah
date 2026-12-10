# Phase 7 — the blog plan, after auditing the 48 posts that already exist

**Date:** 2026-11-30 · **Target:** 12 articles × 3 locales = 36 URLs
**Rule from the roadmap:** audit the existing 48 for overlap first; anything that
duplicates a planned article gets updated instead of adding a competitor page.

## What the 48 posts already own

| Cluster                  | Posts                                                                                                                                                                  |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Faults                   | not cold, noisy, smelly, mould, tripping breaker, gas leak, 3-minute rule, new unit not cold, ten-problem order, emergency repair, used-home check                     |
| Buying a service         | price list 2026, gas price, repair-or-replace, AMC vs one-time, RM 99 vouchers, near-me guide, booking options, booking platforms, authorised vs independent, warranty |
| Installation             | checklist, ten mistakes, timeline, outdoor placement, piping, electrical requirements, condo rules, shoplot/office install                                             |
| Comfort and running cost | HP per room, electricity per hour, twelve bill changes, energy label, baby room, remote guide                                                                          |
| Commercial               | bulk quantity pricing, cassette servicing, commercial HVAC programme, commercial vs residential, office servicing checklist                                            |
| Deep cleaning            | DIY vs chemical wash, high-pressure flush, post-haze, signs an overhaul is due                                                                                         |

That is dense. A Phase 7 that writes "how to service a wall unit" or "cassette vs
wall unit" would land on top of something already published and take links away
from it.

## The twelve, each with a gap it fills

Every entry names the existing post it comes closest to, and the delta that
justifies a separate page. Where the delta was thin, the idea was dropped rather
than written — three were dropped in this audit ("cassette vs wall unit", "AMC
maths for offices", "inverter vs non-inverter payback", the last already covered
by the inverter calculator).

### Wall-mounted (5)

| #   | Working title                                                            | Closest existing post                                      | The delta                                                                                                                                                                                      |
| --- | ------------------------------------------------------------------------ | ---------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | What happens during a wall-mounted service, step by step                 | _DIY cleaning vs chemical wash_ (what, not how)            | A walkthrough of the visit itself: what is checked before anything is opened, what a dry service does, what a wash adds, what the report should contain. Nothing published describes the hour. |
| 2   | Water dripping from a wall-mounted unit: the four causes, cheapest first | _High-pressure flush_ (a leaking unit, not a dripping one) | Drip diagnosis: blocked drain, frozen coil, low charge, unit not level — with the test that separates them.                                                                                    |
| 3   | Why a wall-mounted unit freezes up                                       | _Not cold: seven causes_ (freezing is one line)            | Freezing as its own fault: airflow, charge, filter, blower, sensor — and why the cheap fix is usually the right one.                                                                           |
| 4   | The ten-minute monthly check nobody does                                 | _Mould prevention_ (a cause, not a routine)                | A tenant- and owner-level routine: filter, drain pan, outdoor coil, error code, sound. No tools, no gas.                                                                                       |
| 5   | What actually kills a wall-mounted unit early                            | _Ten installation mistakes_ (installation, not wear)       | Short cycling, undersized pipe, voltage drop, bracket corrosion, filter neglect — with the age each subtracts.                                                                                 |

### Ceiling cassette (4)

| #   | Working title                                                 | Closest existing post                                            | The delta                                                                                                                                |
| --- | ------------------------------------------------------------- | ---------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| 6   | 4-way, 1-way or 2-way: what a cassette's shape does to a room | _Ceiling cassette servicing_ (cost and pump)                     | Selection: throw distance, ceiling height, corner placement, why a 4-way cassette in a corridor is a mistake.                            |
| 7   | When a cassette's drain pump fails                            | _Ceiling cassette servicing_ (pump mentioned in passing)         | Failure as its own event: symptoms, the float switch, what a ceiling stain costs against a pump, what to check before the next wash.     |
| 8   | Rattling and clicking after a cassette service                | _Noisy: seven sounds_ (wall units)                               | Cassette-specific: panel screws, louvre motors, fan imbalance, duct vibration — and what the crew owes you if it starts after a service. |
| 9   | Who cleans the filters in an office, and how often            | _Office servicing checklist_ (the contract, not the daily habit) | The 5-minute staff routine that halves the load on the coil, with a printable frequency table by room type.                              |

### Corporate (3)

| #   | Working title                                                   | Closest existing post                               | The delta                                                                                                                                         |
| --- | --------------------------------------------------------------- | --------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| 10  | Writing an air-cond scope of work for a tender                  | _Commercial HVAC programme_ (how a programme works) | The document itself: unit register, frequencies, response times, reporting, exclusions — the things that decide whether a contract is comparable. |
| 11  | Landlord or tenant: who pays for air-cond work in a leased unit | _Rental/Airbnb servicing_ (short stay)              | The lease question for offices and shops: what a typical tenancy says, what fair wear means, how to split a repair without a dispute.             |
| 12  | Handover defects: the air-cond items to log before the DLP ends | _New unit not cold_ (first month)                   | The developer handover angle: what to test, what to photograph, how to write a defect that gets fixed before the defect liability period closes.  |

## How each article is written

- 3 locales, written in each language rather than translated line by line.
- One table or checklist, per the architecture doc.
- Links out to the service page the article is really about, at least one problem
  page, and `/pricing` which the template adds.
- An FAQ block carried in FAQPage schema.
- No figures typed by hand where a published rate exists: prices are quoted as
  ranges that match `lib/pricing`, and the segment audit checker is extended to
  cover blog pages in the same pass.

## Progress

All twelve hero images are live: 1200×630 JPEG, one unique file per post, and
translated `alt` text in English, Bahasa Melayu and Chinese. Each post carries them
through `image: { src, width, height, alt }` in `lib/content/posts/`.

| Slice | Articles               | Status         |
| ----- | ---------------------- | -------------- |
| 1     | #1                     | Built and live |
| 2     | #2–#5                  | Built and live |
| 3     | #6–#9                  | Built and live |
| 4     | #10–#12                | Built and live |
| 5     | the twelve hero images | Built and live |
