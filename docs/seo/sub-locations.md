# Sub-locations — Wave 1, fifth family

54 topics / **162 URLs** on `/<areas-prefix>/<area>/<place-slug>`:

```
/service-areas/cheras/taman-connaught
/ms/kawasan/puchong/bandar-puteri
/zh/service-areas/bangi/bandar-baru-bangi
```

Sitemap **2136 → 2298**.

```
pages scored   2298      average 98.4      median 100
at or above 85 2298 (100 %)      blocked 0
```

Word counts: en 950–1,000 · ms 830–870 · zh 1,100–1,150 CJK characters.

## The rule that decides what gets a page

A sub-location is published **only if the place is already named in our own area
content** — the `buildings` array or the intro of its parent area. The page quotes
that line as a blockquote under "what this place is made of", so:

* nothing in this family is a place name we invented to reach a target;
* every page can point at the sentence that justifies it;
* the gate is checkable — `evidenceFor()` looks the name up in the parent area's
  content at build time, and a place with no line would render without evidence,
  which is the signal that it does not belong yet.

The 54 places come from 33 published areas. The list is deliberately not the full
taman inventory of the Klang Valley: 91 areas × a dozen tamans each would be
1,000 pages of the same two paragraphs with a name swapped, which is the thin
page the §5.2 gate exists to stop. When a place matters to a customer whose area
page does not name it, the fix is a sentence in the area content first — then the
page can be built on it.

## What the page contains

1. **The evidence line**, quoted verbatim from the area page, in the reader's
   language.
2. **The note** — the only part written for this page: what this place's building
   stock means for air-con work (a back-lane bracket, a shared service balcony,
   an off-plan condenser on the wrong wall, hard water on a pan).
3. **One of the parent area's intro paragraphs**, chosen by a hash of the pair, so
   two places in one area do not open with the same paragraph.
4. **Two of the area's local faults** and **two access rules** — the parts that
   are true of the area and are why the visit is planned the way it is.
5. **The approved chemical wash table** and the price rule, stated in the body and
   again in an FAQ.
6. **Three place-specific FAQs** — coverage, interval, pricing — each built from
   the place's note or the area's access rules rather than from boilerplate.

## URLs and the router

Three dynamic shapes now live under the area prefix, distinguished by the last
segment alone:

| Segment | Family |
| --- | --- |
| `chemical-wash` / `cuci-kimia` / … | area × service (three known leaves) |
| `daikin`, `midea`, … | brand × area (published brand slug) |
| `taman-connaught`, `the-waterfront`, … | sub-location (named in that area's content) |

A place slug can be neither a service leaf nor a brand, so the branches cannot
shadow each other. The guard also requires the parent area to be published.

## Internal linking

* Area page → "places inside `<area>`" chips (all of them).
* Area × service pages for the same area → the same chips, which is what gives a
  lone place in a small area its second and third inbound link.
* Place page → parent area, the area's three service pages, its siblings in the
  same area, the price list, the quote block.
* `internal-links`: 0 orphans, **0 under-2-inbound**, average 18.8 inbound.

## Machine files

`subLocationEntries(locale)` in `lib/seo/aeo.ts`; `llms-full.txt` gains a
"Sub-locations" section.

## Gates

```
quality   2298 pages · avg 98.4 · median 100 · 100 % ≥85 · blocked 0
locales   PASS · crawl 0 broken / 0 orphans · internal-links 0 / 0
aeo       PASS — six machine files, 2298 URLs, 103 approved price rows
schema · seo · a11y · titles · search · contrast · estimator · phases ·
segment-audit · tool-words · mixed-pricing · installation-pricing · privacy ·
analytics · post-links · guides — exit 0
lint clean · tsc clean
```

## Next increment for this family

More places, in the order they matter: the tamans named in the remaining 58 area
pages that do not have a sub-location yet. Each one needs a sentence in its area
content (which is worth writing anyway) and a paragraph of its own — roughly ten
minutes of writing per page, and the same gate applies.
