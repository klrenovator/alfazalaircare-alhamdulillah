import Link from "next/link";
import { ArrowLeft, ArrowRight, Info } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { JsonLd } from "@/components/json-ld";
import { FaqList } from "@/components/faq-list";
import { HomeCta } from "@/components/sections/home-cta";
import { RelatedLinks } from "@/components/seo/related-links";
import { SeeAlso } from "@/components/seo/see-also";
import { hubLinks } from "@/lib/seo/related";
import { getBreadcrumbSchema, getFaqSchema, graph } from "@/lib/structured-data";
import { dictionaries } from "@/lib/i18n/dictionary";
import { href } from "@/lib/i18n/routes";
import type { Locale } from "@/lib/i18n/config";
import type { AreaContent, BrandContent } from "@/lib/content/types";
import { areaServiceCopy, areaServiceHref, areaServiceKeys } from "@/lib/content/area-services";
import { brandAreaCopy, brandAreaHref } from "@/lib/content/brand-areas";
import { brandErrorCodePage, brandErrorCodesHref } from "@/lib/content/brand-error-codes";

const copy = {
  en: { brandsCrumb: "Brands", areasCrumb: "Service areas", backToArea: (area: string) => `Everything we do in ${area}`, backToBrand: (brand: string) => `Everything about ${brand}`, quote: "Request a quotation", quoteNote: "The figure on the invoice is the figure agreed in writing. Nothing is added on the day without a quotation first.", priceList: "Full price list", codes: "Error codes for this brand", work: "Work in this area" },
  ms: { brandsCrumb: "Jenama", areasCrumb: "Kawasan servis", backToArea: (area: string) => `Semua yang kami lakukan di ${area}`, backToBrand: (brand: string) => `Segala-galanya tentang ${brand}`, quote: "Minta sebut harga", quoteNote: "Angka pada invois ialah angka yang dipersetujui secara bertulis. Tiada tambahan pada hari itu tanpa sebut harga dahulu.", priceList: "Senarai harga penuh", codes: "Kod ralat jenama ini", work: "Kerja di kawasan ini" },
  zh: { brandsCrumb: "品牌", areasCrumb: "服务区域", backToArea: (area: string) => `我们在${area}的全部服务`, backToBrand: (brand: string) => `关于 ${brand} 的全部`, quote: "索取报价", quoteNote: "发票上的数字，就是书面谈定的数字。当天不加价，任何追加都先给报价。", priceList: "完整价目表", codes: "这个品牌的故障码", work: "这一带的工程" },
} as const;

export function BrandAreaPage({
  locale,
  area,
  brand,
}: {
  locale: Locale;
  area: AreaContent;
  brand: BrandContent;
}) {
  const t = dictionaries[locale];
  const c = copy[locale];
  const page = brandAreaCopy(area, brand, locale);
  const areasBase = href(locale, "serviceAreas");
  const areaHref = `${areasBase}/${area.slug}`;
  const brandsBase = href(locale, "brands");
  const brandHref = `${brandsBase}/${brand.slug}`;
  const selfHref = brandAreaHref(locale, area.slug, brand.slug);

  return (
    <>
      <JsonLd
        id="brand-area-schema"
        data={graph([
          getFaqSchema(page.faqs, selfHref),
          getBreadcrumbSchema([
            { name: t.a11y.home, path: href(locale, "home") },
            { name: c.areasCrumb, path: areasBase },
            { name: area.name[locale], path: areaHref },
            { name: brand.name, path: selfHref },
          ]),
        ])}
      />
      <PageHeader
        eyebrow={`${brand.name} · ${area.name[locale]}`}
        title={page.h1}
        description={page.lead}
        homeLabel={t.a11y.home}
        breadcrumbLabel={t.a11y.breadcrumb}
        breadcrumbs={[
          { name: t.a11y.home, href: href(locale, "home") },
          { name: c.areasCrumb, href: areasBase },
          { name: area.name[locale], href: areaHref },
          { name: brand.name, href: selfHref },
        ]}
      />

      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-14">
            <div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <Link href={areaHref} className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand-700 hover:underline">
                  <ArrowLeft aria-hidden className="size-3.5" />
                  {c.backToArea(area.name[locale])}
                </Link>
                <Link href={brandHref} className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand-700 hover:underline">
                  <ArrowLeft aria-hidden className="size-3.5" />
                  {c.backToBrand(brand.name)}
                </Link>
              </div>

              <h2 className="mt-8 font-display text-xl font-bold text-ink-950">{page.brandTitle}</h2>
              <div className="mt-4 flex flex-col gap-3.5">
                {page.brandParagraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)} className="text-[14.5px] leading-relaxed text-ink-600">
                    {paragraph}
                  </p>
                ))}
              </div>

              <h2 className="mt-10 font-display text-xl font-bold text-ink-950">{page.areaTitle}</h2>
              <div className="mt-4 flex flex-col gap-3.5">
                {page.areaParagraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)} className="text-[14.5px] leading-relaxed text-ink-600">
                    {paragraph}
                  </p>
                ))}
              </div>

              {page.issues.length ? (
                <>
                  <h2 className="mt-10 font-display text-xl font-bold text-ink-950">{page.issuesTitle}</h2>
                  <div className="mt-4 flex flex-col gap-3">
                    {page.issues.map((issue, index) => (
                      <div key={issue.title} className="rounded-xl border border-border bg-white p-4">
                        <h3 className="inline-flex items-start gap-2 font-display text-[15px] font-bold text-ink-950">
                          <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-md bg-brand-50 text-[11px] font-bold text-brand-700">
                            {index + 1}
                          </span>
                          {issue.title}
                        </h3>
                        <p className="mt-1.5 pl-7 text-[13.5px] leading-relaxed text-ink-600">{issue.body}</p>
                      </div>
                    ))}
                  </div>
                </>
              ) : null}

              {page.access.length ? (
                <>
                  <h2 className="mt-10 font-display text-xl font-bold text-ink-950">{page.accessTitle}</h2>
                  <ul className="mt-4 flex flex-col gap-2.5">
                    {page.access.map((rule) => (
                      <li key={rule.slice(0, 40)} className="flex items-start gap-2 text-[13.5px] leading-relaxed text-ink-600">
                        <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-brand-600" />
                        {rule}
                      </li>
                    ))}
                  </ul>
                </>
              ) : null}

              {page.faults.length ? (
                <>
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
                </>
              ) : null}

              {page.parts ? (
                <>
                  <h2 className="mt-10 font-display text-xl font-bold text-ink-950">{page.partsTitle}</h2>
                  <p className="mt-4 text-[14.5px] leading-relaxed text-ink-600">{page.parts}</p>
                </>
              ) : null}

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
                        <th scope="row" className="px-4 py-2.5 text-left font-medium text-ink-900">{row.label}</th>
                        <td className="px-4 py-2.5 text-right font-semibold tabular-nums text-brand-800">{row.price}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-[12.5px] leading-relaxed text-ink-500">{page.priceNote}</p>
              <Link href={href(locale, "pricing")} className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand-800 hover:underline">
                {c.priceList}
                <ArrowRight aria-hidden className="size-3.5" />
              </Link>

              <h2 className="mt-10 font-display text-xl font-bold text-ink-950">{page.faqTitle}</h2>
              <FaqList items={page.faqs} />

              <RelatedLinks
                heading={c.work}
                links={areaServiceKeys.map((key) => ({
                  href: areaServiceHref(locale, area.slug, key),
                  label: areaServiceCopy(area, key, locale).h1,
                }))}
              />

              {page.otherBrands.length ? (
                <RelatedLinks heading={locale === "zh" ? `${area.name.zh}的其他品牌` : locale === "ms" ? `Jenama lain di ${area.name.ms}` : `Other brands in ${area.name.en}`} links={page.otherBrands} />
              ) : null}

              <RelatedLinks heading={locale === "zh" ? `${brand.name} 在谷里的其他区域` : locale === "ms" ? `${brand.name} di tempat lain` : `${brand.name} elsewhere in the valley`} links={page.otherAreas} />

              {brandErrorCodePage(brand.slug) ? (
                <RelatedLinks
                  heading={c.codes}
                  links={[{ href: brandErrorCodesHref(locale, brand.slug), label: locale === "zh" ? `${brand.name} 故障码对照表` : locale === "ms" ? `Kod ralat ${brand.name}` : `${brand.name} error codes` }]}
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
