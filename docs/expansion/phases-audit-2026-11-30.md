# Phase-by-phase audit — is what shipped actually what the roadmap promised?

**Date:** 2026-11-30 · **Method:** `node .qa/phases.mjs` against a production build
(834 sitemap URLs, every one fetched), plus the standing gates.

The roadmap phases each promised a specific set of URLs and a standard of quality.
This audit rebuilds the URL inventory from the sitemap, assigns every URL back to
its phase through the route table, and checks each page for the things a phase
promise can be measured against: status 200, a self-referencing canonical, exactly
one `<h1>`, the full `en-MY / ms-MY / zh-Hans-MY / x-default` hreflang set, a
non-thin body, and no duplicate title or description anywhere on the site.

## Result, phase by phase

| Phase                                   | Promised                                                                                           | Found                                     | Avg body    | Status   |
| --------------------------------------- | -------------------------------------------------------------------------------------------------- | ----------------------------------------- | ----------- | -------- |
| 2 — equipment systems and unit services | 10 pages × 3 = 30                                                                                  | **30**                                    | 1,161 words | Complete |
| 3 — bulk per system                     | 8 pages × 3 = 24 (wall, cassette, chemical wash, routine, commercial, corporate, contract, parent) | **24**                                    | 1,556 words | Complete |
| 4 — capacity (HP) pages                 | 7 pages × 3 = 21                                                                                   | **21**                                    | 1,078 words | Complete |
| 5 — commercial and industry             | 13 pages × 3 = 39 (S5-13 included, 30 Nov)                                                         | **39**                                    | 1,401 words | Complete |
| 6 — local depth                         | 91 areas × 3 = 273, no new URLs                                                                    | **273** + 3 hub                           | 894 words   | Complete |
| 7 — blog clusters                       | 12 articles × 3 = 36                                                                               | **36** (12 articles × 3) + existing posts | 1,400 words | Complete |
| 8 — multilingual QA | 3 locales on every URL, reciprocal hreflang, no English UI copy | **834** (278 × 3) | — | Complete |

**Zero** pages failed any of these checks, across all 834 URLs:

- status ≠ 200: 0
- canonical not self-referencing: 0
- `<h1>` count ≠ 1: 0
- incomplete or non-reciprocal hreflang set: 0
- duplicate `<title>`: 0 · duplicate meta description: 0

The standing gates on the same build: crawl 0 broken links / 0 orphans, seo 0
issues, schema 0 FAQPage `@id` collisions, a11y 0 issues, search 38/38, contrast
19/19, audit-full 0, segment audit 0 problems, price and bulk-price audits PASS,
guides 203 inbound non-blog links (median 2, min 2), locales 834 URLs × 3 PASS.

## Answers to the two questions asked by the owner

**1. Is the work correct?** Yes, on everything measurable. The two defects found
earlier were both caught after deploy and fixed in their own PRs, and this audit
would have caught neither, which is worth saying plainly:

- PR #54 added paragraphs to ten area pages that repeated, and in two places
  contradicted, prose already on the page. Fixed in PR #55 and re-verified live.
- Article 1 shipped with a `<title>` that the SERP-trimmer cut mid-phrase
  ("What actually happens during a…") and a meta description over the 156-unit
  display width. Both fixed in this change; the title is now
  "Inside a wall-mounted air-cond service".

The lesson recorded in the roadmap still holds: a word-count target is not a
quality check. The measurable checks passed while those two defects were live.

**2. Are all previous phases complete?** Phases 2, 3, 4 and 6 are complete and
verified. Phase 5 was complete except one item — S5-13, the facility-management
page — which was held pending a brief and is now built (39 URLs). Phase 7 finished
on 2026-11-30 as well: all twelve articles, 36 URLs.

## Findings worth acting on later

| Finding                                                                                                                                                             | Size       | Recommendation                                                                                                                                                              |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Seven area pages sit just under the 700-word floor: Bandar Sunway 667, Ampang 679, Cyberjaya 686, Damansara 687, Selayang 687, Kota Kemuning 690, Kampung Attap 691 | 7 × 3 URLs | They are the 81 areas Phase 6 deliberately left alone. If any of them starts earning impressions, deepen it the Phase 6 way — two paragraphs and a question, not a new URL. |
| `/service-areas` hub is 444 words (EN), `/zh/service-areas` 807 CJK characters                                                                                      | 3 URLs     | A hub, not an article. Left alone on purpose: it is a router, and padding it would compete with the 91 pages it routes to.                                                  |
| Blog topic hubs are 428–693 words                                                                                                                                   | 21 URLs    | Same reasoning: they are indexes.                                                                                                                                           |
| Blog listing pagination accounts for 51 of the P7 URLs                                                                                                              | 51         | Fine, but it is why the phase count looks larger than 36.                                                                                                                   |

## What this audit adds to the toolbox

`.qa/phases.mjs` is now part of the gate set. It is the only script that answers
"did this phase actually ship the pages it promised", as opposed to "does every
page currently on the site pass". Run it after every phase merge:

```bash
npm run build && npx next start -H 0.0.0.0 -p 3310   # in one shell
node .qa/phases.mjs                                   # in another
```
