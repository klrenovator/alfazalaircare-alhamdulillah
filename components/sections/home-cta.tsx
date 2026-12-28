import { ArrowRight, Mail, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/whatsapp";
import { dictionaries } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/config";
import { mailtoLink, publishedPhone, telLink, whatsappLink } from "@/lib/site";

const copy = {
  en: {
    eyebrow: "Ready when you are",
    title: "Tell us the area and the unit — we will handle the rest",
    body: "Send a photo, tell us how many units and where you are. You will get availability and a starting price, with the final figure confirmed before work starts.",
    primary: "WhatsApp for a quote",
    secondary: "Call us",
    email: "Email us",
    reassurance: "No obligation · Written quote before work · One month workmanship warranty",
  },
  ms: {
    eyebrow: "Sedia bila anda sedia",
    title: "Beritahu kawasan dan unit — kami uruskan selebihnya",
    body: "Hantar gambar, beritahu bilangan unit dan lokasi anda. Anda akan dapat ketersediaan dan harga permulaan, dengan angka akhir disahkan sebelum kerja bermula.",
    primary: "WhatsApp untuk sebut harga",
    secondary: "Hubungi kami",
    email: "E-mel kami",
    reassurance: "Tiada kewajipan · Sebut harga bertulis sebelum kerja · Waranti kerja tangan satu bulan",
  },
  zh: {
    eyebrow: "随时为您服务",
    title: "告诉我们地区和机型 —— 其余交给我们",
    body: "传一张照片，说明数量与所在地区。您会拿到可预约时段与起价，最终金额会在动工前确认。",
    primary: "WhatsApp 索取报价",
    secondary: "致电我们",
    email: "电邮我们",
    reassurance: "无义务 · 开工前书面报价 · 一个月工艺保修",
  },
};

export function HomeCta({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  const c = copy[locale];

  return (
    <section className="relative overflow-hidden bg-brand-700 py-14 text-white sm:py-16">
      <div aria-hidden className="absolute inset-0 bg-grid opacity-25" />
      <div
        aria-hidden
        className="absolute -left-24 -top-24 size-[26rem] rounded-full bg-white/10 blur-[100px]"
      />
      <div className="container-page relative flex flex-col items-center gap-6 text-center">
        <div className="max-w-2xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/60">
            {c.eyebrow}
          </p>
          <h2 className="mt-2.5 font-display text-2xl font-extrabold leading-tight tracking-tight sm:text-[2.1rem]">
            {c.title}
          </h2>
          <p className="mt-3 text-[14.5px] leading-relaxed text-white/80">{c.body}</p>
        </div>

        <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row">
          <a
            href={whatsappLink(t.whatsapp.general, locale)}
            {...(publishedPhone ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-white px-6 text-[15px] font-semibold text-ink-950 shadow-soft transition hover:bg-brand-50"
          >
            {publishedPhone ? (
              <WhatsAppIcon className="size-4 text-[#1faa53]" />
            ) : (
              <ArrowRight aria-hidden className="size-4 text-ink-950" />
            )}
            {publishedPhone ? c.primary : t.actions.getQuote}
          </a>
          <a
            href={telLink(locale)}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 text-[15px] font-semibold text-white backdrop-blur transition hover:bg-white/20"
          >
            <Phone aria-hidden className="size-4" />
            {publishedPhone || t.nav.contact}
          </a>
          <a
            href={mailtoLink(t.email.general, t.email.body)}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/20 px-6 text-[15px] font-semibold text-white/90 transition hover:border-white/40 hover:text-white"
          >
            <Mail aria-hidden className="size-4" />
            {c.email}
          </a>
        </div>

        <p className="text-[12px] text-white/60">{c.reassurance}</p>
      </div>
    </section>
  );
}
