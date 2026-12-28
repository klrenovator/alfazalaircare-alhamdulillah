import { Mail, MessageCircleQuestion, Phone } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { HomeCta } from "@/components/sections/home-cta";
import { JsonLd } from "@/components/json-ld";
import { WhatsAppIcon } from "@/components/icons/whatsapp";
import { Button } from "@/components/ui/button";
import { FaqList } from "@/components/faq-list";
import { faqs } from "@/lib/content/faqs";
import { dictionaries } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/config";
import { href } from "@/lib/i18n/routes";
import { mailtoLink, publishedPhone, telLink, whatsappLink } from "@/lib/site";
import { GuideBand } from "@/components/sections/guide-links";
import { guideSet } from "@/lib/content/guides";
import { graph, getFaqSchema, getBreadcrumbSchema } from "@/lib/structured-data";

const copy = {
  en: {
    eyebrow: "FAQs",
    title: "Everything customers ask before booking",
    description:
      "Price, timing, warranty, gas, brands, commercial work and what happens on the day. If your question is not here, WhatsApp us — a person answers.",
    sectionTitle: "Every question we actually get asked",
    sidebarTitle: "Question not answered?",
    sidebarBody:
      "Send a photo and a sentence about what is happening. You will get a real answer, not a template.",
    ask: "Ask on WhatsApp",
    groups: ["Prices and what is included", "Booking, timing and warranty", "Gas, brands and commercial work"],
  },
  ms: {
    eyebrow: "Soalan lazim",
    title: "Semua yang pelanggan tanya sebelum menempah",
    description:
      "Harga, masa, waranti, gas, jenama, kerja komersial dan apa yang berlaku pada hari itu. Jika soalan anda tiada di sini, WhatsApp kami — seorang manusia akan menjawab.",
    sectionTitle: "Setiap soalan yang benar-benar kami terima",
    sidebarTitle: "Soalan tidak terjawab?",
    sidebarBody:
      "Hantar gambar dan satu ayat tentang apa yang berlaku. Anda akan dapat jawapan sebenar, bukan templat.",
    ask: "Tanya di WhatsApp",
    groups: ["Harga dan apa yang termasuk", "Tempahan, masa dan waranti", "Gas, jenama dan kerja komersial"],
  },
  zh: {
    eyebrow: "常见问题",
    title: "客户预约前最常问的事",
    description:
      "价格、时间、保修、冷媒、品牌、商业工程，以及当天会发生什么。若您的问题不在这里，请 WhatsApp 我们 —— 由真人回复。",
    sectionTitle: "客户真正问过我们的每个问题",
    sidebarTitle: "问题没被解答？",
    sidebarBody: "发一张照片，用一句话说明情况。您会得到真正的答案，而不是模板。",
    ask: "在 WhatsApp 询问",
    groups: ["价格与包含项目", "预约、时间与保修", "冷媒、品牌与商业工程"],
  },
};

export function FaqPage({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  const c = copy[locale];

  const faqGuides = guideSet("faq", 3);
  const guidesHeading = locale === "en" ? "Guides worth reading first" : locale === "ms" ? "Panduan yang patut dibaca dahulu" : "建议先读这几篇";
  const guidesIntro = locale === "en" ? "The long answers to the questions this page raises — straight from the technicians." : locale === "ms" ? "Jawapan panjang kepada soalan yang timbul di halaman ini — terus daripada juruteknik." : "这一页引出的问题的完整解答 —— 来自技师本人。";
  const items = faqs[locale];
  const groupSizes = [3, 4, items.length - 7];

  return (
    <>
      <JsonLd
        id="faq-page-schema"
        data={graph([
          getFaqSchema(items, href(locale, "faq")),
          getBreadcrumbSchema([
            { name: t.nav.home, path: href(locale, "home") },
            { name: t.nav.faq, path: href(locale, "faq") },
          ]),
        ])}
      />

      <PageHeader
        eyebrow={c.eyebrow}
        title={c.title}
        description={c.description}
        homeLabel={t.a11y.home}
        breadcrumbLabel={t.a11y.breadcrumb}
        breadcrumbs={[
          { name: t.a11y.home, href: href(locale, "home") },
          { name: t.nav.faq },
        ]}
      />

      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_20rem] lg:gap-14">
          <div>
            {/*
              A visible h2 is required for heading order: accordion triggers
              are wrapped in <h3>, so an h1 followed directly by h3 is a
              skipped level for screen readers and Lighthouse.
            */}
            <h2 className="font-display text-xl font-bold text-ink-950">
              {c.sectionTitle}
            </h2>
            {/*
              Answers render open, not behind an accordion. Collapsed text is
              absent from the served HTML, and this is the page whose whole job
              is to answer questions — for a reader without JavaScript as much
              as for a crawler.
            */}
            <div className="mt-6 flex flex-col gap-8">
              {groupSizes.map((size, groupIndex) => {
                const start = groupSizes.slice(0, groupIndex).reduce((a, b) => a + b, 0);
                const group = items.slice(start, start + size);
                if (group.length === 0) return null;
                return (
                  <div key={c.groups[groupIndex]}>
                    <h3 className="font-display text-[15px] font-bold uppercase tracking-[0.08em] text-brand-700">
                      {c.groups[groupIndex]}
                    </h3>
                    <FaqList items={group} />
                  </div>
                );
              })}
            </div>
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-border bg-muted/60 p-5">
              <span className="inline-flex size-10 items-center justify-center rounded-xl bg-white text-brand-700 shadow-soft ring-1 ring-border">
                <MessageCircleQuestion aria-hidden className="size-5" />
              </span>
              <p className="mt-3 font-display text-sm font-bold text-ink-950">
                {c.sidebarTitle}
              </p>
              <p className="mt-1 text-[13px] leading-relaxed text-ink-600">{c.sidebarBody}</p>
              <div className="mt-4 flex flex-col gap-2">
                <Button asChild variant="whatsapp" size="sm" className="h-10">
                  <a
                    href={whatsappLink(t.whatsapp.general, locale)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <WhatsAppIcon className="size-4" />
                    {c.ask}
                  </a>
                </Button>
                <Button asChild variant="outline" size="sm" className="h-10 bg-white">
                  <a href={telLink(locale)}>
                    <Phone aria-hidden />
                    {publishedPhone || t.nav.contact}
                  </a>
                </Button>
                <Button asChild variant="ghost" size="sm" className="h-10">
                  <a href={mailtoLink(t.email.general, t.email.body)}>
                    <Mail aria-hidden />
                    {t.actions.email}
                  </a>
                </Button>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <GuideBand locale={locale} posts={faqGuides} heading={guidesHeading} description={guidesIntro} />

      <HomeCta locale={locale} />
    </>
  );
}
