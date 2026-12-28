# Enterprise SEO architecture — audit, comparison and plan

**Date:** 30 November 2026
**Status:** Phase 1–5 complete (audit, comparison, architecture, plan). **No code changed, no page published, nothing deployed.**
**Scope:** raise Alfazal Air Care from 305 master topics to a 2,000+ master-topic architecture, using KL Renovator as a *reference* only.

---

## 0. Executive summary

| | Alfazal Air Care (target) | KL Renovator (reference) |
| --- | --- | --- |
| Framework | Next.js 16.4.6 · App Router · Turbopack | Next.js 16.3.5 · App Router |
| Built pages | 932 | 2,215 |
| Sitemap URLs | 915 | 2,208 |
| **Master topics** | **305** (× 3 locales, 100 % parity) | **≈ 736** (× 3 locales) |
| Content registries | 9 services · 12 problems · 21 brands · 91 areas · 83 posts · 8 tools · 64 commercial/segment pages | 9 services · 20 problems · 20 brands · 40 areas · 162 kampungs · 126 brand×area · 67 posts · 5 calculators · installation variants |
| Quality machinery | 33 QA scripts, ~12 hard gates | uniqueness matrices, depth configs, anchor diversity, route contracts |
| AEO / AI files | `llms.txt` | `llms.txt`, `llms-full.txt`, `aeo-faq.txt`, `ai-plugin.json`, `site-summary.json` |
| Indexing automation | none | IndexNow endpoint + verification + deployed crawl + GSC audit |

**The short version:** Alfazal already has the *better foundation* — a cleaner price system, stricter gates, a larger area list, more blog depth and a single content source of truth. What it lacks is KL Renovator's **multiplication layer** (area × service, brand × area, brand specs, micro-locations), its **internal-linking brain** (topical map + anchor diversity), its **quality engine** (uniqueness matrices) and its **AI-answer surface**. Those four are the whole gap, and none of them requires touching a single existing page.

**Recommendation:** adopt the four systems first (zero URL change, zero ranking risk), then open new page families in measured waves — 305 → ~800 → ~1,400 → 2,000+ — with a quality gate between each wave.

---

## 1. How this audit was done

1. **Alfazal Air Care** — read directly from this repository and from a fresh production build: `app/`, `lib/`, `components/`, `lib/i18n/routes.ts`, `lib/content/*`, `app/sitemap.ts`, `lib/structured-data.ts`, `.qa/*`, `scripts/*`. Page inventory was computed from the **built sitemap** (not from memory): every `<url>` block's `hreflang="en-MY"` alternate was used to group the three language versions of one topic.
2. **KL Renovator** — cloned at `https://github.com/klrenovator/KLRenovator.git` (26 MB, read-only, nothing written back). Inspected `app/`, `config/`, `lib/`, `scripts/`, `PROJECT_PROGRESS.md`, `WHERE_TO_UPDATE.md`. Page inventory taken from its own progress log (2,215 pages / 2,208 sitemap URLs, verified against `lib/sitemap.ts`).
3. Nothing was copied. Every recommendation below names the *mechanism*, not the file to paste.

---

## 2. Alfazal Air Care — current inventory

### 2.1 Page families (master topics ≡ one topic × three locales)

| Family | Master topics | URLs | Notes |
| --- | ---: | ---: | --- |
| Home, calculators hub | 2 | 6 | |
| Services (hub + 9) | 10 | 30 | installation, servicing, chemical wash, overhaul, repair, gas, maintenance, residential, commercial |
| Problems (hub + 12) | 13 | 39 | not cooling, leaking, not turning on, noisy, … |
| Brands (hub + 21) | 22 | 66 | |
| Service areas (hub + 91) | 92 | 276 | KL, Selangor, Putrajaya neighbourhoods |
| Equipment-system pages (wall / cassette × services) | ~28 | ~84 | inside the "commercial/segment" bucket |
| Commercial & industry segments | ~36 | ~108 | office, hotel, mall, factory, school, clinic, property/facility management |
| Bulk servicing / installation / programmes | ~20 | ~60 | |
| Blog (index + categories + 83 posts) | 94 | 282 | |
| Tools / calculators | 8 | 24 | BTU, HP, running cost, … |
| **Total** | **305** | **915** | 100 % three-locale parity, verified |

### 2.2 What is genuinely strong here (preserve — do not rewrite)

1. **One content source of truth per fact.** Prices live in `lib/pricing/*.json` and are parity-checked against the owner's Google Sheet (103 rows, `.qa` gates). No other site in this family has that.
2. **A hard quality gate culture.** 33 scripts; 12+ blocking checks: a11y, SEO metadata, schema `@id` collisions, crawl (broken links, orphans), locale parity, contrast, word-floor/parity, estimator arithmetic, installation pricing, mixed pricing, post links, privacy truthfulness, analytics consent.
3. **Trilingual discipline.** Every topic exists in EN/MS/ZH with reciprocal hreflang and no English leakage on MS/ZH — `locales.mjs` proves it on all 915 URLs.
4. **Schema with collision detection.** Organization + HVACBusiness + Service + FAQPage (+ BreadcrumbList) with stable `@id`s and a gate that fails on duplicates.
5. **91 service areas** — twice KL Renovator's 40. The city-level footprint is already better.
6. **83 blog posts** — more than KL Renovator's 67.
7. **Conversion layer**: WhatsApp / call / email with pre-filled context, quote + bulk-quote forms with Resend delivery, address + maps, calculators, site search with an assistant endpoint.
8. **Contact and NAP consistency** in one config (`lib/site.ts`).

### 2.3 What is missing or weak (the gap)

| Gap | Impact |
| --- | --- |
| No **topical-authority map / silo definition** — links exist but are not modelled as pillar → cluster with a stated flow | Internal link equity is accidental, not engineered |
| No **anchor-text diversity engine** — the same exact-match anchors repeat | Repetitive anchors look manipulated; less semantic coverage |
| No **area × service** pages (e.g. "chemical wash in Mont Kiara") | The highest-intent, highest-volume long tail is unserved |
| No **micro-location layer** (taman / kampung / condo cluster pages) | KL Renovator captures 162 of these per locale; we capture zero |
| No **brand × area** or **brand × service** pages | "Daikin service Puchong" style demand is missed |
| No **brand specs / error-code registry** | Cannot answer "Daikin error code U4" — a huge AEO magnet |
| No **uniqueness / depth matrices** or a numerical quality score | Mass page creation would produce doorway pages; nothing stops it today |
| No **comparison / seasonal / cost-guide** clusters | Upper-funnel demand untouched |
| Only `llms.txt` — no `llms-full.txt`, `aeo-faq.txt`, `ai-plugin.json`, `site-summary.json` | Weak answer-engine surface |
| No **IndexNow**; no deployed-site crawl in CI; no GSC-readiness audit script | Indexing is passive |
| Single flat sitemap | At 6,000+ URLs GSC diagnosis becomes painful; needs a cluster sitemap index |
| No **route-contract verifier** (`dynamicParams=false` is set, but not enforced in CI) | A stray dynamic route can silently become an indexed 404 |

---

## 3. KL Renovator — what is worth taking

| Mechanism | Where it lives | Why it works |
| --- | --- | --- |
| Typed content registries + contracts | `config/site/*`, `scripts/verify-route-contracts.mjs` | Every dynamic route must declare `generateStaticParams()` **and** `dynamicParams = false`, or the build fails |
| Topical authoritaty map (silo + cross-link rules) | `config/topical-authority-map.ts` | Encodes service → problem → area → brand → blog link flow with anchors |
| Anchor diversity | `config/anchor-text-diversity.ts` | Stable hash picks a natural variant per slug/context, EN/MS/ZH |
| Orphan control | `config/orphan-cross-links.ts` | Every page gets an inbound link from a sibling that has traffic |
| Uniqueness matrices | `config/kampung-uniqueness-matrix.ts`, `-brand-area-uniqueness.ts`, `area-faq-uniqueness.ts` | Prevents the exact failure mode of programmatic SEO: 162 pages with one paragraph swapped |
| Depth profiles | `config/kampung-depth.ts`, `-brand-area-depth.ts`, `-installation-depth.ts` | Long-tail pages get extra paragraphs only where the corridor is commercially real |
| Route + build + GSC verification | `scripts/verify-build.mjs`, `gsc-audit.mjs`, `crawl-deployed.mjs` | Fails the pipeline on thin titles, missing H1, sitemap drift |
| AI answer surface | `public/llms.txt`, `llms-full.txt` (24 KB), `aeo-faq.txt` (85 Q&A), `.well-known/ai-plugin.json`, `site-summary.json` | Feeds ChatGPT/Perplexity/Gemini answers with our own facts |
| IndexNow | `app/api/indexnow/route.ts` | Pushes new URLs to Bing/IndexNow the same day |
| Content review dates | `config/content-review-dates.ts` | Real `lastModified` per page, not "now" |
| Metadata optimisers | `lib/seo-title-optimizer.ts`, `seo-description-optimizer.ts` | Hard 60/155 char discipline at generation time |

**What KL Renovator does *worse* than us, and must not be imported:** its pricing is a separate, hand-maintained system with no sheet parity; our gate-tested price list is strictly better. Its booking/Supabase stack is out of scope.

---

## 4. Comparison verdict — feature by feature

| # | Feature | Alfazal today | KL Renovator | Verdict |
| --- | --- | --- | --- | --- |
| 1 | Routing & static generation | One catch-all, `dynamicParams=false` | Many typed routes + contract check | **Keep ours, add the contract check** |
| 2 | Metadata / titles / descriptions | Gate-checked, ±60/155 | Optimiser at generation | **Add optimiser; keep gates** |
| 3 | Canonical + hreflang | Self-referencing, x-default, verified | Same, library-driven | **Preserve ours** |
| 4 | Sitemap | 915 URLs, alternates, `revalidate 3600` | 2,208, alternates | **Preserve; add cluster index at wave 2** |
| 5 | Structured data | Organization / HVACBusiness / Service / FAQ / Breadcrumb, collision-gated | + HowTo, OfferCatalog, GeoCircle | **Add HowTo + OfferCatalog where truthful** |
| 6 | Internal linking | Related links, breadcrumbs | Silo map, anchors, orphan control, hubs | **Adopt — highest ROI** |
| 7 | Location depth | 91 areas (city/neighbourhood) | 40 areas + 162 kampungs | **Adopt micro-layer, keep 91 areas** |
| 8 | Service × location | none | area installation variants, brand×area | **Adopt** |
| 9 | Brand depth | 21 brand pages | 20 brands + specs + error codes | **Adopt specs (verified only)** |
| 10 | Content quality control | Word floors, parity, link checks | Uniqueness matrices + depth profiles + score | **Adopt matrix + add 100-point score** |
| 11 | Pricing | Sheet-parity, gate-tested | Independent tables | **Preserve ours; never import theirs** |
| 12 | Multilingual | 305 × 3, no leakage, verified | 736 × 3 | **Preserve mechanics; scale content** |
| 13 | AEO / AI surface | `llms.txt` only | 5 artefacts | **Adopt** |
| 14 | Indexing automation | manual | IndexNow + crawler | **Adopt** |
| 15 | Performance / build | 932 pages ≈ 40 s | 2,215 pages, 4 GB heap | **Measure per wave; see §8** |

---

## 5. Proposed architecture — 305 → 2,000+ master topics

### 5.1 The multiplication logic

New families are *products of existing facts*, never free text: our 9 services × our 91 areas; our 21 brands × 3 services; our 300+ locations × 1 service. Nothing is invented; the copy is written from the same service specs, price rows and local facts that already exist.

### 5.2 Target inventory

| Cluster | Today | Target | How it is produced |
| --- | ---: | ---: | --- |
| Core / company / legal / tools | 20 | 26 | +6 calculators |
| Services (hub + detail) | 10 | 10 | unchanged |
| Problem / symptom pages | 13 | 34 | +22 verified symptoms (freezing, tripping, ice build-up, remote, PCB, drainage…), each with a diagnosis path |
| Brands (hub + detail) | 22 | 42 | +19 brands; **Mitsubishi Electric and Mitsubishi Heavy split** |
| Brand × service | 0 | 120 | 40 brands × 3 anchor services, demand-gated |
| Brand × area (priority only) | 0 | 200 | top 20 brands × top 10 commercial corridors |
| Brand error codes | 0 | 60 | only where manufacturer documentation is verified |
| Service areas (city/neighbourhood) | 92 | 110 | +18 (new corridors) |
| **Area × service** | 0 | 300 | 100 areas × 3 anchor services, differentiated per area profile |
| **Sub-locations** (taman / condo / cluster) | 0 | 320 | 4 per priority area, uniqueness matrix enforced |
| Installation variants | ~10 | 40 | back-to-back, concealed piping, long piping, high-rise, multi-split, cassette, replacement, relocation |
| HP pages × service | 6 | 18 | 1.0–4.0 HP × 3 services |
| Commercial / industry segments | 36 | 90 | + clinics, schools, factories, warehouses, retail, malls, hotels, restaurants, FM |
| Pricing & cost guides | 10 | 40 | by service, by HP, by area |
| Comparisons | 0 | 30 | brand vs brand, inverter vs non-inverter, repair vs replace |
| Guides / blog | 84 | 150 | +66 evergreen technical guides |
| Seasonal / topical hubs | 0 | 24 | haze season, monsoon, CNY, year-end |
| Bulk / corporate | 20 | 40 | +20 industry-specific contract pages |
| **Total master topics** | **305** | **≈ 2,150** | × 3 locales ≈ **6,450 URLs** |

> 2,150 is a *plan*, not a publishing quota. Each row is published only when it passes §6. A topic that cannot pass stays in the planned inventory — which is exactly what the 85-point gate is for.

### 5.3 URL shape (no existing URL changes)

| Family | English | Malay (example) | Chinese |
| --- | --- | --- | --- |
| Area × service | `/service-areas/mont-kiara/chemical-wash` | `/ms/kawasan/mont-kiara/cuci-kimia` | `/zh/service-areas/mont-kiara/chemical-wash` |
| Sub-location | `/service-areas/mont-kiara/solaris-dutamas` | `/ms/kawasan/mont-kiara/solaris-dutamas` | `/zh/service-areas/mont-kiara/solaris-dutamas` |
| Brand × service | `/brands/daikin/servicing` | `/ms/jenama/daikin/servis-biasa` | `/zh/brands/daikin/servicing` |
| Brand × area | `/brands/daikin/puchong` | `/ms/jenama/daikin/puchong` | `/zh/brands/daikin/puchong` |
| Comparison | `/compare/daikin-vs-panasonic` | `/ms/perbandingan/daikin-vs-panasonic` | `/zh/compare/daikin-vs-panasonic` |

Existing routes (`/services/...`, `/service-areas/...`, `/brands/...`) stay byte-identical — new families nest underneath them, so every new page inherits the parent's link equity.

---

## 6. Quality engine (the part that decides success)

Adopted from KL Renovator's matrices, extended with the scoring model from the directive.

| Gate | Rule | Enforced by |
| --- | --- | --- |
| Uniqueness | No new page shares > 55 % of its paragraphs with any sibling in the same family | `uniqueness` check reading the built HTML |
| Depth | Area × service ≥ 550 words; sub-location ≥ 450; brand × area ≥ 500; brand error codes ≥ 700 | word-floor gate (extends `.qa/phases.mjs`) |
| Local facts | Every location page must name ≥ 3 verifiable local facts (property mix, system types, access constraints) | content schema + lint |
| FAQ uniqueness | No duplicate question across siblings at 100 %; per-family FAQ pool | matrix, like `area-faq-uniqueness.ts` |
| Metadata | Title 45–60 chars, description 135–155, unique across the family | existing gates + optimiser |
| Schema | Service + BreadcrumbList + FAQPage only where the FAQ is visible | `schema.mjs` extended |
| Internal links | ≥ 6 contextual in-body links (parent, 2 siblings, 1 problem, 1 guide, 1 area) | new `internal-links.mjs` |
| **Score** | ≥ 85/100 by the 10-part model in the directive | `quality-score.mjs`, blocks sitemap inclusion |
| Indexing | A page enters the sitemap only when it passes all of the above | sitemap builds from *published* registry only |

---

## 7. Internal linking plan (adopt first — no new URLs)

1. **`lib/seo/topics.ts`** — one typed registry: pillar → cluster, with explicit cross-silo rules (service → problem → area → brand → guide).
2. **`lib/seo/anchors.ts`** — 3–5 natural variants per target per locale, deterministic hash per slug (no random content at build time).
3. **`lib/seo/related.ts`** — replaces ad-hoc "related" arrays: returns parent, 2 siblings, 1 problem, 1 guide, 1 area, ranked by real relevance, not by hand.
4. **Orphan sweep** — every page must have ≥ 2 inbound contextual links from outside its own family; a gate fails the build otherwise.
5. **Breadcrumbs** already exist; extend to the new families (`Home › Areas › Mont Kiara › Chemical wash`).

Expected effect: crawl depth drops, long-tail pages stop being "discovered but never linked", and the 305 existing pages gain internal equity before any new page exists.

---

## 8. Performance & build strategy

| Stage | URLs | Expected build | Action |
| --- | --- | --- | --- |
| Now | 915 | ~40 s | baseline |
| Wave 1 | ~2,400 | ~2–3 min | measure memory; keep static |
| Wave 2 | ~4,200 | ~4–5 min | split sitemap into a cluster index |
| Wave 3 | ~6,450 | ~6–8 min | static for pillars, ISR (`revalidate`) for long-tail families |

Rules: no client-side JS added to generated pages; images stay `next/image` with the existing sizes; the LCP hero is untouched; each wave must keep the current a11y/contrast/perf gates green. Vercel's 45-minute limit is not the constraint — memory and review time are.

---

## 9. Phased roadmap

| Phase | Work | New URLs | Risk | Effort |
| --- | --- | --- | --- | --- |
| **P0** | Topical map, anchor diversity, related-content engine, orphan gate | 0 | none (internal links only) | 3–4 d |
| **P1** | Quality engine: uniqueness matrix, depth profiles, 85-point scorer, review dates | 0 | none | 2–3 d |
| **P2** | AEO pack: `llms-full.txt`, `aeo-faq.txt`, `ai-plugin.json`, `site-summary.json` + IndexNow | 0 | none | 2 d |
| **P3** | Wave 1 — area × service (300) + brand specs & error codes (60) + HP matrix (12) | ~370 | medium — thin-content risk, mitigated by gates | 6–8 d + copy |
| **P4** | Wave 2 — sub-locations (320) + brand × area (200) + comparisons (30) + seasonal (24) | ~570 | medium | 8–10 d + copy |
| **P5** | Wave 3 — installation variants, commercial industries, cost guides, +66 guides | ~500 | low-medium | 8–10 d + copy |
| **P6** | Sitemap index, GSC monitoring loop, quarterly expansion workflow | 0 | none | 2 d |

Each phase ships as its own PR with the full gate suite, and no phase starts until the previous wave has 4–6 weeks of Search Console data. Total: ~31–39 engineering days plus professional EN/MS/ZH copywriting — which is the real cost, and the real differentiator.

---

## 10. Risks, stated plainly

1. **Google's "scaled content abuse" policy (Mar 2024).** Publishing thousands of near-duplicate local pages can deindex the whole domain, not just the new pages. This is why the uniqueness matrix + score gate + wave-by-wave rollout are non-negotiable, and why 2,150 is a ceiling we approach slowly rather than a switch.
2. **Cannibalisation.** `aircond service Mont Kiara` and `chemical wash Mont Kiara` must not fight. Mitigation: one primary intent per page, enforced in the registry.
3. **Brand/technical accuracy.** Error codes and specs are only published from manufacturer documentation; Mitsubishi Electric ≠ Mitsubishi Heavy Industries. Unverified rows stay unpublished.
4. **NAP / trust.** No invented branches, no "our technician in Cheras", no fake local offices. Location pages describe *coverage*, which is true.
5. **Existing rankings.** No existing URL, title, canonical or content line is edited during P0–P2. New families are additive and nest under existing parents.
6. **Build & review time.** Handled by wave sizing (§8) and by the fact that generated content is assembled from reviewed blocks, not free-hand.
7. **Translation quality.** Machine translation cannot pass the language gate (no English leakage, natural Malay/Chinese). Professional copy per language is budgeted in every wave.

---

## 11. What I need approved before Phase 1 code

1. **P0–P2 (zero new URLs)** — safe to start immediately; internal links + quality engine + AI/IndexNow surface. No ranking risk.
2. **Wave 1 family list** (§5.2 rows for area × service, brand specs, HP matrix) and the 3 anchor services that may multiply across areas: *servicing, chemical wash, installation*.
3. **Copy budget** — who writes MS/ZH for the new families (professional, not MT).
4. **Verified brand sources** — any manufacturer PDFs/photos available for error codes and specs; otherwise those rows stay in "planned".
5. **Monitoring** — Search Console access (or weekly screenshots) so each wave is judged on real data before the next one starts.

---

## Appendix — evidence map

**Alfazal Air Care (this repo)**

| Concern | Files |
| --- | --- |
| Routes & static params | `app/(site)/[locale]/[...slug]/page.tsx`, `lib/i18n/routes.ts` |
| Sitemap / hreflang | `app/sitemap.ts`, `lib/i18n/config.ts`, `lib/structured-data.ts` |
| Content registries | `lib/content/{services-*,problems-*,brands*,areas/*,posts/*,unit-*,hp-*,segments,bulk-*,programmes}.ts` |
| Pricing truth | `lib/pricing/price-list.json`, `bulk*.json`, `scripts/import-master-price-list.mjs` |
| Gates | `.qa/*.mjs` (16), `scripts/audit-*.mjs` (4) |
| NAP & conversion | `lib/site.ts`, `components/layout/*`, `components/quote-form.tsx` |

**KL Renovator (reference clone, read-only)**

| Mechanism | Files |
| --- | --- |
| Content registries | `config/site/{areas,kampungs}.ts`, `config/services-data.ts`, `config/brand-specs.ts`, `config/blog-posts.ts` |
| Linking brain | `config/{topical-authority-map,anchor-text-diversity,orphan-cross-links,topic-hub-links,area-internal-links,brand-area-combo-links}.ts` |
| Quality engine | `config/{kampung-uniqueness-matrix,brand-area-uniqueness,area-faq-uniqueness,kampung-depth,brand-area-depth,content-review-dates}.ts` |
| Metadata | `lib/{seo,seo-title-optimizer,seo-description-optimizer,hreflang-canonical,sitemap}.ts` |
| Validation | `scripts/{verify-build,verify-route-contracts,gsc-audit,crawl-deployed}.mjs` |
| AI surface | `public/{llms,llms-full,aeo-faq}.txt`, `public/.well-known/ai-plugin.json`, `public/site-summary.json`, `app/api/indexnow/route.ts` |
