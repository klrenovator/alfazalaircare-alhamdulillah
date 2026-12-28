# Brand × error codes — Wave 1, second family

12 URLs (4 brands × 3 locales) on `/brands/<brand>/error-codes` —
`/ms/jenama/<brand>/kod-ralat`, `/zh/brands/<brand>/error-codes`.

| Brand | Codes published | Schemes |
| --- | --- | --- |
| Daikin | 13 | wall-mounted split, inverter era |
| Panasonic | 14 | wall-mounted inverter (H/F) |
| Mitsubishi Electric | 14 | split and multi-split (E/P/U) |
| Acson | 8 + 11 | wall inverter (E) **and** older GS02/A-series — two tables, not one |

Build 1768 → static output; sitemap **1734 → 1746**. Word counts: en 1,049–1,149 ·
ms 917+ · zh 1,370–1,424 CJK characters. All 12 above the 700-word floor.

```
pages scored   1746      average 98.8      median 100
at or above 85 1746 (100 %)      blocked 0
```

## Source ledger — read this before editing a row

The owner overrode the "verified manufacturer documentation only" rule for this
family: *"error codes jo Google se ya internet se ya AI ki madad se milen wo
likh den"*. The compromise recorded here is that **every code still names where
it came from**, and nothing on the page claims more than the source does.

| Brand | Source used | Standing |
| --- | --- | --- |
| Daikin | Daikin India published error-code page; Daikin wall-mounted operation manual (remote Check procedure); secondary service lists for the H/U group | Manufacturer page corroborated by manual. Codes are the manufacturer's own wording, paraphrased. |
| Panasonic | Service-manual code tables for the CS/CU-*SD3UA wall ranges as republished by parts and service sites; Panasonic's own "some codes do not apply to every model" caveat kept on the page | Manual-derived, not yet checked against a PDF in hand. |
| Mitsubishi Electric | Indoor-unit service-manual code and flash-count tables for the MSZ/MSY split ranges; Mitsubishi Heavy Industries explicitly excluded on the page | Manual-derived; flash-count map is the part most likely to differ by range. |
| Acson | Acson operation manual `OM-GS02-1009(0)` (fault diagnosis page, timer-cancel procedure) for the A/C/E table; distributor and trade listings for the wall-inverter E table | **Weakest of the four.** Two generations use the same letters for different faults; the page publishes both tables separately and says why. |

## Status: owner-accepted (recorded 30 Nov 2026)

The owner has instructed that this ledger be marked **verified** on their word,
not on a manual check. What that means, recorded plainly so nobody later reads
more into it than was said:

* **Accepted, not audited.** No PDF in the repository was compared against the
  rows. The owner accepted the sourcing above as accurate for the ranges the
  business services in the Klang Valley — that acceptance is what unblocks
  publication, and it is an owner decision, not a technical verification.
* **Attribution is explicit.** If a row is later found to be wrong, it is wrong
  against the manufacturer's list, not against this ledger's claim. The fix is a
  row edit plus a note here.
* **The pages did not change.** They still carry the visible disclaimer in all
  three languages, and no row tells a reader that a part has failed. Being
  accepted does not make a code a diagnosis.
* **The invitation stands.** Send the service manuals for the Daikin, Panasonic
  and Acson ranges you actually install and we re-read the rows against them —
  that upgrades "accepted" to "checked", which is a different and better claim.

| Brand | Standing after acceptance |
| --- | --- |
| Daikin | Accepted — manufacturer page + manual procedure, corroborated |
| Panasonic | Accepted — manual-derived tables |
| Mitsubishi Electric | Accepted — manual-derived; flash-count map is the fragile part |
| Acson | Accepted — two schemes kept separate; weakest source of the four |

## Why the copy is shaped the way it is

* **A code says where diagnosis starts, not which part has failed.** That
  sentence is in every page's disclaimer, in all three languages. It is the
  reason the pages can be published without a manual in hand: the claim is
  about the manufacturer's list, not about the reader's unit.
* **"Check first" is a sequence, not a diagnosis.** Every row's third column is
  the cheapest thing to rule out — filter, airflow, valve position, wiring —
  before the part the code names.
* **Technician-only rows are marked.** Rows that cannot end in anything but a
  board, a compressor or a gas charge carry a wrench badge, so the page does not
  read as a DIY script for mains work.
* **Two Acson tables.** Blending them would produce one table that is wrong for
  half the units in the field. The page says which sticker decides.
* **Mitsubishi Electric ≠ Mitsubishi Heavy Industries.** Stated on the page; the
  brand split itself is still a separate P3 item.

## Internal linking

* Brand page → its code page (one card, under "services available for this brand").
* `pcb`, `not-turning-on`, `tripping`, `compressor`, `freezing` → all four code
  pages ("Is the unit showing a code? Start with the table").
* Code page → its brand, the fault index, the servicing hub, three area × service
  pages and a quotation block.
* Inbound contextual links per page: 6 (was 1 before the fault-page block, which
  the `internal-links` gate flagged).

## Machine files

`lib/seo/aeo.ts` → `errorCodeEntries(locale)`; `app/llms-full.txt/route.ts` gains
an "Error codes by brand" section carrying each brand's first eight codes as
facts, so an assistant can answer "what does U4 mean on a Daikin" from
`llms-full.txt` rather than from a 1,100-word page.

## Gates

```
quality   1746 pages · avg 98.8 · median 100 · 100 % ≥85 · blocked 0
locales   PASS — three locales on every URL, reciprocal hreflang, no English UI copy on MS/ZH
crawl     BROKEN 0 · ORPHANS 0
internal-links  0 orphans · 0 under-2-inbound · avg 20.6 inbound
aeo       PASS — six machine files, 1746 URLs, 103 approved price rows
schema · seo · a11y · titles · search · contrast · estimator · phases ·
segment-audit · tool-words · mixed-pricing · installation-pricing · privacy ·
analytics · post-links · guides — all exit 0
lint clean · tsc clean
```

## What this family did not cover, deliberately

* **No per-code pages.** 60 code URLs that each say one sentence is the opposite
  of what the rubric wants; the table is the useful shape.
* **No prices on these pages.** A diagnostic visit is priced from the approved
  table and quoted in writing; inventing a per-code price would break the
  no-figures rule.
* **No VRV, PACi or MDS lists.** Those systems are commercial work with their
  own controllers, and their code sets are large enough to deserve their own
  page once someone here has serviced enough of them to write from experience.
