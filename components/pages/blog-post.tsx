import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CalendarDays, Check, Clock } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { HomeCta } from "@/components/sections/home-cta";
import { JsonLd } from "@/components/json-ld";
import { FaqList } from "@/components/faq-list";
import { getCategory, posts } from "@/lib/content/blog";
import { problemByRoute, serviceByRoute } from "@/lib/content";
import { dictionaries } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/config";
import { href, blogCategoryHref } from "@/lib/i18n/routes";
import { hubLinks } from "@/lib/seo/related";
import {
  capacityChips,
  guideLinkHeading,
  guideLinkIntro,
  guideLinks,
} from "@/lib/content/blog-links";
import { siteUrl } from "@/lib/site";
import type { BlogPost } from "@/lib/content/types";
import {
  getArticleSchema,
  getBreadcrumbSchema,
  getFaqSchema,
  graph,
} from "@/lib/structured-data";

export function BlogPostPage({ locale, post }: { locale: Locale; post: BlogPost }) {
  const t = dictionaries[locale];
  const path = `${href(locale, "blog")}/${post.slug}`;
  // The pages every figure in this guide comes from — see lib/content/blog-links.ts.
  // Section anchors for the table of contents. Ids are derived from the heading
  // text so they stay stable when a paragraph changes, and they are unique
  // within a post because two sections never share a heading.
  const sectionId = (heading: string, index: number) =>
    `${index}-${heading
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 60)}`;
  const sections = post.body[locale];
  const guideItems = guideLinks(post.slug, locale);
  const chips = capacityChips(post.slug, locale);
  // Related guides: same category first, then the newest guides from elsewhere.
  // Deterministic (date, then slug) so the same URL always renders the same
  // links, and no post is left linked only from the index.
  const byDate = [...posts].sort((a, b) =>
    a.date === b.date ? a.slug.localeCompare(b.slug) : a.date < b.date ? 1 : -1,
  );
  const sameCategory = byDate.filter(
    (item) => item.slug !== post.slug && item.categoryKey === post.categoryKey,
  );
  const elsewhere = byDate.filter(
    (item) => item.slug !== post.slug && item.categoryKey !== post.categoryKey,
  );
  const others = [...sameCategory, ...elsewhere].slice(0, 3);

  // Explicit cluster siblings (Phase 7's four clusters). The generic strip
  // above picks by category; this is the editorial edge between articles that
  // were written as a set.
  //
  // The edge is treated as undirected. 216 of the 242 written edges were
  // one-way: post A listed B, B did not list A, so the article that was named
  // as a sibling never showed the module at all — 56 posts were never a target.
  // A cluster is a set, not a tree, so both ends render each other; a post's own
  // list keeps its order and the reverse edges follow, newest first.
  const namedBy = posts
    .filter((item) => item.slug !== post.slug && (item.related.posts ?? []).includes(post.slug))
    .sort((a, b) =>
      a.date === b.date ? a.slug.localeCompare(b.slug) : a.date < b.date ? 1 : -1,
    );
  const clusterSlugs = [
    ...(post.related.posts ?? []),
    ...namedBy.map((item) => item.slug),
  ].filter((slug, index, all) => all.indexOf(slug) === index && slug !== post.slug);
  const clusterPosts = clusterSlugs
    .map((slug) => posts.find((item) => item.slug === slug))
    .filter((item): item is BlogPost => Boolean(item))
    .slice(0, 3);

  const readingLabel =
    locale === "en" ? "min read" : locale === "ms" ? "min baca" : "分钟阅读";
  const backLabel =
    locale === "en" ? "All guides" : locale === "ms" ? "Semua panduan" : "全部指南";
  const moreLabel =
    locale === "en" ? "More guides" : locale === "ms" ? "Panduan lain" : "更多指南";
  const hubLabel =
    locale === "en"
      ? "More guides on this topic"
      : locale === "ms"
        ? "Panduan lain dalam topik ini"
        : "同一主题的更多指南";
  const clusterLabel =
    locale === "en"
      ? "In the same cluster"
      : locale === "ms"
        ? "Dalam kelompok yang sama"
        : "同一组文章";
  const pricesCheckedLabel =
    locale === "en"
      ? "Prices checked"
      : locale === "ms"
        ? "Harga disemak"
        : "价格已核对";
  const tocLabel =
    locale === "en" ? "In this guide" : locale === "ms" ? "Dalam panduan ini" : "本篇内容";
  const relatedLabel =
    locale === "en"
      ? "Related services and fixes"
      : locale === "ms"
        ? "Perkhidmatan dan pembaikan berkaitan"
        : "相关服务与故障处理";

  return (
    <>
      <JsonLd
        id="article-schema"
        data={graph([
          getArticleSchema({
            locale,
            headline: post.title[locale],
            description: post.excerpt[locale],
            path,
            datePublished: post.date,
            image: post.image ? `${siteUrl}${post.image.src}` : undefined,
          }),
          ...(post.faqs?.[locale]?.length ? [getFaqSchema(post.faqs[locale], path)] : []),
          getBreadcrumbSchema([
            { name: t.nav.home, path: href(locale, "home") },
            { name: t.nav.blog, path: href(locale, "blog") },
            { name: post.title[locale], path },
          ]),
        ])}
      />

      <PageHeader
        eyebrow={post.category[locale]}
        title={post.title[locale]}
        description={post.excerpt[locale]}
        homeLabel={t.a11y.home}
        breadcrumbLabel={t.a11y.breadcrumb}
        breadcrumbs={[
          { name: t.a11y.home, href: href(locale, "home") },
          { name: t.nav.blog, href: href(locale, "blog") },
          { name: post.title[locale] },
        ]}
      >
        <div className="flex flex-wrap items-center gap-4 text-[12.5px] text-white/60">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays aria-hidden className="size-3.5" />
            {new Date(post.date).toLocaleDateString(
              locale === "en" ? "en-MY" : locale === "ms" ? "ms-MY" : "zh-CN",
              { year: "numeric", month: "long", day: "numeric" },
            )}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock aria-hidden className="size-3.5" />
            {post.readingMinutes} {readingLabel}
          </span>
          {post.pricesChecked ? (
            <span className="inline-flex items-center gap-1.5">
              <Check aria-hidden className="size-3.5" />
              {pricesCheckedLabel}{" "}
              {new Date(post.pricesChecked).toLocaleDateString(
                locale === "en" ? "en-MY" : locale === "ms" ? "ms-MY" : "zh-CN",
                { year: "numeric", month: "long" },
              )}
            </span>
          ) : null}
        </div>
      </PageHeader>

      <section className="bg-white py-12 sm:py-14 lg:py-16">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_18rem] lg:gap-14">
          <article className="min-w-0 max-w-2xl">
            {post.differentiator ? (
              <p className="mb-8 flex items-start gap-2.5 rounded-2xl border border-brand-600/20 bg-brand-50/40 p-4 text-[13.5px] leading-relaxed text-ink-700">
                <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-600/10 text-[11px] font-bold text-brand-800">
                  i
                </span>
                {post.differentiator[locale]}
              </p>
            ) : null}

            {post.image ? (
              <figure className="mb-8">
                <div className="overflow-hidden rounded-2xl border border-border bg-muted">
                  <Image
                    src={post.image.src}
                    alt={post.image.alt[locale]}
                    width={post.image.width}
                    height={post.image.height}
                    preload
                    fetchPriority="high"
                    sizes="(min-width: 1024px) 672px, 100vw"
                    className="h-auto w-full object-cover"
                  />
                </div>
              </figure>
            ) : null}

            {sections.length >= 5 ? (
              <nav
                aria-label={tocLabel}
                className="mb-9 rounded-2xl border border-border bg-muted/40 p-5"
              >
                <h2 className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-500">
                  {tocLabel}
                </h2>
                <ol className="mt-3 grid gap-1.5 sm:grid-cols-2">
                  {sections.map((section, index) => (
                    <li key={section.heading}>
                      <a
                        href={`#${sectionId(section.heading, index)}`}
                        className="text-[13px] font-semibold leading-snug text-ink-700 underline-offset-2 transition hover:text-brand-700 hover:underline"
                      >
                        {section.heading}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            ) : null}

            {sections.map((section, index) => (
              <section
                key={section.heading}
                id={sectionId(section.heading, index)}
                className="mb-8 scroll-mt-28 last:mb-0"
              >
                <h2 className="font-display text-[1.35rem] font-extrabold leading-snug tracking-tight text-ink-950">
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-3.5">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 30)} className="text-[15px] leading-[1.78] text-ink-700">
                      {paragraph}
                    </p>
                  ))}
                </div>
                {section.bullets ? (
                  <ul className="mt-4 space-y-2">
                    {section.bullets.map((item) => (
                      <li key={item.slice(0, 40)} className="flex items-start gap-2.5 text-[14.5px] leading-[1.7] text-ink-700">
                        <Check aria-hidden className="mt-1 size-4 shrink-0 text-brand-600" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
                {section.table ? (
                  <div className="mt-5 overflow-x-auto rounded-xl border border-border">
                    <table className="w-full min-w-[28rem] border-collapse text-left">
                      <thead className="bg-ink-950 text-white">
                        <tr>
                          {section.table.head.map((cell) => (
                            <th
                              key={cell}
                              scope="col"
                              className="px-3.5 py-2.5 text-[12px] font-semibold sm:px-4"
                            >
                              {cell}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {section.table.rows.map((row) => (
                          <tr key={row.join("|")} className="border-t border-border">
                            {row.map((cell, cellIndex) => (
                              <td
                                key={`${row[0]}-${cellIndex}`}
                                className="px-3.5 py-2.5 text-[13px] leading-relaxed text-ink-700 sm:px-4"
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : null}
              </section>
            ))}

            {post.faqs?.[locale]?.length ? (
              <div className="mt-12">
                <h2 className="font-display text-[1.35rem] font-extrabold leading-snug tracking-tight text-ink-950">
                  {locale === "en"
                    ? "The questions this guide usually raises"
                    : locale === "ms"
                      ? "Soalan yang biasanya timbul daripada panduan ini"
                      : "读完这份指南最常见的疑问"}
                </h2>
                <FaqList items={post.faqs[locale]} />
              </div>
            ) : null}

            {/* The architecture doc requires every post to reach at least one
                service, one problem and /pricing. This is that block. */}
            {clusterPosts.length > 0 ? (
              <div className="mt-10 rounded-2xl border border-brand-600/20 bg-brand-50/40 p-5 sm:p-6">
                <h2 className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-700">
                  {clusterLabel}
                </h2>
                <ul className="mt-3 grid gap-2 sm:grid-cols-3">
                  {clusterPosts.map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={`${href(locale, "blog")}/${item.slug}`}
                        className="group flex h-full flex-col justify-between gap-2 rounded-xl border border-border bg-white px-3.5 py-3 transition hover:border-brand-200 hover:shadow-soft"
                      >
                        <span className="text-[13px] font-semibold leading-snug text-ink-800 transition group-hover:text-brand-700">
                          {item.title[locale]}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-ink-500">
                          <Clock aria-hidden className="size-3" />
                          {item.readingMinutes} {readingLabel}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {guideItems.length > 0 ? (
              <div className="mt-8 rounded-2xl border border-border bg-white p-5 sm:p-6">
                <h2 className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-500">
                  {guideLinkHeading(locale)}
                </h2>
                <p className="mt-2 text-[12.5px] leading-relaxed text-ink-600">
                  {guideLinkIntro(locale)}
                </p>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {guideItems.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="group flex items-center justify-between gap-2 rounded-xl border border-border bg-muted/30 px-3.5 py-2.5 text-[13px] font-semibold text-ink-800 transition hover:border-brand-200 hover:text-brand-700"
                      >
                        {item.label}
                        <ArrowRight
                          aria-hidden
                          className="size-3.5 shrink-0 text-ink-400 transition group-hover:text-brand-600"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
                {chips ? (
                  <div className="mt-4 border-t border-border pt-3">
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-500">
                      {chips.heading}
                    </p>
                    <ul className="mt-2 flex flex-wrap gap-1.5">
                      {chips.items.map((chip) => (
                        <li key={chip.href}>
                          <Link
                            href={chip.href}
                            className="inline-flex items-center rounded-lg border border-border bg-white px-2.5 py-1 text-[12px] font-semibold text-ink-700 transition hover:border-brand-300 hover:text-brand-800"
                          >
                            {chip.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>
            ) : null}

            <div className="mt-12 rounded-2xl border border-border bg-muted/40 p-5 sm:p-6">
              <h2 className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-500">
                {relatedLabel}
              </h2>
              <ul className="mt-3 flex flex-col gap-2.5">
                {/*
                  Body-level link back to the post's topic hub. The breadcrumb
                  already points there, but a crumb is not an internal link a
                  crawler weighs; this makes every guide contribute to its hub.
                */}
                {/*
                  Guarded: a post whose categoryKey has no hub in
                  `categoryOrder` would otherwise render a 404 chip. That is
                  how `/blog/topic/repair` shipped — the key existed on the
                  post and nowhere else. `.qa/post-links.mjs` now fails the
                  build for it, and this keeps the page whole if one slips
                  through.
                */}
                {getCategory(post.categoryKey) ? (
                  <li>
                    <Link
                      href={blogCategoryHref(locale, post.categoryKey)}
                      className="inline-flex items-start gap-2 text-[14px] font-semibold text-ink-800 transition hover:text-brand-700"
                    >
                      <ArrowRight aria-hidden className="mt-1 size-3.5 shrink-0 text-brand-600" />
                      {hubLabel}
                    </Link>
                  </li>
                ) : null}
                {post.related.services.map((key) => {
                  const service = serviceByRoute[key];
                  if (!service) return null;
                  return (
                    <li key={key}>
                      <Link
                        href={href(locale, key)}
                        className="inline-flex items-start gap-2 text-[14px] font-semibold text-ink-800 transition hover:text-brand-700"
                      >
                        <ArrowRight aria-hidden className="mt-1 size-3.5 shrink-0 text-brand-600" />
                        {service.name[locale]}
                      </Link>
                    </li>
                  );
                })}
                {post.related.problems.map((key) => {
                  const problem = problemByRoute[key];
                  if (!problem) return null;
                  return (
                    <li key={key}>
                      <Link
                        href={href(locale, key)}
                        className="inline-flex items-start gap-2 text-[14px] font-semibold text-ink-800 transition hover:text-brand-700"
                      >
                        <ArrowRight aria-hidden className="mt-1 size-3.5 shrink-0 text-brand-600" />
                        {problem.name[locale]}
                      </Link>
                    </li>
                  );
                })}
                <li>
                  <Link
                    href={href(locale, "pricing")}
                    className="inline-flex items-start gap-2 text-[14px] font-semibold text-ink-800 transition hover:text-brand-700"
                  >
                    <ArrowRight aria-hidden className="mt-1 size-3.5 shrink-0 text-brand-600" />
                    {t.nav.pricing}
                  </Link>
                </li>
              </ul>
            </div>

            <Link
              href={href(locale, "blog")}
              className="mt-10 inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand-700 hover:underline"
            >
              <ArrowLeft aria-hidden className="size-3.5" />
              {backLabel}
            </Link>
          </article>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-border bg-muted/50 p-5">
              <h2 className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-500">
                {moreLabel}
              </h2>
              <ul className="mt-3 space-y-3">
                {others.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`${href(locale, "blog")}/${item.slug}`}
                      className="group block"
                    >
                      <span className="block text-[10.5px] font-bold uppercase tracking-[0.12em] text-brand-700">
                        {item.category[locale]}
                      </span>
                      <span className="mt-0.5 block text-[13px] font-semibold leading-snug text-ink-800 transition group-hover:text-brand-700">
                        {item.title[locale]}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href={href(locale, "contact")}
                className="mt-4 inline-flex items-center gap-1 text-[12.5px] font-semibold text-brand-700 hover:underline"
              >
                {t.actions.getQuote}
                <ArrowRight aria-hidden className="size-3" />
              </Link>

              {/* Who wrote this, and who would do the work. */}
              <Link
                href={href(locale, "about")}
                className="mt-4 inline-flex items-center gap-1 border-t border-border pt-3 text-[12px] font-semibold text-ink-600 transition hover:text-brand-700"
              >
                {hubLinks(locale, ["about"])[0].label}
                <ArrowRight aria-hidden className="size-3" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <HomeCta locale={locale} />
    </>
  );
}
