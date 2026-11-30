# Phase 6 — QA report

**Scope:** link integrity, technical SEO, structured data, accessibility, performance.
**Method:** automated crawls against a production build (`next build && next start`), all
177 sitemap URLs, results reproducible with the scripts in `.qa/`.

Run it again at any time:

```bash
npm run build && npx next start -p 3310   # in one shell
node .qa/crawl.mjs                        # links
node .qa/seo.mjs                          # titles, descriptions, canonicals, hreflang
node .qa/a11y.mjs                         # accessibility
node .qa/schema.mjs                       # JSON-LD
node .qa/perf.mjs                         # payload + image optimisation
```

**Date:** 30 November 2026 · **Commit at audit start:** `69815fd`

---

## 1. Result summary

| Area | Before | After | Status |
| --- | --- | --- | --- |
| Broken internal links | 0 | 0 | ✅ |
| Orphan pages | 0 | 0 | ✅ |
| SEO metadata issues | **136** | **0** | ✅ fixed |
| Duplicate titles / descriptions | 3 descriptions | 0 | ✅ fixed |
| Accessibility issues | 7 | 0 | ✅ fixed |
| JSON-LD `@id` collisions | 4 | 0 | ✅ fixed |
| Schema violations | 1 | 0 | ✅ fixed |
| Pages audited | — | 177 | — |

---

## 2. Bugs found and fixed

### 2.1 Blog posts all had the wrong canonical — **serious**

Every article's canonical pointed at `/blog` instead of the article itself:

```
/blog/chemical-wash-vs-overhaul → canonical https://…/blog      ← wrong
```

Nine pages across three languages were telling Google "I am a duplicate of the blog
index". Left alone, Google would have dropped all three articles from the index and
the content work would have been wasted.

**Fix:** article metadata now passes `pathOverride` + `slugOverride` so the canonical
is self-referencing and hreflang is built from the shared slug
(`app/(site)/[locale]/[...slug]/page.tsx`).

### 2.2 FAQPage schema used one shared `@id` across 69 pages — **serious**

`getFaqSchema()` defaulted to `#home-faq`, so every service page, problem page and the
home page claimed the *same* schema entity:

```
https://www.alfazalaircare.com/#home-faq   claimed by 20+ pages
```

**Fix:** the function now takes the page's own path and emits
`<page-path>/#faq`. Result: **69 distinct FAQPage IDs, 0 collisions.** The three home
pages were still colliding after the first fix because `/`, `/ms` and `/zh` all passed
`"/"` — corrected to use the locale's real home path.

### 2.3 The 404 page was Next's unstyled default — **serious**

`app/(global)/not-found.tsx` was never reached. With multiple root layouts, a 404
raised outside a route group does not inherit a group's not-found file, so the site
served an untranslated, unstyled page with no `<html lang>`, no skip link, no `<main>`
and no navigation.

**Fix:** the trilingual 404 body moved to `components/pages/not-found-page.tsx`, with
`app/not-found.tsx` supplying the document shell, correct `lang`, skip link, `<main>`
landmark and `noindex`. Both entry points now render identical markup.

### 2.4 Skipped heading level on the FAQ page

The accordion wraps each question in `<h3>`, so `<h1>` was followed directly by `<h3>`
— a skipped level for screen readers and a Lighthouse failure.

**Fix:** added a visible `<h2>` above the accordion in all three languages.

### 2.5 Meta descriptions were never the right length

Three separate problems:

- **Chinese pages** shipped 30–55 **character** descriptions. CJK characters are about
  twice as wide as Latin ones, so comparing `string.length` across scripts is
  meaningless — a 48-character Chinese description is a *full* SERP line.
- **English home page and its siblings** shipped 196–203 character descriptions that
  Google truncated.
- **The three legal pages** shared one identical description, so they competed with
  each other.

**Fix:** new `lib/i18n/description.ts` measures SERP width in units where a CJK
character counts as 2. `serpDescription()` trims to 156 units on a sentence boundary
and extends short text with a per-locale fallback, so nothing ships a six-word
description. Legal pages got three distinct descriptions.

### 2.6 35 titles were too long once the brand was appended

The layout template appends `| ALFAZAL AIR CARE` (18 characters). Headlines written
for the page body pushed the brand past Google's cut, so the SERP showed
`Penyelenggaraan berjadual supaya unit tidak rosak pada masa…` with no brand at all.

**Fix:** `serpTitle()` trims the *headline* to keep the brand visible, cutting on a
clause boundary (colon, dash, comma) before falling back to a word, and measures CJK
width correctly.

---

## 3. Link integrity

| Metric | Result |
| --- | --- |
| Sitemap URLs | 177 |
| HTML pages crawled | 177 |
| Distinct link targets probed | 185 |
| HTTP errors while crawling | 0 |
| **Broken internal links** | **0** |
| **Orphan pages** (in sitemap, no inbound link) | **0** |

Every page in the sitemap is reachable from internal links, and every internal link
resolves. No page is reachable only from the sitemap.

### Redirect behaviour

| Request | Result |
| --- | --- |
| `/en` | 308 → `/` |
| `/en/services` | 308 → `/services` |
| `/en/service-areas/bangsar` | 308 → `/service-areas/bangsar` |
| `/ms/` | 308 → `/ms` |
| `/services/` | 308 → `/services` |
| `/EN`, `/Services` | 404 (correct — URLs are case-sensitive) |

All 308s preserve the locale translation rather than dumping the visitor on the home
page.

---

## 4. Technical SEO

Audited across all 177 pages:

| Check | Result |
| --- | --- |
| `<title>` present, correct width, unique | 177 / 177 |
| Meta description present, correct width | 177 / 177 |
| Self-referencing canonical | 177 / 177 |
| `html lang` matches locale | 177 / 177 |
| Exactly one `<h1>` | 177 / 177 |
| hreflang set complete (`en-MY`, `ms-MY`, `zh-Hans-MY`, `x-default`) | 177 / 177 |
| `og:image` present | 177 / 177 |
| `<img>` without `alt` | 0 |
| `noindex` on a public page | 0 |
| Duplicate titles | 0 |
| Duplicate descriptions | 0 |

The layout emits a small number of `<title>` tags per page (Next renders one in the
server HTML and one in the RSC payload); this is Next's normal streaming behaviour and
is collapsed by the client. It is not treated as a duplicate.

---

## 5. Structured data

| Node type | Count |
| --- | --- |
| Organization | 177 |
| WebSite | 177 |
| HVACBusiness | 177 |
| BreadcrumbList | 75 |
| FAQPage | 69 |
| Service | 27 |
| Article | 9 |

- **69 distinct FAQPage `@id`s, 0 collisions.**
- **No `AggregateRating` or `Review` node anywhere.** The site has no genuine reviews,
  so publishing rating markup would be a manual-action risk. This is enforced by the
  audit script and fails the run if it ever appears.
- Every JSON-LD block parses.

---

## 6. Accessibility

Sample of 34 pages covering every template in all three languages, plus the 404:

| Check | Result |
| --- | --- |
| `<html lang>` present and correct | ✅ |
| Skip-to-content link | ✅ on every page |
| Exactly one `<main>` landmark | ✅ |
| Images have `alt` | ✅ |
| Links have an accessible name | ✅ |
| Unique `id` attributes | ✅ |
| No skipped heading levels | ✅ |
| Viewport meta | ✅ |
| 404 trilingual, branded and `noindex` | ✅ |

**Not covered by this automated pass:** colour contrast ratios, keyboard focus order,
and screen-reader announcements of the accordion and mobile menu. Those need a manual
pass with a browser, and are the next action item below.

---

## 7. Performance

Server render is not the bottleneck; these are static pages.

| Page | HTML | Scripts | CSS |
| --- | --- | --- | --- |
| Home `/` | 272 KB | 11 | 1 |
| Service detail | 157 KB | 12 | 1 |
| Problem detail | 154 KB | 12 | 1 |
| Area detail | 132 KB | 12 | 1 |
| Pricing | 120 KB | 12 | 1 |

The home page HTML is larger because it carries the full nine-section layout plus the
RSC payload. It is compressed by the CDN on the wire; the figures above are
uncompressed.

### Image delivery

Source images are 140–290 KB. The Next optimiser serves them at the right size:

| Width | Delivered |
| --- | --- |
| 384 px | 14.1 KB |
| 640 px | 34.7 KB |
| 828 px | 52.7 KB |
| 1080 px | 81.2 KB |
| 1920 px | 121.7 KB |

The hero image is preloaded via `<link rel="preload" as="image" imageSrcSet=…>`, which
is the strongest LCP signal available for a `next/image`. Because the hero `<video>`
layer uses `preload="none"`, the still is always the LCP element and the video cannot
delay it.

---

## 8. What was deliberately NOT done

1. **No Lighthouse run.** It needs a headless Chrome instance which this environment
   does not have. The checks Lighthouse would flag for SEO and accessibility are
   covered above at the HTML level. Field Core Web Vitals need real traffic and should
   be read from Search Console after launch.
2. **No colour-contrast or manual keyboard audit.** Automated HTML checks cannot catch
   a 3.9:1 contrast ratio or a focus trap in the mobile menu.
3. **No content audit against search intent.** That is a Phase 8 activity driven by
   Search Console queries, not something to guess at now.

---

## 9. Action items

### Before launch

| # | Item | Owner |
| --- | --- | --- |
| 1 | Replace placeholder phone `+60 12-345 6789` in `lib/site.ts` | Owner |
| 2 | Approve final prices, then remove the "preview" notice | Owner |
| 3 | Supply verified address for the `HVACBusiness` schema | Owner |

### Phase 6 follow-up (needs a browser)

| # | Item |
| --- | --- |
| 4 | Manual keyboard pass: tab order, focus visibility, mobile menu trap |
| 5 | Contrast check on the muted-body text (`ink-500`/`ink-600` on white) |
| 6 | Screen-reader pass on the accordion and the quote form |

### After launch (Phase 8)

| # | Item |
| --- | --- |
| 7 | Search Console: confirm all 177 URLs indexed, watch for coverage errors |
| 8 | Core Web Vitals field data — act on LCP/INP once there is traffic |
| 9 | Review Search Console queries to decide the next batch of area pages |

---

## 10. Regressions to watch

The audit scripts exist so these cannot come back silently. Wire them into CI when a
pipeline is added:

- Any new page must pass `crawl`, `seo`, `a11y` and `schema`.
- `schema.mjs` fails if `AggregateRating` or `Review` ever appears — that is the guard
  against fabricated social proof being added by mistake.
- `seo.mjs` measures CJK width, so a short Chinese description is caught rather than
  passing because its `string.length` looks fine.
