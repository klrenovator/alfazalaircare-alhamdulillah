import Link from "next/link";
import { MessageCircleQuestion, Phone } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/icons/whatsapp";
import { SectionHeading } from "@/components/section-heading";
import { faqs } from "@/lib/data/faqs";
import { siteConfig, telLink, whatsappLink } from "@/lib/site";

interface FaqSectionProps {
  /** Limit the number shown (home page shows 6). */
  limit?: number;
  showHeading?: boolean;
  withSidebar?: boolean;
}

export function FaqSection({
  limit,
  showHeading = true,
  withSidebar = true,
}: FaqSectionProps) {
  const items = typeof limit === "number" ? faqs.slice(0, limit) : faqs;

  return (
    <section id="faq" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        {showHeading ? (
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              align="left"
              eyebrow="Good questions"
              title="Answers before you book"
              description="The things customers ask us most often — pricing, timing, warranty and what actually needs cleaning."
            />

            {withSidebar ? (
              <div className="mt-7 rounded-2xl border border-border bg-muted/60 p-5">
                <span className="inline-flex size-10 items-center justify-center rounded-xl bg-white text-brand-700 shadow-soft ring-1 ring-border">
                  <MessageCircleQuestion aria-hidden className="size-5" />
                </span>
                <p className="mt-3 font-display text-sm font-bold text-ink-950">
                  Still unsure?
                </p>
                <p className="mt-1 text-[13px] leading-relaxed text-ink-600">
                  Message us a photo of your unit. You&apos;ll get a straight answer
                  from someone who does this every day — not a sales pitch.
                </p>
                <div className="mt-4 flex flex-col gap-2">
                  <Button asChild variant="whatsapp" size="sm" className="h-10">
                    <a
                      href={whatsappLink("Hi Al Fazal Air Care, I have a question about: ")}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <WhatsAppIcon className="size-4" />
                      Ask on WhatsApp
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
            ) : null}
          </div>
        ) : null}

        <div className={showHeading ? "" : "lg:col-span-2 lg:mx-auto lg:max-w-3xl"}>
          <Accordion type="single" collapsible className="flex flex-col gap-2.5">
            {items.map((faq, index) => (
              <AccordionItem key={faq.question} value={`faq-${index}`}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          {typeof limit === "number" && limit < faqs.length ? (
            <div className="mt-6 text-center lg:text-left">
              <Button asChild variant="ghost">
                <Link href="/faq">Read all {faqs.length} frequently asked questions →</Link>
              </Button>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
