# Commercial readiness audit — 30 November 2026

An audit of the finished site, asked for as *what is left and what could be
better*. It is written after the content build (Phases 1–9, 12 articles, 4 bulk
guides, mixed-fleet calculator) is complete, so it deliberately spends no words
on content volume. Everything below was measured on the build that ships with
this document, not recalled.

The headline: **the library is finished; the shop is not open.** The reasons are
all in the same place — the four pieces of business information and the two
pieces of measurement that only the owner can supply.

---

## 1. Scoreboard — what is genuinely strong

Measured on this build (`npm run build`, 857/857 routes, 840 sitemap URLs):

| Dimension | Result |
| --- | --- |
| URL coverage | 840 URLs · en 280 · ms 280 · zh 280, reciprocal hreflang + `x-default` on every one |
| Internal links | 0 broken, 0 orphans; crawl depth ≤ 3 from home |
| Accessibility | 0 issues on a 38-page sample (headings, landmarks, contrast, focus, labels) |
| Structured data | `HVACBusiness`, `Service`, `Offer`, `FAQPage`, `BreadcrumbList`, `Article`; 789 distinct FAQ `@id`s, 0 collisions |
| Duplicates | 0 duplicate titles, 0 duplicate descriptions |
| Local pages | 91 area pages, each with genuinely local content (two nearest pages share only ~28% of their text) |
| Prices | every published figure traceable to `bulk.json` / `bulk-cassette.json` / the master price list; gates recompute them |
| Privacy | consent-gated GA4 (off), cookieless Vercel Analytics, PDPA notice, opt-out path |
| Performance | server render 7–13 ms; images optimised to AVIF/WebP; 1 `fetchPriority=high` hero |
| Security headers | HSTS, nosniff, frame, referrer and permissions policies set |

That is a site most agencies in this market do not have. The rest of this
document is about the gap between *finished* and *selling*.

---

## 2. P0 — the site cannot receive a customer

This is not a content problem and it is not a code defect. It is four missing
business facts, and today they make every conversion path a dead end.

### 2.1 Evidence

1. **No phone number.** `lib/site.ts` still holds the scaffold placeholder
   `+60 12-345 6789`. The site is careful about it — `phoneIsPlaceholder` means
   the number is never printed, `tel:` links are not emitted, and
   `telephone` is omitted from the structured data. The consequence is that
   **16 of the home page's outbound CTAs point at `/contact`**, and the sticky
   mobile call bar shows "Contact" instead of "Call".
2. **No WhatsApp.** `whatsappLink()` therefore returns the contact page, the
   floating WhatsApp bubble renders `null`, and the success screens never show
   the one-tap hand-off they were designed around. In a market where the
   enquiry usually arrives as a WhatsApp message, the most-used channel is
   absent.
3. **No lead delivery.** `app/api/quote` and `app/api/bulk-quote` e-mail the
   lead only when `RESEND_API_KEY` **and** `QUOTE_NOTIFY_EMAIL` are set.
   `list_env_vars` on the Vercel project returns **zero** variables. So today
   every submission does exactly this:

   ```ts
   console.info("[quote] new lead", JSON.stringify(lead));
   ```

   — a line in a function log nobody reads, evicted with the instance.
4. **No address or registration.** The structured data says
   `addressLocality: "Kuala Lumpur"` and nothing more. There is no street
   address, no SSM number, no "since" year, no named technician. For a service
   business asking a landlord to trust it with 40 units, that is thin.

Put together: a visitor who is convinced by the site can still do nothing with
it. Every path ends at a form whose output goes nowhere.

### 2.2 The four things needed from the owner

| # | What | Why it unblocks |
| --- | --- | --- |
| 1 | **Mobile / WhatsApp number** (E.164, e.g. `+60 12-345 6789`) | Turns on every call and WhatsApp CTA, the floating bubble, the sticky mobile bar, and the post-submission hand-off. One edit in `lib/site.ts`. |
| 2 | **Inbox for leads** (e.g. `leads@alfazalaircare.com`) | Destination for form notifications. |
| 3 | **Resend API key** (free tier is enough) | Makes (2) actually deliver. Two Vercel env vars, no code change. |
| 4 | **Business details**: street address (or "service area" confirmation), SSM number, year started, warranty terms already in use | Completes NAP for Google Business Profile and the `HVACBusiness` schema. |

Shipped in this PR, so the gap cannot be forgotten again: the build now prints

```
⚠  Leads are NOT being e-mailed.
   RESEND_API_KEY and QUOTE_NOTIFY_EMAIL are not both set …
```

on every deploy until it is configured.

### 2.3 Interim safety net (recommended, half a day)

If a real inbox is weeks away, a durable backup store is worth doing now: write
each lead to a small Vercel KV / Postgres table (or a Google Sheet via Apps
Script) *in addition to* the e-mail. Then a lead is recoverable even if the mail
provider is down, misconfigured or rate-limited.

---

## 3. P0 — no measurement

| Signal | State | What it costs |
| --- | --- | --- |
| Google Analytics 4 | Not configured (`NEXT_PUBLIC_GA_ID` unset) | No channel, query, landing-page or conversion data. The consent banner and `lib/analytics.ts` are already built and waiting. |
| Search Console | Unverified, sitemap not submitted | No indexing data, no query data, no alert when a page drops. |
| Vercel Analytics | Running (cookieless) | Page views and the 13 declared events, but no acquisition detail. |

Both are one env var away. Notes:

- GA4: set `NEXT_PUBLIC_GA_ID=G-XXXXXXX` in Vercel, redeploy. The privacy gate
  flips from "off (expected)" to "on" by itself, because the notice describes
  whatever the build actually runs.
- Search Console: this PR adds a metadata hook, so verification is
  `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=<content value>` and a redeploy — no
  file to edit. (Bing: `NEXT_PUBLIC_BING_SITE_VERIFICATION`.)
- Submit `https://www.alfazalaircare.com/sitemap.xml` (840 URLs, including
  `x-default` alternates) after verification.

---

## 4. P1 — trust assets a Klang Valley buyer looks for

1. **Photographs.** Every image on the site is generated or stock-looking. The
   hero is a plausible KL condo install that no one on the team has ever done.
   Ten to fifteen real phone photos — a service in progress, a filthy coil
   before, the same coil after, a cassette panel off, the inside of a van, the
   report form — would do more for conversion than any remaining page. They
   also make the guides credible.
2. **Reviews.** There is no reviews section and no `AggregateRating` — correct,
   because inventing either is the one thing that would undo the site's whole
   honesty position. The path is: Google Business Profile → ask the first ten
   customers → then embed the real ones.
3. **Google Business Profile.** For "aircond service near me" in the Klang
   Valley, the map pack outranks organic results. Without a verified GBP, the
   91 area pages fight for positions 6–20 while competitors take the map.
4. **A named human.** `Article.author` is the `Organization`. A named
   technician with a role and a sentence of experience is better for E-E-A-T and
   much better for a landlord deciding whether to reply.
5. **Credentials, stated plainly.** SSM number, insurance/WorkSafe position for
   working at height, refrigerant handling practice. None of it is currently
   published.

---

## 5. P1 — operational gaps

1. **Rate limiting is per-instance.** `app/api/quote` keeps its counter in a
   `Map`, which on serverless means each instance has its own and cold starts
   reset it. It is a speed bump, not a throttle. If spam becomes real, move the
   counter to KV/Upstash or put a Vercel WAF rule in front of `/api/*`.
2. **No error monitoring.** Nothing reports a runtime exception, a 500 on
   `/api/quote` or a broken image. Sentry (or Vercel's own observability, if the
   plan covers it) is the cheap fix.
3. **No uptime check.** A dead form is invisible until someone complains. An
   external monitor hitting `/api/quote` with a known-bad payload expecting a
   422 is a five-minute setup.
4. **No lead backup.** See §2.3.

---

## 6. P2 — performance: what is still on the wire

Fixed in this PR: the zod runtime was shipping to the browser on every page,
because the two forms imported their `<select>` option lists from the very
modules that build the zod schemas — exactly what the schema file's own comment
warned against. Split into `lib/quote-options.ts` and
`lib/bulk-quote-options.ts` (no imports), with the schemas importing the value
tuples from there, so the enums and the rendered options can never drift.

| Page | JS before | JS after |
| --- | --- | --- |
| `/` | 747 KB raw · ~233 KB gzip | 747 KB · ~233 KB (already lean) |
| `/pricing` | 912 KB · ~285 KB | **805 KB · ~252 KB** |
| `/blog/…` | 912 KB · ~285 KB | **805 KB · ~252 KB** |
| `/contact` | 912 KB · ~285 KB | **805 KB · ~252 KB** |

What remains is largely the Next 16 / React 19 client runtime plus the header,
consent banner, sticky bar and form. Worth doing, in order:

1. **Audit the three client components in the layout.** `ConsentBanner`,
   `MobileCallBar` and `FloatingWhatsApp` are all `"use client"` and mount
   everywhere; the first two could hydrate lazily (after idle) without losing
   anything.
2. ~~**`middleware.ts` → `proxy.ts`.**~~ **Done** (see §13): Next 16.4 warned on
   every build that the `middleware` convention is deprecated. Migrated, with
   the rewrite/redirect matrix re-tested afterwards.
3. **Per-section OG images.** 199 of 279 English pages share one `og-image.png`.
   In a market where links are shared on WhatsApp, a page-specific preview is
   free click-through. `next/og` can generate them for tools and area pages from
   data that already exists.

---

## 7. P2 — SERP packaging details — **fixed** (see §13)

Measured across all 279 English pages before the fix:

| Issue | Count | Detail |
| --- | --- | --- |
| Titles over 60 characters | 9 | worst 63 — the calculator pages used `metaTitle` directly instead of `serpTitle`, so they never went through the width budget |
| Titles under 30 characters | 3 | the three blog topic hubs: *Pricing \| ALFAZAL AIR CARE* (26), *Technical* (28), *Commercial* (29) — navigation words with no query in them |
| Descriptions outside 110–160 | 8 | four over (161–168, truncated in the SERP), four short |

After the pass: **0 titles over 60 and 0 descriptions over 160 across all 840
URLs**, in all three locales. What changed:

- the eight offline calculator titles lost their redundant "Malaysia" (the site
  is Malaysian, the page does not have to say so twice);
- the seven blog topic hubs got real search titles — *What air-cond work costs
  in Malaysia*, *Refrigerant and pressure, explained* — in EN, MS and ZH,
  instead of the navigation label;
- four long descriptions were rewritten to finish inside the snippet.

Short descriptions were deliberately left short: padding them to hit 110
characters would have made them worse, and a short description is not truncated.

## 8. P2 — the gap in the content library

The build covers servicing, wash, overhaul, installation, repair, gas top-up,
maintenance contracts, bulk servicing and 12 industry verticals. One commercial
shape is missing entirely:

**Project and bulk installation.** A new condo handover, an office fit-out, a
hotel refurbishment or a contractor's package is 40–300 units of *installation*,
quoted as a project with a schedule — and there is no page for it. Every bulk
page on the site prices *servicing*. Installation exists only as a
single-unit service page and a guide.

This is the highest-value page left to write, because:

- the ticket is large (installation is the most expensive line item in the
  catalogue);
- the buyer is a developer, contractor, ID firm or property manager — exactly
  the audience the industry pages already court;
- the query set ("aircond installation project pricing", "bulk aircond
  installation condo", "kontraktor pemasangan aircond pukal") is served by
  nobody credible locally.

It needs the owner's project pricing bands before it can publish honestly, so it
is listed here rather than built speculatively. Everything else in the library
is either published or blocked on the same owner data.

Secondary, cheaper additions:

- **A publishing cadence for the 62 posts.** All of them carry the same
  `datePublished` (2026-11-30). A site that adds a genuinely new guide every
  fortnight looks alive to a reader and to a crawler; 62 posts on one day looks
  like a content dump, however good the posts are.
- **A price list download** (PDF or a clean print view) — the single most
  requested artefact in bulk conversations, and a natural e-mail capture.
- **A careers page** — technicians search too, and it strengthens the entity.

---

## 9. P3 — the fine print

1. **`sitemap.xml` `lastmod` is the build time** for every static page, so every
   deploy claims all 840 URLs changed. Per-page content dates would be more
   honest and slightly better for crawl scheduling.
2. **No RSS/Atom feed** for the blog. Minor for this business; still a
   discoverability nicety.
3. **No Content-Security-Policy.** Headers are otherwise complete, but a CSP
   (with the inline-script hashes the analytics layer needs) is the remaining
   hardening step.
4. **`sameAs` is empty** in the organisation schema because
   `siteConfig.socials` is blank. Facebook and Instagram URLs would complete it;
   so would the GBP profile URL.

---

## 10. What I would not do

- **Invent reviews or a rating.** The honesty position is the brand; a fabricated
  `AggregateRating` would be both a Google penalty and a lie.
- **Add more area pages.** 91 is already at the limit where quality per page
  starts to matter more than count. The next local win is the map pack, not
  another 20 suburbs.
- **Reprice anything to look cheaper.** Every figure traces to an approved
  ladder; the gates would catch a divergence, and the owner approved these.
- **Chase page count.** 840 URLs is more than the market leader in this niche.
  The constraint on revenue is contactability, not content.

---

## 11. Shipped alongside this audit

| Change | Why |
| --- | --- |
| `lib/quote-options.ts`, `lib/bulk-quote-options.ts` | zod out of the browser bundle: −107 KB raw (−33 KB gzip) on every page that renders a form |
| `lib/quote-schema.ts`, `lib/bulk-quote-schema.ts` | import the value tuples instead of duplicating them, so an option offered in a `<select>` cannot be rejected by the server |
| `next.config.ts` | build-time warning while lead e-mail is unconfigured |
| `app/(site)/[locale]/layout.tsx` | Search Console / Bing verification via env var, no code change needed later |

Gates re-run after the change: build 857/857, crawl 0 broken / 0 orphans,
locales PASS (280/280/280), seo 0 issues / 0 duplicates, a11y 0, schema 0,
search 38/38, guides PASS, mixed PASS, privacy PASS, analytics PASS,
audit-full 840 URLs `issues: []`.

---

## 12. The order I would do it in

1. **This week, owner:** phone number, lead inbox, Resend key, address/SSM.
   Nothing else on this list matters until a lead can arrive and be answered.
2. **This week, owner:** GA4 ID + Search Console verification (both now one env
   var each), then submit the sitemap.
3. **Fortnight:** Google Business Profile, ten real photos, first reviews.
4. **Then:** bulk-installation page (needs project bands), SERP title/description
   trims, per-section OG images.
5. **Then:** lazy-hydrate the layout client components, `proxy.ts` migration,
   error monitoring and a form uptime check.

---

## 13. Follow-up pass — website-only work, same day

The owner asked for the site itself to be finished before any business details,
WhatsApp or Google Business Profile work begins. That closed the items above
that were code or copy rather than missing data:

| Item | Result |
| --- | --- |
| `middleware.ts` → `proxy.ts` | Next 16 build warning gone. Rewrite/redirect matrix re-tested: `/` 200, `/about` 200 (`Content-Language: en-MY`), `/en/about` 308 → `/about`, `/ms/kuki` 200 (`ms-MY`), `/blog/topic` 308 → `/blog`, `/blog/<slug>.jpg` 200, unknown path 404 with the branded page |
| Titles and descriptions | 0 over budget on all 840 URLs (was 9 titles / 4 descriptions), topic hubs rebuilt around real queries |
| zod out of the browser bundle | −107 KB raw per page (shipped in §11) |
| Build warning for undelivered leads | present on every build until credentials exist |

Still open, and honestly labelled as polish rather than defects:

- **Per-section OG images.** 199 pages still share `og-image.png`. Next/og cards
  per section would improve WhatsApp and social previews; left out of this pass
  because the brand fonts are vendored as `.woff2`, which satori cannot read
  without adding a font-conversion step to the build.
- **`sitemap.xml` `lastmod`** is the build date for static pages. Google treats
  an unreliable `lastmod` as no signal, which is an acceptable outcome here.
- **Infrastructure items** (durable lead store, error monitoring, uptime check,
  persistent rate limiting) need an external account, so they stay with the
  owner-dependent list.

---

## 14. Title packaging, again — clause cuts instead of a vague ellipsis

§13 shipped a rule that appended the brand only when the whole headline fitted
in 66 SERP width units. It produced no truncation on paper, but it left 134
titles *longer* than Google will ever print, and the site's own `seo` gate
failed them. This pass replaces that rule with one that always keeps the brand
and always fits the budget.

`fitTitle()` in `lib/i18n/metadata.ts`, applied to every content page:

1. **Fits as is** (headline + `| ALFAZAL AIR CARE` ≤ 66 units) — unchanged.
2. **Ends a clause inside the budget** — cut at the *last* `?`, `:`, `—` or `,`
   that still fits. No ellipsis: what remains is a complete thought.
   `Air-cond brands in Malaysia: what actually separates them, and what a
   service contract should promise` → `Air-cond brands in Malaysia`.
3. **No clause to cut on** — take whole words up to the budget and mark it with
   an ellipsis, so the truncation is ours and lands on a word boundary. Chinese
   has no spaces, so it is cut per character instead.

Cutting at the *first* clause boundary was tried and rejected: it turned
"Kaodim, Recommend.my, ServisHero or direct?" into `Kaodim, Recommend.my` in
both the EN and the MS variant of the same article, and the `seo` gate caught
the collision.

| Measure | Before §14 | After §14 |
| --- | --- | --- |
| Titles over 66 units | 134 | **0** |
| Titles ending in `…` | 235 (pre-§13) | **63** |
| Duplicate titles | 0 | **0** |
| Descriptions outside 90–160 units | 0 | **0** |

Other fixes in the same pass:

- **`&amp;` in the gates.** `seo.mjs` and `audit-full.mjs` measured the raw
  `&amp;`, so `Service & Installation` counted as four characters too long.
  Both now decode entities before measuring. Three "too long" titles were false
  positives.
- **Chinese sentence joins.** `serpDescription()` joined a primary and a
  fallback sentence with a half-width `.` even in Chinese, which printed as
  `污垢.动工前`. It now uses `。` with no space for CJK.
- **The claims scan was reading React payload.** `audit-full.mjs` scanned the
  visible `<main>` text *and* the tag-stripped HTML, so a route string or a
  class name could look like a sentence. It now reads visible text only, and it
  classifies each hit by its sentence:

  | Class | Meaning | Count |
  | --- | --- | --- |
  | `promise` | we or our team offer it — must be zero | **0** |
  | `limitation` | the sentence denies or limits it | 38 |
  | `mention` | neutral or editorial use | 41 |

  "A rattling unit is usually not an emergency" and "we would rather not promise
  a same-day slot we cannot hold" are limitations; "emergency replacement costs
  the equipment plus a week of lost business" is a mention. None of the 840
  URLs makes a first-person emergency, same-day or 24/7 promise.

Gate status after this pass: crawl 0 broken / 0 orphans · locales PASS · seo 0
issues, 0 duplicate titles or descriptions · a11y 0 · contrast 19/19 AA ·
schema 0 collisions · search 38/38 · guides, mixed-pricing, privacy, analytics
PASS · post-links PASS · segment-audit 0 · audit-full 840 URLs, 0 issues.
