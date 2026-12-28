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
import type { BrandContent } from "@/lib/content/types";
import {
  brandServiceCopy,
  brandServiceHref,
  brandServiceKeys,
  type BrandServiceKey,
} from "@/lib/content/brand-services";
import { brandErrorCodePage, brandErrorCodesHref } from "@/lib/content/brand-error-codes";

const copy = {
  en: {
    brandsCrumb: "Brands",
    backToBrand: (brand: string) => `Everything about ${brand}`,
    otherServices: (brand: string) => `Other work on a ${brand}`,
    priceList: "Full price list",
    quote: "Request a quotation",
    quoteNote:
      "The figure on the invoice is the figure agreed in writing. Nothing is added on the day without a quotation first.",
    codesTitle: "If the unit is showing a code",
  },
  ms: {
    brandsCrumb: "Jenama",
    backToBrand: (brand: string) => `Segala-galanya tentang ${brand}`,
    otherServices: (brand: string) => `Kerja lain pada ${brand}`,
    priceList: "Senarai harga penuh",
    quote: "Minta sebut harga",
    quoteNote:
      "Angka pada invois ialah angka yang dipersetujui secara bertulis. Tiada tambahan pada hari itu tanpa sebut harga dahulu.",
    codesTitle: "Jika unit menunjukkan kod",
  },
  zh: {
    brandsCrumb: "品牌",
    backToBrand: (brand: string) => `关于 ${brand} 的全部`,
    otherServices: (brand: string) => `${brand} 的其他工程`,
    priceList: "完整价目表",
    quote: "索取报价",
    quoteNote: "发票上的数字，就是书面谈定的数字。当天不加价，任何追加都先给报价。",
    codesTitle: "机器在报码的话",
  },
} as const;

export function BrandServicePage({
  locale,
  brand,
  serviceKey,
}: {
  locale: Locale;
  brand: BrandContent;
  serviceKey: BrandServiceKey;
}) {
  const t = dictionaries[locale];
  const c = copy[locale];
  const page = brandServiceCopy(brand, serviceKey, locale);
  const brandsBase = href(locale, "brands");
  const brandHref = `${brandsBase}/${brand.slug}`;
  const selfHref = brandServiceHref(locale, brand.slug, serviceKey);
  const hasCodes = Boolean(brandErrorCodePage(brand.slug));

  const otherServices = brandServiceKeys
    .filter((key) => key !== serviceKey)
    .map((key) => ({
      href: brandServiceHref(locale, brand.slug, key),
      label: brandServiceCopy(brand, key, locale).h1,
    }));

  return (
    <>
      <JsonLd
        id="brand-service-schema"
        data={graph([
          getServiceSchema({
            name: page.h1,
            description: page.lead,
            path: selfHref,
            locale,
            serviceType: page.serviceName,
          }),
          getFaqSchema(page.faqs, selfHref),
          getBreadcrumbSchema([
            { name: t.a11y.home, path: href(locale, "home") },
            { name: c.brandsCrumb, path: brandsBase },
            { name: brand.name, path: brandHref },
            { name: page.serviceName, path: selfHref },
          ]),
        ])}
      />
      <PageHeader
        eyebrow={`${brand.name} · ${page.serviceName}`}
        title={page.h1}
        description={page.lead}
        homeLabel={t.a11y.home}
        breadcrumbLabel={t.a11y.breadcrumb}
        breadcrumbs={[
          { name: t.a11y.home, href: href(locale, "home") },
          { name: c.brandsCrumb, href: brandsBase },
          { name: brand.name, href: brandHref },
          { name: page.serviceName, href: selfHref },
        ]}
      />

      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-14">
            <div>
              <Link
                href={brandHref}
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand-700 hover:underline"
              >
                <ArrowLeft aria-hidden className="size-3.5" />
                {c.backToBrand(brand.name)}
              </Link>

              <h2 className="mt-8 font-display text-xl font-bold text-ink-950">{page.noteTitle}</h2>
              <p className="mt-4 text-[14.5px] leading-relaxed text-ink-600">{page.note}</p>

              <h2 className="mt-10 font-display text-xl font-bold text-ink-950">{page.priceTitle}</h2>
              <div className="mt-4 overflow-x-auto rounded-2xl border border-border">
                <table className="w-full min-w-[22rem] border-collapse text-left text-[13.5px]">
                  <caption className="sr-only">{page.priceTitle}</caption>
                  <thead className="bg-ink-950 text-white">
                    <tr>
                      <th scope="col" className="px-4 py-3 font-semibold">
                        {locale === "zh" ? "机组" : locale === "ms" ? "Unit" : "Unit"}
                      </th>
                      <th scope="col" className="px-4 py-3 text-right font-semibold">
                        {locale === "zh" ? "每台价格" : locale === "ms" ? "Harga seunit" : "Price per unit"}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {page.priceRows.map((row) => (
                      <tr key={`${row.label}-${row.price}`}>
                        <th scope="row" className="px-4 py-2.5 text-left font-medium text-ink-900">
                          {row.label}
                        </th>
                        <td className="px-4 py-2.5 text-right font-semibold tabular-nums text-brand-800">
                          {row.price}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-[12.5px] leading-relaxed text-ink-500">{page.priceNote}</p>
              <Link
                href={href(locale, "pricing")}
                className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand-800 hover:underline"
              >
                {c.priceList}
                <ArrowRight aria-hidden className="size-3.5" />
              </Link>

              <h2 className="mt-10 font-display text-xl font-bold text-ink-950">{page.faultsTitle}</h2>
              <div className="mt-4 flex flex-col gap-3">
                {page.faults.map((fault, index) => (
                  <div key={fault.title} className="rounded-xl border border-border bg-white p-4">
                    <h3 className="inline-flex items-start gap-2 font-display text-[15px] font-bold text-ink-950">
                      <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-md bg-brand-50 text-[11px] font-bold text-brand-700">
                        {index + 1}
                      </span>
                      {fault.title}
                    </h3>
                    <p className="mt-1.5 pl-7 text-[13.5px] leading-relaxed text-ink-600">{fault.body}</p>
                  </div>
                ))}
              </div>

              <h2 className="mt-10 font-display text-xl font-bold text-ink-950">{page.installTitle}</h2>
              <p className="mt-3 rounded-xl border border-border bg-muted/30 p-4 text-[13.5px] leading-relaxed text-ink-700">
                {page.install}
              </p>

              <h2 className="mt-8 font-display text-xl font-bold text-ink-950">{page.partsTitle}</h2>
              <p className="mt-3 rounded-xl border border-border bg-muted/30 p-4 text-[13.5px] leading-relaxed text-ink-700">
                {page.parts}
              </p>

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

              <RelatedLinks heading={c.otherServices(brand.name)} links={otherServices} />

              {hasCodes ? (
                <RelatedLinks
                  heading={c.codesTitle}
                  links={[
                    {
                      href: brandErrorCodesHref(locale, brand.slug),
                      label:
                        locale === "zh"
                          ? `${brand.name} 故障码对照表`
                          : locale === "ms"
                            ? `Kod ralat ${brand.name}`
                            : `${brand.name} error codes`,
                    },
                  ]}
                />
              ) : null}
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
              <SeeAlso locale={locale} links={hubLinks(locale, ["pricing", "faq", "brands"])} />
            </aside>
          </div>
        </div>
      </section>

      <HomeCta locale={locale} />
    </>
  );
}
