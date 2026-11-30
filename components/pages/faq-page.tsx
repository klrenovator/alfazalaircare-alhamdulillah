import { MessageCircleQuestion, Phone } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { HomeCta } from "@/components/sections/home-cta";
import { JsonLd } from "@/components/json-ld";
import { WhatsAppIcon } from "@/components/icons/whatsapp";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs } from "@/lib/content/faqs";
import { dictionaries } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/config";
import { href } from "@/lib/i18n/routes";
import { siteConfig, telLink, whatsappLink } from "@/lib/site";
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
  },
};

export function FaqPage({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  const c = copy[locale];
  const items = faqs[locale];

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
            <Accordion type="single" collapsible className="mt-4 flex flex-col gap-2.5">
            {items.map((faq, index) => (
              <AccordionItem key={faq.question} value={`faq-${index}`}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
            </Accordion>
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
                    href={whatsappLink(t.whatsapp.general)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <WhatsAppIcon className="size-4" />
                    {c.ask}
                  </a>
                </Button>
                <Button asChild variant="outline" size="sm" className="h-10 bg-white">
                  <a href={telLink}>
                    <Phone aria-hidden />
                    {siteConfig.phoneDisplay}
                  </a>
                </Button>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <HomeCta locale={locale} />
    </>
  );
}
