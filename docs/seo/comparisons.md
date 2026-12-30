# Comparisons — the wave from 10 to 30

A comparison post is the one blog format where the reader arrives with two
options already in mind. That makes it the easiest page on a service site to
turn into a doorway: pick two brands, list the same six bullet points in both
columns, end with "both are good, call us". Every page in this wave exists
because it answers a question that the two columns actually give different
answers to.

Target: **30 comparison posts** (10 existed before the wave). Status: **30 live**
as of `2026-11-30` — the wave is complete. One of the 25 (`ceiling-cassette-vs-ducted`) was withdrawn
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
| `wall-mounted-vs-ceiling-cassette-aircond` | guides | A cassette needs 25–30 cm of ceiling void and a lift for its condensate; that decides it, not the specification. RM 390–520 to install against RM 360–460, RM 160 against RM 120 to service, and RM 400 for the pump plus RM 350–550 to replace it when the ceiling stain appears. |
| `aircond-service-before-handover-vs-after` | guides | The unit does not care when it is washed; the tenancy does. A dated wash before the joint inspection settles who owns the mould and the stain, and the RM 120 diagnostic is what makes either case provable. |
| `premium-basic-model-vs-value-top-model` | guides | Same price, different bet: an entry model buys a parts channel (OEM board RM 550–1,000 in year eight), a top model buys features (display, wifi, swing motor at RM 150–250) that are the first to fail. Decided by how long the machine stays in the room. |
| `portable-aircond-vs-installed-split` | guides | Not capacity — the exhaust. A portable unit pushes hot air out of a duct and pulls the same volume back through the same gap, and it is not work we install or service. The real question is whether the room may be drilled at all. |
| `compressor-repair-vs-new-unit` | troubleshooting | "The compressor is gone" is three faults: capacitor RM 180–230, contactor RM 150–250, board RM 250–1,500, and only then the compressor at RM 450–800. The order the parts are checked in decides the invoice. |
| `paid-diagnostic-vs-free-quotation` | pricing | A quotation prices work already defined; a diagnostic defines it. Published rows make the first free for a wash — and useless for a fault, which is what the RM 120 buys, absorbed into a same-visit repair. |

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

## Closing the wave: six written, one refused

The last six angles were written to the same rule, in this order:

1. **wall-mounted vs ceiling cassette** — the ceiling and the drain decide, and
   the ceiling is what nobody budgets for.
2. **service before handover vs after** — same job, same rows; the timing decides
   who owns the mould and the stain.
3. **premium basic model vs value top model** — the badge is not the argument, the
   parts channel is, and the board rows are where it shows.
4. **portable unit vs installed split** — the exhaust, not the capacity; and the
   honest boundary that we neither install nor service portable units.
5. **compressor repair vs a new unit** — three faults share one sentence, and the
   cheapest of them is RM 180.
6. **paid diagnostic vs free quotation** — two documents answering two questions,
   and the one that cannot be free when the question is "why is it tripping".

**Refused, not deferred: window unit vs split.** The plan carried it as the
cheapest first install for a rented room, and it would have been a doorway in the
same way `ceiling-cassette-vs-ducted` was: window units are outside what we
install or service and have no rows in the price list, so a comparison would have
read as an offer. The rented-room question it was meant to answer is answered
inside `portable-aircond-vs-installed-split`, which compares against something a
customer actually has a choice about, and states the scope boundary in the FAQ.

Also dropped after a second read, rather than written: **outdoor unit placement**
(`aircond-outdoor-unit-placement` already covers bracket, ledge and stand with the
clearance check), **cassette 1-way vs 4-way**
(`ceiling-cassette-1-way-2-way-4-way` is the same argument), **reusing existing
piping** (answered inside `new-install-vs-relocation`), **brand warranty vs
installer warranty** (`aircond-warranty-guide`) and a **shoplot AMC versus
per-visit** post (`/aircond-maintenance-contract` already does that arithmetic).

## Withdrawn, not deferred

`ceiling-cassette-vs-ducted` was live for two days. It went because the business
does not take ducted, VRV or VRF work and publishes no rows for any of them: a
comparison page is an implicit offer, and the honest version of it is a single
sentence in the FAQ — "not work we take". The article was replaced on the
`install` guide set by `drain-pump-vs-gravity-drain`, and every post that linked
to it now links to an in-scope post instead. Old URLs 301 to
`/blog/ceiling-cassette-servicing` (and its two locale twins).
The same rule retired `/services/installation/ducted-concealed`.
