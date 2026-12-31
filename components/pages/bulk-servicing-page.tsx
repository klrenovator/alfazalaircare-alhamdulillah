import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Check,
  ClipboardCheck,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  X,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/whatsapp";
import { PageHeader } from "@/components/page-header";
import { SectionHeading } from "@/components/section-heading";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { HomeCta } from "@/components/sections/home-cta";
import { GuideBand } from "@/components/sections/guide-links";
import { guideSet } from "@/lib/content/guides";

import { AllInEstimator } from "@/components/bulk/all-in-estimator";
import { MixedFleetCalculator } from "@/components/bulk/mixed-fleet-calculator";
import { MixedFleetExample } from "@/components/bulk/mixed-fleet-example";
import { BulkQuoteForm } from "@/components/bulk/bulk-quote-form";
import { bulkFaqs, bulkPageCopy } from "@/lib/content/bulk-servicing";
import {
  bulkServiceCopy,
  bulkServicePageKeys,
  bulkServicePages,
} from "@/lib/content/bulk-services";
import { bulkSystemCopy } from "@/lib/content/bulk-systems";
import {
  BULK_STARTS_AT,
  bulkCapacities,
  ladderByCapacity,
  type LadderRow,
} from "@/lib/pricing/bulk";
import { ringgit } from "@/lib/pricing";
import {
  graph,
  getBreadcrumbSchema,
  getFaqSchema,
  getServiceSchema,
} from "@/lib/structured-data";
import { href } from "@/lib/i18n/routes";
import { dictionaries } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/config";
import { coverageGroups, mailtoLink, publishedPhone, siteConfig, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * Bulk air-cond servicing landing page.
 *
 * Every price on this page comes from `lib/pricing/bulk.ts`, which itself is
 * derived from the owner-approved ladder. Nothing here types a rate by hand, so
 * the page, the calculator and the quotation desk cannot drift apart.
 */
export function BulkServicingPage({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];

  const bulkGuides = guideSet("bulk", 2);
  const guidesHeading = locale === "en" ? "How quantity pricing is built" : locale === "ms" ? "Bagaimana harga kuantiti dibina" : "数量价是怎么定出来的";
  const guidesIntro = locale === "en" ? "The economics behind a bulk rate, and the scope-of-work clauses that decide whether two tenders are comparable." : locale === "ms" ? "Ekonomi di sebalik kadar pukal, dan klausa skop kerja yang menentukan sama ada dua tender boleh dibandingkan." : "批量价背后的成本逻辑，以及决定两份标书能否横向比较的工作范围条款。";
  const c = bulkPageCopy[locale];
  const faqs = bulkFaqs[locale];
  const path = href(locale, "bulkServicing");

  const ladder = ladderByCapacity();
  const bulkTiers = ladder.filter((row) => row.min >= BULK_STARTS_AT);

  const systemCopy = {
    en: {
      title: "Two systems, two ladders",
      body: "Two equipment systems, and two services that also have their own pages at volume. Every figure on the four pages below comes from the same approved list.",
      cta: "Open the page",
    },
    ms: {
      title: "Dua sistem, dua tangga",
      body: "Dua sistem peralatan, dan dua perkhidmatan yang juga ada halaman sendiri secara pukal. Setiap angka pada empat halaman di bawah datang dari senarai yang sama.",
      cta: "Buka halaman",
    },
    zh: {
      title: "两套系统，两套阶梯",
      body: "两套机型，加上两项在批量下单独成页的服务。以下四个页面上的每个数字都来自同一份已核准清单。",
      cta: "打开页面",
    },
  }[locale];

  const quotationLabel =
    locale === "en"
      ? "Quotation"
      : locale === "ms"
        ? "Sebut harga"
        : "单独报价";

  const ladderRowLabels: Record<LadderRow["id"], string> = {
    standard: c.ladderRows.standard,
    "discount-5": c.ladderRows.five,
    "discount-10": c.ladderRows.ten,
    "bulk-20": c.ladderRows.bulk20,
    "bulk-50": c.ladderRows.bulk50,
    "custom-100": c.ladderRows.custom,
    "corporate-200": c.ladderRows.custom,
    "enterprise-500": c.ladderRows.custom,
  };

  const ladderNoteByTier: Record<LadderRow["id"], string> = {
    standard: c.ladderStandardValue,
    "discount-5": c.ladderFiveValue,
    "discount-10": c.ladderTenValue,
    "bulk-20": c.cardBulkTag,
    "bulk-50": c.cardBulkTag,
    "custom-100": c.cardCustomTag,
    "corporate-200": c.cardCustomTag,
    "enterprise-500": c.cardCustomTag,
  };

  const ladderRows: LadderRow[] = ladder.slice(0, 6);

  // The open-ended top tier has no max, so the label reads "100+" rather than
  // "100-null" in the Offer schema.
  const tierLabel = (row: (typeof bulkTiers)[number]) =>
    row.max === null || row.max === undefined
      ? `${row.min}+ units`
      : `${row.min}–${row.max} units`;

  const offers = bulkTiers.flatMap((row) =>
    row.byCapacity.flatMap((entry) =>
      entry.rates
        ? [
            {
              name: `${tierLabel(row)} · ${entry.capacity.label}`,
              price: entry.rates.servicing,
            },
            {
              name: `${tierLabel(row)} · ${entry.capacity.label} — chemical wash`,
              price: entry.rates.chemicalWash,
            },
          ]
        : [],
    ),
  );

  const serviceSchema = {
    ...getServiceSchema({
      locale,
      name: c.title,
      description: c.description,
      path,
      serviceType: "Bulk air-cond servicing",
    }),
    offers: offers.map((offer) => ({
      "@type": "Offer",
      name: offer.name,
      price: offer.price,
      priceCurrency: "MYR",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: offer.price,
        priceCurrency: "MYR",
        unitText:
          locale === "en" ? "per unit" : locale === "ms" ? "seunit" : "每台",
      },
      availability: "https://schema.org/InStock",
      url: `${path}#bulk-rates`,
    })),
  };

  const whatsappHref = whatsappLink(
    locale === "en"
      ? "Hi ALFAZAL AIR CARE, I would like a bulk aircond servicing quotation. Number of units:"
      : locale === "ms"
        ? "Hai ALFAZAL AIR CARE, saya ingin sebut harga servis aircond pukal. Bilangan unit:"
        : "您好 ALFAZAL AIR CARE，我想索取批量空调保养报价。台数：",
    locale,
  );

  return (
    <>
      <JsonLd
        id="bulk-servicing-schema"
        data={graph([
          serviceSchema,
          getFaqSchema(faqs, path),
          getBreadcrumbSchema([
            { name: t.a11y.home, path: href(locale, "home") },
            { name: t.nav.services, path: href(locale, "services") },
            { name: c.eyebrow, path },
          ]),
        ])}
      />

      <PageHeader
        eyebrow={c.eyebrow}
        title={c.title}
        description={c.description}
        homeLabel={t.a11y.home}
        breadcrumbLabel={t.a11y.breadcrumb}
        breadcrumbs={[
          { name: t.a11y.home, href: href(locale, "home") },
          { name: t.nav.services, href: href(locale, "services") },
          { name: c.eyebrow },
        ]}
      >
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Link
            href="#bulk-quote"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-brand-600 px-6 text-[15px] font-semibold text-white shadow-soft transition hover:bg-brand-700"
          >
            {c.heroPrimary}
            <ArrowRight aria-hidden className="size-4" />
          </Link>
          <a
            href={whatsappHref}
            {...(publishedPhone
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/25 px-6 text-[15px] font-semibold text-white transition hover:border-white/50 hover:bg-white/5"
          >
            <WhatsAppIcon className="size-4" />
            {c.heroSecondary}
          </a>
          <a
            href={mailtoLink(t.email.bulk, t.email.body)}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/25 px-6 text-[15px] font-semibold text-white transition hover:border-white/50 hover:bg-white/5"
          >
            <Mail aria-hidden className="size-4" />
            {t.actions.email}
          </a>
        </div>

        <ul className="mt-6 flex flex-wrap gap-2">
          {c.heroFacts.map((fact) => (
            <li
              key={fact}
              className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[12px] font-medium text-white/80"
            >
              {fact}
            </li>
          ))}
        </ul>

        <p className="mt-4 max-w-2xl text-[12.5px] leading-relaxed text-white/55">
          {c.heroNote}
        </p>
      </PageHeader>

      {/* ── The ladder ─────────────────────────────────────────────────── */}
      <section className="bg-white py-12 sm:py-14 lg:py-16">
        <div className="container-page">
          <SectionHeading
            eyebrow={c.ladderEyebrow}
            title={c.ladderTitle}
            description={c.ladderBody}
            align="left"
            className="max-w-3xl"
          />

          <div className="mt-7 overflow-x-auto rounded-2xl border border-border bg-white shadow-soft">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <caption className="sr-only">{c.ladderTitle}</caption>
              <thead>
                <tr className="bg-ink-950 text-white">
                  <th
                    scope="col"
                    rowSpan={2}
                    className="px-4 py-3 text-[12px] font-semibold align-bottom sm:px-5"
                  >
                    {c.ladderQuantity}
                  </th>
                  <th
                    scope="colgroup"
                    colSpan={bulkCapacities.length}
                    className="border-l border-white/15 px-4 py-2 text-[12px] font-semibold sm:px-5"
                  >
                    {c.ladderNormal}
                  </th>
                  <th
                    scope="colgroup"
                    colSpan={bulkCapacities.length}
                    className="border-l border-white/15 px-4 py-2 text-[12px] font-semibold sm:px-5"
                  >
                    {c.ladderWash}
                  </th>
                </tr>
                <tr className="bg-ink-900 text-white">
                  {[c.ladderNormal, c.ladderWash].map((group) =>
                    bulkCapacities.map((capacity, index) => (
                      <th
                        key={`${group}-${capacity.id}`}
                        scope="col"
                        className={cn(
                          "whitespace-nowrap px-4 py-2 text-[11.5px] font-semibold text-white/80 sm:px-5",
                          index === 0 && "border-l border-white/15",
                        )}
                      >
                        {capacity.label}
                      </th>
                    )),
                  )}
                </tr>
              </thead>
              <tbody>
                {ladderRows.map((row) => {
                  const isBulk = row.pricing === "fixed";
                  const isQuotationOnly = row.pricing === "custom";
                  return (
                    <tr
                      key={row.id}
                      id={isBulk ? `tier-${row.id}` : undefined}
                      className={cn(
                        "border-t border-border",
                        isBulk && "bg-brand-50/50",
                      )}
                    >
                      <th scope="row" className="px-4 py-3 sm:px-5">
                        <span className="block whitespace-nowrap text-[13px] font-semibold text-ink-900">
                          {ladderRowLabels[row.id]}
                        </span>
                        <span
                          className={cn(
                            "mt-1 inline-flex items-center rounded-full px-2 py-0.5 text-[10.5px] font-bold",
                            isBulk
                              ? "bg-brand-600 text-white"
                              : isQuotationOnly
                                ? "bg-ink-950 text-white"
                                : "bg-muted text-ink-600",
                          )}
                        >
                          {isBulk ? c.cardBulkTag : ladderNoteByTier[row.id]}
                        </span>
                      </th>
                      {row.byCapacity.map((entry, index) => (
                        <td
                          key={`normal-${entry.capacity.id}`}
                          className={cn(
                            "whitespace-nowrap px-4 py-3 text-[13px] text-ink-700 sm:px-5",
                            entry.rates ? "font-semibold" : "text-ink-400",
                            index === 0 && "border-l border-border",
                          )}
                        >
                          {entry.rates
                            ? ringgit(entry.rates.servicing)
                            : quotationLabel}
                        </td>
                      ))}
                      {row.byCapacity.map((entry, index) => (
                        <td
                          key={`wash-${entry.capacity.id}`}
                          className={cn(
                            "whitespace-nowrap px-4 py-3 text-[13px] text-ink-700 sm:px-5",
                            entry.rates ? "font-semibold" : "text-ink-400",
                            index === 0 && "border-l border-border",
                          )}
                        >
                          {entry.rates
                            ? ringgit(entry.rates.chemicalWash)
                            : quotationLabel}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <p className="mt-3 max-w-3xl text-[12px] leading-relaxed text-ink-500">
            {c.ladderCapacityNote}
          </p>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <p className="flex items-start gap-2 text-[12.5px] leading-relaxed text-ink-600">
              <ShieldCheck
                aria-hidden
                className="mt-0.5 size-4 shrink-0 text-brand-700"
              />
              {c.ladderNote1}
            </p>
            <p className="flex items-start gap-2 text-[12.5px] leading-relaxed text-ink-600">
              <ClipboardCheck
                aria-hidden
                className="mt-0.5 size-4 shrink-0 text-brand-700"
              />
              {c.ladderNote2}
            </p>
          </div>
        </div>
      </section>

      {/* ── Five cards ─────────────────────────────────────────────────── */}
      <section
        id="bulk-rates"
        className="border-y border-border bg-muted/30 py-12 sm:py-14 lg:py-16"
      >
        <div className="container-page">
          <SectionHeading
            eyebrow={c.cardsEyebrow}
            title={c.cardsTitle}
            description={c.cardsBody}
            align="left"
            className="max-w-3xl"
          />

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {bulkTiers.map((tier) => {
              const fixed = tier.pricing === "fixed";
              const band =
                tier.max === null ? `${tier.min}+` : `${tier.min}–${tier.max}`;
              const cta = fixed
                ? c.cardCtaQuotation
                : tier.pricing === "custom"
                  ? c.cardCtaProject
                  : tier.pricing === "corporate"
                    ? c.cardCtaCorporate
                    : c.cardCtaTeam;

              return (
                <div
                  key={tier.id}
                  className={cn(
                    "flex flex-col rounded-2xl border bg-white p-5 shadow-soft",
                    fixed
                      ? "border-brand-300 ring-1 ring-brand-200"
                      : "border-border",
                  )}
                >
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-500">
                    {band}
                  </p>
                  <p className="mt-0.5 text-[12px] text-ink-500">
                    {locale === "en"
                      ? "units"
                      : locale === "ms"
                        ? "unit"
                        : "台"}
                  </p>

                  {fixed ? (
                    <div className="mt-4 flex-1 space-y-2.5">
                      {tier.byCapacity.map((entry) => (
                        <div
                          key={entry.capacity.id}
                          className="border-t border-border pt-2.5 first:border-0 first:pt-0"
                        >
                          <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-ink-500">
                            {entry.capacity.label}
                          </p>
                          {entry.rates ? (
                            <p className="mt-0.5 flex items-baseline gap-1.5 whitespace-nowrap">
                              <span className="font-display text-[19px] font-extrabold tracking-tight text-ink-950">
                                {ringgit(entry.rates.servicing)}
                              </span>
                              <span className="text-[11px] text-ink-400">
                                /
                              </span>
                              <span className="text-[13px] font-semibold text-ink-600">
                                {ringgit(entry.rates.chemicalWash)}
                              </span>
                            </p>
                          ) : (
                            <p className="mt-0.5 text-[13px] font-semibold text-ink-500">
                              {quotationLabel}
                            </p>
                          )}
                        </div>
                      ))}
                      <p className="text-[10.5px] leading-snug text-ink-500">
                        {c.cardNormalLabel} / {c.cardWashLabel} ·{" "}
                        {c.cardPerUnit}
                      </p>
                    </div>
                  ) : (
                    <div className="mt-4 flex flex-1 flex-col">
                      <p className="font-display text-[17px] font-extrabold leading-snug tracking-tight text-ink-950">
                        {tier.pricing === "custom"
                          ? c.cardCustomTag
                          : locale === "en"
                            ? tier.pricing === "corporate"
                              ? "Corporate quotation"
                              : "Enterprise quotation"
                            : locale === "ms"
                              ? tier.pricing === "corporate"
                                ? "Sebut harga korporat"
                                : "Sebut harga enterprise"
                              : tier.pricing === "corporate"
                                ? "企业报价"
                                : "大型项目报价"}
                      </p>
                      <p className="mt-1.5 text-[12px] leading-relaxed text-ink-500">
                        {locale === "en"
                          ? "Site check, phasing and a written proposal."
                          : locale === "ms"
                            ? "Semakan tapak, fasa kerja dan cadangan bertulis."
                            : "现场查看、分期方案与书面提案。"}
                      </p>
                    </div>
                  )}

                  <Link
                    href="#bulk-quote"
                    className={cn(
                      "mt-5 inline-flex h-10 items-center justify-center gap-1.5 rounded-xl px-3 text-[12.5px] font-semibold transition",
                      fixed
                        ? "bg-brand-600 text-white hover:bg-brand-700"
                        : "border border-border text-ink-800 hover:border-brand-300 hover:text-brand-700",
                    )}
                  >
                    {cta}
                    <ArrowRight aria-hidden className="size-3.5" />
                  </Link>
                </div>
              );
            })}
          </div>

          <p className="mt-5 max-w-3xl text-[12.5px] leading-relaxed text-ink-600">
            {c.cardsFootnote}
          </p>
          <p className="mt-2 text-[11.5px] text-ink-400">{c.cardsBasis}</p>
        </div>
      </section>

      {/* ── By equipment system ─────────────────────────────────────────── */}
      <section className="bg-white py-12 sm:py-14 lg:py-16">
        <div className="container-page">
          <SectionHeading
            title={systemCopy.title}
            description={systemCopy.body}
            align="left"
            className="max-w-3xl"
          />
          <div className="mt-7 grid gap-5 sm:grid-cols-2">
            {[
              ...(["wall", "cassette"] as const).map((key) => ({
                href: href(
                  locale,
                  key === "wall" ? "bulkWall" : "bulkCassette",
                ),
                eyebrow: bulkSystemCopy[key][locale].eyebrow,
                lead: bulkSystemCopy[key][locale].lead,
              })),
              ...(
                [
                  ["bulkInstallWall", "wall"],
                  ["bulkInstallCassette", "cassette"],
                ] as const
              ).map(([route, system]) => ({
                href: href(locale, route),
                eyebrow:
                  locale === "en"
                    ? `Bulk installation · ${system === "wall" ? "wall-mounted" : "ceiling cassette"}`
                    : locale === "ms"
                      ? `Pemasangan pukal · ${system === "wall" ? "unit dinding" : "cassette siling"}`
                      : `批量安装 · ${system === "wall" ? "壁挂机" : "天花卡式机"}`,
                lead:
                  locale === "en"
                    ? "Installation takes the same 5–25% ladder, on the installation charge only. Materials stay at published rates."
                    : locale === "ms"
                      ? "Pemasangan menerima tangga 5–25% yang sama, pada caj pemasangan sahaja. Bahan kekal pada kadar diterbitkan."
                      : "安装走同一条 5–25% 阶梯，只打在安装费上。材料按公布价。",
              })),
              ...bulkServicePageKeys.map((key) => ({
                href: href(locale, bulkServicePages[key].route),
                eyebrow: bulkServiceCopy[key][locale].eyebrow,
                lead: bulkServiceCopy[key][locale].lead,
              })),
            ].map((card) => {
              return (
                <Link
                  key={card.href}
                  href={card.href}
                  className="group flex flex-col justify-between rounded-2xl border border-border bg-muted/20 p-5 transition hover:border-brand-300 hover:bg-white"
                >
                  <div>
                    <h3 className="font-display text-[15px] font-bold text-ink-950">
                      {card.eyebrow}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-[13px] leading-relaxed text-ink-600">
                      {card.lead}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-brand-800">
                    {systemCopy.cta}
                    <ArrowRight
                      className="size-3.5 transition group-hover:translate-x-0.5"
                      aria-hidden
                    />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Calculator ─────────────────────────────────────────────────── */}
      <section
        id="bulk-calculator"
        className="bg-white py-12 sm:py-14 lg:py-16"
      >
        <div className="container-page">
          <SectionHeading
            eyebrow={c.calculatorEyebrow}
            title={c.calculatorTitle}
            description={c.calculatorBody}
            align="left"
            className="max-w-3xl"
          />
          <div className="mt-7">
            {/* The all-in estimator replaced the servicing-only box: same
                arithmetic, but it also answers the wash, overhaul and
                installation questions the page raises. */}
            <AllInEstimator locale={locale} initialService="servicing" id="bulk-estimator" />
          </div>
        </div>
      </section>

      {/* ── Mixed fleet ────────────────────────────────────────────────── */}
      <section
        id="mixed-fleet"
        className="border-t border-border bg-white py-12 sm:py-14 lg:py-16"
      >
        <div className="container-page">
          <SectionHeading
            eyebrow={c.mixed.eyebrow}
            title={c.mixed.title}
            description={c.mixed.body}
            align="left"
            className="max-w-3xl"
          />
          <div className="mt-7">
            <MixedFleetCalculator locale={locale} />
          </div>
          <div className="mt-8">
            <h3 className="font-display text-[15px] font-extrabold text-ink-950">
              {c.mixed.exampleTitle}
            </h3>
            <p className="mt-1.5 max-w-3xl text-[13.5px] leading-relaxed text-ink-600">
              {c.mixed.exampleBody}
            </p>
          </div>
          <MixedFleetExample locale={locale} />
        </div>
      </section>

      {/* ── Scope ──────────────────────────────────────────────────────── */}
      <section className="border-y border-border bg-muted/30 py-12 sm:py-14 lg:py-16">
        <div className="container-page">
          <SectionHeading
            eyebrow={c.scopeEyebrow}
            title={c.scopeTitle}
            description={c.scopeBody}
            align="left"
            className="max-w-3xl"
          />

          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            <div className="rounded-2xl border border-brand-200 bg-white p-5 sm:p-6">
              <h3 className="font-display text-[15px] font-extrabold text-ink-950">
                {c.scopeIncluded}
              </h3>
              <ul className="mt-3 space-y-2">
                {c.scopeIncludedItems.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-[13px] text-ink-700"
                  >
                    <Check
                      aria-hidden
                      className="mt-0.5 size-4 shrink-0 text-brand-700"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-border bg-white p-5 sm:p-6">
              <h3 className="font-display text-[15px] font-extrabold text-ink-950">
                {c.scopeExcluded}
              </h3>
              <ul className="mt-3 space-y-2">
                {c.scopeExcludedItems.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-[13px] text-ink-600"
                  >
                    <X
                      aria-hidden
                      className="mt-0.5 size-4 shrink-0 text-ink-400"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-4 rounded-2xl border border-border bg-white p-5 sm:p-6">
            <h3 className="font-display text-[15px] font-extrabold text-ink-950">
              {c.scopeEligibleTitle}
            </h3>
            <p className="mt-2 max-w-3xl text-[13px] leading-relaxed text-ink-600">
              {c.scopeEligibleBody}
            </p>
            <Link
              href={href(locale, "pricing")}
              className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand-700 underline-offset-4 hover:underline"
            >
              {locale === "en"
                ? "See cassette, floor and high-HP rates"
                : locale === "ms"
                  ? "Lihat kadar cassette, lantai dan HP tinggi"
                  : "查看天花机、座地机与高匹数价格"}
              <ArrowRight aria-hidden className="size-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Segments ───────────────────────────────────────────────────── */}
      <section className="bg-white py-12 sm:py-14 lg:py-16">
        <div className="container-page">
          <SectionHeading
            eyebrow={c.segmentsEyebrow}
            title={c.segmentsTitle}
            description={c.segmentsBody}
            align="left"
            className="max-w-3xl"
          />

          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {c.segments.map((segment) => (
              <li
                key={segment.title}
                className="rounded-xl border border-border bg-white p-4 shadow-soft"
              >
                <span className="inline-flex size-8 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
                  <Building2 aria-hidden className="size-4" />
                </span>
                <h3 className="mt-2.5 font-display text-[13.5px] font-bold leading-snug text-ink-950">
                  {segment.title}
                </h3>
                <p className="mt-1 text-[12.5px] leading-relaxed text-ink-500">
                  {segment.body}
                </p>
              </li>
            ))}
          </ul>

          <p className="mt-4 max-w-3xl text-[12px] leading-relaxed text-ink-400">
            {c.segmentsFootnote}
          </p>
        </div>
      </section>

      {/* ── Process ────────────────────────────────────────────────────── */}
      <section className="border-y border-border bg-ink-950 py-12 text-white sm:py-14 lg:py-16">
        <div className="container-page">
          <SectionHeading
            eyebrow={c.processEyebrow}
            title={c.processTitle}
            description={c.processBody}
            align="left"
            invert
            className="max-w-3xl"
          />
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {c.processSteps.map((step, index) => (
              <li
                key={step.title}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-4"
              >
                <span aria-hidden="true" className="font-display text-[11px] font-bold tracking-[0.2em] text-brand-300">
                  0{index + 1}
                </span>
                <h3 className="mt-1.5 font-display text-[14px] font-bold leading-snug text-white">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-white/60">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Coverage ───────────────────────────────────────────────────── */}
      <section className="bg-white py-12 sm:py-14 lg:py-16">
        <div className="container-page">
          <SectionHeading
            eyebrow={c.coverageEyebrow}
            title={c.coverageTitle}
            description={c.coverageBody}
            align="left"
            className="max-w-3xl"
          />

          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            {coverageGroups.map((group) => (
              <div
                key={group.name}
                className="rounded-2xl border border-border bg-muted/20 p-5"
              >
                <h3 className="flex items-center gap-2 font-display text-[14px] font-extrabold text-ink-950">
                  <MapPin aria-hidden className="size-4 text-brand-700" />
                  {group.name === "Kuala Lumpur"
                    ? c.coverageKl
                    : c.coverageSelangor}
                </h3>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {group.areas.map((area) => (
                    <li
                      key={area}
                      className="rounded-full border border-border bg-white px-2.5 py-1 text-[12px] text-ink-600"
                    >
                      {area}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
            <p className="text-[12px] leading-relaxed text-ink-500">
              {c.coverageNote}
            </p>
            <Link
              href={href(locale, "serviceAreas")}
              className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-brand-700 underline-offset-4 hover:underline"
            >
              {locale === "en"
                ? "All service areas"
                : locale === "ms"
                  ? "Semua kawasan servis"
                  : "全部服务地区"}
              <ArrowRight aria-hidden className="size-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Quotation form ─────────────────────────────────────────────── */}
      <section
        id="bulk-quote"
        className="border-y border-border bg-muted/30 py-12 sm:py-14 lg:py-16"
      >
        <div className="container-page grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-700">
              {c.formEyebrow}
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold leading-tight tracking-tight text-ink-950 sm:text-3xl">
              {c.formTitle}
            </h2>
            <p className="mt-3 max-w-md text-[13.5px] leading-relaxed text-ink-600">
              {c.formBody}
            </p>
            <ul className="mt-5 space-y-2">
              {c.formReassurance.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-[13px] text-ink-700"
                >
                  <Check
                    aria-hidden
                    className="mt-0.5 size-4 shrink-0 text-brand-700"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded-xl border border-border bg-white p-4">
              <p className="text-[12px] leading-relaxed text-ink-500">
                {locale === "en"
                  ? "Prefer to talk it through? Call during working hours (Mon–Sun, 9am–6pm) and ask for the bulk servicing team."
                  : locale === "ms"
                    ? "Lebih suka berbincang? Hubungi kami pada waktu bekerja (Isnin–Ahad, 9 pagi–6 petang) dan minta pasukan servis pukal."
                    : "想先聊一聊？在工作时间（周一至周日，上午9点–晚上6点）来电，说明要联系批量保养团队。"}
              </p>
              <a
                href={whatsappHref}
                {...(publishedPhone
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="mt-2 inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand-700 underline-offset-4 hover:underline"
              >
                <Phone aria-hidden className="size-3.5" />
                {locale === "en"
                  ? "Message us instead"
                  : locale === "ms"
                    ? "Hantar mesej kepada kami"
                    : "改为发讯息给我们"}
              </a>
              <a
                href={mailtoLink(t.email.bulk, t.email.body)}
                className="mt-2 flex items-center gap-1.5 text-[13px] font-semibold text-brand-700 underline-offset-4 hover:underline"
              >
                <Mail aria-hidden className="size-3.5" />
                {locale === "en"
                  ? `Email ${siteConfig.email}`
                  : locale === "ms"
                    ? `E-mel ${siteConfig.email}`
                    : `电邮 ${siteConfig.email}`}
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-white p-5 shadow-soft sm:p-7">
            <BulkQuoteForm locale={locale} />
          </div>
        </div>
      </section>

      {/* ── FAQ ────────────────────────────────────────────────────────── */}
      <section className="bg-white py-12 sm:py-14 lg:py-16">
        <div className="container-page">
          <SectionHeading
            eyebrow={c.faqEyebrow}
            title={c.faqTitle}
            description={c.faqBody}
            align="left"
            className="max-w-3xl"
          />
          <FaqList items={faqs} />
        </div>
      </section>

      {/* ── Related ────────────────────────────────────────────────────── */}
      <section className="border-t border-border bg-muted/30 py-10">
        <div className="container-page">
          <h2 className="font-display text-[15px] font-extrabold tracking-tight text-ink-950">
            {c.relatedTitle}
          </h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {c.relatedLinks.map((link) => (
              <li key={link.key}>
                <Link
                  href={href(locale, link.key)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3.5 py-1.5 text-[12.5px] font-medium text-ink-700 transition hover:border-brand-300 hover:text-brand-700"
                >
                  {link.label}
                  <ArrowRight aria-hidden className="size-3" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <GuideBand locale={locale} posts={bulkGuides} heading={guidesHeading} description={guidesIntro} />

      <HomeCta locale={locale} />
    </>
  );
}
