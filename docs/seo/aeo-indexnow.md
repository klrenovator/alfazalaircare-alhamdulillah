# AEO surface and IndexNow — Phase P2

Zero new URLs. This phase publishes what the site already knows in the formats
retrieval systems and search engines read, and gives a deploy a way to say
"these URLs changed" without waiting for a crawl.

## What was published

| File | Size | What it is | Source |
| --- | --- | --- | --- |
| `/llms.txt` | ~20 KB | The price card. Unchanged in Phase P2 except for a section linking the five files below. | `lib/pricing` |
| `/llms-full.txt` | ~390 KB | The whole English site as one markdown document: 227 entries (9 services, 12 faults, 21 brands, 91 areas, 94 guides) with their summaries, inclusions and questions, the hub pages, and an index of all 305 English URLs. | `lib/seo/aeo.ts`, `app/sitemap.ts` |
| `/aeo-faq.txt` | ~770 KB | 2,639 questions with answers and the source page for each — 879 English, 880 Malay, 880 Chinese. Duplicates are collapsed to the first page that asks the question. | `lib/seo/aeo.ts` |
| `/site-summary.json` | ~19 KB | Identity, contact, coverage, hours, warranty, inventory counts, price categories and pointers to the other files. | `lib/site.ts`, `lib/seo/aeo.ts` |
| `/openapi.json` | 1.3 KB | The one public API: `GET /api/search`. Nothing else is public, and the document says so by listing nothing else. | `app/api/search/route.ts` |
| `/.well-known/ai-plugin.json` | 0.8 KB | Legacy plugin manifest, pointed at the OpenAPI document. Served because agents still probe for it, not because the plugin programme still exists. | `app/openapi.json` |

Every one of these is generated at build time from the same content registries
that render the pages. None is hand-typed, so none can drift.

### What is deliberately absent

- **No invented API.** The plugin manifest does not advertise an endpoint the
  site does not have. `ai-plugin.json` exists to point at `/openapi.json`, which
  describes a real, unauthenticated, read-only search endpoint.
- **No second price list.** `site-summary.json` carries price *categories* and
  a pointer to `/llms.txt`; duplicating the figures would create a second source
  of truth that can disagree with the first.
- **No specifications or error codes.** Those ship in Wave 1 (P3) only from
  manufacturer documentation the owner verifies. Nothing is inferred here.

## IndexNow

IndexNow tells Bing, Yandex, Seznam and Naver that a URL changed. It is **not**
a Google product — Google learns from the sitemap and Search Console — so this
is one of two notification paths, never a replacement for the other.

**Key file:** `public/a6914602614b0562fe777bf17776b7bc.txt`, containing the key.
The key is public by design; hosting it at the domain root is how IndexNow
proves the submitter controls the host. Do not delete or regenerate the file
without updating `app/api/indexnow/route.ts` and `scripts/indexnow.mjs` — the
gate checks that all three agree.

**After a deploy, from a laptop or CI:**

```bash
npm run indexnow -- --dry                 # what would be sent
npm run indexnow                          # all 915 URLs, live
npm run indexnow -- --only=/pricing,/faq  # after editing a few pages
```

The script reads the live `/sitemap.xml`, batches at IndexNow's 10,000-URL
limit, and exits non-zero if any batch is rejected. It needs no secret: the key
file is deployed with the site.

**From the deployment** (optional, needs one environment variable):

```
INDEXNOW_SECRET=<any long random string>
```

then:

```bash
curl -X POST https://www.alfazalaircare.com/api/indexnow \
  -H "Authorization: Bearer $INDEXNOW_SECRET" \
  -H "Content-Type: application/json" \
  -d '{"urls":["/pricing"]}'
```

An empty body submits the whole sitemap. With `INDEXNOW_SECRET` unset the route
returns 503 and says which variable is missing — it never silently no-ops.

## The gate

`npm run qa:aeo` (`.qa/aeo.mjs`) runs against a local production build and
proves:

1. All six files return 200 with the right content type and a plausible size.
2. Every URL cited in `llms-full.txt` and `aeo-faq.txt` is in the sitemap.
3. Every English URL in the sitemap appears in `llms-full.txt`, and the file
   explains how to reach the Malay and Chinese pages.
4. The question bank has three language blocks, no duplicate questions inside a
   block, no answer under 40 characters (15 for Chinese), and every answer has a
   source URL that exists.
5. `site-summary.json` parses, its URL count equals the sitemap's, and the phone
   number it prints matches `/llms.txt`.
6. Every `RM` figure in these files is either an approved row in
   `lib/pricing/price-list.json` or a figure the site actually prints.
7. The IndexNow key is served, matches `public/`, and matches the route and the
   script.

Add it to the suite alongside the other gates: `npm run qa:aeo` after
`npm run build` and `next start`.

## What Phase P2 does not do

- It does not create a page, a slug or a redirect.
- It does not change a title, description, canonical or line of body copy.
- It does not submit anything to Google. Search Console submission stays manual
  until the owner has access.
