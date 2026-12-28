# The quality engine (P1)

Phase P1 of [the enterprise SEO plan](enterprise-seo-architecture-2026-11-30.md).
It scores every published page out of 100, blocks pages with a real defect, and
records the numbers so later phases can show progress instead of claiming it.

Zero new URLs: this phase measures and reports. Nothing on the site changed.

```bash
npm run build
npm start -- -p 3310          # in another shell
npm run qa:quality            # report + fail on hard blockers
npm run qa:quality -- --strict  # also fail on any page under 85
```

Outputs:

| File | What it is |
| --- | --- |
| `.qa/quality-report.json` | every page, every dimension, every note |
| `docs/seo/quality-baseline.md` | the readable baseline, written by the same run |
| console | averages, bands, families, blockers, lowest scores |

## The rubric

Ten dimensions, weights in `lib/seo/quality-rubric.json` (imported by both
`lib/seo/quality.ts` and the gate, so the numbers cannot drift apart):

| Dimension | Max | What it actually measures |
| --- | --- | --- |
| Intent | 15 | one `<h1>`; the h1 names a topic, not a label; the title names that topic; the first screen contains a concrete detail (a number, a place, a price) |
| Uniqueness | 20 | overlap with the *nearest* page in the same language, using rare six-token shingles so shared navigation, CTA copy and price tables do not count as duplicate content |
| Technical + local | 15 | canonical is self, hreflang has three languages plus x-default, no `noindex`, `<html lang>` is right, the page carries a real coverage signal |
| Metadata | 10 | title 25–62 characters, description 70–165, unique within the language, no ellipsis truncation, no double brand suffix |
| Internal links | 10 | at least two contextual inbound links, five outbound, one of them a hub |
| Language | 10 | no English UI phrase on `/ms/` or `/zh/`, enough text, CJK ratio on Chinese, Malay markers on Malay |
| Schema | 5 | JSON-LD parses, a breadcrumb or an appropriate root type is present, `FAQPage` is not thinner than its own minimum |
| FAQs | 5 | three or more Q&A where the page type owes them; index pages are not expected to answer, they link |
| CTA | 5 | a call or WhatsApp link, a route to the quote form (a `#quote` anchor counts), CTA copy |
| Accuracy | 5 | no price outside the owner's sheet, no phone number other than the published one, no unverified claim wording ("certified", "authorised dealer", "award-winning") |

## Hard blockers

The rule from the plan: **a score never overrides a real quality failure.**
These fail the run on their own, whatever the page scored:

`not-200` · `canonical-mismatch` · `noindex` · `duplicate-title` ·
`duplicate-description` · `hreflang-incomplete` · `lang-mismatch` ·
`english-leak` · `orphan` · `invalid-jsonld` · `contact-mismatch`

There is also a **60-point floor** that always fails the run: a page that low is
defective, not merely improvable.

`--strict` additionally fails on any page under the 85 publish threshold. That
is the mode new pages must pass from P3 onward; the baseline run does not use
it, because the point of a baseline is to report what exists.

## What is deliberately not enforced

- **Anchor concentration** — measured by `.qa/internal-links.mjs`, reported not
  enforced: internal anchors should name the target.
- **Price arithmetic** — figures inside tables (discount ladders, mixed-fleet
  totals, per-unit averages) are computed and already verified by
  `.qa/estimator.mjs`, `.qa/installation-pricing.mjs` and
  `.qa/mixed-pricing.mjs`. This gate reads prose only, so it catches a claimed
  rate, not a sum.
- **Subjective copy quality** — a machine can prove a page is thin, duplicated,
  mistranslated or unlinked. It cannot prove a sentence is worth reading. That
  stays an editorial judgement, and the review checklist in the architecture
  document covers it.

## Known limits

- Similarity is measured against the nearest page, not all pairs, so a cluster
  of five near-twins shows up as five two-way pairs rather than one cluster.
- The FAQ count comes from `FAQPage` JSON-LD. Visible Q&A without schema is
  scored as absent — which is also a schema finding.
- Hub/index pages score lower by construction (no FAQs, no prose intent). Read
  them against their family average, not against a service page.

## Baseline result

See [quality-baseline.md](quality-baseline.md). Current headline: **915 pages
scored, 0 blocked, average 97.6/100, median 100, all 915 at or above the 85
threshold.**

The first run of this gate (average 95.4, 855 at or above threshold) is kept in
the record below, because the difference between the two runs is the work, not
the rubric.

## Remediation log — first run to current

| Finding | Pages | What was actually wrong | Fix |
| --- | --- | --- | --- |
| Mutual overlap 85–87 % | 6 bulk-installation pages | Hub, wall and cassette pages shared one body: same examples, same five FAQs, same essay | Per-key angle section, per-key worked example, per-system FAQs; overlap fell to 59–62 % |
| Band vs single overlap 70–74 % | 30 HP pages | A 1.0 HP and a 1.5 HP page carried six byte-identical sections (~579 words) | Single-capacity pages now skip the band essay, the rhythm/warranty block and the bulk ladder, and link to the band and the sibling size instead |
| MS titles over budget | 33 titles (false positive) | Rubric measured `String.length`, production budgets SERP width units (66) | Gate now measures width; **no copy was shortened** |
| `FAQPage` with fewer than three questions | 258 pages (86 areas + 4 brands, ×3) | Area pages carried one or two hand-written pairs; four brand pages had two | Areas fill to three from their own access notes, local faults and building types; four brands got a written third answer |
| Thin index pages | 30 pages | Topic pages were a label plus post cards (250–660 words); paginated listings used the site slogan as h1 | Every topic page has an intro and three topic-specific FAQs with schema; later blog pages name themselves in the h1 |

Two notes on what was *not* done:

- The MS title finding was a measurement bug, not copy. The fix is in the gate.
- Nothing below the 85 threshold was "fixed" by relaxing a weight. The only
  rubric change is the title/description unit, which corrects an error in the
  instrument.
