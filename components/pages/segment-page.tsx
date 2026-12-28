import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, MapPin, ShieldCheck, X } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { SectionHeading } from "@/components/section-heading";
import { FaqList } from "@/components/faq-list";
import { HomeCta } from "@/components/sections/home-cta";
import { GuideLinks } from "@/components/sections/guide-links";
import { RelatedLinks } from "@/components/seo/related-links";
import { SeeAlso } from "@/components/seo/see-also";
import { hubLinks, otherPremisesLinks } from "@/lib/seo/related";
import { guidesForSegment } from "@/lib/content/guides";
import { JsonLd } from "@/components/json-ld";
import { Button } from "@/components/ui/button";
import { BulkQuoteForm } from "@/components/bulk/bulk-quote-form";
import { QuoteForm } from "@/components/quote-form";
import { segmentCopy, segments, type SegmentKey } from "@/lib/content/segments";
import { graph, getBreadcrumbSchema, getFaqSchema, getServiceSchema } from "@/lib/structured-data";
import { href } from "@/lib/i18n/routes";
import { dictionaries } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/config";
import { coverageGroups } from "@/lib/site";

const ui = {
  en: {
    parent: "Commercial servicing",
    coverage: "Service area",
    allAreas: "All service areas",
    figures: "Where the figures come from",
    otherPremises: "Other premises we service",
    otherPremisesBody:
      "The same written scope, priced around how each kind of building actually runs.",
  },
  ms: {
    parent: "Servis komersial",
    coverage: "Kawasan servis",
    allAreas: "Semua kawasan servis",
    figures: "Dari mana angka ini datang",
    otherPremises: "Premis lain yang kami servis",
    otherPremisesBody:
      "Skop bertulis yang sama, dihargakan mengikut cara setiap jenis bangunan beroperasi.",
  },
  zh: {
    parent: "商业服务",
    coverage: "服务范围",
    allAreas: "全部服务地区",
    figures: "数字从哪里来",
    otherPremises: "我们服务的其他场所",
    otherPremisesBody: "同样的书面工作范围，按每类建筑实际运作方式定价。",
  },
} as const;

const serviceTypes = {
  office: "Office aircond servicing",
  commercialBuilding: "Commercial building aircond servicing",
  condominium: "Condominium aircond maintenance",
  hotel: "Hotel aircond maintenance",
  restaurant: "Restaurant aircond servicing",
  shoppingMall: "Shopping mall aircond maintenance",
  retailShop: "Retail shop aircond servicing",
  factory: "Factory aircond maintenance",
  warehouse: "Warehouse aircond maintenance",
  school: "School aircond servicing",
  clinic: "Clinic aircond maintenance",
  propertyManagement: "Property management aircond services",
  facilityManagement: "Air-cond subcontracting for facility managers",
} as const;

/**
 * Pages whose own copy says the site is unlikely to reach the bulk ladder's
 * minimum of twenty units. They ask for a single quote instead of a bulk one.
 */
const SINGLE_UNIT_PAGES: ReadonlySet<SegmentKey> = new Set<SegmentKey>([
  "condominium",
  "retailShop",
  "warehouse",
  "clinic",
]);

function isSingleUnitPage(pageKey: SegmentKey): boolean {
  return SINGLE_UNIT_PAGES.has(pageKey);
}

export function SegmentPage({ locale, pageKey }: { locale: Locale; pageKey: SegmentKey }) {
  const c = segmentCopy[pageKey][locale];
  const t = dictionaries[locale];
  const u = ui[locale];
  const path = href(locale, segments[pageKey].route);
  const parentPath = href(locale, "commercial");

  // The bulk form starts at "20–49 units" and asks for a company name. That fits
  // a building or a volume account, and misfits a page whose own copy says a
  // small shop, a warehouse office or a clinic rarely gets near twenty units.
  const singleUnit = isSingleUnitPage(pageKey);

  const segmentGuides = guidesForSegment(pageKey, 3);
  const guidesHeading =
    locale === "en"
      ? "Guides for this kind of building"
      : locale === "ms"
        ? "Panduan untuk jenis bangunan ini"
        : "适合这类场所的指南";
  const guidesIntro =
    locale === "en"
      ? "How this sector's servicing actually runs — filters, contracts, and what a scope of work has to contain."
      : locale === "ms"
        ? "Bagaimana penyelenggaraan sektor ini sebenarnya berjalan — penapis, kontrak, dan apa yang mesti ada dalam skop kerja."
        : "这一类场所的保养实际怎么做 —— 滤网、合同，以及工作范围必须写清什么。";

  return (
    <>
      <JsonLd
        data={graph([
          getServiceSchema({
            locale,
            name: c.h1,
            description: c.description,
            path,
            serviceType: serviceTypes[pageKey],
          }),
          getFaqSchema(
            c.faqs.map((faq) => ({ question: faq.question, answer: faq.answer })),
            path,
          ),
          getBreadcrumbSchema([
            { name: t.a11y.home, path: href(locale, "home") },
            { name: t.nav.services, path: href(locale, "services") },
            { name: u.parent, path: parentPath },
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
          { name: u.parent, href: parentPath },
          { name: c.eyebrow },
        ]}
      >
        <div className="mt-6 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link href="#segment-quote">
              {c.bookCta}
              <ArrowRight className="size-4" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href={href(locale, "pricing")}>{c.quoteCta}</Link>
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
              {u.parent}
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

      <section className="border-y border-border bg-muted/30 py-12 sm:py-14 lg:py-16">
        <div className="container-page">
          <SectionHeading title={c.stockTitle} description={c.stockIntro} />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {c.stock.map((item) => (
              <div key={item.title} className="rounded-2xl border border-border bg-white p-5">
                <h3 className="font-display text-[14px] font-bold text-ink-950">{item.title}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-ink-600">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-14 lg:py-16">
        <div className="container-page">
          <SectionHeading title={c.workTitle} description={c.workIntro} />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {c.work.map((item, index) => (
              <div key={item.title} className="rounded-2xl border border-border bg-muted/20 p-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-700">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-2 font-display text-[14px] font-bold text-ink-950">{item.title}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-ink-600">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-muted/30 py-12 sm:py-14 lg:py-16">
        <div className="container-page grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <SectionHeading title={c.scopeTitle} description={c.scopeIntro} />
            <ul className="mt-6 space-y-2.5">
              {c.scope.map((item) => (
                <li key={item} className="flex gap-2.5 text-[13.5px] leading-relaxed text-ink-600">
                  <CheckCircle2 aria-hidden className="mt-0.5 size-4 shrink-0 text-brand-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-border bg-white p-5 sm:p-6">
            <h2 className="font-display text-base font-bold text-ink-950">{c.excludedTitle}</h2>
            <ul className="mt-3 space-y-2.5">
              {c.excluded.map((item) => (
                <li key={item} className="flex gap-2.5 text-[13px] leading-relaxed text-ink-600">
                  <X aria-hidden className="mt-0.5 size-4 shrink-0 text-ink-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-14 lg:py-16">
        <div className="container-page">
          <SectionHeading title={c.priceTitle} description={c.priceBody} />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {c.priceLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={href(locale, link.key)}
                  className="flex h-full flex-col rounded-2xl border border-border bg-muted/20 p-5 transition hover:border-brand-300 hover:bg-white"
                >
                  <span className="flex items-center justify-between gap-3 font-display text-[14px] font-bold text-ink-950">
                    {link.label}
                    <ArrowRight aria-hidden className="size-3.5 shrink-0 text-ink-400" />
                  </span>
                  <span className="mt-1.5 text-[13px] leading-relaxed text-ink-600">{link.body}</span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-10 rounded-2xl border border-border bg-muted/20 p-5 sm:p-6">
            <h2 className="font-display text-base font-bold text-ink-950">{c.rhythmTitle}</h2>
            <div className="mt-3 space-y-3">
              {c.rhythm.map((paragraph) => (
                <p key={paragraph.slice(0, 40)} className="text-[13.5px] leading-relaxed text-ink-600">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="segment-quote" className="border-y border-border bg-muted/30 py-12 sm:py-14 lg:py-16">
        <div className="container-page grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div>
            <SectionHeading title={c.quoteTitle} description={c.quoteBody} align="left" />
            <p className="mt-5 flex items-start gap-2.5 text-[13px] leading-relaxed text-ink-600">
              <ShieldCheck aria-hidden className="mt-0.5 size-4.5 shrink-0 text-brand-700" />
              {c.warranty}
            </p>
          </div>
          <div className="rounded-3xl border border-border bg-white p-5 shadow-soft sm:p-6">
            {singleUnit ? (
              <QuoteForm
                locale={locale}
                defaultService={
                  pageKey === "condominium" ? "maintenance-plan" : "normal-service"
                }
                defaultPropertyType={
                  pageKey === "condominium" ? "residential" : "commercial"
                }
              />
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

        <div className="container-page">
          <RelatedLinks
            heading={u.otherPremises}
            description={u.otherPremisesBody}
            links={otherPremisesLinks(pageKey, locale)}
          />

          <SeeAlso locale={locale} links={hubLinks(locale, ["services", "pricing", "faq"])} />

          <GuideLinks
            locale={locale}
            posts={segmentGuides}
            heading={guidesHeading}
            description={guidesIntro}
            className="mt-10"
          />
        </div>
      </section>

      <HomeCta locale={locale} />
    </>
  );
}
