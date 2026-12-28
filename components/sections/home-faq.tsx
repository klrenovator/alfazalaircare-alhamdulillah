import Link from "next/link";
import { Mail, MessageCircleQuestion, Phone } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/icons/whatsapp";
import { JsonLd } from "@/components/json-ld";
import { SectionHeading } from "@/components/section-heading";
import { faqs } from "@/lib/content/faqs";
import { dictionaries } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/config";
import { href } from "@/lib/i18n/routes";
import { mailtoLink, publishedPhone, telLink, whatsappLink } from "@/lib/site";
import { faqPageSchema } from "@/lib/structured-data";

const heading = {
  en: {
    eyebrow: "Good questions",
    title: "Answers before you book",
    description:
      "What customers actually ask us about price, timing, warranty and what needs cleaning.",
    sidebarTitle: "Still unsure?",
    sidebarBody:
      "Send us a photo of your unit. You will get a straight answer from someone who does this every day — not a sales pitch.",
    ask: "Ask on WhatsApp",
    all: "Read all frequently asked questions",
  },
  ms: {
    eyebrow: "Soalan baik",
    title: "Jawapan sebelum anda menempah",
    description:
      "Apa yang pelanggan sebenarnya tanya tentang harga, masa, waranti dan apa yang perlu dicuci.",
    sidebarTitle: "Masih tidak pasti?",
    sidebarBody:
      "Hantar gambar unit anda. Anda akan dapat jawapan terus daripada orang yang buat ini setiap hari — bukan jualan.",
    ask: "Tanya di WhatsApp",
    all: "Baca semua soalan lazim",
  },
  zh: {
    eyebrow: "好问题",
    title: "预约之前，先把疑问弄清楚",
    description: "客户最常问的价格、时间、保修，以及到底哪些地方需要清洗。",
    sidebarTitle: "还不确定？",
    sidebarBody: "把机器照片传给我们。每天在做这些事的人会给您直接的答案 —— 不是推销话术。",
    ask: "在 WhatsApp 询问",
    all: "阅读全部常见问题",
  },
};

export function HomeFaq({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  const h = heading[locale];
  const items = faqs[locale].slice(0, 8);
  const all = faqs[locale];

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <JsonLd
        id="home-faq-schema"
        data={faqPageSchema(
          items.map((faq) => ({ question: faq.question, answer: faq.answer })),
          href(locale, "home"),
        )}
      />
      <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            align="left"
            eyebrow={h.eyebrow}
            title={h.title}
            description={h.description}
          />

          <div className="mt-7 rounded-2xl border border-border bg-muted/60 p-5">
            <span className="inline-flex size-10 items-center justify-center rounded-xl bg-white text-brand-700 shadow-soft ring-1 ring-border">
              <MessageCircleQuestion aria-hidden className="size-5" />
            </span>
            <p className="mt-3 font-display text-sm font-bold text-ink-950">
              {h.sidebarTitle}
            </p>
            <p className="mt-1 text-[13px] leading-relaxed text-ink-600">{h.sidebarBody}</p>
            <div className="mt-4 flex flex-col gap-2">
              <Button asChild variant="whatsapp" size="sm" className="h-10">
                <a
                  href={whatsappLink(t.whatsapp.general, locale)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon className="size-4" />
                  {h.ask}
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
        </div>

        <div>
          <Accordion type="single" collapsible className="flex flex-col gap-2.5">
            {items.map((faq, index) => (
              <AccordionItem key={faq.question} value={`faq-${index}`}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          {all.length > items.length ? (
            <div className="mt-6">
              <Button asChild variant="ghost">
                <Link href={href(locale, "faq")}>{h.all} →</Link>
              </Button>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
