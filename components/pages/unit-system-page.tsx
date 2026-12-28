import Link from "next/link";
import { ArrowRight, Check, Info, Mail, MapPin, Phone, ShieldCheck, X } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { SectionHeading } from "@/components/section-heading";
import { FaqList } from "@/components/faq-list";
import { HomeCta } from "@/components/sections/home-cta";
import { JsonLd } from "@/components/json-ld";
import { WhatsAppIcon } from "@/components/icons/whatsapp";
import { Button } from "@/components/ui/button";
import {
  type UnitSystemKey,
  unitSystemCopy,
  unitSystems,
} from "@/lib/content/unit-systems";
import { unitServiceKeys, unitServiceMeta } from "@/lib/content/unit-services";
import { unitServiceCopyTable } from "@/lib/content/unit-services-index";
import { hasApprovedPrice, priceText, publicRows, ringgit, unitTypeLabels, type PriceRow } from "@/lib/pricing";
import { BULK_STARTS_AT, bulkCapacities, ladderByCapacity } from "@/lib/pricing/bulk";
import {
  CASSETTE_BULK_STARTS_AT,
  cassetteBulkCapacities,
  cassetteLadderByCapacity,
} from "@/lib/pricing/bulk-cassette";
import { graph, getBreadcrumbSchema, getFaqSchema, getServiceSchema } from "@/lib/structured-data";
import { href, type RouteKey } from "@/lib/i18n/routes";
import { hpBands } from "@/lib/pricing/hp-bands";
import { dictionaries } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/config";
import { coverageGroups, mailtoLink, whatsappLink } from "@/lib/site";

/**
 * Equipment-system hub: wall-mounted split units, or ceiling cassettes.
 *
 * The two systems share this component but never share copy: scope, access,
 * exclusions, intervals and FAQs all come from `lib/content/unit-systems.ts`,
 * written separately per system and per language. Prices come from
 * `lib/pricing`, filtered to the hub's own unit type, so a cassette page can
 * never show a wall-mounted figure.
 */
export function UnitSystemPage({
  locale,
  systemKey,
}: {
  locale: Locale;
  systemKey: UnitSystemKey;
}) {
  const system = unitSystems[systemKey];
  const c = unitSystemCopy[systemKey][locale];
  const t = dictionaries[locale];
  const path = href(locale, system.route);

  const bandOrder = (row: PriceRow) => {
    const numbers = (row.hp ?? "").match(/\d+(?:\.\d+)?/g);
    return numbers ? Number(numbers[0]) : 0;
  };

  const tables = system.priceCategories.map((entry) => ({
    category: entry.category,
    heading: entry.heading[locale],
    rows: publicRows
      .filter(
        (row) => row.category === entry.category && row.unitType === system.unitType && hasApprovedPrice(row),
      )
      .sort((a, b) => bandOrder(a) - bandOrder(b)),
  }));

  // The ladder follows the system: a cassette hub shows cassette rates, never
  // the wall figures. Both come from their own module.
  const isCassette = systemKey === "cassette";
  const bands = isCassette ? cassetteBulkCapacities : bulkCapacities;
  const tiers = (isCassette ? cassetteLadderByCapacity() : ladderByCapacity()).filter(
    (row) => row.min >= (isCassette ? CASSETTE_BULK_STARTS_AT : BULK_STARTS_AT),
  );
  // Capacity (HP) pages exist for both systems; each band links to its own
  // page. Nothing is generated from a band that has no route.
  const hpRoutes: Record<"wall" | "cassette", Partial<Record<string, RouteKey>>> = {
    wall: { "1-0-1-5-hp": "wallHp15", "2-0-2-5-hp": "wallHp25", "3-0-3-5-hp": "wallHp35" },
    cassette: {
      "1-0-1-5-hp": "cassetteHp15",
      "2-0-2-5-hp": "cassetteHp25",
      "3-0-3-5-hp": "cassetteHp35",
      "4-0-4-5-hp": "cassetteHp45",
      "5-0-6-0-hp": "cassetteHp56",
    },
  };
  const capacityLinks = hpBands[isCassette ? "cassette" : "wall"]
    .map((band) => ({ label: band.label, route: hpRoutes[isCassette ? "cassette" : "wall"][band.id] }))
    .filter((link): link is { label: string; route: RouteKey } => Boolean(link.route));

  // Fixed-rate tiers print their range; the quotation-only tiers print "100+",
  // "200+" and "500+" exactly as the bulk pages do, because their upper bound
  // is not a published band.
  const tierRange = (tier: (typeof tiers)[number]) =>
    tier.max === null || tier.pricing === "custom" || tier.pricing === "corporate" || tier.pricing === "enterprise"
      ? `${tier.min}+`
      : `${tier.min}–${tier.max}`;

  const copy = {
    en: {
      breadcrumbServices: "Services",
      priceNote: "Per unit, one visit",
      capacity: "Capacity",
      price: "Price",
      units: "Units",
      bulkBands: "Rates are per unit, per visit, normal service / chemical wash. Each band keeps its own base rate; 100 units and above are quoted in writing after a site check.",
      call: "Call",
      whatsapp: "WhatsApp",
      coverage: "Coverage",
      quotation: "Quotation",
      servicesTitle: "Every service for this system",
      servicesIntro:
        "Wall-mounted units and ceiling cassettes are priced and worked on differently, so each service has its own page and its own rate rows.",
      servicesCta: "Open page",
      capacityTitle: "Prices by capacity",
      capacityIntro:
        "Each capacity has its own page: what the band suits, every approved row in full, and how often it needs a visit.",
    },
    ms: {
      breadcrumbServices: "Perkhidmatan",
      priceNote: "Seunit, satu lawatan",
      capacity: "Kapasiti",
      price: "Harga",
      units: "Unit",
      bulkBands: "Kadar seunit, setiap lawatan, servis biasa / cuci kimia. Setiap kelas kekal dengan kadar asasnya sendiri; 100 unit ke atas disebut harga secara bertulis selepas pemeriksaan tapak.",
      call: "Panggil",
      whatsapp: "WhatsApp",
      coverage: "Liputan",
      quotation: "Sebut harga",
      servicesTitle: "Setiap servis untuk sistem ini",
      servicesIntro:
        "Unit dinding dan cassette siling berbeza dari segi harga dan cara kerja, jadi setiap servis ada halaman dan baris kadarnya sendiri.",
      servicesCta: "Buka halaman",
      capacityTitle: "Harga mengikut kapasiti",
      capacityIntro:
        "Setiap kapasiti mempunyai halaman sendiri: untuk apa kelas itu sesuai, semua baris yang diluluskan, dan berapa kerap ia perlu diservis.",
    },
    zh: {
      breadcrumbServices: "服务",
      priceNote: "每台，每次上门",
      capacity: "匹数",
      price: "价格",
      units: "台",
      bulkBands: "以上为每台、每次上门的常规保养 / 化学清洗价格。每个匹数段保持自己的基础价；100 台以上在现场查看后书面报价。",
      call: "致电",
      whatsapp: "WhatsApp",
      coverage: "覆盖范围",
      quotation: "单独报价",
      servicesTitle: "这套系统的全部服务",
      servicesIntro: "壁挂机与天花卡式机的价格与施工方式不同，所以每项服务都有各自的页面与价格行。",
      servicesCta: "打开页面",
      capacityTitle: "按匹数查看价格",
      capacityIntro:
        "每个匹数都有自己的页面：这一档适合什么空间、全部已核准价格行，以及多久需要一次保养。",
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
            serviceType: `${unitTypeLabels[system.unitType][locale]} air-cond servicing`,
          }),
          getFaqSchema(
            c.faqs.map((faq) => ({ question: faq.question, answer: faq.answer })),
            path,
          ),
          getBreadcrumbSchema([
            { name: "Home", path: href(locale, "home") },
            { name: copy.breadcrumbServices, path: href(locale, "services") },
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
            <Link href={href(locale, "pricing")}>{c.priceListCta}</Link>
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
                <Link href={href(locale, "serviceAreas")}>{locale === "ms" ? "Semua kawasan" : locale === "zh" ? "全部地区" : "All service areas"}</Link>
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
                  <h3 className="font-display text-[13.5px] font-bold text-white">{table.heading}</h3>
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-white/60">
                    {copy.priceNote}
                  </span>
                </div>
                <table className="w-full text-left text-[13.5px]">
                  <thead>
                    <tr className="border-b border-border text-[11px] uppercase tracking-wide text-ink-500">
                      <th scope="col" className="px-4 py-2 font-semibold">{c.priceColumns.capacity}</th>
                      <th scope="col" className="px-4 py-2 text-right font-semibold">{c.priceColumns.price}</th>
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
          <SectionHeading title={copy.servicesTitle} description={copy.servicesIntro} />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {unitServiceKeys.map((serviceKey) => {
              const service = unitServiceMeta[systemKey][serviceKey];
              const sc = unitServiceCopyTable[systemKey][serviceKey][locale];
              return (
                <Link
                  key={serviceKey}
                  href={href(locale, service.route)}
                  className="group flex flex-col justify-between rounded-2xl border border-border bg-muted/20 p-5 transition hover:border-brand-300 hover:bg-white"
                >
                  <div>
                    <h3 className="font-display text-[14px] font-bold leading-snug text-ink-950">{sc.navLabel}</h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-ink-600">{sc.priceTitle}</p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-brand-800">
                    {copy.servicesCta}
                    <ArrowRight className="size-3.5 transition group-hover:translate-x-0.5" aria-hidden />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-white py-12 sm:py-14 lg:py-16">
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
            <SectionHeading title={c.flowTitle} />
            <ul className="mt-6 space-y-4">
              {c.flow.map((step) => (
                <li key={step.title} className="rounded-xl border border-border bg-white p-4">
                  <h3 className="font-display text-[13.5px] font-bold text-ink-950">{step.title}</h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-ink-600">{step.body}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading title={c.frequencyTitle} />
            <div className="mt-6 space-y-4 text-[14px] leading-relaxed text-ink-600">
              {c.frequency.map((paragraph) => (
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

      {capacityLinks.length > 0 ? (
        <section className="border-y border-border bg-muted/30 py-12 sm:py-14 lg:py-16">
          <div className="container-page">
            <SectionHeading title={copy.capacityTitle} description={copy.capacityIntro} />
            <ul className="mt-8 grid gap-3 sm:grid-cols-3">
              {capacityLinks.map((link) => (
                <li key={link.route}>
                  <Link
                    href={href(locale, link.route)}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-white px-5 py-4 font-display text-[15px] font-bold text-ink-900 transition hover:border-brand-300 hover:text-brand-800"
                  >
                    {link.label}
                    <ArrowRight aria-hidden className="size-4 text-ink-400" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section className="bg-white py-12 sm:py-14 lg:py-16">
        <div className="container-page">
          <SectionHeading title={c.bulkTitle} description={c.bulkBody} />
          {system.hasBulkLadder ? (
            <div className="mt-8 overflow-x-auto rounded-2xl border border-border bg-white">
              <table className="w-full min-w-[520px] text-left text-[13.5px]">
                <thead className="bg-ink-950 text-white">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-semibold">{copy.capacity}</th>
                    {tiers.map((tier) => (
                      <th key={tier.id} scope="col" className="px-4 py-3 font-semibold">
                        {`${tierRange(tier)} ${copy.units}`}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {bands.map((band) => (
                    <tr key={band.id}>
                      <th scope="row" className="px-4 py-2.5 text-left font-semibold text-ink-950">
                        {band.label}
                      </th>
                      {tiers.map((tier) => {
                        const entry = tier.byCapacity.find((row) => row.capacity.id === band.id);
                        return (
                          <td key={tier.id} className="px-4 py-2.5 text-ink-700">
                            {entry?.rates
                              ? `${ringgit(entry.rates.servicing)} / ${ringgit(entry.rates.chemicalWash)}`
                              : copy.quotation}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}
          {system.hasBulkLadder ? (
            <p className="mt-4 text-[12.5px] leading-relaxed text-ink-500">{copy.bulkBands}</p>
          ) : null}
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild>
              <Link href={href(locale, isCassette ? "bulkCassette" : "bulkWall")}>
                {c.bulkCta}
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href={href(locale, "contact")}>{c.quoteCta}</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-muted/30 py-12 sm:py-14 lg:py-16">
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
            <div className="mt-5 flex items-start gap-2 rounded-xl border border-border bg-white p-4 text-[12.5px] leading-relaxed text-ink-600">
              <ShieldCheck className="mt-0.5 size-4 shrink-0 text-brand-700" aria-hidden />
              {locale === "en"
                ? "Every price is confirmed in writing before work starts, and workmanship is covered by a one-month warranty."
                : locale === "ms"
                  ? "Setiap harga disahkan secara bertulis sebelum kerja bermula, dan mutu kerja dilindungi waranti sebulan."
                  : "动工前价格都会以书面确认，施工质量提供一个月保修。"}
            </div>
          </div>
        </div>
      </section>

      <HomeCta locale={locale} />
    </>
  );
}
