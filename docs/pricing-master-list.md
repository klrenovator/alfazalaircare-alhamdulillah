# Master price list — how pricing works on this site

Every price on alfazalaircare.com comes from one file. No page, card, FAQ, blog post,
calculator or schema block types an amount of its own.

```
Google Sheet "Alfazal_Air_Care_Simple_Price_List"
        │  (id 1mO1dPbcvOs1KWfCTKcZ1qqBgBVK4hr_wJhDv8eYjUdo, tab "Price List")
        ▼
scripts/data/price-list-sheet.tsv    ← the tab, copied out as TSV (columns A:G, nothing typed)
        │
        ▼
scripts/import-master-price-list.mjs ← npm run import:prices
        ▼
lib/pricing/price-list.json          ← verbatim, one object per sheet row, 96 rows
lib/pricing/price-list-retired.json  ← rows removed on 30 Nov 2026, each with a reason (not imported)
        ▼
lib/pricing/index.ts                 ← types, lookups, formatting, calculations
        ▼
pricing page · service pages · home page · calculators · search · structured data
```

## The rules the code enforces

1. **The sheet is the source of truth.** Service names, specifications, price types and
   units are transcribed exactly. Nothing is rounded, averaged, bucketed or estimated.
2. **The tab and the site hold the same rows.** Since the 30 Nov 2026 cleanup the sheet's
   `Price List` tab no longer carries red-cross rows at all, and neither does the JSON: a
   withheld row is not imported. `approved` and the `publicRows` filter remain as a second
   lock, and the importer refuses to run if a wall-mounted row above 3.5 HP ever reappears,
   so a size that is not manufactured cannot get back onto a page.
3. **Price type is preserved.** `Fixed`, `From`, `Range`, `Annual Package` all format
   differently (`ringgit`, `priceText`). A starting price is never presented as final.
4. **No approved figure → no figure.** The surface shows
   "Please contact our team for a quotation" (localised) instead of an invented number.
5. **Categories never mix.** A lookup is by category *and* unit shape *and* HP bracket;
   a 2.0 HP price is never used for a 2.5 HP unit.

## Updating a price

1. Change it in the Google Sheet. A row that should not be published is deleted from the
   tab, not left with a cross.
2. Download the tab (Sheets → File → Download → Tab separated values) over
   `scripts/data/price-list-sheet.tsv`.
3. `npm run import:prices` — regenerates `lib/pricing/price-list.json` from that file.
4. `npm run audit:prices` — compares every `RM` amount in shipped source with the list.
5. `npm run build` and spot-check `/pricing`, one service page and one calculator.

Nothing else needs touching. If a *new* category appears in the sheet, add its label to
`categoryLabels` in `lib/pricing/index.ts` and decide whether it belongs on the pricing
page (`unitCategories` / `itemCategories`) or a service page (`priceCategoryByRoute`).

## Retired rows

The 148-row import that this repo started with contained 52 rows that are not on the
website. All 52 were removed from the live dataset on 30 November 2026 and are recorded,
with the reason attached to each row, in `lib/pricing/price-list-retired.json` — a file
nothing imports.

| Reason they are not published | Rows |
|---|---|
| Wall-mounted 4.0 HP and above: units that size are not manufactured | 11 |
| Window units: not a service this business offers | 5 |
| Reinstallation: retired, priced as dismantling + installation | 6 |
| Flat gas refills: superseded by per-PSI pricing after a leak check | 3 |
| Additional charges (inspection, surcharge, disposal, access): confirmed per booking | 8 |
| Other rows the owner never approved (compressor replacement bands, extra materials, wall installation at 2.5–3.5 HP) | 19 |
| **Total** | **52** |

Live dataset today: **96 rows**, which is exactly what the sheet's `Price List` tab holds —
8 normal servicing, 8 chemical wash, 7 overhaul, 8 installation, 6 dismantling, 6 relocation,
12 gas and troubleshooting, 11 parts and repairs, 5 PCB, 1 compressor, 17 extra materials and
7 maintenance contracts. `/llms.txt` states the same count, so the AI price file, the site
and the sheet can be compared line for line.

## Calculated packages

**Chemical overhaul** is defined by the owner as *dismantling + chemical service +
reinstallation*. The sheet states an approved overhaul package price for every wall and
cassette bracket, and that stated figure is what the site publishes:
wall 640 / 780 / 890, cassette 780 / 880 / 1,070 / 1,250 (sheet figures, confirmed as
master on 30 Nov 2026). Each package equals dismantling + chemical wash + installation for
the same unit and capacity. The site never derives an overhaul total from the component rows;
`overhaulBreakdown()` exists only to compare them.

**Relocation** is published, and it is computed rather than typed:

```
relocation = dismantling (by HP) + RM 50 transportation + installation (by HP)
```

- Transportation is **RM 50 per move** (owner instruction, 30 Nov 2026), held in
  `RELOCATION_TRANSPORT_RM`; it is added inside `relocationQuotes()`, never typed on a page.
- **Reinstalling in the same place** is the same dismantling-plus-installation sum without
  the transport charge (`reinstallationTotal()`); the sheet's reinstallation rows were
  retired on 30 Nov 2026 and no reinstallation price is published as its own product.
- **Rows follow the sheet's own relocation bands**, written exactly as the owner wrote them:
  cassette `1.0–2.5`, `3.0–4.5`, `5.0–6.0`. The dismantling figure shown against each band
  is the sheet's dismantling row for that same band (200 / 280 / 350).
- Where one relocation band contains more than one installation band (cassette 1.0–2.5 holds
  1.0–1.5 and 2.0–2.5), the installation price and the total are shown as a **range** rather
  than inventing a single figure.
- **Wall-mounted 4.0 HP and above does not exist**: those units are not manufactured (owner
  instruction, 30 Nov 2026), so every such row was deleted from the sheet, from the dataset
  and from the site. `MAX_PUBLISHED_WALL_HP` still blocks such a row at render time, and the
  importer refuses to load one, in case a future edit reintroduces it.

Published totals: wall 530 / 620 / 690; cassette 640–700 / 850–910 / 1,050 — the same
figures the sheet's own Relocation column now carries, and each one equals its three parts.

## AI-facing price file

`/llms.txt` (served by `app/llms.txt/route.ts`) is generated from this dataset at build
time — same helpers, same rows, no hand-typed figures. It carries every published table, the
relocation formula and totals, the rules about `From` / `Range` prices, and two refusals: no
window-unit work, and a quotation instead of a guess wherever the sheet has no approved row.

## Non-price `RM` figures that are allowed to exist

`: `npm run audit:prices` reports them separately. They are arithmetic, not rates:
electricity cost per kWh and computed monthly bills, inverter-savings maths,
repair-versus-replacement examples, and one competitor-ad reference in a blog post.
