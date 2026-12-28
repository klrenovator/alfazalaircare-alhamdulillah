import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  X,
} from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { SectionHeading } from "@/components/section-heading";
import { FaqList } from "@/components/faq-list";
import { HomeCta } from "@/components/sections/home-cta";
import { GuideBand } from "@/components/sections/guide-links";
import { guideSet } from "@/lib/content/guides";
import { JsonLd } from "@/components/json-ld";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/icons/whatsapp";
import { BulkServiceCalculator } from "@/components/bulk/bulk-service-calculator";
import { MixedFleetLink } from "@/components/bulk/mixed-fleet-link";
import { BulkQuoteForm } from "@/components/bulk/bulk-quote-form";
import {
  bulkServiceCopy,
  bulkServicePages,
  type BulkServicePageKey,
} from "@/lib/content/bulk-services";
import { ringgit } from "@/lib/pricing";
import { bulkCapacities, ladderByCapacity } from "@/lib/pricing/bulk";
import {
  cassetteBulkCapacities,
  cassetteLadderByCapacity,
} from "@/lib/pricing/bulk-cassette";
import {
  graph,
  getBreadcrumbSchema,
  getFaqSchema,
  getServiceSchema,
} from "@/lib/structured-data";
import { href } from "@/lib/i18n/routes";
import { dictionaries } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/config";
import { coverageGroups, mailtoLink, whatsappLink } from "@/lib/site";

type TierRow = {
  id: string;
  min: number;
  max: number | null;
  byCapacity: {
    capacity: { id: string; label: string };
    rates?: { servicing: number; chemicalWash: number } | null;
  }[];
};

const ui = {
  en: {
    breadcrumbBulk: "Bulk servicing",
    quotation: "Quotation",
    perUnit: "per unit",
    capacity: "Capacity",
    units: "units",
    coverage: "Service area",
    allAreas: "All service areas",
    whatsapp: "WhatsApp",
    quotationCta: "Request a quotation",
    back: "All bulk servicing",
    calculatorHeading: "Estimate this job",
  },
  ms: {
    breadcrumbBulk: "Servis pukal",
    quotation: "Sebut harga",
    perUnit: "seunit",
    capacity: "Kapasiti",
    units: "unit",
    coverage: "Kawasan servis",
    allAreas: "Semua kawasan servis",
    whatsapp: "WhatsApp",
    quotationCta: "Minta sebut harga",
    back: "Semua servis pukal",
    calculatorHeading: "Anggarkan kerja ini",
  },
  zh: {
    breadcrumbBulk: "批量服务",
    quotation: "另行报价",
    perUnit: "每台",
    capacity: "匹数",
    units: "台",
    coverage: "服务范围",
    allAreas: "全部服务地区",
    whatsapp: "WhatsApp",
    quotationCta: "索取报价",
    back: "全部批量服务",
    calculatorHeading: "估算这次工作",
  },
} as const;

const rangeLabel = (row: TierRow) =>
  row.max === null ? `${row.min}+` : `${row.min}–${row.max}`;

export function BulkServicePage({
  locale,
  pageKey,
}: {
  locale: Locale;
  pageKey: BulkServicePageKey;
}) {
  const c = bulkServiceCopy[pageKey][locale];
  const t = dictionaries[locale];
  const u = ui[locale];

  const bulkGuides = guideSet("bulk", 2);
  const guidesHeading = locale === "en" ? "How quantity pricing is built" : locale === "ms" ? "Bagaimana harga kuantiti dibina" : "数量价是怎么定出来的";
  const guidesIntro = locale === "en" ? "The economics behind a bulk rate, and the scope-of-work clauses that decide whether a tender is comparable." : locale === "ms" ? "Ekonomi di sebalik kadar pukal, dan klausa skop kerja yang menentukan sama ada tender itu boleh dibandingkan." : "批量价背后的成本逻辑，以及决定标书能否横向比较的工作范围条款。";
  const { route, service } = bulkServicePages[pageKey];
  const path = href(locale, route);
  const parentPath = href(locale, "bulkServicing");

  // Both ladders are read from their own approved modules; only the chosen
  // service column is printed. The two systems are never averaged together.
  const systems = [
    {
      id: "wall" as const,
      title: c.wallTableTitle,
      capacities: bulkCapacities,
      ladder: ladderByCapacity() as unknown as TierRow[],
    },
    {
      id: "cassette" as const,
      title: c.cassetteTableTitle,
      capacities: cassetteBulkCapacities,
      ladder: cassetteLadderByCapacity() as unknown as TierRow[],
    },
  ];

  const columnsFor = (ladder: TierRow[]) =>
    ladder.filter((row) => row.min < 100);

  const offers = systems.flatMap((system) =>
    system.ladder
      .filter((row) => row.min >= 20 && row.min < 100)
      .flatMap((row) =>
        row.byCapacity.flatMap((entry) => {
          const price = entry.rates?.[service];
          if (price === undefined) return [];
          return [
            {
              label: `${system.id === "wall" ? (locale === "ms" ? "Unit dinding" : locale === "zh" ? "壁挂机" : "Wall-mounted") : locale === "ms" ? "Cassette siling" : locale === "zh" ? "天花卡式机" : "Ceiling cassette"} · ${rangeLabel(row)} ${u.units} · ${entry.capacity.label}`,
              price,
            },
          ];
        }),
      ),
  );

  const serviceSchema = {
    ...getServiceSchema({
      locale,
      name: c.h1,
      description: c.description,
      path,
      serviceType:
        pageKey === "chemicalWash"
          ? "Bulk chemical wash"
          : "Bulk routine servicing",
    }),
    offers: offers.map((offer) => ({
      "@type": "Offer" as const,
      name: offer.label,
      price: offer.price,
      priceCurrency: "MYR",
      priceSpecification: {
        "@type": "UnitPriceSpecification" as const,
        price: offer.price,
        priceCurrency: "MYR",
        unitText: u.perUnit,
      },
      availability: "https://schema.org/InStock",
      url: `${path}#ladder`,
    })),
  };

  return (
    <>
      <JsonLd
        data={graph([
          serviceSchema,
          getFaqSchema(
            c.faqs.map((faq) => ({
              question: faq.question,
              answer: faq.answer,
            })),
            path,
          ),
          getBreadcrumbSchema([
            { name: "Home", path: href(locale, "home") },
            { name: u.breadcrumbBulk, path: parentPath },
            { name: c.h1, path },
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
          { name: u.breadcrumbBulk, href: parentPath },
          { name: c.eyebrow },
        ]}
      >
        <div className="mt-6 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link href={href(locale, "contact")}>
              {c.bookCta}
              <ArrowRight className="size-4" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="#bulk-quote">{c.quoteCta}</Link>
          </Button>
        </div>
      </PageHeader>

      <section className="bg-white py-12 sm:py-14 lg:py-16">
        <div className="container-page grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-5">
            {c.intro.map((paragraph) => (
              <p
                key={paragraph.slice(0, 40)}
                className="text-[15px] leading-relaxed text-ink-600"
              >
                {paragraph}
              </p>
            ))}
            <Link
              href={parentPath}
              className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-brand-800 transition hover:text-brand-900"
            >
              <ArrowLeft className="size-3.5" aria-hidden />
              {u.back}
            </Link>
          </div>
          <aside className="rounded-2xl border border-border bg-muted/30 p-5">
            <h2 className="font-display text-base font-bold text-ink-950">
              {u.coverage}
            </h2>
            <ul className="mt-3 space-y-2 text-[13.5px] text-ink-600">
              {coverageGroups.map((group) => (
                <li key={group.name} className="flex gap-2">
                  <MapPin
                    className="mt-0.5 size-4 shrink-0 text-brand-700"
                    aria-hidden
                  />
                  <span>
                    <strong className="font-semibold text-ink-900">
                      {group.name}:
                    </strong>{" "}
                    {group.areas.slice(0, 6).join(", ")}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button asChild size="sm">
                <Link href={href(locale, "contact")}>{c.quoteCta}</Link>
              </Button>
              <Button asChild size="sm" variant="outline">
                <Link href={href(locale, "serviceAreas")}>{u.allAreas}</Link>
              </Button>
            </div>
          </aside>
        </div>
      </section>

      <section
        id="ladder"
        className="border-y border-border bg-muted/30 py-12 sm:py-14 lg:py-16"
      >
        <div className="container-page">
          <SectionHeading title={c.pricingTitle} description={c.pricingNote} />
          <div className="mt-8 space-y-8">
            {systems.map((system) => {
              const columns = columnsFor(system.ladder);
              return (
                <div key={system.id}>
                  <h3 className="font-display text-[15px] font-bold text-ink-950">
                    {system.title}
                  </h3>
                  <div className="mt-3 overflow-x-auto rounded-2xl border border-border bg-white">
                    <table className="w-full min-w-[680px] text-left text-[13.5px]">
                      <caption className="sr-only">
                        {system.title} — {c.pricingTitle}
                      </caption>
                      <thead className="bg-ink-950 text-white">
                        <tr>
                          <th scope="col" className="px-4 py-3 font-semibold">
                            {u.capacity}
                          </th>
                          {columns.map((row) => (
                            <th
                              key={row.id}
                              scope="col"
                              className="px-4 py-3 font-semibold"
                            >
                              {`${rangeLabel(row)} ${u.units}`}
                            </th>
                          ))}
                          <th scope="col" className="px-4 py-3 font-semibold">
                            100+ {u.units} · 25%
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {system.capacities.map((capacity) => (
                          <tr key={capacity.id}>
                            <th
                              scope="row"
                              className="px-4 py-2.5 text-left font-semibold text-ink-950"
                            >
                              {capacity.label}
                            </th>
                            {columns.map((row) => {
                              const entry = row.byCapacity.find(
                                (item) => item.capacity.id === capacity.id,
                              );
                              const price = entry?.rates?.[service];
                              return (
                                <td
                                  key={row.id}
                                  className="px-4 py-2.5 text-ink-700"
                                >
                                  {price === undefined
                                    ? u.quotation
                                    : ringgit(price)}
                                </td>
                              );
                            })}
                            <td className="px-4 py-2.5 text-ink-700">
                              {(() => {
                                const custom = system.ladder.find(
                                  (row) => row.min >= 100,
                                );
                                const entry = custom?.byCapacity.find(
                                  (item) => item.capacity.id === capacity.id,
                                );
                                const customPrice = entry?.rates?.[service];
                                return customPrice === undefined
                                  ? u.quotation
                                  : ringgit(customPrice);
                              })()}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              );
            })}
          </div>
          <p className="mt-4 text-[12.5px] leading-relaxed text-ink-500">
            {c.tableNote}
          </p>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-14 lg:py-16">
        <div className="container-page">
          <SectionHeading title={u.calculatorHeading} />
          <div className="mt-7">
            <BulkServiceCalculator
              locale={locale}
              service={service}
              title={c.calculatorTitle}
            />
          </div>
          <MixedFleetLink locale={locale} className="mt-5" />
        </div>
      </section>

      <section className="border-y border-border bg-muted/30 py-12 sm:py-14 lg:py-16">
        <div className="container-page">
          <SectionHeading title={c.scopeTitle} description={c.scopeIntro} />
          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {c.included.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-border bg-white p-5"
              >
                <CheckCircle2 aria-hidden className="size-5 text-brand-600" />
                <h3 className="mt-3 font-display text-[14px] font-bold text-ink-950">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-ink-600">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-8 rounded-2xl border border-border bg-white p-5 sm:p-6">
            <h3 className="font-display text-[14px] font-bold text-ink-950">
              {c.excludedTitle}
            </h3>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {c.excluded.map((item) => (
                <li
                  key={item}
                  className="flex gap-2.5 text-[13px] leading-relaxed text-ink-600"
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
      </section>

      <section className="bg-white py-12 sm:py-14 lg:py-16">
        <div className="container-page grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading
              title={c.stagingTitle}
              description={c.stagingIntro}
            />
            <ol className="mt-6 space-y-3">
              {c.staging.map((step, index) => (
                <li
                  key={step.title}
                  className="rounded-xl border border-border bg-muted/20 p-4"
                >
                  <p aria-hidden="true" className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-700">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-1 font-display text-[13.5px] font-bold text-ink-950">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-ink-600">
                    {step.body}
                  </p>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <SectionHeading title={c.rhythmTitle} />
            <div className="mt-6 space-y-4 text-[14px] leading-relaxed text-ink-600">
              {c.rhythm.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-6 rounded-xl border border-border bg-muted/20 p-4">
              <p className="flex items-start gap-2 text-[12.5px] leading-relaxed text-ink-600">
                <ShieldCheck
                  aria-hidden
                  className="mt-0.5 size-4 shrink-0 text-brand-700"
                />
                {c.warranty}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-muted/30 py-12 sm:py-14 lg:py-16">
        <div className="container-page">
          <SectionHeading title={c.stepsTitle} />
          <ol className="mt-7 grid gap-4 sm:grid-cols-3">
            {c.steps.map((step, index) => (
              <li
                key={step.title}
                className="rounded-2xl border border-border bg-white p-5"
              >
                <span aria-hidden="true" className="font-display text-lg font-extrabold text-brand-700">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-1 font-display text-[13.5px] font-bold text-ink-950">
                  {step.title}
                </h3>
                <p className="mt-1 text-[13px] leading-relaxed text-ink-600">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="bulk-quote" className="bg-white py-12 sm:py-14 lg:py-16">
        <div className="container-page grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div>
            <SectionHeading
              title={c.quoteTitle}
              description={c.quoteBody}
              align="left"
            />
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild>
                <Link href={whatsappLink(undefined, locale)}>
                  <WhatsAppIcon className="size-4" />
                  {u.whatsapp}
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href={href(locale, "contact")}>
                  <Phone className="size-4" />
                  {u.quotationCta}
                </Link>
              </Button>
              <Button asChild variant="ghost">
                <a href={mailtoLink(t.email.quote, t.email.body)}>
                  <Mail aria-hidden className="size-4" />
                  {t.actions.email}
                </a>
              </Button>
            </div>
          </div>
          <div className="rounded-3xl border border-border bg-white p-5 shadow-soft sm:p-6">
            <BulkQuoteForm locale={locale} />
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-muted/30 py-12 sm:py-14 lg:py-16">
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

      <GuideBand locale={locale} posts={bulkGuides} heading={guidesHeading} description={guidesIntro} />

      <HomeCta locale={locale} />
    </>
  );
}
