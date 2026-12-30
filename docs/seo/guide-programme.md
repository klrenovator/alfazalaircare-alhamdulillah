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

## Batch 2a — four live

The eight planned for batch 2 were checked against the 121 live posts; four
survived as written, and the other four move to batch 2b unchanged.

| Post | The question | The check it teaches |
| --- | --- | --- |
| `kitchen-aircond-grease` | Why does a kitchen unit clog twice as fast? | Grease cures rather than sits; the cadence follows the cooking — 6 months for frying, 6–9 for daily stir-fry, annually for boiling and steaming |
| `dry-mode-aircond-humidity` | What does the water-drop button do? | Whether the remote allows a setpoint in dry mode — if not, treat it as a timer; and why 26 in dry can beat 24 in cool |
| `furniture-blocking-airflow` | Why is the room cold at the ceiling and warm at the bed? | The tissue test on the return grille, plus two temperature readings that separate heat gain from distribution |
| `pipe-insulation-sweating` | Why is water on the pipe and not in the drain? | Water in a line is the pipe, water in a pool is the drain; and why a top-up would be the wrong answer |

Two editorial points worth keeping:

- The kitchen guide is the first page on the site that argues a **cadence**, not
  a row: the same unit legitimately needs a wash every six months in one home
  and annually in another, and an annual contract sold to a kitchen is selling
  visits rather than cleanliness.
- The furniture guide is free to act on, which is deliberate. It exists so that
  the two failures that feel identical from the bed — a blocked return and a
  matted coil — are separated before anybody books a wash they do not need.

## Batch 2b — four live

| Post | The question | The check it teaches |
| --- | --- | --- |
| `sleep-mode-and-timer` | Do the two bedtime buttons save anything real? | Watch the remote for two hours: a number that climbs is the useful version of sleep mode; a timer that ends before you wake is too short |
| `surge-protection-aircond` | What does a lightning strike do? | Which of your protections is not one — the isolator, the plug fuse and the warranty all fail against a microsecond spike |
| `attic-heat-and-upstairs-rooms` | Why is upstairs always hottest, and still hot at 10pm? | Hand on the ceiling at 9pm, and room temperature at 6pm against 10pm with the unit off |
| `aircond-in-a-sealed-room` | Is it safe to sleep with everything shut? | Leave the door ajar for three nights: if the mornings change, the room was the problem, not the machine |

The sealed-room guide is deliberately not a health page — it says plainly that
persistent headaches are a doctor's question, because a wash is an easy thing to
sell to somebody who needs a window open.

## Batch 3 — specified

| Planned post | The question |
| --- | --- |
| `aircond-long-vacancy` | What do you do with a unit in a flat nobody is living in? |
| `pets-and-aircond-filters` | Hair, dander and a cadence that is not annual |
| `nameplate-reading` | How to read the plate on the indoor unit: capacity, refrigerant, current |
| `fan-vs-aircond-cost` | When a ceiling fan is enough, in ringgit |
| `elderly-and-heat` | Cooling a room for somebody who does not feel the heat |
| `drain-slope-and-trap` | Why the drain must fall, and what gurgling means |
| `door-and-window-gaps` | Why the room will not hold its temperature |
| `aircond-running-continuously` | Is it fine to run a unit 24 hours, as shops do? |

## Status

Batches 1–2b: twelve posts, thirty-six URLs, **129 posts, 2,526 sitemap URLs**,
23/23 QA gates exit 0, quality 98.0 average / 100 median / 0 blocked, 0
duplicate titles or descriptions, 0 orphans.

Two gates caught things worth recording: `post-links.mjs` failed on two posts
that declared only one `related` service, so each gained a second real one
(sleep mode → maintenance, sealed room → chemical wash). And two heroes were
regenerated on inspection — one had returned a window unit, which this site
does not service, and one had a badge moulded into the casing.

Remaining to the 150 target: **21 posts**, starting with the eight in batch 3.
