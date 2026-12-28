import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Info,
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
import { JsonLd } from "@/components/json-ld";
import { WhatsAppIcon } from "@/components/icons/whatsapp";
import { Button } from "@/components/ui/button";
import { BulkPricingCalculator } from "@/components/bulk/bulk-pricing-calculator";
import { MixedFleetLink } from "@/components/bulk/mixed-fleet-link";
import { BulkQuoteForm } from "@/components/bulk/bulk-quote-form";
import { type BulkSystemKey, bulkSystemCopy, bulkSystemMeta } from "@/lib/content/bulk-systems";
import { ringgit } from "@/lib/pricing";
import { BULK_STARTS_AT, bulkCapacities, ladderByCapacity } from "@/lib/pricing/bulk";
import {
  CASSETTE_BULK_STARTS_AT,
  cassetteBulkCapacities,
  cassetteLadderByCapacity,
} from "@/lib/pricing/bulk-cassette";
import { graph, getBreadcrumbSchema, getFaqSchema, getServiceSchema } from "@/lib/structured-data";
import { href } from "@/lib/i18n/routes";
import { dictionaries } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/config";
import { coverageGroups, mailtoLink, whatsappLink } from "@/lib/site";

/**
 * Bulk pricing for one equipment system.
 *
 * The wall page and the cassette page share this component but never share
 * numbers: the ladder, the capacity bands, the calculator and the schema offers
 * all come from that system's own module — `lib/pricing/bulk.ts` or
 * `lib/pricing/bulk-cassette.ts`. Neither page can print the other's rate.
 */

/** The two ladders have the same shape; this is the common view of a row. */
interface LadderLike {
  id: string;
  min: number;
  max: number | null;
  pricing: string;
  byCapacity: {
    capacity: { id: string; label: string };
    rates: { servicing: number; chemicalWash: number } | null;
  }[];
}

const ui = {
  en: {
    breadcrumbServices: "Services",
    breadcrumbBulk: "Bulk servicing",
    ladderHead: "Units",
    quotation: "Quotation",
    coverage: "Where this is available",
    allAreas: "All service areas",
    exampleBand: "Band",
    exampleUnits: "Units",
    exampleRate: "Rate",
    exampleSubtotal: "Subtotal",
    exampleTotal: "Total per visit",
    calculatorTitle: "Bulk estimate",
    warranty:
      "Every price is confirmed in writing before work starts, and workmanship is covered by a one-month warranty.",
    whatsapp: "WhatsApp",
    quotationCta: "Quotation",
  },
  ms: {
    breadcrumbServices: "Perkhidmatan",
    breadcrumbBulk: "Servis pukal",
    ladderHead: "Unit",
    quotation: "Sebut harga",
    coverage: "Kawasan yang diliputi",
    allAreas: "Semua kawasan servis",
    exampleBand: "Kelas",
    exampleUnits: "Bilangan",
    exampleRate: "Kadar",
    exampleSubtotal: "Jumlah kecil",
    exampleTotal: "Jumlah setiap lawatan",
    calculatorTitle: "Anggaran pukal",
    warranty:
      "Setiap harga disahkan secara bertulis sebelum kerja bermula, dan mutu kerja dilindungi waranti sebulan.",
    whatsapp: "WhatsApp",
    quotationCta: "Sebut harga",
  },
  zh: {
    breadcrumbServices: "服务",
    breadcrumbBulk: "批量服务",
    ladderHead: "台数",
    quotation: "另行报价",
    coverage: "服务范围",
    allAreas: "全部服务地区",
    exampleBand: "匹数段",
    exampleUnits: "台数",
    exampleRate: "单价",
    exampleSubtotal: "小计",
    exampleTotal: "每次上门合计",
    calculatorTitle: "批量估算",
    warranty: "动工前价格都会以书面确认，施工质量提供一个月保修。",
    whatsapp: "WhatsApp",
    quotationCta: "索取报价",
  },
} as const;

export function BulkSystemPage({
  locale,
  systemKey,
}: {
  locale: Locale;
  systemKey: BulkSystemKey;
}) {
  const c = bulkSystemCopy[systemKey][locale];
  const t = dictionaries[locale];
  const u = ui[locale];
  const path = href(locale, bulkSystemMeta[systemKey].route);
  const parentPath = href(locale, "bulkServicing");
  const isCassette = systemKey === "cassette";

  const capacities = isCassette ? cassetteBulkCapacities : bulkCapacities;
  const ladder = (isCassette ? cassetteLadderByCapacity() : ladderByCapacity()) as unknown as LadderLike[];
  const startsAt = isCassette ? CASSETTE_BULK_STARTS_AT : BULK_STARTS_AT;

  // The published ladder rows, plus one combined "100+" quotation column.
  const customRow = ladder.find((row) => row.id === "custom-100");
  const columns = [...ladder.filter((row) => row.min < 100), ...(customRow ? [customRow] : [])];

  const labelFor = (row: LadderLike) =>
    row.id === "custom-100"
      ? "100+"
      : c.ladderLabels[row.id as keyof typeof c.ladderLabels] ??
        (row.max === null ? `${row.min}+` : `${row.min}–${row.max}`);

  // A worked mixed-band example, calculated from the same rows the table shows.
  const example = isCassette
    ? {
        units: 40,
        lines: [
          { band: capacities[0].label, units: 24, capacityId: capacities[0].id },
          { band: capacities[3].label, units: 16, capacityId: capacities[3].id },
        ],
      }
    : {
        units: 30,
        lines: [
          { band: capacities[0].label, units: 12, capacityId: capacities[0].id },
          { band: capacities[1].label, units: 18, capacityId: capacities[1].id },
        ],
      };

  const exampleRow = ladder.find((row) => example.units >= row.min && (row.max === null || example.units <= row.max));
  const exampleLines = example.lines.map((line) => {
    const band = exampleRow?.byCapacity.find((entry) => entry.capacity.id === line.capacityId);
    const rate = band?.rates?.servicing ?? null;
    return { ...line, rate, subtotal: rate === null ? null : rate * line.units };
  });
  const exampleTotal = exampleLines.reduce((sum, line) => sum + (line.subtotal ?? 0), 0);

  const offers = ladder
    .filter((row) => row.pricing === "fixed")
    .flatMap((row) =>
      row.byCapacity.flatMap((entry) =>
        entry.rates
          ? [
              { label: `${row.min}–${row.max} ${c.unitWord} · ${entry.capacity.label}`, price: entry.rates.servicing },
              {
                label: `${row.min}–${row.max} ${c.unitWord} · ${entry.capacity.label} — ${locale === "ms" ? "cuci kimia" : locale === "zh" ? "化学清洗" : "chemical wash"}`,
                price: entry.rates.chemicalWash,
              },
            ]
          : [],
      ),
    );

  const serviceSchema = {
    ...getServiceSchema({
      locale,
      name: c.h1,
      description: c.description,
      path,
      serviceType: isCassette ? "Bulk ceiling cassette servicing" : "Bulk wall-mounted servicing",
    }),
    offers: offers.map((offer) => ({
      "@type": "Offer",
      name: offer.label,
      price: offer.price,
      priceCurrency: "MYR",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: offer.price,
        priceCurrency: "MYR",
        unitText: locale === "en" ? "per unit" : locale === "ms" ? "seunit" : "每台",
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
            c.faqs.map((faq) => ({ question: faq.question, answer: faq.answer })),
            path,
          ),
          getBreadcrumbSchema([
            { name: "Home", path: href(locale, "home") },
            { name: u.breadcrumbServices, path: href(locale, "services") },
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
            <Link href={href(locale, "pricing")}>{u.quotationCta}</Link>
          </Button>
        </div>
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
              {c.backToParent}
            </Link>
          </div>
          <aside className="rounded-2xl border border-border bg-muted/30 p-5">
            <h2 className="font-display text-base font-bold text-ink-950">{u.coverage}</h2>
            <ul className="mt-3 space-y-2 text-[13.5px] text-ink-600">
              {coverageGroups.map((group) => (
                <li key={group.name} className="flex gap-2">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-brand-700" aria-hidden />
                  <span>
                    <strong className="font-semibold text-ink-900">{group.name}:</strong>{" "}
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

      <section id="ladder" className="border-y border-border bg-muted/30 py-12 sm:py-14 lg:py-16">
        <div className="container-page">
          <SectionHeading title={c.ladderTitle} description={c.ladderNote} />
          <div className="mt-8 overflow-x-auto rounded-2xl border border-border bg-white">
            <table className="w-full min-w-[720px] text-left text-[13.5px]">
              <caption className="sr-only">
                {c.ladderCaption} — {c.ladderTitle}
              </caption>
              <thead className="bg-ink-950 text-white">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    {c.capacityLabel}
                  </th>
                  {columns.map((row) => (
                    <th key={row.id} scope="col" className="px-4 py-3 font-semibold">
                      {labelFor(row)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {capacities.map((capacity) => (
                  <tr key={capacity.id}>
                    <th scope="row" className="px-4 py-2.5 text-left font-semibold text-ink-950">
                      {capacity.label}
                    </th>
                    {columns.map((row) => {
                      const entry = row.byCapacity.find((item) => item.capacity.id === capacity.id);
                      return (
                        <td key={row.id} className="px-4 py-2.5 text-ink-700">
                          {entry?.rates
                            ? `${ringgit(entry.rates.servicing)} / ${ringgit(entry.rates.chemicalWash)}`
                            : u.quotation}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-[12.5px] leading-relaxed text-ink-500">
            {locale === "en"
              ? `Each cell is normal service / chemical wash. Fixed bulk rates start at ${startsAt} units; the percentage tiers below 20 are derived from each band's own rate.`
              : locale === "ms"
                ? `Setiap sel ialah servis biasa / cuci kimia. Kadar pukal tetap bermula pada ${startsAt} unit; peringkat peratus di bawah 20 dikira daripada kadar setiap kelas.`
                : `每格为常规保养 / 化学清洗。固定批量价自 ${startsAt} 台起；20 台以下的百分比档按各匹数段自身价格计算。`}
          </p>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-14 lg:py-16">
        <div className="container-page grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <SectionHeading title={c.bulkTitle} description={c.bulkBody} />
            <div className="mt-6 rounded-2xl border border-border bg-muted/20 p-5">
              <h3 className="font-display text-sm font-bold text-ink-950">{c.cardsTitle}</h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-ink-600">{c.cardsIntro}</p>
              <ul className="mt-4 space-y-2 text-[13px] text-ink-700">
                {ladder
                  .filter((row) => row.min >= 100)
                  .map((row) => (
                    <li key={row.id} className="flex items-start gap-2">
                      <Info className="mt-0.5 size-4 shrink-0 text-brand-700" aria-hidden />
                      <span>
                        <strong className="font-semibold text-ink-950">
                          {labelFor(row)} {c.unitWord}
                        </strong>
                        {" — "}
                        {row.id === "custom-100"
                          ? locale === "en"
                            ? "custom written quotation after a site check"
                            : locale === "ms"
                              ? "sebut harga bertulis selepas pemeriksaan tapak"
                              : "现场查看后书面报价"
                          : row.id === "corporate-200"
                            ? locale === "en"
                              ? "corporate quotation with a visit schedule"
                              : locale === "ms"
                                ? "sebut harga korporat dengan jadual lawatan"
                                : "含上门计划的企业报价"
                            : locale === "en"
                              ? "enterprise quotation, multi-site and multi-month"
                              : locale === "ms"
                                ? "sebut harga enterprise, berbilang lokasi dan bulan"
                                : "多点位、跨月度的企业级报价"}
                      </span>
                    </li>
                  ))}
              </ul>
            </div>
          </div>

          <div>
            <SectionHeading title={c.exampleTitle} description={c.exampleIntro} />
            <div className="mt-6 overflow-hidden rounded-2xl border border-border bg-white">
              <table className="w-full text-left text-[13px]">
                <thead className="bg-muted/60 text-[11px] uppercase tracking-wide text-ink-500">
                  <tr>
                    <th scope="col" className="px-4 py-2 font-semibold">{u.exampleBand}</th>
                    <th scope="col" className="px-4 py-2 text-right font-semibold">{u.exampleUnits}</th>
                    <th scope="col" className="px-4 py-2 text-right font-semibold">{u.exampleRate}</th>
                    <th scope="col" className="px-4 py-2 text-right font-semibold">{u.exampleSubtotal}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {exampleLines.map((line) => (
                    <tr key={line.capacityId}>
                      <td className="px-4 py-2.5 text-ink-700">{line.band}</td>
                      <td className="px-4 py-2.5 text-right text-ink-700">{line.units}</td>
                      <td className="px-4 py-2.5 text-right text-ink-700">
                        {line.rate === null ? u.quotation : ringgit(line.rate)}
                      </td>
                      <td className="px-4 py-2.5 text-right font-semibold text-ink-950">
                        {line.subtotal === null ? u.quotation : ringgit(line.subtotal)}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="border-t border-border bg-muted/40">
                    <th scope="row" colSpan={3} className="px-4 py-2.5 text-left font-semibold text-ink-950">
                      {u.exampleTotal}
                    </th>
                    <td className="px-4 py-2.5 text-right font-display text-base font-extrabold text-ink-950">
                      {ringgit(exampleTotal)}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
            <p className="mt-3 text-[12.5px] leading-relaxed text-ink-500">{c.exampleNote}</p>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-muted/30 py-12 sm:py-14 lg:py-16">
        <div className="container-page">
          <SectionHeading title={u.calculatorTitle} />
          <div className="mt-6">
            <BulkPricingCalculator locale={locale} system={systemKey} />
          </div>
          <MixedFleetLink locale={locale} className="mt-5" />
        </div>
      </section>

      <section className="bg-white py-12 sm:py-14 lg:py-16">
        <div className="container-page">
          <SectionHeading title={c.scopeTitle} description={c.scopeIntro} />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {c.scope.map((item) => (
              <div key={item.title} className="rounded-2xl border border-border bg-muted/20 p-5">
                <div className="flex items-start gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-brand-700" aria-hidden />
                  <h3 className="font-display text-[14px] font-bold leading-snug text-ink-950">{item.title}</h3>
                </div>
                <p className="mt-2 text-[13px] leading-relaxed text-ink-600">{item.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-5">
            <h3 className="font-display text-sm font-bold text-ink-950">{c.excludedTitle}</h3>
            <ul className="mt-3 space-y-2 text-[13px] leading-relaxed text-ink-700">
              {c.excluded.map((item) => (
                <li key={item} className="flex gap-2">
                  <X className="mt-0.5 size-4 shrink-0 text-amber-700" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-muted/30 py-12 sm:py-14 lg:py-16">
        <div className="container-page grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeading title={c.stepsTitle} />
            <ul className="mt-6 space-y-4">
              {c.steps.map((step) => (
                <li key={step.title} className="rounded-xl border border-border bg-white p-4">
                  <h3 className="font-display text-[13.5px] font-bold text-ink-950">{step.title}</h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-ink-600">{step.body}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading title={c.guidanceTitle} />
            <div className="mt-6 space-y-4 text-[14px] leading-relaxed text-ink-600">
              {c.guidance.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
            </div>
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
                  {c.quoteCta}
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
                    <ArrowRight className="size-3.5 shrink-0 text-ink-400" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href={href(locale, isCassette ? "bulkInstallCassette" : "bulkInstallWall")}
              className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-brand-300 bg-brand-50/50 px-4 py-2.5 text-[13.5px] font-semibold text-brand-900 transition hover:border-brand-500 hover:bg-brand-50"
            >
              {isCassette
                ? locale === "en"
                  ? "Installing cassettes in bulk? 5–25% off the installation charge"
                  : locale === "ms"
                    ? "Memasang cassette secara pukal? 5–25% diskaun caj pemasangan"
                    : "批量安装天花机？安装费减 5–25%"
                : locale === "en"
                  ? "Installing wall units in bulk? 5–25% off the installation charge"
                  : locale === "ms"
                    ? "Memasang unit dinding secara pukal? 5–25% diskaun caj pemasangan"
                    : "批量安装壁挂机？安装费减 5–25%"}
              <ArrowRight className="size-3.5 shrink-0" aria-hidden />
            </Link>
            <div className="mt-3 flex items-start gap-2 rounded-xl border border-border bg-white p-4 text-[12.5px] leading-relaxed text-ink-600">
              <ShieldCheck className="mt-0.5 size-4 shrink-0 text-brand-700" aria-hidden />
              {u.warranty}
            </div>
          </div>
        </div>
      </section>

      {/* ── Quotation ──────────────────────────────────────────────────── */}
      <section id="bulk-quote" className="border-y border-border bg-muted/30 py-12 sm:py-14 lg:py-16">
        <div className="container-page grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div>
            <SectionHeading
              eyebrow={c.quoteEyebrow}
              title={c.quoteTitle}
              description={c.quoteBody}
              align="left"
            />
            <ul className="mt-6 space-y-2.5">
              {c.guidance.map((item) => (
                <li key={item} className="flex gap-2.5 text-[13px] leading-relaxed text-ink-600">
                  <CheckCircle2 aria-hidden className="mt-0.5 size-4 shrink-0 text-brand-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-border bg-white p-5 shadow-soft sm:p-6">
            <BulkQuoteForm locale={locale} defaultAcType={systemKey} />
          </div>
        </div>
      </section>

      <HomeCta locale={locale} />
    </>
  );
}
