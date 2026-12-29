# Installation variants — Wave 2, first family

7 topics / **21 URLs** on `/<installation-route>/<variant-leaf>` (8 / 24 until
`ducted-concealed` was withdrawn — see the note at the end):

```
/services/installation/long-pipe-run
/ms/servis/pemasangan/second-hand-unit
/zh/services/installation/condo-ledge
```

Sitemap **2298 → 2322**.

```
pages scored   2322      average 98.4      median 100
at or above 85 2322 (100 %)      blocked 0
```

Word counts: en 896–984 · ms 779–867 · zh 1,100–1,217 CJK characters.
Similarity: max **0.159** against the installation page and against siblings
(the gate blocks at 0.30). Inbound: **8** per page.

## Why these eight

The installation page answers *what does an install cost*. These answer *what
does this kind of install cost* — the eight situations where the standard
back-to-back price is not the price a customer will see:

| Leaf | What it is |
| --- | --- |
| `long-pipe-run` | The outdoor unit is far from the indoor one |
| `high-wall` | Two or three storeys of blank wall, staging required |
| `condo-ledge` | The building's own AC ledge, with its rules and its drain |
| `shoplot-cassette` | Cassette above a trading shop lot |
| `second-hand-unit` | The machine was bought elsewhere and needs fitting |
| `replacement-upgrade` | Old unit out, new unit in, on the same wall |
| `relocation-reinstall` | Dismantle, move, reinstall at a second address |

This is the tail of the installation page, not a new price list: each page
renders rows from the approved table only, through the same `priceText()` the
rest of the site uses.

## What a page contains

1. **A lead** that says what the situation is and why the standard price is not
   the whole story.
2. **Four paragraphs** written for that leaf — the diagnosis, the practical
   constraint, the failure mode nobody quotes for, and what to send us before a
   visit. The last paragraph is deliberately different for each leaf (the route
   photographs, the building's permission, the ceiling plan, the model plate).
3. **"What changes the figure"** — three drivers, each traceable to a published
   row or a site condition, never to a made-up number.
4. **The approved rows**: the wall table where the leaf is a wall job, the
   cassette table where it is a cassette job.
5. **Extra materials** for the leaf, at the approved per-foot rate — copper,
   insulation, wire, drain pipe, casing, trunking, brackets.
6. **The dismantling rows** where the job involves taking something out
   (`replacement-upgrade`, `relocation-reinstall`).
7. **Included / never included**, shared with the installation page so the
   promise cannot drift between the two.
8. **Three FAQs** per page, written for the leaf, not for the family.
9. **The other six leaves**, all of them, plus the price list and the quote
   block.

## Prices

Every figure comes from `lib/pricing/price-list.json` via `unitGroups()` and
`priceText()`:

* New Installation, per unit — wall 1.0–1.5 **360**, 2.0–2.5 **420**, 3.0–3.5
  **460**; cassette 1.0–1.5 **390** … 5.0–6.0 **650**.
* Extra Materials per foot — copper 23 / 27 / 32 / 35 / 35 by band, extra
  insulation 9, extra electrical wire 12, extra drain pipe 7, small PVC casing 7,
  metal trunking 18, copper pipe casing 15; per set — standard bracket 50,
  heavy-duty 85.
* Dismantling and Relocation rows for both unit types.

Every leaf renders a table from an approved row. There is no leaf without one
any more: the variant that had none (`ducted-concealed`) was withdrawn rather
than given invented figures.

## URLs and the router

`PageKind.installationVariant`, resolved under the installation prefix **after**
the exact-route switch, so `/services/installation` still lands on the service
page and only the two-segment shape reaches the new branch. The leaf is English
in every locale — it names a technique, not a place — while the prefix is
localised.

One trap worth recording: the installation route is itself two segments
(`services/installation`), so `generateStaticParams` must **split** it before
pushing. Passing `"services/installation"` as a single param value produces a
`%2F` in the prerender manifest key, the build succeeds, the HTML is written, and
every page then 404s at runtime.

## Internal linking

* Installation page → all seven leaves, in a block placed above the area and
  brand links.
* Each leaf → the other six, all of them; a five-link window left the last two
  reachable only from the parent, which the gate caught as under-2-inbound.
* Each leaf → the installation page, the price list, the bulk installation page,
  the quote block, and the hub links.

`internal-links`: 0 orphans, **0 under-2-inbound**, inbound ≥ 7 per page.

## Machine files

`installationVariantEntries(locale)` in `lib/seo/aeo.ts`; `llms-full.txt` gains an
"Installation variants" section; `sitemap.xml` carries the pages with reciprocal
hreflang plus `x-default`.

## Gates

```
quality   2322 pages · avg 98.4 · median 100 · 100 % ≥85 · blocked 0
locales   PASS · crawl 0 broken / 0 orphans · internal-links 0 / 0
aeo       PASS — six machine files, 2322 URLs, 103 approved price rows
schema 2,283 distinct FAQPage @ids · 0 collisions
lint clean · tsc clean
```

Two gate fixes came out of this family and are worth knowing:

* `.qa/audit-full.mjs` read `en.ld` inside the per-locale loop, where `en` can be
  missing if the English fetch fails — it now records a status issue instead of
  crashing, which is stricter than before, not weaker.
* `serpDescription()` could trim a description back to a first sentence shorter
  than its own `min` (one brand page shipped 88 units against a 110 minimum).
  `trimTo()` now takes a floor and only ends on a sentence boundary when that
  sentence still reaches it.

## Next increment for this family

HP × service shipped in the same wave as **anchors on the capacity pages**, not as
18 competing URLs — the matrix (row S4-09) says *do not build* the split URLs. See
[docs/seo/hp-service-anchors.md](hp-service-anchors.md).

## Withdrawn: `ducted-concealed`

The leaf came down on the owner's instruction that ducted, VRV and VRF work is
not taken and has no published rows. Keeping it would have meant a page that
explains how a ducted job is scoped — which reads as an offer — with no approved
figure behind it, so the rule "publish the row that exists" had no row to
publish. The other seven leaves are unaffected. Old URLs 301 to the installation
hub in each locale, and `docs/seo/comparisons.md` records the matching blog post
withdrawal the same day.
