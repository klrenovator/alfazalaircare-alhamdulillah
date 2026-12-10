# Phase 2 — SEO & Site Architecture Blueprint

**Project:** ALFAZAL AIR CARE (`alfazalaircare.com`)
**Version:** 2.0 · 30 November 2026
**Depends on:** `docs/phase-1-discovery-research.md`

---

## 1. Principles

1. **One page, one primary intent.** No page competes with another for the same query.
2. **Language is a dimension, not a section.** EN at `/`, MS at `/ms/`, ZH at `/zh/`. Every URL exists in all three languages with an exact mirror.
3. **Depth over volume.** 60 strong pages beat 200 thin ones. No page ships unless it has ≥ 400 words of genuine value, a distinct H1 and at least one proof element.
4. **Every page converts.** WhatsApp deep-link + click-to-call + form, all in the page's language, with the page context pre-filled.
5. **Machine-readable first.** Structured data on every template; clean semantic HTML; no content hidden behind interaction for crawlers.

---

## 2. Market position (from Phase 1)

> **The only fully trilingual aircond specialist in the Klang Valley — transparent about what is included, honest about what a repair is worth, and fast on WhatsApp.**

Supporting pillars:
- Publish *what is included* beside every price.
- **Leak-first gas policy**: find the leak before selling gas.
- Honest diagnostics, including "replace, don't repair" advice.
- Every claim verifiable; nothing invented.

---

## 3. Brand & design direction (Phase 3 executes)

Design/theme/colour changes are explicitly approved by the owner.

| Token | Direction |
| --- | --- |
| Feeling | Premium, calm, technical — "the engineer you trust", not "the cheapest van" |
| Colour | Deep navy ink base (already in place), a cold azure primary that reads "cooling", warm amber as the single attention accent. **Avoid** the red/blue "plumber" cliché. |
| Type | Strong display sans for headlines, humanist sans for body, generous 1.65 line-height |
| Imagery | Real job photography when supplied; illustrative renders labelled *illustrative* until then |
| Motion | Subtle reveal-on-scroll only; respect `prefers-reduced-motion` |
| Density | Editorial spacing, large touch targets (≥ 44 px), no carousels for primary content |
| Trust surfaces | Warranty band, "what's included" lists, before/after evidence, response-time promise, named technician bios (once supplied) |

---

## 4. URL architecture — trilingual mirror

### 4.1 Language strategy

| Language | Prefix | `html lang` | OG locale | Hreflang | Default? |
| --- | --- | --- | --- | --- | --- |
| English | *(none)* `/` | `en-MY` | `en_MY` | `en-MY` | ✅ `x-default` |
| Bahasa Malaysia | `/ms/` | `ms-MY` | `ms_MY` | `ms-MY` | |
| Simplified Chinese | `/zh/` | `zh-Hans-MY` | `zh_MY` | `zh-Hans-MY` | |

Rationale: English keeps its existing equity at the root (no migration risk); `x-default` points to English.

### 4.2 Slug policy — **decision required**

Two options for non-English slugs:

**Option A — Localised slugs** (e.g. `/ms/servis/cuci-kimia`, `/zh/服务/清洗`)
- Pro: slight CTR/keyword-match benefit in local SERPs; feels native.
- Con: percent-encoding for Chinese characters; harder to maintain; broken links if transliterated; analytics/UTM readability suffers; risk of duplicate-slug drift between languages.
- Chinese-character slugs appear in SERPs but Google handles both fine; the benefit is marginal and speculative.

**Option B — Localised *word* slugs in Latin script for MS; transliterated/pinyin-free Chinese directories** (e.g. `/ms/servis/cuci-kimia`, `/zh/services/chemical-wash`)
- Pro: readable, stable, zero encoding issues, trivial to maintain, easy to map 1:1.
- Con: the Chinese URL does not contain Chinese keywords (irrelevant — Google ranks on page content, not URL script).

**Recommendation: Option B**, with fully localised Malay words (they are Latin-script and add genuine relevance) and **stable English service slugs under `/zh/`**. Offer Option A for Chinese only if the owner insists; it is not worth the maintenance risk.

> **[REQUIRES OWNER CONFIRMATION]** — proceeding with Option B unless told otherwise.

### 4.3 Full URL map

| Page | EN | MS | ZH |
| --- | --- | --- | --- |
| Home | `/` | `/ms` | `/zh` |
| About | `/about` | `/ms/tentang-kami` | `/zh/about` |
| Services index | `/services` | `/ms/servis` | `/zh/services` |
| Installation | `/services/installation` | `/ms/servis/pemasangan` | `/zh/services/installation` |
| Servicing | `/services/servicing` | `/ms/servis/servis-biasa` | `/zh/services/servicing` |
| Chemical wash | `/services/chemical-wash` | `/ms/servis/cuci-kimia` | `/zh/services/chemical-wash` |
| Chemical overhaul | `/services/chemical-overhaul` | `/ms/servis/overhaul-kimia` | `/zh/services/chemical-overhaul` |
| Repair | `/services/repair` | `/ms/servis/pembaikan` | `/zh/services/repair` |
| Gas top-up | `/services/gas-top-up` | `/ms/servis/tambah-gas` | `/zh/services/gas-top-up` |
| Maintenance plan | `/services/maintenance` | `/ms/servis/penyelenggaraan` | `/zh/services/maintenance` |
| Residential | `/services/residential` | `/ms/servis/kediaman` | `/zh/services/residential` |
| Commercial | `/services/commercial` | `/ms/servis/komersial` | `/zh/services/commercial` |
| Problems index | `/problems` | `/ms/masalah` | `/zh/problems` |
| Not cooling | `/problems/not-cooling` | `/ms/masalah/tidak-sejuk` | `/zh/problems/not-cooling` |
| Water leaking | `/problems/water-leaking` | `/ms/masalah/bocor-air` | `/zh/problems/water-leaking` |
| Not turning on | `/problems/not-turning-on` | `/ms/masalah/tidak-hidup` | `/zh/problems/not-turning-on` |
| Noisy | `/problems/noisy` | `/ms/masalah/bising` | `/zh/problems/noisy` |
| Bad smell | `/problems/bad-smell` | `/ms/masalah/bau` | `/zh/problems/bad-smell` |
| Freezing / ice | `/problems/freezing` | `/ms/masalah/berais` | `/zh/problems/freezing` |
| Weak airflow | `/problems/weak-airflow` | `/ms/masalah/angin-lemah` | `/zh/problems/weak-airflow` |
| Compressor fault | `/problems/compressor` | `/ms/masalah/kompressor` | `/zh/problems/compressor` |
| PCB fault | `/problems/pcb` | `/ms/masalah/pcb` | `/zh/problems/pcb` |
| Remote not working | `/problems/remote` | `/ms/masalah/alat-kawalan` | `/zh/problems/remote` |
| Switching off by itself | `/problems/switching-off` | `/ms/masalah/terpadam` | `/zh/problems/switching-off` |
| Tripping electricity | `/problems/tripping` | `/ms/masalah/trip-elektrik` | `/zh/problems/tripping` |
| Pricing | `/pricing` | `/ms/harga` | `/zh/pricing` |
| Service areas | `/service-areas` | `/ms/kawasan` | `/zh/service-areas` |
| Location pages | `/service-areas/<area>` | `/ms/kawasan/<area>` | `/zh/service-areas/<area>` |
| Blog index | `/blog` | `/ms/blog` | `/zh/blog` |
| Blog category | `/blog/category/<cat>` | `/ms/blog/kategori/<cat>` | `/zh/blog/category/<cat>` |
| Blog post | `/blog/<slug>` | `/ms/blog/<slug>` | `/zh/blog/<slug>` |
| Contact | `/contact` | `/ms/hubungi` | `/zh/contact` |
| FAQ | `/faq` | `/ms/soalan-lazim` | `/zh/faq` |
| Privacy | `/privacy` | `/ms/dasar-privasi` | `/zh/privacy` |
| Terms | `/terms` | `/ms/terma` | `/zh/terms` |
| Cookies | `/cookies` | `/ms/kuki` | `/zh/cookies` |
| 404 | `/not-found` | `/ms/not-found` | `/zh/not-found` |

**Blog post slugs stay in English across languages** (same slug policy as services) so a post has one stable identifier; the *content* is fully translated.

### 4.4 Location pages — only for confirmed service coverage

Candidates (from the brief): Kuala Lumpur, Mont Kiara, Bangsar, Cheras, Setapak, Kepong, Wangsa Maju, Ampang, Petaling Jaya, Shah Alam, Subang Jaya, Puchong, Klang, Batu Caves, Selayang.

**Rule:** a location page ships only after the owner confirms coverage **[REQUIRES CONFIRMATION]**. Until then `/service-areas` lists them as *areas we cover*, without generating a door-way page for each. Each published page must contain ≥ 400 words of area-specific substance (building stock, common unit faults in that area, access/parking constraints, travel time).

---

## 5. Page briefs (template by template)

Every brief defines: **primary keyword · secondary keywords · intent · word count floor · required proof · internal links out · conversion element**.

### 5.1 Home (`/`, `/ms`, `/zh`)
- Primary: `aircond service KL` / `servis aircond KL` / `吉隆坡空调服务`
- Secondary: `aircond servicing Selangor`, `chemical wash`, `aircond installation KL`
- Floor: 900 words (EN), equivalent depth in MS/ZH
- Must contain: hero with proof line, service grid (9), "what's included" strip, problems quick-nav, area strip, trust/review block (only if real), process, price teaser → `/pricing`, FAQ (8), final CTA band
- Conversion: WhatsApp hero CTA + call + inline quote form above the fold on desktop

### 5.2 Service page (×9)
- Primary: `<service> <city>`; Secondary: `<service> price`, `best <service> KL`
- Floor: 800 words
- Sections: what it is → what's included → when you need it → how we do it (steps) → what it costs (link to `/pricing`, state the *from* price only if approved) → FAQs (5) → related problems → CTA
- Unique element: an "includes vs excludes" table.

### 5.3 Problem page (×12)
- Primary: `aircond <symptom>`
- Floor: 700 words
- Sections: symptom in plain language → 5–7 causes ranked by likelihood → self-checks the customer can do safely (≤ 3) → what our technician tests → typical cost band (approved ranges only) → repair vs replace decision → prevention → FAQs (3) → CTA
- Must include a **safety callout** where relevant (electrical, refrigerant, water near wiring).

### 5.4 Location page (×≤15)
- Primary: `aircond service <area>`
- Floor: 600 words of genuinely local content
- Sections: coverage statement + response time → building/unit types common in the area → common faults we see there → services offered → nearby areas → reviews (if real) → CTA

### 5.5 Pricing (`/pricing`)
- Primary: `aircond service price list Malaysia` / `harga servis aircond`
- Must show: full table with unit type × HP × service, what's included per line, **every condition that changes the price**, volume discounts, contract pricing, diagnostic-fee policy
- Must state: "Final quote confirmed after on-site inspection — no work starts without your approval."
- **Blocked until prices are approved.**

### 5.6 Blog
- Categories: `guides`, `costs`, `maintenance`, `commercial`, `troubleshooting`
- Every post: 1 primary + 2 secondary keywords, ≥ 1,200 words, ≥ 4 internal links, a data table or checklist, author byline (once supplied), FAQ block with schema where eligible
- Launch set (6 posts): BTU/HP sizing · chemical wash vs overhaul · R22/R410A/R32 · electricity cost of a dirty unit · maintenance schedule · commercial AMC.

### 5.7 FAQ / About / Contact / Legal
- FAQ: grouped, accordion + `FAQPage` schema on the eligible subset
- About: real story, team, credentials *only if verified*, service philosophy
- Contact: form + WhatsApp + call + hours + coverage; no fake map pin until the address is confirmed
- Legal: PDPA-compliant privacy, terms, cookie policy — mirrored in all languages

---

## 6. Metadata & structured data architecture

### 6.1 Metadata rules
- `<title>`: `{Primary keyword} | {Value prop} | ALFAZAL AIR CARE` — ≤ 60 chars where possible
- `<meta description>`: 140–160 chars, includes the CTA verb and the city
- Canonical: absolute, self-referencing, `www`
- `hreflang`: on **every** page, all three language variants + `x-default` → EN
- OG: per-language `og:locale` + `og:locale:alternate` for the other two
- `robots`: index,follow; `max-image-preview:large`

### 6.2 Schema graph
| Page type | Schema |
| --- | --- |
| All | `Organization`, `WebSite` (with `inLanguage`), `LocalBusiness`/`HVACBusiness` |
| Service pages | `Service` + `Offer` (only with approved prices) + `areaServed` |
| Problem pages | `FAQPage` + `HowTo` where genuinely step-based |
| Pricing | `Service` + `OfferCatalog` |
| Location pages | `LocalBusiness` with `areaServed` per area |
| Blog post | `Article`/`BlogPosting` + `BreadcrumbList` + author `Person` |
| FAQ page | `FAQPage` |
| All inner pages | `BreadcrumbList` |

**Rule:** no `AggregateRating` until real, verified reviews exist. No `Review` markup for sample data. Ever.

---

## 7. Internal linking model

```
Home
 ├─ Services index ─┬─ 9 service pages ─┬─ related problem pages
 │                  │                   └─ /pricing
 │                  └─ /pricing
 ├─ Problems index ── 12 problem pages ── matching service page + /pricing
 ├─ Service areas ─── ≤15 location pages ── 3 service pages each
 ├─ Blog ──────────── posts ── services, problems, pricing
 └─ Contact / FAQ / About
```

Rules:
- Every service page links to ≥ 2 problem pages and ≥ 1 location page.
- Every problem page links to exactly 1 primary service + `/pricing` + 1 related problem.
- Every blog post links to ≥ 1 service, ≥ 1 problem, `/pricing`.
- Location pages link to the 3 highest-value services + neighbouring areas.
- Anchor text is descriptive and in the page's language — never "click here".
- Max 3 clicks from home to any page.

---

## 8. Conversion architecture

| Element | Placement | Notes |
| --- | --- | --- |
| WhatsApp (primary) | Header, hero, every section end, floating button, mobile bar | Pre-filled message includes page context + language |
| Click-to-call | Header, mobile bar, contact page | `tel:` link |
| Quote form | Contact + inline on home/service pages | Name, phone, area, service, units, message; honeypot; PDPA consent |
| Response promise | Hero + trust bar | "Typical WhatsApp reply: within 15 minutes during working hours" |
| Price transparency | `/pricing` + service teasers | "What's included" beside every figure |
| Risk reversal | Near every CTA | Written quote before work; no work without approval |
| Exit-intent | ❌ not used | Feels spammy for this segment |

Per-language WhatsApp copy is mandatory — no English message from a Malay page.

---

## 9. Technical SEO requirements

- Static generation for all marketing pages; ISR only for blog if needed.
- `sitemap.xml` with `xhtml:link` alternate entries for all three languages.
- `robots.txt` allows all; blocks `/api/`.
- Self-hosted fonts, `font-display: swap`.
- Images: AVIF/WebP via `next/image`, explicit dimensions, descriptive alt text in the page language.
- Target CWV: LCP < 2.0 s, CLS < 0.05, INP < 150 ms on 4G mobile.
- No third-party scripts except Vercel Analytics + Speed Insights (consent-gated where
  required). GA4 exists only behind `NEXT_PUBLIC_GA_ID` and an explicit Accept, so today it
  is not loaded at all — see `docs/expansion/phase-9-measurement.md`.
- 301 map for any URL that changes during the restructure.

---

## 10. Measurement plan

| Metric | Tool | Baseline | Target |
| --- | --- | --- | --- |
| Indexed pages per language | GSC | 0 (no access) | 100% of published |
| Impressions / clicks per language | GSC | [REQUIRES ACCESS] | +MoM for 90 days |
| WhatsApp clicks | GA4 event `whatsapp_click` (with `language`, `page`) | — | Track from day 1 |
| Call clicks | GA4 `call_click` | — | Track from day 1 |
| Form submissions | GA4 `generate_lead` | — | Track from day 1 |
| CWV | PSI + GSC | — | All "Good" |
| Local pack visibility | GBP Insights | [REQUIRES ACCESS] | Rank in top 3 for 3 areas |

**Honesty rule:** no ranking, traffic or lead guarantees are made anywhere in this project.

---

## 11. Delivery plan mapped to the master brief

| Phase | Output | Status |
| --- | --- | --- |
| 1 Research | `docs/phase-1-discovery-research.md` | ✅ done |
| 2 Blueprint | this document | ✅ done |
| 3 Brand/design | design tokens + component polish | next |
| 4 Content | trilingual copy for every template | next |
| 5 Development | i18n routing + all page templates | next |
| 6 QA | link/SEO/a11y/perf audit | pending |
| 7 Launch | DNS, sitemap, GSC, redirects | pending |
| 8 Growth | 90-day content + CRO cadence | pending |

---

## 12. Decisions log

| # | Decision | Rationale |
| --- | --- | --- |
| D1 | English stays at root, `x-default` = EN | Preserves existing equity, avoids migration risk |
| D2 | Localised Malay slugs; English slugs under `/zh/` | Readability + zero encoding risk; no ranking downside |
| D3 | 9 service pages (adds servicing, chemical overhaul, residential, commercial vs current 6) | Matches brief; each has distinct intent |
| D4 | 12 problem pages, all published only with ≥ 700 words | Brief permits "only where substantive" |
| D5 | Location pages gated on owner confirmation | Prevents doorway pages |
| D6 | No `AggregateRating` until real reviews exist | Compliance + E-E-A-T |
| D7 | `/pricing` is the single price authority | Avoids cannibalisation |
| D8 | Blog slugs identical across languages | One stable identifier per post |
