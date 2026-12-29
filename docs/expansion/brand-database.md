# Database A — Malaysian air-cond brands

Status: **complete — all 21 brands have published pages** (3 locales each,
810–1018 words per English page, built from `lib/content/brands.ts` and
`lib/content/brands-more-*.ts`, rendered by `components/pages/brand-detail.tsx`
under `/brands/<slug>`, `/jenama/<slug>`, `/brands/<slug>`; hub at
`/brands`). QA after the last batch: crawl 0 broken / 0 orphans, schema 0
collisions, seo 0 duplicate titles or descriptions, a11y 0 issues.

The earlier draft note is kept below for provenance. The
brief says not to assume an international brand is present or supported in
Malaysia, so every row carries a verification state. A brand only gets a page
once it is marked `confirmed` and the owner confirms we service that brand.

**Owner decision (this session):** we service every brand on the brief's list,
so all of them are `confirmed` for servicing and installation. Mitsubishi
Heavy Industries was removed at the owner's request — when we say Mitsubishi
we mean Mitsubishi Electric. Workmanship warranty is **1 month** on every job,
stated the same way on every brand page.

Legend for **state**:

- `confirmed` — sold new in Malaysia and we service it; safe to write pages.
- `legacy` — units still in service, no longer sold new; after-sales only.
- `commercial-only` — sold into projects, not retail; page only if we take that work.

State is `confirmed` for every brand below: the owner has confirmed we service
these brands. The "model range" caveat still applies — a page never names a
model number until it has been seen in a Malaysian catalogue.

## The database

| #   | Brand               | Origin                  | State     | Categories seen in MY                                        | Typical HP | Notes we can state today                                                                                 |
| --- | ------------------- | ----------------------- | --------- | ------------------------------------------------------------ | ---------- | -------------------------------------------------------------------------------------------------------- |
| 1   | Daikin              | Japan                   | confirmed | Wall split, cassette, ceiling-suspended, ducted, multi-split | 1.0–3.0    | Local manufacturing and R&D in Malaysia; widest spare-part availability in the market; R32 ranges common |
| 2   | Panasonic           | Japan                   | confirmed | Wall split, cassette, ducted                                 | 1.0–3.0    | Nanoe air-treatment marketing; strong retail share; R32 ranges                                           |
| 3   | Mitsubishi Electric | Japan                   | confirmed | Wall split, cassette, ducted                                 | 1.0–3.0    | Mr Slim commercial line; quiet-operation reputation; premium pricing                                     |
| 4   | Acson               | Malaysia (Daikin group) | confirmed | Wall split, cassette, ducted, floor-standing                 | 1.0–3.0    | Malaysian brand acquired by Daikin; common in shoplot and office fit-outs                                |
| 5   | Midea               | China                   | confirmed | Wall split, cassette, portable                               | 1.0–2.5    | Aggressive pricing, common in rentals; wide retail presence                                              |
| 6   | Haier               | China                   | confirmed | Wall split, cassette                                         | 1.0–2.5    | Value-to-mid pricing, growing retail share                                                               |
| 7   | Hisense             | China                   | confirmed | Wall split                                                   | 1.0–2.5    | Value pricing; strong in online retail                                                                   |
| 8   | LG                  | Korea                   | confirmed | Wall split, cassette, multi-split                            | 1.0–3.0    | ThinQ smart features; dual-inverter marketing                                                            |
| 9   | Samsung             | Korea                   | confirmed | Wall split, cassette                                         | 1.0–3.0    | WindFree marketing; design-led ranges                                                                    |
| 10  | Sharp               | Japan                   | confirmed | Wall split, cassette                                         | 1.0–2.5    | Plasmacluster air treatment; some very high-efficiency models                                            |
| 11  | Toshiba             | Japan                   | confirmed | Wall split, cassette                                         | 1.0–3.0    | Current Malaysian distributor and model line must be confirmed                                           |
| 12  | Hitachi             | Japan                   | confirmed | Wall split, cassette                                         | 1.0–3.0    | Brand now under Johnson Controls–Hitachi; confirm the retail line                                        |
| 13  | York                | USA (Johnson Controls)  | confirmed | Cassette, ducted, commercial split                           | 1.5–5.0    | Commercial/retail heavy; confirm residential retail availability                                         |
| 14  | Carrier             | USA                     | confirmed | Cassette, ducted, commercial split                           | 1.5–5.0    | Commercial and project supply; confirm what we can service                                               |
| 15  | Gree                | China                   | confirmed | Wall split, cassette                                         | 1.0–3.0    | Large manufacturer; sold through local distributors                                                      |
| 16  | AUX                 | China                   | confirmed | Wall split                                                   | 1.0–2.0    | Newer entrant with growing online presence; confirm distributor                                          |
| 17  | TCL                 | China                   | confirmed | Wall split, portable                                         | 1.0–2.0    | Recent entry; confirm current range                                                                      |
| 18  | Fujitsu General     | Japan                   | confirmed | Wall split                                                   | 1.0–3.0    | Sold through selected dealers; confirm retail line                                                       |
| 19  | Fujiaire            | Malaysia                | confirmed | Wall split                                                   | 1.0–2.5    | Local value brand; confirm model line before naming models                                               |
| 20  | Isonic              | Malaysia                | confirmed | Wall split                                                   | 1.0–2.0    | Local value brand seen in retail; confirm range                                                          |
| 21  | Dunham-Bush         | Malaysia (Seremban)     | confirmed | Ducted, packaged, industrial                                 | 3.0+       | Seremban manufacturing; commercial projects only                                                         |

> **Deliberately excluded:** VRF, VRV, ducted and concealed systems, per the
> owner's instruction — the work is not taken and no prices exist for it. The
> brand table's "types" column lists what the brand sells, not what we service;
> the only place the site mentions these systems is to say they are out of scope.

## What we can say per brand without inventing anything

For each confirmed brand the page may state, with sources recorded:

1. **Identity** — parent company and country of origin.
2. **Presence** — sold in Malaysia, and whether locally manufactured (Daikin,
   Acson) or imported.
3. **Categories** — wall split, cassette, ceiling-suspended, ducted, portable,
   floor-standing; only those actually offered.
4. **HP bands** — from the models seen in Malaysian retail.
5. **Refrigerant** — R32 / R410A / R22 by generation; never a claim that a
   specific model uses a specific gas without a model number.
6. **Installation considerations** — pipe sizes, drain routing, condensate
   pumps on cassettes, bracket rules, nothing brand-invented.
7. **Serviceability** — parts availability, common failure points we actually
   see, and whether specialist equipment is needed.

## What we will not state

- A model number we have not seen in a Malaysian catalogue.
- A specification (BTU, wattage, sound level) without a manufacturer sheet.
- That one brand "needs" a chemical wash more than another — cleaning follows
  unit condition, not the badge.
- A warranty length; the owner must confirm terms brand by brand.

## Page opportunity per brand

| Page                           | Created when                   | Why                                                                      |
| ------------------------------ | ------------------------------ | ------------------------------------------------------------------------ |
| `/brands/<brand>/installation` | State = confirmed              | Installation intent is real for every brand sold new                     |
| `/brands/<brand>/servicing`    | State = confirmed              | Service intent is real for every installed unit                          |
| `/brands/<brand>/repair`       | Only top 4 brands + evidence   | Repair intent concentrates on the brands with the largest installed base |
| `/brands/<brand>` (hub)        | With the first two child pages | Parent for internal linking and breadcrumbs                              |

Draft priority for brand pages (tier 1): Daikin, Panasonic, Mitsubishi Electric,
Acson. Tier 2: Midea, LG, Samsung, Sharp, Haier, Hisense, Gree.
Tier 3 (after confirmation): Toshiba, Hitachi, York, Carrier, AUX, TCL,
Fujitsu, Fujiaire, Isonic. Dunham-Bush only after the owner confirms
commercial service capability.

## Cannibalisation rules

- The brand installation page owns "&lt;brand&gt; aircond installation" plus
  model-family and price questions **for that brand**. The generic
  `/services/installation` page keeps the "how installation works" intent and
  links down to brands.
- The brand servicing page owns "&lt;brand&gt; aircond service" and
  brand-specific maintenance questions. It links to the generic servicing,
  chemical wash and gas pages rather than repeating them.
- No brand page repeats the 25-section list as prose. It carries the sections
  where that brand genuinely differs, and links to the generic page for the rest.
