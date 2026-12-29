import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, XCircle } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { JsonLd } from "@/components/json-ld";
import { FaqList } from "@/components/faq-list";
import { HomeCta } from "@/components/sections/home-cta";
import { RelatedLinks } from "@/components/seo/related-links";
import { SeeAlso } from "@/components/seo/see-also";
import { hubLinks } from "@/lib/seo/related";
import { getBreadcrumbSchema, getFaqSchema, getServiceSchema, graph } from "@/lib/structured-data";
import { dictionaries } from "@/lib/i18n/dictionary";
import { href } from "@/lib/i18n/routes";
import type { Locale } from "@/lib/i18n/config";
import {
  installationVariantCopy,
  installationVariantHref,
  type InstallationVariant,
} from "@/lib/content/installation-variants";

const copy = {
  en: {
    crumb: "Installation",
    back: "All installation work",
    unit: "Unit",
    price: "Price",
    quote: "Request a quotation",
    quoteNote: "The figure on the invoice is the figure agreed in writing. Nothing is added on the day without a quotation first.",
    priceList: "Full price list",
    bulk: "Installing five units or more?",
    bulkLink: "Bulk installation rates",
  },
  ms: {
    crumb: "Pemasangan",
    back: "Semua kerja pemasangan",
    unit: "Unit",
    price: "Harga",
    quote: "Minta sebut harga",
    quoteNote: "Angka pada invois ialah angka yang dipersetujui secara bertulis. Tiada tambahan pada hari itu tanpa sebut harga dahulu.",
    priceList: "Senarai harga penuh",
    bulk: "Memasang lima unit atau lebih?",
    bulkLink: "Kadar pemasangan pukal",
  },
  zh: {
    crumb: "安装",
    back: "全部安装工程",
    unit: "机组",
    price: "价格",
    quote: "索取报价",
    quoteNote: "发票上的数字，就是书面谈定的数字。当天不加价，任何追加都先给报价。",
    priceList: "完整价目表",
    bulk: "装五台以上？",
    bulkLink: "批量安装价格",
  },
} as const;

export function InstallationVariantPage({
  locale,
  variant,
}: {
  locale: Locale;
  variant: InstallationVariant;
}) {
  const t = dictionaries[locale];
  const c = copy[locale];
  const page = installationVariantCopy(variant, locale);
  const base = href(locale, "installation");
  const selfHref = installationVariantHref(locale, variant.slug);

  const priceTable = (title: string, rows: { label: string; price: string }[]) => (
    <>
      <h2 className="mt-10 font-display text-xl font-bold text-ink-950">{title}</h2>
      <div className="mt-4 overflow-x-auto rounded-2xl border border-border">
        <table className="w-full min-w-[22rem] border-collapse text-left text-[13.5px]">
          <caption className="sr-only">{title}</caption>
          <thead className="bg-ink-950 text-white">
            <tr>
              <th scope="col" className="px-4 py-3 font-semibold">{c.unit}</th>
              <th scope="col" className="px-4 py-3 text-right font-semibold">{c.price}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map((row) => (
              <tr key={`${title}-${row.label}-${row.price}`}>
                <th scope="row" className="px-4 py-2.5 text-left font-medium text-ink-900">{row.label}</th>
                <td className="px-4 py-2.5 text-right font-semibold tabular-nums text-brand-800">{row.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );

  return (
    <>
      <JsonLd
        id="installation-variant-schema"
        data={graph([
          getServiceSchema({
            locale,
            name: page.h1,
            description: page.lead,
            path: selfHref,
            serviceType: locale === "zh" ? "空调安装" : locale === "ms" ? "Pemasangan aircond" : "Air-cond installation",
          }),
          getFaqSchema(page.faqs, selfHref),
          getBreadcrumbSchema([
            { name: t.a11y.home, path: href(locale, "home") },
            { name: c.crumb, path: base },
            { name: page.h1, path: selfHref },
          ]),
        ])}
      />
      <PageHeader
        eyebrow={c.crumb}
        title={page.h1}
        description={page.lead}
        homeLabel={t.a11y.home}
        breadcrumbLabel={t.a11y.breadcrumb}
        breadcrumbs={[
          { name: t.a11y.home, href: href(locale, "home") },
          { name: c.crumb, href: base },
          { name: page.h1, href: selfHref },
        ]}
      />

      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-14">
            <div>
              <Link
                href={base}
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand-700 hover:underline"
              >
                <ArrowLeft aria-hidden className="size-3.5" />
                {c.back}
              </Link>

              <div className="mt-6 flex flex-col gap-3.5">
                {page.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)} className="text-[14.5px] leading-relaxed text-ink-600">
                    {paragraph}
                  </p>
                ))}
              </div>

              <h2 className="mt-10 font-display text-xl font-bold text-ink-950">{page.driversTitle}</h2>
              <ul className="mt-4 flex flex-col gap-2.5">
                {page.drivers.map((driver) => (
                  <li key={driver.slice(0, 40)} className="flex items-start gap-2 text-[13.5px] leading-relaxed text-ink-600">
                    <ArrowRight aria-hidden className="mt-1 size-3.5 shrink-0 text-brand-600" />
                    {driver}
                  </li>
                ))}
              </ul>

              {page.installRows.length ? priceTable(page.installTitle, page.installRows) : null}
              {page.extras.length ? (
                <>
                  <h2 className="mt-10 font-display text-xl font-bold text-ink-950">{page.extrasTitle}</h2>
                  <div className="mt-4 overflow-x-auto rounded-2xl border border-border">
                    <table className="w-full min-w-[22rem] border-collapse text-left text-[13.5px]">
                      <caption className="sr-only">{page.extrasTitle}</caption>
                      <thead className="bg-ink-950 text-white">
                        <tr>
                          <th scope="col" className="px-4 py-3 font-semibold">{c.unit}</th>
                          <th scope="col" className="px-4 py-3 text-right font-semibold">{c.price}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {page.extras.map((row) => (
                          <tr key={`${row.label}-${row.price}-${row.unit}`}>
                            <th scope="row" className="px-4 py-2.5 text-left font-medium text-ink-900">
                              {row.label}
                              <span className="ml-1.5 text-[11.5px] font-normal text-ink-500">/ {row.unit}</span>
                            </th>
                            <td className="px-4 py-2.5 text-right font-semibold tabular-nums text-brand-800">{row.price}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              ) : null}
              {page.extraTitle && page.extraRows?.length ? priceTable(page.extraTitle, page.extraRows) : null}

              <p className="mt-4 rounded-xl border border-border bg-muted/30 p-4 text-[12.5px] leading-relaxed text-ink-600">
                {page.note}
              </p>
              <Link
                href={href(locale, "pricing")}
                className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand-800 hover:underline"
              >
                {c.priceList}
                <ArrowRight aria-hidden className="size-3.5" />
              </Link>

              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-border bg-muted/30 p-5">
                  <h2 className="font-display text-[15px] font-bold text-ink-950">{page.includedTitle}</h2>
                  <ul className="mt-3 space-y-2">
                    {page.included.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-[13px] leading-relaxed text-ink-600">
                        <CheckCircle2 aria-hidden className="mt-0.5 size-4 shrink-0 text-brand-700" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border border-border bg-white p-5">
                  <h2 className="font-display text-[15px] font-bold text-ink-950">{page.excludedTitle}</h2>
                  <ul className="mt-3 space-y-2">
                    {page.excluded.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-[13px] leading-relaxed text-ink-600">
                        <XCircle aria-hidden className="mt-0.5 size-4 shrink-0 text-ink-400" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <h2 className="mt-10 font-display text-xl font-bold text-ink-950">{page.faqTitle}</h2>
              <FaqList items={page.faqs} />

              <RelatedLinks heading={page.otherTitle} links={page.other} />
            </div>

            <aside className="flex flex-col gap-4">
              <div className="rounded-2xl border border-brand-600/20 bg-brand-50/50 p-5">
                <h2 className="font-display text-[15px] font-bold text-ink-950">{c.quote}</h2>
                <Link
                  href={`${href(locale, "contact")}#quote`}
                  className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-brand-700 px-4 py-2.5 text-[13px] font-semibold text-white transition hover:bg-brand-800"
                >
                  {c.quote}
                  <ArrowRight aria-hidden className="size-3.5" />
                </Link>
                <p className="mt-3 text-[12px] leading-relaxed text-ink-500">{c.quoteNote}</p>
              </div>
              <div className="rounded-2xl border border-border bg-white p-5">
                <h2 className="font-display text-[14px] font-bold text-ink-950">{c.bulk}</h2>
                <Link
                  href={href(locale, "bulkInstallation")}
                  className="mt-2 inline-flex items-center gap-1 text-[13px] font-semibold text-brand-700 hover:underline"
                >
                  {c.bulkLink}
                  <ArrowRight aria-hidden className="size-3.5" />
                </Link>
              </div>
              <SeeAlso locale={locale} links={hubLinks(locale, ["pricing", "faq", "installation"])} />
            </aside>
          </div>
        </div>
      </section>

      <HomeCta locale={locale} />
    </>
  );
}
