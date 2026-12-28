import { Clock, Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { QuoteForm } from "@/components/quote-form";
import { WhatsAppIcon } from "@/components/icons/whatsapp";
import { SectionHeading } from "@/components/section-heading";
import { SeeAlso } from "@/components/seo/see-also";
import { hubLinks } from "@/lib/seo/related";
import { Button } from "@/components/ui/button";
import { dictionaries } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/config";
import { href } from "@/lib/i18n/routes";
import {
  addressLine,
  mailtoLink,
  mapsLink,
  publishedPhone,
  siteConfig,
  telLink,
  whatsappLink,
} from "@/lib/site";

const copy = {
  en: {
    eyebrow: "Contact",
    title: "Tell us what is wrong — we will tell you what it takes",
    description:
      "Send us the area, the number of units and a photo if you have one — that is usually all we need to price the job. Use the form below, or email us.",
    whatsappTitle: "WhatsApp",
    whatsappBody: "Messages are answered during working hours, Mon–Sat 9am–7pm.",
    callTitle: "Call",
    callBody: "Speak to us directly during opening hours.",
    emailTitle: "Email",
    emailBody: "For maintenance contracts, quotations and documentation.",
    addressTitle: "Address",
    addressNote: "Visits are booked ahead — message us before dropping by.",
    addressCta: "Open in Google Maps",
    hoursTitle: "Hours",
    hoursBody: "Monday to Saturday, 9am – 7pm. Messages sent later are answered the next working morning.",
    areaTitle: "Coverage",
    areaBody: "Kuala Lumpur and Selangor. Coverage confirmed at booking.",
    formTitle: "Request a quotation",
    formBody:
      "Fill this in and we will reply with availability and a starting price. The final figure is confirmed on site, in writing, before any work begins.",
    formNote: "Prefer to talk? Leave your number in the form and note a good time to call.",
  },
  ms: {
    eyebrow: "Hubungi",
    title: "Beritahu kami masalahnya — kami beritahu apa yang diperlukan",
    description:
      "Hantar kawasan anda, bilangan unit dan gambar jika ada — biasanya itu sahaja yang kami perlukan untuk memberi harga. Gunakan borang di bawah, atau e-mel kami.",
    whatsappTitle: "WhatsApp",
    whatsappBody: "Mesej dibalas pada waktu bekerja, Isnin–Sabtu 9 pagi–7 malam.",
    callTitle: "Hubungi",
    callBody: "Bercakap dengan kami terus pada waktu operasi.",
    emailTitle: "E-mel",
    emailBody: "Untuk kontrak penyelenggaraan, sebut harga dan dokumentasi.",
    addressTitle: "Alamat",
    addressNote: "Lawatan ditempah lebih awal — hubungi kami sebelum datang.",
    addressCta: "Buka dalam Google Maps",
    hoursTitle: "Waktu",
    hoursBody: "Isnin hingga Sabtu, 9 pagi – 7 malam. Mesej selepas itu dijawab pagi bekerja berikutnya.",
    areaTitle: "Liputan",
    areaBody: "Kuala Lumpur dan Selangor. Liputan disahkan semasa tempahan.",
    formTitle: "Minta sebut harga",
    formBody:
      "Isi borang ini dan kami akan membalas dengan ketersediaan dan harga permulaan. Angka akhir disahkan di lokasi, secara bertulis, sebelum apa-apa kerja bermula.",
    formNote: "Lebih suka bercakap? Masukkan nombor anda dalam borang dan nyatakan waktu yang sesuai untuk dihubungi.",
  },
  zh: {
    eyebrow: "联系我们",
    title: "告诉我们哪里出问题 —— 我们告诉您该怎么处理",
    description:
      "把地区、机器数量，以及若有照片一并发来 —— 通常这样就够我们给您报价。请使用下方表单，或电邮我们。",
    whatsappTitle: "WhatsApp",
    whatsappBody: "工作时间（周一至周六 上午9点–晚上7点）内回复。",
    callTitle: "致电",
    callBody: "营业时间内可直接通话。",
    emailTitle: "电邮",
    emailBody: "适用于保养合约、报价与文件往来。",
    addressTitle: "地址",
    addressNote: "上门服务需提前预约 —— 到访前请先联络我们。",
    addressCta: "在 Google 地图打开",
    hoursTitle: "营业时间",
    hoursBody: "周一至周六 上午9点 – 晚上7点。之后发来的信息，会在下一个工作日上午回复。",
    areaTitle: "服务范围",
    areaBody: "吉隆坡与雪兰莪。预约时确认覆盖。",
    formTitle: "索取报价",
    formBody:
      "填写以下表单，我们会回复可预约时段与起价。最终金额会在现场、动工前以书面确认。",
    formNote: "想直接谈？在表单留下号码，并注明方便通话的时间。",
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
            {/* Phone and WhatsApp cards appear only once the owner confirms the number. */}
            {publishedPhone && (
              <>
            <a
              href={whatsappLink(t.whatsapp.general, locale)}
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
                  {publishedPhone}
                </span>
              </span>
            </a>

            <a
              href={telLink(locale)}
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
                  {publishedPhone}
                </span>
              </span>
            </a>
              </>
            )}

            <a
              href={mailtoLink(t.email.general, t.email.body)}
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
              <a
                href={mapsLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-3 rounded-2xl border border-border bg-muted/40 p-4 transition hover:border-brand-200 sm:col-span-2 lg:col-span-1"
              >
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-white text-ink-600 ring-1 ring-border">
                  <MapPin aria-hidden className="size-4" />
                </span>
                <span>
                  <span className="block text-[13px] font-bold text-ink-900">{c.addressTitle}</span>
                  <span className="mt-0.5 block text-[13px] font-semibold leading-relaxed text-ink-900">
                    {addressLine(locale)}
                  </span>
                  <span className="mt-0.5 block text-[12px] leading-relaxed text-ink-600">
                    {c.addressNote}
                  </span>
                  <span className="mt-1 block text-[12px] font-semibold text-brand-700 group-hover:underline">
                    {c.addressCta} →
                  </span>
                </span>
              </a>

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

            {/* Who you are calling, before the form asks for a number. */}
            <SeeAlso
              locale={locale}
              className="mt-6"
              links={hubLinks(locale, ["about", "faq", "services", "areas"])}
            />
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
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1">
              <Button asChild variant="ghost" size="sm" className="px-0">
                <a
                  href={whatsappLink(t.whatsapp.general, locale)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon className="size-3.5 text-[#1faa53]" />
                  {t.actions.whatsapp}
                </a>
              </Button>
              <Button asChild variant="ghost" size="sm" className="px-0">
                <a href={mailtoLink(t.email.general, t.email.body)}>
                  <Mail aria-hidden className="size-3.5 text-brand-700" />
                  {t.actions.email}
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
