# Comparisons — the wave from 10 to 30

A comparison post is the one blog format where the reader arrives with two
options already in mind. That makes it the easiest page on a service site to
turn into a doorway: pick two brands, list the same six bullet points in both
columns, end with "both are good, call us". Every page in this wave exists
because it answers a question that the two columns actually give different
answers to.

Target: **30 comparison posts** (10 existed before the wave). Status: **15 live**
as of `2026-11-30`.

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
| `mitsubishi-electric-vs-daikin` | guides | Both premium in cassette and ducted; the drain pump and the depth of the parts channel decide which one is cheaper to keep for ten years, not the badge. |
| `acson-vs-york` | guides | Shophouse duty: a grease-loaded pan versus a rusting galvanised one, and contactor/capacitor failure that shows up as "not cold" mid-service. |
| `ceiling-cassette-vs-ducted` | guides | Cassette has an approved per-unit row and can be quoted today; ducted is surveyed and quoted per project — and ceiling access panels decide the ten-year servicing cost. |
| `panasonic-vs-midea` | guides | Rental versus owner-occupied: board availability and the "repair past half the price of a new unit" line, not efficiency claims. |
| `r32-vs-r410a` | technical | The nameplate decides. They are never mixed; R410A is a blend charged as liquid; a top-up without a leak test is paying twice. |

## What the posts changed outside themselves

- **Reverse links.** `lib/content/guides.ts` now maps each brand page to the
  comparison that names it (`daikin`, `panasonic`, `mitsubishi`, `acson`,
  `york`, `midea`, `haier`), and the cassette installation block opens with
  `ceiling-cassette-vs-ducted`. Before this, `.qa/guides.mjs` reported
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

## Next fifteen (angles reserved, none written yet)

Ordered by how often the question comes up on the phone, not by keyword volume:

1. wall-mounted vs ceiling cassette (whole-home versus single room, and the
   ceiling cost nobody budgets for)
2. window vs split (still the cheapest first install in a rented room)
3. single split vs multi-split (one outdoor unit, one failure point)
4. new unit install vs relocate an existing one
5. chemical wash vs overhaul in a cassette (the pan, not the coil)
6. R22 unit: keep, retrofit or replace
7. 1.0 HP vs 1.5 HP for a standard KL bedroom
8. inverter cassette vs non-inverter cassette in a shophouse
9. AMC for a shoplot versus per-visit billing (the grease-duty case)
10. ducted vs VRF for a small office floor
11. service before handover vs after (tenancy deposit cases)
12. premium brand basic model vs value brand top model
13. installing with existing piping versus new piping
14. ceiling cassette 1-way vs 4-way (corner mounting and airflow)
15. portable/standing unit vs a properly installed split

Each one needs its own differentiator before it is written. If two of these
collapse into the same argument, the wave ships 14 and says so.
