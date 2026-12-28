import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Info,
  MapPin,
  Wrench,
} from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { JsonLd } from "@/components/json-ld";
import { FaqList } from "@/components/faq-list";
import { HomeCta } from "@/components/sections/home-cta";
import { RelatedLinks } from "@/components/seo/related-links";
import { SeeAlso } from "@/components/seo/see-also";
import { hubLinks, moreAreasLinks } from "@/lib/seo/related";
import { GuideBand } from "@/components/sections/guide-links";
import { guidesForArea } from "@/lib/content/guides";
import { areaFaqs, getNearbyAreas } from "@/lib/content/areas";
import { areaServiceCopy, areaServiceHref, areaServiceKeys } from "@/lib/content/area-services";
import { brandAreaHref, brandsForArea } from "@/lib/content/brand-areas";
import { subLocationHref, subLocationsForArea } from "@/lib/content/sub-locations";
import { anchorFor } from "@/lib/seo/anchors";
import {
  premisesRowLabel,
  segmentShortLabel,
  segmentsForArea,
} from "@/lib/content/area-segments";
import { AreaPriceBlock } from "@/components/area-price-block";
import { segments } from "@/lib/content/segments";
import { services } from "@/lib/content";
import { serviceRouteKeys } from "@/lib/i18n/routes";
import { dictionaries } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/config";
import { href, routes } from "@/lib/i18n/routes";
import type { AreaContent } from "@/lib/content/types";
import {
  getBreadcrumbSchema,
  getFaqSchema,
  getServiceSchema,
  graph,
} from "@/lib/structured-data";

const copy = {
  en: {
    home: "Home",
    areasCrumb: "Service areas",
    introTitle: "What work looks like here",
    buildingsTitle: "The buildings we work on",
    issuesTitle: "What goes wrong most often",
    accessTitle: "Access, parking and building rules",
    servicesTitle: "Services available in this area",
    nearbyTitle: "Neighbouring areas we cover",
    moreAreasTitle: "More areas we cover",
    moreAreasBody:
      "Kuala Lumpur, Selangor and Putrajaya — the same team, the same written quote.",
    postcodesTitle: "Postcodes served",
    ctaTitle: "Book a visit — tell us the building and the unit",
    ctaBody:
      "Send your postcode, the number of units and a photo on WhatsApp. You get availability and a starting price before anyone is dispatched.",
    ctaButton: "Get a quote for this area",
    kindLabel: {
      metro: "Main city",
      city: "City",
      subcity: "Sub-city",
      district: "District",
      town: "Town",
      subtown: "Neighbourhood",
      kampung: "Kampung",
      commercial: "Commercial area",
      landmark: "Landmark area",
    },
    faqTitle: "Questions we get about this area",
    browseAll: "Browse all areas",
    freshness: "Coverage and access notes reviewed for this area.",
  },
  ms: {
    home: "Utama",
    areasCrumb: "Kawasan servis",
    introTitle: "Bentuk kerja di sini",
    buildingsTitle: "Bangunan yang kami kerjakan",
    issuesTitle: "Yang paling kerap berlaku",
    accessTitle: "Akses, parkir dan peraturan bangunan",
    servicesTitle: "Perkhidmatan tersedia di kawasan ini",
    nearbyTitle: "Kawasan berdekatan yang kami liputi",
    moreAreasTitle: "Kawasan lain yang kami liputi",
    moreAreasBody:
      "Kuala Lumpur, Selangor dan Putrajaya — pasukan yang sama, sebut harga bertulis yang sama.",
    postcodesTitle: "Poskod yang diliputi",
    ctaTitle: "Tempah lawatan — beritahu bangunan dan unit",
    ctaBody:
      "Hantar poskod, bilangan unit dan gambar di WhatsApp. Anda dapat ketersediaan dan harga permulaan sebelum sesiapa dihantar.",
    ctaButton: "Dapatkan sebut harga untuk kawasan ini",
    kindLabel: {
      metro: "Bandar utama",
      city: "Bandar",
      subcity: "Sub-bandar",
      district: "Daerah",
      town: "Bandar kecil",
      subtown: "Kawasan kejiranan",
      kampung: "Kampung",
      commercial: "Kawasan komersial",
      landmark: "Kawasan mercu tanda",
    },
    faqTitle: "Soalan lazim tentang kawasan ini",
    browseAll: "Lihat semua kawasan",
    freshness: "Nota liputan dan akses telah disemak untuk kawasan ini.",
  },
  zh: {
    home: "首页",
    areasCrumb: "服务地区",
    introTitle: "这里的工程是什么样子",
    buildingsTitle: "我们处理的建筑类型",
    issuesTitle: "最常出现的问题",
    accessTitle: "进出、停车与大楼规定",
    servicesTitle: "本区提供的服务",
    nearbyTitle: "邻近地区",
    moreAreasTitle: "其他服务地区",
    moreAreasBody: "吉隆坡、雪兰莪与布城 —— 同一支团队，同一份书面报价。",
    postcodesTitle: "服务邮区",
    ctaTitle: "预约上门 —— 告诉我们大楼与机组",
    ctaBody:
      "在 WhatsApp 上传邮区编号、机组数量与照片。在派出技师之前，您就会先拿到可预约时段与起价。",
    ctaButton: "获取本区报价",
    kindLabel: {
      metro: "主要城市",
      city: "城市",
      subcity: "次级城市",
      district: "行政区",
      town: "城镇",
      subtown: "社区",
      kampung: "甘榜",
      commercial: "商业区",
      landmark: "地标区",
    },
    faqTitle: "关于本区常见的问题",
    browseAll: "浏览所有地区",
    freshness: "本区的覆盖范围与进出条件已复核。",
  },
} as const;

export function AreaDetailPage({
  locale,
  area,
}: {
  locale: Locale;
  area: AreaContent;
}) {
  const t = dictionaries[locale];
  const c = copy[locale];

  const areaGuides = guidesForArea(segmentsForArea(area), 2);
  const guidesHeading = locale === "en" ? "Before you book in this area" : locale === "ms" ? "Sebelum menempah di kawasan ini" : "在这个地区预约之前";
  const guidesIntro = locale === "en" ? "The guides that match the buildings in this area — what a fair price looks like, and how the work actually runs." : locale === "ms" ? "Panduan yang sepadan dengan bangunan di kawasan ini — bagaimana harga yang wajar kelihatan, dan cara kerja itu sebenarnya berjalan." : "与这个地区的建筑类型对应的指南 —— 合理价位是什么，工作实际上怎么做。";
  const nearby = getNearbyAreas(area.nearby);
  const base = href(locale, "serviceAreas");
  const areaHref = base === "/" ? `/${area.slug}` : `${base}/${area.slug}`;
  const faqs = areaFaqs(area, locale);

  return (
    <>
      <JsonLd
        id="area-schema"
        data={graph([
          getServiceSchema({
            locale,
            name: `${area.name[locale]} air-cond servicing and installation`,
            description: area.summary[locale],
            path: base,
            serviceType: "Air-cond servicing and installation",
            areas: [area.name.en, area.region.en].filter(Boolean),
          }),
          ...(faqs.length ? [getFaqSchema(faqs, areaHref)] : []),
          getBreadcrumbSchema([
            { name: t.a11y.home, path: href(locale, "home") },
            { name: t.nav.areas, path: href(locale, "serviceAreas") },
            { name: area.name[locale], path: base },
          ]),
        ])}
      />

      <PageHeader
        eyebrow={`${c.kindLabel[area.kind]} · ${area.region[locale]}`}
        title={area.headline[locale]}
        description={area.summary[locale]}
        homeLabel={t.a11y.home}
        breadcrumbLabel={t.a11y.breadcrumb}
        breadcrumbs={[
          { name: t.a11y.home, href: href(locale, "home") },
          { name: c.areasCrumb, href: base },
          { name: area.name[locale], href: areaHref },
        ]}
      />

      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-14">
            {/* ── Main column ─────────────────────────────────────────── */}
            <div>
              <h2 className="font-display text-xl font-bold text-ink-950">
                {c.introTitle}
              </h2>
              <div className="mt-4 flex flex-col gap-3.5">
                {area.intro[locale].map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 40)}
                    className="text-[14.5px] leading-relaxed text-ink-600"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              {area.postcodes?.length ? (
                <div className="mt-6 rounded-xl border border-border bg-muted/40 px-4 py-3">
                  <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-ink-500">
                    {c.postcodesTitle}
                  </p>
                  <p className="mt-1 font-mono text-[13px] text-ink-700">
                    {area.postcodes.join(" · ")}
                  </p>
                </div>
              ) : null}

              <h2 className="mt-10 font-display text-xl font-bold text-ink-950">
                {c.buildingsTitle}
              </h2>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {area.buildings[locale].map((building) => (
                  <li
                    key={building.slice(0, 40)}
                    className="flex items-start gap-2 rounded-xl border border-border bg-white px-3.5 py-3 text-[13.5px] leading-snug text-ink-700"
                  >
                    <CheckCircle2
                      aria-hidden
                      className="mt-0.5 size-4 shrink-0 text-brand-700"
                    />
                    {building}
                  </li>
                ))}
              </ul>

              <h2 className="mt-10 font-display text-xl font-bold text-ink-950">
                {c.issuesTitle}
              </h2>
              <div className="mt-4 flex flex-col gap-3">
                {area.localIssues[locale].map((issue, index) => (
                  <div
                    key={issue.title}
                    className="rounded-xl border border-border bg-white p-4"
                  >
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

              <h2 className="mt-10 font-display text-xl font-bold text-ink-950">
                {c.accessTitle}
              </h2>
              <ul className="mt-4 flex flex-col gap-2.5">
                {area.access[locale].map((rule) => (
                  <li
                    key={rule.slice(0, 40)}
                    className="flex items-start gap-2 text-[13.5px] leading-relaxed text-ink-600"
                  >
                    <Info
                      aria-hidden
                      className="mt-0.5 size-4 shrink-0 text-brand-600"
                    />
                    {rule}
                  </li>
                ))}
              </ul>

              <h2 className="mt-10 font-display text-xl font-bold text-ink-950">
                {c.servicesTitle}
              </h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {serviceRouteKeys.map((key) => {
                  const service = services.find((item) => item.route === key);
                  if (!service) return null;
                  return (
                    <li key={key}>
                      <Link
                        href={href(locale, key)}
                        className="inline-flex rounded-lg border border-border bg-white px-3 py-1.5 text-[12.5px] font-medium text-ink-700 transition hover:border-brand-200 hover:text-brand-700"
                      >
                        {service.name[locale]}
                      </Link>
                    </li>
                  );
                })}
              </ul>

              {/* Wave 1: the three anchor services have their own page under
                  this area. Linking them here is what gives those pages a
                  parent link, and it is the link a visitor actually wants. */}
              <div className="mt-6 rounded-2xl border border-border bg-muted/30 p-5">
                <h2 className="font-display text-[15px] font-bold text-ink-950">
                  {locale === "en"
                    ? `Book by service in ${area.name[locale]}`
                    : locale === "ms"
                      ? `Tempah mengikut perkhidmatan di ${area.name[locale]}`
                      : `${area.name[locale]}按服务预约`}
                </h2>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {areaServiceKeys.map((serviceKey) => (
                    <li key={serviceKey}>
                      <Link
                        href={areaServiceHref(locale, area.slug, serviceKey)}
                        className="inline-flex rounded-lg border border-border bg-white px-3 py-1.5 text-[12.5px] font-medium text-ink-700 transition hover:border-brand-200 hover:text-brand-700"
                      >
                        {areaServiceCopy(area, serviceKey, locale).serviceName}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Wave 1: sub-locations named inside this area. */}
              {subLocationsForArea(area.slug).length ? (
                <div className="mt-6 rounded-2xl border border-border bg-muted/30 p-5">
                  <h2 className="font-display text-[15px] font-bold text-ink-950">
                    {locale === "zh"
                      ? `${area.name[locale]}一带的具体地点`
                      : locale === "ms"
                        ? `Tempat dalam ${area.name[locale]}`
                        : `Places inside ${area.name[locale]}`}
                  </h2>
                  <ul className="mt-3 flex flex-wrap gap-2">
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

              {/* Wave 1: brand × area pages live under this area. */}
              {brandsForArea(area.slug).length ? (
                <div className="mt-6 rounded-2xl border border-border bg-white p-5">
                  <h2 className="font-display text-[15px] font-bold text-ink-950">
                    {locale === "zh"
                      ? `${area.name[locale]}的品牌`
                      : locale === "ms"
                        ? `Jenama di ${area.name[locale]}`
                        : `Brands we work on in ${area.name[locale]}`}
                  </h2>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {brandsForArea(area.slug).map((brand) => (
                      <li key={brand.slug}>
                        <Link
                          href={brandAreaHref(locale, area.slug, brand.slug)}
                          className="inline-flex rounded-lg border border-border bg-white px-3 py-1.5 text-[12.5px] font-medium text-ink-700 transition hover:border-brand-200 hover:text-brand-700"
                        >
                          {brand.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <p className="mt-5 text-[11.5px] font-semibold uppercase tracking-wide text-ink-500">
                {premisesRowLabel[locale]}
              </p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {segmentsForArea(area).map((key) => (
                  <li key={key}>
                    <Link
                      href={href(locale, segments[key].route)}
                      className="inline-flex rounded-lg border border-brand-100 bg-brand-50/50 px-3 py-1.5 text-[12.5px] font-medium text-brand-800 transition hover:border-brand-300 hover:text-brand-900"
                    >
                      {segmentShortLabel[key][locale]}
                    </Link>
                  </li>
                ))}
              </ul>

              {area.showPrices ? <AreaPriceBlock locale={locale} /> : null}

              {/* Areas the neighbour list does not name — keeps rival coverage linked. */}
              <RelatedLinks
                heading={c.moreAreasTitle}
                description={c.moreAreasBody}
                links={moreAreasLinks(
                  area.slug,
                  locale,
                  nearby.map((item) => item.slug),
                )}
              />

              <SeeAlso locale={locale} links={hubLinks(locale, ["areas", "pricing", "faq"])} />

              {faqs.length ? (
                <>
                  <h2 className="mt-10 font-display text-xl font-bold text-ink-950">
                    {c.faqTitle}
                  </h2>
                  <FaqList items={faqs} />
                </>
              ) : null}
            </div>

            {/* ── Sidebar ─────────────────────────────────────────────── */}
            <aside className="flex flex-col gap-4">
              <div className="rounded-2xl border border-brand-600/20 bg-brand-50/50 p-5">
                <h2 className="font-display text-[15px] font-bold text-ink-950">
                  {c.ctaTitle}
                </h2>
                <p className="mt-2 text-[13px] leading-relaxed text-ink-700">
                  {c.ctaBody}
                </p>
                <Link
                  href={href(locale, "contact")}
                  className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-brand-700 px-4 py-2.5 text-[13px] font-semibold text-white transition hover:bg-brand-800"
                >
                  {c.ctaButton}
                  <ArrowRight aria-hidden className="size-3.5" />
                </Link>
                <p className="mt-3 inline-flex items-start gap-1.5 text-[11.5px] leading-relaxed text-ink-500">
                  <Clock aria-hidden className="mt-0.5 size-3 shrink-0" />
                  {c.freshness}
                </p>
              </div>

              <div className="rounded-2xl border border-border bg-white p-5">
                <h2 className="inline-flex items-center gap-2 font-display text-[15px] font-bold text-ink-950">
                  <MapPin aria-hidden className="size-4 text-brand-700" />
                  {c.nearbyTitle}
                </h2>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {nearby.map((item) => {
                    const itemBase = href(locale, "serviceAreas");
                    return (
                      <li key={item.slug}>
                        <Link
                          href={`${itemBase}/${item.slug}`}
                          className="inline-flex rounded-md bg-muted px-2 py-1 text-[12px] font-medium text-ink-600 transition hover:bg-brand-50 hover:text-brand-700"
                        >
                          {item.name[locale]}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
                <Link
                  href={base}
                  className="mt-3 inline-flex items-center gap-1 text-[12.5px] font-semibold text-brand-700 hover:underline"
                >
                  {c.browseAll}
                  <ArrowRight aria-hidden className="size-3" />
                </Link>
              </div>

              <div className="rounded-2xl border border-border bg-muted/40 p-5">
                <h2 className="inline-flex items-center gap-2 font-display text-[15px] font-bold text-ink-950">
                  <Wrench aria-hidden className="size-4 text-cyan-700" />
                  {services[0] ? services[0].name[locale] : ""}
                </h2>
                <ul className="mt-3 flex flex-col gap-2">
                  {services.slice(0, 4).map((service, index) => (
                    <li key={service.slug}>
                      <Link
                        href={href(locale, service.route)}
                        className="text-[12.5px] font-medium text-ink-600 transition hover:text-brand-700"
                      >
                        {anchorFor(
                          "service",
                          `${area.slug}:${service.route}`,
                          service.name[locale],
                          locale,
                          index,
                        )}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <GuideBand locale={locale} posts={areaGuides} heading={guidesHeading} description={guidesIntro} />

      <HomeCta locale={locale} />
    </>
  );
}

/** Used by generateMetadata — kept next to the component so the copy stays in sync. */
export const areaMetaCopy: Record<
  Locale,
  {
    title: (name: string, region: string) => string;
    description: (area: AreaContent) => string;
  }
> = {
  en: {
    title: (name, region) => `Air-Cond Service in ${name}, ${region}`,
    description: (area) => area.summary.en.slice(0, 158),
  },
  ms: {
    title: (name, region) => `Servis Aircond di ${name}, ${region}`,
    description: (area) => area.summary.ms.slice(0, 158),
  },
  zh: {
    title: (name, region) => `${name}空调服务 — ${region}`,
    description: (area) => area.summary.zh.slice(0, 158),
  },
};

export const areaRoutePrefix = routes.serviceAreas;
