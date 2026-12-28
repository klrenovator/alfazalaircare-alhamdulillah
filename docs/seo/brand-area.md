# Brand × area — Wave 1, fourth family

67 topics / **201 URLs** (21 brands, three or four areas each, × 3 languages):

```
/service-areas/mont-kiara/daikin      /ms/kawasan/puchong/acson
/zh/service-areas/klang/york          /service-areas/cyberjaya/carrier
```

Sitemap **1935 → 2136**.

```
pages scored   2136      average 98.3      median 100
at or above 85 2136 (100 %)      blocked 0
```

Word counts: en 1,020–1,050 · ms 830–870 · zh 1,130–1,150 CJK characters.

## Why the URL sits under the area

`/service-areas/<area>/<brand>` puts the page where the reader's intent is: a
person searching "aircond Daikin Mont Kiara" is asking about their building, not
about Daikin's whole catalogue. It also keeps the brand side uncluttered —
`/brands/<brand>/<leaf>` already carries three services and the error-code table,
and a fourth dynamic shape there would start to read like a directory.

The resolver distinguishes the two with the segment itself: a service leaf is one
of three known words (`chemical-wash`, `cuci-kimia`, …), a brand slug is a
published brand. They cannot collide, and a brand with no areas written returns
404 rather than an empty page.

## What each page is built from

1. **One paragraph per brand** — what that brand's population looks like in the
   valley: age, what is being replaced, how the parts arrive. Unique per brand,
   so two brands in one area do not open the same way.
2. **The brand's own overview** — the second paragraph, from the brand page.
3. **Two of the area's intro paragraphs**, chosen by a hash of the pair, so
   sibling pages in the same area pick different paragraphs from the same pool.
4. **The area's own local faults and access rules** — the reason a page about a
   building is worth reading rather than a page about a postcode.
5. **The approved servicing table** — the same `unitGroups()` rows the other
   three families render.

Every page states the price rule twice: prices do not change by address or by
brand, and the FAQ that asks about cost says so in the answer rather than only
in the table note.

## Which brand goes with which area

`BRAND_AREAS` in `lib/content/brand-areas.ts` is an editorial mapping, not a
generated Cartesian product — 21 brands × 91 areas would be 1,911 topics of which
1,844 would be filler. Four areas for the flagship brands, three for the rest,
chosen on where that brand's population actually is:

| Brands | Areas chosen for | Reason |
| --- | --- | --- |
| Daikin, Panasonic, LG, Samsung, Sharp | Mont Kiara, Bangsar, Damansara, Subang Jaya, Cyberjaya | condo and link-house stock, the brands' natural territory |
| Mitsubishi Electric, Carrier | Cyberjaya, Bukit Jalil, Bukit Jelutong, Shah Alam | commercial cassettes and office ceilings |
| Acson, York, Hitachi, Dunham-Bush | Puchong, Klang, Port Klang, Balakong, Pandamaran | shop-lots, light industry, twelve-hour days |
| Midea, Haier, TCL, AUX, Gree, Hisense | Cheras, Setapak, Kajang, Seri Kembangan, Rawang | rental and handover stock |
| Fujiaire, Isonic | Setapak, Ampang, Sentul, Kampung Baru | flats and small offices |

## Internal linking

* Area page → "brands we work on in `<area>`" chips (every brand written for it).
* Brand page → "where this brand is fitted" chips (every area written for it).
* Page → the three area × service pages for the same area, the brand's other
  areas, the other brands in the same area, the brand's code table, the price list.
* `internal-links`: 0 orphans, 0 under-2-inbound, average 19.1 inbound.

## Machine files

`brandAreaEntries(locale)` in `lib/seo/aeo.ts`; `llms-full.txt` gains a
"Brands by area" section with each page's first three approved price rows.

## Gates

```
quality   2136 pages · avg 98.3 · median 100 · 100 % ≥85 · blocked 0
locales   PASS · crawl 0 broken / 0 orphans · internal-links 0 / 0
aeo       PASS — six machine files, 2136 URLs, 103 approved price rows
schema · seo · a11y · titles · search · contrast · estimator · phases ·
segment-audit · tool-words · mixed-pricing · installation-pricing · privacy ·
analytics · post-links · guides — exit 0
lint clean · tsc clean
```

## Deliberately not done

* **No full brand × area matrix.** 1,911 pages where most say nothing that the
  combination does not already say is the definition of a doorway page. If a
  customer asks for a combination that is not written, the area page and the
  brand page both answer it.
* **No per-brand price tables.** There is one price list. A page that implies
  otherwise would be the first thing an owner would have to correct.
