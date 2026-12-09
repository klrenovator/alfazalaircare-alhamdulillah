# Bulk Air-cond Servicing System — implementation report

**Date:** 2026-11-30
**Branch:** `arena/23f4f817-alfazalaircare-alhamdulillah` (from `main` @ `65e364a`)
**Scope:** a complete bulk servicing system for 20+ units — landing page, published
rate ladder, calculator, quotation form + API, SEO/schema, trilingual copy, blog
guide, internal links, QA.

---

## 1. What shipped

### Pages (all three locales)

| Locale | URL |
| --- | --- |
| English | `/aircond-bulk-servicing` |
| Bahasa Melayu | `/ms/servis-pukal-aircond` |
| 简体中文 | `/zh/aircond-bulk-servicing` |
| Blog guide | `/blog/bulk-aircond-servicing-malaysia` (+ `/ms`, `/zh`) |

Both are statically generated through the existing catch-all route,
`app/(site)/[locale]/[...slug]/page.tsx`, and listed in `app/sitemap.ts` with
`xhtml:link` alternates, `priority 0.9` (page) and the standard blog priority.

### The pricing ladder (single source of truth)

`lib/pricing/bulk.json` holds the owner-approved ladder; `lib/pricing/bulk.ts`
turns it into tiers, quotes and labels. Nothing on the site types a bulk rate by
hand.

The same ladder runs on every **approved wall-mounted capacity band**. Each band
takes the same percentage off *its own* standard rate; the 1.0–1.5 HP figures are
pinned in `bulk.json` (they are the numbers approved first), every other band is
derived and rounded to the nearest ringgit.

| Units | 1.0–1.5 HP | 2.0–2.5 HP | 3.0–3.5 HP | Basis |
| --- | --- | --- | --- | --- |
| 1–4 | 120 / 160 | 140 / 210 | 170 / 250 | Standard rate |
| 5–9 | 114 / 152 | 133 / 200 | 162 / 238 | 5% off that band's standard |
| 10–19 | 108 / 144 | 126 / 189 | 153 / 225 | 10% off that band's standard |
| 20–49 | 105 / 140 | 123 / 184 | 149 / 219 | 12.5% off that band's standard |
| 50–99 | 100 / 135 | 117 / 175 | 142 / 208 | 16.6667% off that band's standard |
| 100–199 | Quotation | Quotation | Quotation | Custom quotation |
| 200–499 | Quotation | Quotation | Quotation | Corporate quotation |
| 500+ | Quotation | Quotation | Quotation | Enterprise quotation |

Rates are normal service / chemical wash, per unit, one visit. Wall-mounted
units above 3.5 HP (the master list's 4.0–5.0 and 5.5–6.0 HP rows) do not exist
as a product, so the site does not publish, quote or even mention them: every
wall-mounted row above 3.5 HP is filtered out by `isNonExistentBand()` in
`lib/pricing/index.ts` (owner instruction, 1 Dec 2026). The audit script fails if
an unapproved HP ever appears as a capacity band.

Rules enforced in code:

- percentage and bulk rates are **derived** from each band's standard rate (the
  1.0–1.5 HP band is pinned), so a master-rate change cannot leave stale figures
  on the page;
- from 20 units the fixed bulk rate **replaces** the discount — the two are never
  added together, and no code path exists to stack them;
- 100+ units have **no published figure anywhere** — not in the page, not in the
  calculator, not in schema, not in `/llms.txt`;
- base rates for every band are checked against the master price list by
  `scripts/audit-bulk-pricing.mjs`, which also fails if a band's derived figures
  drift from the recorded expected values, or if an unapproved HP row appears as
  a capacity band.

### Landing page contents

1. Hero with two CTAs (quotation form, WhatsApp/contact) and four fact chips.
2. **The ladder** — one table covering 1–4 through 100+, with the notes that the
   discounts never stack and that 100+ is quoted after a site check.
3. **Five pricing cards** — 20–49 and 50–99 with published rates; 100–199,
   200–499 and 500+ marked quotation-only, each with its own CTA wording.
4. **Bulk servicing estimate** — client calculator (`components/bulk/bulk-pricing-calculator.tsx`):
   unit count, service toggle, per-unit + total, band label, and a quotation
   prompt above 99 units. Server-rendered with a real default so it is useful
   without JavaScript.
5. **Scope** — what a bulk visit includes, what is excluded and priced separately,
   and which units the published bulk rate covers (wall-mounted only).
6. **16 target segments** — condominium/apartment management, property and
   facility management companies, offices, retail, restaurants, hotels, schools,
   clinics, factories, warehouses, developers, multi-branch businesses, landlords —
   each with a one-line reality note, plus an explicit statement that no
   partnership with those organisations is claimed.
7. **Five-step process** — enquiry, site check, written quotation, scheduled
   work, handover record.
8. **Coverage** — KL and Selangor chips generated from `coverageGroups` in
   `lib/site.ts` (the same list the service-areas pages use), with the note that
   coverage is confirmed in writing.
9. **Bulk quotation form** (`components/bulk/bulk-quote-form.tsx`).
10. **24 FAQs** in every language, always visible (no accordion), plus FAQPage
    schema with a unique `@id`.
11. Related-page links and the shared closing CTA band.

### Quotation form + API

`components/bulk/bulk-quote-form.tsx` → `POST /api/bulk-quote`
(validation in `lib/bulk-quote-schema.ts`).

Fields: full name, company, phone, WhatsApp, e-mail, project location, property
type, unit band, service, aircond type, HP, preferred date, one-time/recurring,
details, consent, honeypot.

Server behaviour is the same contract as `/api/quote`:

- zod validation with visitor-facing messages (no developer errors leak);
- honeypot accepted silently;
- per-IP throttle (5 requests / 10 minutes);
- server log line prefixed `[bulk-quote]`;
- e-mail via Resend **only if** `RESEND_API_KEY` + `QUOTE_NOTIFY_EMAIL` are set —
  no address is invented, and without them the lead is still captured and the
  visitor is offered a WhatsApp hand-off;
- reference format `BULK-YYMMDD-XXXX` so bulk leads are identifiable.

### SEO / AEO / GEO

- One `<h1>` per page, canonical, `hreflang` for `en-MY`, `ms-MY`, `zh-Hans-MY`
  and `x-default` — verified in the built HTML.
- Schema graph: `Service` (provider `@id` link, `areaServed` KL + Selangor,
  `offers` limited to the four **published** per-unit rates), `FAQPage`
  (24 Q&A, unique `@id`), `BreadcrumbList`.
- `/llms.txt` gained a generated “Quantity discounts and bulk servicing” section
  (the full ladder, the no-stacking rule, and the 100+ policy) and a link to the
  page, so AI assistants quote the ladder instead of guessing.
- Internal links: pricing page callout (A-rich block above the tables), home
  pricing section line, blog post, page related-links block, sitemap, llms.txt.
- FAQ answers repeat the exact approved arithmetic (20 × RM 105 = RM 2,100,
  50 × RM 100 = RM 5,000) so an answer engine that extracts a sentence still
  extracts a correct number.

### Blog guide

`lib/content/posts/bulk-aircond-servicing-malaysia.ts` — 13 sections, one table,
three checklists and six FAQs per language: what bulk changes, the ladder, why
discounts stop at 20, what 100+ requires, where cheap per-unit offers break,
why one rate cannot cover every type, how to scope a building, what a quotation
must contain, phasing, frequency, contract red flags, comparing two quotes.

---

## 2. Verification (run on the built site, `next start` on :3310)

| Check | Result |
| --- | --- |
| `npx tsc --noEmit` | clean |
| `npx eslint .` | clean |
| `npm run build` | 704 static pages, no errors |
| `node .qa/schema.mjs` | 687 pages, 0 FAQPage `@id` collisions, 0 problems |
| `node .qa/a11y.mjs` | 38-page sample, 0 issues |
| `node .qa/search.mjs` | 38/38 |
| `node .qa/seo.mjs` | 687 pages; 0 duplicate titles/descriptions; 15 pre-existing `/tools/*` title/description length warnings (unchanged by this work) |
| `node .qa/audit-full.mjs` | 687 URLs, **0 issues**; bulk page 2,447 words / 3,571 CJK units, no parity or canonical failures |
| `node scripts/audit-bulk-pricing.mjs` | all checks pass |
| Boundary quantities | 1, 4 → standard; 5, 9 → 114/152; 10, 19 → 108/144; 20, 49 → 105/140; 50, 99 → 100/135; 100, 199 → custom; 200, 499 → corporate; 500, 5000 → enterprise (verified against the compiled module, not only the data) |
| `POST /api/bulk-quote` | valid → `ok:true` + reference; invalid → per-field messages; honeypot → silent success |

---

## 3. Deliberate omissions (and why)

- **No new location pages.** The page lists the existing KL/Selangor coverage
  areas and links to the real service-area pages. Adding bulk-specific city
  pages would be doorway content with no unique information, which the brief
  forbids.
- **No review, rating, award, certification or “number one” claims.** None can
  be substantiated, and none exist elsewhere on the site.
- **No street address or e-mail address.** Not supplied by the owner; the form
  and the contact page are the routes.
- **No analytics IDs, pixels or custom dimensions.** Events (`bulk_calculator_*`,
  `bulk_quote_submitted`) go through the existing `@vercel/analytics` `track()`
  call and respect the stored consent choice. Nothing new was configured.
- **No WhatsApp number.** CTAs use `whatsappLink()` from `lib/site.ts`, which
  points at `/contact` while the number is still a placeholder.

---

## 4. Needs owner approval / input

1. **WhatsApp number and public phone.** `lib/site.ts` still holds the
   placeholder `+60123456789`, so every WhatsApp CTA (including the bulk page)
   routes to `/contact`. Supplying the real number turns all of them on at once.
2. **Lead notification.** `RESEND_API_KEY` + `QUOTE_NOTIFY_EMAIL` (and optionally
   `QUOTE_FROM_EMAIL`) must be set in Vercel for bulk requests to arrive by
   e-mail; until then they are only in the function logs.
3. **Wall-mounted capacity bands.** Done (owner decision, 30 Nov 2026): the
   ladder applies to 1.0–1.5, 2.0–2.5 and 3.0–3.5 HP wall-mounted units at the
   same percentage off each band's own standard rate. Wall-mounted rows above
   3.5 HP were then removed from the website entirely (owner instruction,
   1 Dec 2026) — they are filtered out of every public surface, so there is no
   "quoted after inspection" wording for them either.
4. **Cassette / ceiling / floor bulk bands.** The page states the published bulk
   rate is for approved wall-mounted bands and that other types are priced from
   their own rows. If you want volume bands for cassette units, that is a new
   pricing decision — give the figures and it can be added to `bulk.json`.
5. **100+ pricing policy.** Confirmed as quotation-only; if you later want a
   published “from” figure for 100+, that is your call, not something this
   implementation will invent.
6. **Site inspection / travel terms.** The page says travel is part of the
   quotation rather than a surprise. If you charge travel separately outside a
   radius, the exact wording should be confirmed.
7. **Google Sheet.** Done: a `Bulk & Discounts` tab now sits in the master
   spreadsheet (`Alfazal_Air_Care_Simple_Price_List`) with the ladder and the
   stacking rules, so the quotation desk reads the same numbers as the site. The
   `Price List` and `Notes` tabs were left untouched. If the ladder changes,
   update the sheet by hand or ask for it to be resynced.

---

## 5. Where the ladder lives

| Layer | Location |
| --- | --- |
| Code (source of truth) | `lib/pricing/bulk.json` |
| Website | bulk page table, five cards, calculator, schema `offers`, `/llms.txt` |
| Owner sheet | `Bulk & Discounts` tab in the master spreadsheet |
| Blog | table inside `bulk-aircond-servicing-malaysia` (the only hand-written copy of the figures) |

## 6. How to change the ladder later

1. Edit `lib/pricing/bulk.json` only (capacity bands, their standard rates, the
   band percentages, or the `bulkStartsAt` marker). A new capacity band must also
   have its expected figures added to `scripts/audit-bulk-pricing.mjs`, and its
   carry-over to the page cards, calculator, schema offers and `/llms.txt` comes
   automatically.
2. Run `node scripts/audit-bulk-pricing.mjs` — it fails if bands overlap, if a
   100+ tier publishes a price, or if the base rates drift from the master list.
3. Run `npm run build`. The page table, the five cards, the calculator, the schema
   `offers`, `/llms.txt` and the blog post table are all derived from that file
   or describe it; the blog table is the only hand-written copy of the figures and
   should be checked when the ladder changes.

---

## 7. Files touched

**New**

- `lib/pricing/bulk.json`, `lib/pricing/bulk.ts`
- `lib/content/bulk-servicing.ts` (page copy, 24 FAQs × 3 languages, form copy)
- `components/pages/bulk-servicing-page.tsx`
- `components/bulk/bulk-pricing-calculator.tsx`
- `components/bulk/bulk-quote-form.tsx`
- `lib/bulk-quote-schema.ts`, `app/api/bulk-quote/route.ts`
- `lib/content/posts/bulk-aircond-servicing-malaysia.ts`
- `public/blog/bulk-aircond-servicing-malaysia.jpg`
- `scripts/audit-bulk-pricing.mjs`
- `docs/bulk-servicing-system.md` (this file)

**Edited**

- `lib/i18n/routes.ts` — `bulkServicing` route key (en/ms/zh)
- `app/(site)/[locale]/[...slug]/page.tsx` — `bulk` page kind, metadata, render
- `app/sitemap.ts` — priority + `push("bulkServicing")`
- `app/llms.txt/route.ts` — generated quantity-discount section + page link
- `components/pages/pricing-page.tsx` — bulk callout block
- `components/sections/home-pricing.tsx` — bulk link under the price CTA
- `lib/content/posts/index.ts` — regenerated by `npm run posts`

No existing service, price, form, URL or SEO page was removed or reworded as part
of this work.
