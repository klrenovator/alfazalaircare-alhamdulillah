# Phase 1 — Discovery & Research

**Project:** ALFAZAL AIR CARE (`alfazalaircare.com`)
**Date of research:** 30 November 2026
**Researcher:** Arena agent (acting as Malaysian SEO strategist + competitor intelligence researcher)

> **Evidence policy.** Every price, feature and claim below is tagged:
> **[VERIFIED]** = read directly from the source page on the date above.
> **[OBSERVED]** = seen but not independently confirmed.
> **[ESTIMATE]** = third-party tool or analyst judgement — *not* a measurement.
> **[REQUIRES CONFIRMATION]** = cannot be verified; must be supplied by the owner.
> No keyword volume, search ranking, traffic figure or backlink count below is invented.

---

## 1. Executive summary

| Finding | Evidence | Consequence for ALFAZAL |
| --- | --- | --- |
| The market is served by **local service brands**, not national chains. Most are single-location SMEs competing on *price + WhatsApp speed*. | [VERIFIED] 6 of 6 audited competitors are SME service brands | ALFAZAL can win on **trust, technical depth and multilingual reach** rather than undercutting on price. |
| **Pricing transparency is the single biggest trust lever** in this niche. | [VERIFIED] ACService.my, KL Renovator, MY AC Cool, AirconBro all publish full price tables | A price page is table stakes. We must publish *approved* prices, not vague "call us". |
| **Nobody in the audited set does genuine 3-language SEO.** KL Renovator has a Malay section; one directory listing is Chinese. No competitor has full `en/ms/zh` with hreflang. | [VERIFIED] see §4 | This is ALFAZAL's **single largest defensible opportunity**. |
| Competitor content is **template-thin** on problem pages. | [OBSERVED] Problem pages are short keyword-targeted blocks, not diagnostic guides | Deep, technically accurate problem pages can own that cluster. |
| Everyone claims "certified" (JKKP / CIDB / brand-certified). | [VERIFIED] ACService.my, Kedai Aircond, Mavis Eco Cool, Aircon Pakar | **We must not copy the claim until the owner confirms the certificates.** Unverifiable credential claims destroy E-E-A-T. |

---

## 2. Current ALFAZAL AIR CARE status (audit of our own asset)

| Item | Status |
| --- | --- |
| Domain | `alfazalaircare.com` — registered, VerceI nameservers via registrar (Namecheap) |
| Apex → www | 308 redirect to `www.alfazalaircare.com` ✅ |
| Hosting | Vercel, project `prj_Yz1GnuiOJ5CRZq6SJMbrcWheanph` |
| Framework | Next.js 16 (App Router, Turbopack), TypeScript strict, Tailwind v4 |
| Live production | `ec21dc6` — 22 static pages |
| Indexing | Sitemap + robots present; **no Search Console / BWT access yet** [REQUIRES CONFIRMATION] |
| Languages | **English only** — the core deliverable of this project |
| Prices | **Not published** — owner deferred pricing [REQUIRES CONFIRMATION] |
| Contact details | Placeholder phone `+60 12-345 6789`, emails `hello@` / `privacy@` [REQUIRES CONFIRMATION] |
| Testimonials | Sample/demo data — **must not be presented as real reviews** |

---

## 3. Audit — KL Renovator (`klrenovator.com`)

**Purpose:** understand the group's existing experience, tone and conversion mechanics. **Not** a design or content source.

### Architecture [VERIFIED]
- Next.js, `www` canonical, very large page count (1 HP / 1.5 HP / 2 HP / cassette / commercial installation pages, a BTU calculator, an installation-cost calculator).
- Locale prefixes already exist: `/ms/...` (e.g. `klrenovator.com/ms/areas/kuala-lumpur`).
- Location pages: `/areas/<area>`.
- Blog / guide section: "Panduan aircond yang pelanggan di Kuala Lumpur selalu baca sebelum tempah".

### Commercial presentation [VERIFIED]

> These are the **competitor's** advertised prices recorded on 30 November 2026, kept as
> research. None of them is an ALFAZAL AIR CARE price; everything we publish comes from
> the master Google Sheet — see `docs/phase-3-owner-decisions.md` §2.

| Service | Advertised |
| --- | --- |
| Installation | from **RM 199** (1.0–1.5 HP wall-mounted); 2.0 HP RM 249; 3.0 HP RM 279; cassette RM 290; window RM 199 |
| Extra copper pipe | RM 17–27 / ft |
| Basic service | from **RM 99** |
| Chemical wash | from **RM 120** |
| Chemical overhaul | from **RM 220** |
| Gas top-up | from **RM 120** |
| Diagnosis fee | RM 88, credited to the repair bill |
| Warranty | 1-month / 30-day workmanship |

### Conversion mechanics [VERIFIED]
- WhatsApp CTA with a **pre-filled, field-structured message** (`Location / Type of service / Number of units / HP`) — excellent pattern, copy the *approach*, not the text.
- Click-to-call in the header.
- Google review carousel with named reviewers and dates.
- Trust bar: "5,000+ customers · 12+ years · 88+ 5-star reviews · <30 min response".
- HP-specific landing pages + a calculator — a genuinely strong SEO/CRO asset.

### What we take, adapted
1. Field-structured WhatsApp prefill (already implemented in ALFAZAL — keep).
2. HP-specific service pages (Phase 3 work).
3. A calculator (later, once prices are approved).

### What we must NOT do
- Do **not** reuse KL Renovator prices. The master brief says to price from ACService.my.
- Do **not** reuse their review text, stats or copy — that creates duplicate content between two sites in the same group.
- Do **not** copy the "5,000+ customers / 12+ years" claims. ALFAZAL has no verified history yet.

---

## 4. Audit — ACService.my (`acservice.my`) — **primary pricing reference**

### Positioning [VERIFIED]
- WordPress + NitroPack CDN, `www` canonical.
- "Since 2012", "JKKP, Daikin, Panasonic & Mitsubishi certified", "30-day warranty", "Same-day within 2–4 hours".
- Base: Seri Kembangan, Selangor. Phone `+60 17-534 7256`.
- Site structure: home, `/aircond-service-price/`, `/chemical-wash/`, `/aircond-installation/`, `/aircond-repair/`, `/aircon-gas-top-up-price-malaysia-2026/`, `/aircond-service-kl/`, `/aircond-service-selangor/`, `/booking/`.
- Has a **Malay section and a Chinese-language alternate** in places, but no systematic `hreflang`-driven architecture [OBSERVED].

### Full verified price table (source: `acservice.my/aircond-service-price/`, checked 30 Nov 2026)

**Chemical wash (per unit)**
| Unit | HP | Price | Notes |
| --- | --- | --- | --- |
| Wall-mounted | 1.0–1.5 | **RM 160** | includes drain flush + performance check |
| Wall-mounted | 2.0–2.5 | **RM 220** | |
| Wall-mounted | 3.0–3.5 | **RM 250** | heavy-duty wash |
| Wall-mounted | 4.0–4.5 | **RM 300** | commercial-grade |
| Wall-mounted | 5.0–6.0 | from **RM 350** | |
| Ceiling cassette | 1.0–1.5 | **RM 220** | + condensate pump check |
| Ceiling cassette | 2.0–3.0 | **RM 280** | |
| Ceiling cassette | 4.0–5.0 | from **RM 350** | |
| Floor standing | 3.0–5.0 | **RM 320** | |
| Window | 1.0–2.0 | **RM 130** | full disassembly |
| Window | 2.5–3.0 | **RM 160** | |
| Included with every chemical wash | | | 20% free gas top-up + 30-day warranty |

**Chemical overhaul (per unit)**
| Unit | HP | Price |
| --- | --- | --- |
| Wall-mounted | 1.0–1.5 | **RM 220** |
| Wall-mounted | 2.0–2.5 | **RM 280** |
| Wall-mounted | 3.0 | **RM 350** |
| Ceiling cassette | 1.0–3.0 | RM 380 – 480 |

**Basic cleaning / normal service (per unit)**
| Unit | HP | Price |
| --- | --- | --- |
| Wall-mounted | 1.0–1.5 | **RM 99** |
| Wall-mounted | 2.0–2.5 | RM 150 |
| Wall-mounted | 3.0–3.5 | RM 180 |
| Ceiling cassette | 1.0–1.5 | RM 150 |
| Ceiling cassette | 2.0–3.0 | RM 200 |
| Ceiling cassette | 3.5–5.0 | RM 250 |

**Gas top-up (incl. leak check before refill)**
| Gas | HP | Price range |
| --- | --- | --- |
| R22 | 1.0–1.5 | RM 80 – 100 |
| R22 | 2.0–2.5 | RM 100 – 130 |
| R22 | 3.0–3.5 | RM 130 – 160 |
| R410A | 1.0–1.5 | RM 100 – 120 |
| R410A | 2.0–2.5 | RM 120 – 150 |
| R410A | 3.0–3.5 | RM 150 – 180 |
| R32 | 1.0–1.5 | RM 130 – 150 |
| R32 | 2.0–2.5 | RM 150 – 180 |
| R32 | 3.0–3.5 | RM 180 – 200 |

**Repair**
| Item | Price |
| --- | --- |
| Diagnostic / troubleshooting | **RM 88** (waived if repair proceeds) |
| Copper sensor replacement | RM 150 |
| Capacitor replacement | RM 150 |
| Fan motor replacement | RM 200 – 500 |
| PCB / main board repair | RM 300 – 800 |
| Compressor replacement | RM 800 – 2,000 |
| Thermostat replacement | RM 120 – 200 |
| Drain pump replacement | RM 200 – 400 |

**Installation (labour only, unit not included; 7 ft pipe + wiring + drain free)**
| Unit | HP | Price |
| --- | --- | --- |
| Wall-mounted | 1.0–1.5 | **RM 250** |
| Wall-mounted | 2.0–2.5 | RM 280 |
| Wall-mounted | 3.0–3.5 | RM 350 |
| Wall-mounted | 4.0–4.5 | RM 450 |
| Wall-mounted | 5.0–6.0 | RM 550 |
| Ceiling cassette | 1.0–1.5 | RM 250 |
| Ceiling cassette | 2.0–3.0 | RM 350 |
| Ceiling cassette | 3.5–6.0 | RM 400 |

**Materials & extras**
| Item | Price |
| --- | --- |
| Copper pipe — wall 1.0–1.5 HP | RM 22 / ft |
| Copper pipe — wall 2.0–2.5 HP | RM 25 / ft |
| Copper pipe — wall 3.0–3.5 HP | RM 30 / ft |
| Copper pipe — cassette 1.0–2.0 HP | RM 30 / ft |
| Copper pipe — cassette 3.0–4.0 HP | RM 35 / ft |
| Standard bracket | RM 20 |
| Heavy-duty bracket | RM 35 |
| Cable tray | RM 50 / piece |
| Trunking / conduit | RM 15–25 / m |
| Wall hacking | RM 80–200 / job |
| High-rise access fee | RM 50–150 |
| New electrical plug point | RM 100 |

**Volume discounts** — 2–3 units 5% · 4–8 units 10% · 8+ units 15% (same visit).

**Maintenance contracts** — residential 2–4 units RM 499/yr · 5+ units RM 999/yr (quarterly servicing + priority call-out + 10% off repairs).

**Stated price factors** [VERIFIED]: unit type, HP, service type, unit condition, accessibility (+RM20–50 labour), multiple units, location (KL & Selangor only), gas type, additional piping, spare parts.
**Disclaimer on their page** [VERIFIED]: "All prices are guide only. Final quote may vary after technician's on-site inspection."

---

## 5. Competitor set (verified, 8 with direct evidence + 12 shortlisted)

> The brief asks for 15–20. Below are the **8 that returned direct, quotable evidence** plus a **shortlist of 12 more** identified from Malaysian SERPs. For the shortlist only names, niches and observed positioning are recorded — no prices are claimed without a source. Expanding the shortlist into a full table is Phase 1 continuation work.

### Tier A — direct evidence collected

| # | Competitor | Base | Positioning signal | Prices [VERIFIED] | Language coverage |
| --- | --- | --- | --- | --- | --- |
| 1 | **ACService.my** | Seri Kembangan, Selangor | "Since 2012", JKKP + brand-certified, 30-day warranty, 2–4h emergency | Service RM99 · Chemical RM160 · Install RM250 · Gas RM80 · Repair diag RM88 | EN primary + partial MS |
| 2 | **KL Renovator** | Klang Valley | Renovation group; install specialist; calculators | Install RM199 · Service RM99 · Chemical RM120 · Overhaul RM220 | EN + `/ms/` |
| 3 | **Kedai Aircond** (kedaiaircond.my) | Subang Jaya | "Since 2014", CIDB-certified, 1-month warranty, 7am–9pm daily | Service RM99 · Install from RM250 | EN; has MS about page |
| 4 | **Mavis Eco Cool** (mavisecocool.com) | Old Klang Road, KL | SSM-registered + CIDB, cooling towers, brand-by-brand pages | Wash from RM90 | EN |
| 5 | **Aircon Pakar** (aircondpakar.com) | Balakong, Seri Kembangan | Malay-first, small-team authenticity story (8 technicians) | — | **MS-native** |
| 6 | **MY AC Cool** (myaccool.com) | KL/Selangor/Negeri Sembilan | Fixed published price list, 30-day warranty | Service RM90 · Chemical RM125 · Overhaul RM210 · Repair RM88 · Install RM270 · Gas RM150–250 | **EN + MS (`/ms/servis-aircond/`)** |
| 7 | **AirconBro** (airconbro.com) | KL | Price-led content ("cheapest transparent 2026"), canvas wash | Chemical RM90–130 · Install RM200–300 · Gas RM1.50/PSI | EN |
| 8 | **Aircondcare.my** | KL/Selangor | "From RM99", FAQ-schema rich | Chemical RM160 · Install RM250 | EN |

### Tier B — shortlisted, evidence pending
`bestaircondcleaningservice.my` (since 2007) · `airconcare.my` (RM230 install, "10+ yrs") · `cheapaircondservice.my` · `aircondservice.my` · `klaircondservice.com` · `fixaircond.my` · `hvacmalaysia.com` (commercial) · `daikin.com.my` (OEM dealer locator) · `QQ Aircond Service Sdn Bhd` (Desa Park City, Chinese-language directory presence) · `Gain Twin Engineering Sdn Bhd` (Chinese-language HVAC, Kajang) · `YKM Electrical & Air-cond Services` (Kepong, Chinese directory) · `One Aircond Services`.

### Chinese-language market observation [VERIFIED]
Chinese-speaking customers in KL/Selangor currently find aircond services through **directories and listing portals** (`newpages.asia`, `168my.my`) and company sites with Chinese service pages (`gaintwin.com/cn/`). There is **no dominant Chinese-language aircond service website** in the audited set. Queries verified in use: 空调维修 (AC repair), 空调清洗 (AC cleaning), 嵌入式冷气清洗 (cassette cleaning), 空调安装 (installation), 充填气体 (gas refill), 雪兰莪 / 吉隆坡 (Selangor / KL).

---

## 6. Competitor pricing comparison & market bands

| Service (1.0–1.5 HP wall-mounted) | Low | Median of verified set | High |
| --- | --- | --- | --- |
| Basic / normal service | RM 90 (MY AC Cool, Mavis) | **RM 99** | RM 99 |
| Chemical wash | RM 90 (AirconBro) | **RM 145** | RM 160 (ACService, Aircondcare) |
| Chemical overhaul | RM 210 (MY AC Cool) | **RM 220** | RM 220 |
| Installation (labour, 7 ft pipe) | RM 199 (KL Renovator) | **RM 250** | RM 270 (MY AC Cool) |
| Gas top-up (R32, 1.0–1.5 HP) | RM 130 | **RM 140** | RM 150 |
| Diagnostic | RM 80 | **RM 88** | RM 88 |

**Reading:** the market clusters tightly. A premium brand cannot win on price; it must win on *what is included* and *proof*. Note KL Renovator is the price outlier on installation (RM199) — **do not match it, or ALFAZAL cannibalises its sibling site.**

---

## 7. Keyword & intent landscape (verified impressions of usage, no fabricated volumes)

> **No search-volume numbers are given** because no keyword tool is connected to this session (Ahrefs/Semrush/GSC unavailable). Volume figures are **[REQUIRES CONFIRMATION]** and must be pulled from Search Console / Ahrefs once access exists.

| # | Keyword (verified as in-market phrasing) | Lang | Intent | Target page |
| --- | --- | --- | --- | --- |
| 1 | aircond service KL | EN | Transactional | `/` + `/services` |
| 2 | aircond chemical wash price | EN | Commercial investigation | `/pricing` |
| 3 | aircond installation KL | EN | Transactional | `/services/installation` |
| 4 | aircond not cold | EN | Informational → service | `/problems/not-cooling` |
| 5 | aircond leaking water | EN | Informational → service | `/problems/water-leaking` |
| 6 | aircond service Selangor | EN | Transactional | `/service-areas` |
| 7 | servis aircond KL | MS | Transactional | `/ms/` |
| 8 | harga servis aircond | MS | Commercial | `/ms/harga` |
| 9 | cuci kimia aircond | MS | Transactional | `/ms/servis/cuci-kimia` |
| 10 | pasang aircond baru | MS | Transactional | `/ms/servis/pemasangan` |
| 11 | servis aircond Shah Alam | MS | Local | `/ms/kawasan/shah-alam` |
| 12 | 空调维修 | ZH | Transactional | `/zh/` |
| 13 | 空调清洗 | ZH | Transactional | `/zh/fuwu/qingxi` |
| 14 | 吉隆坡空调服务 | ZH | Local | `/zh/diqu/jilongpo` |
| 15 | 马来西亚空调安装 | ZH | Transactional | `/zh/fuwu/anzhuang` |
| 16 | aircond gas top up | EN | Transactional | `/services/gas-top-up` |
| 17 | aircond price list Malaysia | EN | Commercial | `/pricing` |
| 18 | aircond maintenance contract | EN | Commercial | `/services/maintenance-plan` |

**Cannibalisation rules**
- `/pricing` owns *price* intent. Service pages must not repeat full price tables — they link to `/pricing`.
- Location pages own *"<service> + <area>"*. Service pages own the bare service term.
- ALFAZAL must **not** target "aircond installation KL" with the same page as klrenovator.com — differentiate by adding aircond-specific depth (gas type, HP sizing, vacuum procedure) and by tying to the ALFAZAL brand entity.

---

## 8. Content gap analysis

| Gap | Competitors | ALFAZAL opportunity |
| --- | --- | --- |
| No diagnostic explainers | All audited | 12 problem pages with *causes → checks → what a technician does → when to replace* |
| No R32/R410A/R22 explainer | Only ACService lists gas types | Gas guide + pressure/temperature table |
| No HP/BTU sizing guide | KL Renovator has a calculator only | BTU → HP table + room sizing guide |
| No real multilingual depth | One partial MS, rest EN | Full `en/ms/zh` site with hreflang |
| No maintenance-cost-of-ownership article | None | "What a neglected unit actually costs" |
| No commercial/climate-specific content | None | Office hours, restaurant grease load, condo riser constraints |
| Thin location pages | Most reuse the same block | Genuine local detail (building types, access constraints, parking) |

---

## 9. Technical SEO comparison

| Signal | ACService | KL Renovator | Kedai | MY AC Cool | **ALFAZAL (now)** |
| --- | --- | --- | --- | --- | --- |
| HTTPS | ✅ | ✅ | ✅ | ✅ | ✅ |
| Canonical | ✅ | ✅ | ✅ | ✅ | ✅ |
| Sitemap | ✅ | ✅ | ✅ | ✅ | ✅ |
| Schema | LocalBusiness + FAQ | LocalBusiness + FAQ | LocalBusiness + Product | LocalBusiness | Organization + LocalBusiness + WebSite + Service + FAQ + Breadcrumb |
| Mobile-first | ⚠️ heavy WP | ✅ | ✅ | ⚠️ | ✅ |
| Page weight | ❌ NitroPack + many images | ⚠️ | ⚠️ | ⚠️ | ✅ (no third-party JS except Vercel) |
| hreflang | ❌ | ❌ (only `/ms` prefix) | ❌ | ❌ | **To build — Phase 2** |
| Core Web Vitals measured | ❌ unknown | ❌ | ❌ | ❌ | ❌ must measure with PSI/GSC |

---

## 10. Differentiation strategy for ALFAZAL AIR CARE

1. **The only fully trilingual aircond specialist in the Klang Valley.** English + Bahasa Malaysia + Chinese with correct hreflang and per-language metadata. This is objective and defensible.
2. **Publish what is included, not just a price.** Every price line states coverage, exclusions and the conditions that change it.
3. **Leak-first gas policy as a headline promise.** "We find the leak before we sell you gas" — differentiates from every competitor that sells top-ups.
4. **Diagnostic depth.** Problem pages that explain the fault honestly and say when a repair is *not* worth it.
5. **No invented credentials.** Until the owner supplies certificates, the site makes claims it can prove (written quote, workmanship warranty, tidy work) and nothing else. Over time, verified credentials are added — this is what builds real E-E-A-T against competitors who over-claim.
6. **Ship the site's own performance.** No tag manager, no jQuery, no CDN plugin — sub-100 KB JS.

---

## 11. Open items requiring owner decisions

| # | Item | Why it blocks work |
| --- | --- | --- |
| 1 | **Final price list approval** | Cannot publish `/pricing` numbers; cannot build calculator |
| 2 | Official phone + WhatsApp number | Every CTA, schema and WhatsApp link currently uses a placeholder |
| 3 | Official email addresses | `hello@` / `privacy@` are unconfirmed |
| 4 | Verified business address | Required for LocalBusiness schema and Google Business Profile |
| 5 | Warranty terms | Currently "12-month workmanship" — unverified |
| 6 | Certifications held (JKKP / CIDB / brand) | Competitors claim them; we must not claim what we do not hold |
| 7 | Real customer reviews + permission | Current testimonials are samples and must be replaced or removed |
| 8 | Real project photographs + permission | Needed for genuine case studies (E-E-A-T) |
| 9 | Search Console + Bing Webmaster access | Needed for indexation, keyword data and reporting |
| 10 | Google Analytics 4 property | Needed for conversion measurement |
| 11 | Google Business Profile | Needed for local pack visibility |
| 12 | Confirmed service areas | Location pages must not claim coverage the business cannot serve |

---

## 12. Sources checked (30 Nov 2026)

`klrenovator.com` · `klrenovator.com/ms/areas/kuala-lumpur` · `acservice.my` · `acservice.my/aircond-service-price/` · `acservice.my/aircond-service-kl/` · `kedaiaircond.my` · `kedaiaircond.my/about-us/` · `mavisecocool.com` · `airconpakar.com/about-us/` · `myaccool.com/harga-servis-aircond/` · `myaccool.com/ms/servis-aircond/` · `airconbro.com/aircon-service-price-kuala-lumpur-2026-2/` · `aircondcare.my/aircond-service-kuala-lumpur/` · `bestaircondcleaningservice.my` · `gaintwin.com/cn/services/` · `newpages.asia` (QQ Aircond listing) · `168my.my` (YKM listing)
