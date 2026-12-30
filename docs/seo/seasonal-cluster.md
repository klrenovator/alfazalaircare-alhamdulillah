# Seasonal cluster — eight windows, twenty-four URLs

Eight seasonal guides, one per window of the Malaysian year, each in English,
Bahasa Malaysia and Simplified Chinese: **24 URLs, 8 posts**, on top of the 97
already live.

The point is not "seasonal content". It is that the questions people ask about
an air-cond change through the year, and the answers change with them: in
February the failure is grease from a reunion dinner and a unit that has been
off since March; in November it is a drain that was only half-passing when the
north-east monsoon arrived. A single evergreen "how often to service" page
cannot answer either of those.

## The eight

| # | Slug | Window | The decision it answers |
|---|------|--------|-------------------------|
| 1 | `monsoon-aircond-preparation-malaysia` | Nov–Mar | What to check before four months of rain, in order, and what a season of neglect costs |
| 2 | `chinese-new-year-aircond-service-deadline` | Jan–Feb | Why the wash deadline is 15 January, and the triage order if you left it late |
| 3 | `hari-raya-aircond-before-you-balik-kampung` | Feb–Mar | What to do with the unit before leaving a house empty for eight days, and what greets you on return |
| 4 | `deepavali-aircond-service-before-the-rains` | Oct | Why late October is the last window where a wash buys the whole wet season |
| 5 | `december-aircond-bill-highest-of-the-year` | Dec | Why that bill is the highest of the twelve, and which of the four causes costs money to fix |
| 6 | `hot-dry-weeks-aircond-under-strain` | Feb–Apr | One thermometer reading that separates "at its limit" from "faulty" |
| 7 | `school-reopens-aircond-in-the-study-room` | Jan | The 6am problem, the night rattle and the first-week smell in a child's room |
| 8 | `haze-season-aircond-filter-cadence` | Jun–Oct | How often the filter needs washing in a haze week, and what the unit honestly cannot do |

Each carries one table, and every figure in it is a row from
`lib/pricing/price-list.json`. No row exists, so no figure exists: there is no
window-unit, multi-split or ducted/VRF price anywhere in the cluster, and no
post quotes a price for work the company does not take.

## Dates, and where they came from

Islamic and lunar dates are the ones a customer will act on, so they are
verified rather than assumed.

| Item | 2027 | Note |
|------|------|------|
| Chinese New Year | Sat 6 Feb, Sun 7 Feb | Year of the Goat |
| CNY replacement holiday | Mon 8 Feb | Johor's moves to Tue 9 Feb, because Awal Ramadan falls on the 8th |
| Reunion dinner | Fri 5 Feb | The evening before day one |
| CNY school break | ~5–14 Feb | Kumpulan B states |
| Ramadan begins | Mon 8 Feb | JAKIM takwim, subject to sighting |
| Hari Raya Aidilfitri | Wed 10 Mar, Thu 11 Mar | Sighting on the evening of Mon 8 Mar; can move a day earlier |
| Raya third day | Fri 12 Mar | Melaka only |
| Raya school break | 6–14 Mar | 5–13 Mar in Kedah, Kelantan, Terengganu |
| Deepavali | 28 Oct | |

Sources: the 2027 federal holiday schedule, JAKIM's takwim and KPM's 2027
academic calendar as reported in December 2026. Every date in the posts is
written as expected, not confirmed — the Raya post says the moon sighting can
move it, because it can.

## What each post is made of

- **One seasonal symptom table**, not a generic price list: the drain, the
  condenser, the soot, the load, the bill. Each row is a thing that fails in
  that window and a thing the reader can check.
- **Five FAQs per locale**, written as the questions that arrive on the phone —
  "is a basic service enough", "do prices go up over the festival", "the
  breaker tripped on the first night back, is it damaged".
- **A "what we will not do" section** where the honest answer is a refusal:
  no rush wash in a slot that does not exist, no gas top-up sold as a fix for a
  heat load, no panic replacement because a December bill rose.
- **`related`** to two or three services, three fault pages and three existing
  guides, so the cluster is not an island.

Recurring claims are deliberately consistent with the older guides rather than
freshly invented: 24 °C rather than 18 °C, filters every three to four weeks,
one chemical wash a year, a diagnostic visit at RM 120 absorbed into a
same-visit repair. Where a new post touches an existing one, it links it.

## Internal linking

Every post is placed by the reverse index in `lib/content/guides.ts`, built from
each post's own `related` block — nothing is hand-assigned. Two things changed
in this wave:

- **The overflow cap is a preference, not a limit.** The archive outgrew what
  twenty-one selling pages can absorb inside it, and two guides ended up with no
  non-blog inbound link at all. The guarantee pass now runs three times, widening
  each time: inside the cap, then service pages only, then the closest page.
- **`.qa/guides.mjs` checks every fault page and every brand page.** It used to
  sample twelve faults and two brands, which reported two reachable guides as
  unreachable. The lists are now derived from the sitemap, so they cannot drift
  again and the check is stronger than it was.

## State after the wave

- Sitemap **2,451 URLs** (was 2,427; +24), 105 posts, zero duplicate titles or
  descriptions.
- Quality: **2,451 pages · average 98.0 · median 100 · 100% at or above 85**.
- All 23 `.qa` gates exit 0, `tsc --noEmit` and `next build` clean.
- No page in the cluster is thin: the shortest is above the EN 700 / MS 600 /
  ZH 900 CJK floor by a wide margin.

## Adding the ninth

Copy the shape, not the wording: pick a window with a real failure mode, verify
its date before writing it, use only rows that exist in `lib/pricing`, and add it
to this table. Run `npm run posts` afterwards — never hand-edit
`lib/content/posts/index.ts`.
