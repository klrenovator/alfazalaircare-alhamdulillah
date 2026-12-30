# Pricing depth — the wave that is not a `/pricing/*` family

The backlog item reads "pricing 10 → 40". It has been read as **ten times the
pricing depth**, not ten new URLs, and the shape of that depth was an owner
decision, not a guess.

## What was decided, and what was rejected

Three shapes were put to the owner:

1. a `/pricing/*` page family — one page per job, in three locales;
2. expanding `AreaPriceBlock` from 10 areas to 40;
3. **price-guide posts in the existing `pricing` blog category** ← chosen.

**Why a `/pricing/*` family was rejected.** A page whose only content is "a
chemical wash is RM 160" competes with `/services/chemical-wash` for the same
query and the same intent. Two URLs, one answer, and the canonical has to break
the tie. The site already publishes a price page per locale plus five pricing
posts and three calculators; a sixth URL family would thin the four that exist.

**Why the area block stays at ten.** `lib/content/types.ts` (L128–134) states
the reason: the block renders the *same* rate card everywhere, so 91 identical
tables would be filler behind 81 near-duplicate headings. What makes a page
local is the property stock, the ceiling type and the access note — not a table
that is byte-identical in Mont Kiara and in Kuala Selangor. Ten areas carry it
because ten are where the price questions actually arrive.

**What a price guide is instead.** A post that starts from a *decision a
customer is already trying to make* — which tray, which part, which extra —
answers it with rows that are already published, and then hands the reader to
the selling page that books the work. No new numbers, no second canonical, no
competing URL, and the internal link runs from the guide to `/services/*`, never
the other way round.

## The rule every price guide obeys

- Every ringgit figure is read from `lib/pricing/price-list.json` (103 approved
  rows). Nothing is typed from memory; `aeo.mjs` cross-checks the printed prices
  against those rows on every build.
- The guide's `related` block carries **real RouteKeys** — the service that does
  the work and the problem that describes the symptom — so the guide is a
  landing page for a selling page, not a dead end.
- A price is never given without the thing that moves it: capacity band, tray
  type, pipe length, wall construction, access.
- Where work genuinely cannot be priced from a row, the guide says so and says
  who prices it (a licensed electrician for a new spur; nothing published for a
  pipe buried in a wall).
- Three locales, five FAQs each, one table, one 1200×630 hero with translated
  alt text.

## Wave 1 — four guides, live

| Post | The decision it answers | The rows it uses |
| --- | --- | --- |
| `ceiling-cassette-aircond-price-guide` | What does a cassette cost to own, band by band, against a wall unit? | cassette service RM 160–340, wash RM 190–270, overhaul RM 780–1,300, install RM 390–650; wall equivalents; pump RM 400 / RM 350–550 |
| `aircond-water-leak-repair-cost` | The tray is full — what will this cost, by cause? | drain cleared inside a service RM 120–170 / RM 160–230; pump RM 350–550 fitted, RM 400 installed; leak detection RM 120; minor copper repair RM 180; gas RM 3 / RM 2.50 per PSI |
| `aircond-parts-repair-price-guide` | Which part is failing, and what does that part cost? | capacitor RM 180–230, contactor RM 180–250, relay RM 150–200, thermistor RM 150–200, isolator RM 150–280, blower motor RM 350–500, fan motor RM 550–1,050, fan blade RM 150–350, drain pump RM 350–550, compressor RM 450–800, PCB RM 350–550 universal / RM 550–1,000 OEM; diagnosis RM 120–180 absorbed into a same-visit repair |
| `aircond-invoice-extras-explained` | Why is the invoice higher than the row I was quoted? | copper RM 23/27/32/35 per ft, casing RM 15/ft, drain RM 7/ft, bracket RM 50 / RM 85, plug point RM 150, isolator RM 150–280, pump RM 400, gas RM 3 / RM 2.50 per PSI |

## Boundaries against the eight pricing posts that already existed

The wave only ships a guide where the angle survives an overlap check against
`aircond-service-price-malaysia-2026`, `aircond-installation-cost-guide`,
`aircond-repair-or-replace`, `aircond-gas-price-malaysia-2026`,
`aircond-amc-vs-one-time-service`, `aircond-warranty-guide`,
`cheap-aircond-service-vouchers-and-ads` and
`paid-diagnostic-vs-free-quotation`.

- The cassette guide is **tray-specific**: five capacity bands priced as a
  cassette, plus the five-year cost of owning one against a wall unit. The
  service-price post prices a *split wall unit* by band and never touches the
  cassette premium.
- The water-leak guide prices **causes**, not units: four causes, each with the
  row that fixes it, including the two that are not repairs at all (no drain
  route, a pipe buried in a wall). `drain-pump-vs-gravity-drain` argues which
  drain to have; this one prices what a full tray costs either way.
- The parts guide is the only page on the site that maps **symptom → part →
  approved price → what to check before agreeing**. It deliberately does not
  restate the repair-or-replace arithmetic that
  `aircond-repair-or-replace` already owns.
- The extras guide exists because the extras are already published as rows but
  are nowhere explained as a group. It also states the negatives — no travel
  surcharge, no admin fee, no seasonal premium — which is the honest answer to
  the "why is this more than the quote" question the vouchers post raises from
  the other side.

## Wave 2 — two guides, and four candidates dropped

Wave 2 began with five candidate angles. Two survived the overlap test and are
live; four collapsed into arguments the site already makes, so they were not
written. That is the standing rule on this wave: if two planned angles are one
argument, ship fewer and say so.

| Post | The decision it answers | Rows used |
| --- | --- | --- |
| `aircond-three-quotes-compared` | Three quotes for one job — which difference actually matters? | normal service RM 120/140/170 wall, RM 160–340 cassette, RM 350 floor-standing; wash RM 160–250 / RM 190–370; overhaul RM 640–890 / RM 780–1,300; gas RM 3 per PSI; diagnostics RM 120–180 |
| `aircond-deferred-service-cost` | What does skipping the wash cost, in ringgit? | wash RM 160–250 against overhaul RM 640–890 (wall) and RM 190–370 against RM 780–1,300 (cassette); drain cleared in a service RM 120–170; capacitor RM 180–230 against compressor RM 450–800; pump RM 350–550 |

The three-quotes guide compares four things in order — the row, the band, the
definition of the job, and the exclusions — and its table names, for each kind of
quotation wording, what it can hide and which published row it should have
matched. It refuses to price-match: a row is the work, and discounting it would
be inventing a number.

The deferral guide is the only place the site states the five-year arithmetic
out loud: three annual washes at RM 160 is RM 480, against an overhaul at RM 640
plus the wash that should have happened anyway at RM 160 — RM 800 — and the path
that can end at a corroded coil, which is not a service and is therefore not on
the list.

**Dropped, with the reason:**

- *Compressor replacement end to end* — `compressor-repair-vs-new-unit` already
  carries a section on what the repair costs and what it excludes, and
  `aircond-repair-or-replace` owns the arithmetic. A third page would restate
  both.
- *Annual cost of ownership / what an AMC absorbs* — `aircond-amc-vs-one-time-service`
  already runs that year with the contract rows (RM 399 / 599 / 999 / 1,499).
- *Landlord-paid servicing* — `landlord-or-tenant-aircond-repairs` already splits
  who pays and why; a priced version would re-argue the same split.
- *Second-hand unit versus new on the same wall* — we do not sell units, the used
  market has no published rows, and `aircond-used-home-checklist` covers how to
  inspect one. Pricing it would mean inventing a market rate.

## Wave 3 — one guide, and the programme closed

Three candidates. One survived the overlap test, and the other two failed it for
different reasons — one because the site already makes the argument, one because
it is work we do not take.

| Candidate | Verdict | Why |
| --- | --- | --- |
| Floor-standing rows: service RM 350, wash RM 400 | **Written**: `floor-standing-aircond-guide` | The last published row on the price list with no page explaining it, and the only in-scope machine type with no page of its own |
| A second indoor unit on the same outdoor position | Dropped | `single-split-vs-multi-split` already makes the argument that the outdoor unit is the whole decision; a second page would price the same comparison twice |
| The price of bringing an out-of-scope machine back into scope | Dropped | Standing scope rule. Window units, ducted and concealed systems, VRV and VRF are not work we take; there is no published row, and writing a page about pricing them would contradict every other page on the site |

`floor-standing-aircond-guide` is a pricing page, not a guide-programme page, so
it takes the blog to **151 posts** without disturbing the 150 target that
programme closed on. It covers the one thing the existing price table cannot: why
a 3.0–5.0 HP cabinet is RM 350 and RM 400 while a 3.0–3.5 HP wall unit is RM 170
and RM 250 — the panel count, the height, the deep drain pan and the containment
of water in a room with no floor drain — plus the filter that sits at floor level
where the dust, the stock and the floor mat are.

It also states the boundary that the price row implies: an overhaul has no fixed
row because the difference between a coil clean and a full strip-down is hours,
and that is quoted after inspection rather than guessed at.

## Status

Waves 1–3: seven guides, twenty-one URLs. The site now carries **151 posts and
2,595 sitemap URLs**; the guide programme closed at 150 on its own target, and
this page is the last piece of the pricing backlog. `tsc` clean, build clean,
23/23 QA gates exit 0, quality 98.0 average / 100 median / 0 blocked, 0 duplicate
titles or descriptions, 0 orphans, 151 posts with every `related` link resolving.

**The pricing programme is closed.** There is no wave 4 specified, and the honest
reason is that the remaining pricing questions are answered by pages that already
exist — the service price guide, the cassette price guide, the parts guide, the
invoice extras guide and now the cabinet guide between them carry every published
row on the list.
