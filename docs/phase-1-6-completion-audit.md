# Phase 1–6 completion audit

**Date:** 30 November 2026
**Build audited:** `3fb7fe2` (186 static pages, 177 sitemap URLs)
**Method:** every claim in `docs/phase-1..6` re-tested against a running
production build on `127.0.0.1:3310`, not read from the docs.

---

## Verdict in one line

**1–6 are functionally complete — routing, metadata, schema, accessibility and
link integrity all pass clean. They are not *content*-complete: every
service, problem, area and blog page ships below the word-count floor set in
Phase 2, and two schema types the blueprint promises were never built.**

---

## What passes, with evidence

| Area | Claim | Result |
| --- | --- | --- |
| Routing | Every URL in the Phase 2 map exists in EN/MS/ZH | **63/63 → 200** |
| Problem pages | 12 pages × 3 languages | **36/36 → 200** |
| Area pages | 23 localities × 3 languages | **69/69 → 200** |
| Blog | 3 posts × 3 languages | **9/9 → 200** |
| Sitemap | 177 URLs, 0 orphans | **0 orphans, 0 broken links** |
| Internal links | 0 broken across all 177 pages | **0** |
| Titles / descriptions | No duplicates, within SERP width | **0 dupes, 0 overflow** |
| Hreflang | `en-MY`, `ms-MY`, `zh-Hans-MY`, `x-default` on every page | **21/21 sampled** |
| Canonicals | Self-referencing, absolute, `www` | **all correct** |
| FAQ schema | Unique `@id` per page | **69 ids, 0 collisions** |
| Review schema | No `Review` / `AggregateRating` anywhere | **0 found** |
| Accessibility | Skip link, heading order, labels, contrast | **0 issues / 34 pages** |
| Redirects | `/en*` → 308, trailing slash → 308, `/EN` → 404 | **correct** |
| Images | 9 services + 12 problems each own an image, all 3 languages | **complete** |
| Honest pricing | No invented figures; "quoted per site" where unverified | **holding** |

---

## Gaps

### G1 — Content is below the blueprint's own word floors (largest gap)

Phase 2 §5 sets floors: service 800, problem 700, area 600, blog 1,200,
home 900. Measured, `<main>` text only:

| Template | Floor | Measured | Shortfall |
| --- | --- | --- | --- |
| Service ×9 | 800 | 388–466 | **−43% to −52%** |
| Problem ×12 | 700 | 586–688 | **−2% to −16%** |
| Area ×23 | 600 | 535–679 | **−11% on the thinnest** |
| Blog ×3 | 1,200 | 414–498 | **−59% to −66%** |
| Home | 900 | 1,366 | **passes** |

The *prose* is thin, not the structure: a service page has 9 `h2` and 7 `h3`
sections, but its `description` array holds only **105–126 English words**.
The pages read as well-organised summaries rather than the 800-word
treatments the blueprint promised and Google rewards.

**Why it matters:** in a category where competitors run 1,500–2,500 word
service pages, 450 words is thin-content risk, and it is the single biggest
thing standing between this site and ranking once it launches.

### G2 — Two schema types promised in the blueprint were not built

| Page type | Promised | Built |
| --- | --- | --- |
| Problem pages | `FAQPage` + `HowTo` | `FAQPage` + `BreadcrumbList` only |
| Location pages | `LocalBusiness` with per-area `areaServed` | site-wide `HVACBusiness`; area pages get breadcrumb + `Service` only |
| Pricing | `Service` + `OfferCatalog` | no page-specific schema |
| Blog post | author `Person` | `Article` only, no author node |

`HowTo` is the notable miss: the problem pages already contain ordered
diagnostic steps, so the markup is a small addition.

### G3 — FAQ counts are under the blueprint's targets

Phase 2 §5 asks for 8 FAQs on home, 5 per service, 3 per problem.

| Template | Target | Actual |
| --- | --- | --- |
| Home | 8 | **6** |
| Service ×9 | 5 | **4** |
| Problem ×12 | 3 | **3** ✓ |

### G4 — Blog launch set is half-built

Blueprint §5.6 calls for a 6-post launch set. **3 exist**, and categories
are not present as routes (`/blog/category/<cat>` from the URL map 404s).

### G5 — 404 localisation in the URL map is not real

Phase 2 lists `/ms/not-found` and `/zh/not-found`. Neither is a route: the
404 is a single catch-all shell that renders trilingual copy. That is
arguably *better* UX than three URLs (there is only ever one 404), but the
doc should say so rather than promise routes that vanish.

---

## Fixed during this audit

**F1 — Hero video downloaded on page load.** The `<video>` carried both
`autoPlay` and `preload="none"`; browsers resolve that by fetching the
resource to satisfy autoplay, so a 589 KB clip began downloading immediately
and competed with the hero image (the LCP element). `autoPlay` removed;
playback is now driven from JS behind a `requestIdleCallback` gate.

**F2 — `HVACBusiness` schema pointed at a deleted asset.** `image` referenced
`/images/team-van.jpg`, a leftover from the pre-rebuild site that no page
renders and no longer matches the brand. Now points at the hero photograph,
which is genuinely in the build.

---

## Corrections to earlier claims in this repo

| Where | Said | Truth |
| --- | --- | --- |
| This audit's own session notes | "83 plan pages, 177 URLs" | The build has **186 static pages** (177 sitemap URLs + 404 shell + locale variants). The 177 figure is the sitemap; both numbers are correct for different things. |
| Phase 6 report | "content floors met" implied via QA pass | QA measured links/SEO/a11y/schema, **not** word counts. Floors are not met — see G1. |

---

## Recommended order for Phase 7

1. **G1 content expansion** — this is the ranking blocker. Highest value:
   the 9 service pages (388–466 → 800) and the 3 blog posts
   (414–498 → 1,200).
2. **G2 `HowTo` schema** on the 12 problem pages — small effort, real win.
3. **G3** two more FAQs on home, one per service.
4. **G4** three more blog posts + category routes.
5. Then the launch items that need the owner: phone/WhatsApp, email,
   address, price sign-off, warranty terms, certificates, GSC/GA4/GBP.

---

## Owner-blocked items still outstanding

These are not gaps in the work; they are inputs only the owner can supply.

| Item | Blocks |
| --- | --- |
| Real phone / WhatsApp number | every CTA (currently `+60 12-345 6789`) |
| Email address | footer, contact page, `Organization` schema |
| Business address | `HVACBusiness.address`, local SEO, GBP |
| Price sign-off | removing the "preview pricing" notice |
| Warranty terms | the written-warranty promise on every service page |
| Certificates / insurance | About page credentials, trust signals |
| Real reviews + real photos | review section (currently an honest "none yet" note) |
| GSC / GA4 / GBP access | launch measurement |
