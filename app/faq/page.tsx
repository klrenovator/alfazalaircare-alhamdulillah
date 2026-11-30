import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { FaqSection } from "@/components/faq-section";
import { CtaBand } from "@/components/sections/cta-band";
import { JsonLd } from "@/components/json-ld";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/icons/whatsapp";
import { pageMetadata } from "@/lib/seo";
import { getBreadcrumbSchema, getFaqSchema, graph } from "@/lib/structured-data";
import { faqs } from "@/lib/data/faqs";
import { siteConfig, telLink, whatsappLink } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Frequently Asked Questions",
  description:
    "Pricing, warranty, response times, coverage and maintenance advice — answers to the questions we hear most from Klang Valley homeowners and businesses.",
  path: "/faq",
});

const quickLinks: { label: string; href: string; icon?: ReactNode }[] = [
  { label: "Air-cond services", href: "/services" },
  { label: "Service areas", href: "/service-areas" },
  { label: "Get a quotation", href: "/contact#quote" },
];

export default function FaqPage() {
  return (
    <>
      <JsonLd
        id="faq-page-schema"
        data={graph([
          getFaqSchema(faqs),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "FAQs", path: "/faq" },
          ]),
        ])}
      />
      <PageHero
        eyebrow="FAQ"
        title={
          <>
            Everything you wanted to ask about{" "}
            <span className="text-gradient">air-cond care</span>
          </>
        }
        description="Honest answers about pricing, timing, warranty and how to tell whether your unit needs a service, a wash or a repair."
        crumbs={[{ name: "FAQs" }]}
      >
        <div className="flex flex-wrap gap-3">
          <Button asChild variant="whatsapp" size="lg">
            <a href={whatsappLink("Hi Al Fazal Air Care, I have a question: ")} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="size-4" />
              Ask on WhatsApp
            </a>
          </Button>
          <Button asChild variant="outline-light" size="lg">
            <a href={telLink}>
              <Phone aria-hidden />
              {siteConfig.phoneDisplay}
            </a>
          </Button>
        </div>
      </PageHero>

      <FaqSection showHeading={false} />

      <section className="border-t border-border bg-muted/50 py-12">
        <div className="container-page flex flex-col items-center gap-4 text-center">
          <h2 className="font-display text-xl font-extrabold tracking-tight text-ink-950">
            Looking for something else?
          </h2>
          <div className="flex flex-wrap justify-center gap-2.5">
            {quickLinks.map((link) => (
              <Button key={link.href} asChild variant="outline" className="bg-white">
                <Link href={link.href}>
                  {link.label}
                  <ArrowRight aria-hidden />
                </Link>
              </Button>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
