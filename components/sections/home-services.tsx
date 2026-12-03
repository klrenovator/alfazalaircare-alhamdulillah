import Link from "next/link";
import { Illustration, serviceImageAlt, serviceImages } from "@/components/media/illustration";
import { ArrowRight, Check } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { services } from "@/lib/content";
import { dictionaries } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/config";
import { href } from "@/lib/i18n/routes";

const heading = {
  en: {
    eyebrow: "What we do",
    title: "Nine services, one standard of work",
    description:
      "Every job starts with a diagnosis and ends with a test. You see what is included before we begin, and what it costs before we touch anything.",
    cta: "All services",
  },
  ms: {
    eyebrow: "Apa kami buat",
    title: "Sembilan perkhidmatan, satu standard kerja",
    description:
      "Setiap kerja bermula dengan diagnosis dan berakhir dengan ujian. Anda lihat apa yang termasuk sebelum kami mula, dan kosnya sebelum kami menyentuh apa-apa.",
    cta: "Semua perkhidmatan",
  },
  zh: {
    eyebrow: "我们的服务",
    title: "九项服务，同一套标准",
    description:
      "每一项工程都从诊断开始、以测试结束。动工前您就能看到包含哪些项目，也能看到费用是多少。",
    cta: "全部服务",
  },
};

export function HomeServices({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  const h = heading[locale];

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="container-page">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            align="left"
            eyebrow={h.eyebrow}
            title={h.title}
            description={h.description}
          />
          <Link
            href={href(locale, "services")}
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-brand-700 underline-offset-4 hover:underline"
          >
            {h.cta}
            <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>

        <ul className="mt-10 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <li key={service.slug}>
              <Link
                href={href(locale, service.route)}
                className="group flex h-full flex-col rounded-2xl border border-border bg-white p-5 transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-lift"
              >
                {/*
                  Only the three "popular" services show an image here. Nine
                  full-width images on the home page would cost more in LCP and
                  bandwidth than they return; the services index page carries
                  the full set. `unoptimized` is deliberately NOT used — the
                  Next image optimiser serves AVIF/WebP at the right size.
                */}
                {service.popular ? (
                  <Illustration
                    src={serviceImages[service.route] ?? serviceImages.servicing}
                    alt={serviceImageAlt[service.route]?.[locale] ?? service.name[locale]}
                    locale={locale}
                    ratio="16/9"
                    className="mb-3.5"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
                    caption={false}
                  />
                ) : null}
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-[15.5px] font-bold leading-snug text-ink-950">
                    {service.name[locale]}
                  </h3>
                  {service.popular ? (
                    <span className="shrink-0 rounded-full bg-brand-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-brand-700 ring-1 ring-brand-200">
                      {t.actions.from === "From" ? "Popular" : locale === "ms" ? "Popular" : "热门"}
                    </span>
                  ) : null}
                </div>
                <p className="mt-2 flex-1 text-[13px] leading-relaxed text-ink-600">
                  {service.summary[locale]}
                </p>
                <ul className="mt-3.5 space-y-1.5">
                  {service.includes[locale].slice(0, 2).map((item) => (
                    <li key={item} className="flex items-start gap-1.5 text-[12px] text-ink-500">
                      <Check aria-hidden className="mt-0.5 size-3 shrink-0 text-cyan-700" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <span className="mt-4 inline-flex items-center gap-1 text-[12.5px] font-semibold text-brand-700">
                  {t.actions.learnMore}
                  <ArrowRight
                    aria-hidden
                    className="size-3.5 transition group-hover:translate-x-0.5"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
