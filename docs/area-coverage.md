# Area coverage

> **Note (30 December 2026):** the table below documents the first 48 areas. The
> site now publishes **91 areas**, which is 92 area URLs and 394 area × service
> URLs per locale — 1,458 URLs in all. `/site-summary.json` is the authority for
> counts; this file is the design rationale for the pages themselves.

Generated from `lib/content/areas/*.ts`. 48 published areas at the time of
writing × 3 locales = 144 area pages.

| Tier | Count | Areas |
| --- | --- | --- |
| Main city (`metro`) | 1 | Kuala Lumpur City Centre |
| City (`city`) | 8 | Ampang Jaya, Cyberjaya, Kajang, Klang, Petaling Jaya, Putrajaya, Shah Alam, Subang Jaya |
| Sub-city (`subcity`) | 3 | Kota Damansara, Sentul, Titiwangsa |
| Town (`town`) | 17 | Ampang, Bangi, Bangsar, Banting, Batu Caves, Cheras, Kepong, Kuala Selangor, Mont Kiara, Puchong, Rawang, Selayang, Semenyih, Sepang, Seri Kembangan, Setapak, Wangsa Maju |
| Neighbourhood (`subtown`) | 6 | Bandar Utama, Kota Kemuning, Putra Heights, Sri Petaling, Taman Desa, Taman Tun Dr Ismail |
| Commercial area (`commercial`) | 7 | Bandar Sunway, Bukit Bintang, Damansara, KL Sentral, Port Klang, Setia Alam, SS15 Subang Jaya |
| Kampung (`kampung`) | 6 | Kampung Attap, Kampung Baru, Kampung Jawa, Kampung Melayu Ampang, Kampung Pandan, Kampung Sungai Penchala |

## What every area page has to satisfy

1. **The swap test.** No paragraph may be pasted onto another area unchanged.
   The intro names that place's building stock, access and failure pattern.
2. **Local faults are local.** Each area's `localIssues` explains why the fault
   is more common *there* — slope runoff, restaurant grease, salt air, tanker
   dust, a 1980s electrical supply, a condenser facing a boundary wall.
3. **"We serve here" is the page, not a sentence.** Every page carries the
   services section, the postcode list where known, and its own booking CTA.
   A generic coverage sentence bolted onto thin copy was the thing this
   expansion was meant to replace.
4. **Access is stated**, because access changes the quote: parking, lifts,
   management rules, one-lane kampung roads, port permits.
5. **Unconfirmed areas do not ship.** `confirmed: false` keeps a page out of
   the build and out of the sitemap.

## Why the tiers matter

Settlement size predicts the job. A metro-area service is a lift booking and a
management office; a kampung service is a one-lane road and a shared wall; a
commercial-area service is a working-at-height plan or a night slot. Grouping by
tier instead of by an alphabetical list of place names is what lets the copy say
something true about each one.

Regenerate this file after adding an area:

```bash
node scripts/report-areas.mjs
```
