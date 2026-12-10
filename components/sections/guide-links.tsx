import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { href } from "@/lib/i18n/routes";
import type { Locale } from "@/lib/i18n/config";
import type { BlogPost } from "@/lib/content/types";

/**
 * The block that puts guide links back onto the page that sells the work:
 * service pages, problem pages, pricing, segments, brands, area pages.
 *
 * Deliberately compact — a heading, one sentence, and a two-column list of
 * title plus category. The guides themselves carry the detail; this block only
 * has to make the next click obvious without competing with the price table
 * or the booking form.
 */
/**
 * The same block wrapped in its own band, for pages that have no natural
 * column to drop it into (pricing, FAQ, brands, areas, bulk, tools).
 */
export function GuideBand({
  locale,
  posts,
  heading,
  description,
}: {
  locale: Locale;
  posts: BlogPost[];
  heading: string;
  description?: string;
}) {
  if (posts.length === 0) return null;
  return (
    <section className="border-t border-border bg-white py-12 sm:py-14">
      <div className="container-page">
        <GuideLinks
          locale={locale}
          posts={posts}
          heading={heading}
          description={description}
          className=""
        />
      </div>
    </section>
  );
}

export function GuideLinks({
  locale,
  posts,
  heading,
  description,
  className = "mt-9",
}: {
  locale: Locale;
  posts: BlogPost[];
  heading: string;
  description?: string;
  className?: string;
}) {
  if (posts.length === 0) return null;

  const readLabel =
    locale === "en" ? "min read" : locale === "ms" ? "min baca" : "分钟阅读";

  return (
    <div className={className}>
      <h2 className="font-display text-xl font-bold text-ink-950">{heading}</h2>
      {description ? (
        <p className="mt-1.5 max-w-2xl text-[13.5px] leading-relaxed text-ink-600">{description}</p>
      ) : null}
      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link
              href={`${href(locale, "blog")}/${post.slug}`}
              className="group flex h-full items-start gap-3 rounded-xl border border-border bg-white px-4 py-3 transition hover:border-brand-200 hover:shadow-soft"
            >
              <BookOpen aria-hidden className="mt-0.5 size-4 shrink-0 text-brand-600" />
              <span className="min-w-0 flex-1">
                <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-ink-500">
                  {post.category[locale]} · {post.readingMinutes} {readLabel}
                </span>
                <span className="mt-1 block text-[13.5px] font-semibold leading-snug text-ink-800 transition group-hover:text-brand-700">
                  {post.title[locale]}
                </span>
              </span>
              <ArrowRight
                aria-hidden
                className="mt-1 size-3.5 shrink-0 text-ink-300 transition group-hover:translate-x-0.5 group-hover:text-brand-700"
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
