# Problems — Wave 3, second family

21 new fault pages / **63 URLs**, taking the family from **13 to 34 topics**
(39 → 102 URLs):

```
/problems/gas-leak                    /masalah/bocor-gas
/problems/short-cycling               /masalah/kerap-mula-henti
/problems/wrong-refrigerant           /masalah/gas-salah
```

Sitemap **2322 → 2385**.

```
pages scored   2385      average 98.3      median 100
at or above 85 2385 (100 %)      blocked 0
new pages: min score 94 · max similarity 0.25 · 8–9 inbound each
```

## The 21, and why each one earns a page

Every page here is a distinct fault with its own diagnosis order, its own safe
checks and its own repair-versus-replace arithmetic. Nothing is a synonym of a
page that already exists:

| Group | Pages |
| --- | --- |
| Refrigerant | `gas-leak`, `frequent-gas-top-up`, `wrong-refrigerant` |
| Electrical | `outdoor-unit-not-running`, `burning-smell`, `clicking-noise`, `blinking-light`, `cools-then-warm` |
| Airflow & cooling | `indoor-fan-not-spinning`, `fan-speed-stuck`, `short-cycling`, `one-room-not-cooling`, `undersized-unit` |
| Water & drain | `drain-pump-failure`, `ceiling-stain` |
| Air quality | `mould-in-aircond`, `dust-from-vents` |
| Controls | `wont-turn-off`, `swing-flap-stuck` |
| Noise & cost | `noisy-outdoor-unit`, `high-electricity-bill` |

The near-duplicates were deliberately **not** built: “ice forming” is `freezing`,
“water dripping” is `water-leaking`, “stale air” is `bad-smell`. A synonym page is
the thin page the §5.2 gate exists to stop, and the search engine treats it the
same way.

## What each page carries

1. A headline that states the fault in the reader's words, and a summary that
   says what kind of fault it is — electrical, airflow, water or load.
2. **Five ranked causes**, each with what it does and how it presents.
3. **Three safe self-checks** — the ones a customer can do without tools and
   without risk.
4. **Four diagnostic steps** — what the technician actually measures, named
   (pressures against ambient, superheat, capacitor under load, float and pump
   proved with water, winding resistance tap by tap).
5. **Repair versus replace**, in money terms rather than adjectives.
6. **Three prevention habits** that stop the same fault coming back.
7. **A safety block** where the fault can hurt someone: refrigerant displacing
   air, a burning smell, water above a light fitting, R32 and mixed systems.
8. **Three FAQs** written for that fault, including the one people actually ask
   (“can I just top up?”, “is it dangerous to keep using it?”).
9. A link to the service that fixes it most often, plus a rotating set of six
   sibling faults.

Prices are never invented: where a page needs a number it points at the approved
row on the service or price page rather than quoting a figure of its own.

## The internal-link fix this family forced

`problem-detail` previously showed `problems.slice(0, 6)` as “other problems”.
With 13 pages that was fine; with 34 it would have left the 21 new pages
reachable only from the index and their service page — under the gate's
two-inbound minimum for some of them.

The list is now a **rotating window of six** starting just after the current
page, so every page appears on six others regardless of where it sits in the
array. Measured result: **8–9 contextual inbound links** on every new page, 0
orphans, 0 under-2-inbound.

## Machine files

`problemEntries()` in `lib/seo/aeo.ts` reads the registry, so the 21 pages appear
in `llms-full.txt`, `aeo-faq.txt`, `site-summary.json` and `openapi.json` without
a second list to maintain. `sitemap.xml` gains all 63 URLs with reciprocal
hreflang plus `x-default`.

## Gates

```
quality   2385 pages · avg 98.3 · median 100 · 100 % ≥85 · blocked 0
crawl 0 broken / 0 orphans · internal-links 0 / 0
aeo PASS — six machine files, 2385 URLs, 103 approved price rows
schema 0 collisions · seo 0 issues · a11y 0 issues · titles 0 duplicates
23/23 .qa scripts exit 0 · lint clean · tsc clean
```

`phases` still reports the two pre-existing thin HP single pages
(`/ceiling-cassette-aircond-servicing/2-0-hp` at 693 words and its Malay
equivalent at 562). They are outside this family, they pass the 700-word floor
for their own family only in English, and fixing them means deciding what a
single-HP page is for now that band pages carry the essay — a separate decision,
not a side effect of this wave.

## Next increment for this family

34 is close to the honest ceiling for *faults*: the remaining candidates are
either synonyms of these or belong to the error-code family that already has its
own pages. The next useful step is not more faults but **more guides pointing at
these pages** — each new problem has three or four real questions in it that make
a good 900-word post, and a post gives the fault page a third inbound link from a
different intent.
