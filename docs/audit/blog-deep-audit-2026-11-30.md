# Blog deep audit — 30 November 2026

Scope: all **82 published posts** (64 files in `lib/content/posts/`, 18 still inline in
`lib/content/blog.ts`), every locale. Measured against the built site (`next start`),
so the numbers are what a crawler and a reader actually receive.

---

## 1. How it was measured

| Signal | Method |
|---|---|
| Visible words | `<article>` text of each rendered EN page, tags and scripts stripped |
| Structure | counts of `<h2>`, `<h3>`, `<table>`, list items, images inside the article |
| FAQs | `"@type":"Question"` nodes in the page's JSON-LD |
| Internal links | every unique in-article `href` (the header, footer and related strip excluded) |
| Metadata | `<title>`, meta description, `datePublished` |
| Locale parity | `node .qa/locales.mjs` (all 891 URLs, three locales, reciprocal hreflang) |

Everything below is reproducible from the sitemap — no eyeballing.

---

## 2. Headline numbers

| Metric | Result |
|---|---|
| Posts | 82 |
| Words: min / median / max | **1,079 / 1,290 / 2,138** (avg 1,341) |
| Posts inside a 200-word band (1,200–1,399) | **61 of 82 (74%)** |
| Posts under the site's own 1,200-word floor | **2** |
| FAQ questions per post | 3 in **77 posts**, 5 in 3, 6 in 2 |
| Tables per post | 1 in 77, **0 in 4**, 2 in 1 |
| Posts without a photograph | **2** (both bulk-installation posts) |
| In-article links to `/pricing` | 82 / 82 |
| In-article links to **any per-HP page** | **0 / 82** |
| In-article links to **bulk servicing / bulk cassette** | **0 / 82** |
| In-article links to **any calculator** | **0 / 82** |
| In-article links to **any area page** | **0 / 82** |
| Title length | 19–47 characters |
| Meta description length | 97–166 characters |
| Publish dates | 25 Nov – 1 Dec 2026; no "updated" date is ever shown |

---

## 3. Findings, worst first

### P0-1 — The blog links to nine service pages and nothing else

82 posts make 82 links to `/pricing`, 82 to `/contact`, 51 to `/services/servicing`,
28 to `/services/installation`, and **zero** to:

- the 45 per-HP URLs (`/wall-mounted-aircond-servicing/1-0-hp` … `/ceiling-cassette-aircond-servicing/6-0-hp`),
- the bulk servicing and bulk cassette pages,
- the eight calculators,
- the 91 area pages.

The per-HP set is the newest and most competitive content on the site and it is
reachable only from the sitemap, the pricing page and its parent hub. The same is true
of the calculators, which are the pages that convert. Every one of those URLs is
currently an orphan as far as the blog — the largest body of internal anchors on the
site — is concerned.

**This is the single highest-leverage fix on the site right now.**

### P0-2 — 74% of posts sit in the same 200-word band

Sixty-one posts land between 1,200 and 1,399 words, all with 11–14 `<h2>` sections,
exactly one table and exactly three FAQs. Only 6 posts exceed 1,600 words.

Uniformity itself is not a penalty, but it means no post on the site is the deepest
answer to its own question, and a template-shaped corpus is exactly what the
"helpful content" signals are built to discount. The five longest posts
(`bulk-aircond-servicing-malaysia` 2,138, `what-kills-a-wall-mounted-aircond` 1,811,
`aircond-maintenance-budget-per-building` 1,689, `bulk-aircond-installation-malaysia`
1,652, `aircond-installation-mistakes` 1,627) are also the ones that read like they
were written for a person rather than for a word count.

### P0-3 — Two posts are under the site's own floor, four have no table

| Post | Words | Tables |
|---|---|---|
| `aircond-scope-of-work-tender` | 1,079 | 1 |
| `landlord-or-tenant-aircond-repairs` | 1,154 | 1 |
| `aircond-not-cold-after-service` | 1,453 | **0** |
| `chemical-wash-vs-basic-service` | 1,490 | **0** |
| `aircond-blinking-light-error-codes` | 1,498 | **0** |
| `inverter-vs-non-inverter-aircond` | 1,536 | **0** |

The architecture doc asks every post for at least one table or checklist, and
`.qa/audit-full.mjs` enforces a 1,200-word floor — that floor is currently tripped by
two posts, so the gate is red on every run.

### P1-4 — Three FAQs per post is leaving SERP space on the table

77 of 82 posts carry exactly three FAQs. FAQ markup is the cheapest visible result the
site can own: the questions that get expanded are the ones a searcher types next. Posts
that quote prices (`aircond-service-price-malaysia-2026`, `aircond-installation-cost-guide`,
`aircond-gas-price-malaysia-2026`, the two bulk posts) should carry six to eight,
covering the objections: quantity, mixed types, what is not included, travel, timing,
what happens when the quote changes.

### P1-5 — No table of contents

A post with 11–14 sections and no navigation renders as one long scroll. A TOC built
from the `<h2>`s gives jump links (which Google shows in results), improves dwell time,
and costs nothing but a component.

### P1-6 — No "prices checked" stamp where prices are quoted

Roughly thirty posts quote RM figures. None shows when those figures were last checked,
and the dashboard shows only a publish date. On a site whose entire differentiator is
"the price is published and it is the price you pay", the missing line is the one that
proves it.

### P1-7 — Four overlapping pairs

| Pair | Overlap | Fix |
|---|---|---|
| `aircond-hp-btu-sizing` ↔ `aircond-hp-room-size-guide` | Both answer "what HP for what room" | Keep btu-sizing as the calculator-led explainer, make room-size-guide the room-by-room table, cross-link both, and give each a distinct H1 promise |
| `best-aircond-brands-malaysia-2026` ↔ `aircond-brands-malaysia-what-matters` | Brand choice | First = shortlist, second = how to judge; link them at the top, not the bottom |
| `chemical-wash-vs-basic-service` ↔ `chemical-wash-vs-overhaul` | Wash escalation | Merge the middle step: basic → wash is one post, wash → overhaul is the other |
| `aircond-not-cold-causes` ↔ `aircond-not-cold-after-service` | Diagnosis | causes = symptom map, after-service = what the technician owes you; cross-link and say so in the first paragraph |

No page needs deleting; each needs an explicit promise in the intro and a link to its
sibling.

### P2-8 — The blog index ships 592 KB

`/blog` renders all 82 cards in one document. Acceptable today, worth paginating before
the next content push.

### P2-9 — Content lives in two places

64 posts are files; 18 are still inline in `lib/content/blog.ts` (5,463 lines). Any
bulk edit has to touch both — including this audit's own fixes.

---

## 4. What to do, in the order that pays

### Batch B — internal link layer (do first)
1. Add `related.capacities?: RouteKey[]` to the post type and render a "Prices by
   capacity" strip under the related block.
2. Give every post a default set by cluster, so nothing has to be edited by hand to be
   correct: pricing/commercial → bulk servicing + bulk installation + 3 matching per-HP
   pages; cassette posts → cassette hub + cassette per-HP; troubleshooting → the
   calculator for the symptom; "near me"/KL posts → area index + top areas.
3. Add one contextual link **inside the body** of the 20 commercial posts (the ones with
   a price table) to `/pricing` and to the matching per-HP page.

Outcome: 45 per-HP URLs and 8 calculators stop being orphans.

### Batch A — mechanical repairs
- Lift `aircond-scope-of-work-tender` and `landlord-or-tenant-aircond-repairs` past 1,400 words with substance, not filler (a real BOQ sample, a real deposit/handover sequence).
- Add one table each to the four posts that have none.
- Add photographs to the two bulk-installation posts.
- Add a TOC component (from `<h2>`s) to the post template.

### Batch C — depth where money is
- FAQs 3 → 6–8 on the 20 commercial-intent posts.
- Second table with worked numbers on the price posts (a 42-unit install, a 20-unit
  servicing month, a gas top-up with no discount).
- "Prices checked <month year>" line on price posts, driven by a single content field.

### Batch D — new content
- Bulk **relocation/dismantling** (the one part of the bulk ladder with no post).
- "What a bulk quotation must contain" — the tender-side companion to Batch A's BOQ post.
- Cassette-heavy premises (restaurant/hall) case-shaped guide, using only published rates.

---

## 5. Per-post measurements

Sorted by length. Use this as the work list for Batches A and C.

| # | Post | Words | FAQs | Tables | Photo |
|---|---|---|---|---|---|
| 1 | `aircond-scope-of-work-tender` | 1,079 | 3 | 1 | yes |
| 2 | `landlord-or-tenant-aircond-repairs` | 1,154 | 3 | 1 | yes |
| 3 | `aircond-handover-defects-dlp` | 1,211 | 3 | 1 | yes |
| 4 | `aircond-rental-airbnb-servicing` | 1,213 | 3 | 1 | yes |
| 5 | `office-aircond-filter-duty` | 1,220 | 3 | 1 | yes |
| 6 | `aircond-booking-platform-vs-direct` | 1,223 | 3 | 1 | yes |
| 7 | `aircond-3-minute-rule` | 1,228 | 3 | 1 | yes |
| 8 | `commercial-hvac-maintenance` | 1,228 | 3 | 1 | yes |
| 9 | `aircond-amc-vs-one-time-service` | 1,229 | 3 | 1 | yes |
| 10 | `condo-aircond-installation-rules` | 1,230 | 3 | 1 | yes |
| 11 | `wall-mounted-aircond-monthly-check` | 1,230 | 3 | 1 | yes |
| 12 | `aircond-piping-concealed-vs-exposed` | 1,233 | 3 | 1 | yes |
| 13 | `office-aircond-service-kl` | 1,233 | 3 | 1 | yes |
| 14 | `aircond-energy-label-meps` | 1,237 | 3 | 1 | yes |
| 15 | `aircond-troubleshooting-guide` | 1,238 | 3 | 1 | yes |
| 16 | `aircond-used-home-checklist` | 1,241 | 3 | 1 | yes |
| 17 | `post-haze-aircond-cleaning` | 1,241 | 3 | 1 | yes |
| 18 | `aircond-booking-options-guide` | 1,243 | 3 | 1 | yes |
| 19 | `commercial-vs-residential-aircond-service` | 1,243 | 3 | 1 | yes |
| 20 | `aircond-repair-or-replace` | 1,244 | 3 | 1 | yes |
| 21 | `refrigerant-r32-r410a-r22` | 1,248 | 3 | 1 | yes |
| 22 | `aircond-installation-checklist` | 1,248 | 3 | 1 | yes |
| 23 | `aircond-gas-price-malaysia-2026` | 1,260 | 3 | 1 | yes |
| 24 | `aircond-for-baby-kids-rooms` | 1,262 | 3 | 1 | yes |
| 25 | `authorised-service-centre-vs-independent` | 1,265 | 3 | 1 | yes |
| 26 | `best-aircond-brands-malaysia-2026` | 1,265 | 3 | 1 | yes |
| 27 | `new-aircond-not-cold-first-month` | 1,267 | 3 | 1 | yes |
| 28 | `aircond-gas-leak-check` | 1,268 | 3 | 1 | yes |
| 29 | `aircond-hp-room-size-guide` | 1,270 | 3 | 1 | yes |
| 30 | `aircond-smelly-causes` | 1,270 | 3 | 1 | yes |
| 31 | `diy-cleaning-vs-chemical-wash` | 1,270 | 3 | 1 | yes |
| 32 | `cassette-aircond-rattling-after-service` | 1,271 | 3 | 1 | yes |
| 33 | `aircond-noise-causes` | 1,272 | 3 | 1 | yes |
| 34 | `aircond-remote-guide` | 1,273 | 3 | 1 | yes |
| 35 | `aircond-electrical-requirements` | 1,277 | 3 | 1 | yes |
| 36 | `ceiling-cassette-1-way-2-way-4-way` | 1,279 | 3 | 1 | yes |
| 37 | `high-pressure-chemical-wash` | 1,280 | 3 | 1 | yes |
| 38 | `aircond-mould-prevention` | 1,282 | 3 | 1 | yes |
| 39 | `aircond-tripping-breaker` | 1,289 | 3 | 1 | yes |
| 40 | `aircond-warranty-guide` | 1,289 | 3 | 1 | yes |
| 41 | `commercial-aircond-amc-malaysia` | 1,290 | 3 | 1 | yes |
| 42 | `wall-mounted-aircond-freezing-up` | 1,291 | 3 | 1 | yes |
| 43 | `aircond-electricity-cost-malaysia` | 1,296 | 3 | 1 | yes |
| 44 | `aircond-old-unit-disposal` | 1,297 | 3 | 1 | yes |
| 45 | `daikin-vs-panasonic` | 1,298 | 3 | 1 | yes |
| 46 | `aircond-after-flood-or-renovation` | 1,299 | 3 | 1 | yes |
| 47 | `reduce-aircond-electricity-bill` | 1,305 | 3 | 1 | yes |
| 48 | `cheap-aircond-service-vouchers-and-ads` | 1,308 | 3 | 1 | yes |
| 49 | `aircond-installation-timeline` | 1,309 | 3 | 1 | yes |
| 50 | `aircond-dismantle-and-relocate` | 1,311 | 3 | 1 | yes |
| 51 | `wall-mounted-aircond-water-dripping` | 1,315 | 3 | 1 | yes |
| 52 | `chemical-wash-vs-overhaul` | 1,319 | 3 | 1 | yes |
| 53 | `signs-aircond-needs-overhaul` | 1,325 | 3 | 1 | yes |
| 54 | `emergency-aircond-repair` | 1,333 | 3 | 1 | yes |
| 55 | `aircond-outdoor-unit-placement` | 1,334 | 3 | 1 | yes |
| 56 | `ceiling-cassette-servicing` | 1,340 | 3 | 1 | yes |
| 57 | `shoplot-office-aircond-installation` | 1,342 | 3 | 1 | yes |
| 58 | `aircond-lifespan-malaysia` | 1,362 | 3 | 1 | yes |
| 59 | `cassette-aircond-drain-pump-failure` | 1,367 | 3 | 1 | yes |
| 60 | `aircond-maintenance-checklist` | 1,375 | 3 | 1 | yes |
| 61 | `wall-mounted-aircond-service-walkthrough` | 1,379 | 3 | 1 | yes |
| 62 | `aircond-brands-malaysia-what-matters` | 1,383 | 3 | 1 | yes |
| 63 | `aircond-electricity-cost-per-hour` | 1,389 | 3 | 1 | yes |
| 64 | `aircond-installation-cost-guide` | 1,403 | 3 | 1 | yes |
| 65 | `aircond-water-leaking-causes` | 1,412 | 3 | 1 | yes |
| 66 | `how-often-to-service-aircond` | 1,422 | 3 | 1 | yes |
| 67 | `aircond-hp-btu-sizing` | 1,442 | 3 | 1 | yes |
| 68 | `aircond-gas-topup-myths` | 1,445 | 3 | 1 | yes |
| 69 | `aircond-not-cold-after-service` | 1,453 | 3 | 0 | yes |
| 70 | `aircond-installation-occupied-building` | 1,463 | 5 | 1 | **no** |
| 71 | `aircond-service-near-me-guide` | 1,465 | 3 | 1 | yes |
| 72 | `chemical-wash-vs-basic-service` | 1,490 | 3 | 0 | yes |
| 73 | `aircond-blinking-light-error-codes` | 1,498 | 3 | 0 | yes |
| 74 | `inverter-vs-non-inverter-aircond` | 1,536 | 3 | 0 | yes |
| 75 | `aircond-service-price-malaysia-2026` | 1,536 | 3 | 1 | yes |
| 76 | `aircond-not-cold-causes` | 1,549 | 3 | 1 | yes |
| 77 | `bulk-aircond-servicing-building-plan` | 1,589 | 5 | 2 | yes |
| 78 | `aircond-installation-mistakes` | 1,627 | 3 | 1 | yes |
| 79 | `bulk-aircond-installation-malaysia` | 1,652 | 6 | 1 | **no** |
| 80 | `aircond-maintenance-budget-per-building` | 1,689 | 5 | 1 | yes |
| 81 | `what-kills-a-wall-mounted-aircond` | 1,811 | 3 | 1 | yes |
| 82 | `bulk-aircond-servicing-malaysia` | 2,138 | 6 | 2 | yes |
---

## 6. What remains on the site, blog aside

Sitemap today: **891 URLs (297 per locale)**.

| Section | URLs (EN) | State |
|---|---|---|
| Service areas | 92 | complete, every area x 3 locales |
| Blog | 89 (82 posts + 7 topic hubs) | this audit |
| Brand pages | 22 | complete |
| Cassette servicing | 18 | hub + 6 per-HP pages + 9 service pages + bulk |
| Wall-mounted servicing | 14 | hub + 6 per-HP pages + 5 service pages + bulk |
| Problem pages | 13 | complete |
| Service pages | 10 | complete |
| Tools / calculators | 8 | complete, but orphaned from the blog |
| Bulk + contract pages | 8 | complete, but orphaned from the blog |
| Pricing | 1 | complete |

Known backlog, excluding anything owner-side:

1. **Blog → money-page links** (Batch B above). The only structural SEO debt left in the build.
2. **Two posts under floor, four without table, two without photo** (Batch A).
3. **Blog index pagination** before the corpus grows past ~100 posts.
4. **Migrate the 18 inline posts out of `lib/content/blog.ts`** so one bulk edit cannot miss them.
5. **Bulk relocation/dismantling post** — the only rung of the bulk ladder with no guide.
6. **GTM measurement** of the quote forms and calculator completions — owner-side accounts, but
   the data layer can be prepared in advance.

---

## 7. What was done about it (same day)

| Finding | Fix | PR |
|---|---|---|
| 0 of 82 posts linked to any per-HP page, bulk page, calculator or area page | `lib/content/blog-links.ts`: intent rules on the slug + a "Prices by capacity" chip row. Built site now links **all 15 per-HP URLs, all 8 calculators, 5 bulk targets**, and 56 of 82 posts reach at least one capacity page | #92 |
| Two posts under the 1,200-word floor | `aircond-scope-of-work-tender` 1,079 → **1,458**; `landlord-or-tenant-aircond-repairs` 1,154 → **1,499** | #93 |
| Four posts with no table | Tables added to the post-service diagnosis, chemical-wash comparison, blinking-code and inverter guides | #93 |
| Two posts with no photograph | Both bulk-installation posts now carry a photograph and three-locale alt text | #93 |
| No table of contents on 11–14 section posts | "In this guide" TOC with anchors and `scroll-mt`, in en/ms/zh | #93 |
| 3 FAQs on 77 posts | `pricesChecked` field + "Prices checked November 2026" on the ten price-quoting guides; FAQs 3 → 6 on the five highest-intent guides (72 posts still at three) | #94 |
| Bulk dismantling/relocation had no guide | New post: what a dismantle includes, the published rows, why the ladder never reaches them, how to sequence a strip-out | #95 |

Measured after: **83 posts**, min 1,285 words, median 1,390, **0** under the floor, **0** without a table,
**0** without a photo, **0** audit issues across **894 URLs**.

Still open from section 3:

1. **Blog index pagination** — `/blog` still ships one 592 KB document with 83 cards. Wants `/blog/page/2…`
   with canonicals and sitemap entries, not a "load more" button.
2. **Migrate the 18 inline posts** out of `lib/content/blog.ts` (5,700 lines) into `lib/content/posts/`, so one
   bulk edit cannot miss them.
3. **The four overlapping pairs** — differentiation copy, not deletion.
4. **FAQs on the remaining 72 posts** — three each; the next pass should target the twenty with commercial intent.
