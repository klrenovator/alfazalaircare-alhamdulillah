# Thin pages — the floor, what was under it, and what was done

Every URL in the sitemap is measured on its own rendered `<main>` text by
`.qa/phases.mjs`, against three floors:

| locale | floor | counted |
| ------ | ----- | ------- |
| `en`   | 700   | Latin words (`[A-Za-z][A-Za-z'-]*`) |
| `ms`   | 600   | the same counter — Bahasa Malaysia is Latin script |
| `zh`   | 900   | CJK characters (`[\u4e00-\u9fff]`) |

The rule lives at `.qa/phases.mjs` (`thin` filter, per-group report) and
`.qa/audit-full.mjs` (`FLOOR` map). `quality.mjs` scores the same pages out of
100 and allows a page to pass under 700 words if it is otherwise complete — the
floor is a content check, the score is a rubric check. Both are run.

This document records the sweep that closed the floor, so nobody has to
rediscover why a page is the length it is.

## What was under the floor

Measured on the built site before the work started:

| family | URLs under floor | worst |
| ------ | ---------------- | ----- |
| HP single pages (`/<system>-aircond-servicing/<n>-hp`) | 49 of 69 | 660 EN, 544 MS, 869 CJK |
| sub-locations (`/<areas>/<area>/<place>`) | ~120 | 541 EN, 488 MS, 765 CJK |
| brand × area (`/<areas>/<area>/<brand>`) | ~60 | 623 EN, 562 MS |
| area hub (`/service-areas`, `/ms/kawasan`, `/zh/service-areas`) | 3 | 503 EN, 478 MS, 891 CJK |
| blog topic hubs (`/blog/topic/*`) | 9 | 489 EN, 418 MS, 700 CJK |
| about (`/about`) | 3 | 506 EN, 446 MS, 786 CJK |
| contact (`/contact`) | 3 | 268 EN, 248 MS, 438 CJK |
| blog pagination (`/blog/page/4`) | 2 | 602 EN, 509 MS |

## The archive pagination tail — found and closed in the comparison wave

Blog pagination was fixed at 24 posts a page, so whenever the archive grew past
a multiple of 24 the last page held whatever was left. Adding the comparison
posts took it to 106 articles, and `.qa/phases.mjs` reported:

| URL | words | floor |
| --- | ----- | ----- |
| `/blog/page/5` | 297 | 700 |
| `/ms/blog/page/5` | 266 | 600 |
| `/zh/blog/page/5` | 453 CJK | 900 |

The fix is structural, not padding. `lib/content/blog.ts` now spreads the same
posts evenly across the same number of pages (`postsPerPage()` =
`ceil(posts / pageCount)`), so no page is a leftover, and the page count — and
therefore the indexed URL count — stays the same. The final page closes with a
short "that is the whole archive" block linking the price list, the problem
index and the calculators, so the last page ends with a way forward rather than
a half-empty grid. Measured after: `P7-blog` thin **0** across 306 URLs.

## What changed

### HP single pages — `lib/content/hp-single.ts`

21 capacity-specific paragraphs added in place, one per page that needed one
(EN 6, MS 12, ZH 4). Each paragraph talks only about that band: BTU and m², the
duty cycle that size implies, the bracket and dedicated circuit a 36,000 BTU/hr
wall unit needs, the depth of the ceiling void a cassette pump lifts from, the
approved row it shares with the band next to it. No paragraph is reused between
two pages of the same system.

Result: EN min 710, MS min 619, ZH min 902 — 0 of 69 under floor.

### Sub-locations — `lib/content/sub-locations.ts`

The template, not the copy, was the cause. It stopped at two of the area's
issues, two of its access rules and one of its intro paragraphs. Now:

- all of `localIssues` (cap 3), all of `access`
- two intro paragraphs, never the same one twice (`contextParagraphs`)
- a new block built from the approved chemical-wash `includes` list, titled with
  the place name
- a fourth FAQ built from the approved chemical-wash `excludes` list, so the page
  states what is *not* in the price in the same words the service page uses

### Brand × area — `lib/content/brand-areas.ts`

Same shape of fix: 3 issues instead of 2, every access rule instead of 3, plus
two blocks that already existed per brand and were never shown on this page —
`brand.faults` (three, title + body) and `brand.parts`.

### Area hub — `components/pages/service-areas-page.tsx`

New "How a day across the valley is actually planned" block, three paragraphs ×
three locales: coverage as a route rather than a list, what an area page
promises, and the four questions asked before a slot is confirmed.

### Blog topic hubs — `lib/content/blog-category-copy.ts`

`pricing`, `energy` and `technical` each got a third intro paragraph, a
"what these guides cover / measure" list of six lines, and a fourth FAQ (photo
pricing, whether an inverter pays back, how far self-diagnosis is safe).
Rendered by `components/pages/blog-category.tsx`.

### About — `components/pages/about-page.tsx`

A fourth story paragraph on instruments (manifold gauge, clamp meter, vacuum to
below 500 microns, leak detector, temperature probe), a five-step "How a visit
actually runs", and a "How to read any air-cond quote, including ours" list.

### Contact — `components/pages/contact-page.tsx`

"What to put in the message" (five lines), "What happens after you send it"
(three steps), a closing note on coverage and hours, and four FAQs with
`FAQPage` schema — quote charges, lead time, photos, weekends.

### Blog pagination — `components/pages/blog-index.tsx`

Paged archives (`page > 1`) carry a short "Reading the archive in order" block
that explains the ordering and sends the reader to the topic hubs.

### QA script bug — `.qa/phases.mjs`

The THIN check tested `path.startsWith("/zh/")`, so `/zh` and `/ms` — the real
home-page paths — fell through to the English 700-word floor and `/zh` was
reported thin on 57 Latin words while carrying 2,863 CJK characters. The locale
test is now `p === "/zh" || p.startsWith("/zh/")` (and the same for `/ms`), used
by the thin filter and the average-words calculation.

## Where it stands

`phases.mjs`, all 2,550 sitemap URLs:

```
P2-systems  thin:0   P3-bulk  thin:0   P4-hp  thin:0   P5-segments  thin:0
P6-areas    thin:0   P6-hub   thin:0   P7-blog thin:0  P7-hub       thin:0
blog-topic  thin:0   other    thin:0
```

**Zero thin pages, every family.** The last nine — the legal documents — were
the only documented exception, and they no longer need to be one.

### The legal pages, written rather than padded

The earlier version of this file argued that the three legal documents were as
long as they needed to be and refused to pad them. That was half right: the
documents did not need *filler*, but they did need *content*, because the short
versions left real questions unanswered — what happens to a WhatsApp message,
how long a job record is kept, whether the RM 120 diagnosis is deducted, who
gets the old compressor.

The copy moved out of `components/pages/legal-page.tsx` into
`lib/content/legal.ts`, and each document now describes what the site and the
business actually do:

| page | before | after |
| --- | --- | --- |
| `/privacy` | 491 w | 1,440 w |
| `/ms/dasar-privasi` | 432 w | 1,262 w |
| `/zh/privacy` | 685 CJK | 2,034 CJK |
| `/terms` | 328 w | 1,539 w |
| `/ms/terma` | 300 w | 1,382 w |
| `/zh/terms` | 489 CJK | 2,106 CJK |
| `/cookies` | 221 w | 758 w |
| `/ms/kuki` | 207 w | 674 w |
| `/zh/cookies` | 299 CJK | 1,061 CJK |

Every added sentence is a fact about this business, not a paragraph about
privacy in general: the two consent keys are named (`afc-analytics-consent`,
`alfazal:search-history`), the retention periods are stated (12 months for an
enquiry that does not become a job, 7 years for records), the cross-border
transfer to Vercel and Resend is explained, and the terms state the RM 120
diagnosis, the one-month workmanship warranty, the 24-hour rescheduling notice
and the ducted/VRV/VRF exclusion that the rest of the site now repeats.

Two claims were deliberately *not* invented: no quotation-validity period
(`the period printed on it`), and no liability cap. Both would have been easy
padding and both would have been made up.

## Re-running the measurement

```bash
npm run build
npx next start -p 3310 -H 0.0.0.0 &   # gates read the live server
node .qa/phases.mjs                   # per-group thin counts
node .qa/quality.mjs                  # scores + similarity, writes .qa/quality-report.json
node .qa/audit-full.mjs               # floor / parity / canonical / h1 / alt checks
```

`quality.mjs` prints only a summary; per-page `words`, `similarity`, `twin` and
`inbound` are in `.qa/quality-report.json`.
