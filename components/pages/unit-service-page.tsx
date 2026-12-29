import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Info, Mail, MapPin, Phone, ShieldCheck, X } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { SectionHeading } from "@/components/section-heading";
import { FaqList } from "@/components/faq-list";
import { HomeCta } from "@/components/sections/home-cta";
import { GuideBand } from "@/components/sections/guide-links";
import { guidesForUnit } from "@/lib/content/guides";
import { JsonLd } from "@/components/json-ld";
import { WhatsAppIcon } from "@/components/icons/whatsapp";
import { Button } from "@/components/ui/button";
import { type UnitSystemKey, unitSystemCopy, unitSystems } from "@/lib/content/unit-systems";
import { type UnitServiceKey, unitServiceMeta } from "@/lib/content/unit-services";
import { hpBandKeys, hpPageMeta } from "@/lib/content/hp-pages";
import { anchorIdForService } from "@/lib/content/hp-service-anchors";
import { unitServiceCopyTable } from "@/lib/content/unit-services-index";
import {
  categoryLabels,
  hasApprovedPrice,
  priceText,
  publicRows,
  unitTypeLabels,
  type PriceRow,
} from "@/lib/pricing";
import { graph, getBreadcrumbSchema, getFaqSchema, getServiceSchema } from "@/lib/structured-data";
import { href } from "@/lib/i18n/routes";
import { dictionaries } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/config";
import { coverageGroups, mailtoLink, whatsappLink } from "@/lib/site";

/**
 * A single service page for one equipment system — for example ceiling-cassette
 * chemical wash, or wall-mounted installation.
 *
 * Copy comes from `unit-service-<system>.ts`, written separately per system and
 * per language. Prices are read from the master list and filtered by the
 * system's own unit type, so a cassette page can never print a wall figure and
 * a wall page can never print a 4.0 HP band.
 */
export function UnitServicePage({
  locale,
  systemKey,
  serviceKey,
}: {
  locale: Locale;
  systemKey: UnitSystemKey;
  serviceKey: UnitServiceKey;
}) {
  const system = unitSystems[systemKey];
  const meta = unitServiceMeta[systemKey][serviceKey];
  const c = unitServiceCopyTable[systemKey][serviceKey][locale];
  const t = dictionaries[locale];
  const path = href(locale, meta.route);
  const hubPath = href(locale, system.route);
  const hubCopy = unitSystemCopy[systemKey][locale].eyebrow;

  /* Deep links into the capacity pages: the HP × service intent lives on an
     anchor inside the band page (S4-09), so the service page points at the
     anchor rather than at a page of its own. */
  const anchorId = anchorIdForService(serviceKey);
  const capacityAnchors = anchorId
    ? hpBandKeys
        .filter((key) => hpPageMeta[key].system === systemKey)
        .map((key) => ({
          label: hpPageMeta[key].bandId.replace(/-hp$/, " HP"),
          href: `${href(locale, hpPageMeta[key].route)}#${anchorId}`,
        }))
    : [];

  /* Three links, not two: the third slot is what lets a system page carry the
     comparison that decides the job as well as the two guides about it. */
  const unitGuides = guidesForUnit(systemKey, serviceKey, 3);
  const capacityHeading: Record<Locale, string> = {
    en: "By capacity",
    ms: "Mengikut kapasiti",
    zh: "按匹数",
  };
  const guidesHeading = locale === "en" ? "Guides for this system" : locale === "ms" ? "Panduan untuk sistem ini" : "适合这个机型的指南";
  const guidesIntro = locale === "en" ? "How this equipment is actually serviced, and the faults that turn up on it most often." : locale === "ms" ? "Bagaimana peralatan ini benar-benar diservis, dan kerosakan yang paling kerap berlaku padanya." : "这类设备实际怎么保养，以及最常出现的故障。";

  const bandOrder = (row: PriceRow) => {
    const numbers = (row.hp ?? "").match(/\d+(?:\.\d+)?/g);
    return numbers ? Number(numbers[0]) : 0;
  };

  const tables = meta.categories.map((category) => ({
    category,
    rows: publicRows
      .filter((row) => row.category === category && row.unitType === system.unitType && hasApprovedPrice(row))
      .sort((a, b) => bandOrder(a) - bandOrder(b)),
  }));

  const copy = {
    en: {
      breadcrumbServices: "Services",
      capacity: "Capacity",
      price: "Price",
      perUnit: "Per unit",
      coverage: "Where this is available",
      allAreas: "All service areas",
      warranty:
        "Every price is confirmed in writing before work starts, and workmanship is covered by a one-month warranty.",
      whatsapp: "WhatsApp",
      quotation: "Quotation",
    },
    ms: {
      breadcrumbServices: "Perkhidmatan",
      capacity: "Kapasiti",
      price: "Harga",
      perUnit: "Seunit",
      coverage: "Kawasan yang diliputi",
      allAreas: "Semua kawasan servis",
      warranty:
        "Setiap harga disahkan secara bertulis sebelum kerja bermula, dan mutu kerja dilindungi waranti sebulan.",
      whatsapp: "WhatsApp",
      quotation: "Sebut harga",
    },
    zh: {
      breadcrumbServices: "服务",
      capacity: "匹数",
      price: "价格",
      perUnit: "每台",
      coverage: "服务范围",
      allAreas: "全部服务地区",
      warranty: "动工前价格都会以书面确认，施工质量提供一个月保修。",
      whatsapp: "WhatsApp",
      quotation: "索取报价",
    },
  }[locale];

  return (
    <>
      <JsonLd
        data={graph([
          getServiceSchema({
            locale,
            name: c.h1,
            description: c.description,
            path,
            serviceType: `${unitTypeLabels[system.unitType][locale]} ${c.eyebrow}`,
          }),
          getFaqSchema(
            c.faqs.map((faq) => ({ question: faq.question, answer: faq.answer })),
            path,
          ),
          getBreadcrumbSchema([
            { name: "Home", path: href(locale, "home") },
            { name: copy.breadcrumbServices, path: href(locale, "services") },
            { name: hubCopy, path: hubPath },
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
          { name: c.navLabel, href: hubPath },
          { name: c.eyebrow },
        ]}
      >
        <div className="mt-6 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link href={href(locale, "contact")}>
              {c.bookCta}
              <ArrowRight className="size-4" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href={href(locale, "pricing")}>{copy.quotation}</Link>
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
              href={hubPath}
              className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-brand-800 transition hover:text-brand-900"
            >
              <ArrowLeft className="size-3.5" aria-hidden />
              {c.backToHub}
            </Link>
          </div>
          <aside className="rounded-2xl border border-border bg-muted/30 p-5">
            <h2 className="font-display text-base font-bold text-ink-950">{copy.coverage}</h2>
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
                <Link href={href(locale, "serviceAreas")}>{copy.allAreas}</Link>
              </Button>
            </div>
          </aside>
        </div>
      </section>

      <section id="prices" className="border-y border-border bg-muted/30 py-12 sm:py-14 lg:py-16">
        <div className="container-page">
          <SectionHeading title={c.priceTitle} description={c.priceNote} />
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {tables.map((table) => (
              <div key={table.category} className="overflow-hidden rounded-2xl border border-border bg-white">
                <div className="flex items-center justify-between gap-3 border-b border-border bg-ink-950 px-4 py-3">
                  <h3 className="font-display text-[13.5px] font-bold text-white">
                    {unitTypeLabels[system.unitType][locale]} ·{" "}
                    {categoryLabels[table.category]?.[locale] ?? table.category}
                  </h3>
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-white/60">
                    {copy.perUnit}
                  </span>
                </div>
                <table className="w-full text-left text-[13.5px]">
                  <thead>
                    <tr className="border-b border-border text-[11px] uppercase tracking-wide text-ink-500">
                      <th scope="col" className="px-4 py-2 font-semibold">{copy.capacity}</th>
                      <th scope="col" className="px-4 py-2 text-right font-semibold">{copy.price}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {table.rows.map((row) => (
                      <tr key={`${table.category}-${row.hp}-${row.priceFrom}`}>
                        <td className="px-4 py-2.5 text-ink-700">{row.hp} HP</td>
                        <td className="px-4 py-2.5 text-right font-semibold text-ink-950">
                          {priceText(row, locale)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))}
          </div>
          <p className="mt-5 flex items-start gap-2 text-[12.5px] leading-relaxed text-ink-500">
            <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
            {c.priceNote}
          </p>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-14 lg:py-16">
        <div className="container-page">
          <SectionHeading title={c.scopeTitle} description={c.scopeIntro} />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {c.scope.map((item) => (
              <div key={item.title} className="rounded-2xl border border-border bg-muted/20 p-5">
                <div className="flex items-start gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-brand-700" aria-hidden />
                  <h3 className="font-display text-[14px] font-bold leading-snug text-ink-950">{item.title}</h3>
                </div>
                <p className="mt-2 text-[13px] leading-relaxed text-ink-600">{item.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-5">
            <h3 className="font-display text-sm font-bold text-ink-950">{c.excludedTitle}</h3>
            <ul className="mt-3 space-y-2 text-[13px] leading-relaxed text-ink-700">
              {c.excluded.map((item) => (
                <li key={item} className="flex gap-2">
                  <X className="mt-0.5 size-4 shrink-0 text-amber-700" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-muted/30 py-12 sm:py-14 lg:py-16">
        <div className="container-page grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeading title={c.stepsTitle} />
            <ul className="mt-6 space-y-4">
              {c.steps.map((step) => (
                <li key={step.title} className="rounded-xl border border-border bg-white p-4">
                  <h3 className="font-display text-[13.5px] font-bold text-ink-950">{step.title}</h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-ink-600">{step.body}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading title={c.guidanceTitle} />
            <div className="mt-6 space-y-4 text-[14px] leading-relaxed text-ink-600">
              {c.guidance.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild>
                <Link href={whatsappLink(undefined, locale)}>
                  <WhatsAppIcon className="size-4" />
                  {copy.whatsapp}
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href={href(locale, "contact")}>
                  <Phone className="size-4" />
                  {c.quoteCta}
                </Link>
              </Button>
              <Button asChild variant="ghost">
                <a href={mailtoLink(t.email.quote, t.email.body)}>
                  <Mail aria-hidden className="size-4" />
                  {t.actions.email}
                </a>
              </Button>
            </div>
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
                    <ArrowRight className="size-3.5 shrink-0 text-ink-400" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
            {capacityAnchors.length ? (
              <div className="mt-5">
                <h3 className="text-[12.5px] font-semibold uppercase tracking-[0.12em] text-ink-500">
                  {capacityHeading[locale]}
                </h3>
                <ul className="mt-2.5 flex flex-wrap gap-2">
                  {capacityAnchors.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="inline-flex items-center gap-1 rounded-full border border-border bg-white px-3 py-1.5 text-[12.5px] font-semibold text-ink-700 transition hover:border-brand-300 hover:text-brand-800"
                      >
                        {link.label}
                        <ArrowRight className="size-3" aria-hidden />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            <div className="mt-5 flex items-start gap-2 rounded-xl border border-border bg-white p-4 text-[12.5px] leading-relaxed text-ink-600">
              <ShieldCheck className="mt-0.5 size-4 shrink-0 text-brand-700" aria-hidden />
              {copy.warranty}
            </div>
          </div>
        </div>
      </section>

      <GuideBand locale={locale} posts={unitGuides} heading={guidesHeading} description={guidesIntro} />

      <HomeCta locale={locale} />
    </>
  );
}
