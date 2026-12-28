import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Mail, MapPin, Phone, ShieldCheck, X } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { SectionHeading } from "@/components/section-heading";
import { FaqList } from "@/components/faq-list";
import { HomeCta } from "@/components/sections/home-cta";
import { JsonLd } from "@/components/json-ld";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/icons/whatsapp";
import { BulkQuoteForm } from "@/components/bulk/bulk-quote-form";
import { QuoteForm } from "@/components/quote-form";
import { programmeCopy, programmes, type ProgrammeKey } from "@/lib/content/programmes";
import { maintenancePackages } from "@/lib/pricing/maintenance";
import { ringgit } from "@/lib/pricing";
import { graph, getBreadcrumbSchema, getFaqSchema, getServiceSchema } from "@/lib/structured-data";
import { href } from "@/lib/i18n/routes";
import { dictionaries } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/config";
import { coverageGroups, mailtoLink, whatsappLink } from "@/lib/site";

const ui = {
  en: {
    packageHead: "Package",
    unitsHead: "Units covered",
    annualHead: "Annual price",
    perUnitHead: "Per unit / year",
    perYear: "per year",
    home: "Home",
    office: "Office",
    commercial: "Commercial",
    coverage: "Service area",
    allAreas: "All service areas",
    whatsapp: "WhatsApp",
    quotationCta: "Request a quotation",
    parentBulk: "Bulk servicing",
    parentCommercial: "Commercial servicing",
    parentMaintenance: "Maintenance",
  },
  ms: {
    packageHead: "Pakej",
    unitsHead: "Unit dilindungi",
    annualHead: "Harga tahunan",
    perUnitHead: "Seunit / tahun",
    perYear: "setahun",
    home: "Rumah",
    office: "Pejabat",
    commercial: "Komersial",
    coverage: "Kawasan servis",
    allAreas: "Semua kawasan servis",
    whatsapp: "WhatsApp",
    quotationCta: "Minta sebut harga",
    parentBulk: "Servis pukal",
    parentCommercial: "Servis komersial",
    parentMaintenance: "Penyelenggaraan",
  },
  zh: {
    packageHead: "套餐",
    unitsHead: "覆盖台数",
    annualHead: "年费",
    perUnitHead: "每台 / 年",
    perYear: "每年",
    home: "住宅",
    office: "办公室",
    commercial: "商业",
    coverage: "服务范围",
    allAreas: "全部服务地区",
    whatsapp: "WhatsApp",
    quotationCta: "索取报价",
    parentBulk: "批量服务",
    parentCommercial: "商业服务",
    parentMaintenance: "保养",
  },
} as const;

export function ProgrammePage({ locale, pageKey }: { locale: Locale; pageKey: ProgrammeKey }) {
  const c = programmeCopy[pageKey][locale];
  const t = dictionaries[locale];
  const u = ui[locale];
  const path = href(locale, programmes[pageKey].route);

  // Breadcrumbs follow the page's real home: bulk, commercial, or maintenance.
  const parent =
    pageKey === "commercialBulk"
      ? { key: "bulkServicing" as const, label: u.parentBulk }
      : pageKey === "corporate"
        ? { key: "commercial" as const, label: u.parentCommercial }
        : { key: "maintenance" as const, label: u.parentMaintenance };
  const parentPath = href(locale, parent.key);

  const serviceType =
    pageKey === "commercialBulk"
      ? "Commercial bulk aircond servicing"
      : pageKey === "corporate"
        ? "Corporate aircond maintenance"
        : "Aircond maintenance contract";

  const offers =
    pageKey === "contract"
      ? maintenancePackages.map((pkg) => ({
          label: `${pkg.name} — ${pkg.units} ${u.unitsHead.toLowerCase()}`,
          price: pkg.annual,
        }))
      : [];

  const serviceSchema = {
    ...getServiceSchema({
      locale,
      name: c.h1,
      description: c.description,
      path,
      serviceType,
    }),
    ...(offers.length
      ? {
          offers: offers.map((offer) => ({
            "@type": "Offer" as const,
            name: offer.label,
            price: offer.price,
            priceCurrency: "MYR",
            priceSpecification: {
              "@type": "UnitPriceSpecification" as const,
              price: offer.price,
              priceCurrency: "MYR",
              unitText: u.perYear,
            },
            availability: "https://schema.org/InStock",
            url: `${path}#packages`,
          })),
        }
      : {}),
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
            { name: t.nav.services, path: href(locale, "services") },
            { name: parent.label, path: parentPath },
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
          { name: parent.label, href: parentPath },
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
            <Link href="#programme-quote">{c.quoteCta}</Link>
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
              {parent.label}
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

      {pageKey === "contract" ? (
        <section
          id="packages"
          className="border-y border-border bg-muted/30 py-12 sm:py-14 lg:py-16"
        >
          <div className="container-page">
            <SectionHeading title={c.packagesTitle} description={c.packagesNote} />
            <div className="mt-8 overflow-x-auto rounded-2xl border border-border bg-white">
              <table className="w-full min-w-[560px] text-left text-[13.5px]">
                <caption className="sr-only">{c.packagesTitle}</caption>
                <thead className="bg-ink-950 text-white">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      {u.packageHead}
                    </th>
                    <th scope="col" className="px-4 py-3 text-right font-semibold">
                      {u.unitsHead}
                    </th>
                    <th scope="col" className="px-4 py-3 text-right font-semibold">
                      {u.annualHead}
                    </th>
                    <th scope="col" className="px-4 py-3 text-right font-semibold">
                      {u.perUnitHead}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {maintenancePackages.map((pkg) => (
                    <tr key={pkg.name}>
                      <th scope="row" className="px-4 py-2.5 text-left font-semibold text-ink-950">
                        <span>{pkg.name}</span>
                        <span className="ml-2 rounded-full bg-muted px-2 py-0.5 text-[10.5px] font-semibold uppercase tracking-wide text-ink-500">
                          {u[pkg.segment]}
                        </span>
                      </th>
                      <td className="px-4 py-2.5 text-right tabular-nums text-ink-700">
                        {pkg.units}
                      </td>
                      <td className="px-4 py-2.5 text-right font-semibold tabular-nums text-ink-950">
                        {ringgit(pkg.annual)}
                      </td>
                      <td className="px-4 py-2.5 text-right tabular-nums text-ink-700">
                        {ringgit(pkg.perUnitYear)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-[12.5px] leading-relaxed text-ink-500">
              {locale === "en"
                ? "Annual prices, per year, Ringgit Malaysia. The per-unit column is the annual price divided by the units covered."
                : locale === "ms"
                  ? "Harga tahunan, setahun, Ringgit Malaysia. Lajur seunit ialah harga tahunan dibahagi bilangan unit yang dilindungi."
                  : "年费，每年，马币。每台一栏为年费除以覆盖台数。"}
            </p>
          </div>
        </section>
      ) : null}

      <section className="bg-white py-12 sm:py-14 lg:py-16">
        <div className="container-page">
          <SectionHeading title={c.pillarsTitle} description={c.pillarsIntro} />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {c.pillars.map((pillar) => (
              <div key={pillar.title} className="rounded-2xl border border-border bg-muted/20 p-5">
                <CheckCircle2 aria-hidden className="size-5 text-brand-600" />
                <h3 className="mt-3 font-display text-[14px] font-bold text-ink-950">
                  {pillar.title}
                </h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-ink-600">{pillar.body}</p>
              </div>
            ))}
          </div>

          {c.excluded ? (
            <div className="mt-8 rounded-2xl border border-border bg-white p-5 sm:p-6">
              <h3 className="font-display text-[14px] font-bold text-ink-950">{c.excludedTitle}</h3>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {c.excluded.map((item) => (
                  <li key={item} className="flex gap-2.5 text-[13px] leading-relaxed text-ink-600">
                    <X aria-hidden className="mt-0.5 size-4 shrink-0 text-ink-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </section>

      {c.terms ? (
        <section className="border-y border-border bg-muted/30 py-12 sm:py-14 lg:py-16">
          <div className="container-page">
            <SectionHeading title={c.termsTitle} />
            <div className="mt-7 grid gap-5 sm:grid-cols-3">
              {c.terms.map((term) => (
                <div key={term.title} className="rounded-2xl border border-border bg-white p-5">
                  <h3 className="font-display text-[13.5px] font-bold text-ink-950">
                    {term.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-ink-600">{term.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="bg-white py-12 sm:py-14 lg:py-16">
        <div className="container-page grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeading title={c.stepsTitle} />
            <ol className="mt-6 space-y-3">
              {c.steps.map((step, index) => (
                <li key={step.title} className="rounded-xl border border-border bg-muted/20 p-4">
                  <p aria-hidden="true" className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-700">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-1 font-display text-[13.5px] font-bold text-ink-950">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-ink-600">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="flex flex-col justify-center rounded-2xl border border-border bg-muted/30 p-6">
            <p className="flex items-start gap-2.5 text-[13px] leading-relaxed text-ink-600">
              <ShieldCheck aria-hidden className="mt-0.5 size-4.5 shrink-0 text-brand-700" />
              {c.warranty}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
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
        </div>
      </section>

      <section
        id="programme-quote"
        className="border-y border-border bg-muted/30 py-12 sm:py-14 lg:py-16"
      >
        <div className="container-page grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div>
            <SectionHeading title={c.quoteTitle} description={c.quoteBody} align="left" />
          </div>
          <div className="rounded-3xl border border-border bg-white p-5 shadow-soft sm:p-6">
            {pageKey === "contract" ? (
              <QuoteForm locale={locale} defaultService="maintenance-plan" />
            ) : (
              <BulkQuoteForm locale={locale} />
            )}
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
