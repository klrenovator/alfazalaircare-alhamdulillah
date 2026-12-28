import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Clock } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { HomeCta } from "@/components/sections/home-cta";
import { blogPageCount, categories, posts, postsForPage } from "@/lib/content/blog";
import { dictionaries } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/config";
import { blogCategoryHref, blogPageHref, href } from "@/lib/i18n/routes";

const copy = {
  en: {
    eyebrow: "Guides",
    title: "Straight answers about air-cond, written by people who fix them",
    description:
      "Sizing, cleaning, refrigerants and running costs — explained without sales pressure. These are the questions we answer every week, written down properly.",
    read: "Read the guide",
    min: "min read",
    topics: "Browse by topic",
    pageOf: (page: number, total: number) => `Page ${page} of ${total}`,
    /* Later pages get an h1 that names the listing and the page, because the
       slogan above says nothing a searcher typed and matches no title. */
    pagedTitle: (page: number, total: number) =>
      `More air-cond guides — page ${page} of ${total}`,
    previous: "Newer guides",
    next: "Older guides",
    pagination: "More guides",
  },
  ms: {
    eyebrow: "Panduan",
    title: "Jawapan terus tentang aircond, ditulis oleh mereka yang membaikinya",
    description:
      "Saiz, cucian, refrigeran dan kos operasi — diterangkan tanpa tekanan jualan. Ini soalan yang kami jawab setiap minggu, ditulis dengan betul.",
    read: "Baca panduan",
    min: "min baca",
    topics: "Telusur mengikut topik",
    pageOf: (page: number, total: number) => `Halaman ${page} daripada ${total}`,
    pagedTitle: (page: number, total: number) =>
      `Panduan aircond lagi — halaman ${page} daripada ${total}`,
    previous: "Panduan lebih baharu",
    next: "Panduan lebih lama",
    pagination: "Panduan lain",
  },
  zh: {
    eyebrow: "指南",
    title: "关于空调的直接答案，由真正动手维修的人撰写",
    description:
      "匹数、清洗、冷媒与运行成本 —— 没有销售压力地讲清楚。这些是我们每周都在回答的问题，现在认真写下来。",
    read: "阅读指南",
    min: "分钟阅读",
    topics: "按分类浏览",
    pageOf: (page: number, total: number) => `第 ${page} 页，共 ${total} 页`,
    pagedTitle: (page: number, total: number) => `更多空调指南 —— 第 ${page} 页，共 ${total} 页`,
    previous: "较新的指南",
    next: "较早的指南",
    pagination: "更多指南",
  },
};

export function BlogIndexPage({ locale, page = 1 }: { locale: Locale; page?: number }) {
  const t = dictionaries[locale];
  const c = copy[locale];
  const total = blogPageCount;
  const current = Math.min(Math.max(page, 1), total);
  const sorted = postsForPage(current);
  const numbers = Array.from({ length: total }, (_, i) => i + 1);

  return (
    <>
      <PageHeader
        eyebrow={current === 1 ? c.eyebrow : c.pageOf(current, total)}
        title={current === 1 ? c.title : c.pagedTitle(current, total)}
        description={c.description}
        homeLabel={t.a11y.home}
        breadcrumbLabel={t.a11y.breadcrumb}
        breadcrumbs={[
          { name: t.a11y.home, href: href(locale, "home") },
          { name: t.nav.blog },
        ]}
      />

      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="container-page">
          {/* Topic chips. These are real pages with their own canonicals — the
              category key is English in every locale, only the prefix moves. */}
          <div className="mb-7">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-400">
              {c.topics}
            </h2>
            <ul className="mt-2.5 flex flex-wrap gap-2">
              {categories.map((category) => (
                <li key={category.key}>
                  <Link
                    href={blogCategoryHref(locale, category.key)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-white px-3 py-1.5 text-[12.5px] font-medium text-ink-700 transition hover:border-brand-200 hover:text-brand-700"
                  >
                    {category.label[locale]}
                    <span className="text-[11px] text-ink-400">
                      {category.posts.length}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="container-page grid gap-4 lg:grid-cols-3">
          {sorted.map((post) => (
            <article key={post.slug} className="flex">
              <Link
                href={`${href(locale, "blog")}/${post.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-white transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-lift"
              >
                {post.image ? (
                  <Image
                    src={post.image.src}
                    alt={post.image.alt[locale]}
                    width={post.image.width}
                    height={post.image.height}
                    sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                    className="aspect-[16/9] w-full object-cover"
                  />
                ) : null}
                <div className="flex flex-1 flex-col p-5">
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
                </div>
              </Link>
            </article>
          ))}
        </div>

        {total > 1 ? (
          <nav aria-label={c.pagination} className="container-page mt-10">
            <ul className="flex flex-wrap items-center gap-2">
              {current > 1 ? (
                <li>
                  <Link
                    href={current === 2 ? href(locale, "blog") : blogPageHref(locale, current - 1)}
                    rel="prev"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-white px-3 py-1.5 text-[12.5px] font-semibold text-ink-700 transition hover:border-brand-200 hover:text-brand-700"
                  >
                    {c.previous}
                  </Link>
                </li>
              ) : null}
              {numbers.map((number) => {
                const isCurrent = number === current;
                return (
                  <li key={number}>
                    <Link
                      href={number === 1 ? href(locale, "blog") : blogPageHref(locale, number)}
                      aria-current={isCurrent ? "page" : undefined}
                      className={
                        isCurrent
                          ? "inline-flex min-w-9 items-center justify-center rounded-lg bg-brand-600 px-3 py-1.5 text-[12.5px] font-bold text-white"
                          : "inline-flex min-w-9 items-center justify-center rounded-lg border border-border bg-white px-3 py-1.5 text-[12.5px] font-semibold text-ink-700 transition hover:border-brand-200 hover:text-brand-700"
                      }
                    >
                      {number}
                    </Link>
                  </li>
                );
              })}
              {current < total ? (
                <li>
                  <Link
                    href={blogPageHref(locale, current + 1)}
                    rel="next"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-white px-3 py-1.5 text-[12.5px] font-semibold text-ink-700 transition hover:border-brand-200 hover:text-brand-700"
                  >
                    {c.next}
                    <ArrowRight aria-hidden className="size-3.5" />
                  </Link>
                </li>
              ) : null}
            </ul>
          </nav>
        ) : null}
      </section>

      <HomeCta locale={locale} />
    </>
  );
}
