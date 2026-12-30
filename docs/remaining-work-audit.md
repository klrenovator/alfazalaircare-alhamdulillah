# Remaining-work audit — everything except pricing

> **SUPERSEDED (30 December 2026).** This audit describes build `7185c04`, when the
> site had 681 URLs. It is kept for history: the P0 items below were resolved
> (phone, Resend delivery, `hello@` forwarding) and the P1 items were fixed. The
> current state and the current open list are in
> [audit-2026-12-30.md](audit-2026-12-30.md).
>
> **Build audited:** `7185c04` (merge of PR #24) — the commit currently promoted to
> production (`www.alfazalaircare.com`).
> **Method:** clean `npm install` + `npm run build`, `next start` on `127.0.0.1:3310`,
> then a crawl of **all 681 sitemap URLs** (227 English, 227 Bahasa Malaysia,
> 227 Chinese) plus a link crawl of 689 internal targets, API smoke tests, the
> `.qa/*` suites and the Vercel project API.
> **Out of scope:** prices. Every figure below comes from the sheet and was not touched.
>
> **Update (same day):** items 4, 5, 7 and the stale installation figure below are
> **fixed** — window units are gone from every public surface, the preview-pricing
> notice is replaced with the real pricing note, the quote form's property-type
> label is corrected, and every place that still quoted the old installation price
> now quotes the sheet's RM 360. Re-verified across all 681 sitemap URLs.

---

## 1. What is genuinely finished

| Check | Result |
| --- | --- |
| Sitemap URLs returning 200 | **681 / 681** |
| Broken internal links (689 targets) | **0** |
| Duplicate titles / descriptions | **0 / 0** |
| Missing title, description, canonical, `og:image` | **0** |
| Pages with exactly one `<h1>` | **681 / 681** |
| `hreflang` (en-MY, ms-MY, zh-Hans-MY, x-default) | **4 tags on every page**, self-referencing and reciprocal |
| Locale parity | 227 / 227 / 227 — no locale is missing a page |
| Structured data | `Organization` + `WebSite` + `HVACBusiness` site-wide; `Service`, `FAQPage`, `BreadcrumbList`, `Article` per page; **0 `@id` collisions**, no invented ratings or reviews |
| Accessibility (axe sample, 38 pages × 3 locales) | **0 issues**; skip link, focus rings, labelled icon buttons |
| 404 page | Correct 404 status, trilingual, 23 internal links |
| `robots.txt` / `sitemap.xml` / `manifest` / `/llms.txt` | All correct; `/search` and `/assistant` are `noindex` and kept out of the sitemap |
| Security headers | HSTS (preload), `nosniff`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options`, no `X-Powered-By`; `/api/*` is `no-store` + `noindex` |
| PDPA | Privacy page cites PDPA 2010, consent checkbox on the quote form, consent banner + "Cookie settings" in the footer, analytics suppressed when consent is denied |
| Alt text | **No real gap.** 1 371 empty `alt` attributes are the two logo lockups (inside links that carry an `aria-label`) and the hero frames, which are deliberately decorative (`aria-hidden`, meaning carried by the heading). Fixing these would make accessibility *worse*, not better. |
| Quote API | zod validation, honeypot, per-IP throttle (6 / 10 min), reference number returned |
| Assistant + search APIs | Both answer correctly from the master price data with **no API key set** |

Two earlier "findings" are withdrawn — they were measurement artefacts, not defects:

- **"Thin Chinese pages."** The 158–199 "words" were Latin word counts on Chinese text.
  `/zh/services/installation` carries 3 040 CJK characters, which is *more* information
  than the 8 900 Latin characters of the English page. Nothing to fix.
- **"hreflang missing on 681 pages."** The crawler matched lowercase `hreflang`; the
  attribute is `hrefLang`. All four tags are present everywhere.

---

## 2. What is still outstanding

### P0 — blocks money, not rankings

**1. ~~The phone number is still the placeholder, so the site cannot take a call or a chat.~~
RESOLVED 30 Nov 2026 — the owner confirmed +60 11-6983 9470; `lib/site.ts` now
publishes it, so `tel:` links, `wa.me` deep links and `telephone` in the schema
are live. History below.**

`lib/site.ts` still holds `+60123456789`. Because of that, `publishedPhone` is empty and
`whatsappLink()` returns `/contact`. Consequences, all confirmed on the live build:
**0 `tel:` links and 0 `wa.me` links anywhere on 681 pages**; the contact page publishes
only an email address; the `HVACBusiness` JSON-LD has no `telephone`; and the quote form's
success screen offers a button labelled **"Continue on WhatsApp"** that actually points
back to `/contact` — a dead end that asks the customer to fill the form twice.
*Owner action:* send the real number. *Then:* one edit in `lib/site.ts` switches on call
buttons, WhatsApp deep links and `telephone` in the schema, and the button tells the truth.

**2. ~~Quote-form leads go to a log file, and nowhere else.~~
RESOLVED 30 Nov 2026 — the owner set `RESEND_API_KEY`, `QUOTE_NOTIFY_EMAIL` and
`QUOTE_FROM_EMAIL` in Vercel (Production + Preview) and re-deployed. The build-time
"Leads are NOT being e-mailed" warning is gone, and the owner confirmed delivery
with live test submissions on both the quote form and the bulk form. History below.**
`/api/quote` accepts a submission, returns a reference, and writes
`[quote] new lead {...}` to the function log. It emails only when `RESEND_API_KEY` and
`QUOTE_NOTIFY_EMAIL` exist — and the Vercel project has **zero environment variables**
(`env: []`). Verified live: `{"ok":true,"emailed":false}`. Combined with finding 1, a lead
that arrives through the form is only visible if someone opens the Vercel dashboard.
*Owner action:* a Resend API key and the inbox that should receive leads (plus an optional
from-address). *Then:* three env vars and the mail path turns on with no code change.

**3. ~~Confirm `hello@alfazalaircare.com` exists and has MX records.~~
RESOLVED (inbound) 30 Nov 2026 — the owner configured the Namecheap forwarding and
confirmed mail to `hello@` reaches the destination inbox. There is still no mailbox
for *sending* as `hello@` (no IMAP/SMTP host, no DKIM key), but nothing is blocked:
lead notifications leave through Resend as `quotes@alfazalaircare.com` with
`reply_to` set to the customer. Full DNS picture: `docs/contact-channels-2026-11-30.md`.**
History below.**
It is the only working contact channel on the site (two `mailto:` links, `email` in both
JSON-LD blocks). The domain's DNS points at Vercel, which serves the website but not mail.
If that mailbox was never created, every email enquiry bounces and nobody finds out.
*Owner action:* confirm, or send a different address to publish.

### P1 — correctness and credibility

**4. ~~The site still advertises window units, which the owner ruled out.~~ FIXED.**
Window units were offered or implied in 43 pages. Everything a visitor could read as an
offer is now removed, in all three languages:

| Where | What changed |
| --- | --- |
| FAQ "Which brands do you work on?" (`faqs.ts`) | wall-mounted and cassette only |
| Repair page "all brands" FAQ (`services-b.ts`) | split and cassette only |
| Service feature bullet, index + residential (`services-c.ts`) | "wall-mounted and cassette units" |
| FAQ "Do you service window units? — Yes…" (`services-c.ts`) | question and answer deleted |
| Price page disclaimer (`pricing-page.tsx`) | no longer names window units as quotable |
| About page "what we cover" (`about-page.tsx`) | wall-mounted, cassette, light commercial |
| Booking guide + price article (EN/MS/ZH) | window dropped from the unit-type lists |
| Installation checklist (`aircond-installation-checklist.ts`) | window-unit section and excerpt removed |
| Servicing cost estimator | window label and option gone |
| Assistant clarifying question | offers wall-mounted or cassette only |
| Selayang area FAQ (`selangor-core.ts`) | now answers honestly: window units are not serviced |

Verified on the new build: **0 pages carry a window-service offer** (was 43). The 27 pages
that still mention window units are describing local housing stock, or saying plainly that
we do not service them — which is true and worth keeping.

**5. ~~The homepage still tells visitors the prices are not approved.~~ FIXED.**
`components/sections/home-pricing.tsx` lines 16 / 25 / 34 render *"Preview pricing — final
publication pending owner approval"* (and MS/ZH equivalents). Every other page now treats
the sheet figures as final. This is not a price change — it is the last stale sentence from
the approval round, and it undermines the price card it sits under.

**6. Traffic analytics is installed but switched off.**
`@vercel/analytics` and `@vercel/speed-insights` are wired in with a consent gate, but the
Vercel project reports `features.webAnalytics: false` (Speed Insights *is* collecting:
`hasData: true`). So there is no visitor count, no page-level data and no source data — the
site is running blind. *Owner action:* enable Web Analytics in the Vercel dashboard; no
code or redeploy needed.

**7. ~~Quote form: the label does not match the field.~~ FIXED** (the field is now labelled *Property type* in all three languages).
`components/quote-form.tsx:258` labels the *property type* select (Home/residential vs
Shop/office/commercial) with `t.form.units` — "Number of units" / "Bilangan unit" /
"空调数量". Worse, no unit-count field exists in the schema at all, so the one number that
drives every price is never collected. Screen-reader users hear the wrong question.

**8. No error boundary.**
There is no `app/error.tsx` or `app/global-error.tsx`, so an unhandled runtime error shows
Next.js's default "Application error" page — unstyled, English-only, no navigation.

### P2 — polish, safe to batch later

- **9 titles over 65 characters** and **5 descriptions over 160** — all on the calculator
  and tools pages, where the title is doing keyword work; trimming is optional.
- **No Content-Security-Policy header.** Everything else is present; a CSP needs the
  analytics and inline-style allowances tested, so it is a small project of its own.
- **`HVACBusiness` has no street address and no `sameAs`.** Deliberate and correct while
  the address is unconfirmed — but a Google Business Profile URL here is the single
  biggest local-SEO lever once the owner has a listing.
- **No Search Console / Bing verification tag** in the build; the sitemap may not be
  submitted anywhere. Confirm in GSC, and check whether the 681 URLs are indexed.
- **Docs drift:** `docs/phase-3-owner-decisions.md` still lists the old preview prices
  (99 / 160 / 220 / 250 / 130 / 88), says the email is unpublished and marks the pricing
  notice as live. It now contradicts both the sheet and the site.
- **Dead weight:** `public/images/hero/hero-loop.mp4` (603 KB) is not referenced by any
  page, and `public/brand/logo.png` (1.39 MB) is a build-time master only — both are
  harmless (never downloaded) but could leave the deploy.
- **Trilingual 404** shows all three languages stacked rather than the visitor's locale.
  Intentional-looking, easy to localise if the owner prefers.

---

## 3. Suggested order

1. Owner sends **phone/WhatsApp**, **lead inbox + Resend key**, confirms **hello@ mailbox**
   and switches **Web Analytics** on. (P0: 1, 2, 3, 6 — no code from me except the
   `lib/site.ts` edit and the env vars.)
2. One code PR: window-unit claims out (18 strings), preview-pricing note out (3 strings),
   quote-form label fixed, error boundary added. (P1: 4, 5, 7, 8.)
3. Then the P2 batch on the owner's word — titles, CSP, GSC, docs refresh.
