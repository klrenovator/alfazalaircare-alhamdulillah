import Link from "next/link";
import { ArrowRight, CheckCircle2, XCircle } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { JsonLd } from "@/components/json-ld";
import { FaqList } from "@/components/faq-list";
import { HomeCta } from "@/components/sections/home-cta";
import { dictionaries } from "@/lib/i18n/dictionary";
import { href, type RouteKey } from "@/lib/i18n/routes";
import type { Locale } from "@/lib/i18n/config";
import { publicRows, priceText, type UnitType } from "@/lib/pricing";
import { installCapacityCopy } from "@/lib/content/install-capacity";
import { getBreadcrumbSchema, getFaqSchema, getServiceSchema, graph } from "@/lib/structured-data";
import { toolHref } from "@/lib/tools/registry";

/**
 * The eight capacity pages, in price order, so the table and the cards below
 * read the same way. Each entry names the route key whose page prices *every*
 * service for that band — this page is deliberately the only place that lists
 * all eight at once, rather than eight more pages repeating what already exists.
 */
const BANDS: { route: RouteKey; system: "wall" | "cassette"; hp: string }[] = [
  { route: "wallHp15", system: "wall", hp: "1.0–1.5" },
  { route: "wallHp25", system: "wall", hp: "2.0–2.5" },
  { route: "wallHp35", system: "wall", hp: "3.0–3.5" },
  { route: "cassetteHp15", system: "cassette", hp: "1.0–1.5" },
  { route: "cassetteHp25", system: "cassette", hp: "2.0–2.5" },
  { route: "cassetteHp35", system: "cassette", hp: "3.0–3.5" },
  { route: "cassetteHp45", system: "cassette", hp: "4.0–4.5" },
  { route: "cassetteHp56", system: "cassette", hp: "5.0–6.0" },
];

/** Every unit type the price dataset can carry, so a row can never fall through. */
const SYSTEM_LABEL: Record<Locale, Record<UnitType, string>> = {
  en: {
    wall: "Wall-mounted",
    cassette: "Ceiling cassette",
    floor: "Floor-standing",
    window: "Window unit",
  },
  ms: {
    wall: "Dinding",
    cassette: "Cassette siling",
    floor: "Berdiri lantai",
    window: "Unit tingkap",
  },
  zh: { wall: "壁挂机", cassette: "天花机", floor: "落地式", window: "窗式机" },
};

export function InstallCapacityPage({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  const c = installCapacityCopy[locale];

  const rows = publicRows.filter((row) => row.category === "New Installation");
  const path = href(locale, "installByCapacity");
  const installation = href(locale, "installation");
  const servicingBase = href(locale, "wallMountServicing");

  const priceFor = (system: "wall" | "cassette", hp: string) => {
    const row = rows.find((item) => item.unitType === system && item.hp === hp);
    return row ? priceText(row, locale) : null;
  };

  return (
    <>
      <JsonLd
        id="install-capacity-schema"
        data={graph([
          getServiceSchema({
            locale,
            name: c.h1,
            description: c.lead,
            path,
            serviceType:
              locale === "zh"
                ? "空调安装"
                : locale === "ms"
                  ? "Pemasangan aircond"
                  : "Air-cond installation",
          }),
          getFaqSchema(c.faqs, path),
          getBreadcrumbSchema([
            { name: t.a11y.home, path: href(locale, "home") },
            { name: c.eyebrow, path: installation },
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
          { name: c.eyebrow, href: installation },
          { name: c.h1, href: path },
        ]}
      />

      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-14">
            <div>
              <div className="flex flex-col gap-3.5">
                {c.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)} className="text-[14.5px] leading-relaxed text-ink-600">
                    {paragraph}
                  </p>
                ))}
              </div>

              <h2 className="mt-10 font-display text-xl font-bold text-ink-950">{c.tableTitle}</h2>
              <div className="mt-4 overflow-x-auto rounded-2xl border border-border">
                <table className="w-full min-w-[26rem] border-collapse text-left text-[13.5px]">
                  <caption className="sr-only">{c.tableTitle}</caption>
                  <thead className="bg-ink-950 text-white">
                    <tr>
                      <th scope="col" className="px-4 py-3 font-semibold">{c.tableHead.unit}</th>
                      <th scope="col" className="px-4 py-3 font-semibold">{c.tableHead.band}</th>
                      <th scope="col" className="px-4 py-3 text-right font-semibold">{c.tableHead.price}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {rows.map((row) => (
                      <tr key={`${row.unitType}-${row.hp}`}>
                        <th scope="row" className="px-4 py-2.5 text-left font-medium text-ink-900">
                          {row.unitType ? SYSTEM_LABEL[locale][row.unitType] : row.specification}
                        </th>
                        <td className="px-4 py-2.5 text-ink-600">{row.hp} HP</td>
                        <td className="px-4 py-2.5 text-right font-semibold tabular-nums text-brand-800">
                          {priceText(row, locale)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-[12.5px] leading-relaxed text-ink-500">{c.tableNote}</p>

              <h2 className="mt-10 font-display text-xl font-bold text-ink-950">{c.bandTitle}</h2>
              <p className="mt-2 text-[13.5px] leading-relaxed text-ink-600">{c.bandLead}</p>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {BANDS.map((band) => {
                  const price = priceFor(band.system, band.hp);
                  return (
                    <li key={band.route}>
                      <Link
                        href={href(locale, band.route)}
                        className="group flex h-full items-center justify-between gap-3 rounded-xl border border-border bg-white px-4 py-3 transition hover:border-brand-200 hover:shadow-soft"
                      >
                        <span>
                          <span className="block text-[13px] font-semibold text-ink-900">
                            {SYSTEM_LABEL[locale][band.system]} · {band.hp} HP
                          </span>
                          <span className="mt-0.5 block text-[11.5px] text-ink-500">
                            {c.bandLinkLabel}
                            {price ? ` · ${price}` : ""}
                          </span>
                        </span>
                        <ArrowRight
                          aria-hidden
                          className="size-4 shrink-0 text-brand-600 transition group-hover:translate-x-0.5"
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <h2 className="mt-10 font-display text-xl font-bold text-ink-950">{c.driversTitle}</h2>
              <ul className="mt-4 flex flex-col gap-2.5">
                {c.drivers.map((driver) => (
                  <li
                    key={driver.slice(0, 40)}
                    className="flex items-start gap-2 text-[13.5px] leading-relaxed text-ink-600"
                  >
                    <ArrowRight aria-hidden className="mt-1 size-3.5 shrink-0 text-brand-600" />
                    {driver}
                  </li>
                ))}
              </ul>

              <h2 className="mt-10 font-display text-xl font-bold text-ink-950">{c.faqTitle}</h2>
              <FaqList items={c.faqs} />

              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
                <Link
                  href={href(locale, "pricing")}
                  className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand-800 hover:underline"
                >
                  {c.pricingLink}
                  <ArrowRight aria-hidden className="size-3.5" />
                </Link>
                <Link
                  href={`${locale === "en" ? "" : `/${locale}`}/blog/aircond-installation-whats-included`}
                  className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand-800 hover:underline"
                >
                  {locale === "zh"
                    ? "安装包含什么，逐项说明"
                    : locale === "ms"
                      ? "Apa yang termasuk dalam pemasangan, item demi item"
                      : "What the installation includes, item by item"}
                  <ArrowRight aria-hidden className="size-3.5" />
                </Link>
                <Link
                  href={toolHref(locale, "multi-room-aircon-planner")}
                  className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand-800 hover:underline"
                >
                  {locale === "zh"
                    ? "多房间安装费用估算"
                    : locale === "ms"
                      ? "Anggar pemasangan berbilang bilik"
                      : "Estimate a whole-house installation"}
                  <ArrowRight aria-hidden className="size-3.5" />
                </Link>
                <Link
                  href={href(locale, "whatsIncluded")}
                  className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand-800 hover:underline"
                >
                  {locale === "zh"
                    ? "价格包含什么"
                    : locale === "ms"
                      ? "Apa yang termasuk dalam harga"
                      : "What the price includes"}
                  <ArrowRight aria-hidden className="size-3.5" />
                </Link>
                <Link
                  href={servicingBase}
                  className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand-800 hover:underline"
                >
                  {c.servicingLink}
                  <ArrowRight aria-hidden className="size-3.5" />
                </Link>
                <Link
                  href={installation}
                  className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand-800 hover:underline"
                >
                  {c.eyebrow.split(" · ")[0]}
                  <ArrowRight aria-hidden className="size-3.5" />
                </Link>
              </div>
            </div>

            <aside className="flex flex-col gap-5">
              <div className="rounded-2xl border border-border bg-muted/30 p-5">
                <h2 className="font-display text-[15px] font-bold text-ink-950">{c.includedTitle}</h2>
                <ul className="mt-3 flex flex-col gap-2">
                  {c.included.map((item) => (
                    <li key={item.slice(0, 32)} className="flex items-start gap-2 text-[12.5px] leading-relaxed text-ink-600">
                      <CheckCircle2 aria-hidden className="mt-0.5 size-3.5 shrink-0 text-brand-700" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-border bg-white p-5">
                <h2 className="font-display text-[15px] font-bold text-ink-950">{c.excludedTitle}</h2>
                <ul className="mt-3 flex flex-col gap-2">
                  {c.excluded.map((item) => (
                    <li key={item.slice(0, 32)} className="flex items-start gap-2 text-[12.5px] leading-relaxed text-ink-600">
                      <XCircle aria-hidden className="mt-0.5 size-3.5 shrink-0 text-ink-400" />
                      {item}
                    </li>
                  ))}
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
