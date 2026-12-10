# Phase 9 — measurement

_2026-11-30 · what the site records today, what it deliberately does not, and
the two things only the owner can switch on_

## The problem this fixed

The site had Vercel Analytics and Speed Insights, and the bulk calculator sent
a few events to them. Everything else — the phone links, the WhatsApp buttons,
the quote form, the new guide blocks — was invisible. The roadmap carried
"Analytics: GA4 and Search Console IDs are still placeholders" as an open
decision, which meant no decision had to be made and nothing got measured.

## What is recorded now

One module, `lib/analytics.ts`, and one delegated click listener in
`components/analytics.tsx`. A new WhatsApp button anywhere on the site is
measured without being touched.

| Event | Fires when | Business question it answers |
| --- | --- | --- |
| `call_click` | a `tel:` link is tapped | how many people skip the form and ring |
| `whatsapp_click` | a `wa.me` link is tapped | which page makes people message |
| `guide_click` | a `/blog/…` link is tapped | are the guides doing work, and from where |
| `pricing_click` | a pricing link is tapped | who checks the price before booking |
| `quote_submitted` | the quote form posts, `step: attempt` then `step: accepted` | form starts against real requests |
| `quote_failed` | validation or network failure | whether a drop-off is our fault |
| `bulk_quote_submitted` | the bulk form is accepted | commercial enquiry volume |
| `bulk_calculator_*` | presets, capacity, service, hand-off to form | which bulk size range people actually have |

Every event carries the page path and the locale. Nothing else.

## What is deliberately not recorded

- **No form values.** The quote form's name, phone, address and message never
  reach the analytics layer; only the service key and the step.
- **Anything that looks like an e-mail or a phone number** is stripped by
  `sanitize()` before it leaves the browser, and strings over 60 characters are
  dropped as free text.
- **Nothing at all** when the visitor has chosen "off" in the consent strip or
  the footer's "Cookie settings".
- **No GA4 script** is loaded when `NEXT_PUBLIC_GA_ID` is empty. Today it is
  empty, so the site runs with zero third-party analytics JavaScript.

## The two things the owner has to switch on

1. **GA4** — create a property, copy the `G-XXXXXXX` measurement ID, and add it
   in Vercel → Settings → Environment Variables as `NEXT_PUBLIC_GA_ID`. No code
   change: the loader is already conditional and consent-gated. Without it,
   conversion counts still arrive through Vercel Analytics.
2. **Search Console** — verify `www.alfazalaircare.com` (DNS or the HTML tag
   route), submit `https://www.alfazalaircare.com/sitemap.xml` (834 URLs), and
   keep the verification tag out of the codebase; use DNS if possible.

Neither is required for the site to work. Both are required for the next
decision — which pages to deepen next — to be made on evidence rather than on
intuition.

## The five numbers to look at after four weeks

1. **Enquiries per 100 visits** on `/services/*` — the pages that sell.
2. **`guide_click` → `quote_submitted`** on the guide blocks: if the blocks are
   read but never followed, they are decoration.
3. **`pricing_click` share** — how much of the audience is price-led.
4. **`quote_failed` rate** — anything above a few percent is a form problem, not
   a customer problem.
5. **Search Console impressions per URL cluster** (wall, cassette, commercial,
   local) — the only input that should decide the next phase.

## The gate

`.qa/analytics.mjs` (`npm run qa:analytics`) fails if:

- an event name is used that `lib/analytics.ts` does not declare;
- a file imports the analytics SDK directly instead of the shared helper;
- a payload carries an identifying field;
- the e-mail/phone sanitiser or the consent check disappears;
- GA4 stops being conditional on `NEXT_PUBLIC_GA_ID`, or Vercel Analytics stops
  consulting consent;
- the quote form loses either half of its funnel.
