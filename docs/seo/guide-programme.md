# The evergreen guide programme — 117 → 150

`docs/seo/enterprise-seo-architecture-2026-11-30.md` sets the target for this
family at **150 posts** ("Guides / blog | 84 | 150 | +66 evergreen technical
guides"). The 84 was the count when that document was written; the site stood at
**117 posts** when this programme opened, so the remaining work is **+33**.

These are not more symptom pages. Symptoms are covered by the 34 problem pages
and the troubleshooting cluster; comparisons are closed at 30 pairs; pricing has
its own wave. What the blog is thin on is the **mechanism and the setting** —
the pages a reader lands on before they have a fault, and the pages a fault guide
can link back to when the reader needs to understand the machine.

## The rule for each guide

1. **One question, answerable in a sentence**, and the sentence is in the
   excerpt.
2. **A mechanism or a measurement, not an opinion.** Every guide has to leave
   the reader able to check something themselves — a temperature drop, a colour
   on a fin, a gauge holding, a shade on a window.
3. **Published rows only.** Any ringgit figure is read from
   `lib/pricing/price-list.json`; `aeo.mjs` cross-checks them on every run.
4. **Say what we do not do.** Fin coatings, glazing film, electrical spurs,
   system flushes, coil-only replacement — each of these appears in a guide only
   as an honest boundary, never as a service.
5. Three locale bodies written as three arguments, five FAQs each, one table,
   one 1200×630 hero with translated alt text, real RouteKeys in `related`.

## Batch 1 — four live

| Post | The question | The check it teaches |
| --- | --- | --- |
| `how-an-aircond-works` | What is actually happening inside the box? | The 8–10 °C drop between room air and supply air; why 16 °C cannot cool faster; why the outdoor half is half the machine |
| `aircond-vacuum-and-nitrogen` | Why does installation day have invisible steps? | Whether a pump and a gauge appear on site, and whether the gauge holds after the pump stops |
| `west-facing-room-aircond` | Why is one room never cold at 3pm? | Two temperature readings in one day — a drop that sags only in the afternoon is heat gain, not a fault |
| `coastal-aircond-corrosion` | What does salt air do, and when should I look? | White powder on the fins, green at a copper joint, rust with a gap at the wall, green film on the outdoor board |

`how-an-aircond-works` is deliberately a pillar: the fault guides already explain
what to do, and this one explains the loop they are all sitting on. The other
three are the first technical guides on the site that are about **the building
and the installation** rather than the machine's symptoms.

## Batch 2 — the next eight, already specified

Each is checked against the 121 live posts before writing; if two collapse into
one argument, one ships and the other is recorded here as dropped.

| Planned post | The question | Notes |
| --- | --- | --- |
| `kitchen-aircond-grease` | Why does a kitchen unit clog twice as fast? | Grease is not dust; a wash cadence that follows cooking, not the calendar |
| `dry-mode-in-malaysian-humidity` | What does the water-drop button actually do? | Latent load; why dry mode is slower and sometimes the right answer |
| `sleep-mode-and-timer` | Do sleep mode and the timer save anything real? | Setpoint ramps, and what they do to a bedroom at 3am |
| `furniture-blocking-airflow` | Why is the room cold at the ceiling and warm at the bed? | Return path, not just supply; louvre direction and a wardrobe in the way |
| `pipe-insulation-sweating` | Why is the pipe dripping in the wall chase? | Insulation RM 9/ft, casing RM 15/ft, and the difference between a drip and a leak |
| `surge-protection-aircond` | What does a lightning strike do to an air-cond? | Board rows RM 350–1,500; why the isolator is not surge protection |
| `attic-heat-and-upstairs-rooms` | Why is the upstairs room always the hottest? | Roof heat gain, insulation as building work, and what capacity cannot fix |
| `aircond-in-a-sealed-room` | Is it safe to sleep with the door and windows shut? | Recirculation, CO₂, and the one crack that matters |

## Status

Batch 1: four posts, twelve URLs, **121 posts, 2,502 sitemap URLs**, 23/23 QA
gates exit 0, quality 98.0 average / 100 median / 0 blocked, 0 duplicate titles
or descriptions, 0 orphans. Heroes inspected at 1200×630.

Remaining to the 150 target: **29 posts**, in batches of four to eight, each
recorded here with what shipped and what was dropped.
