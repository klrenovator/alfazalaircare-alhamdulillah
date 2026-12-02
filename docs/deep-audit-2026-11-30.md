# Deep audit — 30 November 2026 (second pass)

A second full-site audit after the blog programme shipped. Same method as
`phase-7-audit-2026-11-30.md`: production build (`next build && next start`),
every URL in `sitemap.xml` fetched and parsed, all three locales, then a
manual read of the templates and the copy that feeds them.

- URLs crawled: **657** (219 canonical pages × en/ms/zh where applicable)
- Automated issues: **0**
- Broken internal links: **0** · orphan pages: **0**
- Duplicate titles / descriptions: **0** · hreflang failures: **0**
- FAQ schema vs visible FAQ mismatches: **0**
- Forbidden-claim hits: **0** (everything flagged as `emergency` / `same-day`
  is a negative statement — "not an emergency call-out", "same-day is a
  capacity claim, not a promise" — and was read in context, not counted)

## What this pass found and fixed

### 1. Placeholder phone number was live on all 657 pages (highest impact)

`lib/site.ts` still held the scaffold number `+60 12-345 6789` /
`wa.me/60123456789`. It rendered in the header, footer, mobile action bar,
contact cards, service and problem sidebars, the 404 page and the
`HVACBusiness` / `Organization` JSON-LD. Every "Call us" and "WhatsApp" tap
would have reached a stranger.

Fix (no owner input needed, no data invented):

- `lib/site.ts` now detects the placeholder and derives `publishedPhone`,
  `callHref` and `whatsappLink()`. While the number is unconfirmed, every call
  and chat link resolves to `/contact`, the number is printed nowhere, and
  `telephone` is omitted from structured data.
- Components that only make sense with a confirmed number (header WhatsApp
  link, footer phone/WhatsApp rows, sticky mobile bar WhatsApp button, contact
  page WhatsApp and Call cards, the floating chat widget, the form's
  "send on WhatsApp instead" fallbacks) are hidden in that state, and the
  remaining calls-to-action relabel to the enquiry form.
- Setting the real number in `siteConfig.phone` re-enables all of it with no
  other edit. Detection is exact-string, so any real number — including a
  different `01x` mobile — publishes immediately.

### 2. Sunday opening hours in the English dictionary

`header.hours` and `footer.hours` said `Mon–Sat 9am–7pm · Sun 10am–5pm` in
English only; Malay and Chinese already said Mon–Sat. Sunday availability is
not something the owner has confirmed, and it contradicted the site's own
`openingHours` schema. Both strings now read `Mon–Sat 9am–7pm`.

### 3. "Reply within 15 minutes" appeared as a headline stat

The claim ran through 14 files: the hero proof strip ("15 min · Typical
WhatsApp reply" with a pulsing "live" dot), the six-promise section, the home
CTA, the contact page, the about page, the closing CTA, the global FAQ answer,
the homepage and contact SERP descriptions, and the quote endpoint's
confirmation e-mail.

A 15-minute WhatsApp guarantee is not something a one-van operation can keep,
and an unkeepable promise is exactly what this site is written not to make.
All instances now state the hours instead: *"answered during working hours,
Mon–Sat 9am–7pm; anything after that is answered the next working morning."*

### 4. "Free site inspection" was offered in four places

Hero badge, hero trust line, the header promise, the WhatsApp pre-filled
message on the quote form and the home CTA reassurance. A free on-site visit is
a pricing decision the owner has not made. Replaced with claims that are
already true of the published process: **written quotation before work, price
agreed before starting, one-month workmanship warranty.** The quote form now
asks for a quotation, not a free inspection.

### 5. Contact page pushed WhatsApp that no longer existed

The lead paragraph and form footnote both urged visitors to use WhatsApp. They
are now channel-neutral (form or email) and the footnote asks for a number and
a good time to call, which works whether or not the phone is published.

### 6. Sitemap `lastmod` was "now" on every request

`app/sitemap.ts` stamped `new Date()` on every URL at each hourly revalidation,
which teaches Google to ignore `lastmod` across the domain. It now uses a fixed
`LAST_CONTENT_REVIEW` date, bumped at the end of a content release; blog posts
and topic hubs still use their own newest-article date.

### 7. Small correctness fixes

- `POST /api/quote` echoed zod's developer message
  (`Invalid input: expected string, received undefined`) in `fieldErrors`.
  Missing/wrong-type fields now return the same friendly text the form shows.
- The audit script measured description length in raw characters, which
  reported 11 Chinese pages as "too short". A 55-character Chinese description
  fills the same SERP line as ~110 Latin characters. `.qa/audit-full.mjs` now
  measures SERP width (CJK = 2 units) and flags 80–175 units — **0 issues**.
- `.qa/audit-full.mjs` gained forbidden-claim patterns for reply-time
  promises, Sunday hours, free inspections and the placeholder phone, so this
  class of regression cannot ship again.

## Verified healthy (no change needed)

| Check | Result |
| --- | --- |
| Status codes | 657/657 `200`, unknown slugs `404`, `/blog/` → `308` → `/blog` |
| Canonicals | one per page, self-referencing, match hreflang cluster |
| hreflang | `en-MY`, `ms-MY`, `zh-MY`, `x-default` on every page, reciprocal |
| Titles | unique across 219 pages, 19–66 characters (CJK titles are shorter by design) |
| Descriptions | unique, 90–166 SERP width units across all three locales |
| Headings | exactly one `h1` per page, no skipped levels |
| Images | every content image has descriptive alt; the 1,314 `alt=""` are `aria-hidden` logo marks |
| Structured data | `Organization`, `HVACBusiness`, `WebSite` site-wide; `Service`/`OfferCatalog` on services; `Article` + `FAQPage` on posts; `BreadcrumbList` on inner pages; **no** `AggregateRating`/`Review` |
| Blog | all 66 guides listed on `/blog` (no pagination gap), 3 FAQs each, 1,201–1,592 EN words |
| Internal links | 23–115 per page, `/pricing`, `/contact`, `/services`, `/faq`, `/service-areas` reachable from every template; **0 orphans** |
| Robots & sitemap | `Allow: /`, `Disallow: /api/`, sitemap with `xhtml:link` alternates and 657 `lastmod` |
| Headers | HSTS, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options`, `no-store` + `noindex` on `/api/*` |
| Render | 7–16 ms server render, 11 JS chunks, AVIF/WebP derivatives 200, one `fetchPriority=high` image |

## Blocked on the owner (cannot be fixed in code)

1. **Phone / WhatsApp number** — the single thing still stopping the site from
   being fully live. Add it to `siteConfig.phone`, `phoneDisplay` and
   `whatsapp` in `lib/site.ts` and every call and chat button turns on.
2. **Email confirmation** — `hello@` and `privacy@alfazalaircare.com` are
   assumed mailboxes. Confirm they exist or replace them.
3. **Street address and postcode** — `LocalBusiness` currently publishes
   locality/region/country only. A full postal address (even a workshop unit)
   improves the local pack; without one the service-area business is correct
   as-is.
4. **Price sign-off** — RM99 service, wash 160–320, overhaul 220–380, install
   250–350, gas 80–150, RM88 diagnostic credit, RM80–150 after-hours premium.
5. **Warranty and policy** — one-month workmanship warranty, Mon–Sat 09–19,
   no same-day and no emergency service, as currently published.
6. **Certifications, insurances, registration number** — none published, and
   none should be until the owner supplies documents.
7. **Reviews and photographs** — the six-promise section explains why there are
   no reviews yet. Real job photos and consented reviews are the biggest
   remaining trust upgrade.
8. **Author identity** — articles carry `Article` schema without a named
   author. A real technician byline plus a short bio page is the standard
   E-E-A-T move once the owner is willing to be named.
9. **Search Console / GA4 / Google Business Profile** — verification tokens,
   measurement ID and GBP listing are owner-account actions.

## What can still be improved in code (no owner input)

Priority order, biggest expected effect first:

1. **Re-enable the contact channels** (blocked item 1, one-line change) and
   re-audit — the sticky bar, footer and hero CTAs were built for two channels.
2. **Photo set** — the site relies on illustrations because there are no real
   job photos. A single visit's before/after set would outperform any copy.
3. **Long-form depth on the services hub** — service pages are 836–1,181 EN
   words; the four strongest (chemical wash, overhaul, repair, installation)
   could take a case-study section once photos exist.
4. **`Content-Language` header** — cheap to add on the locale layouts, mildly
   useful for multilingual signals.
5. **CSP with nonces** — the current header set is complete except for CSP;
   Next's inline bootstrap and JSON-LD need a nonce plumbed through, which is a
   half-day change, not a config line.
6. **Topic hub ↔ post cross-links** — hubs link down to posts; posts link to
   3 related posts but not back to their hub in body copy (breadcrumb only).
7. **FAQ rich results** — deliberately not added to non-post pages. Google
   restricts FAQ rich results to authoritative government/health sites;
   marking up hubs would add clutter, not visibility.
8. **Conversion testing** — once the number is live, compare the two-button
   mobile bar against a single primary button.
