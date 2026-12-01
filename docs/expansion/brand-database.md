# Database A — Malaysian air-cond brands

Status: **draft for owner confirmation.** Nothing here is published yet. The
brief says not to assume an international brand is present or supported in
Malaysia, so every row carries a verification state. A brand only gets a page
once it is marked `confirmed` and the owner confirms we service that brand.

Legend for **state**:
- `confirmed` — sold new in Malaysia and we service it; safe to write pages.
- `verify-range` — sold in Malaysia, but the current distributor and model
  range must be confirmed before a page names models.
- `legacy` — units still in service, no longer sold new; after-sales only.
- `commercial-only` — sold into projects, not retail; page only if we take that work.

## The database

| # | Brand | Origin | State | Categories seen in MY | Typical HP | Notes we can state today |
|---|-------|--------|-------|----------------------|-----------|--------------------------|
| 1 | Daikin | Japan | confirmed | Wall split, cassette, ceiling-suspended, ducted, multi-split | 1.0–3.0 | Local manufacturing and R&D in Malaysia; widest spare-part availability in the market; R32 ranges common |
| 2 | Panasonic | Japan | confirmed | Wall split, cassette, ducted | 1.0–3.0 | Nanoe air-treatment marketing; strong retail share; R32 ranges |
| 3 | Mitsubishi Electric | Japan | confirmed | Wall split, cassette, ducted | 1.0–3.0 | Mr Slim commercial line; quiet-operation reputation; premium pricing |
| 4 | Mitsubishi Heavy Industries | Japan | verify-range | Wall split, cassette | 1.0–3.0 | Distinct company from Mitsubishi Electric; must not be described as the same brand |
| 5 | Acson | Malaysia (Daikin group) | confirmed | Wall split, cassette, ducted, floor-standing | 1.0–3.0 | Malaysian brand acquired by Daikin; common in shoplot and office fit-outs |
| 6 | Midea | China | confirmed | Wall split, cassette, portable | 1.0–2.5 | Aggressive pricing, common in rentals; wide retail presence |
| 7 | Haier | China | confirmed | Wall split, cassette | 1.0–2.5 | Value-to-mid pricing, growing retail share |
| 8 | Hisense | China | confirmed | Wall split | 1.0–2.5 | Value pricing; strong in online retail |
| 9 | LG | Korea | confirmed | Wall split, cassette, multi-split | 1.0–3.0 | ThinQ smart features; dual-inverter marketing |
| 10 | Samsung | Korea | confirmed | Wall split, cassette | 1.0–3.0 | WindFree marketing; design-led ranges |
| 11 | Sharp | Japan | confirmed | Wall split, cassette | 1.0–2.5 | Plasmacluster air treatment; some very high-efficiency models |
| 12 | Toshiba | Japan | verify-range | Wall split, cassette | 1.0–3.0 | Current Malaysian distributor and model line must be confirmed |
| 13 | Hitachi | Japan | verify-range | Wall split, cassette | 1.0–3.0 | Brand now under Johnson Controls–Hitachi; confirm the retail line |
| 14 | York | USA (Johnson Controls) | verify-range | Cassette, ducted, commercial split | 1.5–5.0 | Commercial/retail heavy; confirm residential retail availability |
| 15 | Carrier | USA | verify-range | Cassette, ducted, commercial split | 1.5–5.0 | Commercial and project supply; confirm what we can service |
| 16 | Gree | China | confirmed | Wall split, cassette | 1.0–3.0 | Large manufacturer; sold through local distributors |
| 17 | AUX | China | verify-range | Wall split | 1.0–2.0 | Newer entrant with growing online presence; confirm distributor |
| 18 | TCL | China | verify-range | Wall split, portable | 1.0–2.0 | Recent entry; confirm current range |
| 19 | Fujitsu General | Japan | verify-range | Wall split | 1.0–3.0 | Sold through selected dealers; confirm retail line |
| 20 | Fujiaire | Malaysia | verify-range | Wall split | 1.0–2.5 | Local value brand; confirm model line before naming models |
| 21 | Isonic | Malaysia | verify-range | Wall split | 1.0–2.0 | Local value brand seen in retail; confirm range |
| 22 | Dunham-Bush | Malaysia (Seremban) | commercial-only | Ducted, packaged, industrial | 3.0+ | Seremban manufacturing; commercial projects only |

> **Deliberately excluded:** any VRF/VRV content, per the owner's instruction.
> No page, section, FAQ or internal link will mention VRF or VRV systems.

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

| Page | Created when | Why |
|------|--------------|-----|
| `/brands/<brand>/installation` | State = confirmed | Installation intent is real for every brand sold new |
| `/brands/<brand>/servicing` | State = confirmed | Service intent is real for every installed unit |
| `/brands/<brand>/repair` | Only top 4 brands + evidence | Repair intent concentrates on the brands with the largest installed base |
| `/brands/<brand>` (hub) | With the first two child pages | Parent for internal linking and breadcrumbs |

Draft priority for brand pages (tier 1): Daikin, Panasonic, Mitsubishi Electric,
Acson. Tier 2: Midea, LG, Samsung, Sharp, Haier, Hisense, Gree.
Tier 3 (after confirmation): Toshiba, Hitachi, York, Carrier, AUX, TCL,
Fujitsu, Fujiaire, Isonic. Mitsubishi Heavy and Dunham-Bush only after the
owner confirms service capability.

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
