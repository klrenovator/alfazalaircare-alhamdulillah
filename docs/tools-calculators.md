# Aircon calculators & estimators (Batch 1)

Eight interactive tools, each with its own page in English, Bahasa Melayu and
中文, plus a directory at `/aircon-calculators`. Everything the calculators use
is in one place, and nothing on a page is a placeholder: every figure is
computed from a documented input or read from the published price list.

---

## 1. Where everything lives

| Concern | File |
| --- | --- |
| Editable numbers (tariff, load factors, price tables, ladder) | `lib/tools/config.ts` |
| Pure maths — no React, no imports beyond the config | `lib/tools/calc.ts` |
| Directory data: slugs, titles, categories, icons, metadata, related links | `lib/tools/registry.ts` |
| Interface strings in three languages, plus number formatting | `lib/tools/i18n.ts` |
| Long-form page copy (intro, method, example, notes, FAQs) | `lib/content/tools*.ts` |
| Shared UI primitives | `components/tools/parts.tsx` |
| One component per calculator | `components/tools/*.tsx` |
| Slug → component map | `components/tools/registry.tsx` |
| Search + category filter for the hub | `components/tools/tools-directory.tsx` |
| Page shells and structured data | `components/pages/tool-page.tsx`, `components/pages/tools-hub.tsx` |
| Routes | `app/(site)/[locale]/tools/[slug]/page.tsx`, `app/(site)/[locale]/aircon-calculators/page.tsx` |

The calculator components are the only client-side code. Pages, metadata,
breadcrumbs, JSON-LD and the long-form copy are all server-rendered so the text
is in the initial HTML for crawlers.

## 2. Architecture in one paragraph

`registry.ts` is the single source of truth for what exists. A tool has a
`status` of `live` or `planned`; only `live` tools are rendered, linked,
sitemapped or given static params. The route looks the component up in
`components/tools/registry.tsx` by slug, so routing never needs editing when a
tool is added. Slugs are identical in all three locales — only the prefix
changes (`/tools/x`, `/ms/tools/x`, `/zh/tools/x`) — which keeps hreflang
generation trivial and avoids three parallel slug tables.

## 3. The numbers

### Cooling load (`estimateBtu`)

```
base      = area_m2 × roomDensity(roomType)          // 600–850 BTU/m²·h
height    = base × 0.035 × ((ceilingM − 2.7) / 0.3)  // only above 2.7 m
occupants = max(0, people − 2) × 400
windows   = windows × 600 × sunFactor(0.6 | 1.0 | 1.35)
equipment = equipmentLevel × 600                      // few / several / heavy
total     = max(5,000, (base + height + occupants + windows + equipment) × insulation)
```

`insulation` is 1.15 (poor), 1.0 (average) or 0.9 (good). The recommendation
rounds **up** to the next standard capacity — 9,000, 10,000, 12,000, 18,000,
24,000, 30,000, 36,000 BTU/hr — and horsepower is then read from the
capacity→HP map. It is never `BTU ÷ 9,000`: a 24,000 BTU/hr unit is sold as
2.5 HP in Malaysia, and dividing would call the same room 3.0 HP.

### Electricity (`energyCost`)

```
kWh/day   = kW × hoursPerDay × units
kWh/month = kWh/day × daysPerMonth
cost      = kWh × tariff
```

The default tariff (RM 0.52/kWh) is a blended domestic assumption, editable in
the UI and disclosed on the page. It is not presented as a TNB rate.

### Inverter payback (`inverterSavings`)

```
inverterCost   = standardCost × (1 − savingPct)
monthlySaving  = standardCost − inverterCost
paybackMonths  = ceil(priceDifference / monthlySaving)
```

The saving percentage is the one assumption in the model, so it is a slider
(5–50 %, default 25 %) rather than a claim.

### Price lookup (`lookupPrice`)

Exact row match on the published per-unit table. If the combination is not in
the table the function returns `listed: false` and the component renders a
"quoted after a site check" panel — never an interpolated or invented figure.

### Repair or replace (`repairVsReplace`)

```
repairPerYear      = quote / remainingYears
replacementPerYear = (installedPrice / 8) − annualRunningSaving
verdict            = cheaper per year wins; |gap| < ~8 % → "too close to call"
```

An old unit that is already past the planning horizon is downgraded to "close"
even when the arithmetic favours repairing, because the next failure usually
arrives before the money is recovered.

## 4. Safety policy (troubleshooting assistant)

- Eight symptoms, two follow-up questions each, three options per question.
- Every option carries a cause and an urgency score: 0 monitor, 1 book a visit,
  2 stop using and call. The result takes the **highest** score, so one
  dangerous answer is enough.
- The assistant never asks anyone to open a panel, touch wiring or handle
  refrigerant. Checks are limited to filters, remotes, drain outlets and
  looking at the outdoor unit.
- Burning or chemical smell, sparks, water near electrics and a breaker that
  keeps tripping all route to "stop using it".

## 5. Adding a ninth tool

1. Add a `ToolDef` to `lib/tools/registry.ts` with `status: "live"`, tri-locale
   `title` / `short` / `benefit` / `metaTitle` / `metaDescription`, plus
   `related` slugs and `services` route keys. Keep the meta description inside
   80–175 SERP-width units (CJK counts double).
2. Add any new numbers to `lib/tools/config.ts` and the maths to
   `lib/tools/calc.ts` — keep `calc.ts` free of React and imports.
3. Build the component in `components/tools/` using the primitives in
   `parts.tsx`, with its own tri-locale `copy` object. Reuse `ToolActions` so
   the WhatsApp message carries the visitor's inputs.
4. Register it in `components/tools/registry.tsx`.
5. Add the long-form copy to `lib/content/tools*.ts`: `intro`, `steps`,
   `method`, `example`, `notes`, three FAQs.

Then run the checks below. Nothing else needs touching: static params, sitemap,
hreflang, breadcrumbs, the hub filter and internal links all read from the
registry.

## 6. Checks

```bash
./node_modules/.bin/tsc --noEmit
./node_modules/.bin/eslint .
./node_modules/.bin/next build
./node_modules/.bin/next start -H 0.0.0.0 -p 3310 &
node .qa/audit-full.mjs     # expects issues: 0
node .qa/schema.mjs         # expects no @id collisions
node .qa/a11y.mjs           # expects issues: 0
node .qa/tool-words.mjs     # tri-locale depth per tool page
```

The audit classifies `/tools/<slug>` as the `tool` family and `/aircon-calculators`
as `toolsHub`, both with word floors and a required FAQPage.

## 7. Known limits and owner decisions

- **Prices need sign-off.** The estimator figures are transcribed from the
  published rate card in `lib/content/pricing.ts`. They are correct as
  transcribed, but the owner should confirm them before the tools are promoted.
- **No public phone number.** `lib/site.ts` still treats the number as a
  placeholder, so the WhatsApp button falls back to `/contact`. Supplying the
  real number turns every calculator into a direct WhatsApp lead with the
  inputs already written into the message.
- **Admin UI is not built.** "Admin-editable" currently means one typed config
  file, not a database and not a settings screen. That is deliberate for batch
  1: it keeps the numbers reviewable in a pull request. A settings screen would
  need auth, audit logging and a datasource first.
- **Estimates are estimates.** Every calculator carries the "this is an
  estimate, not a quotation" strip, and the estimators say plainly which work
  has to be priced after a site visit.
