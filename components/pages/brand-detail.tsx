import Link from "next/link";
import { ArrowRight, CheckCircle2, Cog, ListChecks, Package, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { JsonLd } from "@/components/json-ld";
import { FaqList } from "@/components/faq-list";
import { HomeCta } from "@/components/sections/home-cta";
import { GuideBand } from "@/components/sections/guide-links";
import { guidesForBrand } from "@/lib/content/guides";
import { pricingHighlights } from "@/lib/content/pricing";
import { brandAreaLinks, hubLinks } from "@/lib/seo/related";
import { brandErrorCodePage, brandErrorCodesHref } from "@/lib/content/brand-error-codes";
import {
  brandServiceCopy,
  brandServiceHref,
  brandServiceKeys,
  hasBrandServices,
} from "@/lib/content/brand-services";
import { areasForBrand, brandAreaHref } from "@/lib/content/brand-areas";
import { SeeAlso } from "@/components/seo/see-also";
import { dictionaries } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/config";
import { href } from "@/lib/i18n/routes";
import type { BrandContent } from "@/lib/content/types";
import {
  getBreadcrumbSchema,
  getFaqSchema,
  getServiceSchema,
  graph,
} from "@/lib/structured-data";

const copy = {
  en: {
    home: "Home",
    brands: "Brands",
    overviewTitle: "This brand in a Klang Valley home",
    faultsTitle: "What usually goes wrong first",
    installTitle: "What the installation has to get right",
    partsTitle: "Parts and how long a repair takes",
    priceTitle: "What work on this brand costs",
    priceNote:
      "Prices are the same for every brand we service. Access, unit type and condition are what change the figure, never the badge on the machine.",
    warranty: "One month workmanship warranty on every job.",
    faqTitle: "Questions about this brand",
    servicesTitle: "Services available for this brand",
    areasTitle: "Where we cover",
    browse: "All brands",
    ctaButton: "Get a quote for this brand",
    ctaTitle: "Tell us the model and the room",
    ctaBody:
      "Send the model on the indoor unit's nameplate, a photo of the outdoor unit and your postcode. You get availability and a starting price before anyone is dispatched.",
  },
  ms: {
    home: "Utama",
    brands: "Jenama",
    overviewTitle: "Jenama ini dalam rumah Lembah Klang",
    faultsTitle: "Apa yang biasanya rosak dahulu",
    installTitle: "Apa yang pemasangan mesti betulkan",
    partsTitle: "Alat ganti dan tempoh pembaikan",
    priceTitle: "Kos kerja pada jenama ini",
    priceNote:
      "Harga sama untuk setiap jenama yang kami servis. Akses, jenis unit dan keadaannya yang mengubah angka, bukan jenama pada mesin.",
    warranty: "Waranti kerja tangan satu bulan pada setiap kerja.",
    faqTitle: "Soalan tentang jenama ini",
    servicesTitle: "Perkhidmatan tersedia untuk jenama ini",
    areasTitle: "Kawasan liputan",
    browse: "Semua jenama",
    ctaButton: "Dapatkan sebut harga untuk jenama ini",
    ctaTitle: "Beritahu model dan biliknya",
    ctaBody:
      "Hantar model pada plat nama unit dalaman, gambar unit luar dan poskod anda. Anda dapat ketersediaan dan harga permulaan sebelum sesiapa dihantar.",
  },
  zh: {
    home: "首页",
    brands: "品牌",
    overviewTitle: "这个牌子在巴生谷住家里的样子",
    faultsTitle: "通常先坏什么",
    installTitle: "安装必须做对的地方",
    partsTitle: "零件与维修时长",
    priceTitle: "这个牌子的工程收费",
    priceNote:
      "我们服务的每个品牌价格一样。改变金额的是进出难度、机型与机器状况，不是机身上的牌子。",
    warranty: "每一项工程都包含一个月工艺保修。",
    faqTitle: "关于这个牌子的问题",
    servicesTitle: "适用于这个牌子的服务",
    areasTitle: "覆盖地区",
    browse: "所有品牌",
    ctaButton: "获取本品牌报价",
    ctaTitle: "告诉我们型号和房间",
    ctaBody:
      "把室内机铭牌上的型号、室外机照片和您的邮区发过来。在派人出发之前，您会先拿到可预约时段与起价。",
  },
} as const;

const serviceKeys = [
  "servicing",
  "chemicalWash",
  "chemicalOverhaul",
  "installation",
  "repair",
  "gasTopUp",
  "maintenance",
] as const;

export function BrandDetailPage({
  locale,
  brand,
  serviceNames,
}: {
  locale: Locale;
  brand: BrandContent;
  serviceNames: Record<string, string>;
}) {
  const t = dictionaries[locale];
  const c = copy[locale];

  const brandGuides = guidesForBrand(brand.slug, 2);
  const guidesHeading = locale === "en" ? "Read before you choose" : locale === "ms" ? "Baca sebelum anda memilih" : "选择之前先看";
  const guidesIntro = locale === "en" ? "What actually differs between brands after five years, and what the warranty covers when it does not." : locale === "ms" ? "Apa sebenarnya berbeza antara jenama selepas lima tahun, dan apa yang dilindungi waranti apabila ia gagal." : "五年之后各品牌到底差在哪里，出问题时保修到底覆盖什么。";
  const base = href(locale, "brands");
  const brandHref = `${base}/${brand.slug}`;
  const highlights = pricingHighlights.slice(0, 4);

  return (
    <>
      <JsonLd
        id="brand-schema"
        data={graph([
          getServiceSchema({
            locale,
            name: `${brand.name} air-cond servicing and installation`,
            description: brand.summary[locale],
            path: base,
            serviceType: "Air-cond servicing and installation",
            areas: ["Kuala Lumpur", "Selangor", "Putrajaya"],
          }),
          getFaqSchema(brand.faqs[locale], brandHref),
          getBreadcrumbSchema([
            { name: t.a11y.home, path: href(locale, "home") },
            { name: c.brands, path: base },
            { name: brand.name, path: brandHref },
          ]),
        ])}
      />

      <PageHeader
        eyebrow={`${c.brands} · ${brand.origin[locale]}`}
        title={brand.headline[locale]}
        description={brand.summary[locale]}
        homeLabel={t.a11y.home}
        breadcrumbLabel={t.a11y.breadcrumb}
        breadcrumbs={[
          { name: t.a11y.home, href: href(locale, "home") },
          { name: c.brands, href: base },
          { name: brand.name, href: brandHref },
        ]}
      />

      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-14">
            <div>
              <h2 className="font-display text-xl font-bold text-ink-950">{c.overviewTitle}</h2>
              <div className="mt-4 flex flex-col gap-3.5">
                {brand.overview[locale].map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 40)}
                    className="text-[14.5px] leading-relaxed text-ink-600"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <h2 className="mt-10 font-display text-xl font-bold text-ink-950">{c.faultsTitle}</h2>
              <div className="mt-4 flex flex-col gap-3">
                {brand.faults[locale].map((fault, index) => (
                  <div key={fault.title} className="rounded-xl border border-border bg-white p-4">
                    <h3 className="inline-flex items-start gap-2 font-display text-[15px] font-bold text-ink-950">
                      <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-md bg-brand-50 text-[11px] font-bold text-brand-700">
                        {index + 1}
                      </span>
                      {fault.title}
                    </h3>
                    <p className="mt-1.5 pl-7 text-[13.5px] leading-relaxed text-ink-600">
                      {fault.body}
                    </p>
                  </div>
                ))}
              </div>

              <h2 className="mt-10 font-display text-xl font-bold text-ink-950">
                {c.installTitle}
              </h2>
              <p className="mt-3 flex items-start gap-2 rounded-xl border border-border bg-muted/30 p-4 text-[13.5px] leading-relaxed text-ink-700">
                <Cog aria-hidden className="mt-0.5 size-4 shrink-0 text-brand-700" />
                {brand.installation[locale]}
              </p>

              <h2 className="mt-8 font-display text-xl font-bold text-ink-950">{c.partsTitle}</h2>
              <p className="mt-3 flex items-start gap-2 rounded-xl border border-border bg-muted/30 p-4 text-[13.5px] leading-relaxed text-ink-700">
                <Package aria-hidden className="mt-0.5 size-4 shrink-0 text-brand-700" />
                {brand.parts[locale]}
              </p>

              <h2 className="mt-10 font-display text-xl font-bold text-ink-950">{c.faqTitle}</h2>
              <FaqList items={brand.faqs[locale]} />

              {areasForBrand(brand.slug).length ? (
                <>
                  <h2 className="mt-10 font-display text-xl font-bold text-ink-950">
                    {locale === "zh"
                      ? "这个品牌在哪些区域"
                      : locale === "ms"
                        ? "Jenama ini di kawasan mana"
                        : "Where this brand is fitted"}
                  </h2>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {areasForBrand(brand.slug).map((area) => (
                      <li key={area.slug}>
                        <Link
                          href={brandAreaHref(locale, area.slug, brand.slug)}
                          className="inline-flex rounded-lg border border-border bg-white px-3 py-1.5 text-[12.5px] font-medium text-ink-700 transition hover:border-brand-200 hover:text-brand-700"
                        >
                          {area.name[locale]}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              ) : null}

              {hasBrandServices(brand.slug) ? (
                <>
              <h2 className="mt-10 font-display text-xl font-bold text-ink-950">
                {locale === "zh"
                  ? "按服务看这个品牌"
                  : locale === "ms"
                    ? "Perkhidmatan mengikut jenama"
                    : "This brand, service by service"}
              </h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {brandServiceKeys.map((key) => (
                  <li key={key}>
                    <Link
                      href={brandServiceHref(locale, brand.slug, key)}
                      className="inline-flex rounded-lg border border-border bg-white px-3 py-1.5 text-[12.5px] font-medium text-ink-700 transition hover:border-brand-200 hover:text-brand-700"
                    >
                      {brandServiceCopy(brand, key, locale).h1}
                    </Link>
                  </li>
                ))}
              </ul>
                </>
              ) : null}

              {brandErrorCodePage(brand.slug) ? (
                <Link
                  href={brandErrorCodesHref(locale, brand.slug)}
                  className="mt-8 flex items-start gap-3 rounded-xl border border-brand-600/20 bg-brand-50/40 p-4 transition hover:border-brand-400"
                >
                  <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-brand-700 text-white">
                    <ListChecks aria-hidden className="size-4" />
                  </span>
                  <span>
                    <span className="block font-display text-[14px] font-bold text-ink-950">
                      {locale === "zh"
                        ? `${brand.name} 故障码对照表`
                        : locale === "ms"
                          ? `Kod ralat ${brand.name}`
                          : `${brand.name} error codes`}
                    </span>
                    <span className="mt-0.5 block text-[12.5px] leading-relaxed text-ink-600">
                      {locale === "zh"
                        ? "厂方列表里的每一个码，加一句先查什么。"
                        : locale === "ms"
                          ? "Setiap kod dalam senarai pengeluar, dengan apa yang perlu diperiksa dahulu."
                          : "Every code in the manufacturer's list, with what to check first."}
                    </span>
                  </span>
                </Link>
              ) : null}

              <h2 className="mt-10 font-display text-xl font-bold text-ink-950">
                {c.servicesTitle}
              </h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {serviceKeys.map((key) => (
                  <li key={key}>
                    <Link
                      href={href(locale, key)}
                      className="inline-flex rounded-lg border border-border bg-white px-3 py-1.5 text-[12.5px] font-medium text-ink-700 transition hover:border-brand-200 hover:text-brand-700"
                    >
                      {serviceNames[key]}
                    </Link>
                  </li>
                ))}
              </ul>

              <h2 className="mt-10 font-display text-xl font-bold text-ink-950">{c.areasTitle}</h2>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {brandAreaLinks(brand.slug, locale, 12).map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex rounded-md border border-border px-2 py-1 text-[11.5px] text-ink-600 transition hover:border-brand-200 hover:text-brand-700"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href={href(locale, "serviceAreas")}
                    className="inline-flex items-center gap-1 rounded-md border border-brand-600/30 bg-brand-50 px-2 py-1 text-[11.5px] font-semibold text-brand-700"
                  >
                    {t.nav.areas}
                    <ArrowRight aria-hidden className="size-3" />
                  </Link>
                </li>
              </ul>

              <SeeAlso
                locale={locale}
                links={hubLinks(locale, ["brands", "services", "faq", "pricing"])}
              />
            </div>

            <aside className="flex flex-col gap-4">
              <div className="rounded-2xl border border-brand-600/20 bg-brand-50/50 p-5">
                <h2 className="font-display text-[15px] font-bold text-ink-950">{c.ctaTitle}</h2>
                <p className="mt-2 text-[13px] leading-relaxed text-ink-700">{c.ctaBody}</p>
                <Link
                  href={href(locale, "contact")}
                  className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-brand-700 px-4 py-2.5 text-[13px] font-semibold text-white transition hover:bg-brand-800"
                >
                  {c.ctaButton}
                  <ArrowRight aria-hidden className="size-3.5" />
                </Link>
                <p className="mt-3 inline-flex items-start gap-1.5 text-[11.5px] leading-relaxed text-ink-500">
                  <ShieldCheck aria-hidden className="mt-0.5 size-3 shrink-0" />
                  {c.warranty}
                </p>
              </div>

              <div className="rounded-2xl border border-border bg-white p-5">
                <h2 className="font-display text-[15px] font-bold text-ink-950">{c.priceTitle}</h2>
                <ul className="mt-3 flex flex-col gap-2">
                  {highlights.map((item) => (
                    <li
                      key={item.key}
                      className="flex items-start justify-between gap-3 border-b border-border pb-2 last:border-0 last:pb-0"
                    >
                      <span className="text-[12.5px] leading-snug text-ink-700">
                        {item.service[locale]}
                        <span className="mt-0.5 block text-[11px] text-ink-500">
                          {item.unit[locale]}
                        </span>
                      </span>
                      <span className="shrink-0 font-display text-[13px] font-bold text-brand-700">
                        {item.price}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-[11.5px] leading-relaxed text-ink-500">{c.priceNote}</p>
                <Link
                  href={href(locale, "pricing")}
                  className="mt-3 inline-flex items-center gap-1 text-[12px] font-semibold text-brand-700"
                >
                  {t.nav.pricing}
                  <ArrowRight aria-hidden className="size-3" />
                </Link>
              </div>

              <div className="rounded-2xl border border-border bg-white p-5">
                <h2 className="inline-flex items-center gap-2 font-display text-[15px] font-bold text-ink-950">
                  <CheckCircle2 aria-hidden className="size-4 text-brand-700" />
                  {c.browse}
                </h2>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  <li>
                    <Link
                      href={base}
                      className="inline-flex rounded-md border border-border px-2 py-1 text-[11.5px] text-ink-600 transition hover:border-brand-200 hover:text-brand-700"
                    >
                      {c.brands}
                    </Link>
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <GuideBand locale={locale} posts={brandGuides} heading={guidesHeading} description={guidesIntro} />

      <HomeCta locale={locale} />
    </>
  );
}
