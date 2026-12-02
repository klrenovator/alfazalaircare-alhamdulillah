import Link from "next/link";
import { ArrowRight, Calculator } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { toolUi } from "@/lib/tools/i18n";
import { liveTools, toolHref, toolsHubHref } from "@/lib/tools/registry";
import type { Locale } from "@/lib/i18n/config";

const copy = {
  en: {
    eyebrow: "Free calculators",
    title: "Work out the numbers before you spend",
    description:
      "Sizing, running cost and price estimates — using the same tables and load factors the technician uses on site. No sign-up, no stored data, and every result can be sent on WhatsApp with your own inputs attached.",
    cta: "All calculators",
    hint: "Every tool is free and updates as you type.",
  },
  ms: {
    eyebrow: "Kalkulator percuma",
    title: "Kira angka sebelum berbelanja",
    description:
      "Saiz, kos operasi dan anggaran harga — menggunakan jadual serta faktor beban yang sama seperti juruteknik di tapak. Tiada pendaftaran, tiada data disimpan, dan setiap keputusan boleh dihantar melalui WhatsApp bersama input anda.",
    cta: "Semua kalkulator",
    hint: "Setiap alat percuma dan dikemas kini semasa anda menaip.",
  },
  zh: {
    eyebrow: "免费计算器",
    title: "先算清楚，再决定花多少钱",
    description:
      "选型、运行成本与价格估算，用的是技师在现场的同一张表和同一套负荷系数。无需注册、不存储数据，每个结果都能连你的输入一起发到 WhatsApp。",
    cta: "全部计算器",
    hint: "所有工具免费，输入即时出结果。",
  },
} as const;

export function HomeTools({ locale }: { locale: Locale }) {
  const ui = toolUi[locale];
  const c = copy[locale];
  const featured = liveTools.slice(0, 6);

  return (
    <section className="border-y border-border bg-muted/30 py-16 sm:py-20">
      <div className="container-page">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            align="left"
            eyebrow={c.eyebrow}
            title={c.title}
            description={c.description}
          />
          <Link
            href={toolsHubHref(locale)}
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-brand-700 underline-offset-4 hover:underline"
          >
            {c.cta}
            <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>

        <ul className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((tool) => (
            <li key={tool.slug}>
              <Link
                href={toolHref(locale, tool.slug)}
                className="group flex h-full items-start gap-3 rounded-2xl border border-border bg-white p-4 transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-soft"
              >
                <span className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                  <Calculator aria-hidden className="size-4" />
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-[14px] font-bold leading-snug text-ink-950 group-hover:text-brand-800">
                    {tool.title[locale]}
                  </span>
                  <span className="mt-1 block text-[12.5px] leading-relaxed text-ink-600">
                    {tool.short[locale]}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <p className="mt-5 text-[12.5px] text-ink-500">{c.hint} · {ui.calculateNow}</p>
      </div>
    </section>
  );
}
