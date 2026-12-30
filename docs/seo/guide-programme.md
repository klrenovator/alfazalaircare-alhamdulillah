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

## Batch 3 — eight live

The batch that took the site from 129 to **137 posts**. Three of the eight were
renamed from the spec so the slug carries the category word a reader would
search with (`aircond-nameplate-reading`, `ceiling-fan-vs-aircond-cost`,
`aircond-drain-slope-and-trap`).

| Post | The question | The check it teaches |
| --- | --- | --- |
| `aircond-long-vacancy` | What do you do with a unit in a flat nobody is living in? | Idle is not safe — no self-dry cycle, so residual moisture is a growth medium; the pre-departure fan-only thirty minutes, and the return ritual of a torch on the coil and a look at the outdoor grille for nests |
| `pets-and-aircond-filters` | Why does a home with animals need a different cadence? | Two-weekly rinses and a wash every six months; the felt on the coil face and the blower wheel, which a filter cannot catch |
| `aircond-nameplate-reading` | What does the plate on the side of the machine say? | Four lines — capacity in the HP band, refrigerant, rated current, model code — and why a photo of the plate turns an estimate into a quotation |
| `ceiling-fan-vs-aircond-cost` | When is a fan enough? | A fan moves air and removes neither heat nor water; 25 °C plus a fan on low beats 22 °C with no fan on both comfort and running cost |
| `elderly-and-heat` | How do you cool a room for somebody who does not feel the heat? | A thermometer at sitting height read at 3pm, 8pm and 2am — the person is the wrong instrument, and the overnight reading is the ignored one |
| `aircond-drain-slope-and-trap` | Why must the drain fall, and what does gurgling mean? | One centimetre per metre, continuously; the cup-of-water test; a level section is worse than a shallow one |
| `door-and-window-gaps` | Why will the room not hold its temperature? | A torch at the door and window edges on a still day; the gap under a bedroom door is often the largest uncontrolled opening in the room |
| `aircond-running-continuously` | "It never stops" — which of the three is it? | The air-out temperature drop separates them: 8–10 °C is a healthy machine that the room is beating, 3–4 °C is a machine that needs a fault-find |

Three editorial points worth keeping:

- **The batch deliberately contains two pages that end in "not our work".**
  Door and window seals are a hardware-shop purchase, and the elderly page
  stops where medicine starts. Both say so in the body, not in a footnote.
- **`aircond-running-continuously` reframes the complaint rather than the
  machine.** Three different things are said with one sentence, and two of the
  three are normal; the page's whole value is the separation.
- **`ceiling-fan-vs-aircond-cost` carries no tariff figure.** The electricity
  guides already do the arithmetic; this page is about which machine runs at
  all, so the two do not compete for the same query.

## Status

Batches 1–3: twenty posts, sixty URLs, **137 posts, 2,550 sitemap URLs**, 23/23
QA gates exit 0, quality 98.0 average / 100 median / 0 blocked, 0 duplicate
titles or descriptions, 0 orphans, 283 inbound non-blog links (median 1, max 19).

Gates caught three things worth recording across the four batches:
`post-links.mjs` failed on four posts that declared only one `related` service,
so each gained a second real one; a `related.posts` key was written to a slug
that did not exist twice, which the link gate found; and three heroes were
regenerated on inspection — one window unit, one moulded badge, and one drain
photographed running *level*, which is the exact fault the article describes.

Remaining to the 150 target: **13 posts**, batch 4 not yet specified.
