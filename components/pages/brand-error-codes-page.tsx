import Link from "next/link";
import { AlertTriangle, ArrowLeft, ArrowRight, Wrench } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { JsonLd } from "@/components/json-ld";
import { FaqList } from "@/components/faq-list";
import { HomeCta } from "@/components/sections/home-cta";
import { SeeAlso } from "@/components/seo/see-also";
import { RelatedLinks } from "@/components/seo/related-links";
import { hubLinks } from "@/lib/seo/related";
import {
  getBreadcrumbSchema,
  getFaqSchema,
  graph,
} from "@/lib/structured-data";
import { dictionaries } from "@/lib/i18n/dictionary";
import { href } from "@/lib/i18n/routes";
import type { Locale } from "@/lib/i18n/config";
import type { BrandContent } from "@/lib/content/types";
import {
  brandErrorCodesHref,
  brandErrorCodePage,
} from "@/lib/content/brand-error-codes";
import { areaServiceHref } from "@/lib/content/area-services";

const copy = {
  en: {
    brandsCrumb: "Brands",
    howToRead: "Make the unit show the code",
    tableHead: { code: "Code", meaning: "What the list says", check: "Check first" },
    technician: "Technician",
    faqTitle: "The questions this list gets asked",
    disclaimer:
      "A code says where diagnosis starts, not which part has failed. The model on the indoor unit's sticker decides which list applies — a range that is not covered here still has a manual, and that manual wins.",
    backToBrand: (brand: string) => `Everything about ${brand}`,
    faults: "Faults, not codes",
    servicing: "Book this brand in",
    quote: "Request a quotation",
  },
  ms: {
    brandsCrumb: "Jenama",
    howToRead: "Buat unit menunjukkan kodnya",
    tableHead: { code: "Kod", meaning: "Apa kata senarai", check: "Periksa dahulu" },
    technician: "Juruteknik",
    faqTitle: "Soalan yang biasa datang dengan senarai ini",
    disclaimer:
      "Kod memberitahu di mana diagnosis bermula, bukan alat mana yang rosak. Model pada pelekat unit dalaman menentukan senarai mana yang terpakai — julat yang tidak diliputi di sini masih ada buku panduannya, dan panduan itu yang mengatasi.",
    backToBrand: (brand: string) => `Segala-galanya tentang ${brand}`,
    faults: "Kerosakan, bukan kod",
    servicing: "Tempah jenama ini di",
    quote: "Minta sebut harga",
  },
  zh: {
    brandsCrumb: "品牌",
    howToRead: "让机器把码显示出来",
    tableHead: { code: "故障码", meaning: "厂方列表写的", check: "先查什么" },
    technician: "需技师",
    faqTitle: "看这份表的人最常问的",
    disclaimer:
      "故障码只说明该从哪里开始查，不说明哪个零件坏了。室内机铭牌上的型号决定用哪张表 —— 这里没覆盖的系列也有自己的说明书，以那本为准。",
    backToBrand: (brand: string) => `关于 ${brand} 的全部`,
    faults: "故障，不是故障码",
    servicing: "预约这个品牌",
    quote: "索取报价",
  },
} as const;

export function BrandErrorCodesPage({
  locale,
  brand,
}: {
  locale: Locale;
  brand: BrandContent;
}) {
  const t = dictionaries[locale];
  const c = copy[locale];
  const page = brandErrorCodePage(brand.slug);
  if (!page) return null;

  const brandsBase = href(locale, "brands");
  const brandHref = `${brandsBase}/${brand.slug}`;
  const selfHref = brandErrorCodesHref(locale, brand.slug);

  return (
    <>
      <JsonLd
        id="error-codes-schema"
        data={graph([
          getFaqSchema(page.faqs[locale], selfHref),
          getBreadcrumbSchema([
            { name: t.a11y.home, path: href(locale, "home") },
            { name: c.brandsCrumb, path: brandsBase },
            { name: brand.name, path: brandHref },
            { name: locale === "zh" ? "故障码" : locale === "ms" ? "Kod ralat" : "Error codes", path: selfHref },
          ]),
        ])}
      />
      <PageHeader
        eyebrow={`${brand.name} · ${locale === "zh" ? "故障码" : locale === "ms" ? "Kod ralat" : "Error codes"}`}
        title={
          locale === "zh"
            ? `${brand.name} 空调故障码对照表`
            : locale === "ms"
              ? `Kod ralat aircond ${brand.name}`
              : `${brand.name} air-cond error codes`
        }
        description={page.intro[locale][0].slice(0, 155)}
        homeLabel={t.a11y.home}
        breadcrumbLabel={t.a11y.breadcrumb}
        breadcrumbs={[
          { name: t.a11y.home, href: href(locale, "home") },
          { name: c.brandsCrumb, href: brandsBase },
          { name: brand.name, href: brandHref },
          { name: locale === "zh" ? "故障码" : locale === "ms" ? "Kod ralat" : "Error codes", href: selfHref },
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

              <div className="mt-6 flex flex-col gap-3.5">
                {page.intro[locale].map((paragraph) => (
                  <p key={paragraph.slice(0, 40)} className="text-[14.5px] leading-relaxed text-ink-600">
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-8 rounded-2xl border border-border bg-muted/30 p-5">
                <h2 className="font-display text-[15px] font-bold text-ink-950">{c.howToRead}</h2>
                <ol className="mt-3 flex flex-col gap-2">
                  {page.readSteps[locale].map((step, index) => (
                    <li key={step.slice(0, 30)} className="flex items-start gap-2 text-[13.5px] leading-relaxed text-ink-600">
                      <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-md bg-brand-50 text-[11px] font-bold text-brand-700">
                        {index + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>

              {page.schemes.map((scheme) => (
                <div key={scheme.label.en} className="mt-10">
                  <h2 className="font-display text-xl font-bold text-ink-950">{scheme.label[locale]}</h2>
                  {scheme.note ? (
                    <p className="mt-2 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50/60 p-3 text-[13px] leading-relaxed text-ink-700">
                      <AlertTriangle aria-hidden className="mt-0.5 size-4 shrink-0 text-amber-600" />
                      {scheme.note[locale]}
                    </p>
                  ) : null}
                  <div className="mt-4 overflow-x-auto rounded-2xl border border-border">
                    <table className="w-full min-w-[34rem] border-collapse text-left text-[13px]">
                      <caption className="sr-only">{scheme.label[locale]}</caption>
                      <thead className="bg-ink-950 text-white">
                        <tr>
                          <th scope="col" className="px-3.5 py-3 font-semibold">{c.tableHead.code}</th>
                          <th scope="col" className="px-3.5 py-3 font-semibold">{c.tableHead.meaning}</th>
                          <th scope="col" className="px-3.5 py-3 font-semibold">{c.tableHead.check}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {scheme.rows.map((row) => (
                          <tr key={`${scheme.label.en}-${row.code}`}>
                            <th scope="row" className="whitespace-nowrap px-3.5 py-2.5 text-left font-mono text-[12.5px] font-bold text-brand-800">
                              {row.code}
                            </th>
                            <td className="px-3.5 py-2.5 text-ink-700">{row.meaning[locale]}</td>
                            <td className="px-3.5 py-2.5 text-ink-600">
                              {row.check[locale]}
                              {row.technicianOnly ? (
                                <span className="ml-1.5 inline-flex items-center gap-1 rounded bg-muted px-1.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-wide text-ink-500">
                                  <Wrench aria-hidden className="size-3" />
                                  {c.technician}
                                </span>
                              ) : null}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}

              <p className="mt-6 rounded-xl border border-border bg-muted/30 p-4 text-[12.5px] leading-relaxed text-ink-600">
                {c.disclaimer}
              </p>

              <h2 className="mt-10 font-display text-xl font-bold text-ink-950">{c.faqTitle}</h2>
              <FaqList items={page.faqs[locale]} />

              <h2 className="mt-10 font-display text-xl font-bold text-ink-950">{c.faults}</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                <li>
                  <Link
                    href={href(locale, "problems")}
                    className="inline-flex rounded-lg border border-border bg-white px-3 py-1.5 text-[12.5px] font-medium text-ink-700 transition hover:border-brand-200 hover:text-brand-700"
                  >
                    {locale === "zh" ? "全部故障指南" : locale === "ms" ? "Semua panduan kerosakan" : "All fault guides"}
                  </Link>
                </li>
                <li>
                  <Link
                    href={href(locale, "servicing")}
                    className="inline-flex rounded-lg border border-border bg-white px-3 py-1.5 text-[12.5px] font-medium text-ink-700 transition hover:border-brand-200 hover:text-brand-700"
                  >
                    {c.servicing} {locale === "zh" ? "服务页" : locale === "ms" ? "halaman servis" : "page"}
                  </Link>
                </li>
              </ul>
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
              </div>
              <SeeAlso locale={locale} links={hubLinks(locale, ["pricing", "faq", "areas"])} />
            </aside>
          </div>
        </div>
      </section>

      <RelatedLinks
        heading={
          locale === "zh" ? "本地化学清洗与保养" : locale === "ms" ? "Cuci kimia dan servis di kawasan anda" : "Chemical wash and servicing near you"
        }
        links={[
          { href: areaServiceHref(locale, "mont-kiara", "chemicalWash"), label: `${locale === "zh" ? "满家乐" : "Mont Kiara"} ${locale === "zh" ? "化学清洗" : locale === "ms" ? "cuci kimia" : "chemical wash"}` },
          { href: areaServiceHref(locale, "petaling-jaya", "servicing"), label: `${locale === "zh" ? "八打灵再也" : "Petaling Jaya"} ${locale === "zh" ? "空调保养" : locale === "ms" ? "servis aircond" : "air-cond servicing"}` },
          { href: areaServiceHref(locale, "puchong", "chemicalWash"), label: `${locale === "zh" ? "蒲种" : "Puchong"} ${locale === "zh" ? "化学清洗" : locale === "ms" ? "cuci kimia" : "chemical wash"}` },
        ]}
      />

      <HomeCta locale={locale} />
    </>
  );
}
