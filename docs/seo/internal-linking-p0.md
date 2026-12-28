# P0 — the internal linking brain

Phase P0 of [the enterprise SEO plan](enterprise-seo-architecture-2026-11-30.md).
Scope: **no new URLs, no changed titles, no changed copy**. Every page that
existed before still exists at the same address with the same words; what
changed is which pages point at which, and how.

## The problem it fixed

The site had 915 sitemap URLs and 305 master topics, but the graph was a star
with one-way spokes:

| Symptom | Measured before | After |
| --- | --- | --- |
| Pages with no inbound body link | 15 | **0** |
| Pages with fewer than 2 contextual inbound links | 105 | **0** |
| Brand pages reachable only from the brands index | 21 | 0 |
| Areas with a single inbound link | 8 | 0 |
| In-body internal links | 18,363 | **22,644** |
| Average inbound links per page | 20.1 | **24.7** |
| Anchors that say "click here" / "read more" | 0 | 0 |

Areas pointed at neighbouring areas; services pointed at problems. Nothing
pointed from a service page back to the places it is performed, from a brand
page into coverage, or from a neighbourhood to the other neighbourhoods that
would otherwise never be crawled.

## How it works

Three small modules, no hand-written link lists to drift out of date:

- **`lib/seo/related.ts`** — derives the graph from content that already exists.
  - `serviceAreaLinks()` — ten areas per service, rotated on a stable order.
  - `brandLinksForService()` — six brands per service, **chunked** so nine
    services × six slots cover all 21 brands at least twice. A hash rotation
    left one brand with a single inbound link; consecutive windows do not.
  - `problemServiceLinks()` — the primary fix from the problem's own
    `primaryService`, then the two services a technician recommends after it.
  - `areaServiceLinks()` — servicing → chemical wash → installation, the order a
    customer actually buys them.
  - `moreAreasLinks()` — eight areas a neighbourhood's neighbour list does not
    already name. Every area listed is genuinely covered; only emphasis rotates.
  - `otherPremisesLinks()` — the thirteen premises pages now link to each other.
  - `hubLinks()` — the index pages (services, problems, brands, areas, FAQs,
    price list, about, guides) as one labelled row.
- **`lib/seo/anchors.ts`** — anchor diversity. Each target gets a small set of
  natural phrasings per language (EN / BM / 中文) and picks one with FNV-1a on a
  seed, so the same slug always renders the same anchor. Random anchors would
  churn the HTML on every deploy and break caching.
- **`components/seo/related-links.tsx`** and **`see-also.tsx`** — the two
  render shapes: a headed grid of sibling topics, and a quiet strip of hub
  links under the body.

## Where the links appear

| Template | Added |
| --- | --- |
| Service detail | "Brands we service" (6) + hub row |
| Problem detail | hub row |
| Area detail | "More areas we cover" (8) + hub row |
| Brand detail | area chips now rotate instead of the first twelve + hub row |
| Premises / segment | "Other premises we service" (6) + hub row |
| Contact page | hub row (about, FAQs, services, areas) |
| Blog post sidebar | about link, next to the quote link |

All copy is written per language. No English falls back into `/ms/` or `/zh/`.

## The gate

```bash
npm run build
npm start -- -p 3310      # keep it running
npm run qa:links          # node .qa/internal-links.mjs
```

The gate fetches every sitemap URL and fails on:

1. **Orphans** — a page with no inbound link anywhere on the site (header and
   footer count; they are real crawl paths).
2. **Under 2 contextual inbound links** — inbound links inside `<main>` with the
   breadcrumb `<nav>` removed. Pagination and "more guides" navs still count.
   The three home pages are exempt: nothing links "home" in body copy except
   breadcrumbs, and forcing one would be noise.
3. **Generic anchors** — "click here", "read more", "klik sini", "更多" and
   friends.

Anchor *concentration* is reported, not enforced. Internal anchors should name
the target — "Air-cond Repair", "1.5 HP" — and forcing synthetic variation
("discover this", "click for details") would make the page worse for readers and
weaker for Google. The report exists to spot a page that suddenly takes most of
a target's links.

Repeated links from one page (>3×, typically a CTA repeated down a long page)
are also reported only.

## What this does not do

- No URL, title, description or body copy changed.
- No new pages: the sitemap is still 915 URLs / 305 topics × 3 languages.
- No prices touched.
- Nothing links to a page that is not already published.

P3 (area × service) and P4 (brand × service / brand × area) will reuse
`related.ts` and `anchors.ts` as-is; the new URLs only need to appear in the
same functions and the gate keeps them honest.
