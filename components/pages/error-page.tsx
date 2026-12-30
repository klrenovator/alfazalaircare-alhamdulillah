"use client";

import Link from "next/link";
import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/icons/whatsapp";
import { mailtoLink, publishedPhone, telLink, whatsappLink } from "@/lib/site";
import type { Locale } from "@/lib/i18n/config";

/**
 * The page a visitor sees when a server component throws.
 *
 * Without `app/error.tsx` and `app/global-error.tsx`, Next.js renders its own
 * development page — black on white, English only, no navigation, no phone
 * number — for a customer standing in a shop with a broken air-cond. The
 * design here is the 404's: same navy, same three languages, same escape
 * routes, plus the one thing a 404 does not need, a retry button.
 *
 * Copy is inline rather than in `dictionaries` on purpose: `app/global-error.tsx`
 * replaces the root layout, so a dictionary import that fails is exactly the
 * situation this component has to survive.
 */
const COPY = {
  en: {
    title: "Something went wrong on our side",
    body: "This page failed to load. Nothing you sent was lost, and it is not your connection — try again, and if it keeps happening, call or message us and we will take it from there.",
    retry: "Try again",
    home: "Home",
    contact: "Contact us",
    call: "Call",
    whatsapp: "WhatsApp",
    reference: "Reference",
  },
  ms: {
    title: "Ada masalah di pihak kami",
    body: "Halaman ini gagal dimuatkan. Tiada maklumat anda hilang, dan ini bukan masalah sambungan anda — cuba sekali lagi, dan jika ia berterusan, hubungi kami dan kami akan uruskan.",
    retry: "Cuba lagi",
    home: "Utama",
    contact: "Hubungi kami",
    call: "Panggil",
    whatsapp: "WhatsApp",
    reference: "Rujukan",
  },
  zh: {
    title: "我们这边出了点问题",
    body: "这个页面没有成功加载。您提交的内容没有丢失，也不是您的网络问题 —— 请重试；如果一直这样，直接打电话或发消息给我们，我们来处理。",
    retry: "重试",
    home: "首页",
    contact: "联系我们",
    call: "致电",
    whatsapp: "WhatsApp",
    reference: "错误编号",
  },
} as const satisfies Record<Locale, Record<string, string>>;

export function ErrorPage({
  locale,
  digest,
  reset,
}: {
  locale: Locale;
  /** Next.js's hash of the server error, safe to show and useful on the phone. */
  digest?: string;
  reset: () => void;
}) {
  const t = COPY[locale] ?? COPY.en;
  const home = locale === "en" ? "/" : `/${locale}`;
  const contact = locale === "en" ? "/contact" : `/${locale}/contact`;

  return (
    <main className="relative flex min-h-dvh items-center overflow-hidden bg-ink-950 text-white">
      <div aria-hidden className="absolute inset-0 bg-grid opacity-50" />
      <div
        aria-hidden
        className="absolute -left-24 top-0 size-[30rem] rounded-full bg-brand-600/20 blur-[130px]"
      />

      <div className="container-page relative py-16">
        <p className="font-display text-[11px] font-bold uppercase tracking-[0.2em] text-brand-300">
          500
        </p>

        <div className="mt-6 max-w-2xl">
          <h1 className="font-display text-2xl font-extrabold tracking-tight sm:text-[1.9rem]">
            {t.title}
          </h1>
          <p className="mt-2.5 text-[14px] leading-relaxed text-white/70">{t.body}</p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Button type="button" onClick={reset} variant="brand">
              <RefreshCw aria-hidden className="size-4" />
              {t.retry}
            </Button>
            <Button asChild variant="outline-light">
              <Link href={home}>{t.home}</Link>
            </Button>
            <Button asChild variant="outline-light">
              <Link href={contact}>{t.contact}</Link>
            </Button>
          </div>

          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-white/60">
            {publishedPhone ? (
              <li>
                <a href={telLink()} className="transition hover:text-white">
                  {t.call} · {publishedPhone}
                </a>
              </li>
            ) : null}
            <li>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition hover:text-white"
              >
                <WhatsAppIcon aria-hidden className="size-3.5" />
                {t.whatsapp}
              </a>
            </li>
            <li>
              <a href={mailtoLink()} className="transition hover:text-white">
                {mailtoLink().replace("mailto:", "")}
              </a>
            </li>
          </ul>

          {digest ? (
            <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.12em] text-white/35">
              {t.reference} {digest}
            </p>
          ) : null}
        </div>
      </div>
    </main>
  );
}
