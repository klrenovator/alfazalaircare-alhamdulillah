import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { guideSet } from "@/lib/content/guides";
import { href } from "@/lib/i18n/routes";
import type { Locale } from "@/lib/i18n/config";

const copy = {
  en: {
    eyebrow: "Guides from the van",
    title: "Read the job before you book it",
    description:
      "Written by the people who do the work: what a visit actually covers, what a fault means, and what a fair price looks like. No lead forms between you and the answer.",
    cta: "All guides",
    read: "min read",
  },
  ms: {
    eyebrow: "Panduan dari van",
    title: "Baca kerja itu sebelum anda menempah",
    description:
      "Ditulis oleh mereka yang melakukan kerja itu: apa yang sebenarnya diliputi oleh lawatan, apa maksud sesuatu kerosakan, dan bagaimana harga yang wajar kelihatan. Tiada borang di antara anda dan jawapan.",
    cta: "Semua panduan",
    read: "min baca",
  },
  zh: {
    eyebrow: "来自工地的指南",
    title: "先看懂这件事，再决定预约",
    description:
      "由实际动手的人写的：一次上门到底做什么、某个故障意味着什么、什么价位算合理。你和答案之间没有留资表单。",
    cta: "全部指南",
    read: "分钟阅读",
  },
} as const;

export function HomeGuides({ locale }: { locale: Locale }) {
  const c = copy[locale];
  const featured = guideSet("featured");
  const blogHref = href(locale, "blog");

  return (
    <section className="py-16 sm:py-20">
      <div className="container-page">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            align="left"
            eyebrow={c.eyebrow}
            title={c.title}
            description={c.description}
          />
          <Link
            href={blogHref}
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-brand-700 underline-offset-4 hover:underline"
          >
            {c.cta}
            <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>

        <ul className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((post) => (
            <li key={post.slug}>
              <Link
                href={`${blogHref}/${post.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-white transition hover:border-brand-200 hover:shadow-soft"
              >
                {post.image ? (
                  <Image
                    src={post.image.src}
                    alt={post.image.alt[locale]}
                    width={post.image.width}
                    height={post.image.height}
                    className="aspect-[1200/630] w-full object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                ) : null}
                <span className="flex flex-1 flex-col p-5">
                  <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-brand-700">
                    {post.category[locale]}
                  </span>
                  <span className="mt-2 font-display text-[16px] font-bold leading-snug text-ink-950 group-hover:text-brand-700">
                    {post.title[locale]}
                  </span>
                  <span className="mt-2 line-clamp-3 text-[13px] leading-relaxed text-ink-600">
                    {post.excerpt[locale]}
                  </span>
                  <span className="mt-4 flex items-center gap-1.5 text-[11.5px] font-semibold text-ink-500">
                    <Clock aria-hidden className="size-3.5" />
                    {post.readingMinutes} {c.read}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
