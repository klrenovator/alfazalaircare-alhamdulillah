# Brand × service — Wave 1, third family

63 topics / **189 URLs** (21 brands × 3 anchor services × 3 languages):
`/brands/<brand>/chemical-wash` · `/ms/jenama/<brand>/cuci-kimia` ·
`/zh/brands/<brand>/service-…`, one leaf per service per language.

Sitemap **1746 → 1935** across the two increments (36 URLs, then 153).

```
pages scored   1935      average 98.6      median 100
at or above 85 1935 (100 %)      blocked 0
```

| Brand | Services | Notes |
| --- | --- | --- |
| Daikin | wash, servicing, installation | coating-safe cleaning, two-piece filter, R32 flare work, counterfeit check |
| Panasonic | wash, servicing, installation | nanoe masking, econavi sensors, longer indoor unit and bracket placement |
| Mitsubishi Electric | wash, servicing, installation | cassette drain-pump well, i-see masking, pipe-length and drain-lift limits |
| Acson | wash, servicing, installation | shop-lot grease loading, pressed-metal wheel, shallow pan and drain fall |

Word counts: en 1,300–1,420 · ms 1,100+ · zh ~1,380 CJK characters. Comfortably
above the family floor; the median page is 100/100 on the rubric.

## The rule: a page needs a written note, not a template

`brandServicePairs()` publishes a service page **only for a brand that has a
written note for all three services** (`hasBrandServices`). The alternative is a
page where the brand-specific paragraph is empty and every other section is
shared text — the thin page the §5.2 gate exists to stop.

## Increment 2 — the other 17 brands (153 URLs)

`lib/content/brand-service-notes-a.ts` (9 brands) and `-b.ts` (8 brands) carry one
paragraph per brand × service, in three languages, for:

| Group | Brands | What the notes are about |
| --- | --- | --- |
| Chinese volume brands | Midea, Haier, Hisense, Gree, AUX, TCL | cheap and close parts, weak boards, availability as the real question |
| Korean and Japanese | LG, Samsung, Sharp, Toshiba, Hitachi, Fujitsu General | fault codes, ion and WindFree hardware, capacitors and pans, pipe-length limits |
| Commercial and local | York, Carrier, Dunham-Bush, Fujiaire, Isonic | pumps, pans and rust; contactors on machines that never stop; installation quality as the whole product |

Every paragraph is drawn from that brand's own page — its failure list, its parts
reality, what its installation has to get right — so no service page claims more
than the brand page it points back to. Nothing here names a model number.

Word counts on the new pages: en 1,300–1,420 · ms 1,100–1,290 · zh ~1,400 CJK
characters. All above the family floor; the median page is still 100/100.

There is no brand left on the site without these pages. A future brand needs its
three notes before its service pages exist, and `/brands/<brand>/<service-leaf>`
returns 404 until then — the brand page only shows the chips where the pages are
live, so nothing is promised that is not published.

## What the page is assembled from

1. **The pair note** — one paragraph per brand × service, written for that pair
   (coil coating, drain pump, flare work, bracket length). This is the part that
   must not repeat, and it is the reason the family is worth publishing.
2. **The brand's first two failure modes** — from the brand page, chosen because
   they are what the service is meant to catch.
3. **The brand's parts and installation realities** — how a board or a compressor
   is obtained in Malaysia, and what the install has to get right.
4. **The service's included / excluded lists** — from the service page, verbatim,
   so the promises match the page that sells the work.
5. **The approved price rows** — the same `unitGroups()` call the area × service,
   service and pricing pages use. The price does not change by brand, and the
   page says so twice: once in the lead, once under the table.

## Price discipline

No new figures. The table is `unitGroups(category)` filtered to wall and cassette,
exactly as on the other two families. The FAQ that asks "does a chemical wash
cost more on a X?" answers with the price logic, not a new number, and the
installation page names extra copper and brackets as *quoted from the published
line* rather than guessing a total.

## Internal linking

* Brand page → three service chips (only for brands that have them) and its code page.
* Service page → its brand, the other two services for the same brand, the code
  page, the full price list, the quote block, and three hub links.
* Area × service pages and service pages already link to brands, so the family
  is not orphaned in either direction.
* `internal-links`: 0 orphans, 0 under-2 inbound, average 20.6 inbound.

## Machine files

`lib/seo/aeo.ts` → `brandServiceEntries(locale)`; `llms-full.txt` gains a
"Services by brand" section with each page's first four approved price rows.

## Gates

```
quality   1935 pages · avg 98.6 · median 100 · 100 % ≥85 · blocked 0
locales   PASS · crawl 0 broken / 0 orphans · internal-links 0 / 0
aeo       PASS — six machine files, 1935 URLs, 103 approved price rows
schema · seo · a11y · titles · search · contrast · estimator · phases ·
segment-audit · tool-words · mixed-pricing · installation-pricing · privacy ·
analytics · post-links · guides — exit 0
lint clean · tsc clean
```

## Deliberately not done

* **No gas top-up, repair or overhaul pages in this family yet.** Those services
  need a refrigerant-type split (R22 / R32 / R410A) and the pricing table does not
  carry approved rows per gas type, so the pages would either invent a figure or
  say nothing. They wait for either an approved row set or a clear "quoted after
  diagnosis" framing on the service page itself.
* **No per-model pages.** Model numbers are only published where one has been
  seen in a Malaysian catalogue; the brand pages already set that rule.
