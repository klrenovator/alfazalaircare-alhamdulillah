# Segment pages — audit of what is live

**Date:** 2026-11-30 · **Scope:** the twelve segment pages × three locales = 36 URLs
**Commit audited:** `bdab613` (Phase 5 complete) · **Run against:** the production build,
`next start` on port 3310

Phase 5 put twelve pages about premises types online. They are the only pages on the
site that quote ringgit figures inside body copy instead of reading them out of a
table, so they are the one place a price can drift from `lib/pricing`. This audit
checked all 36, and it is now a script: `node .qa/segment-audit.mjs`.

## What was checked

1. **Every RM figure on all 36 pages** against `lib/pricing/price-list.json`,
   `bulk.json` and `bulk-cassette.json` — the approved rows, not the rendered
   pricing page.
2. **Whether each figure sits next to the right system.** A cassette figure quoted
   in a wall-mounted sentence is wrong even when the number itself is a real price.
   The checker reads 46 characters either side of each figure and requires the
   amount to belong to the system that is being described.
3. **Ranges read in the right order** — `RM 270–230` fails, `RM 230–270` passes.
4. **Locale plumbing** — no MS page may link to an EN or ZH URL, and no ZH page to
   an EN or MS one; every internal link on every page must return 200.
5. **Length and meta hygiene** — CJK floor 1,200 characters, Latin floor 700 words,
   description width 80–175 SERP units, an H1 on every page, no duplicate titles or
   descriptions across the 36.
6. **Templated copy** — sentences longer than 90 characters repeated across four or
   more pages are reported, because a paragraph reused on eight pages reads thin.

## Results

| Check                                    | Result                                |
| ---------------------------------------- | ------------------------------------- |
| Pages returning 200                      | 36 / 36                               |
| RM figures not in the published set      | **0**                                 |
| Figures attached to the wrong system     | **0**                                 |
| Reversed ranges                          | **0**                                 |
| Duplicate titles / descriptions          | 0 / 0                                 |
| Thin pages                               | 0                                     |
| Missing H1                               | 0                                     |
| Broken internal links from segment pages | 0                                     |
| Out-of-locale internal links             | 24 caught, then **fixed** (see below) |

Length and metadata, measured on the rendered page:

| Page                | EN words | MS words | ZH CJK | EN desc |
| ------------------- | -------- | -------- | ------ | ------- |
| Office              | 1,406    | 1,225    | 1,977  | 147     |
| Commercial building | 1,316    | 1,172    | 1,918  | 152     |
| Condominium         | 1,224    | 1,067    | 1,720  | 149     |
| Hotel               | 1,289    | 1,147    | 1,824  | 153     |
| Restaurant          | 1,277    | 1,105    | 1,835  | 155     |
| Shopping mall       | 1,202    | 1,097    | 1,769  | 148     |
| Retail shop         | 1,170    | 1,040    | 1,634  | 151     |
| Factory             | 1,256    | 1,117    | 1,894  | 156     |
| Warehouse           | 1,157    | 1,016    | 1,749  | 149     |
| School              | 1,232    | 1,096    | 1,784  | 144     |
| Clinic              | 1,159    | 1,014    | 1,727  | 155     |
| Property management | 1,186    | 1,035    | 1,762  | 146     |

No body paragraph is repeated across segment pages. The only long strings shared by
several pages are the closing CTA sentence and the form labels, which are site-wide
chrome and are supposed to be identical.

## The defect it found

On **every** Malay and Chinese page — 24 of the 36 segment URLs, and 530 localised
pages across the site — the "Hubungi" / "联系我们" / WhatsApp buttons pointed at
`/contact`, the English contact page. A Malay reader tapping the call button landed
on an English form.

The cause was not the copy. `lib/site.ts` returns a fallback URL for the call and
WhatsApp buttons **while the phone number is still a placeholder**, and both
fallbacks were hardcoded to `"/contact"`. The contact page is a localised route
(`/contact`, `/ms/hubungi`, `/zh/contact`), so the fallback had to be localised too.

Fixed in this commit: `callHref`, `telLink` and `whatsappLink` take the locale and
resolve `href(locale, "contact")`; roughly thirty call sites across twenty
components now pass the locale they already had. `ToolActions` likewise defaults
its quote button to the reader's own contact page.

Re-run after the fix: **530 localised pages, zero out-of-locale links**, and the
segment audit is clean on all six checks.

Worth noting for honesty: once the real phone number replaces the placeholder, these
buttons become `tel:` and `wa.me` links and the fallback stops being used at all. The
fix matters for the site as it stands today, not for launch week — but a Chinese
visitor being handed an English form is a lost enquiry whether or not it was going to
be temporary.

## Not fixed, and deliberately

- **The 404 page** still offers `/contact`. It is trilingual by design and has no
  locale of its own, so any choice would be wrong for two of the three languages.
- **The roll-up of figures across segments.** Each page quotes only its own system
  and capacity, so the twelve pages together contain the whole price list spread
  across prose. If the sheet changes, the segment copy is the one place a human has
  to follow the change — the audit script exists to catch it when they do not.
