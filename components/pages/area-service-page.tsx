import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Info, XCircle } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { JsonLd } from "@/components/json-ld";
import { FaqList } from "@/components/faq-list";
import { HomeCta } from "@/components/sections/home-cta";
import { RelatedLinks } from "@/components/seo/related-links";
import { SeeAlso } from "@/components/seo/see-also";
import { GuideBand } from "@/components/sections/guide-links";
import { hubLinks } from "@/lib/seo/related";
import { guidesForArea } from "@/lib/content/guides";
import { segmentsForArea } from "@/lib/content/area-segments";
import {
  getBreadcrumbSchema,
  getFaqSchema,
  getServiceSchema,
  graph,
} from "@/lib/structured-data";
import { dictionaries } from "@/lib/i18n/dictionary";
import { href } from "@/lib/i18n/routes";
import type { Locale } from "@/lib/i18n/config";
import type { AreaContent } from "@/lib/content/types";
import {
  areaServiceCopy,
  areaServiceHref,
  areaServiceKeys,
  type AreaServiceKey,
} from "@/lib/content/area-services";
import { subLocationHref, subLocationsForArea } from "@/lib/content/sub-locations";

const copy = {
  en: {
    areasCrumb: "Service areas",
    otherServices: (area: string) => `Other work in ${area}`,
    backToArea: (area: string) => `Everything we do in ${area}`,
    servicePage: "About this service",
    priceList: "Full price list",
    quote: "Request a quotation",
    quoteNote:
      "The figure on the invoice is the figure agreed in writing. Nothing is added on the day without a quotation first.",
    guides: "Read before you book",
  },
  ms: {
    areasCrumb: "Kawasan servis",
    otherServices: (area: string) => `Kerja lain di ${area}`,
    backToArea: (area: string) => `Semua yang kami lakukan di ${area}`,
    servicePage: "Tentang perkhidmatan ini",
    priceList: "Senarai harga penuh",
    quote: "Minta sebut harga",
    quoteNote:
      "Angka pada invois ialah angka yang dipersetujui secara bertulis. Tiada tambahan pada hari itu tanpa sebut harga dahulu.",
    guides: "Baca sebelum menempah",
  },
  zh: {
    areasCrumb: "服务区域",
    otherServices: (area: string) => `${area}的其他工程`,
    backToArea: (area: string) => `我们在${area}的全部服务`,
    servicePage: "关于这项服务",
    priceList: "完整价目表",
    quote: "索取报价",
    quoteNote: "发票上的数字，就是书面谈定的数字。当天不加价，任何追加都先给报价。",
    guides: "预约之前先读",
  },
} as const;

export function AreaServicePage({
  locale,
  area,
  serviceKey,
}: {
  locale: Locale;
  area: AreaContent;
  serviceKey: AreaServiceKey;
}) {
  const t = dictionaries[locale];
  const c = copy[locale];
  const page = areaServiceCopy(area, serviceKey, locale);

  const areasBase = href(locale, "serviceAreas");
  const areaHref = `${areasBase}/${area.slug}`;
  const selfHref = areaServiceHref(locale, area.slug, serviceKey);
  const areaName = area.name[locale];
  const siblings = areaServiceKeys.filter((key) => key !== serviceKey);
  const guides = guidesForArea(segmentsForArea(area), 2);

  return (
    <>
      <JsonLd
        id="area-service-schema"
        data={graph([
          getServiceSchema({
            locale,
            name: page.h1,
            description: page.lead,
            path: selfHref,
            serviceType: page.serviceName,
            areas: [area.name.en, area.region.en],
          }),
          getFaqSchema(page.faqs, selfHref),
          getBreadcrumbSchema([
            { name: t.a11y.home, path: href(locale, "home") },
            { name: c.areasCrumb, path: areasBase },
            { name: areaName, path: areaHref },
            { name: page.serviceName, path: selfHref },
          ]),
        ])}
      />
      <PageHeader
        eyebrow={`${page.serviceName} · ${areaName}`}
        title={page.h1}
        description={page.lead}
        homeLabel={t.a11y.home}
        breadcrumbLabel={t.a11y.breadcrumb}
        breadcrumbs={[
          { name: t.a11y.home, href: href(locale, "home") },
          { name: c.areasCrumb, href: areasBase },
          { name: areaName, href: areaHref },
          { name: page.serviceName, href: selfHref },
        ]}
      />

      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-14">
            <div>
              <Link
                href={areaHref}
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand-700 hover:underline"
              >
                <ArrowLeft aria-hidden className="size-3.5" />
                {c.backToArea(areaName)}
              </Link>

              <h2 className="mt-8 font-display text-xl font-bold text-ink-950">
                {page.angleTitle}
              </h2>
              <div className="mt-4 flex flex-col gap-3.5">
                {page.angle.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)} className="text-[14.5px] leading-relaxed text-ink-600">
                    {paragraph}
                  </p>
                ))}
              </div>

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
                  <h2 className="mt-10 font-display text-xl font-bold text-ink-950">
                    {page.issuesTitle}
                  </h2>
                  <div className="mt-4 flex flex-col gap-3">
                    {page.issues.map((issue, index) => (
                      <div key={issue.title} className="rounded-xl border border-border bg-white p-4">
                        <h3 className="inline-flex items-start gap-2 font-display text-[15px] font-bold text-ink-950">
                          <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-md bg-brand-50 text-[11px] font-bold text-brand-700">
                            {index + 1}
                          </span>
                          {issue.title}
                        </h3>
                        <p className="mt-1.5 pl-7 text-[13.5px] leading-relaxed text-ink-600">
                          {issue.body}
                        </p>
                      </div>
                    ))}
                  </div>
                </>
              ) : null}

              {page.access.length ? (
                <>
                  <h2 className="mt-10 font-display text-xl font-bold text-ink-950">
                    {page.accessTitle}
                  </h2>
                  <ul className="mt-4 flex flex-col gap-2.5">
                    {page.access.map((rule) => (
                      <li
                        key={rule.slice(0, 40)}
                        className="flex items-start gap-2 text-[13.5px] leading-relaxed text-ink-600"
                      >
                        <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-brand-600" />
                        {rule}
                      </li>
                    ))}
                  </ul>
                </>
              ) : null}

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

              {subLocationsForArea(area.slug).length ? (
                <div className="mt-10">
                  <h2 className="font-display text-xl font-bold text-ink-950">
                    {locale === "zh"
                      ? `这一带的具体地点`
                      : locale === "ms"
                        ? `Tempat dalam kawasan ini`
                        : `Places we cover in this area`}
                  </h2>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {subLocationsForArea(area.slug).map((place) => (
                      <li key={place.slug}>
                        <Link
                          href={subLocationHref(locale, area.slug, place.slug)}
                          className="inline-flex rounded-lg border border-border bg-white px-3 py-1.5 text-[12.5px] font-medium text-ink-700 transition hover:border-brand-200 hover:text-brand-700"
                        >
                          {place.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <h2 className="mt-10 font-display text-xl font-bold text-ink-950">{page.faqTitle}</h2>
              <FaqList items={page.faqs} />

              <h2 className="mt-10 font-display text-xl font-bold text-ink-950">
                {c.otherServices(areaName)}
              </h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {siblings.map((key) => {
                  const label = areaServiceCopy(area, key, locale).serviceName;
                  return (
                    <li key={key}>
                      <Link
                        href={areaServiceHref(locale, area.slug, key)}
                        className="inline-flex rounded-lg border border-border bg-white px-3 py-1.5 text-[12.5px] font-medium text-ink-700 transition hover:border-brand-200 hover:text-brand-700"
                      >
                        {label}
                      </Link>
                    </li>
                  );
                })}
                <li>
                  <Link
                    href={page.serviceHref}
                    className="inline-flex rounded-lg border border-border bg-white px-3 py-1.5 text-[12.5px] font-medium text-ink-700 transition hover:border-brand-200 hover:text-brand-700"
                  >
                    {c.servicePage}
                  </Link>
                </li>
              </ul>

              {guides.length ? (
                <div className="mt-10">
                  <h2 className="font-display text-xl font-bold text-ink-950">{c.guides}</h2>
                  <GuideBand locale={locale} posts={guides} heading={c.guides} />
                </div>
              ) : null}
            </div>

            {/* ── Sidebar ─────────────────────────────────────────────── */}
            <aside className="flex flex-col gap-4">
              <div className="rounded-2xl border border-brand-600/20 bg-brand-50/50 p-5">
                <h2 className="font-display text-[15px] font-bold text-ink-950">{c.quote}</h2>
                <p className="mt-2 text-[13px] leading-relaxed text-ink-600">{c.quoteNote}</p>
                <Link
                  href={`${href(locale, "contact")}#quote`}
                  className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-brand-700 px-4 py-2.5 text-[13px] font-semibold text-white transition hover:bg-brand-800"
                >
                  {c.quote}
                  <ArrowRight aria-hidden className="size-3.5" />
                </Link>
              </div>
              <SeeAlso locale={locale} links={hubLinks(locale, ["areas", "pricing", "faq"])} />
            </aside>
          </div>
        </div>
      </section>

      <RelatedLinks
        heading={locale === "zh" ? "邻近地区" : locale === "ms" ? "Kawasan berhampiran" : "Nearby areas"}
        links={area.nearby.slice(0, 4).map((slug) => ({
          href: `${areasBase}/${slug}`,
          label: slug.replace(/-/g, " "),
        }))}
      />

      <HomeCta locale={locale} />
    </>
  );
}
