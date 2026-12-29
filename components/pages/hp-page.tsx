import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Info, MapPin, Phone, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { SectionHeading } from "@/components/section-heading";
import { FaqList } from "@/components/faq-list";
import { HomeCta } from "@/components/sections/home-cta";
import { JsonLd } from "@/components/json-ld";
import { Button } from "@/components/ui/button";
import { QuoteForm } from "@/components/quote-form";
import {
  hpPageCopy,
  hpPageMeta,
  hpSingleKeys,
  type HpBandKey,
  type HpPageKey,
} from "@/lib/content/hp-pages";
import {
  hpServiceAnchors,
  hpServiceAnchorUi,
} from "@/lib/content/hp-service-anchors";
import { hpSingleMeta, type HpSingleKey } from "@/lib/content/hp-single";
import { unitSystems } from "@/lib/content/unit-systems";
import { bandBulkTiers, bandById, rowsForBand } from "@/lib/pricing/hp-bands";
import {
  categoryLabels,
  CONTACT_FOR_QUOTATION,
  priceText,
  ringgit,
  unitTypeLabels,
} from "@/lib/pricing";
import { graph, getBreadcrumbSchema, getFaqSchema, getServiceSchema } from "@/lib/structured-data";
import { href } from "@/lib/i18n/routes";
import { dictionaries } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/config";
import { coverageGroups } from "@/lib/site";

const ui = {
  en: {
    parent: { wall: "Wall-mounted servicing", cassette: "Ceiling cassette servicing" },
    units: "units",
    from: "From",
    quotationTier: "100+ units",
    quoteSectionTitle: "Send the unit count and the room",
    coverage: "Service area",
    allAreas: "All service areas",
    warrantyLabel: "What is written down",
    bandFacts: "This band at a glance",
    servicing: "Normal servicing",
    wash: "Chemical wash",
    compareWith: "The other size in this band",
    bulkRates: "Bulk rates for this size",
  },
  ms: {
    parent: { wall: "Servis unit dinding", cassette: "Servis cassette siling" },
    units: "unit",
    from: "Dari",
    quotationTier: "100+ unit",
    quoteSectionTitle: "Beritahu bilangan unit dan bilik",
    coverage: "Kawasan servis",
    allAreas: "Semua kawasan servis",
    warrantyLabel: "Apa yang ditulis",
    bandFacts: "Kelas ini secara ringkas",
    servicing: "Servis biasa",
    wash: "Cuci kimia",
    compareWith: "Saiz lain dalam kelas ini",
    bulkRates: "Kadar pukal untuk saiz ini",
  },
  zh: {
    parent: { wall: "壁挂机保养", cassette: "天花卡式机保养" },
    units: "台",
    from: "起",
    quotationTier: "100 台以上",
    quoteSectionTitle: "告诉我们台数与房间情况",
    coverage: "服务范围",
    allAreas: "全部服务地区",
    warrantyLabel: "书面写明的事",
    bandFacts: "这一档一览",
    servicing: "常规保养",
    wash: "化学清洗",
    compareWith: "同一档中的另一个型号",
    bulkRates: "此型号的批量价格",
  },
} as const;

export function HpPage({ locale, pageKey }: { locale: Locale; pageKey: HpPageKey }) {
  const meta = hpPageMeta[pageKey];
  const band = bandById(meta.system, meta.bandId);
  if (!band) throw new Error(`Unknown HP band: ${meta.bandId}`);
  /** A single-HP page names that size; a band page names the band. */
  const bandLabel = meta.label ?? band.label;
  /*
   * A single-HP page is a capacity page, not a second copy of its band page.
   * Before this flag the two pages inside a band were 70–73 % the same text:
   * the band's "what this is sized for" essay, its servicing rhythm and its bulk
   * ladder were repeated word for word on every size. They now live on the band
   * page, which the size page links to; the size page keeps what is actually
   * about that size — its own prices, timings, questions and links.
   */
  const isSingle = Boolean(meta.label);
  const singleMeta = isSingle ? hpSingleMeta[pageKey as HpSingleKey] : null;
  const sibling = singleMeta
    ? (hpSingleKeys.find((key) => {
        const other = hpSingleMeta[key];
        return other.band === singleMeta.band && other.label !== singleMeta.label;
      }) ?? null)
    : null;

  const c = hpPageCopy[pageKey][locale];
  const t = dictionaries[locale];
  const u = ui[locale];
  const path = href(locale, meta.route);

  const system = unitSystems[meta.system];
  const parentPath = href(locale, system.route);
  const parentLabel = u.parent[meta.system];
  const rows = rowsForBand(meta.system, band.label);
  const tiers = bandBulkTiers(band);

  // The 100+ rung now carries a published rate (25% off the band), so the
  // "contact us" row is only needed while the ladder still ends in a tier with
  // no numbers of its own.
  const hasPublishedTopTier = (tiers ?? []).some(
    (tier) => tier.max === null && tier.rates !== null,
  );

  const servicingRow = rows.find((row) => row.category === "Normal Servicing");
  const washRow = rows.find((row) => row.category === "Chemical Wash");

  /* S4-09: the HP × service long tail is served by anchors on this page, not by
     separate URLs that would compete with it. */
  const anchors = isSingle ? [] : hpServiceAnchors(pageKey as HpBandKey, locale);
  const anchorUi = hpServiceAnchorUi(locale);

  return (
    <>
      <JsonLd
        data={graph([
          getServiceSchema({
            locale,
            name: c.h1,
            description: c.description,
            path,
            serviceType: `${unitTypeLabels[meta.system][locale]} ${bandLabel}`,
          }),
          getFaqSchema(
            c.faqs.map((faq) => ({ question: faq.question, answer: faq.answer })),
            path,
          ),
          getBreadcrumbSchema([
            { name: t.a11y.home, path: href(locale, "home") },
            { name: t.nav.services, path: href(locale, "services") },
            { name: parentLabel, path: parentPath },
            { name: bandLabel, path },
          ]),
        ])}
      />

      <PageHeader
        eyebrow={c.eyebrow}
        title={c.h1}
        description={c.lead}
        homeLabel={t.a11y.home}
        breadcrumbLabel={t.a11y.breadcrumb}
        breadcrumbs={[
          { name: t.a11y.home, href: href(locale, "home") },
          { name: t.nav.services, href: href(locale, "services") },
          { name: parentLabel, href: parentPath },
          { name: bandLabel },
        ]}
      >
        <div className="mt-6 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link href="#hp-quote">
              {c.bookCta}
              <ArrowRight className="size-4" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href={href(locale, "pricing")}>{c.quoteCta}</Link>
          </Button>
        </div>
        {anchors.length ? (
          <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[12.5px] text-ink-500">
            <span className="font-semibold uppercase tracking-[0.12em]">{anchorUi.jump}</span>
            {anchors.map((anchor) => (
              <Link
                key={anchor.id}
                href={`#${anchor.id}`}
                className="font-semibold text-brand-800 underline-offset-2 hover:underline"
              >
                {anchor.heading}
              </Link>
            ))}
          </p>
        ) : null}
      </PageHeader>

      <section className="bg-white py-12 sm:py-14 lg:py-16">
        <div className="container-page grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-5">
            {c.intro.map((paragraph) => (
              <p key={paragraph.slice(0, 40)} className="text-[15px] leading-relaxed text-ink-600">
                {paragraph}
              </p>
            ))}
            <Link
              href={parentPath}
              className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-brand-800 transition hover:text-brand-900"
            >
              <ArrowLeft className="size-3.5" aria-hidden />
              {parentLabel}
            </Link>
          </div>

          <aside className="rounded-2xl border border-border bg-muted/30 p-5">
            <h2 className="font-display text-base font-bold text-ink-950">{u.bandFacts}</h2>
            <dl className="mt-3 space-y-2 text-[13.5px]">
              {servicingRow ? (
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="text-ink-600">{u.servicing}</dt>
                  <dd className="font-semibold tabular-nums text-ink-950">
                    {priceText(servicingRow, locale)}
                  </dd>
                </div>
              ) : null}
              {washRow ? (
                <div className="flex items-baseline justify-between gap-3 border-t border-border pt-2">
                  <dt className="text-ink-600">{u.wash}</dt>
                  <dd className="font-semibold tabular-nums text-ink-950">
                    {priceText(washRow, locale)}
                  </dd>
                </div>
              ) : null}
            </dl>
            <div className="mt-4 border-t border-border pt-4">
              <h3 className="flex items-center gap-2 text-[12.5px] font-semibold uppercase tracking-[0.12em] text-ink-500">
                <MapPin className="size-3.5 text-brand-700" aria-hidden />
                {u.coverage}
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-ink-600">
                {coverageGroups.map((group) => group.name).join(" · ")}
              </p>
              <Button asChild size="sm" variant="outline" className="mt-3">
                <Link href={href(locale, "serviceAreas")}>{u.allAreas}</Link>
              </Button>
            </div>
          </aside>
        </div>
      </section>

      <section id="prices" className="border-y border-border bg-muted/30 py-12 sm:py-14 lg:py-16">
        <div className="container-page">
          <SectionHeading title={c.priceTitle} description={c.priceBody} />
          <div className="mt-8 overflow-x-auto rounded-2xl border border-border bg-white">
            <table className="w-full min-w-[560px] text-left text-[13.5px]">
              <caption className="sr-only">{c.priceTitle}</caption>
              <thead className="bg-ink-950 text-white">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    {c.columnService}
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    {c.columnScope}
                  </th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">
                    {c.columnPrice}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {rows.map((row) => (
                  <tr key={`${row.category}-${row.specification}`}>
                    <th scope="row" className="px-4 py-2.5 text-left font-semibold text-ink-950">
                      {categoryLabels[row.category]?.[locale] ?? row.service}
                    </th>
                    <td className="px-4 py-2.5 text-ink-700">
                      {row.specification.split("|").slice(-1)[0].trim()}
                    </td>
                    <td className="px-4 py-2.5 text-right font-semibold tabular-nums text-ink-950">
                      {priceText(row, locale)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 flex items-start gap-2 text-[12.5px] leading-relaxed text-ink-500">
            <Info aria-hidden className="mt-0.5 size-3.5 shrink-0" />
            {bandLabel} · {unitTypeLabels[meta.system][locale]}
          </p>
          {c.priceNote ? (
            <p className="mt-2 flex items-start gap-2 text-[12.5px] leading-relaxed text-ink-500">
              <Info aria-hidden className="mt-0.5 size-3.5 shrink-0" />
              {c.priceNote}
            </p>
          ) : null}
        </div>
      </section>

      {anchors.length ? (
        <section className="bg-white py-12 sm:py-14 lg:py-16">
          <div className="container-page">
            <SectionHeading title={anchorUi.title} description={anchorUi.intro} />
            <div className="mt-8 grid gap-5 lg:grid-cols-3">
              {anchors.map((anchor) => (
                <article
                  key={anchor.id}
                  id={anchor.id}
                  className="scroll-mt-28 rounded-2xl border border-border bg-muted/20 p-5"
                >
                  <h3 className="font-display text-[15px] font-bold text-ink-950">{anchor.heading}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-ink-600">{anchor.body}</p>
                  <ul className="mt-3 space-y-1.5">
                    {anchor.points.map((point) => (
                      <li key={point} className="flex items-start gap-2 text-[12.5px] leading-relaxed text-ink-600">
                        <CheckCircle2 aria-hidden className="mt-0.5 size-3.5 shrink-0 text-brand-700" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 flex items-baseline justify-between gap-3 border-t border-border pt-3 text-[12.5px]">
                    <span className="text-ink-500">{anchor.priceLabel}</span>
                    <span className="font-display font-bold tabular-nums text-ink-950">{anchor.price}</span>
                  </p>
                  <p className="mt-2 text-[12px] leading-relaxed text-ink-500">
                    <span className="font-semibold text-ink-600">{anchorUi.never}: </span>
                    {anchor.never}
                  </p>
                  <Link
                    href={anchor.link.href}
                    className="mt-3 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-brand-800 transition hover:text-brand-900"
                  >
                    {anchor.link.label}
                    <ArrowRight className="size-3" aria-hidden />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {isSingle ? (
        <div className="container-page flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-border pb-6 text-[13px]">
          <Link
            href={href(locale, meta.system === "cassette" ? "bulkCassette" : "bulkWall")}
            className="inline-flex items-center gap-1.5 font-semibold text-brand-800 transition hover:text-brand-900"
          >
            {u.bulkRates}
            <ArrowRight className="size-3.5" aria-hidden />
          </Link>
          {sibling ? (
            <Link
              href={href(locale, hpSingleMeta[sibling].route)}
              className="inline-flex items-center gap-1.5 font-semibold text-ink-600 transition hover:text-brand-800"
            >
              {u.compareWith}: {hpSingleMeta[sibling].label}
              <ArrowRight className="size-3" aria-hidden />
            </Link>
          ) : null}
        </div>
      ) : null}

      {tiers && !isSingle ? (
        <section className="bg-white py-12 sm:py-14 lg:py-16">
          <div className="container-page">
            <SectionHeading title={c.bulkTitle} description={c.bulkBody} />
            <div className="mt-8 overflow-x-auto rounded-2xl border border-border bg-white">
              <table className="w-full min-w-[520px] text-left text-[13.5px]">
                <caption className="sr-only">{c.bulkTitle}</caption>
                <thead className="bg-ink-950 text-white">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      {c.bulkColumnUnits}
                    </th>
                    <th scope="col" className="px-4 py-3 text-right font-semibold">
                      {c.bulkColumnService}
                    </th>
                    <th scope="col" className="px-4 py-3 text-right font-semibold">
                      {c.bulkColumnWash}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {tiers
                    .filter((tier) => tier.rates !== null)
                    .map((tier) => (
                      <tr key={tier.id}>
                        <th scope="row" className="px-4 py-2.5 text-left font-semibold text-ink-950">
                          {tier.max === null
                            ? `${tier.min}+ ${u.units}`
                            : tier.min === tier.max
                              ? `${tier.min} ${u.units}`
                              : `${tier.min}–${tier.max} ${u.units}`}
                        </th>
                        <td className="px-4 py-2.5 text-right tabular-nums text-ink-700">
                          {ringgit(tier.rates!.servicing)}
                        </td>
                        <td className="px-4 py-2.5 text-right tabular-nums text-ink-700">
                          {ringgit(tier.rates!.chemicalWash)}
                        </td>
                      </tr>
                    ))}
                  {hasPublishedTopTier ? null : (
                    <tr>
                      <th scope="row" className="px-4 py-2.5 text-left font-semibold text-ink-950">
                        {u.quotationTier}
                      </th>
                      <td
                        colSpan={2}
                        className="px-4 py-2.5 text-right text-[12.5px] text-ink-500"
                      >
                        {CONTACT_FOR_QUOTATION[locale]}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            <p className="mt-4">
              <Link
                href={href(locale, meta.system === "cassette" ? "bulkCassette" : "bulkWall")}
                className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-brand-800 transition hover:text-brand-900"
              >
                {c.bulkTitle}
                <ArrowRight className="size-3.5" aria-hidden />
              </Link>
            </p>
          </div>
        </section>
      ) : null}

      {!isSingle ? (
      <section className="border-y border-border bg-muted/30 py-12 sm:py-14 lg:py-16">
        <div className="container-page">
          <SectionHeading title={c.useTitle} description={c.useIntro} />
          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {c.uses.map((use) => (
              <div key={use.title} className="rounded-2xl border border-border bg-white p-5">
                <CheckCircle2 aria-hidden className="size-5 text-brand-600" />
                <h3 className="mt-3 font-display text-[14px] font-bold text-ink-950">{use.title}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-ink-600">{use.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      ) : null}

      <section className="bg-white py-12 sm:py-14 lg:py-16">
        <div className="container-page grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading title={c.timingTitle} align="left" />
            <dl className="mt-6 space-y-4">
              {c.timing.map((item) => (
                <div key={item.label} className="rounded-xl border border-border bg-muted/20 p-4">
                  <dt className="font-display text-[13.5px] font-bold text-ink-950">{item.label}</dt>
                  <dd className="mt-1 text-[13px] leading-relaxed text-ink-600">{item.body}</dd>
                </div>
              ))}
            </dl>
          </div>
          {!isSingle ? (
            <div>
              <SectionHeading title={c.rhythmTitle} align="left" />
              <div className="mt-6 space-y-4">
                {c.rhythm.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)} className="text-[13.5px] leading-relaxed text-ink-600">
                    {paragraph}
                  </p>
                ))}
                <p className="flex items-start gap-2.5 rounded-xl border border-border bg-muted/20 p-4 text-[13px] leading-relaxed text-ink-600">
                  <ShieldCheck aria-hidden className="mt-0.5 size-4 shrink-0 text-brand-700" />
                  {c.warranty}
                </p>
              </div>
            </div>
          ) : null}
        </div>
      </section>

      <section id="hp-quote" className="border-y border-border bg-muted/30 py-12 sm:py-14 lg:py-16">
        <div className="container-page grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div>
            <SectionHeading title={u.quoteSectionTitle} description={c.quoteBody} align="left" />
            <div className="mt-5 flex flex-wrap gap-3">
              <Button asChild variant="outline">
                <Link href={href(locale, "contact")}>
                  <Phone className="size-4" />
                  {c.quoteCta}
                </Link>
              </Button>
            </div>
          </div>
          <div className="rounded-3xl border border-border bg-white p-5 shadow-soft sm:p-6">
            <QuoteForm locale={locale} defaultService="normal-service" />
          </div>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-14 lg:py-16">
        <div className="container-page grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <SectionHeading title={c.faqTitle} />
            <FaqList items={c.faqs} />
          </div>
          <div>
            <SectionHeading title={c.relatedTitle} />
            <ul className="mt-5 space-y-2">
              {c.related.map((link) => (
                <li key={link.label}>
                  <Link
                    href={href(locale, link.key)}
                    className="flex items-center justify-between gap-3 rounded-xl border border-border bg-white px-4 py-2.5 text-[13.5px] font-semibold text-ink-800 transition hover:border-brand-300 hover:text-brand-800"
                  >
                    {link.label}
                    <ArrowRight aria-hidden className="size-3.5 text-ink-400" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <HomeCta locale={locale} />
    </>
  );
}
