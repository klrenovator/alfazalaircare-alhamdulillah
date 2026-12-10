import { existsSync } from "node:fs";
import { join } from "node:path";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  CalendarClock,
  CheckCircle2,
  Phone,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { HeroSearch } from "@/components/search/hero-search";
import { searchPath, searchUi } from "@/lib/search/i18n";
import { WhatsAppIcon } from "@/components/icons/whatsapp";
import { dictionaries } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/config";
import { href } from "@/lib/i18n/routes";
import { publishedPhone, telLink, whatsappLink } from "@/lib/site";
import {
  heroFrames,
  heroImageryLabel,
  heroVideoSrc,
} from "@/components/media/illustration";
import { HeroBackdrop } from "@/components/media/hero-backdrop";

/**
 * A real clip only plays if the file is actually in the build. Dropping
 * `public/images/hero/aircon-hero.mp4` in is the whole activation step; until
 * then the three stills run and no video byte is ever requested.
 */
const heroVideoAvailable = existsSync(
  join(process.cwd(), "public", heroVideoSrc.replace(/^\//, "")),
);

const copy = {
  en: {
    eyebrow: "Klang Valley · Servicing, repair and installation",
    h1a: "Cold air back in your home —",
    h1b: "without the guesswork.",
    lead: "Air-cond servicing, chemical wash, repair and installation across Kuala Lumpur and Selangor. Priced up front, explained properly, and backed by a one-month workmanship warranty.",
    primary: "Get a free quote",
    secondary: "See prices",
    points: [
      { icon: BadgeCheck, label: "Written quotation before work" },
      { icon: CheckCircle2, label: "Fixed price agreed before we start" },
      { icon: CalendarClock, label: "Slot confirmed on WhatsApp before we set out" },
    ],
    trust: "Written quote before work · Price agreed before we start · One-month workmanship warranty",
    cardTitle: "What we do most",
    cards: [
      { label: "Chemical wash", detail: "Deep coil clean", route: "chemicalWash" as const },
      { label: "Repair & gas", detail: "Diagnosed properly", route: "repair" as const },
      { label: "Installation", detail: "Done to spec", route: "installation" as const },
    ],
    responseLabel: "Working hours",
    responseValue: "Mon–Sat 9am–7pm",
    strip: [
      { value: "RM 120", label: "Service from" },
      { value: "RM 160", label: "Chemical wash from" },
      { value: "Mon–Sat", label: "Working hours" },
      { value: "KL + Selangor", label: "Coverage, confirmed per booking" },
    ],
  },
  ms: {
    eyebrow: "Lembah Klang · Servis, pembaikan dan pemasangan",
    h1a: "Udara sejuk kembali di rumah anda —",
    h1b: "tanpa tekaan.",
    lead: "Servis aircond, cuci kimia, pembaikan dan pemasangan di seluruh Kuala Lumpur dan Selangor. Harga dinyatakan awal, diterangkan dengan jelas, dan disokong waranti kerja tangan satu bulan.",
    primary: "Dapatkan sebut harga percuma",
    secondary: "Lihat harga",
    points: [
      { icon: BadgeCheck, label: "Sebut harga bertulis sebelum kerja" },
      { icon: CheckCircle2, label: "Harga tetap dipersetujui sebelum bermula" },
      { icon: CalendarClock, label: "Slot disahkan di WhatsApp sebelum kami bertolak" },
    ],
    trust: "Sebut harga bertulis sebelum kerja · Harga dipersetujui sebelum bermula · Waranti kerja tangan satu bulan",
    cardTitle: "Yang paling kerap kami buat",
    cards: [
      { label: "Cuci kimia", detail: "Cucian gegelung mendalam", route: "chemicalWash" as const },
      { label: "Baiki & gas", detail: "Didiagnosis dengan betul", route: "repair" as const },
      { label: "Pemasangan", detail: "Ikut spesifikasi", route: "installation" as const },
    ],
    responseLabel: "Waktu bekerja",
    responseValue: "Isnin–Sabtu 9 pagi–7 malam",
    strip: [
      { value: "RM 120", label: "Servis dari" },
      { value: "RM 160", label: "Cuci kimia dari" },
      { value: "Isnin–Sabtu", label: "Waktu bekerja" },
      { value: "KL + Selangor", label: "Liputan, disahkan setiap tempahan" },
    ],
  },
  zh: {
    eyebrow: "巴生谷 · 保养、维修与安装",
    h1a: "把冷气带回您家 —",
    h1b: "不再靠猜。",
    lead: "吉隆坡与雪兰莪全境的空调保养、化学清洗、维修与安装。价格先说清楚，工序讲明白，施工附一个月工艺保修。",
    primary: "免费获取报价",
    secondary: "查看价格",
    points: [
      { icon: BadgeCheck, label: "开工前书面报价" },
      { icon: CheckCircle2, label: "动工前先敲定固定价格" },
      { icon: CalendarClock, label: "出发前在 WhatsApp 确认时段" },
    ],
    trust: "开工前书面报价 · 动工前先敲定价格 · 一个月工艺保修",
    cardTitle: "我们最常做的",
    cards: [
      { label: "化学清洗", detail: "深入清洗盘管", route: "chemicalWash" as const },
      { label: "维修与冷媒", detail: "正规诊断", route: "repair" as const },
      { label: "安装", detail: "按规范施工", route: "installation" as const },
    ],
    responseLabel: "工作时间",
    responseValue: "周一至周六 9am–7pm",
    strip: [
      { value: "RM 120", label: "保养起价" },
      { value: "RM 160", label: "化学清洗起价" },
      { value: "周一至周六", label: "工作时间" },
      { value: "KL + Selangor", label: "覆盖范围，每次预约确认" },
    ],
  },
};

export function HomeHero({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  const c = copy[locale];

  return (
    <section className="relative isolate bg-ink-950 text-white">
      {/*
        Decorative layers sit in their own clipping box so the section itself
        can stay unclipped — the search suggestions have to escape the hero.
      */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/*
        Full-bleed backdrop: indoor installation → outdoor compressor →
        water-jet chemical wash, cross-fading like a short loop. Decorative, so
        the stills are aria-hidden, and the whole hero is scrimmed to the brand
        navy so white copy stays legible on every frame and on a phone.
      */}
      <HeroBackdrop
        frames={heroFrames}
        videoSrc={heroVideoAvailable ? heroVideoSrc : undefined}
        label={heroImageryLabel[locale]}
      />

      {/*
        Scrims, tuned so the photograph is genuinely visible (a flat 70 % tint
        hid it) while white copy keeps its contrast: a light navy wash, a
        vertical gradient for the phone layout, and a left-to-right gradient
        that darkens only the text column on desktop.
      */}
      <div aria-hidden className="absolute inset-0 bg-ink-950/55" />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-b from-ink-950/85 via-ink-950/45 to-ink-950/90"
      />
      <div
        aria-hidden
        className="absolute inset-0 hidden bg-gradient-to-r from-ink-950/90 via-ink-950/40 to-transparent sm:block"
      />
      <div aria-hidden className="absolute inset-0 bg-grid opacity-20 mix-blend-soft-light" />
      <div
        aria-hidden
        className="absolute -left-32 -top-32 size-[34rem] rounded-full bg-brand-600/25 blur-[130px]"
      />
      <div
        aria-hidden
        className="absolute right-[-12rem] top-10 size-[30rem] rounded-full bg-cyan-500/15 blur-[120px]"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink-950 to-transparent"
      />
      </div>

      <div className="container-page relative z-10 grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:py-24">
        <div className="max-w-xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[12px] font-semibold text-white/80 backdrop-blur">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-cyan-400 opacity-75 motion-reduce:hidden" />
              <span className="relative inline-flex size-1.5 rounded-full bg-cyan-400" />
            </span>
            {c.eyebrow}
          </span>

          <h1 className="mt-5 font-display text-[2.15rem] font-extrabold leading-[1.06] tracking-tight sm:text-5xl lg:text-[3.35rem]">
            {c.h1a} <span className="text-gradient">{c.h1b}</span>
          </h1>

          <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-white/70 sm:text-base">
            {c.lead}
          </p>

          <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
            <Button asChild variant="light" size="xl">
              <Link href={href(locale, "contact")}>
                <WhatsAppIcon className="size-4 text-[#1faa53]" />
                {c.primary}
              </Link>
            </Button>
            <Button asChild variant="outline-light" size="xl">
              <Link href={href(locale, "pricing")}>
                {c.secondary}
                <ArrowRight aria-hidden />
              </Link>
            </Button>
          </div>

          <ul className="mt-7 flex flex-col gap-2.5 text-[13.5px] text-white/70 sm:flex-row sm:flex-wrap sm:gap-x-5">
            {c.points.map((point) => (
              <li key={point.label} className="inline-flex items-center gap-2">
                <point.icon aria-hidden className="size-4 shrink-0 text-cyan-400" />
                {point.label}
              </li>
            ))}
          </ul>
        </div>

        {/* Action column: quick links, hours and direct contact. */}
        <div className="relative">
          <div className="rounded-3xl border border-white/15 bg-ink-950/45 p-5 shadow-[0_18px_50px_-24px_rgba(0,0,0,0.9)] backdrop-blur-md sm:p-6">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/45">
                {c.cardTitle}
              </p>
              <ShieldCheck aria-hidden className="size-4 text-brand-300" />
            </div>

            <ul className="mt-4 flex flex-col gap-2.5">
              {c.cards.map((card) => (
                <li key={card.label}>
                  <Link
                    href={href(locale, card.route)}
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3.5 transition hover:border-white/25 hover:bg-white/[0.09]"
                  >
                    <span className="flex flex-col">
                      <span className="font-display text-[15px] font-bold text-white">
                        {card.label}
                      </span>
                      <span className="text-[12.5px] text-white/55">{card.detail}</span>
                    </span>
                    <ArrowRight
                      aria-hidden
                      className="size-4 shrink-0 text-white/40 transition group-hover:translate-x-0.5 group-hover:text-white"
                    />
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-cyan-400/25 bg-cyan-400/[0.08] px-4 py-3">
              <span className="text-[12.5px] font-semibold text-white/75">
                {c.responseLabel}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[12.5px] font-bold text-cyan-300">
                {c.responseValue}
              </span>
            </div>
          </div>

          <div className="mt-3 flex flex-col gap-2 sm:flex-row">
            <a
              href={whatsappLink(t.whatsapp.hero, locale)}
              {...(publishedPhone ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#1faa53] px-4 py-3 text-[13.5px] font-semibold text-white transition hover:bg-[#178f46]"
            >
              {publishedPhone ? (
                <WhatsAppIcon className="size-4" />
              ) : (
                <ArrowRight aria-hidden className="size-4" />
              )}
              {publishedPhone ? t.header.whatsappUs : t.actions.getQuote}
            </a>
            <a
              href={telLink(locale)}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-[13.5px] font-semibold text-white transition hover:bg-white/10"
            >
              <Phone aria-hidden className="size-4" />
              {publishedPhone || t.nav.contact}
            </a>
          </div>

          <p className="mt-3 text-center text-[12px] text-white/45">{c.trust}</p>
          {/* The backdrop shows the work, not a specific job — say so plainly. */}
          <p className="mt-2 text-center text-[10.5px] tracking-wide text-white/30">
            {heroImageryLabel[locale]}
          </p>
        </div>
      </div>

      {/*
        Universal search. Full container width so it stays long on a laptop, and
        the first interactive element after the headline — the site answers
        questions directly, it is not only a brochure.
      */}
      <div className="relative z-10 border-t border-white/10 bg-ink-950/60 backdrop-blur-md">
        <div className="container-page py-6 sm:py-8">
          <div className="mx-auto max-w-4xl">
            <HeroSearch locale={locale} />
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-white/45">
              <p>
                {locale === "en"
                  ? "Every service, fault, price, calculator and guide on this site — in English, Bahasa Malaysia and Chinese."
                  : locale === "ms"
                    ? "Setiap servis, kerosakan, harga, kalkulator dan panduan di laman ini — dalam Bahasa Malaysia, Inggeris dan Cina."
                    : "本站所有服务、故障、价格、计算器与指南，支持中文、英文与马来文。"}
              </p>
              <Link
                href={`${searchPath(locale)}#assistant`}
                className="inline-flex items-center gap-1.5 font-semibold text-white/70 underline-offset-4 transition hover:text-white hover:underline"
              >
                <Sparkles aria-hidden className="size-3.5" />
                {searchUi[locale].assistantTitle}
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/*
        Proof strip: overlaps the section edge so the hero does not end in dead
        space. These are commitments the business controls — no customer counts
        or star ratings, because there are no verified ones yet.
      */}
      <div className="relative z-10 border-t border-white/10 bg-ink-950/55 backdrop-blur-md">
        <div className="container-page">
          <ul className="grid grid-cols-2 divide-white/10 sm:grid-cols-4 sm:divide-x">
            {c.strip.map((item) => (
              <li
                key={item.label}
                className="flex flex-col gap-1 px-1 py-4 sm:items-center sm:px-4 sm:py-5"
              >
                <span className="font-display text-[15px] font-bold leading-none text-white">
                  {item.value}
                </span>
                <span className="text-[11.5px] leading-tight text-white/45">{item.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
