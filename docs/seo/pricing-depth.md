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

## Status

Wave 1: four guides, twelve URLs, 115 posts, 2,481 sitemap URLs. `tsc` clean,
build clean, 23/23 QA gates exit 0, quality 98.0 average / 100 median / 0
blocked, 0 duplicate titles or descriptions, 0 orphans. Heroes are 1200×630
with translated alt text on each locale.

Wave 2 candidates, each still to pass the overlap test before being written:
the annual cost of ownership by capacity band, what a compressor replacement
really involves (warranty, refrigerant, labour), the price of a second-hand
unit versus a new one on the same wall, service pricing for a rented property
where the landlord pays, and what an AMC actually absorbs across a year of
faults. None of these is written yet; the eight existing posts above are the
test each one has to clear.
