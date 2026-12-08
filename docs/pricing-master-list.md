# Master price list — how pricing works on this site

Every price on alfazalaircare.com comes from one file. No page, card, FAQ, blog post,
calculator or schema block types an amount of its own.

```
Google Sheet "Alfazal_Air_Care_Simple_Price_List"
        │  (id 1mO1dPbcvOs1KWfCTKcZ1qqBgBVK4hr_wJhDv8eYjUdo, tab "Price List")
        ▼
scripts/import-master-price-list.py
        ▼
lib/pricing/price-list.json          ← verbatim transcription, one object per sheet row
        ▼
lib/pricing/index.ts                 ← types, lookups, formatting, calculations
        ▼
pricing page · service pages · home page · calculators · search · structured data
```

## The rules the code enforces

1. **The sheet is the source of truth.** Service names, specifications, price types and
   units are transcribed exactly. Nothing is rounded, averaged, bucketed or estimated.
2. **A red cross means withheld.** The owner marks a row with ❌ in column H of the sheet;
   the importer stores `approved: false`. `publicRows`, `unitGroups`, `findUnitRow` and
   `calculatorTable()` all filter on it, so a withheld row cannot reach a page even by
   accident. The ❌ character itself is never rendered.
3. **Price type is preserved.** `Fixed`, `From`, `Range`, `Annual Package` all format
   differently (`ringgit`, `priceText`). A starting price is never presented as final.
4. **No approved figure → no figure.** The surface shows
   "Please contact our team for a quotation" (localised) instead of an invented number.
5. **Categories never mix.** A lookup is by category *and* unit shape *and* HP bracket;
   a 2.0 HP price is never used for a 2.5 HP unit.

## Updating a price

1. Change it in the Google Sheet (keep the red-cross convention for withheld rows).
2. `npm run import:prices` — regenerates `lib/pricing/price-list.json`.
3. `npm run audit:prices` — compares every `RM` amount in shipped source with the list.
4. `npm run build` and spot-check `/pricing`, one service page and one calculator.

Nothing else needs touching. If a *new* category appears in the sheet, add its label to
`categoryLabels` in `lib/pricing/index.ts` and decide whether it belongs on the pricing
page (`unitCategories` / `itemCategories`) or a service page (`priceCategoryByRoute`).

## Withheld (red-cross) rows, by category

| Category | Rows | Withheld |
|---|---|---|
| Normal Servicing | 11 | 3 (wall 4.0–5.0 — no such unit size, wall 5.5–6.0, window) |
| Chemical Wash | 11 | 3 (wall 4.0–5.0, wall 5.5–6.0, window) |
| Chemical Overhaul | 8 | 1 (wall 4.0–5.0 — no such unit size) |
| New Installation | 16 | 8 (wall 2.5/3.0/3.5/4.0–4.5/5.0–5.5/6.0, window ×2) |
| Dismantling | 8 | 2 (wall 4.0–5.0, window) |
| Reinstallation | 7 | **7 (all)** |
| Relocation | 7 | 0 — but every row is priced 0 with type "need to change", so none is publishable |
| Gas & Troubleshooting | 17 | 5 (three full refills, compressor diagnosis ×2) |
| Parts & Repairs | 16 | 5 |
| PCB | 5 | 0 |
| Compressor | 5 | 4 (all replacements) |
| Extra Materials | 22 | 5 |
| Additional Charges | 8 | **8 (all)** |
| Maintenance Contracts | 7 | 0 |

Total: **148 rows, 97 approved, 51 withheld.**

On 30 Nov 2026 the owner asked for the sheet itself to be cleaned to match the website.
The `Price List` tab now holds **96 live rows** — every withheld row deleted, reinstallation
retired, wall 4.0–5.0 HP removed and relocation replaced by its six published band totals.
This repo keeps the full 148-row import (with the `approved` flag) as the audit trail, so
the withheld figures are still on record even though nothing renders them.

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
  the transport charge (`reinstallationTotal()`); the sheet's reinstallation rows stay
  withheld and no reinstallation price is published as its own product.
- **Rows follow the sheet's own relocation bands**, written exactly as the owner wrote them:
  cassette `1.0–2.5`, `3.0–4.5`, `5.0–6.0`. The dismantling figure shown against each band
  is the sheet's dismantling row for that same band (200 / 280 / 350).
- Where one relocation band contains more than one installation band (cassette 1.0–2.5 holds
  1.0–1.5 and 2.0–2.5), the installation price and the total are shown as a **range** rather
  than inventing a single figure.
- **Wall-mounted 4.0–5.0 HP is not published at all**: wall-mounted units are not made in
  that size (owner instruction, 30 Nov 2026). `NON_EXISTENT_BANDS` in the engine keeps the
  row off every surface.

Published totals: wall 530 / 620 / 690; cassette 640–700 / 850–910 / 1,050.

## AI-facing price file

`/llms.txt` (served by `app/llms.txt/route.ts`) is generated from this dataset at build
time — same helpers, same rows, no hand-typed figures. It carries every published table, the
relocation formula and totals, the rules about `From` / `Range` prices, and two refusals: no
window-unit work, and a quotation instead of a guess wherever the sheet has no approved row.

## Non-price `RM` figures that are allowed to exist

`: `npm run audit:prices` reports them separately. They are arithmetic, not rates:
electricity cost per kWh and computed monthly bills, inverter-savings maths,
repair-versus-replacement examples, and one competitor-ad reference in a blog post.
