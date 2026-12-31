# Al Fazal Air Care — website

Production-ready marketing website for **Al Fazal Air Care**, an air-conditioning
service company in Malaysia (Kuala Lumpur & Selangor / Klang Valley).

Built with Next.js 16 (App Router, Turbopack), React 19, Tailwind CSS v4,
TypeScript in strict mode, Radix-based Shadcn-style UI primitives and
`lucide-react` icons.

---

## Quick start

```bash
npm install
cp .env.example .env.local   # optional: set NEXT_PUBLIC_SITE_URL
npm run dev                  # http://localhost:3000
```

Other scripts:

| Script              | What it does                                        |
| ------------------- | --------------------------------------------------- |
| `npm run build`     | Production build (type-checks and lints as it goes) |
| `npm run start`     | Serve the production build                          |
| `npm run lint`      | ESLint (flat config, Next core-web-vitals + TS)     |
| `npm run typecheck` | `tsc --noEmit` in strict mode                       |

Node.js **20.9+** is required (22 LTS recommended).

---

## Project structure

```
app/
├── layout.tsx                 # fonts, metadata, header/footer, global JSON-LD
├── page.tsx                   # home (hero, services, why-us, coverage, FAQ, quote)
├── globals.css                # Tailwind v4 tokens (@theme), base styles, utilities
├── fonts.ts                   # next/font/local — self-hosted variable fonts
├── services/
│   ├── page.tsx               # services overview with anchor sections
│   └── [slug]/page.tsx        # SSG service detail (6 pages, generateStaticParams)
├── about/page.tsx             # story, values, numbers
├── service-areas/page.tsx     # coverage by state + area lists
├── faq/page.tsx               # full FAQ with FAQPage schema
├── contact/page.tsx           # quote form + direct contact channels
├── privacy/page.tsx           # PDPA privacy & analytics notice
├── api/quote/route.ts         # quote endpoint (zod validation, honeypot, e-mail)
├── sitemap.ts  robots.ts  manifest.ts
├── icon.svg  apple-icon.png  favicon.ico
└── not-found.tsx              # branded 404

components/
├── brand/logo.tsx             # inline SVG wordmark + mark
├── analytics.tsx              # Vercel Analytics + Speed Insights (consent-aware)
├── consent-banner.tsx         # non-blocking analytics notice with opt-out
├── consent-settings-button.tsx
├── icons/whatsapp.tsx         # brand glyph (lucide dropped brand icons)
├── layout/                    # site-header, site-footer, floating-whatsapp,
│                              # mobile-call-bar
├── sections/                  # hero, trust-bar, services-grid, why-us, process,
│                              # coverage, testimonials, quote-section, cta-band,
│                              # page-hero
├── ui/                        # button, card, badge, input, textarea, label,
│                              # select, accordion, sheet (Radix dialog)
├── quote-form.tsx             # client form + server action wiring
├── faq-section.tsx            # shared accordion section
├── section-heading.tsx · reveal.tsx · breadcrumbs.tsx · logo-marquee.tsx
└── json-ld.tsx

lib/
├── site.ts                    # ⭐ business config: phone, WhatsApp, e-mail, areas
├── consent.ts                 # analytics consent state + settings event
├── storage.ts                 # crash-safe localStorage wrapper
├── seo.ts                     # pageMetadata() → canonical + OG + Twitter
├── structured-data.ts         # Organization, WebSite, HVACBusiness, FAQ, crumbs
├── quote-schema.ts            # zod schema shared by form + API
├── whatsapp-messages.ts       # pre-filled WhatsApp copy
├── service-slugs.ts           # slug constants (dependency-free)
├── utils.ts                   # cn(), helpers
└── data/
    ├── services.ts            # 6 services: copy, includes, FAQs, images
    ├── faqs.ts  testimonials.ts  process.ts

site/
├── fonts/                     # Plus Jakarta Sans + Manrope (OFL, self-hosted)
└── og-image.svg               # source for public/og-image.png

public/
├── images/                    # hero, team/van, chemical wash photography
└── og-image.png               # 1200×630 social card
```

---

## ✏️ What to edit before launch

Everything customer-facing that you will realistically change is in **`lib/site.ts`**:

```ts
phoneDisplay: "+60 11-6983 9470",  // what visitors see
phone:        "+601169839470",     // tel: links + schema.org
whatsapp:     "601169839470",      // wa.me deep links (digits only)
email:        "hello@alfazalaircare.com",
url:          "https://www.alfazalaircare.com",  // or set NEXT_PUBLIC_SITE_URL
address:      { street: "Mont Kiara, Jalan Kiara", locality: "Kuala Lumpur" },
```

`lib/site.ts` also holds the channel helpers: `telLink()` / `callHref()` for the
dialler, `whatsappLink(message, locale)` for pre-filled `wa.me` links, and
`mailtoLink(subject, body)` for pre-filled e-mail. Keep those three values in
sync — the scaffold placeholder is guarded, so a stale number does not publish.

> **Mail note:** a `mailto:` link only opens the visitor's mail app. It does not
> prove the inbox receives mail — that depends on the MX records and mailbox
> hosting at the registrar, documented in
> [`docs/contact-channels-2026-11-30.md`](docs/contact-channels-2026-11-30.md).

Also worth updating:

- `lib/data/services.ts` — service descriptions, inclusions, FAQs.
- `lib/data/testimonials.ts` — **replace the sample reviews with your real,
  permissioned customer reviews** before publishing.
- `lib/data/faqs.ts` — pricing answer once prices are finalised. Prices are
  intentionally **not** displayed yet; the copy says prices are quoted per unit
  and confirmed in writing. To add "from RM" pricing later, add a `priceFrom`
  field to the `Service` interface and render it on the cards.
- `site/socials` — Facebook / Instagram / TikTok URLs (empty values are
  automatically dropped from `sameAs` JSON-LD).
- `public/images/*` — swap the generated photos for real job photos
  (same aspect ratios: 1312×816) and update the width/height in
  `services.ts` if you change sizes.

### Fonts

Fonts are **self-hosted** (`site/fonts`, SIL Open Font License) and loaded with
`next/font/local`, so builds are deterministic and visitors get zero
third-party font requests. To use Google Fonts' CDN instead, swap the imports
in `app/fonts.ts` for `next/font/google` (`Plus_Jakarta_Sans`, `Manrope`) —
the CSS variables stay the same.

---

## Quote form & e-mail delivery

`POST /api/quote` validates with zod (`lib/quote-schema.ts`), silently
discards honeypot submissions, applies a light per-IP rate limit, and:

- **With `RESEND_API_KEY` + `QUOTE_NOTIFY_EMAIL` set** → e-mails the lead
  (HTML, reply-to set to the customer, WhatsApp deep link included).
- **Without them** → logs the lead in the server/function logs and returns a
  reference (`AFC-YYMMDD-XXXX`); the success screen offers a one-tap WhatsApp
  hand-off with all details pre-filled, so no enquiry is ever lost.

To enable e-mail:

1. Create a key at [resend.com](https://resend.com) and verify your domain.
2. In Vercel → Project → Settings → Environment Variables add:
   `RESEND_API_KEY`, `QUOTE_NOTIFY_EMAIL`, `QUOTE_FROM_EMAIL`
   (e.g. `Al Fazal Air Care <quotes@yourdomain.com>`).

---

## Privacy, consent & analytics

The site includes a **privacy / PDPA notice** at `/privacy` (linked from the
footer, sitemap and the quote form) and a non-blocking consent strip for
**Vercel Web Analytics + Speed Insights**.

- **Cookieless by design** — no advertising cookies or tracking pixels.
- **Consent-aware** — `components/analytics.tsx` drops every event via
  `beforeSend` when the visitor chooses “Essential only”, and no event is sent
  while the choice is still unset. `lib/consent.ts` stores the choice safely
  (`lib/storage.ts` guards browsers where `localStorage` throws).
- **Change anytime** — the “Cookie settings” control in the footer re-opens the
  strip.
- Update the data-protection address in `lib/site.ts` → `privacyEmail` and have
  the notice reviewed by your company secretary/legal adviser before launch.

## Deploying to Vercel

1. Push this repository to GitHub (already configured: `main`).
2. In Vercel: **Add New → Project → Import** `klrenovator/alfazalaircare-Alhamdulillah`.
3. Framework preset is detected as **Next.js** — no build settings to change
   (`npm run build`). Node.js 20+ is picked automatically.
4. Add environment variables:
   - `NEXT_PUBLIC_SITE_URL=https://www.alfazalaircare.com`
   - optional e-mail keys above.
5. **Deploy**, then add your custom domain under **Settings → Domains** and
   update `NEXT_PUBLIC_SITE_URL` to the final domain (it drives canonical
   URLs, OpenGraph URLs, sitemap and JSON-LD).

### Deployment verification checklist

| Check                                               | Expected                                                        |
| --------------------------------------------------- | --------------------------------------------------------------- |
| `/` `/services` `/about` `/faq` `/service-areas` `/contact` | 200                                                      |
| `/services/chemical-wash` … `/services/maintenance-plan`    | 200 (SSG)                                                |
| `/sitemap.xml` / `/robots.txt`                      | 200, absolute production URLs                                    |
| `/og-image.png`                                     | 1200×630 branded PNG                                             |
| View source on `/`                                  | `<title>`, description, canonical, `og:*`, `twitter:*`, font preloads |
| JSON-LD                                             | `Organization`, `WebSite`, `HVACBusiness`, `FAQPage`, `Service`, `BreadcrumbList` |
| `/privacy`                                         | 200; PDPA notice, linked from footer + sitemap                    |
| Quote form                                          | 200 with reference; 422 on invalid input; success screen          |
| Lighthouse (mobile)                                 | Performance/Accessibility/SEO in the green                        |

> Note: `/api/quote` uses a best-effort in-memory rate limit suited to
> serverless; the honeypot is the primary bot defence.

### `npm run qa:all`

One command for the whole suite: it builds nothing, starts `next start` on
:3310, waits for the server, runs the 23 gates cheapest-first, prints a table and
kills the server it started. It exits non-zero on the first failure — the gates
that could not fail (`crawl`, `seo`) were changed to do so, because a report
nobody reads is how `/blog/topic/repair` shipped a 404 in three languages.

`.github/workflows/qa.yml` runs the identical command on every push and pull
request, after `npm run typecheck`, `npm run lint` and `npm run build`. A green
run in CI and a green run on a laptop now mean the same thing.

### Calculators

Ten live tools, each in three languages, each built from `lib/pricing` so no
figure is typed in a component: BTU, HP, electricity cost, inverter savings,
installation estimator, servicing estimator, repair-vs-replacement,
troubleshooting assistant, gas top-up estimator and the multi-room planner. The
registry is `lib/tools/registry.ts`; adding a tool is an entry, a component and
a copy block, and the directory, sitemap, breadcrumbs and hreflang follow.

### Capacity and coverage hubs

`/aircond-installation-price` lists every published installation band and links
into the eight capacity pages that price each band in full; `/aircond-service-near-me`
is the coverage hub, grouping all 91 area pages by state. Both are three-locale
pages under the `[...slug]` router, with copy in `lib/content/install-capacity.ts`
and `lib/content/near-me.ts`. Prices come from `publicRows`; the area list comes
from `groupedAreas()`, so neither can drift from its source.

### `GET /api/ready`

The deployment's own answer to "are the keys set here?". `200` when
`RESEND_API_KEY` and `QUOTE_NOTIFY_EMAIL` are both present, `503` otherwise, with
booleans for `emailDelivery`, `verifiedSender`, `analytics` and `indexNow`, the
canonical host and the deployed commit. No value is echoed, and `/api/*` is
already `no-store` + `noindex`. Open it after setting variables in Vercel and
after every deploy that changes them.

### Google Search Console verification

`docs/search-console.md` has the full sequence, including what to type in the
property box and which of the two property types to pick. In short: the site
already renders a Google verification tag **only** when
`NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` is set, so the HTML-tag route needs no code
change — set the variable in Vercel and redeploy. A Domain property verified by
DNS never asks the site for anything.

### `npm run preflight`

The 23 `.qa/*.mjs` gates answer *is the site correct?*. `npm run preflight` answers
a different question — *is this deployment ready to go live?* — and reads nothing
but the filesystem and the environment, so it runs before a build:

| Area | What it catches |
| --- | --- |
| Lead capture | `RESEND_API_KEY` / `QUOTE_NOTIFY_EMAIL` missing: the quote form returns a reference and the request goes nowhere |
| Search engines | Unset verification tags and `INDEXNOW_SECRET` |
| Measurement | No `NEXT_PUBLIC_GA_ID`, so quote volume cannot be attributed to a page |
| Canonical URL | Non-`https`, a trailing slash, or a `*.vercel.app` host in `NEXT_PUBLIC_SITE_URL` |
| Price list | Row count disagreeing with `meta.importedRows`, or a `retrieved` date older than 180 days |
| Post index | A post file on disk that `lib/content/posts/index.ts` does not import — the exact drift `npm run posts` exists to prevent |
| Hero images | A post referencing `/blog/…jpg` that is not in `public/`, or one over 400 KB |
| QA gates | Counts wired gates, and lists the ad-hoc audits that are run by hand |

`FAIL` exits 1 (a working page that quietly does nothing); `WARN` items are
decisions for the owner and do not fail the script. Nothing is written and no
request is made.

---

## Design & architecture notes

- **Design tokens** live in `app/globals.css` using Tailwind v4's `@theme`.
  Shadcn-compatible names (`--primary`, `--muted`, `--border`, `--ring`, …)
  plus three ramps sampled from the logo artwork — `brand` (the azure blues),
  `ink` (its navy shadows) and `cyan` (the swoosh highlight). `amber` is kept
  for hazard copy only; `npm run qa:contrast` fails the build if any pair
  drops below WCAG AA.
- **Custom utilities**: `container-page`, `text-gradient`, `bg-grid`,
  `no-scrollbar`. Animation keyframes (`accordion-*`, `sheet`, `marquee`) are
  defined alongside the tokens.
- **Components** are server components by default; only the header, mobile
  nav sheet, accordion, quote form, floating WhatsApp and scroll-reveal are
  client-side.
- **Images** use `next/image` with AVIF/WebP, correct `sizes`, and priority on
  the hero. Only three photographs are used across the site to keep payloads
  small; LCP on the home page is the hero image plus two preloaded fonts.
- **Accessibility**: semantic landmarks, one `<h1>` per page, skip link,
  visible focus rings, `aria-label`s on icon-only controls, keyboard-usable
  Radix accordion/sheet, and `prefers-reduced-motion` handling.
- **SEO**: per-page canonical + OG/Twitter via `lib/seo.ts`, sitemap, robots,
  manifest, and schema.org graph injected server-side.
- **Internal linking**: the link graph is generated, not written by hand.
  `lib/seo/related.ts` derives service → area → brand → premises links from
  content that already exists, `lib/seo/anchors.ts` picks a stable, natural
  anchor per target per language, and `components/seo/related-links.tsx` /
  `see-also.tsx` render them. `npm run qa:links` (needs `npm start` on :3310)
  fails if any sitemap URL has no inbound link, fewer than two contextual
  inbound links, or a "click here" anchor. `npm run qa:quality` scores every
  page out of 100 (`lib/seo/quality-rubric.json`) and fails on hard blockers —
  noindex, duplicate titles, missing hreflang, English leaking into `/ms/`, a
  price that is not on the owner's sheet — regardless of the score. The
  reasoning and thresholds are in
  [docs/seo/enterprise-seo-architecture-2026-11-30.md](docs/seo/enterprise-seo-architecture-2026-11-30.md),
  [docs/seo/internal-linking-p0.md](docs/seo/internal-linking-p0.md) and
  [docs/seo/quality-engine.md](docs/seo/quality-engine.md).
- **Answer surface (AEO)**: `/llms.txt` (prices), `/llms-full.txt` (the whole
  English site in one file), `/aeo-faq.txt` (2,639 questions with the page that
  answers each), `/site-summary.json` (identity and inventory as JSON),
  `/openapi.json` + `/.well-known/ai-plugin.json` (the one public API, search,
  described honestly). All generated from the same content registries the pages
  render; `npm run qa:aeo` checks every cited URL against the sitemap and every
  `RM` figure against the price dataset.
- **IndexNow**: `npm run indexnow` pushes the sitemap to Bing, Yandex, Seznam
  and Naver after a deploy, in 10,000-URL batches (`--dry`, `--limit`, `--only`
  for a subset). The key file lives in `public/`; `POST /api/indexnow` does the
  same from inside the deployment when `INDEXNOW_SECRET` is set. See
  [docs/seo/aeo-indexnow.md](docs/seo/aeo-indexnow.md).
- **Area × service (Wave 1)**: 91 published areas × 3 anchor services = 273
  topics at `/service-areas/<area>/chemical-wash` (localised leaf per language).
  Each page is assembled from that area's own intro, local faults and access
  rules plus the service's approved price rows — not a template with the town
  name swapped. `lib/content/area-services.ts`; see
  [docs/seo/wave-1-area-service.md](docs/seo/wave-1-area-service.md).
- **Brand × error codes (Wave 1)**: 4 brands × 3 languages at
  `/brands/<brand>/error-codes` (`/ms/jenama/<brand>/kod-ralat`). Each page is the
  code list that brand's own documentation publishes, with what the list says and
  the first thing to check — plus a visible disclaimer that a code says where
  diagnosis starts, not which part failed. Acson publishes two generations, so
  it gets two labelled tables rather than one blended one.
  `lib/content/brand-error-codes.ts`; source ledger and verification status in
  [docs/seo/brand-error-codes.md](docs/seo/brand-error-codes.md).
- **Brand × service (Wave 1)**: 21 brands × 3 anchor services × 3 languages at
  `/brands/<brand>/chemical-wash` (`/ms/jenama/<brand>/cuci-kimia`). The price is
  the same for every badge, so each page is built from what actually differs: the
  brand's own failure modes and parts reality, plus a paragraph written for that
  brand × service pair (coil coating, drain-pump well, flare work). A brand gets
  these pages only once all three notes exist, so nothing ships as shared text.
  `lib/content/brand-services.ts` + `brand-service-notes-a/-b.ts`; see
  [docs/seo/brand-services.md](docs/seo/brand-services.md).
- **Brand × area (Wave 1)**: 21 brands × 3–4 areas each = 67 topics at
  `/service-areas/<area>/<brand>` (`/ms/kawasan/puchong/acson`). The mapping is
  editorial — which brand's population actually lives in that area — not a
  Cartesian product; each page carries a paragraph on that brand's stock in the
  valley, the area's own faults and access rules, and the single approved price
  table. `lib/content/brand-areas.ts`; see
  [docs/seo/brand-area.md](docs/seo/brand-area.md).
- **Sub-locations (Wave 1)**: 54 named places inside 33 areas at
  `/<areas-prefix>/<area>/<place-slug>` — Taman Connaught, Bandar Puteri, The
  Waterfront. A place is published **only if our own area content names it**: the
  page quotes that line as evidence, then adds the one paragraph written for the
  place and the area's own faults and access rules.
  `lib/content/sub-locations.ts` + `sub-locations-a/-b.ts`; see
  [docs/seo/sub-locations.md](docs/seo/sub-locations.md).
- **Installation variants (Wave 2)**: 24 URLs at
  `/<installation-route>/<variant-leaf>` — long pipe runs, high walls, condo
  ledges, shop-lot cassettes, concealed ducting, second-hand units, replacements
  and relocations. Each page uses only the approved rows it needs (or none, where
  the rate card has no row) and says what it never covers.
  `lib/content/installation-variants.ts`; see
  [docs/seo/installation-variants.md](docs/seo/installation-variants.md).
- **HP × service (Wave 2, consolidated)**: instead of 18 competing URLs, every
  capacity page carries three anchored job sections — `#chemical-wash`,
  `#chemical-overhaul`, `#installation` — each with that band's own approved row
  and its own "never covers" line. The unit × service pages deep-link into them.
  `lib/content/hp-service-anchors.ts`; see
  [docs/seo/hp-service-anchors.md](docs/seo/hp-service-anchors.md).
- **Problems (Wave 3)**: 13 → **34 fault pages** — gas leaks, the outdoor unit
  that will not run, a fan that will not spin, blinking codes, drain pumps,
  mould, short cycling, wrong refrigerant and the rest — each with ranked
  causes, safe self-checks, the measurements a technician takes, the
  repair-versus-replace arithmetic and a safety block where the fault can hurt
  someone. `lib/content/problems-d/-e/-f.ts`; see
  [docs/seo/problems.md](docs/seo/problems.md).
- **Comparisons (Wave 4)**: 10 → **30 two-option posts**, each with a
  named differentiator the reader can check themselves (the nameplate, the
  ceiling type, the tenancy), a decision table, published price rows only and
  five FAQs. Brand pages now link the comparison that names them, so the posts
  are reachable from the selling pages instead of only from `/blog`.
  `docs/seo/comparisons.md` records the rule, the thirty live pairs, the six that
  closed the wave, the window-unit comparison that was refused on scope, the five
  ideas dropped as duplicates and the ducted comparison that was withdrawn.
- **Seasonal cluster (Wave 5)**: 0 → **8 seasonal guides, 24 URLs** — the monsoon
  (Nov–Mar), Chinese New Year, Hari Raya, Deepavali, December's bill, the hot dry
  weeks, the school term and haze season. Each answers one window's question with
  its own symptom table, five FAQs per locale and published price rows only, and
  says plainly what it will not do to hit a date. Dates are verified, not
  assumed: CNY 2027 on 6–7 February with the replacement holiday on the 8th
  (Johor on the 9th), Hari Raya expected on 10 March after the sighting on the
  8th, Deepavali on 28 October.
  [docs/seo/seasonal-cluster.md](docs/seo/seasonal-cluster.md) records the eight
  windows, the date sources, the prices used and the internal-linking changes.
- **Price guides (Wave 6)**: six pricing posts → **eighteen URLs**, each starting
  from a decision the reader is already trying to make — the cassette tray, the
  cause of a full drain tray, the failing part, the extras on an invoice, three
  competing quotations, or a service being put off — and answering it with rows
  that are already published before handing over to the selling page. No new
  numbers, no second canonical and no competing
  `/pricing/*` family: a page whose only content is a rate card competes with
  `/services/*` for the same query, and the area price block stays at ten areas
  because the same table behind 91 headings is filler. The extras guide is also
  where the negatives are written down — no travel surcharge, no admin fee, no
  seasonal premium.
  [docs/seo/pricing-depth.md](docs/seo/pricing-depth.md) records the three
  shapes the owner chose between, the two that were rejected and why, the seven
  live guides with the rows each one uses, the six candidates dropped as
  duplicates of arguments the site already makes or as work we do not take, and
  the boundary drawn against the eight pricing posts that already existed. The
  last of the seven is the cabinet: RM 350 to service and RM 400 to wash for a
  3.0–5.0 HP floor-stander, and why the type and not the horsepower is the
  reason.
- **Evergreen guides (Wave 7)**: 117 → **150 posts**, which is the target the
  architecture calls for. The four that opened it are the first pages on the
  site about **the mechanism and the installation** rather than a symptom: how
  the loop works and why the outdoor half is half the machine, the nitrogen and
  vacuum steps nobody photographs on installation day, why a west-facing room
  never cools at 3pm, and what salt air does to an outdoor unit on the Klang
  coast. Each teaches a check the reader can run — the 8–10 °C drop, a gauge
  that holds, two readings in one day, white powder on a fin. Then the room
  itself: grease in a kitchen unit, dry mode against Malaysian humidity, a
  wardrobe blocking the return, and water on the pipe rather than in the drain.
  Then the controls and the building: sleep mode against the timer, what a
  lightning strike kills, roof heat in an upstairs room, and a bedroom sealed
  with a towel under the door. Then the cadences and the instrument: a unit
  left in an empty flat, a home with animals, the plate on the side of the
  machine, the ceiling fan against the machine, the thermometer on the wall
  in a house with an older parent, the fall in the drain, the gap under the
  door, and the three different things people mean by "it never stops". Then
  the machine's own instruments: what the sensor is measuring when the room is
  still warm, how often it should be allowed to cycle, where the head belongs,
  whether the remote is even speaking, what a smart plug can and cannot do,
  what to have ready before a visit, and what to check before paying for a
  secondhand unit. Then the last six: what a split can hold against an open
  shopfront, who switches the office air-cond off, what an inverter is doing at
  3am, the one-page record that makes every repair cheaper, the wall somebody
  built through the room, and the hatch above a cassette.
  [docs/seo/guide-programme.md](docs/seo/guide-programme.md) records the target,
  the five rules every guide obeys, and every batch with the check each one
  teaches. The programme is complete: **150 posts**, 2,592 URLs.
- **Thin-page sweep**: every content family clears the locale word floor
  (EN 700 / MS 600 / ZH 900 CJK) — HP single pages, sub-locations, brand × area,
  the area hub, the blog topic hubs, about, contact, the paged archive and, since
  the privacy notice, terms and cookie policy were rewritten from
  `lib/content/legal.ts`, the nine legal URLs too. **Zero thin pages remain.**
  Before-and-after measurements and the template-level causes are in
  [docs/seo/thin-pages.md](docs/seo/thin-pages.md).

## Search and the aircon assistant

The hero carries one universal field: services, faults, prices, calculators,
brands and guides, in English, Bahasa Malaysia and Simplified Chinese — with
autocomplete, recent searches, and a `/` shortcut. Results render at
`/search?q=…` (noindex, follow) grouped by intent, with a short answer built
from the page that matched, published starting rates, the page's own safety
notice, and a conversion row. The assistant answers follow-up questions from the
same index and keeps the thread in `sessionStorage`.

Everything runs on the site's own content with no API key. The optional model
layer is off by default, bounded by a monthly request budget, and falls back to
the deterministic answer on any failure. Costs, guardrails and the file map are
in [docs/search-assistant.md](docs/search-assistant.md).

Regression suites:

```bash
node .qa/search.mjs     # 38 ranking / assistant assertions, three languages
node .qa/audit-full.mjs # SEO + content audit
node .qa/a11y.mjs       # accessibility, now including /search
```

## License

Private — © Al Fazal Air Care. Fonts are used under the SIL Open Font License
(see `site/fonts/*.txt`).
