# Contact channels — WhatsApp, call and e-mail

**Date:** 30 November 2026
**Scope:** activate the owner's confirmed contact details site-wide, in English, Bahasa Melayu and 中文.
**Status:** built and verified locally. **Not deployed** — waiting for owner review and approval.

---

## 1. The details now published

| Channel | Value | Link the browser receives |
| --- | --- | --- |
| WhatsApp | +60 11-6983 9470 | `https://wa.me/601169839470?text=<pre-filled message>` |
| Direct call | +60 11-6983 9470 | `tel:+601169839470` |
| E-mail | hello@alfazalaircare.com | `mailto:hello@alfazalaircare.com?subject=<pre-filled subject>&body=<pre-filled body>` |

Everything comes from one place: `lib/site.ts` → `siteConfig.phoneDisplay`,
`siteConfig.phone`, `siteConfig.whatsapp`, `siteConfig.email`. No component
hard-codes a number or an address.

The old scaffold guard (`PLACEHOLDER_PHONE_DIGITS`) is still in the file and is
now simply open. If the config is ever re-scaffolded, a placeholder number still
cannot reach production: `publishedPhone` stays empty, `tel:`/`wa.me` links fall
back to the contact page and `telephone` is dropped from the JSON-LD.

---

## 1b. Business address

The owner supplied **Mont Kiara, Jalan Kiara, Kuala Lumpur, Malaysia** and nothing
more. No street number, building name, unit or postcode was supplied, so none is
invented anywhere — the JSON-LD deliberately omits `postalCode`, and the copy says
"visits are booked ahead" rather than implying a walk-in office.

| Where | How it appears |
| --- | --- |
| `lib/site.ts` | `siteConfig.address.street` + `addressLine(locale)` + `mapsLink()` |
| Footer | the old "Klang Valley, Malaysia" line is replaced by the full address, linked to Google Maps |
| Contact page | address card first in the info column, with a Maps link and the appointment note |
| `HVACBusiness` JSON-LD | `streetAddress`, `addressLocality`, `addressRegion`, `addressCountry`, plus `hasMap` |
| `/llms.txt` | `Address:` line in the Contact section |

The street, neighbourhood and city stay in Latin script in all three languages;
only the country word translates (`Malaysia` / `Malaysia` / `马来西亚`), matching
how the site already treats place names. Phone, WhatsApp and e-mail are untouched.

---

## 2. Where each channel appears

| Surface | WhatsApp | Call | E-mail | Notes |
| --- | --- | --- | --- | --- |
| Desktop utility bar | ✅ number | ✅ | ✅ `hello@` | top strip, `lg+` |
| Header (tablet/desktop cluster) | ✅ quote button | ✅ number/`Call us` | — (in utility bar + footer) | cluster stays within its width budget |
| Mobile menu sheet | ✅ | ✅ | ✅ | three stacked buttons |
| Mobile sticky bar | ✅ | ✅ | ✅ | 3-up grid; falls back to 2-up if the number is ever unpublished |
| Home hero | ✅ | ✅ | — | unchanged pair |
| Home FAQ sidebar | ✅ | ✅ | ✅ | |
| Home closing CTA band | ✅ | ✅ | ✅ | third, outlined button |
| Footer CTA strip | ✅ | ✅ | ✅ | |
| Footer contact column | ✅ | ✅ | ✅ | address item now pre-fills subject + body |
| Contact page | ✅ | ✅ | ✅ | all three cards always visible now |
| Contact page / quote form footer | ✅ | — | ✅ | "Email instead" beside "Send on WhatsApp instead" |
| Service detail pages | ✅ | ✅ | ✅ | header pair + sticky booking card |
| Common-problem pages | ✅ | ✅ | ✅ | header pair + sticky card |
| Equipment hubs (wall / cassette / system pages) | ✅ | ✅ | ✅ | quote block |
| Commercial pages (bulk servicing, programmes) | ✅ | ✅ | ✅ | hero + sidebar |
| Service-area pages, pricing, guides | ✅ | — | ✅ | via the shared CTA band / footer |
| Bulk quote form | ✅ | — | ✅ | "Continue by e-mail" carries the same job details as the WhatsApp hand-off |
| Search results, FAQ page, 404 | ✅ | ✅ where present | ✅ | |
| `/llms.txt` | ✅ | ✅ | ✅ | AI answer engines now see the same three channels |
| JSON-LD `Organization` + `HVACBusiness` | — | ✅ `telephone` | ✅ `email` | `telephone` is emitted automatically once the number is real |

No `tel:`, `wa.me` or `mailto:` link is created anywhere that was not already a
contact call-to-action, and none of the existing page URLs, titles, descriptions
or canonical tags changed.

---

## 3. Pre-filled messages and subjects

WhatsApp messages already existed per context and are unchanged in tone — service
name, problem name, area, pricing, bulk job. E-mail is new and follows the same
idea: the subject carries the page context so the inbox can be triaged without
opening the message.

| Context | Subject |
| --- | --- |
| Header, footer, mobile bar, FAQ, 404/contact cards | `Website enquiry — ALFAZAL AIR CARE` |
| Quote form, equipment and commercial pages | `Quotation request — ALFAZAL AIR CARE` |
| Service page | `<Service name>: Service enquiry — ALFAZAL AIR CARE` |
| Problem page | `<Problem name>: Repair enquiry — ALFAZAL AIR CARE` |
| Bulk pages and bulk form | `Bulk servicing enquiry — ALFAZAL AIR CARE` |
| Search / pricing | `Website enquiry` / `Price enquiry — ALFAZAL AIR CARE` |
| 404 | `Broken link — ALFAZAL AIR CARE` |

Subjects and bodies are localised in `lib/i18n/dictionary.ts` (`email.*`), so a
Malay reader gets a Malay subject and a Chinese reader a Chinese one. The body
pre-fills three useful lines — area, number/type of units, preferred date — so the
first reply can be a quote instead of a question.

---

## 4. Is `hello@alfazalaircare.com` a working mailbox?

**No — not as a mailbox.** A `mailto:` link only opens the visitor's mail app; it
does not prove anything receives mail. DNS was read (read-only, nothing changed)
on 30 November 2026:

| Record | Current value | What it means |
| --- | --- | --- |
| `MX alfazalaircare.com` | `10 eforward1–5.registrar-servers.com` (Namecheap) | Namecheap **e-mail forwarding**, not a mailbox host |
| `TXT alfazalaircare.com` | `v=spf1 include:spf.efwd.registrar-servers.com ~all` | authorises the forwarder only; no mailbox provider |
| `TXT _dmarc` | `v=DMARC1; p=none;` | monitoring only, no `rua` reporting address |
| `_domainkey` (default / privateemail) | none | no DKIM key for a mailbox |
| `mail.` / `imap.` | NXDOMAIN | no mailbox server published |
| `resend._domainkey` + `send.` MX/SPF | present | **outbound** product mail via Resend is domain-verified |
| `www` CNAME | Vercel | website hosting, unrelated to mail |

**Update — the owner configured the Namecheap forwarding settings.** DNS was
re-read immediately afterwards and is unchanged in shape: the same `eforward*`
MX, the same SPF include, still no DKIM, still DMARC `p=none`. That is exactly
what a correctly configured *forwarder* looks like — it does not (and cannot)
create a mailbox.

**Two-minute inbound test (the only proof that matters):** send a mail from a
personal Gmail/Outlook account to `hello@alfazalaircare.com`, then check the
destination inbox you entered in Namecheap **and its spam folder**. If nothing
arrives within a few minutes, the alias or the destination address is missing or
wrong in the Namecheap dashboard — the site cannot fix that from code.

**Confirmed 30 Nov 2026:** the owner tested a mail to `hello@` and it arrived, and
the three Vercel variables (`RESEND_API_KEY`, `QUOTE_NOTIFY_EMAIL`,
`QUOTE_FROM_EMAIL`) are set, so the site's own form notifications now leave through
Resend. Both quote forms were tested end to end.

So today:

* **Inbound** — mail to `hello@` is accepted by the forwarder only if an alias for
  `hello@` exists in the Namecheap dashboard. That setting is not visible in DNS
  and cannot be verified from outside; if no alias exists the message is
  silently dropped (forwarders normally accept-then-discard to avoid backscatter).
  **The owner must confirm this in Namecheap → Domain List → alfazalaircare.com →
  Email Forwarding / Private Email.**
* **Outbound** — impossible from `hello@` today. There is no mailbox, no SMTP
  credential and no DKIM key, so a reply sent "from hello@" would fail SPF
  alignment. DMARC `p=none` means it is not rejected, but Gmail/Outlook will
  likely warn or spam-folder it.
* **Website leads** — `/api/quote` and `/api/bulk-quote` send through Resend as
  `quotes@alfazalaircare.com`, which *is* verified at DNS level. Delivery still
  depends on `RESEND_API_KEY` and `QUOTE_NOTIFY_EMAIL` being set in Vercel; the
  build prints a warning while they are missing, and the owner has not confirmed
  them.

### What would make `hello@` a real mailbox (owner decision, needs authorisation)

1. Choose a mailbox host: Namecheap Private Email (cheapest, same registrar),
   Google Workspace, Zoho Mail or Microsoft 365.
2. Point `MX` at that host (replacing the `eforward*` records if forwarding is
   retired; keeping the `efwd` SPF include only if forwarding stays).
3. Add the provider's `SPF` include and its `DKIM` key(s) — the DNS changes the
   provider gives you copy-paste.
4. Tighten DMARC to `p=quarantine; rua=mailto:dmarc@alfazalaircare.com` once SPF
   and DKIM pass, so failures are reported instead of hidden.
5. Set `QUOTE_NOTIFY_EMAIL=hello@alfazalaircare.com` in Vercel, plus
   `RESEND_API_KEY`.

**None of this was changed.** Domain, DNS, mailbox and Resend configuration are
untouched by this work.

---

## 5. Second pass — polish (same day)

After the first review round, six things that were "fine but not right" were
tightened. None of them touch copy, URLs or layout budgets:

| What | Why |
| --- | --- |
| `contactPoint` added to the Organization schema | Google and answer engines get phone + email + the three languages in one entity, instead of inferring them from the footer |
| 404 page: `tel:` moved out of a Next `<Link>` | A dialler link is not an app route; it is a plain anchor now, and the button shows the real number |
| Privacy / terms / cookies: a "questions about this notice" card | The statutory PDPA sentence now sits next to a real `mailto:` with `PDPA request` already in the subject — prose alone cannot be tapped |
| Calculators: "Email these results" | The BTU / HP / running-cost tools already had a WhatsApp hand-off; the same figures now go by mail, so a landlord without WhatsApp is not stuck |
| Bulk servicing hero | The WhatsApp button carried a phone icon — now the WhatsApp mark, matching every other WhatsApp link |
| Mobile bar accessible names | "Call now" and "Email" now announce the number and the address to screen readers instead of a bare verb |

## 6. Files changed

| File | Change |
| --- | --- |
| `lib/site.ts` | real phone/whatsapp values; new `mailtoLink(subject, body)` + `EMAIL_DEFAULT_SUBJECT`; guard docblock updated |
| `lib/i18n/dictionary.ts` | `header.emailUs`, `footer.ctaEmail`, `actions.email`, `form.emailFallback`, and a new `email.*` block (7 subjects + body) in EN / MS / ZH |
| `components/layout/site-header.tsx` | e-mail in the utility bar; e-mail button in the mobile sheet |
| `components/layout/mobile-call-bar.tsx` | WhatsApp + call + e-mail in one row; accessible label updated |
| `components/layout/site-footer.tsx` | third CTA button; contact-column link pre-fills subject/body |
| `components/sections/home-cta.tsx` | third, outlined e-mail button |
| `components/pages/contact-page.tsx` | e-mail card pre-fills; e-mail beside the WhatsApp fallback |
| `components/pages/service-detail.tsx`, `problem-detail.tsx` | header e-mail link + sidebar e-mail button |
| `components/pages/unit-service-page.tsx`, `unit-system-page.tsx` | e-mail in the quote block |
| `components/pages/bulk-service-page.tsx`, `bulk-system-page.tsx`, `bulk-servicing-page.tsx`, `programme-page.tsx` | e-mail in the quote block / hero |
| `components/pages/faq-page.tsx`, `components/sections/home-faq.tsx`, `components/pages/not-found-page.tsx` | e-mail alongside the existing pair |
| `components/quote-form.tsx`, `components/bulk/bulk-quote-form.tsx` | "Email instead" / "Continue by e-mail" fallback |
| `components/search/search-results.tsx` | e-mail chip in the result action row |
| `lib/content/bulk-servicing.ts` | `emailFallback` label in three languages |
| `lib/structured-data.ts` | comment only — `telephone` now emits because the number is real |
| `app/llms.txt/route.ts` | phone / WhatsApp / e-mail lines in the Contact section |
| `components/tools/parts.tsx`, `lib/tools/i18n.ts` | "Email these results" on every calculator |
| `components/pages/legal-page.tsx` | PDPA contact card with a pre-filled mailto |
| `lib/structured-data.ts` | `contactPoint` (telephone, email, availableLanguage, areaServed) |
| `README.md`, `docs/phase-3-owner-decisions.md`, `docs/remaining-work-audit.md` | config example and status brought up to date |

No new dependency, script, tracker or image. The only added payload is inline
markup and a handful of label strings — the build size is unchanged to the byte
per route.

---

## 7. Verification

See the change report in chat for the exact numbers: TypeScript, ESLint,
`next build` page count, the `.qa` gate suite, and curl checks against a local
production server for the header, mobile bar, contact page, service page,
problem page, bulk page and all three locales.

Intentionally unchanged: the customer phone-field hints (`e.g. 012-345 6789`)
are examples for the visitor's own number, not our contact details, so the
`grep` for the old placeholder is clean while those remain.

---

## 8. Deploy gate

Nothing was pushed to production. Merge and deploy only after the owner has
reviewed this report, clicked the three links on a phone and on desktop, and
decided what to do about the mailbox in section 4.
