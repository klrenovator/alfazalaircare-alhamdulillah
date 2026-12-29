import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CalendarDays, Check, Clock } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { HomeCta } from "@/components/sections/home-cta";
import { categories, type BlogCategory } from "@/lib/content/blog";
import { blogCategoryCopy } from "@/lib/content/blog-category-copy";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { getBreadcrumbSchema, getFaqSchema, graph } from "@/lib/structured-data";
import { dictionaries } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/config";
import { blogCategoryHref, href } from "@/lib/i18n/routes";

const copy = {
  en: {
    eyebrow: "Blog · Topic",
    backToBlog: "All articles",
    postCount: (n: number) => `${n} ${n === 1 ? "article" : "articles"}`,
    otherTopics: "Other topics",
    emptyTitle: "Nothing published under this topic yet",
    readArticle: "Read",
    introTitle: "What this topic covers",
    faqTitle: "Questions this topic answers most often",
    relatedTitle: "Every article links to the service it describes",
    relatedBody:
      "Each post names at least one service and one fault, because the reason people read these pages is to decide what to do next — not to finish an article.",
  },
  ms: {
    eyebrow: "Blog · Topik",
    backToBlog: "Semua artikel",
    postCount: (n: number) => `${n} artikel`,
    otherTopics: "Topik lain",
    emptyTitle: "Belum ada apa-apa diterbitkan di bawah topik ini",
    readArticle: "Baca",
    introTitle: "Apa yang diliputi topik ini",
    faqTitle: "Soalan yang paling kerap dijawab topik ini",
    relatedTitle: "Setiap artikel memaut ke perkhidmatan yang diterangkannya",
    relatedBody:
      "Setiap pos menyebut sekurang-kurangnya satu perkhidmatan dan satu kerosakan, kerana sebab orang membaca halaman ini ialah untuk memutuskan apa yang perlu dibuat seterusnya — bukan untuk menghabiskan bacaan.",
  },
  zh: {
    eyebrow: "博客 · 分类",
    backToBlog: "全部文章",
    postCount: (n: number) => `${n} 篇`,
    otherTopics: "其他分类",
    emptyTitle: "这个分类下还没有文章",
    readArticle: "阅读",
    introTitle: "这个分类讲什么",
    faqTitle: "这个分类最常回答的问题",
    relatedTitle: "每篇文章都链到它所讲的那项服务",
    relatedBody:
      "每一篇都至少提到一项服务和一种故障 —— 因为人们读这些页面的原因，是决定接下来该做什么，而不是把一篇文章读完。",
  },
} as const;

function postHref(locale: Locale, slug: string): string {
  const base = href(locale, "blog");
  return base === "/" ? `/${slug}` : `${base}/${slug}`;
}

export function BlogCategoryPage({
  locale,
  category,
}: {
  locale: Locale;
  category: BlogCategory;
}) {
  const t = dictionaries[locale];
  const c = copy[locale];
  const blogHref = href(locale, "blog");
  const others = categories.filter((entry) => entry.key !== category.key);
  const extra = blogCategoryCopy[category.key];
  const intro = extra?.intro[locale] ?? [];
  const faqs = extra?.faqs[locale] ?? [];
  const scope = extra?.scope?.[locale];
  const categoryHref = blogCategoryHref(locale, category.key);

  return (
    <>
      {faqs.length ? (
        <JsonLd
          id="topic-faq-schema"
          data={graph([
            getFaqSchema(faqs, categoryHref),
            getBreadcrumbSchema([
              { name: t.a11y.home, path: href(locale, "home") },
              { name: t.nav.blog, path: blogHref },
              { name: category.seoTitle[locale], path: categoryHref },
            ]),
          ])}
        />
      ) : null}
      <PageHeader
        eyebrow={`${c.eyebrow} · ${category.posts.length}`}
        title={category.seoTitle[locale]}
        description={category.blurb[locale]}
        homeLabel={t.a11y.home}
        breadcrumbLabel={t.a11y.breadcrumb}
        breadcrumbs={[
          { name: t.a11y.home, href: href(locale, "home") },
          { name: t.nav.blog, href: blogHref },
          { name: category.seoTitle[locale] },
        ]}
      />

      <section className="bg-white py-12 sm:py-14 lg:py-16">
        <div className="container-page">
          {intro.length ? (
            <div className="mb-8 max-w-3xl">
              <h2 className="font-display text-lg font-bold text-ink-950">{c.introTitle}</h2>
              <div className="mt-3 space-y-3">
                {intro.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)} className="text-[14px] leading-relaxed text-ink-600">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          ) : null}
          {scope ? (
            <div className="mb-8 max-w-3xl">
              <h2 className="font-display text-lg font-bold text-ink-950">{scope.title}</h2>
              <ul className="mt-3 flex flex-col gap-2">
                {scope.items.map((item) => (
                  <li key={item.slice(0, 40)} className="flex items-start gap-2 text-[13.5px] leading-relaxed text-ink-600">
                    <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-brand-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href={blogHref}
              className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand-700 hover:underline"
            >
              <ArrowLeft aria-hidden className="size-3.5" />
              {c.backToBlog}
            </Link>
            <p className="text-[12.5px] text-ink-500">
              {c.postCount(category.posts.length)}
            </p>
          </div>

          {category.posts.length === 0 ? (
            <p className="mt-8 rounded-2xl border border-border bg-muted/40 p-5 text-[13px] text-ink-600">
              {c.emptyTitle}
            </p>
          ) : (
            <ul className="mt-6 grid gap-3.5 sm:grid-cols-2">
              {category.posts.map((post) => (
                <li key={post.slug}>
                  <Link
                    href={postHref(locale, post.slug)}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-white transition hover:border-brand-200 hover:shadow-sm"
                  >
                    {post.image ? (
                      <Image
                        src={post.image.src}
                        alt={post.image.alt[locale]}
                        width={post.image.width}
                        height={post.image.height}
                        sizes="(min-width: 640px) 420px, 100vw"
                        className="aspect-[16/9] w-full object-cover"
                      />
                    ) : null}
                    <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center gap-3 text-[11px] text-ink-400">
                      <span className="inline-flex items-center gap-1">
                        <CalendarDays aria-hidden className="size-3" />
                        {post.date}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock aria-hidden className="size-3" />
                        {post.readingMinutes} min
                      </span>
                    </div>
                    <h2 className="mt-2 font-display text-[15px] font-bold leading-snug text-ink-950 group-hover:text-brand-700">
                      {post.title[locale]}
                    </h2>
                    <p className="mt-1.5 flex-1 text-[12.5px] leading-relaxed text-ink-600">
                      {post.excerpt[locale]}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1 text-[12.5px] font-semibold text-brand-700">
                      {c.readArticle}
                      <ArrowRight
                        aria-hidden
                        className="size-3 transition group-hover:translate-x-0.5"
                      />
                    </span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}

          {faqs.length ? (
            <div className="mt-10 max-w-3xl">
              <h2 className="font-display text-lg font-bold text-ink-950">{c.faqTitle}</h2>
              <FaqList items={faqs} />
            </div>
          ) : null}

          <div className="mt-10 rounded-2xl border border-border bg-muted/40 p-5">
            <h2 className="font-display text-[15px] font-bold text-ink-950">
              {c.otherTopics}
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {others.map((entry) => (
                <li key={entry.key}>
                  <Link
                    href={blogCategoryHref(locale, entry.key)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-white px-3 py-1.5 text-[12.5px] font-medium text-ink-700 transition hover:border-brand-200 hover:text-brand-700"
                  >
                    {entry.label[locale]}
                    <span className="text-[11px] text-ink-400">
                      {entry.posts.length}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-3.5 inline-flex items-start gap-2 text-[12.5px] leading-relaxed text-ink-600">
              <ArrowRight aria-hidden className="mt-0.5 size-3.5 shrink-0 text-brand-600" />
              <span>
                <strong className="font-semibold text-ink-800">{c.relatedTitle}.</strong>{" "}
                {c.relatedBody}
              </span>
            </p>
          </div>
        </div>
      </section>

      <HomeCta locale={locale} />
    </>
  );
}
