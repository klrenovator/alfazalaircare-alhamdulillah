import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  BadgeCheck,
  CalendarClock,
  CheckCircle2,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/icons/whatsapp";
import { dictionaries } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/config";
import { href } from "@/lib/i18n/routes";
import { siteConfig, telLink, whatsappLink } from "@/lib/site";
import { heroImage } from "@/components/media/illustration";

const copy = {
  en: {
    eyebrow: "Klang Valley · Same-day slots available",
    h1a: "Cold air back in your home —",
    h1b: "without the guesswork.",
    lead: "Air-cond servicing, chemical wash, repair and installation across Kuala Lumpur and Selangor. Priced up front, explained properly, and backed by a written workmanship warranty.",
    primary: "Get a free quote",
    secondary: "See prices",
    points: [
      { icon: BadgeCheck, label: "Trained, uniformed technicians" },
      { icon: CheckCircle2, label: "Fixed price agreed before we start" },
      { icon: CalendarClock, label: "Same-day & next-day slots" },
    ],
    trust: "Free site inspection · Written quote before work · No hidden charges",
    cardTitle: "What we do most",
    cards: [
      { label: "Chemical wash", detail: "Deep coil clean", route: "chemicalWash" as const },
      { label: "Repair & gas", detail: "Diagnosed properly", route: "repair" as const },
      { label: "Installation", detail: "Done to spec", route: "installation" as const },
    ],
    responseLabel: "Typical WhatsApp reply",
    responseValue: "within 15 min",
    strip: [
      { value: "RM 99", label: "Service from" },
      { value: "RM 160", label: "Chemical wash from" },
      { value: "15 min", label: "Typical WhatsApp reply" },
      { value: "KL + Selangor", label: "Coverage, confirmed per booking" },
    ],
  },
  ms: {
    eyebrow: "Lembah Klang · Slot hari sama tersedia",
    h1a: "Udara sejuk kembali di rumah anda —",
    h1b: "tanpa tekaan.",
    lead: "Servis aircond, cuci kimia, pembaikan dan pemasangan di seluruh Kuala Lumpur dan Selangor. Harga dinyatakan awal, diterangkan dengan jelas, dan disokong waranti kerja bertulis.",
    primary: "Dapatkan sebut harga percuma",
    secondary: "Lihat harga",
    points: [
      { icon: BadgeCheck, label: "Juruteknik terlatih dan beruniform" },
      { icon: CheckCircle2, label: "Harga tetap dipersetujui sebelum bermula" },
      { icon: CalendarClock, label: "Slot hari sama & esok" },
    ],
    trust: "Pemeriksaan tapak percuma · Sebut harga bertulis sebelum kerja · Tiada caj tersembunyi",
    cardTitle: "Yang paling kerap kami buat",
    cards: [
      { label: "Cuci kimia", detail: "Cucian gegelung mendalam", route: "chemicalWash" as const },
      { label: "Baiki & gas", detail: "Didiagnosis dengan betul", route: "repair" as const },
      { label: "Pemasangan", detail: "Ikut spesifikasi", route: "installation" as const },
    ],
    responseLabel: "Balasan WhatsApp biasa",
    responseValue: "dalam 15 minit",
    strip: [
      { value: "RM 99", label: "Servis dari" },
      { value: "RM 160", label: "Cuci kimia dari" },
      { value: "15 minit", label: "Balasan WhatsApp biasa" },
      { value: "KL + Selangor", label: "Liputan, disahkan setiap tempahan" },
    ],
  },
  zh: {
    eyebrow: "巴生谷 · 可安排当日上门",
    h1a: "把冷气带回您家 —",
    h1b: "不再靠猜。",
    lead: "吉隆坡与雪兰莪全境的空调保养、化学清洗、维修与安装。价格先说清楚，工序讲明白，施工附书面保修。",
    primary: "免费获取报价",
    secondary: "查看价格",
    points: [
      { icon: BadgeCheck, label: "受训并穿制服的技师" },
      { icon: CheckCircle2, label: "动工前先敲定固定价格" },
      { icon: CalendarClock, label: "当日与次日时段" },
    ],
    trust: "免费上门检查 · 动工前书面报价 · 绝无隐藏收费",
    cardTitle: "我们最常做的",
    cards: [
      { label: "化学清洗", detail: "深入清洗盘管", route: "chemicalWash" as const },
      { label: "维修与冷媒", detail: "正规诊断", route: "repair" as const },
      { label: "安装", detail: "按规范施工", route: "installation" as const },
    ],
    responseLabel: "WhatsApp 平均回复",
    responseValue: "15 分钟内",
    strip: [
      { value: "RM 99", label: "保养起价" },
      { value: "RM 160", label: "化学清洗起价" },
      { value: "15 分钟", label: "WhatsApp 平均回复" },
      { value: "KL + Selangor", label: "覆盖范围，每次预约确认" },
    ],
  },
};

export function HomeHero({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  const c = copy[locale];

  return (
    <section className="relative overflow-hidden bg-ink-950 text-white">
      <div aria-hidden className="absolute inset-0 bg-grid opacity-70" />
      <div
        aria-hidden
        className="absolute -left-32 -top-32 size-[34rem] rounded-full bg-brand-600/25 blur-[130px]"
      />
      <div
        aria-hidden
        className="absolute right-[-12rem] top-10 size-[30rem] rounded-full bg-teal-500/15 blur-[120px]"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink-950 to-transparent"
      />

      <div className="container-page relative grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:py-24">
        <div className="max-w-xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[12px] font-semibold text-white/80 backdrop-blur">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-teal-400 opacity-75 motion-reduce:hidden" />
              <span className="relative inline-flex size-1.5 rounded-full bg-teal-400" />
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
                <point.icon aria-hidden className="size-4 shrink-0 text-teal-400" />
                {point.label}
              </li>
            ))}
          </ul>
        </div>

        {/* Right-hand column: hero image, then the quick-action card cluster */}
        <div className="relative">
          {/*
            Hero media. A still image is the LCP element — never the video.
            `priority` is set so the still is preloaded; the optional looping
            clip (public/images/hero/hero-loop.mp4) is decorative, muted and
            disabled for reduced-motion users. If the file is absent the
            <video> simply shows the poster and nothing breaks.
          */}
          <div className="relative mb-3 overflow-hidden rounded-3xl border border-white/12">
            <div className="relative aspect-[16/10] w-full bg-ink-900">
              <Image
                src={heroImage.src}
                alt={heroImage.alt[locale]}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 520px"
                className="object-cover"
              />
              <video
                className="absolute inset-0 size-full object-cover motion-reduce:hidden"
                poster={heroImage.src}
                autoPlay
                muted
                loop
                playsInline
                preload="none"
                aria-hidden
                tabIndex={-1}
              >
                <source src="/images/hero/hero-loop.mp4" type="video/mp4" />
              </video>
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent"
              />
              <span className="absolute bottom-2.5 right-3 rounded-md bg-black/45 px-1.5 py-0.5 text-[10px] font-medium tracking-wide text-white/70 backdrop-blur-sm">
                {locale === "en"
                  ? "Illustrative image"
                  : locale === "ms"
                    ? "Imej ilustrasi"
                    : "示意图"}
              </span>
            </div>
          </div>

          <div className="rounded-3xl border border-white/12 bg-white/[0.04] p-5 backdrop-blur-sm sm:p-6">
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

            <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-teal-400/25 bg-teal-400/[0.08] px-4 py-3">
              <span className="text-[12.5px] font-semibold text-white/75">
                {c.responseLabel}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[12.5px] font-bold text-teal-300">
                <span className="relative flex size-1.5">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-teal-300 opacity-75 motion-reduce:hidden" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-teal-300" />
                </span>
                {c.responseValue}
              </span>
            </div>
          </div>

          <div className="mt-3 flex flex-col gap-2 sm:flex-row">
            <a
              href={whatsappLink(t.whatsapp.hero)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#1faa53] px-4 py-3 text-[13.5px] font-semibold text-white transition hover:bg-[#178f46]"
            >
              <WhatsAppIcon className="size-4" />
              {t.header.whatsappUs}
            </a>
            <a
              href={telLink}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-[13.5px] font-semibold text-white transition hover:bg-white/10"
            >
              <Phone aria-hidden className="size-4" />
              {siteConfig.phoneDisplay}
            </a>
          </div>

          <p className="mt-3 text-center text-[12px] text-white/45">{c.trust}</p>
        </div>
      </div>

      {/*
        Proof strip: overlaps the section edge so the hero does not end in dead
        space. These are commitments the business controls — no customer counts
        or star ratings, because there are no verified ones yet.
      */}
      <div className="relative border-t border-white/10 bg-white/[0.03]">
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
