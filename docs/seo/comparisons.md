# Comparisons — the wave from 10 to 30

A comparison post is the one blog format where the reader arrives with two
options already in mind. That makes it the easiest page on a service site to
turn into a doorway: pick two brands, list the same six bullet points in both
columns, end with "both are good, call us". Every page in this wave exists
because it answers a question that the two columns actually give different
answers to.

Target: **30 comparison posts** (10 existed before the wave). Status: **24 live**
as of `2026-11-30`. One of the 25 (`ceiling-cassette-vs-ducted`) was withdrawn
on the owner's instruction: ducted, VRV and VRF work is not taken and has no
published rows, so a post comparing against it read as an offer.

## The rule each post has to pass

1. **One named `differentiator`.** A single sentence saying what decides this
   choice — drain pump or gravity drain, nameplate or guesswork, per-unit row or
   surveyed project. If the differentiator would still be true after swapping
   the two names, the post is not worth writing.
2. **A table with a decision column.** Rows are the things a customer can check
   themselves — the nameplate, the ceiling type, the tenancy, the drain route —
   not marketing attributes.
3. **Published prices only.** Rows come from `lib/pricing/price-list.json`. No
   comparison invents a "market average" to sit between two real numbers.
4. **Three locales, reciprocal hreflang**, written as three arguments rather
   than one translated twice. MS and ZH carry the same decision logic, not the
   same sentences.
5. **Five FAQs** answering what the table cannot: what happens when the reader
   is wrong about which side they are on.
6. **`related` links to real RouteKeys** — validated by `.qa/post-links.mjs`
   against `serviceRouteKeys` and the problem registry.
7. **A hero image at 1200×630**, cropped from a wider render, referenced in the
   post object's `image` field with per-locale alt text.

## Live posts

Baseline ten (before this wave): `aircond-amc-vs-one-time-service`,
`aircond-booking-platform-vs-direct`, `aircond-piping-concealed-vs-exposed`,
`authorised-service-centre-vs-independent`, `chemical-wash-vs-basic-service`,
`chemical-wash-vs-overhaul`, `commercial-vs-residential-aircond-service`,
`daikin-vs-panasonic`, `diy-cleaning-vs-chemical-wash`,
`inverter-vs-non-inverter-aircond`.

Added in this wave:

| slug | category | differentiator |
| ---- | -------- | -------------- |
| `mitsubishi-electric-vs-daikin` | guides | Both premium in cassette; the drain pump and the depth of the parts channel decide which one is cheaper to keep for ten years, not the badge. |
| `acson-vs-york` | guides | Shophouse duty: a grease-loaded pan versus a rusting galvanised one, and contactor/capacitor failure that shows up as "not cold" mid-service. |
| `panasonic-vs-midea` | guides | Rental versus owner-occupied: board availability and the "repair past half the price of a new unit" line, not efficiency claims. |
| `r32-vs-r410a` | technical | The nameplate decides. They are never mixed; R410A is a blend charged as liquid; a top-up without a leak test is paying twice. |
| `single-split-vs-multi-split` | guides | One outdoor unit means one compressor, board and fan for every room: it buys balcony space and concentrates the failure. Servicing is per indoor unit either way, so a multi split is not cheaper to maintain. |
| `new-install-vs-relocation` | guides | Both end with a machine on a wall; only one has a dismantling line in front of it. Our list prices the pair: RM 530/620/690 wall, RM 640/700/850 cassette, against RM 360/420/460 to install one — and the old pipe and bracket are the hidden line in both. |
| `1-0-hp-vs-1-5-hp-bedroom` | guides | The two bands are RM 20 apart to service and RM 60 apart to install; the real difference is a machine that never switches off. 120 sq ft shaded mid-floor is 9,000 BTU; 140 sq ft with a west-facing wall is not. |
| `shophouse-inverter-vs-non-inverter` | commercial | A twelve-hour day makes the inverter's part-load saving real, and grease makes the coil dirty faster than the saving can accrue. On the other side of the ledger: a board at RM 650–1,500 against a capacitor at RM 180–230. |
| `one-big-unit-vs-two-small-units` | guides | Total capacity can match and the far corner stays warm, because the thermostat sits in the indoor unit. Two units cost RM 240 a visit against RM 140 — and let you cool the half you are sitting in. |
| `cassette-wash-vs-overhaul` | guides | A cassette is not a wall unit: the wash reaches the coil face, but the pan underside and the pump intake only come clean with the unit out of the grid (RM 190–370 against RM 780–1,300). |
| `drain-pump-vs-gravity-drain` | guides | A cassette pan sits centimetres above the ceiling board, so the water is usually lifted. Pump installation RM 400, replacement RM 350–550 — and it is the part that stains ceilings. |
| `capacitor-vs-compressor-failure` | troubleshooting | A RM 180–230 capacitor stops the compressor and looks exactly like a dead compressor. The order the two are checked in decides the invoice; compressor repair starts at RM 450. |
| `pcb-repair-vs-replace` | troubleshooting | A board has four prices, not one: minor repair RM 250–450, major RM 450–650, universal board RM 350–550, OEM RM 550–1,000, inverter RM 650–1,500 — chosen by where the fault sits, not by the model. |
| `r22-keep-retrofit-or-replace` | technical | Keep it while it holds pressure (RM 120–170 a service), repair an accessible copper leak (RM 180–300), and only retrofit when the system is otherwise sound. A retrofit is a workshop job with an oil change and a weighed charge, not a top-up. |

## What the posts changed outside themselves

- **Reverse links.** `lib/content/guides.ts` now maps each brand page to the
  comparison that names it (`daikin`, `panasonic`, `mitsubishi`, `acson`,
  `york`, `midea`, `haier`), and the cassette installation block opens with
  `drain-pump-vs-gravity-drain`. Before this, `.qa/guides.mjs` reported
  `mitsubishi-electric-vs-daikin:0` inbound links outside `/blog`.
- **Gas comparison on the pricing page.** `r32-vs-r410a` was added to
  `guideSets.pricing`, because a reader looking at gas prices needs to know
  which gas the unit takes before the price means anything.
- **Validator fix.** `.qa/post-links.mjs` only knew about
  `lib/content/problems-a/-b/-c.ts`, so the 21 problem pages added in
  problems-d/-e/-f were reported as "unknown problem key" and seven correct
  links looked broken. It now reads the namespace imports in
  `lib/content/index.ts` and resolves each one to its file, so a future
  problems-g.ts cannot silently break the check. Valid keys went 12 → 33
  (the registry's real size).

## Next five (angles reserved, none written yet)

Ordered by how often the question comes up on the phone, not by keyword volume:

1. wall-mounted vs ceiling cassette (whole-home versus single room, and the
   ceiling cost nobody budgets for)
2. window vs split (still the cheapest first install in a rented room)
Note: a shoplot AMC-versus-per-visit post was drafted on the plan and then
dropped — `/aircond-maintenance-contract` already answers that arithmetic, and a
second page would take links from it rather than add a decision.

1. service before handover vs after (tenancy deposit cases)
2. premium brand basic model vs value brand top model
3. portable/standing unit vs a properly installed split
4. compressor repair vs a new unit (where the repair stops making sense)

Dropped after a second read, rather than written: **outdoor unit placement**
(`aircond-outdoor-unit-placement` already covers bracket, ledge and stand with
the clearance check), **cassette 1-way vs 4-way**
(`ceiling-cassette-1-way-2-way-4-way` is the same argument), **reusing existing
piping** (answered inside `new-install-vs-relocation`) and **brand warranty vs
installer warranty** (`aircond-warranty-guide`). Four ideas that would have made
30 look like 30, and would have taken links from the pages that already answer
them.

Each one needs its own differentiator before it is written. If two of these
collapse into the same argument, the wave ships fewer and says so.

## Withdrawn, not deferred

`ceiling-cassette-vs-ducted` was live for two days. It went because the business
does not take ducted, VRV or VRF work and publishes no rows for any of them: a
comparison page is an implicit offer, and the honest version of it is a single
sentence in the FAQ — "not work we take". The article was replaced on the
`install` guide set by `drain-pump-vs-gravity-drain`, and every post that linked
to it now links to an in-scope post instead. Old URLs 301 to
`/blog/ceiling-cassette-servicing` (and its two locale twins).
The same rule retired `/services/installation/ducted-concealed`.
