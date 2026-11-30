# Competitor content audit — Klang Valley air-cond servicing

**Date:** 1 December 2026
**Purpose:** find out what the competitors publish, so we cover the same
ground with better answers rather than guessing at topics.

Four sites were read in full: `klrenovator.com`, `acservice.my`
(the `.com` domain redirects), `aircondcare.my`, and `sahabataircond.com`.
Two local directories also surfaced during search and were used to confirm
coverage language rather than as content sources.

---

## What the competitors actually do

| Site | Posts | Languages | Local pages | Notes |
| --- | --- | --- | --- | --- |
| klrenovator.com | ~30 | English only | Service-area pages exist, blog carries one local guide | Very consistent internal linking; every post links to services and pricing |
| acservice.my | ~40 | **English + Malay**, post-by-post mixed | "Top aircond service in <area>" as a *blog* post per city | Malay posts are not translations — they are written natively, with different examples |
| aircondcare.my | ~15 | Malay only | None | Strongest on water-leak content; quotes internal case data |
| sahabataircond.com | ~10 | Malay, colloquial ("kau", "tak") | Local tips per city | Weakest technically but ranks on local intent |

### Three observations that shaped our plan

**1. Nobody publishes at real depth in three languages.** klrenovator is
English-only. acservice.my does two, inconsistently. Every Vietnamese-style
"translate the English post" approach is visible and reads badly — the Malay
posts on acservice.my have their own structure, their own prices and their own
examples, which is why they work. That is the bar for our Malay and Chinese.

**2. Local intent is being served by *blog posts*, not location pages.**
acservice.my ranks for "aircond service Klang" with a 2,000-word blog article
titled "Top Aircond Service in Klang 2026", not with a location page. That
suggests the intent is *comparison*, not *place*. Our location pages answer
"who does this here and what breaks here" — which is a different and better
job, but it means our location pages must carry genuine local detail or they
will lose to a comparison article.

**3. The strongest competitor content quotes numbers.** drain blockages being
"80% of cases", "water leaks spike 60% in monsoon", "capacitor replacement
RM120–150". Specificity is what makes it quotable and linkable. Our posts
should do the same wherever we can stand behind the figure, and say so plainly
when we cannot.

---

## Their topic inventory, deduplicated

Grouped by intent. "Covered" means we already had a page for it before this
pass; the rest is what this batch adds.

### Service explanation
| Topic | Who has it | Ours |
| --- | --- | --- |
| Chemical wash vs chemical overhaul | all four | covered |
| Chemical wash vs basic service | acservice, klrenovator | **added** |
| What a basic service actually includes | klrenovator, acservice | **added** |
| When a wash is not enough (5 signs for overhaul) | klrenovator | **added** |
| Air-cond installation: what good looks like | klrenovator, acservice | covered (service page) |
| Dismantle and relocate | klrenovator | **added** |
| Post-renovation cleaning | acservice | **added** |
| Chemical wash price breakdown by HP | klrenovator, acservice | covered (`/pricing`) |

### Cost and running
| Topic | Who has it | Ours |
| --- | --- | --- |
| Electricity cost per month | acservice, klrenovator | **added** |
| 12 ways to cut the bill | klrenovator | **added** |
| Service price guide 2026 | both | covered (`/pricing`) |
| Installation cost guide | acservice | **added** |

### Faults
| Topic | Who has it | Ours |
| --- | --- | --- |
| Not cold — causes | klrenovator, acservice | covered (`/problems/not-cooling`) |
| Water leaking — causes | all four | covered (`/problems/water-leaking`) |
| Noisy — causes | acservice | covered (`/problems/noisy`) |
| Smelly — causes | acservice | covered (`/problems/bad-smell`) |
| **Not cold *after* a service** | acservice | **added** |
| **Blinking light error codes** | acservice | **added** |
| Tripping the breaker | klrenovator | covered (`/problems/tripping`) |
| Air-cond after a flood | acservice | **added** |

### Buying
| Topic | Who has it | Ours |
| --- | --- | --- |
| HP / BTU sizing | all four | covered |
| Inverter vs non-inverter | klrenovator | **added** |
| Best brands 2026 | both | **added** |
| Daikin vs Panasonic | klrenovator | **added** |
| Reading the MEPS energy label | acservice | **added** |
| Full buying guide | both | **added** |
| **How long a unit lasts** | klrenovator | **added** |

### Refrigerant
| Topic | Who has it | Ours |
| --- | --- | --- |
| R22 / R410A / R32 explained | both | covered |
| Gas top-up myths | klrenovator | **added** |
| Gas price by type | acservice | covered (`/pricing`) |

### Maintenance and commercial
| Topic | Who has it | Ours |
| --- | --- | --- |
| How often to service | all four | **added** |
| 12-point yearly checklist | klrenovator | **added** |
| Monsoon prep | acservice | **added** |
| Commercial HVAC / AMC | both | **added** |
| Office air-cond guide | acservice | **added** |

### Local
| Topic | Who has it | Ours |
| --- | --- | --- |
| "Top service in <city>" | acservice (5 cities) | **deliberately not copied** — see below |
| Area-specific servicing guide | klrenovator (1) | served by our area pages |

---

## The one thing we did not copy

acservice.my publishes "Top Aircond Service in Klang 2026" — a comparison
article that concludes, after four paragraphs of "honest, no paid placements",
that acservice.my is the best. It ranks. It is also the kind of page that
ages into a liability: it names competitors, it claims a ranking nobody
audited, and the "2026" in the title means it needs rewriting every year or it
reads as abandoned.

We answer the same query with a location page that says what breaks in that
area, what the buildings are, and what access rules apply. That is a
defensible page in 2029. The plan for Phase 8 growth is to win the comparison
intent with something honest — a page that compares *service tiers*, not
companies — rather than by writing a list where we come first.

---

## What this means for the build

- **Blog count** goes from 3 to 18, covering every competitor topic that has
  real search demand, each in English, Malay and Chinese.
- **Malay and Chinese are written, not translated.** Same facts, different
  structure, local examples, and prices in the same ringgit figures.
- **Every post keeps its own URL per language** — `/blog/<slug>`,
  `/ms/blog/<slug>`, `/zh/blog/<slug>` — with hreflang tying the three
  together, which is the architecture the site already uses.
- **Area coverage** expands from 23 to a full Klang Valley set with a
  taxonomy that matches how people actually describe where they live:
  big city, city, sub-city, town, sub-town, kampung, commercial area.
