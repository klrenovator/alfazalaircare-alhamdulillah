import { Clock, Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { QuoteForm } from "@/components/quote-form";
import { WhatsAppIcon } from "@/components/icons/whatsapp";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { dictionaries } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/config";
import { href } from "@/lib/i18n/routes";
import { siteConfig, telLink, whatsappLink } from "@/lib/site";

const copy = {
  en: {
    eyebrow: "Contact",
    title: "Tell us what is wrong — we will tell you what it takes",
    description:
      "WhatsApp is the fastest way to reach us. Send your area, the number of units and a photo if you have one. A form is below if you prefer.",
    whatsappTitle: "WhatsApp",
    whatsappBody: "Fastest reply, usually within 15 minutes during working hours.",
    callTitle: "Call",
    callBody: "Speak to us directly during opening hours.",
    emailTitle: "Email",
    emailBody: "For maintenance contracts, quotations and documentation.",
    hoursTitle: "Hours",
    hoursBody: "Monday to Saturday, 9am – 7pm. Messages sent later are answered the next working morning.",
    areaTitle: "Coverage",
    areaBody: "Kuala Lumpur and Selangor. Coverage confirmed at booking.",
    formTitle: "Request a quotation",
    formBody:
      "Fill this in and we will reply with availability and a starting price. The final figure is confirmed on site, in writing, before any work begins.",
    formNote: "Prefer to talk? WhatsApp is faster than the form.",
  },
  ms: {
    eyebrow: "Hubungi",
    title: "Beritahu kami masalahnya — kami beritahu apa yang diperlukan",
    description:
      "WhatsApp ialah cara terpantas untuk menghubungi kami. Hantar kawasan anda, bilangan unit dan gambar jika ada. Borang disediakan di bawah jika anda lebih suka.",
    whatsappTitle: "WhatsApp",
    whatsappBody: "Balasan terpantas, biasanya dalam 15 minit pada waktu bekerja.",
    callTitle: "Hubungi",
    callBody: "Bercakap dengan kami terus pada waktu operasi.",
    emailTitle: "E-mel",
    emailBody: "Untuk kontrak penyelenggaraan, sebut harga dan dokumentasi.",
    hoursTitle: "Waktu",
    hoursBody: "Isnin hingga Sabtu, 9 pagi – 7 malam. Mesej selepas itu dijawab pagi bekerja berikutnya.",
    areaTitle: "Liputan",
    areaBody: "Kuala Lumpur dan Selangor. Liputan disahkan semasa tempahan.",
    formTitle: "Minta sebut harga",
    formBody:
      "Isi borang ini dan kami akan membalas dengan ketersediaan dan harga permulaan. Angka akhir disahkan di lokasi, secara bertulis, sebelum apa-apa kerja bermula.",
    formNote: "Lebih suka bercakap? WhatsApp lebih pantas daripada borang.",
  },
  zh: {
    eyebrow: "联系我们",
    title: "告诉我们哪里出问题 —— 我们告诉您该怎么处理",
    description:
      "WhatsApp 是最快的联系方式。请告知地区、机器数量，若有照片也一并发来。偏好填表的话，下方有表单。",
    whatsappTitle: "WhatsApp",
    whatsappBody: "回复最快，工作时间内平均 15 分钟。",
    callTitle: "致电",
    callBody: "营业时间内可直接通话。",
    emailTitle: "电邮",
    emailBody: "适用于保养合约、报价与文件往来。",
    hoursTitle: "营业时间",
    hoursBody: "周一至周六 上午9点 – 晚上7点。之后发来的信息，会在下一个工作日上午回复。",
    areaTitle: "服务范围",
    areaBody: "吉隆坡与雪兰莪。预约时确认覆盖。",
    formTitle: "索取报价",
    formBody:
      "填写以下表单，我们会回复可预约时段与起价。最终金额会在现场、动工前以书面确认。",
    formNote: "想直接谈？WhatsApp 比表单更快。",
  },
};

export function ContactPage({
  locale,
  defaultService,
}: {
  locale: Locale;
  defaultService?: string;
}) {
  const t = dictionaries[locale];
  const c = copy[locale];

  return (
    <>
      <PageHeader
        eyebrow={c.eyebrow}
        title={c.title}
        description={c.description}
        homeLabel={t.a11y.home}
        breadcrumbLabel={t.a11y.breadcrumb}
        breadcrumbs={[
          { name: t.a11y.home, href: href(locale, "home") },
          { name: t.nav.contact },
        ]}
      />

      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="container-page grid gap-8 lg:grid-cols-[22rem_1fr] lg:gap-12">
          {/* Contact channels */}
          <div className="space-y-2.5">
            <a
              href={whatsappLink(t.whatsapp.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-3 rounded-2xl border border-[#1faa53]/25 bg-[#1faa53]/[0.06] p-4 transition hover:border-[#1faa53]/45 hover:bg-[#1faa53]/[0.1]"
            >
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#1faa53] text-white">
                <WhatsAppIcon className="size-5" />
              </span>
              <span>
                <span className="block font-display text-[14.5px] font-bold text-ink-950">
                  {c.whatsappTitle}
                </span>
                <span className="mt-0.5 block text-[12.5px] leading-relaxed text-ink-600">
                  {c.whatsappBody}
                </span>
                <span className="mt-1 block text-[13px] font-semibold text-[#128c43]">
                  {siteConfig.phoneDisplay}
                </span>
              </span>
            </a>

            <a
              href={telLink}
              className="group flex items-start gap-3 rounded-2xl border border-border bg-white p-4 transition hover:border-brand-200 hover:shadow-soft"
            >
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                <Phone aria-hidden className="size-5" />
              </span>
              <span>
                <span className="block font-display text-[14.5px] font-bold text-ink-950">
                  {c.callTitle}
                </span>
                <span className="mt-0.5 block text-[12.5px] leading-relaxed text-ink-600">
                  {c.callBody}
                </span>
                <span className="mt-1 block text-[13px] font-semibold text-brand-700">
                  {siteConfig.phoneDisplay}
                </span>
              </span>
            </a>

            <a
              href={`mailto:${siteConfig.email}`}
              className="group flex items-start gap-3 rounded-2xl border border-border bg-white p-4 transition hover:border-brand-200 hover:shadow-soft"
            >
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                <Mail aria-hidden className="size-5" />
              </span>
              <span className="min-w-0">
                <span className="block font-display text-[14.5px] font-bold text-ink-950">
                  {c.emailTitle}
                </span>
                <span className="mt-0.5 block text-[12.5px] leading-relaxed text-ink-600">
                  {c.emailBody}
                </span>
                <span className="mt-1 block break-all text-[13px] font-semibold text-brand-700">
                  {siteConfig.email}
                </span>
              </span>
            </a>

            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
              <div className="flex items-start gap-3 rounded-2xl border border-border bg-muted/40 p-4">
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-white text-ink-600 ring-1 ring-border">
                  <Clock aria-hidden className="size-4" />
                </span>
                <span>
                  <span className="block text-[13px] font-bold text-ink-900">
                    {c.hoursTitle}
                  </span>
                  <span className="mt-0.5 block text-[12px] leading-relaxed text-ink-600">
                    {c.hoursBody}
                  </span>
                </span>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-border bg-muted/40 p-4">
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-white text-ink-600 ring-1 ring-border">
                  <MapPin aria-hidden className="size-4" />
                </span>
                <span>
                  <span className="block text-[13px] font-bold text-ink-900">
                    {c.areaTitle}
                  </span>
                  <span className="mt-0.5 block text-[12px] leading-relaxed text-ink-600">
                    {c.areaBody}
                  </span>
                </span>
              </div>
            </div>
          </div>

          {/* Form */}
          <div id="quote" className="scroll-mt-24 rounded-2xl border border-border bg-white p-5 shadow-soft sm:p-7">
            <SectionHeading
              align="left"
              as="h2"
              title={c.formTitle}
              description={c.formBody}
            />
            <div className="mt-5">
              <QuoteForm locale={locale} defaultService={defaultService} />
            </div>
            <p className="mt-4 inline-flex items-center gap-1.5 text-[12px] text-ink-500">
              <MessageSquare aria-hidden className="size-3.5" />
              {c.formNote}
            </p>
            <Button asChild variant="ghost" size="sm" className="mt-2 px-0">
              <a
                href={whatsappLink(t.whatsapp.general)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon className="size-3.5 text-[#1faa53]" />
                {t.actions.whatsapp}
              </a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
