import Link from "next/link";
import { ArrowRight, Check, MapPin, X } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { SectionHeading } from "@/components/section-heading";
import { FaqList } from "@/components/faq-list";
import { HomeCta } from "@/components/sections/home-cta";
import { JsonLd } from "@/components/json-ld";
import { Button } from "@/components/ui/button";
import { AllInEstimator } from "@/components/bulk/all-in-estimator";
import { BulkQuoteForm } from "@/components/bulk/bulk-quote-form";
import {
  bulkInstallCopy,
  bulkInstallMeta,
  type BulkInstallSystem,
} from "@/lib/content/bulk-installation";
import { maintenancePackages } from "@/lib/pricing/maintenance";
import { graph, getBreadcrumbSchema, getFaqSchema, getServiceSchema } from "@/lib/structured-data";
import { href, type RouteKey } from "@/lib/i18n/routes";
import { dictionaries } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/config";
import { coverageGroups } from "@/lib/site";

/**
 * Bulk installation pages: the hub (both systems) and one page per system.
 *
 * They exist because the selling point — five units take 5%, a hundred take 25%,
 * on the installation charge only — was on the pricing page and the per-HP pages
 * and nowhere a building could find it as a page of its own.
 */
export function BulkInstallationPage({
  locale,
  pageKey,
}: {
  locale: Locale;
  pageKey: BulkInstallSystem;
}) {
  const t = dictionaries[locale];
  const c = bulkInstallCopy(pageKey, locale);
  const meta = bulkInstallMeta[pageKey];
  const path = href(locale, meta.route);

  const ui = {
    en: {
      coverage: "Service area",
      allAreas: "All service areas",
      quote: "Request a quotation",
      bulkServicing: "Bulk servicing",
      pricing: "Full price list",
      installation: "Installation service",
      quoteSection: "Send the unit count and the site",
      quoteBody:
        "Tell us how many units, which types, the capacities and the address. You get the matching rows in writing and a visit window.",
      parent: "Bulk servicing",
      otherSystem:
        pageKey === "wall" ? "Ceiling cassette bulk installation" : "Wall-mounted bulk installation",
    },
    ms: {
      coverage: "Kawasan servis",
      allAreas: "Semua kawasan servis",
      quote: "Minta sebut harga",
      bulkServicing: "Servis pukal",
      pricing: "Senarai harga penuh",
      installation: "Perkhidmatan pemasangan",
      quoteSection: "Beritahu bilangan unit dan tapak",
      quoteBody:
        "Beritahu berapa unit, jenis, kapasiti dan alamat. Anda mendapat baris yang sepadan secara bertulis dan tetingkap lawatan.",
      parent: "Servis pukal",
      otherSystem:
        pageKey === "wall" ? "Pemasangan pukal cassette siling" : "Pemasangan pukal unit dinding",
    },
    zh: {
      coverage: "服务范围",
      allAreas: "全部服务地区",
      quote: "索取报价",
      bulkServicing: "批量保养",
      pricing: "完整价目表",
      installation: "安装服务",
      quoteSection: "告诉我们台数与现场",
      quoteBody: "告诉我们多少台、什么机型、匹数和地址。你会收到书面的相符价格行与上门时段。",
      parent: "批量保养",
      otherSystem: pageKey === "wall" ? "天花机批量安装" : "壁挂机批量安装",
    },
  }[locale];

  const otherRoute: RouteKey =
    pageKey === "wall"
      ? "bulkInstallCassette"
      : pageKey === "cassette"
        ? "bulkInstallWall"
        : "bulkInstallation";

  return (
    <>
      <JsonLd
        data={graph([
          getServiceSchema({
            locale,
            name: c.title,
            description: c.description,
            path,
            serviceType: "Aircond installation",
          }),
          getFaqSchema(c.faqs, path),
          getBreadcrumbSchema([
            { name: t.a11y.home, path: href(locale, "home") },
            { name: t.nav.services, path: href(locale, "services") },
            { name: ui.parent, path: href(locale, "bulkServicing") },
            { name: c.title, path },
          ]),
        ])}
      />

      <PageHeader
        eyebrow={c.eyebrow}
        title={c.title}
        description={c.description}
        homeLabel={t.a11y.home}
        breadcrumbLabel={t.a11y.breadcrumb}
        breadcrumbs={[
          { name: t.a11y.home, href: href(locale, "home") },
          { name: t.nav.services, href: href(locale, "services") },
          { name: ui.parent, href: href(locale, "bulkServicing") },
          { name: c.eyebrow },
        ]}
      >
        <div className="mt-6 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link href="#bulk-quote">
              {c.heroPrimary}
              <ArrowRight className="size-4" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="#install-estimator">{c.heroSecondary}</Link>
          </Button>
        </div>
        <ul className="mt-6 grid gap-2 text-[13px] text-white/70 sm:grid-cols-2">
          {c.heroFacts.map((fact) => (
            <li key={fact} className="flex items-start gap-2">
              <Check aria-hidden className="mt-0.5 size-3.5 shrink-0 text-brand-300" />
              {fact}
            </li>
          ))}
        </ul>
      </PageHeader>

      {/* Rates + ladder */}
      <section className="bg-white py-12 sm:py-14 lg:py-16">
        <div className="container-page grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <SectionHeading title={c.ratesTitle} description={c.ratesBody} />
            <div className="mt-6 overflow-x-auto rounded-2xl border border-border">
              <table className="w-full min-w-[30rem] border-collapse text-left text-[13.5px]">
                <caption className="sr-only">{c.ratesTitle}</caption>
                <thead className="bg-ink-950 text-white">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      {c.ratesHead.work}
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      {c.ratesHead.applies}
                    </th>
                    <th scope="col" className="px-4 py-3 text-right font-semibold">
                      {c.ratesHead.price}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {c.ratesRows.map((row) => (
                    <tr key={`${row.applies}-${row.price}`}>
                      <th scope="row" className="px-4 py-2.5 text-left font-semibold text-ink-950">
                        {row.work}
                      </th>
                      <td className="px-4 py-2.5 text-ink-700">{row.applies}</td>
                      <td className="px-4 py-2.5 text-right font-semibold tabular-nums text-ink-950">
                        {row.price}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6 rounded-2xl border border-brand-600/20 bg-brand-50/40 p-5">
              <h3 className="font-display text-[15px] font-bold text-ink-950">
                {c.exampleTitle}
              </h3>
              <ul className="mt-3 space-y-2">
                {c.exampleLines.map((line) => (
                  <li key={line} className="flex items-start gap-2 text-[13.5px] leading-relaxed text-ink-700">
                    <Check aria-hidden className="mt-0.5 size-3.5 shrink-0 text-brand-600" />
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <SectionHeading title={c.ladderTitle} description={c.ladderBody} />
            <div className="mt-6 overflow-x-auto rounded-2xl border border-border">
              <table className="w-full min-w-[24rem] border-collapse text-left text-[13.5px]">
                <caption className="sr-only">{c.ladderTitle}</caption>
                <thead className="bg-ink-950 text-white">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      {c.ladderHead.units}
                    </th>
                    <th scope="col" className="px-4 py-3 text-right font-semibold">
                      {c.ladderHead.discount}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {c.ladderRows.map((row) => (
                    <tr key={row.units}>
                      <th scope="row" className="px-4 py-2.5 text-left font-semibold text-ink-950">
                        {row.units}
                      </th>
                      <td className="px-4 py-2.5 text-right font-semibold tabular-nums text-brand-800">
                        {row.discount}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-[12.5px] leading-relaxed text-ink-500">{c.ladderBody}</p>

            <aside className="mt-6 rounded-2xl border border-border bg-muted/30 p-5">
              <h2 className="font-display text-base font-bold text-ink-950">{ui.coverage}</h2>
              <ul className="mt-3 space-y-2 text-[13px] text-ink-600">
                {coverageGroups.map((group) => (
                  <li key={group.name} className="flex gap-2">
                    <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-brand-700" />
                    <span>
                      <strong className="font-semibold text-ink-900">{group.name}:</strong>{" "}
                      {group.areas.slice(0, 6).join(", ")}
                    </span>
                  </li>
                ))}
              </ul>
              <Link
                href={href(locale, "serviceAreas")}
                className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand-800 hover:underline"
              >
                {ui.allAreas}
                <ArrowRight aria-hidden className="size-3.5" />
              </Link>
            </aside>
          </div>
        </div>
      </section>

      {/* What this kind of installation actually involves — the part that is
          not the same on the hub page and the two system pages. */}
      <section className="bg-white py-12 sm:py-14 lg:py-16">
        <div className="container-page max-w-3xl">
          <SectionHeading title={c.angleTitle} align="left" />
          <div className="mt-5 space-y-4">
            {c.angle.map((paragraph) => (
              <p key={paragraph.slice(0, 40)} className="text-[14.5px] leading-relaxed text-ink-600">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Inclusions */}
      <section className="border-y border-border bg-muted/20 py-12 sm:py-14 lg:py-16">
        <div className="container-page grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-border bg-white p-6">
            <h2 className="inline-flex items-center gap-2 font-display text-[15px] font-bold text-ink-950">
              <Check aria-hidden className="size-4 text-brand-600" />
              {c.inclusionsTitle}
            </h2>
            <p className="mt-1.5 text-[13px] leading-relaxed text-ink-600">{c.inclusionsBody}</p>
            <ul className="mt-3 space-y-2">
              {c.inclusions.map((item) => (
                <li key={item} className="flex items-start gap-2 text-[13.5px] leading-relaxed text-ink-700">
                  <Check aria-hidden className="mt-0.5 size-3.5 shrink-0 text-brand-600" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-4 rounded-xl bg-muted/40 p-3 text-[12.5px] leading-relaxed text-ink-600">
              {c.extrasBody}
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-white p-6">
            <h2 className="inline-flex items-center gap-2 font-display text-[15px] font-bold text-ink-950">
              <X aria-hidden className="size-4 text-ink-500" />
              {c.notIncludedTitle}
            </h2>
            <ul className="mt-3 space-y-2">
              {c.notIncluded.map((item) => (
                <li key={item} className="flex items-start gap-2 text-[13.5px] leading-relaxed text-ink-600">
                  <X aria-hidden className="mt-0.5 size-3.5 shrink-0 text-ink-400" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[12.5px] leading-relaxed text-ink-500">
              {locale === "en"
                ? "Every one of these is a published line on the price list — none of it is hidden inside the installation rate."
                : locale === "ms"
                  ? "Setiap satunya ialah baris yang diterbitkan dalam senarai harga — tiada yang tersembunyi dalam kadar pemasangan."
                  : "以上每一项都是价目表上的公布行 —— 没有任何一项藏进安装费里。"}
            </p>
          </div>
        </div>
      </section>

      {/* Estimator */}
      <section className="bg-white py-12 sm:py-14 lg:py-16">
        <div className="container-page">
          <SectionHeading title={c.estimatorTitle} description={c.estimatorBody} />
          <div className="mt-7">
            <AllInEstimator
              locale={locale}
              id="install-estimator"
              initialService="installation"
              initialSystem={pageKey === "cassette" ? "cassette" : "wall"}
            />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-y border-border bg-muted/20 py-12 sm:py-14 lg:py-16">
        <div className="container-page max-w-3xl">
          <SectionHeading title={c.title} />
          <div className="mt-6">
            <FaqList items={c.faqs} />
          </div>
        </div>
      </section>

      {/* Related + quote */}
      <section className="bg-white py-12 sm:py-14 lg:py-16">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1fr]">
          <div>
            <h2 className="font-display text-[15px] font-bold text-ink-950">{c.relatedTitle}</h2>
            <ul className="mt-3 space-y-2">
              {[
                { href: href(locale, "bulkServicing"), label: ui.bulkServicing },
                { href: href(locale, "installation"), label: ui.installation },
                { href: href(locale, "pricing"), label: ui.pricing },
                { href: href(locale, otherRoute as never), label: ui.otherSystem },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-ink-800 transition hover:text-brand-700"
                  >
                    <ArrowRight aria-hidden className="size-3.5 text-brand-600" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded-2xl border border-border bg-muted/30 p-5">
              <h3 className="font-display text-[14px] font-bold text-ink-950">
                {locale === "en"
                  ? "Maintenance after the install"
                  : locale === "ms"
                    ? "Penyelenggaraan selepas pemasangan"
                    : "安装之后的保养"}
              </h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-ink-600">
                {locale === "en"
                  ? `${maintenancePackages.length} annual packages are published on the maintenance page, priced per unit per year.`
                  : locale === "ms"
                    ? `${maintenancePackages.length} pakej tahunan diterbitkan di halaman penyelenggaraan, dinilai seunit setahun.`
                    : `${maintenancePackages.length} 个年度套餐公布在保养页面，按每台每年计价。`}
              </p>
              <Link
                href={href(locale, "maintenance")}
                className="mt-2 inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand-800 hover:underline"
              >
                {t.nav.services}
                <ArrowRight aria-hidden className="size-3.5" />
              </Link>
            </div>
          </div>

          <div id="bulk-quote" className="scroll-mt-28">
            <h2 className="font-display text-xl font-extrabold text-ink-950">{ui.quoteSection}</h2>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-600">{ui.quoteBody}</p>
            <div className="mt-5">
              <BulkQuoteForm locale={locale} />
            </div>
          </div>
        </div>
      </section>

      <HomeCta locale={locale} />
    </>
  );
}
