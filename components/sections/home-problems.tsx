import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { problems } from "@/lib/content";
import type { Locale } from "@/lib/i18n/config";
import { href } from "@/lib/i18n/routes";

const heading = {
  en: {
    eyebrow: "Something wrong?",
    title: "Find your symptom, understand the cause",
    description:
      "Each guide explains what is actually happening, what you can safely check yourself, and what a technician will test — before anyone quotes you a repair.",
    cta: "All problems",
  },
  ms: {
    eyebrow: "Ada masalah?",
    title: "Cari simptom anda, fahami puncanya",
    description:
      "Setiap panduan menerangkan apa yang sebenarnya berlaku, apa yang boleh anda semak sendiri dengan selamat, dan apa yang juruteknik akan uji — sebelum sesiapa menyebut harga pembaikan.",
    cta: "Semua masalah",
  },
  zh: {
    eyebrow: "出了问题？",
    title: "先对症状，再懂原因",
    description:
      "每篇指南都说明真正发生了什么、哪些可以安全自查，以及技师会检测什么 —— 都在有人报价之前。",
    cta: "全部故障",
  },
};

export function HomeProblems({ locale }: { locale: Locale }) {
  const h = heading[locale];

  return (
    <section className="bg-muted/50 py-16 sm:py-20 lg:py-24">
      <div className="container-page">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            align="left"
            eyebrow={h.eyebrow}
            title={h.title}
            description={h.description}
          />
          <Link
            href={href(locale, "problems")}
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-brand-700 underline-offset-4 hover:underline"
          >
            {h.cta}
            <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>

        <ul className="mt-10 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {problems.map((problem, index) => (
            <li key={problem.slug}>
              <Link
                href={href(locale, problem.route)}
                className="group flex items-center justify-between gap-3 rounded-xl border border-border bg-white px-4 py-3.5 transition hover:border-brand-200 hover:shadow-soft"
              >
                <span className="flex items-center gap-2.5">
                  <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-md bg-ink-950/[0.04] text-[11px] font-bold text-ink-500">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[13.5px] font-semibold text-ink-800">
                    {problem.name[locale]}
                  </span>
                </span>
                <ArrowRight
                  aria-hidden
                  className="size-3.5 shrink-0 text-ink-300 transition group-hover:translate-x-0.5 group-hover:text-brand-700"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
