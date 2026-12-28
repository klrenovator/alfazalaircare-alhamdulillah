# Wave 1 — area × service (P3, first family)

**273 master topics · 819 URLs · zero existing URLs touched.**

## What was published

| URL shape | Example |
| --- | --- |
| `/<areas-prefix>/<area>/<service>` | `/service-areas/mont-kiara/chemical-wash` |
| | `/ms/kawasan/mont-kiara/cuci-kimia` |
| | `/zh/service-areas/mont-kiara/chemical-wash` |

91 published areas × 3 anchor services — **chemical wash, servicing, installation**.
The service leaf is the localised slug already in `lib/i18n/routes.ts`, so the
Malay page answers to `/cuci-kimia` without a second table.

Build: 1,756 static pages (was 937). Sitemap: 1,734 URLs (was 915). Build time
66 s. Nothing existing changed shape; the family nests under the area page, so
every new page inherits its parent's links.

## How a page is written

The family exists to avoid the classic programmatic failure: 273 pages that are
one paragraph with the town name swapped. So the page is assembled by weight:

| Part | Source | Approx. words | Shared with siblings? |
| --- | --- | --- | --- |
| Two intro paragraphs | `area.intro`, chosen by service offset | 180–220 | No — written for that area |
| Two local faults | `area.localIssues` | 70–110 | No |
| Access rules + building mix | `area.access`, `area.buildings` | 40–60 | No |
| Service paragraph | `lib/content/area-services.ts` | 90–120 | Yes, one of two variants |
| Price table | `lib/pricing` (same rows as the service page) | — | Yes (facts, not prose) |
| Included / not included | `services[].includes` / `.excludes` | 60–80 | Yes (facts) |
| Four FAQs | composed per area, one variant pair | 150–200 | Partly |

Median page: **~1,200 words**, of which roughly 400 is unique to the area.

### The rules the code enforces

- **Paragraph choice is deterministic**: `hash(area.slug + service)` picks the
  variant, and each service has a different offset into the area's paragraph
  list — so the wash, the service and the install page in one area do not read
  as the same page.
- **Prices come from the price list**, not the copy: `unitGroups(category)`
  returns the same approved rows the service page and the pricing page render.
- **No invented local claims.** Every local sentence is the area's own text.
  The service half says nothing about a place it has not been given.
- **Three languages at parity**, including the service paragraph and FAQs;
  `qa:locales` proves no English leaks into `/ms` or `/zh`.

## Internal linking

- The area page now carries a block linking its three service pages (parent →
  child).
- Each area × service page links: back to the area, the two sibling services,
  the service page, the price list, four nearby areas, two guides for the area's
  segments, and the quote form.
- Breadcrumbs: Home › Service areas › *Area* › *Service*.

`qa:internal-links`: 0 orphans, every page ≥2 contextual inbound links, no
generic anchors.

## Schema

`Service` + `FAQPage` (only where the four questions are visible) +
`BreadcrumbList`. `FAQPage` `@id` collisions: 0.

## Gate results (this build)

```
pages scored   1734      average 98.8      median 100
at or above 85 1734 (100 %)      blocked 0
worst pairwise similarity among the new family: 34 %
```

Full suite: build 1,756 · sitemap 1,734 (578 × 3) · quality 1,734 / 0 blocked ·
locales PASS · schema 0 · crawl 0 broken, 0 orphans · internal-links PASS ·
AEO PASS (1,734 URLs, 34 distinct figures all approved) · seo · a11y · contrast
19/19 · estimator 88 · installation 34 · mixed · search 38/38 · post-links ·
guides · privacy · analytics · phases · segment-audit · tool-words.

## One data fix this required

`Seri Kembangan` carried the Chinese name **沙登**, which is Serdang's name — two
different areas, one Chinese name, duplicate titles on both the area page and the
new pages. Seri Kembangan is now **斯里肯邦安**. That is a correction, not a
translation preference; the Malay and English names were already distinct.

## What is deliberately not in this wave

- **Brand specs and error codes (planned 60).** These require manufacturer
  documentation the owner verifies. Nothing is guessed: an unverified code is
  worse than a missing page. Blocked on owner input.
- **Brand × service and brand × area.** Wave 2, after this family has data.
- **HP table extension.** The 15 single-capacity and 8 band pages already exist;
  re-cutting them is a consolidation question, not a new-family question.

## Next wave (not started)

Wave 1's remaining families — brand specs/error codes — plus the ~300-page
area × service extension to a fourth and fifth service, are additive to this
structure: another entry in `areaServiceKeys`, another copy block, and the same
gates. Nothing in the URL shape or the template changes.
