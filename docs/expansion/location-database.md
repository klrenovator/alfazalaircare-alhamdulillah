# Database B — Klang Valley locations and coverage

Status: **draft for owner confirmation.** Geographic names are taken from
administrative and postal usage (states → districts → mukim → towns →
townships → neighbourhoods → kampung). Service coverage is the one field the
site cannot invent, so every row carries a coverage status.

## Status: coverage complete

All **91** localities in this database are published, in three locales, at
609–882 words per English page. The coverage queue from the expansion plan is
closed; new localities are added only when the owner confirms a booking for
one. QA after the final batch: 0 broken links, 0 orphans, 0 duplicate
descriptions.

## Coverage statuses

| Status        | Meaning on a page                                                          |
| ------------- | -------------------------------------------------------------------------- |
| `confirmed`   | We take bookings for this locality; page can say so                        |
| `scheduled`   | Served, but only with advance booking (long drive or building rules)       |
| `assessed`    | Served subject to a travel/access assessment; page says so plainly         |
| `unconfirmed` | Does not publish (`confirmed: false` in content keeps it out of the build) |
| `not-served`  | Do not create a page                                                       |

Every published area is built with `confirmed: true` under the site's own
standard (see `docs/area-coverage.md`), and the owner has now confirmed the
whole Klang Valley footprint, so new localities do not start `unconfirmed`.

## Administrative hierarchy used

- **Federal Territory**: Kuala Lumpur (11 districts/parliamentary areas), Putrajaya (20 precincts)
- **Selangor districts in the Klang Valley**: Gombak, Petaling, Klang, Hulu Langat, Sepang, Kuala Langat, Kuala Selangor
- **Out of scope for now**: Hulu Selangor, Sabak Bernam (outside the service radius), and every state outside Selangor/KL/Putrajaya

Mukim are recorded in the database where they matter for a page (for example
mukim Batu under Gombak, mukim Klang, mukim Cheras under Hulu Langat); they are
not published as pages on their own unless a page passes the quality gate.

## Published (91 areas × 3 languages)

| Tier          | Areas                                                                                                                                                                      |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Metro         | Kuala Lumpur City Centre                                                                                                                                                   |
| City          | Ampang Jaya, Cyberjaya, Kajang, Klang, Petaling Jaya, Putrajaya, Shah Alam, Subang Jaya                                                                                    |
| Sub-city      | Kota Damansara, Sentul, Titiwangsa                                                                                                                                         |
| Town          | Ampang, Bangi, Bangsar, Banting, Batu Caves, Cheras, Kepong, Kuala Selangor, Mont Kiara, Puchong, Rawang, Selayang, Semenyih, Sepang, Seri Kembangan, Setapak, Wangsa Maju |
| Neighbourhood | Bandar Utama, Kota Kemuning, Putra Heights, Sri Petaling, Taman Desa, Taman Tun Dr Ismail                                                                                  |
| Commercial    | Bandar Sunway, Bukit Bintang, Damansara, KL Sentral, Port Klang, Setia Alam, SS15 Subang Jaya                                                                              |
| Kampung       | Kampung Attap, Kampung Baru, Kampung Jawa, Kampung Melayu Ampang, Kampung Pandan, Kampung Sungai Penchala                                                                  |

### Expansion batches already published

| Batch      | Localities                                                                                            | Words   |
| ---------- | ----------------------------------------------------------------------------------------------------- | ------- |
| KL 1       | Bukit Jalil, Sri Hartamas, Desa ParkCity, Bandar Menjalara, Segambut, Keramat                         | 828–882 |
| KL 2       | Setiawangsa, Sungai Besi, Salak South, Jinjang                                                        | 802–858 |
| Selangor 1 | Kelana Jaya, Ara Damansara, Bandar Sri Damansara, Damansara Damai, Bukit Jelutong, Sungai Buloh       | 794–827 |
| Selangor 2 | Taman Melawati, Gombak Setia, Bukit Antarabangsa, Ulu Klang, Bukit Tinggi, Bandar Botanic, Pandamaran | 758–800 |
| Selangor 3 | Balakong, Sungai Long, Bandar Mahkota Cheras, Serdang, Taman Equine, Beranang                         | 738–774 |
| Selangor 4 | Pandan Indah, Pandan Perdana, Tropicana, Mutiara Damansara, Denai Alam                                | 722–761 |

Every one carries its own property mix, fault pattern, access notes and two
area-specific FAQ entries in all three languages.

### Queue closed

The nine localities that were still queued — Setia Eco Park, Elmina (Petaling),
Kuang, Kundang (Gombak), Meru, Kapar (Klang), Dengkil, Salak Tinggi (Sepang, with
Bandar Baru Salak Tinggi as a section of that page) and the Putrajaya residential
precincts 8, 9, 11, 14, 15 as one page — are now published, each in three
languages.

**91 area pages published; nothing queued.** Every one carries at least two
area-specific FAQs in all three languages, which is also what emits the FAQPage
schema an area page needs to be eligible for rich results.

## What the 30 Nov 2026 audit changed here

- 26 area pages had no FAQ block at all: the two KL core pages, four of the
  KL suburbs, four of the KL tier pages, five Selangor local pages, all seven
  Selangor tier pages and four tier-fill pages. All 26 now carry two
  locality-specific FAQs in EN/MS/ZH — no template text, each one tied to a
  fact on its own page (lift bookings in the CBD, salt corrosion in Port Klang
  and Kuala Selangor, lime dust in Rawang, palm dust in Banting, walk-up
  access in Ampang Jaya, student tenancy cycles in SS15, and so on).
- 26 pages now emit `FAQPage` structured data. Area-page word counts sit at
  653–882, above the 600-word brief floor.

## Coverage decision (owner, this session)

The owner has confirmed coverage of **the entire Klang Valley plus Putrajaya**,
including every sub-area and neighbourhood inside it. That settles the
`confirmed: false` question for every locality below: all of them are now
`confirmed` and are published, in batches, each with its own 3-language page.

The quality rule still stands, and it is about the _copy_, not the coverage.
Every locality below needs a real property-type difference, a real access
difference, or a real fault pattern before its page is written. If none exists
the locality is written as a section of its parent page instead of getting a
thin page of its own — the anti-doorway gate is not overridden by the coverage
decision.

## Expansion queue (being published in batches)

Status of each locality: `published`, `in progress`, or `queued`.

### Kuala Lumpur (districts and neighbourhoods)

| Locality         | District / parent | Tier          | Case for its own page                                         |
| ---------------- | ----------------- | ------------- | ------------------------------------------------------------- |
| Segambut         | KL                | Town          | Mixed landed and light industrial; workshops with heavy usage |
| Jinjang          | KL                | Town          | Dense low-rise, older wiring, high rental turnover            |
| Bandar Menjalara | KL                | Neighbourhood | Condo clusters with JMB rules                                 |
| Desa ParkCity    | KL                | Neighbourhood | New high-rise, strict facade and hours rules                  |
| Bukit Jalil      | KL                | Town          | Large condo belt, student rentals, high churn                 |
| Sri Hartamas     | KL                | Neighbourhood | Condo + serviced residence, expat tenancies                   |
| Keramat          | KL                | Town          | Older terrace stock, shared circuits                          |
| Setiawangsa      | KL                | Town          | Hillside terraces and newer condos                            |
| Pandan Indah     | KL                | Town          | Shoplot rows, commercial grease                               |
| Salak South      | KL                | Neighbourhood | Industrial edges, warehouse offices                           |
| Sungai Besi      | KL                | Town          | Mixed commercial, heavy dust from works                       |

### Selangor — Petaling district

| Locality             | Mukim / parent  | Tier          | Case                                       |
| -------------------- | --------------- | ------------- | ------------------------------------------ |
| USJ 1–21             | Petaling        | Neighbourhood | Large suburb; UEP housing stock of one era |
| Bandar Sri Damansara | Petaling        | Town          | Terraces plus shoplot rows                 |
| Damansara Damai      | Petaling        | Neighbourhood | Dense flats, rental churn                  |
| Kelana Jaya          | Petaling        | Neighbourhood | Mixed commercial and condo                 |
| Ara Damansara        | Petaling        | Neighbourhood | New high-rise, JMB-controlled works        |
| Tropicana            | Petaling        | Neighbourhood | Gated landed + condos                      |
| Mutiara Damansara    | Petaling        | Commercial    | Retail and office blocks, after-hours work |
| Sungai Buloh         | Petaling/Gombak | Town          | Landed new builds, long pipe runs          |
| Bukit Jelutong       | Petaling        | Neighbourhood | Large bungalows and semi-D                 |
| Denai Alam           | Petaling        | Neighbourhood | New township, phased handovers             |
| Setia Eco Park       | Petaling        | Neighbourhood | Gated, strict works rules                  |
| Elmina               | Petaling        | Township      | New handovers, warranty-period faults      |

### Selangor — Gombak district

| Locality           | Mukim / parent | Tier          | Case                                            |
| ------------------ | -------------- | ------------- | ----------------------------------------------- |
| Gombak Setia       | Gombak         | Town          | Terraces and flats on slope drainage            |
| Taman Melawati     | Gombak         | Town          | Hillside, older stock, high-floor access        |
| Ulu Klang          | Gombak         | Town          | Slope-area terraces, landslip history awareness |
| Bukit Antarabangsa | Gombak         | Neighbourhood | Hillside condos, access constraints             |
| Kuang              | Gombak         | Town          | Small-town landed, workshop premises            |
| Kundang            | Gombak         | Town          | New industrial and residential mix              |

### Selangor — Klang district

| Locality       | Mukim / parent | Tier          | Case                             |
| -------------- | -------------- | ------------- | -------------------------------- |
| Bukit Tinggi   | Klang          | Neighbourhood | Dense housing, coastal humidity  |
| Bandar Botanic | Klang          | Neighbourhood | Gated township                   |
| Meru           | Klang          | Town          | Industrial edges, workshop units |
| Kapar          | Klang          | Town          | Coastal salt-air corrosion       |
| Pandamaran     | Klang          | Town          | Older shophouse stock            |

### Selangor — Hulu Langat district

| Locality                  | Mukim / parent       | Tier          | Case                           |
| ------------------------- | -------------------- | ------------- | ------------------------------ |
| Cheras Selatan / Balakong | Cheras (Hulu Langat) | Town          | Industrial + condo mix         |
| Sungai Long               | Cheras               | Town          | University rentals, high churn |
| Bandar Mahkota Cheras     | Cheras               | Neighbourhood | New condo belt                 |
| Serdang                   | Petaling/Hulu Langat | Town          | Campus rentals                 |
| Taman Equine              | Hulu Langat          | Neighbourhood | Terraces near bypass           |
| Beranang                  | Hulu Langat          | Town          | Rural landed, longer travel    |

### Selangor — Sepang and Kuala Langat

| Locality                   | Tier          | Case                            |
| -------------------------- | ------------- | ------------------------------- |
| Dengkil                    | Town          | Corridor housing, new handovers |
| Salak Tinggi               | Town          | Airport-adjacent rentals        |
| Bandar Baru Salak Tinggi   | Neighbourhood | New high-rise near KLIA         |
| Morib / Banting hinterland | Kampung       | Coastal kampung, salt air       |

### Putrajaya

| Locality                 | Tier          | Case                                                  |
| ------------------------ | ------------- | ----------------------------------------------------- |
| Presint 8, 9, 11, 14, 15 | Neighbourhood | Civil-service housing, uniform stock, tight JMB rules |

## How a location page gets approved

1. **Real difference test** — three sentences that could not be pasted onto
   another locality: building stock, access, or fault pattern.
2. **Coverage test** — owner confirms the status is `confirmed`, `scheduled` or
   `assessed`. `unconfirmed` does not ship.
3. **Demand test** — the locality appears in real searches, or the owner has
   done work there.
4. **Quality score ≥ 85** on the 100-point scale in `architecture.md`.

## Location × service pages

One page per locality that covers all services is the current model and it
works, because every area page already carries its own building stock, fault
patterns and access rules. Splitting each area into `/installation`,
`/servicing`, `/repair` and `/chemical-wash` would produce four near-identical
pages per locality — the doorway pattern the brief explicitly forbids.

Exception, and only with data: a **servicing-only** page for the eight areas
with the highest enquiry volume, where the content genuinely differs (denser
condo stock, higher rental churn, more frequent servicing demand). That is a
later phase and needs Search Console data, not guesswork.
