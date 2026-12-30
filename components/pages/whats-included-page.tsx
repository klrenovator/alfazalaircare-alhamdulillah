import Link from "next/link";
import { ArrowRight, CheckCircle2, Info } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { JsonLd } from "@/components/json-ld";
import { FaqList } from "@/components/faq-list";
import { HomeCta } from "@/components/sections/home-cta";
import { SameDayBlock } from "@/components/sections/same-day-block";
import { dictionaries } from "@/lib/i18n/dictionary";
import { href } from "@/lib/i18n/routes";
import type { Locale } from "@/lib/i18n/config";
import {
  installationExtrasNote,
  installationInclusions,
  priceText,
  publicRows,
  rowsInCategory,
} from "@/lib/pricing";
import { whatsIncludedCopy } from "@/lib/content/whats-included";
import { getBreadcrumbSchema, getFaqSchema, graph } from "@/lib/structured-data";
import { toolHref } from "@/lib/tools/registry";

/** Extra-material rows, priced by foot, set or job — never invented here. */
const extras = rowsInCategory("Extra Materials");

/** The eight published installation bands, for the "so what is the base" table. */
const installRows = publicRows.filter((row) => row.category === "New Installation");

export function WhatsIncludedPage({ locale }: { locale: Locale }) {
  const c = whatsIncludedCopy[locale];
  const t = dictionaries[locale];
  const path = href(locale, "whatsIncluded");
  const tools = `/${locale === "en" ? "" : `${locale}/`}aircon-calculators`;
  const unitLabel = (row: (typeof installRows)[number]) =>
    row.specification.replace(" | ", " · ");

  return (
    <>
      <JsonLd
        id="whats-included-schema"
        data={graph([
          getFaqSchema(c.faqs, path),
          getBreadcrumbSchema([
            { name: t.a11y.home, path: href(locale, "home") },
            { name: c.eyebrow, path: href(locale, "pricing") },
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
          { name: c.eyebrow, href: href(locale, "pricing") },
          { name: c.h1, href: path },
        ]}
      />

      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="container-page">
          <div className="mx-auto max-w-3xl">
            {c.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 40)} className="mb-4 text-[14.5px] leading-relaxed text-ink-700">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mx-auto mt-12 grid max-w-5xl gap-8 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-xl font-bold text-ink-950">{c.includedHeading}</h2>
              <p className="mt-2 text-[13px] leading-relaxed text-ink-600">{c.tableLead}</p>
              <ul className="mt-4 space-y-2.5">
                {installationInclusions[locale].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-ink-700">
                    <CheckCircle2 aria-hidden className="mt-0.5 size-4 shrink-0 text-brand-600" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-3 flex items-start gap-2 rounded-xl border border-border bg-muted/40 p-3 text-[12px] leading-relaxed text-ink-600">
                <Info aria-hidden className="mt-0.5 size-3.5 shrink-0 text-brand-600" />
                {installationExtrasNote[locale]}
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-ink-950">{c.extrasHeading}</h2>
              <p className="mt-2 text-[13px] leading-relaxed text-ink-600">{c.extrasLead}</p>
              <div className="mt-4 overflow-hidden rounded-2xl border border-border">
                <table className="w-full text-left">
                  <thead className="bg-muted/50">
                    <tr>
                      <th className="px-4 py-2.5 text-[10.5px] font-bold uppercase tracking-[0.1em] text-ink-500">
                        {c.extrasHeads.item}
                      </th>
                      <th className="px-4 py-2.5 text-right text-[10.5px] font-bold uppercase tracking-[0.1em] text-ink-500">
                        {c.extrasHeads.rate}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {extras.map((row) => (
                      <tr key={`${row.service}-${row.specification}`} className="border-t border-border bg-white">
                        <td className="px-4 py-2.5 text-[12.5px] leading-snug text-ink-700">
                          {row.service}
                          {row.specification && row.specification !== "Standard" ? (
                            <span className="block text-[11px] text-ink-500">{row.specification}</span>
                          ) : null}
                        </td>
                        <td className="whitespace-nowrap px-4 py-2.5 text-right text-[12.5px] font-semibold tabular-nums text-brand-800">
                          {priceText(row, locale)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="mx-auto mt-14 max-w-5xl">
            <h2 className="font-display text-xl font-bold text-ink-950">{c.whyHeading}</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {c.why.map((item, index) => (
                <div key={item.title} className="rounded-2xl border border-border bg-white p-5">
                  <p className="font-display text-[14px] font-bold text-ink-950">
                    <span className="mr-1.5 text-brand-600">{index + 1}.</span>
                    {item.title}
                  </p>
                  <p className="mt-2 text-[13px] leading-relaxed text-ink-600">{item.body}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mx-auto mt-14 grid max-w-5xl gap-8 lg:grid-cols-[1fr_0.85fr] lg:items-start">
            <div>
              <h2 className="font-display text-xl font-bold text-ink-950">{c.quoteHeading}</h2>
              <ul className="mt-4 flex flex-col gap-2.5">
                {c.quotePoints.map((point) => (
                  <li key={point.slice(0, 30)} className="flex items-start gap-2 text-[13.5px] leading-relaxed text-ink-700">
                    <ArrowRight aria-hidden className="mt-1 size-3.5 shrink-0 text-brand-600" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            <div className="overflow-hidden rounded-2xl border border-border">
              <table className="w-full text-left">
                <thead className="bg-muted/50">
                  <tr>
                    <th className="px-4 py-2.5 text-[10.5px] font-bold uppercase tracking-[0.1em] text-ink-500">
                      {locale === "zh" ? "标准安装" : locale === "ms" ? "Pemasangan standard" : "Standard installation"}
                    </th>
                    <th className="px-4 py-2.5 text-right text-[10.5px] font-bold uppercase tracking-[0.1em] text-ink-500">
                      {locale === "zh" ? "每台" : locale === "ms" ? "Seunit" : "Per unit"}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {installRows.map((row) => (
                    <tr key={`${row.unitType}-${row.hp}`} className="border-t border-border bg-white">
                      <td className="px-4 py-2.5 text-[12.5px] text-ink-700">{unitLabel(row)}</td>
                      <td className="whitespace-nowrap px-4 py-2.5 text-right text-[12.5px] font-semibold tabular-nums text-brand-800">
                        {priceText(row, locale)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mx-auto mt-12 max-w-3xl rounded-2xl border border-border bg-muted/30 p-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-ink-500">
              {locale === "zh" ? "延伸阅读" : locale === "ms" ? "Bacaan lanjut" : "Read more"}
            </p>
            <ul className="mt-3 space-y-2">
              {[
                {
                  slug: "aircond-installation-whats-included",
                  label:
                    locale === "zh"
                      ? "安装包含什么 —— 一直到线槽、挂架与开关"
                      : locale === "ms"
                        ? "Apa yang termasuk dalam pemasangan — hingga ke sarung, braket dan suis"
                        : "What is included in an installation — down to casing, bracket and switch",
                },
                {
                  slug: "why-cheap-aircond-quote-costs-more",
                  label:
                    locale === "zh"
                      ? "为什么 RM 199 的安装，最后常比 RM 360 还贵"
                      : locale === "ms"
                        ? "Mengapa pemasangan RM 199 sering berakhir lebih mahal daripada RM 360"
                        : "Why the RM 199 installation often ends up costing more than RM 360",
                },
              ].map((guide) => (
                <li key={guide.slug}>
                  <Link
                    href={`${locale === "en" ? "" : `/${locale}`}/blog/${guide.slug}`}
                    className="inline-flex items-start gap-1.5 text-[13.5px] font-medium leading-snug text-ink-700 hover:text-brand-800"
                  >
                    <ArrowRight aria-hidden className="mt-1 size-3.5 shrink-0 text-brand-600" />
                    {guide.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="mx-auto mt-14 max-w-3xl">
            <h2 className="font-display text-xl font-bold text-ink-950">{c.faqs.length ? c.eyebrow : c.h1}</h2>
            <FaqList items={c.faqs} />

            <div className="mt-8">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-ink-500">{c.linksHeading}</p>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                {[
                  { key: "pricing", href: href(locale, "pricing"), label: c.linkLabels.pricing },
                  { key: "install", href: href(locale, "installByCapacity"), label: c.linkLabels.install },
                  { key: "tools", href: tools, label: c.linkLabels.tools },
                  {
                    key: "planner",
                    href: toolHref(locale, "multi-room-aircon-planner"),
                    label:
                      locale === "zh"
                        ? "多房间安装规划器"
                        : locale === "ms"
                          ? "Perancang pemasangan berbilang bilik"
                          : "Multi-room installation planner",
                  },
                  {
                    key: "gas",
                    href: toolHref(locale, "aircon-gas-top-up-estimator"),
                    label:
                      locale === "zh"
                        ? "加冷媒费用估算"
                        : locale === "ms"
                          ? "Penganggar tambah gas"
                          : "Gas top-up estimator",
                  },
                  { key: "nearMe", href: href(locale, "nearMe"), label: c.linkLabels.nearMe },
                ].map((link) => (
                  <Link
                    key={link.key}
                    href={link.href}
                    className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand-800 hover:underline"
                  >
                    {link.label}
                    <ArrowRight aria-hidden className="size-3.5" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <SameDayBlock locale={locale} />

      <HomeCta locale={locale} />
    </>
  );
}
