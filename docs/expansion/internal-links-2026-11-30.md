# Internal links: guides back onto the selling pages

_2026-11-30 · Phase 7 follow-up_

## The problem this fixed

Every post already declared which services and problems it belonged to
(`related.services`, `related.problems`). The post template rendered those as
links — post → service, post → problem, post → price list.

Nothing went the other way. `/services/repair` did not mention a single guide;
`/problems/water-leaking` did not mention the article that explains the four
causes of a dripping unit. All 78 guides were reachable only from `/blog`, the
seven topic hubs, the related-guide strip inside other posts, and the search
page. Sixty of them had no inbound link from a page that sells work.

## What now exists

| Surface | Block | Links |
| --- | --- | --- |
| 9 service pages | "Guides for this service" | 6–7 |
| 12 problem pages | "Read this before you book a repair" | 5–6 |
| 13 segment pages | "Guides for this kind of building" | 2–3 |
| 91 area pages | "Before you book in this area" | 2, chosen from the area's building mix |
| pricing, FAQ, areas index, bulk (2 kinds), tools hub, services index, problems index | "Guides worth reading first" / "How these prices are worked out" | 2–4 |
| brand pages | "Read before you choose" | 2 |
| 8 equipment-service pages (wall, cassette) | "Guides for this system" | 2 |
| home page | "Read the job before you book it" | 3 cards with images |

Localised heading and intro on every one; the guide titles use each post's own
`title[locale]`, so nothing is retranslated twice.

## How the assignment works (`lib/content/guides.ts`)

The reverse index is **derived**, not maintained: a post's own `related` array
is the only input. Add a post with `related.services: ["repair"]` and the repair
page links to it on the next build.

Taking the top N per page left the tail of the library unlinked, so slots are
dealt instead:

0. a short pinned list gives each page its obvious article first — the
   dripping guide on `/problems/water-leaking`, the walkthrough on
   `/services/servicing` — because most posts share a publication date and the
   tie fell to the alphabet, which meant the best match could miss its own page;
1. every page then continues with its closest remaining matches (position in
   `related`, then newest);
2. only between equally close candidates does the least-linked one win — a page
   never shows a distant post while a closer one is still unplaced;
3. the guarantee pass then makes sure no guide is reachable from fewer than one
   selling page, and that the twelve Phase 7 articles sit on at least two. A
   page may run one to three links over its slots to make that happen; in
   practice the widest block on the site is nine (the monthly-check guide on
   three problem pages and five services) and the typical block is six or
   seven.

The result is computed once at module load, deterministic across builds, and
identical for a URL on every request. Two pages are padded from the general set
because no post names them directly: `/services/residential`, and the PCB and
remote fault pages, which only one post each mentions.

## Measured result

`.qa/guides.mjs` (new, `npm run qa:guides`):

```
Posts in sitemap: 78
Inbound non-blog links: total 153, median 2, min 1, max 9
Phase 7: walkthrough:2 · dripping:3 · up:2 · check:9 · aircond:2 · way:2 ·
         failure:3 · service:2 · duty:3 · tender:4 · repairs:3 · dlp:2
PASS: every guide block renders, every post is linked from a selling page.
```

The gate fails the build check if: a service or problem page carries fewer than
two guides, any judgement page loses its block, any post drops below one inbound
link from outside `/blog`, any of the twelve Phase 7 articles drops below two,
or a guide link points at a page that is not in the sitemap.

## What it does not do

- No link is placed for keyword volume. Every block is a set of posts that
  already name that service or problem.
- No new pages. This is redistribution of attention across 834 existing URLs.
- No prices, claims or clients were added — the blocks only link to copy that
  was already published and verified.
