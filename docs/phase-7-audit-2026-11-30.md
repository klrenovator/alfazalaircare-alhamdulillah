# Phase 7 — full-site audit and remediation, 30 Nov 2026

The site was audited against the original brief, not against itself: every
requirement in `docs/phase-2-seo-architecture.md` was checked on **rendered
HTML**, in all three locales, on all 657 URLs. This file records what was found,
what was fixed, what is deliberately left, and what only the owner can settle.

Harness: `.qa/audit-full.mjs` (657 URLs from `lib/i18n/routes.ts`, structural +
word-count + claim scanning + JSON-LD extraction).

---

## 1. Result

| Check | Before | After |
|---|---|---|
| URLs audited | 657 | 657 |
| Structural issues (parity, canonical, h1, alt, links) | 0 | 0 |
| Pages promising an unconfirmed service (same-day / Sunday / 24-hour / emergency dispatch) | 269 raw claim hits across the site | 0 real hits (see §3) |
| Service pages with fewer than 5 FAQs | 9 of 9 (3–5 each) | 0 of 9 (5 each) |
| FAQ page words | 196 | 683, answers visible without JavaScript |
| Area pages without FAQPage schema | 26 of 91 | 0 of 91 |
| Pricing page depth | 6 rows, 407 words | 28 priced rows by unit type and capacity + 3 policy rules, 641 words |
| Blog posts below the 1,200-word brief floor | 63 of 66 | **63 of 66 — unchanged, see §6** |

---

## 2. What the brief requires, and where the site now stands

| Requirement (brief §) | Status |
|---|---|
| 3 locales, hreflang, canonical, localised slugs (§5.2) | Met — 0 parity or canonical failures on 657 URLs |
| Word floors: home 900, service 800, problem 700, area 600, brand 700, blog 1,200 (§5.6) | Met on home (1,303), service (832–1,177), problem, area (653–882), brand (782–1,019). **Blog not met.** |
| FAQPage schema on service, problem, brand, area pages (§5.6) | Met — every one of those page types emits it |
| ≥4 internal links per page (§5.6) | Met — no page under 4 |
| Price transparency: full table, conditions, diagnostic-fee policy (§5.5) | Met — per-unit table by type and capacity, the seven price factors, and the three standing rules (diagnostic credited, contracts assessed per site, after-hours scheduled and quoted separately) |
| Local proof: per-area buildings, access rules, fault patterns, FAQs (§5.4) | Met — 91 areas × 3 languages, each with its own property mix and two area-specific FAQs |
| Brand coverage: all 21 brands, one-month workmanship warranty, Malaysia-only ranges (§5.7) | Met |
| No unverified claim anywhere (owner decision, §6 of the decisions log) | Met — see §3 |
| Blog: 1,200 words, ≥4 internal links, table or checklist, FAQ schema (§5.6) | **Not met.** 66 posts, median 824 words, Article schema only, no FAQ block |

---

## 3. Claim policy — the largest single finding

The audit found the site claiming things the owner has not confirmed: Sunday
opening, same-day visits, 24-hour and emergency dispatch, a "night premium", and
in two places a warranty longer than the agreed month. These were not one bad
page; they were seeded through the hero, the closing CTA, the pricing page, the
legal terms, the FAQ set, nine service pages, several area batches, a brand FAQ
and five blog posts.

All of it is now aligned to the conservative, defensible position:

- **Hours** — Monday to Saturday, 09:00–19:00. No Sunday anywhere in `app/`,
  `components/` or `lib/` (`grep -rn "周日\|Ahad\|Sunday"` returns nothing).
- **After-hours work** — described as scheduled in advance and quoted
  separately. It is not offered as an emergency call-out, because it is not one.
- **Warranty** — one month, "written on your quote", stated identically on
  service, brand, area, pricing and legal pages.
- **Emergency language** — kept only where it is advice to the reader ("treat a
  burning smell as an emergency"), never as a service we promise to dispatch.

The scanner in `.qa/audit-full.mjs` fails the build on `24/7`, `same-day`,
`emergency`, `Mitsubishi Heavy`, a guarantee-to-cool claim, or any warranty
period other than one month. Its first version had a broken regex that matched
the bare word "warranty" and produced 269 false positives; it now matches
warranty *periods*, and the remaining hits are all triage advice, verified by
reading the surrounding sentence on each page.

---

## 4. FAQ depth

- **Service pages** — every one now carries five questions in three languages,
  written per service rather than shared: installation (pipe runs, HP sizing,
  old-pipe reuse, defect claims), servicing (frequency, what is included, gas,
  ceiling stains), chemical wash (vs overhaul, drying time, grease), overhaul
  (when it is the right call, what gets replaced), repair (diagnostic fee,
  parts, repeat faults), gas top-up (leak test first, R32 vs R410A, why not
  "just refill").
- **FAQ page** — the accordion is gone. Answers render open in three grouped
  sections, because collapsed content is invisible to the crawler and to the
  reader who is deciding whether to book.
- **Home** — eight questions, including the WhatsApp hand-off.
- **Areas** — the 26 pages that had none now have two each, tied to a fact on
  that page (service-lift bookings in the CBD, salt corrosion in Port Klang,
  lime dust in Rawang, palm dust in Banting, walk-up access in Ampang Jaya,
  student tenancy cycles in SS15 Subang Jaya, shared-lane access in Kampung
  Pandan).

---

## 5. Pricing page

Rewritten from six headline rows to the actual price list, transcribed from the
verified comparison table in `docs/phase-1-discovery-research.md` §4 — nothing
extrapolated, no figure invented:

- routine service, 6 rows (wall 1.0–3.5 HP, cassette 1.0–5.0 HP);
- chemical wash, 7 rows (adds floor-standing and window units);
- chemical overhaul, 4 rows;
- installation labour, 5 rows;
- gas top-up, 4 rows (R32, R410A, R22).

Plus the three standing rules: the RM88 diagnostic is credited when the repair
proceeds, contracts are assessed per site rather than listed, and after-hours
work is scheduled and quoted separately. Every figure still carries the
"preview figures pending owner sign-off" notice.

---

## 6. Deliberately left open

**Blog depth.** 63 of 66 posts are under the 1,200-word brief floor (647–1,287;
median 824), they carry Article schema only, and none has an FAQ block. This is
the one brief requirement the site does not meet, and it is not a bug to patch:
reaching 1,200 words honestly means adding a section of real substance to each
post in three languages — roughly 190,000 words of new writing — or deciding
that the floor was set too high for the topics.

Three honest options, pending the owner's decision:

1. **Keep 1,200 and write.** Expand in batches of six posts per session,
   starting with the highest-intent guides (cost, servicing frequency, brand
   comparisons). Six to eight sessions.
2. **Amend the floor to 800 words plus an FAQ block.** Median post is already
   824, so this means adding one three-question FAQ per post (5–6 sessions) and
   changing §5.6 to say so. Cheaper, and arguably better for the reader than
   padding.
3. **Split the difference.** 1,200 for the eight money pages (cost, servicing,
   installation, gas, chemical wash, brand comparison, emergency triage,
   booking), 800 + FAQ for the rest.

Nothing in the code depends on the answer; the audit's floor table is one line
in `.qa/audit-full.mjs`.

**Owner-blocked items (unchanged):** phone, email, business address, price
sign-off, certificates and registrations, real reviews and photographs, the
author byline, Search Console / GA4 / Business Profile access, and confirmation
of whether same-day, emergency or weekend service is genuinely offered. Until
those arrive, the site keeps placeholders and promises nothing it cannot keep.

---

## 7. Verification

- `./node_modules/.bin/tsc --noEmit` — clean.
- `npm run build` — compiled successfully.
- `.qa/audit-full.mjs` — 657 URLs, 0 structural issues, 0 pages missing
  FAQPage on the page types that require it, 0 real claim-policy hits.
- Spot checks in served HTML: 9 service pages × 5 `Question` nodes;
  `/faq` renders 683 words with answers open; sampled area pages
  (`port-klang`, `sepang`, `kampung-pandan`, `kuala-lumpur-city`) each emit
  2 `Question` nodes; `/pricing` renders the per-unit tables in all three
  locales.
