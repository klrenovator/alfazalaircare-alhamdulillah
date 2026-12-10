# Bulk and commercial depth — two guides the ladder was missing

_2026-11-30 · what shipped, what it is wired to, and the numbers it has to agree with_

## The gap

The site already explained the bulk **price** (`bulk-aircond-servicing-malaysia`) and
the bulk **product** (`/aircond-bulk-servicing`, the calculators, the cassette
ladder). What it did not answer was the two questions a building manager is
actually judged on:

1. **How is a sixty-unit job run?** Access, lift bookings, tenant notices, the
   return list, the record that survives the invoice.
2. **What should we put in next year's budget?** One number per unit per year,
   defensible line by line at an AGM.

Both are commercial intent, both are searched by people who sign contracts, and
neither could be answered by linking to an existing article.

## What shipped

| Guide | Answers | Words (EN) |
| --- | --- | --- |
| `bulk-aircond-servicing-building-plan` | access, three-day schedule, tenant notice, per-unit record, what to ask before a quote | 1,524 |
| `aircond-maintenance-budget-per-building` | annual cost per unit by type and tier, the two forgotten budget lines, what the paper should say | 1,544 |

Each is written in English, Malay and Chinese, has its own hero photograph, five
FAQs, a service/problem cluster, and three sibling guides.

## The arithmetic has one source

Every figure is derived from the published ladders, not typed by hand:

- `lib/pricing/bulk.ts` — wall-mounted 20–49: RM 105 / RM 140, 50–99: RM 100 / RM 135
  on the 1.0–1.5 HP band; the 2.0–2.5 and 3.0–3.5 bands take the same treatment.
- `lib/pricing/bulk-cassette.ts` — cassette 20–49: RM 145–265 / RM 175–290,
  50–99: RM 140–255 / RM 170–280 across the four capacity bands.

The annual-cost table is `2 × service + 1 × chemical wash` at those rates: RM 350
per wall unit per year at the 20–49 tier, RM 570 for a 2.0–2.5 HP cassette, and
the worked forty-unit example totals RM 20,400. If a rate changes, the article is
wrong until it is edited — the same contract the bulk guide already lives under.

## Where they are linked

Reverse links are dealt by `lib/content/guides.ts`, so the new guides land on the
pages that sell the work:

- `commercialBuilding` → building plan, budget, commercial maintenance
- `propertyManagement` → budget, building plan, landlord/tenant
- `facilityManagement` → building plan, tender scope, budget
- `hotel` → building plan, commercial maintenance, cassette drain pump

Plus the usual reverse allocation from `related.services` (`commercial`,
`maintenance`) and `related.problems` (`notCooling`, `waterLeaking`, `badSmell`),
and the reciprocal cluster edges inside each article.

## Gate results

```
Posts checked: 62 · cluster links: 42        (was 60 / 36)
Inbound non-blog links: total 155, median 2, min 1, max 9
Sitemap: 840 URLs · en 280 · ms 280 · zh 280
Build: 857/857 static pages
seo 0 · schema 0 · a11y 0 · crawl 0 broken / 0 orphans · audit-full issues 0
guides PASS · locales PASS · post-links PASS · privacy PASS · analytics PASS
```

The audit's forbidden-claims list caught one phrase in the first draft — the
budget article said the non-routine half "is not an emergency", and the word
itself is banned whatever the sentence around it. Rewritten; the two new pages
now contribute zero claim hits.

## What is deliberately not here

- **No new calculator.** A mixed-fleet mode for the bulk calculator is the
  obvious next build, but it needs an owner decision on how cassettes and wall
  units are combined at the 100+ tier, where both ladders are quotation-only.
- **No fixed rate above 100 units**, in prose or on a page. Both articles say so
  explicitly, because a number in a budget paper becomes a shortfall.
- **No invented out-of-hours surcharge.** The planning article says out-of-hours
  work is quoted separately and explains why, rather than printing a percentage
  the owner has never approved.
