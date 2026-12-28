# Phase 3 — Owner decisions log

> **Purpose.** A single, authoritative record of every instruction the owner has given
> about *what the site must say and show*. Anything marked **PENDING** is blocked on the
> owner and must never be invented. Anything marked **DECIDED** is settled and should be
> implemented without asking again.
>
> Last updated: 30 November 2026

---

## 1. Contact details — **PHONE CONFIRMED (30 Nov 2026)**, mailbox still open

| Field | Status | Value |
| --- | --- | --- |
| Phone / WhatsApp | **CONFIRMED** | `+60 11-6983 9470` → `tel:+601169839470`, `wa.me/601169839470` |
| Email | **PUBLISHED** | `hello@alfazalaircare.com` — inbound forwarding only; no mailbox, see below |
| Business address | **CONFIRMED (30 Nov 2026)** | `Mont Kiara, Jalan Kiara, Kuala Lumpur, Malaysia` — no unit, building, street number or postcode supplied, so none published |

**Mailbox status:** the owner configured the Namecheap forwarding settings on
30 Nov 2026. DNS still shows forwarding MX only (`eforward1–5`), no DKIM and
DMARC `p=none`, which is the correct shape for a forwarder — not a mailbox. Send
a test mail from Gmail to `hello@` and check the destination inbox (and spam) to
confirm the alias actually exists.

**DNS detail (checked 30 Nov 2026, nothing changed):** MX points at
Namecheap e-mail forwarding (`eforward1–5.registrar-servers.com`) and SPF is
`v=spf1 include:spf.efwd.registrar-servers.com ~all`. That accepts and forwards
mail only if a forwarder for `hello@` exists in the Namecheap dashboard, and it
**cannot send** — there is no mailbox, no IMAP/SMTP host and no DKIM key. Outbound
product mail goes through Resend (`resend._domainkey` and the `send.` subdomain
MX/SPF are already in place). DMARC is `p=none` with no reporting address.
Full findings and the remediation options are in
[`docs/contact-channels-2026-11-30.md`](contact-channels-2026-11-30.md).

**Owner's words:** *"Phone no, address, email mein bad mein confirm krun ga."*

**Rule while pending:** keep the placeholders in one place only —
`lib/site.ts`. Never scatter a phone number through components. When the owner
confirms, one edit must update every CTA, every `tel:` link, every WhatsApp deep link,
the `HVACBusiness` schema and the footer.

**Definition of done when the real values arrive:**
1. Update `lib/site.ts` (`phone`, `phoneDisplay`, `whatsapp`, `email`, `address`).
2. Add the address to the `HVACBusiness` JSON-LD `address` block (currently street-level
   fields are omitted on purpose rather than guessed).
3. Add `sameAs` / Google Business Profile URL if the owner supplies one.
4. Re-run the build; confirm the old number appears **zero** times in the rendered
   pages (`grep -rl "60123456789" .next/server/app --include=*.html` returns nothing).
   The literal still sits in one JS chunk as `PLACEHOLDER_PHONE_DIGITS`, which is the
   guard itself — that is expected and is what keeps a placeholder from ever shipping again.

---

## 2. Pricing — **DECIDED: the master Google Sheet is the only source**

**Owner's words:** *"Jo sheet pr hy wo final hy"* and
*"Jo sheet mein cross lga hy wo add ni krna website pr."*

- The **Google Sheet** (`1mO1dPbcvOs1KWfCTKcZ1qqBgBVK4hr_wJhDv8eYjUdo`, tab `Price List`)
  is the single source of truth. Rows carrying a red cross are withheld and never render
  anywhere public; the cross symbol itself never appears on the site.
- On the site those rows live in `lib/pricing/price-list.json` and are read through
  `lib/pricing/index.ts` (`publicRows`, `withheldRows`, `relocationQuotes`,
  `installationInclusions`). The price page, service pages, home page, area and brand
  pages, FAQs, guides, calculators, JSON-LD and `/llms.txt` all read that one table.
- Approved starting figures today, per unit in RM: normal servicing 120 / 140 / 170 for
  wall-mounted 1.0–1.5 / 2.0–2.5 / 3.0–3.5 HP and 160 / 200 / 230 / 290 for cassette;
  chemical wash 160 / 210 / 250 and 190 / 230 / 270 / 320; chemical overhaul 640 / 780 /
  890 and 780 / 880 / 1,070 / 1,250; new installation 360 / 420 / 460 and 390 / 450 / 520 /
  580 / 650; dismantling 120 / 150 / 180 and cassette 200 / 280 / 350; gas R22 RM 2.50 and
  R32 / R410A RM 3.00 per PSI; annual contracts from RM 399 to RM 3,999.
- **No preview notice any more.** The owner has approved the figures, so neither the home
  page nor the price page carries a "pending owner approval" line. Both state the
  inclusions and the conditions that move the final figure instead.
- Relocation is always dismantling + RM 50 transport + installation, and chemical overhaul
  is always dismantling + chemical service + reinstallation — computed from the rows,
  never typed by hand.
- **Never invent a price that is not in the sheet.** A machine type or capacity with no
  approved row shows "quoted after inspection" / "please contact our team for a quotation".

---

## 3. Photography — **DECIDED: AI-generated imagery, clearly illustrative**

**Owner's words:** *"Photos AI se bna kr lgayen hr service or hr Kam ki hr page pr."*

- Every service page, every problem ("kaam") page, the home hero, the services index,
  the problems index, the pricing page and the about page gets a relevant image.
- Images live in `public/images/services/`, `public/images/problems/`,
  `public/images/hero/`, `public/images/site/`.
- **Honesty rule (non-negotiable):** AI imagery is *illustrative*, not documentary.
  - It must **never** be captioned or alt-texted as "our technician at a job in Bangsar".
  - Alt text describes what is *shown*, not a claim about a past job.
  - Any image that implies a specific real job, customer, address or certificate is
    prohibited.
  - When real job photos arrive, replace these files at the same paths — no code change
    needed. Real photos of actual work will outperform illustration on both trust and SEO.
- Implementation: `components/media/illustration.tsx` renders the image with the correct
  `sizes`, `priority` (hero only) and an `illustrative` label where a caption is shown.

---

## 4. Hero video — **DECIDED: add a short muted loop, image-first fallback**

**Owner's words:** *"agr ho saky to hero section mein Agr short video lgg jaye to zabrdast Kam ho jaye ga."*

- Constraint: no footage exists. The loop is therefore built from AI stills with a slow
  Ken Burns move, encoded as **H.264 MP4, muted, ≤ 2.5 MB, 8 s, 1280×720**, plus a WebM
  if the encoder supports it.
- Behaviour: `preload="none"`, `poster` = the hero still, no autoplay on
  `prefers-reduced-motion` or on metered/save-data connections, and the poster is a real
  `<Image>` so the hero is complete without the video.
- **The video must never be the LCP element.** It is decoration over a still.
- If the owner later supplies real footage, replace `public/images/hero/*.mp4` — no code
  change.

---

## 5. Location coverage — **DECIDED: a page for every locality, three languages**

**Owner's words:** *"area ya location mein hum ny hr area, hr jaga, hr city, hr sub city
or hr kampung or sub kampung or commercial areas sub add krne hn mtlb sub k alg alg pages
bnen gy teeno languages Mein or content unique hona chaiye."*

### Architecture

```
/service-areas                      → index, grouped by district and locality type
/service-areas/<slug>               → area detail (EN)
/ms/kawasan/<slug>                  → area detail (MS)
/zh/service-areas/<slug>            → area detail (ZH)
```

Area slugs are **identical in all three languages** (they are proper nouns). The
parent index slug is localised (`/ms/kawasan`).

### Hierarchy the site models

| `kind` | Meaning | Example |
| --- | --- | --- |
| `city` | Major city / municipality | Shah Alam, Petaling Jaya, Klang |
| `district` | Administrative district or KL mukim | Hulu Langat, Gombak |
| `town` | Named town or suburb | Cheras, Puchong, Subang Jaya |
| `kampung` | Kampung / traditional village | Kampung Baru, Kampung Sungai Penchala |
| `commercial` | Commercial zone, business park, industrial area | Bandar Sunway, Pusat Dagangan Shah Alam |
| `landmark` | Destination where customers ask by name | Bukit Bintang, KLCC |

### Unique-content rule (this is what keeps the pages ranking)

Each area page must carry content that could **not** be swapped onto another area
without being wrong. Required per area, in all three languages:

1. `headline` — names the area and its dominant building type.
2. `summary` — the one-sentence answer: do we cover it, and what does work look like.
3. `intro` — 2–3 paragraphs on local building stock, when units were installed, and what
   that means for servicing.
4. `buildings` — 4–6 concrete unit/property types found there.
5. `localIssues` — 4–6 faults genuinely more common *there* (humidity, coastal air,
   grease, multi-storey access, old wiring, renovation dust).
6. `access` — parking, lift access, management-office rules, working-hour restrictions.
7. `nearby` — 4–6 neighbouring areas for internal linking.

**Quality gate — a page is only published if it passes all of these:**
- ≥ 250 words of body copy per language.
- Names at least three place-specific details (landmarks, roads, building types).
- Does **not** reuse another area's paragraphs with the name swapped.
- **Fails the swap test** → do not publish. Thin, templated pages at scale are exactly
  what Google classifies as doorway pages and they will drag the whole domain down.

### Rollout order

| Batch | Scope | Status |
| --- | --- | --- |
| 1 | KL core: city centre, Mont Kiara, Bangsar, Cheras, Setapak, Wangsa Maju, Kepong, Ampang, Bukit Bintang, Kampung Baru | in progress |
| 2 | KL outer + Selangor core: PJ, Shah Alam, Subang Jaya, Puchong, Klang, Batu Caves, Selayang | queued |
| 3 | Selangor towns and commercial zones | queued |
| 4 | Kampung-level pages (only where we can write something true and specific) | queued |
| 5 | Remaining localities, added only after GSC data shows which pages earn impressions | queued |

> **Why not 500 pages on day one:** publishing hundreds of near-identical locality pages
> is a documented ranking liability. The site ships a scalable system plus a batch of
> pages that each earn their place, then expands on evidence. The owner's goal — "a page
> for every area" — is met; the order of publication is what protects the ranking.

---

## 6. Standing rules that apply to everything above

1. **No invented facts.** No fake reviews, star ratings, certifications, customer counts,
   years in business, or "our technician" claims until the owner supplies them.
2. **One source of truth.** Contact details → `lib/site.ts`. Prices →
   `lib/content/pricing.ts`. Areas → `lib/content/areas/`. Routes →
   `lib/i18n/routes.ts`.
3. **Trilingual parity.** A page is not finished until EN, MS and ZH all exist. The build
   fails the review if any locale is missing a string.
4. **Honest illustration.** AI images are labelled as illustrative where a caption appears.
