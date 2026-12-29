# HP × service — consolidated into anchors, not split URLs

The question behind this increment was whether to build 18 pages of the shape
`/2-0-2-5-hp/chemical-wash`. The answer is **no**, and the reason is already
written in the repo:

> `docs/expansion/page-opportunity-matrix.csv`, row **S4-09**: “CONSOLIDATE: the
> HP page already carries both the servicing and chemical wash price for that
> band; split URLs would compete with it — anchor sections inside each HP page
> (`#chemical-wash`), **do not build**.”

`lib/content/hp-pages.ts` repeated that decision in its header comment. So this
increment implements the consolidation the matrix prescribes instead of adding
URLs that would fight the band pages for the same intent.

## What was built

Three anchored job sections on every **band** page (8 bands, 24 sections):

| Anchor | Covers | Price shown |
| --- | --- | --- |
| `#chemical-wash` | Coil treated in place, tray and drain proved | Chemical Wash row for that band |
| `#chemical-overhaul` | Unit lowered, circuit opened, both coil faces | Chemical Overhaul row for that band |
| `#installation` | Standard install at this capacity | New Installation row for that band |

Each section carries:

* a **heading that names the band and the job**, so the anchor is not a generic
  “chemical wash” but “Chemical wash on a 2.0–2.5 HP cassette”;
* **band-specific prose** (one paragraph) — what that job actually is at that
  capacity, on that unit type, with the failure that band is known for;
* **two facts** that change the visit (time, what is proved, what is inspected);
* **“Never covers”** — the boundary stated on the page, not left to the reader;
* the **approved price** for that band and job, read through `priceText()`;
* a link to the full unit × service page for the same job.

Above them, a **jump bar** in the page header (`Jump to …`) with the three
headings as links, so the anchors are one tap away on a phone.

## Why anchors and not URLs

* The band page already prints every approved row for the band, including these
  three. A second URL would repeat the same table and the same FAQ and differ
  only in the H1 — exactly the thin, competing page the quality gate scores down.
* The intent (“1.5 HP chemical wash price”) is answered *on* the page that ranks
  for “1.5 HP aircond service price”, which keeps the authority in one place.
* The anchor is linkable. Search results, WhatsApp replies and the assistant can
  all point at `…/1-0-1-5-hp#chemical-wash` and land on the right block.

## Internal linking, both directions

* **Unit × service → band anchor.** `/wall-mounted-aircond-servicing/chemical-wash`
  now carries a “By capacity” chip row linking to every wall band's
  `#chemical-wash`; the installation pages do the same with `#installation`.
  Without this, the anchors would only be reachable from their own page.
* **Band → unit × service.** Each anchor links out to the full page for that job,
  so a reader who wants the method, not the price, has somewhere to go.
* Same-page jump bar on every band page.

## Effect on the gates

* Band pages gain roughly **600 words** each (1.3k–1.7k total), all band-specific;
  no page was cut to make room.
* Cross-band similarity moved by **+0.01** (measured on the wall 2.0–2.5 vs
  cassette 2.0–2.5 pair: 0.204 → 0.214), well inside the 0.30 limit; the anchors
  do not make the band pages look like each other.
* Band ↔ its own single-HP pages sits at 0.37–0.55 — **pre-existing**, not caused
  by this change: stripping the new sections from a band page leaves that pair's
  overlap unchanged at 0.454 (wall 1.0–1.5 vs 1.0 HP) and 0.557 (cassette 5.0–6.0
  vs 6.0 HP). Those pairs are the same content at two granularities by design, the
  gate scores them 90–95 with no blockers, and they are listed here so the number
  is not mistaken for a regression later.

## Files

* `lib/content/hp-service-anchors.ts` — 8 bands × 3 jobs × 3 languages, plus
  `hpServiceAnchors()` (reads `rowsForBand()`, skips any job the rate card has no
  row for) and `anchorIdForService()`.
* `components/pages/hp-page.tsx` — jump bar and the section grid, band pages only.
* `components/pages/unit-service-page.tsx` — the “By capacity” chips that deep-link
  into the anchors.

## Gates

```
quality   2322 pages · avg 98.4 · median 100 · 100 % ≥85 · blocked 0
crawl 0 broken / 0 orphans · internal-links 0 / 0
aeo PASS — six machine files, 2322 URLs, 103 approved price rows
23/23 .qa scripts exit 0 · lint clean · tsc clean
```

## If the owner ever wants the split URLs

The content in this file is already written per band and per job, so a page could
be assembled from one section without new writing — but it would need a reason
the matrix does not currently accept, and it should be a deliberate decision to
outrank the band page rather than a side effect of an SEO quota.
