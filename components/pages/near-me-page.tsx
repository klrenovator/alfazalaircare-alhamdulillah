import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { JsonLd } from "@/components/json-ld";
import { FaqList } from "@/components/faq-list";
import { HomeCta } from "@/components/sections/home-cta";
import { dictionaries } from "@/lib/i18n/dictionary";
import { href } from "@/lib/i18n/routes";
import type { Locale } from "@/lib/i18n/config";
import { siteConfig } from "@/lib/site";
import { groupedAreas } from "@/lib/content/areas";
import { nearMeCopy } from "@/lib/content/near-me";
import { getBreadcrumbSchema, getFaqSchema, getServiceSchema, graph } from "@/lib/structured-data";

/**
 * The coverage hub.
 *
 * `groupedAreas()` already sorts the published areas by state, then by
 * settlement tier — the same order the service-areas index uses — so this page
 * never keeps a second list that can drift from the first. Every link here is a
 * real area page with its own access rules and local faults.
 */
export function NearMePage({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  const c = nearMeCopy[locale];
  const path = href(locale, "nearMe");
  const areasBase = href(locale, "serviceAreas");
  const groups = groupedAreas();

  return (
    <>
      <JsonLd
        id="near-me-schema"
        data={graph([
          getServiceSchema({
            locale,
            name: c.h1,
            description: c.lead,
            path,
            serviceType:
              locale === "zh"
                ? "空调保养与维修"
                : locale === "ms"
                  ? "Servis dan pembaikan aircond"
                  : "Air-cond servicing and repair",
          }),
          getFaqSchema(c.faqs, path),
          getBreadcrumbSchema([
            { name: t.a11y.home, path: href(locale, "home") },
            { name: t.nav.areas, path: areasBase },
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
          { name: t.nav.areas, href: areasBase },
          { name: c.h1, href: path },
        ]}
      />

      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-[1.55fr_1fr] lg:gap-14">
            <div>
              <div className="flex flex-col gap-3.5">
                {c.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)} className="text-[14.5px] leading-relaxed text-ink-600">
                    {paragraph}
                  </p>
                ))}
              </div>

              <h2 className="mt-10 font-display text-xl font-bold text-ink-950">{c.checkTitle}</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-3">
                {c.check.map((item) => (
                  <li key={item.title} className="rounded-xl border border-border bg-muted/20 p-4">
                    <h3 className="font-display text-[13.5px] font-bold text-ink-950">{item.title}</h3>
                    <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink-600">{item.body}</p>
                  </li>
                ))}
              </ul>

              <h2 className="mt-10 font-display text-xl font-bold text-ink-950">{c.coverageTitle}</h2>
              <p className="mt-2 text-[13.5px] leading-relaxed text-ink-600">{c.coverageLead}</p>

              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                {groups.map((group) => (
                  <div key={group.region} className="rounded-2xl border border-border bg-white p-4">
                    <h3 className="inline-flex items-center gap-1.5 font-display text-[14px] font-bold text-ink-950">
                      <MapPin aria-hidden className="size-3.5 text-brand-700" />
                      {group.regionLabel[locale]}
                    </h3>
                    <ul className="mt-2.5 flex flex-wrap gap-x-2 gap-y-1.5">
                      {group.areas.map((area) => (
                        <li key={area.slug}>
                          <Link
                            href={`${areasBase}/${area.slug}`}
                            className="text-[12.5px] font-medium text-ink-600 underline-offset-2 transition hover:text-brand-800 hover:underline"
                          >
                            {area.name[locale]}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <Link
                href={areasBase}
                className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand-800 hover:underline"
              >
                {c.allAreas}
                <ArrowRight aria-hidden className="size-3.5" />
              </Link>

              <h2 className="mt-10 font-display text-xl font-bold text-ink-950">{c.faqTitle}</h2>
              <FaqList items={c.faqs} />
            </div>

            <aside className="flex flex-col gap-5">
              <div className="rounded-2xl border border-border bg-muted/30 p-5">
                <h2 className="font-display text-[15px] font-bold text-ink-950">{c.baseTitle}</h2>
                <p className="mt-2 text-[13px] leading-relaxed text-ink-600">{c.baseBody}</p>
                <p className="mt-2 text-[12.5px] font-medium text-ink-500">
                  {siteConfig.address.street}, {siteConfig.address.locality}
                </p>
              </div>

              <div className="rounded-2xl border border-border bg-white p-5">
                <h2 className="font-display text-[15px] font-bold text-ink-950">{c.prepTitle}</h2>
                <ul className="mt-3 flex flex-col gap-2">
                  {c.prep.map((item) => (
                    <li key={item.slice(0, 32)} className="flex items-start gap-2 text-[12.5px] leading-relaxed text-ink-600">
                      <ArrowRight aria-hidden className="mt-1 size-3.5 shrink-0 text-brand-600" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-border bg-white p-5">
                <ul className="flex flex-col gap-2.5">
                  <li>
                    <Link
                      href={`${href(locale, "blog")}/aircond-service-near-me-guide`}
                      className="inline-flex items-start gap-2 text-[13px] font-semibold text-brand-800 hover:underline"
                    >
                      <ArrowRight aria-hidden className="mt-1 size-3.5 shrink-0" />
                      {c.guideLink}
                    </Link>
                  </li>
                  <li>
                    <Link
                      href={href(locale, "pricing")}
                      className="inline-flex items-start gap-2 text-[13px] font-semibold text-brand-800 hover:underline"
                    >
                      <ArrowRight aria-hidden className="mt-1 size-3.5 shrink-0" />
                      {c.pricingLink}
                    </Link>
                  </li>
                  <li>
                    <Link
                      href={href(locale, "installByCapacity")}
                      className="inline-flex items-start gap-2 text-[13px] font-semibold text-brand-800 hover:underline"
                    >
                      <ArrowRight aria-hidden className="mt-1 size-3.5 shrink-0" />
                      {locale === "zh"
                        ? "按匹数的安装价格"
                        : locale === "ms"
                          ? "Harga pemasangan ikut kapasiti"
                          : "Installation price by capacity"}
                    </Link>
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <HomeCta locale={locale} />
    </>
  );
}
