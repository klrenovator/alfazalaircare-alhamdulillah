import Link from "next/link";
import { ArrowRight, CalendarDays, Clock } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { HomeCta } from "@/components/sections/home-cta";
import { posts } from "@/lib/content/blog";
import { dictionaries } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/config";
import { href } from "@/lib/i18n/routes";

const copy = {
  en: {
    eyebrow: "Guides",
    title: "Straight answers about air-cond, written by people who fix them",
    description:
      "Sizing, cleaning, refrigerants and running costs — explained without sales pressure. These are the questions we answer every week, written down properly.",
    read: "Read the guide",
    min: "min read",
  },
  ms: {
    eyebrow: "Panduan",
    title: "Jawapan terus tentang aircond, ditulis oleh mereka yang membaikinya",
    description:
      "Saiz, cucian, refrigeran dan kos operasi — diterangkan tanpa tekanan jualan. Ini soalan yang kami jawab setiap minggu, ditulis dengan betul.",
    read: "Baca panduan",
    min: "min baca",
  },
  zh: {
    eyebrow: "指南",
    title: "关于空调的直接答案，由真正动手维修的人撰写",
    description:
      "匹数、清洗、冷媒与运行成本 —— 没有销售压力地讲清楚。这些是我们每周都在回答的问题，现在认真写下来。",
    read: "阅读指南",
    min: "分钟阅读",
  },
};

export function BlogIndexPage({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  const c = copy[locale];
  const sorted = [...posts].sort((a, b) => (a.date < b.date ? 1 : -1));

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
          { name: t.nav.blog },
        ]}
      />

      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="container-page grid gap-4 lg:grid-cols-3">
          {sorted.map((post) => (
            <article key={post.slug} className="flex">
              <Link
                href={`${href(locale, "blog")}/${post.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-border bg-white p-5 transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-lift"
              >
                <span className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-brand-700">
                  {post.category[locale]}
                </span>
                <h2 className="mt-2 font-display text-[16.5px] font-bold leading-snug text-ink-950">
                  {post.title[locale]}
                </h2>
                <p className="mt-2 flex-1 text-[13px] leading-relaxed text-ink-600">
                  {post.excerpt[locale]}
                </p>
                <div className="mt-4 flex items-center gap-4 text-[11.5px] text-ink-400">
                  <span className="inline-flex items-center gap-1">
                    <CalendarDays aria-hidden className="size-3.5" />
                    {new Date(post.date).toLocaleDateString(
                      locale === "en" ? "en-MY" : locale === "ms" ? "ms-MY" : "zh-CN",
                      { year: "numeric", month: "short", day: "numeric" },
                    )}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock aria-hidden className="size-3.5" />
                    {post.readingMinutes} {c.min}
                  </span>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-[12.5px] font-semibold text-brand-700">
                  {c.read}
                  <ArrowRight
                    aria-hidden
                    className="size-3.5 transition group-hover:translate-x-0.5"
                  />
                </span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <HomeCta locale={locale} />
    </>
  );
}
