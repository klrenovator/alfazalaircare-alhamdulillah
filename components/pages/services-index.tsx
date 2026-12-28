import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Illustration, serviceImageAlt, serviceImages } from "@/components/media/illustration";
import { HomeCta } from "@/components/sections/home-cta";
import { GuideBand } from "@/components/sections/guide-links";
import { guideSet } from "@/lib/content/guides";
import { UnitServiceSelector } from "@/components/sections/unit-service-selector";
import { services } from "@/lib/content";
import { dictionaries } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/config";
import { href } from "@/lib/i18n/routes";

const copy = {
  en: {
    eyebrow: "Services",
    title: "Everything your air-cond needs, one team",
    description:
      "Nine services covering installation, cleaning, repair and upkeep for homes and businesses across Kuala Lumpur and Selangor. Every job is quoted in writing before it starts.",
    includes: "What's included",
    learn: "See details",
  },
  ms: {
    eyebrow: "Perkhidmatan",
    title: "Semua keperluan aircond anda, satu pasukan",
    description:
      "Sembilan perkhidmatan meliputi pemasangan, cucian, pembaikan dan penyelenggaraan untuk rumah dan perniagaan di seluruh Kuala Lumpur dan Selangor. Setiap kerja disebut harga secara bertulis sebelum bermula.",
    includes: "Apa yang termasuk",
    learn: "Lihat butiran",
  },
  zh: {
    eyebrow: "服务项目",
    title: "空调服务：安装、清洗、维修与保养",
    description:
      "九项服务涵盖安装、清洗、维修与保养，服务吉隆坡与雪兰莪的住家与企业。每项工程都在动工前提供书面报价。",
    includes: "包含内容",
    learn: "查看详情",
  },
};

export function ServicesIndexPage({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  const c = copy[locale];

  const indexGuides = guideSet("featured", 3);
  const guidesHeading = locale === "en" ? "Read before you book" : locale === "ms" ? "Baca sebelum menempah" : "预约之前先读";
  const guidesIntro = locale === "en" ? "What a service actually covers, what the prices mean, and why a unit that runs but does not cool is usually one of seven things." : locale === "ms" ? "Apa yang sebenarnya diliputi servis, apa maksud harga itu, dan kenapa unit yang hidup tetapi tidak sejuk biasanya salah satu daripada tujuh perkara." : "一次保养实际做什么、价格代表什么，以及「会转但不冷」通常是七种原因之一。";

  return (
    <>
      <PageHeader
        eyebrow={c.eyebrow}
        title={c.title}
        description={c.description}
        homeLabel={t.a11y.home}
        breadcrumbLabel={t.a11y.breadcrumb}
        breadcrumbs={[
          { name: t.a11y.home, href: href(locale, "home") },
          { name: t.nav.services },
        ]}
      />

      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="container-page grid gap-4 lg:grid-cols-2">
          {services.map((service) => (
            <article
              key={service.slug}
              className="group flex flex-col rounded-2xl border border-border bg-white p-6 transition hover:border-brand-200 hover:shadow-lift"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-display text-[18px] font-bold leading-snug text-ink-950">
                    {service.name[locale]}
                  </h2>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-600">
                    {service.summary[locale]}
                  </p>
                </div>
                {service.popular ? (
                  <span className="shrink-0 rounded-full bg-brand-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-brand-700 ring-1 ring-brand-200">
                    {locale === "zh" ? "热门" : "Popular"}
                  </span>
                ) : null}
              </div>

              <Illustration
                src={serviceImages[service.route] ?? serviceImages.servicing}
                alt={serviceImageAlt[service.route]?.[locale] ?? service.name[locale]}
                locale={locale}
                ratio="16/9"
                className="mt-4"
                sizes="(max-width: 1024px) 100vw, 480px"
                caption={false}
              />

              <div className="mt-4 rounded-xl bg-muted/60 p-4">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-500">
                  {c.includes}
                </p>
                <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
                  {service.includes[locale].slice(0, 4).map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-1.5 text-[12.5px] leading-snug text-ink-600"
                    >
                      <Check aria-hidden className="mt-0.5 size-3 shrink-0 text-cyan-700" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 flex items-center justify-between gap-3">
                <p className="text-[12px] text-ink-500">{service.bestFor[locale]}</p>
                <Link
                  href={href(locale, service.route)}
                  className="inline-flex shrink-0 items-center gap-1 text-[13px] font-semibold text-brand-700 hover:underline"
                >
                  {c.learn}
                  <ArrowRight
                    aria-hidden
                    className="size-3.5 transition group-hover:translate-x-0.5"
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <UnitServiceSelector locale={locale} />

      <GuideBand locale={locale} posts={indexGuides} heading={guidesHeading} description={guidesIntro} />

      <HomeCta locale={locale} />
    </>
  );
}
