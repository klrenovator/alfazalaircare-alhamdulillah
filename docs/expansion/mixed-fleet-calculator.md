# Mixed fleet: pricing one job with two kinds of unit

_2026-11-30 · the rule, why it is the rule, and the gate that keeps the page and the ladders honest_

## The question nobody wants to answer on the phone

A building has forty wall units and twelve cassettes. The customer asks one
number. Two answers are wrong:

- **Averaging the two ladders** into a single "per unit" rate. It is easy to say
  and impossible to invoice: the cassette work is a third more expensive to
  perform, and the average under-quotes it.
- **Pricing each type as its own job.** Two mobilisations, two minimums, and the
  customer pays 50–99 prices on a job that never reaches the 50–99 band.

## The rule we ship

1. **One job, one band.** The quantity band is set by the *combined* count,
   because one mobilisation serves the whole building — that is what volume
   actually saves.
2. **Each type keeps its own ladder.** Wall units are priced from `bulk.json`,
   cassettes from `bulk-cassette.json`, at the band found in step 1. A cassette
   is never quoted at a wall rate, and the two are never averaged.
3. **Above 99 units nothing is published.** Both ladders stop at 99. A mixed job
   of 120 units returns a written quotation after a site check, not a number.

That is also how the market quotes large mixed buildings in Malaysia — per line,
per type, with the volume benefit applied to the schedule rather than to the
unit rate — and it is the only version that survives being invoiced.

## Where it lives

| Piece | File |
| --- | --- |
| Arithmetic (one function, no UI) | `lib/pricing/mixed.ts` |
| Interactive calculator | `components/bulk/mixed-fleet-calculator.tsx` |
| Server-rendered worked examples | `components/bulk/mixed-fleet-example.tsx` |
| Copy, three locales | `lib/content/bulk-servicing.ts` → `mixed` |
| Page section | `/aircond-bulk-servicing#mixed-fleet` |
| Inbound pointer (four pages) | `components/bulk/mixed-fleet-link.tsx` |
| Pointer copy, three locales | `lib/content/bulk-servicing.ts` → `mixedFleetLinkCopy` |

`mixedFleetQuote()` returns the band, one line per type (label, units, per-unit
rate, subtotal) and a total — or `quotationOnly: true` with `total: null`, which
is the flag the UI obeys. Zero-unit lines are dropped, so a wall-only job and a
cassette-only job both fall out of the same function.

### Who links here

The four pages that price a single system each carry one line under their own
calculator (`MixedFleetLink`) pointing at the mixed one, because that is exactly
where a visitor discovers the building has two kinds of unit:

`/wall-mounted-aircond-bulk-servicing` ·
`/ceiling-cassette-aircond-bulk-servicing` · `/bulk-aircond-chemical-wash` ·
`/bulk-aircond-routine-servicing`

The sentence lives once — `mixedFleetLinkCopy` — and the href is built with
`href(locale, "bulkServicing")`, so the Malay page links to
`/ms/servis-pukal-aircond#mixed-fleet` rather than to an English URL. One string
set, one component, four pages: they cannot drift.

## The two examples on the page

| Example | Lines | Result |
| --- | --- | --- |
| 40 units | 20 wall 1.0–1.5 @ RM 105 · 12 cassette 2.0–2.5 @ RM 180 · 8 cassette 4.0–6.0 @ RM 265 | **RM 6,380**, band 20–49 |
| 120 units | 60 wall 1.0–1.5 · 60 cassette 2.0–2.5 | **written quotation**, no figure |

The second one is deliberate: the page proves, in the same viewport as the
calculator, that we stop publishing at 100 rather than inventing a total.

## The gate

`.qa/mixed-pricing.mjs` (`npm run qa:mixed`) does not read the TypeScript. It
recomputes the arithmetic from `bulk.json` and `bulk-cassette.json` — tier
boundaries, fixed rates, capacity bands — and compares it with the numbers the
page renders on the server (exposed as `data-*` attributes on the example rows):

- every line's per-unit rate must equal its own ladder's rate for the band;
- every subtotal must equal rate × units, and the total must equal the sum;
- the band must be the one the combined count falls into;
- the 100+ example must contain no `RM` figure anywhere;
- the Malay and Chinese pages must show the same total as the English one.

A mutation check was run before shipping: forcing the module to read the 50–99
band instead of 20–49 produced seven precise failures, including
`page total RM 6140, expected RM 6380`. The gate is not decorative.

```
Mixed example: 40 units · band bulk-20 · 3 lines · total RM 6380 · over-100 example 120 units, unpublished
PASS: the mixed-fleet numbers on the page are the ladders' own arithmetic, and nothing is published above 99 units.
```

## What is still quoted, not calculated

Floor-standing units, and any job that needs access equipment (platform,
gondola, lift). Those have no published ladder, so they stay on the quotation
desk — the calculator's note says so instead of implying coverage it does not
have. Ducted, VRV and VRF systems are not on the calculator at all: they are not
work the business takes, so there is no figure to place on the desk either.

## Analytics

The mixed calculator reuses the existing `bulk_calculator_to_form` and
`bulk_calculator_capacity` events with `mode: "mixed"`, so the funnel records
which mode produced the enquiry without adding a new event name — and without
sending a single form value.
