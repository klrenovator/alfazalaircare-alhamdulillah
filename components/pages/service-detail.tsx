import Link from "next/link";
import {
  ArrowRight,
  CalendarClock,
  Check,
  ChevronRight,
  Info,
  Mail,
  Phone,
  Users,
  X,
} from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { FaqList } from "@/components/faq-list";
import { Illustration, serviceImageAlt, serviceImages } from "@/components/media/illustration";
import { HomeCta } from "@/components/sections/home-cta";
import { SameDayBlock } from "@/components/sections/same-day-block";
import { toolHref } from "@/lib/tools/registry";
import { segmentCopy, segmentKeys, segments } from "@/lib/content/segments";
import { guidesForService } from "@/lib/content/guides";
import { GuideLinks } from "@/components/sections/guide-links";
import { UnitServiceSelector } from "@/components/sections/unit-service-selector";
import { JsonLd } from "@/components/json-ld";
import { WhatsAppIcon } from "@/components/icons/whatsapp";
import { Button } from "@/components/ui/button";
import { problems, services } from "@/lib/content";
import {
  CONTACT_FOR_QUOTATION,
  categoryLabels,
  hasApprovedPrice,
  priceText,
  relocationQuotes,
  ringgit,
  spanText,
  rowsInCategory,
  unitGroups,
  unitTypeLabels,
} from "@/lib/pricing";
import { dictionaries } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/config";
import { href } from "@/lib/i18n/routes";
import type { ServiceContent } from "@/lib/content/types";
import { mailtoLink, publishedPhone, telLink, whatsappLink } from "@/lib/site";
import { RelatedLinks } from "@/components/seo/related-links";
import {
  installationVariantHref,
  installationVariants,
} from "@/lib/content/installation-variants";
import { SeeAlso } from "@/components/seo/see-also";
import { brandLinksForService, hubLinks, serviceAreaLinks } from "@/lib/seo/related";
import {
  faqPageSchema,
  getBreadcrumbSchema,
  getServiceSchema,
  graph,
} from "@/lib/structured-data";

/**
 * Which master price-list category each service page shows. Everything is read
 * from `lib/pricing`, so a service page and the pricing page cannot disagree.
 */
const priceCategoryByRoute: Record<string, string> = {
  installation: "New Installation",
  servicing: "Normal Servicing",
  chemicalWash: "Chemical Wash",
  chemicalOverhaul: "Chemical Overhaul",
  gasTopUp: "Gas & Troubleshooting",
  maintenance: "Maintenance Contracts",
};

const priceUi: Record<Locale, {
  title: string;
  body: string;
  unit: string;
  capacity: string;
  item: string;
  basis: string;
  price: string;
  seeAll: string;
  pendingNote: string;
  moveTitle: string;
  moveBody: string;
  moveDismantle: string;
  moveTransport: string;
  moveInstall: string;
  moveTotal: string;
}> = {
  en: {
    title: "Prices for this service",
    body: "Read from the same rate card as the pricing page and the booking calculator.",
    unit: "Unit",
    capacity: "Capacity",
    item: "Item",
    basis: "Basis",
    price: "Price",
    seeAll: "See the full price list",
    pendingNote: "Where the rate card has no approved figure, we ask for a quotation instead of showing one.",
    moveTitle: "Moving an existing unit instead",
    moveBody: "Dismantling at the old address, RM 50 transport, and a standard installation at the new address — each part priced by horsepower.",
    moveDismantle: "Dismantling",
    moveTransport: "Transport",
    moveInstall: "Installation",
    moveTotal: "Total",
  },
  ms: {
    title: "Harga untuk perkhidmatan ini",
    body: "Dibaca daripada kad kadar yang sama seperti halaman harga dan kalkulator tempahan.",
    unit: "Unit",
    capacity: "Kapasiti",
    item: "Item",
    basis: "Asas",
    price: "Harga",
    seeAll: "Lihat senarai harga penuh",
    pendingNote: "Jika kad kadar tiada angka yang diluluskan, kami meminta sebut harga dan bukan memaparkan angka.",
    moveTitle: "Jika memindahkan unit sedia ada",
    moveBody: "Penanggalan di alamat lama, pengangkutan RM 50, dan pemasangan standard di alamat baharu — setiap bahagian dinilai mengikut kuasa kuda.",
    moveDismantle: "Tanggal",
    moveTransport: "Angkut",
    moveInstall: "Pasang",
    moveTotal: "Jumlah",
  },
  zh: {
    title: "本项服务的价格",
    body: "与价格页及预约估算器读取同一份价目表。",
    unit: "机型",
    capacity: "匹数",
    item: "项目",
    basis: "计费方式",
    price: "价格",
    seeAll: "查看完整价目表",
    pendingNote: "价目表没有核准金额时，我们请您向我们索取报价，而不是硬给一个数字。",
    moveTitle: "若是移机",
    moveBody: "旧地址拆机、RM 50 运输费，以及新地址的标准安装 —— 每一项都按匹数计价。",
    moveDismantle: "拆机",
    moveTransport: "运输",
    moveInstall: "安装",
    moveTotal: "合计",
  },
};

/** The eight kinds of installation that are not a back-to-back job. */
const variantUi: Record<Locale, { title: string; body: string }> = {
  en: {
    title: "The installations that are not a back-to-back job",
    body: "Long pipe runs, high walls, condo ledges, shop-lot cassettes, second-hand units, replacements and relocations — each one priced from the same approved rows, with what it never covers said plainly. Concealed and ducted systems are not installations we take.",
  },
  ms: {
    title: "Pemasangan yang bukan kerja belakang-ke-belakang",
    body: "Larian paip panjang, dinding tinggi, birai kondo, kaset kedai, unit terpakai, penggantian dan pindah — semuanya dinilai daripada baris yang sama, dan apa yang tidak termasuk disebut terus. Sistem tersorok dan bersalur bukan pemasangan yang kami ambil.",
  },
  zh: {
    title: "不是背靠背装机的那些安装",
    body: "长管路、高楼外墙、公寓机位、店铺天花机、二手机组、换机和移机 —— 全部按同一份核准价目表计价，不包含的部分也直说。隐藏式与风管系统不是我们接的安装工程。",
  },
};

const ui = {
  en: {
    included: "What is included",
    excluded: "What is not included",
    howitworks: "How the job runs",
    bestFor: "Best for",
    interval: "Recommended interval",
    related: "Related problems",
    premisesTitle: "Air-cond servicing by premises type",
    premisesIntro:
      "The same approved prices, written around how each kind of building actually uses its air-conditioning.",
    relatedTitle: "Common problems this fixes",
    areasTitle: "Where we do this",
    areasBody:
      "The same team and the same written quote, whichever of these areas you are in.",
    brandsTitle: "Brands we service",
    brandsBody:
      "Wall-mounted, cassette and ceiling units from the makes below, all on the same written price.",
    faq: "Questions about this service",
    book: "Book this service",
    call: "Call us",
    otherServices: "Other services",
    priceNote:
      "Starting prices are shown on the price page. Your figure is confirmed in writing after an on-site check — nothing starts without your approval.",
    seePrice: "See the price list",
    steps: [
      "Message us with your area, unit type and a photo",
      "We confirm a slot and an arrival window",
      "On-site check, then a written fixed price",
      "Work completed, tested and cleaned up",
    ],
  },
  ms: {
    included: "Apa yang termasuk",
    excluded: "Apa yang tidak termasuk",
    howitworks: "Cara kerja dijalankan",
    bestFor: "Sesuai untuk",
    interval: "Selang masa disyorkan",
    relatedTitle: "Masalah biasa yang diselesaikan",
    areasTitle: "Di mana kami menyediakan perkhidmatan ini",
    areasBody:
      "Pasukan yang sama dan sebut harga bertulis yang sama, di mana-mana kawasan ini.",
    brandsTitle: "Jenama yang kami servis",
    brandsBody:
      "Unit dinding, cassette dan siling daripada jenama di bawah, semuanya pada harga bertulis yang sama.",
    related: "Masalah berkaitan",
    premisesTitle: "Servis aircond mengikut jenis premis",
    premisesIntro:
      "Harga yang sama, ditulis mengikut cara setiap jenis bangunan menggunakan penghawa dinginnya.",
    faq: "Soalan tentang perkhidmatan ini",
    book: "Tempah perkhidmatan ini",
    call: "Hubungi kami",
    otherServices: "Perkhidmatan lain",
    priceNote:
      "Harga permulaan dipaparkan di halaman harga. Angka anda disahkan secara bertulis selepas pemeriksaan di lokasi — tiada kerja bermula tanpa kelulusan anda.",
    seePrice: "Lihat senarai harga",
    steps: [
      "Hantar mesej dengan kawasan, jenis unit dan gambar",
      "Kami sahkan slot dan tetingkap ketibaan",
      "Pemeriksaan di lokasi, kemudian harga tetap bertulis",
      "Kerja diselesaikan, diuji dan dibersihkan",
    ],
  },
  zh: {
    included: "包含内容",
    excluded: "不包含内容",
    howitworks: "施工流程",
    bestFor: "适合",
    interval: "建议周期",
    related: "相关故障",
    premisesTitle: "按场所类型查看空调保养",
    premisesIntro:
      "同一份已核准价格，按每种建筑实际使用空调的方式来写。",
    relatedTitle: "这项服务能解决哪些故障",
    areasTitle: "我们提供此服务的地区",
    areasBody: "无论在以上哪个地区，都是同一支团队，同样是先书面报价。",
    brandsTitle: "我们服务的品牌",
    brandsBody: "以下品牌的壁挂机、卡式机与天花机，都采用同一份书面价格。",
    faq: "关于本服务的问题",
    book: "预约此服务",
    call: "致电我们",
    otherServices: "其他服务",
    priceNote:
      "起价列在价格页。现场检查后，我们会以书面确认您的实际金额 —— 未经您同意，工程不会开始。",
    seePrice: "查看价目表",
    steps: [
      "传讯告知地区、机型并附上照片",
      "我们确认时段与到达时间",
      "现场检查后给出书面固定价格",
      "完成施工、测试并清理现场",
    ],
  },
};

export function ServiceDetailPage({
  locale,
  service,
}: {
  locale: Locale;
  service: ServiceContent;
}) {
  const t = dictionaries[locale];
  const p = priceUi[locale];
  const priceCategory = priceCategoryByRoute[service.route];
  const unitPriceGroups = priceCategory ? unitGroups(priceCategory) : [];
  const itemPriceRows =
    priceCategory && unitPriceGroups.length === 0 ? rowsInCategory(priceCategory) : [];
  const u = ui[locale];
  const path = href(locale, service.route);

  const relatedProblems = problems
    .filter((problem) => problem.primaryService === service.route)
    .slice(0, 4);

  // The guides that name this service, closest match first. Derived from each
  // post's own `related.services`, so a new post appears here with no edit.
  const serviceGuides = guidesForService(service.route);
  const guidesHeading =
    locale === "en"
      ? "Guides for this service"
      : locale === "ms"
        ? "Panduan untuk perkhidmatan ini"
        : "关于这项服务的指南";
  const guidesIntro =
    locale === "en"
      ? "What the visit covers, what each fault means, and where the price comes from — written before you book, not after."
      : locale === "ms"
        ? "Apa yang diliputi lawatan, apa maksud setiap kerosakan, dan dari mana harga itu datang — ditulis sebelum anda menempah, bukan selepas."
        : "上门包含什么、每种故障意味着什么、价格从何而来 —— 写在下单之前，而不是之后。";

  const otherServices = services.filter((item) => item.route !== service.route).slice(0, 5);

  // Servicing and chemical-wash have a wall page and a cassette page each; the
  // generic page links to both so nobody reads the wrong system's prices.
  const systemSelectorService =
    service.route === "servicing"
      ? "basic"
      : service.route === "chemicalWash"
        ? "wash"
        : service.route === "chemicalOverhaul"
          ? "overhaul"
          : service.route === "installation"
            ? "install"
            : undefined;

  return (
    <>
      <JsonLd
        id="service-schema"
        data={graph([
          getServiceSchema({
            locale,
            name: service.name[locale],
            description: service.summary[locale],
            path,
            serviceType: service.name[locale],
          }),
          faqPageSchema(service.faqs[locale], path),
          getBreadcrumbSchema([
            { name: t.nav.home, path: href(locale, "home") },
            { name: t.nav.services, path: href(locale, "services") },
            { name: service.name[locale], path },
          ]),
        ])}
      />

      <PageHeader
        eyebrow={service.shortName[locale]}
        title={service.headline[locale]}
        description={service.summary[locale]}
        homeLabel={t.a11y.home}
        breadcrumbLabel={t.a11y.breadcrumb}
        breadcrumbs={[
          { name: t.a11y.home, href: href(locale, "home") },
          { name: t.nav.services, href: href(locale, "services") },
          { name: service.name[locale] },
        ]}
      >
        <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
          <Button asChild variant="light" size="lg">
            <a
              href={whatsappLink(`${t.whatsapp.service} ${service.name[locale]}.`, locale)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon className="size-4 text-[#1faa53]" />
              {u.book}
            </a>
          </Button>
          <Button asChild variant="outline-light" size="lg">
            <a href={telLink(locale)}>
              <Phone aria-hidden />
              {publishedPhone || t.nav.contact}
            </a>
          </Button>
          <a
            href={mailtoLink(`${service.name[locale]}: ${t.email.service}`, t.email.body)}
            className="inline-flex h-11 items-center gap-1.5 px-1 text-[13px] font-semibold text-white/80 underline decoration-white/30 underline-offset-4 transition hover:text-white hover:decoration-white"
          >
            <Mail aria-hidden className="size-4" />
            {t.header.emailUs}
          </a>
        </div>
      </PageHeader>

      <section className="bg-white py-12 sm:py-14 lg:py-16">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_20rem] lg:gap-14">
          <div className="min-w-0">
            {/* Hero illustration for this service — illustrative, not documentary. */}
            <Illustration
              src={serviceImages[service.route] ?? serviceImages.servicing}
              alt={serviceImageAlt[service.route]?.[locale] ?? service.name[locale]}
              locale={locale}
              ratio="16/9"
              className="mb-7 border border-border"
              sizes="(max-width: 1024px) 100vw, 720px"
            />

            {/* Body copy */}
            <div className="space-y-4">
              {service.description[locale].map((paragraph) => (
                <p key={paragraph.slice(0, 40)} className="text-[15px] leading-[1.75] text-ink-700">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Includes / excludes */}
            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-cyan-700/20 bg-cyan-500/[0.05] p-5">
                <h2 className="inline-flex items-center gap-2 font-display text-[15px] font-bold text-ink-950">
                  <Check aria-hidden className="size-4 text-cyan-700" />
                  {u.included}
                </h2>
                <ul className="mt-3 space-y-2">
                  {service.includes[locale].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-[13px] leading-relaxed text-ink-700">
                      <Check aria-hidden className="mt-0.5 size-3.5 shrink-0 text-cyan-700" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-border bg-muted/40 p-5">
                <h2 className="inline-flex items-center gap-2 font-display text-[15px] font-bold text-ink-950">
                  <X aria-hidden className="size-4 text-ink-400" />
                  {u.excluded}
                </h2>
                <ul className="mt-3 space-y-2">
                  {service.excludes[locale].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-[13px] leading-relaxed text-ink-600">
                      <X aria-hidden className="mt-0.5 size-3.5 shrink-0 text-ink-300" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Process */}
            <div className="mt-9">
              <h2 className="font-display text-xl font-bold text-ink-950">{u.howitworks}</h2>
              <ol className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {u.steps.map((step, index) => (
                  <li
                    key={step}
                    className="flex items-start gap-3 rounded-xl border border-border bg-white p-4"
                  >
                    <span aria-hidden="true" className="inline-flex size-6 shrink-0 items-center justify-center rounded-md bg-brand-600 text-[11.5px] font-bold text-white">
                      {index + 1}
                    </span>
                    <span className="text-[13px] leading-relaxed text-ink-700">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Prices for this service — straight from the master list */}
            {priceCategory && (unitPriceGroups.length > 0 || itemPriceRows.length > 0) ? (
              <div className="mt-9">
                <h2 className="font-display text-xl font-bold text-ink-950">{p.title}</h2>
                <p className="mt-1.5 text-[13px] leading-relaxed text-ink-600">{p.body}</p>
                <div className="mt-4 overflow-hidden rounded-2xl border border-border bg-white shadow-soft">
                  <table className="w-full border-collapse text-left">
                    <caption className="sr-only">{categoryLabels[priceCategory][locale]}</caption>
                    <thead>
                      <tr className="bg-ink-950 text-white">
                        <th scope="col" className="px-4 py-2.5 text-[12px] font-semibold">
                          {unitPriceGroups.length > 0 ? p.unit : p.item}
                        </th>
                        <th scope="col" className="px-4 py-2.5 text-[12px] font-semibold">
                          {unitPriceGroups.length > 0 ? p.capacity : p.basis}
                        </th>
                        <th scope="col" className="px-4 py-2.5 text-right text-[12px] font-semibold">
                          {p.price}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {unitPriceGroups.map((group) => (
                        <tr key={group.unitType} className="border-t border-border">
                          <th scope="row" className="px-4 py-2 text-[12.5px] font-medium text-ink-700">
                            {unitTypeLabels[group.unitType][locale]}
                          </th>
                          <td className="px-4 py-2 text-[12px] text-ink-600">
                            {group.rows.map((row) => row.hp).join(" · ")} HP
                          </td>
                          <td className="px-4 py-2 text-right font-display text-[12.5px] font-bold text-ink-950">
                            {group.rows.map((row) => priceText(row, locale)).join(" · ")}
                          </td>
                        </tr>
                      ))}
                      {itemPriceRows.map((row) => (
                        <tr key={row.service} className="border-t border-border">
                          <th scope="row" className="px-4 py-2 text-[12.5px] font-medium text-ink-700">
                            {row.service}
                          </th>
                          <td className="px-4 py-2 text-[12px] text-ink-500">{row.unit}</td>
                          <td
                            className={`px-4 py-2 text-right text-[12.5px] ${
                              hasApprovedPrice(row)
                                ? "font-display font-bold text-ink-950"
                                : "italic text-ink-500"
                            }`}
                          >
                            {hasApprovedPrice(row) ? priceText(row, locale) : CONTACT_FOR_QUOTATION[locale]}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1">
                  <Link
                    href={href(locale, "pricing")}
                    className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-brand-700 hover:underline"
                  >
                    {p.seeAll}
                    <ArrowRight aria-hidden className="size-3" />
                  </Link>
                  <span className="text-[11.5px] text-ink-500">{p.pendingNote}</span>
                </div>
              </div>
            ) : null}

            {/* Relocation — the same components, for a customer moving a unit */}
            {service.route === "installation" ? (
              <div className="mt-9">
                <h2 className="font-display text-xl font-bold text-ink-950">{p.moveTitle}</h2>
                <p className="mt-1.5 text-[13px] leading-relaxed text-ink-600">{p.moveBody}</p>
                <div className="mt-4 overflow-x-auto rounded-2xl border border-border bg-white shadow-soft">
                  <table className="w-full border-collapse text-left">
                    <thead>
                      <tr className="bg-ink-950 text-white">
                        <th scope="col" className="px-4 py-2.5 text-[12px] font-semibold">{p.unit}</th>
                        <th scope="col" className="px-4 py-2.5 text-[12px] font-semibold">{p.capacity}</th>
                        <th scope="col" className="px-4 py-2.5 text-right text-[12px] font-semibold">{p.moveDismantle}</th>
                        <th scope="col" className="px-4 py-2.5 text-right text-[12px] font-semibold">{p.moveTransport}</th>
                        <th scope="col" className="px-4 py-2.5 text-right text-[12px] font-semibold">{p.moveInstall}</th>
                        <th scope="col" className="px-4 py-2.5 text-right text-[12px] font-semibold">{p.moveTotal}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {relocationQuotes().map((quote) => (
                        <tr key={`${quote.unitType}-${quote.hp}`} className="border-t border-border">
                          <th scope="row" className="px-4 py-2 text-[12.5px] font-medium text-ink-700">
                            {unitTypeLabels[quote.unitType][locale]}
                          </th>
                          <td className="px-4 py-2 text-[12px] text-ink-600">{quote.hp} HP</td>
                          <td className="px-4 py-2 text-right text-[12px] text-ink-700">
                            {quote.dismantling ? priceText(quote.dismantling, locale) : "—"}
                          </td>
                          <td className="px-4 py-2 text-right text-[12px] text-ink-700">{ringgit(quote.transport)}</td>
                          <td className="px-4 py-2 text-right text-[12px] text-ink-700">
                            {spanText(quote.installations.map((row) => row.priceFrom))}
                          </td>
                          <td
                            className={`px-4 py-2 text-right text-[12.5px] ${
                              quote.complete ? "font-display font-bold text-ink-950" : "italic text-ink-500"
                            }`}
                          >
                            {quote.complete
                              ? spanText([quote.totalMin, quote.totalMax])
                              : CONTACT_FOR_QUOTATION[locale]}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : null}

            {/* Related problems */}
            {relatedProblems.length > 0 ? (
              <div className="mt-9">
                <h2 className="font-display text-xl font-bold text-ink-950">{u.relatedTitle}</h2>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {relatedProblems.map((problem) => (
                    <li key={problem.slug}>
                      <Link
                        href={href(locale, problem.route)}
                        className="group flex items-center justify-between gap-2 rounded-xl border border-border bg-white px-4 py-3 transition hover:border-brand-200 hover:shadow-soft"
                      >
                        <span className="text-[13px] font-semibold text-ink-800">
                          {problem.name[locale]}
                        </span>
                        <ArrowRight
                          aria-hidden
                          className="size-3.5 shrink-0 text-ink-300 transition group-hover:translate-x-0.5 group-hover:text-brand-700"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {/* Installation variants — the long tail under this one page. */}
            {service.route === "installation" ? (
              <RelatedLinks
                heading={variantUi[locale].title}
                description={variantUi[locale].body}
                links={installationVariants.map((variant) => ({
                  href: installationVariantHref(locale, variant.slug),
                  label: variant.name[locale],
                }))}
              />
            ) : null}

            {/* Areas — the reverse of the link every area page already sends here. */}
            <RelatedLinks
              heading={u.areasTitle}
              description={u.areasBody}
              links={serviceAreaLinks(service.slug, locale)}
            />

            {/* Brands — the pages that answer "do you handle mine?". */}
            <RelatedLinks
              heading={u.brandsTitle}
              description={u.brandsBody}
              links={brandLinksForService(service.slug, locale)}
            />

            <SeeAlso
              locale={locale}
              links={[
                ...hubLinks(locale, ["services", "brands", "faq", "pricing"]),
                ...(service.route === "gasTopUp"
                  ? [
                      {
                        href: toolHref(locale, "aircon-gas-top-up-estimator"),
                        label:
                          locale === "zh"
                            ? "先算加冷媒要多少钱"
                            : locale === "ms"
                              ? "Kira kos tambah gas dahulu"
                              : "Estimate the gas top-up first",
                      },
                    ]
                  : []),
                ...(service.route === "installation"
                  ? [
                      {
                        href: toolHref(locale, "multi-room-aircon-planner"),
                        label:
                          locale === "zh"
                            ? "多房间安装规划器"
                            : locale === "ms"
                              ? "Perancang pemasangan berbilang bilik"
                              : "Plan a multi-room installation",
                      },
                      {
                        href: href(locale, "installByCapacity"),
                        label:
                          locale === "zh"
                            ? "安装价格：按匹数逐个区间"
                            : locale === "ms"
                              ? "Harga pemasangan mengikut kapasiti"
                              : "Installation price by capacity",
                      },
                    ]
                  : []),
              ]}
            />

            <GuideLinks
              locale={locale}
              posts={serviceGuides}
              heading={guidesHeading}
              description={guidesIntro}
            />

            {/* FAQ */}
            <div className="mt-9">
              <h2 className="font-display text-xl font-bold text-ink-950">{u.faq}</h2>
              <FaqList items={service.faqs[locale]} />
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-border bg-white p-5 shadow-soft">
              <h2 className="font-display text-[15px] font-bold text-ink-950">{u.book}</h2>
              <div className="mt-3 space-y-2">
                <Button asChild variant="whatsapp" size="lg" className="w-full">
                  <a
                    href={whatsappLink(`${t.whatsapp.service} ${service.name[locale]}. ${t.header.hours}`, locale)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <WhatsAppIcon className="size-4" />
                    {t.actions.whatsapp}
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg" className="w-full">
                  <a href={telLink(locale)}>
                    <Phone aria-hidden />
                    {publishedPhone || t.nav.contact}
                  </a>
                </Button>
                <Button asChild variant="ghost" size="lg" className="w-full">
                  <a
                    href={mailtoLink(`${service.name[locale]}: ${t.email.service}`, t.email.body)}
                  >
                    <Mail aria-hidden />
                    {t.actions.email}
                  </a>
                </Button>
              </div>
              <p className="mt-3 flex items-start gap-1.5 text-[11.5px] leading-relaxed text-ink-500">
                <Info aria-hidden className="mt-0.5 size-3.5 shrink-0 text-brand-600" />
                {u.priceNote}
              </p>
              <Link
                href={href(locale, "pricing")}
                className="mt-2 inline-flex items-center gap-1 text-[12.5px] font-semibold text-brand-700 hover:underline"
              >
                {u.seePrice}
                <ArrowRight aria-hidden className="size-3" />
              </Link>
            </div>

            <div className="rounded-2xl border border-border bg-muted/50 p-5">
              <dl className="space-y-3 text-[12.5px]">
                <div>
                  <dt className="inline-flex items-center gap-1.5 font-semibold text-ink-500">
                    <Users aria-hidden className="size-3.5" />
                    {u.bestFor}
                  </dt>
                  <dd className="mt-1 leading-relaxed text-ink-700">{service.bestFor[locale]}</dd>
                </div>
                <div>
                  <dt className="inline-flex items-center gap-1.5 font-semibold text-ink-500">
                    <CalendarClock aria-hidden className="size-3.5" />
                    {u.interval}
                  </dt>
                  <dd className="mt-1 leading-relaxed text-ink-700">
                    {service.recommendedInterval[locale]}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="rounded-2xl border border-border bg-white p-5">
              <h2 className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-500">
                {u.otherServices}
              </h2>
              <ul className="mt-3 space-y-1.5">
                {otherServices.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={href(locale, item.route)}
                      className="group inline-flex items-center gap-1 text-[13px] text-ink-700 transition hover:text-brand-700"
                    >
                      <ChevronRight
                        aria-hidden
                        className="size-3 text-ink-300 transition group-hover:text-brand-700"
                      />
                      {item.name[locale]}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {systemSelectorService ? <UnitServiceSelector locale={locale} only={systemSelectorService} /> : null}

      {service.route === "commercial" ? (
        <section className="border-t border-border bg-muted/30 py-12 sm:py-14 lg:py-16">
          <div className="container-page">
            <h2 className="font-display text-xl font-bold text-ink-950">{u.premisesTitle}</h2>
            <p className="mt-2 max-w-2xl text-[13.5px] leading-relaxed text-ink-600">
              {u.premisesIntro}
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {segmentKeys.map((key) => (
                <li key={key}>
                  <Link
                    href={href(locale, segments[key].route)}
                    className="group flex h-full items-center justify-between gap-3 rounded-xl border border-border bg-white px-4 py-3 text-[13.5px] font-semibold text-ink-800 transition hover:border-brand-300 hover:text-brand-800"
                  >
                    {segmentCopy[key][locale].eyebrow}
                    <ArrowRight
                      aria-hidden
                      className="size-3.5 shrink-0 text-ink-400 transition group-hover:translate-x-0.5"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {service.route === "installation" ? <SameDayBlock locale={locale} /> : null}

      <HomeCta locale={locale} />
    </>
  );
}
