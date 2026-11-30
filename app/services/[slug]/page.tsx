import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  BadgeCheck,
  Check,
  Clock,
  Phone,
  Sparkles,
  Sparkle,
} from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { QuoteSection } from "@/components/sections/quote-section";
import { CtaBand } from "@/components/sections/cta-band";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { JsonLd } from "@/components/json-ld";
import { ServiceIcon } from "@/components/icon-map";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { WhatsAppIcon } from "@/components/icons/whatsapp";
import { Reveal } from "@/components/reveal";
import { getService, getServiceWhatsAppMessage, services } from "@/lib/data/services";
import { pageMetadata } from "@/lib/seo";
import {
  getBreadcrumbSchema,
  getFaqSchema,
  getLocalBusinessSchema,
  graph,
} from "@/lib/structured-data";
import { siteConfig, siteUrl, telLink, whatsappLink } from "@/lib/site";
import { SERVICE_SLUGS } from "@/lib/service-slugs";

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};

  return pageMetadata({
    title: `${service.name} in the Klang Valley`,
    description: `${service.summary} Book ${service.name.toLowerCase()} with Al Fazal Air Care — free quotation, fixed pricing and a 12-month workmanship warranty across KL and Selangor.`,
    path: `/services/${service.slug}`,
    image: service.image.src,
    imageAlt: service.image.alt,
    imageWidth: service.image.width,
    imageHeight: service.image.height,
    keywords: [
      `${service.shortName.toLowerCase()} Klang Valley`,
      `${service.shortName.toLowerCase()} Kuala Lumpur`,
      `${service.shortName.toLowerCase()} Selangor`,
      "Al Fazal Air Care",
    ],
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = services.filter((item) => item.slug !== service.slug).slice(0, 3);
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${siteUrl}/services/${service.slug}#service`,
    name: service.name,
    serviceType: service.name,
    description: service.summary,
    url: `${siteUrl}/services/${service.slug}`,
    image: `${siteUrl}${service.image.src}`,
    provider: { "@id": `${siteUrl}/#localbusiness` },
    areaServed: [
      { "@type": "City", name: "Kuala Lumpur" },
      { "@type": "AdministrativeArea", name: "Selangor" },
    ],
    offers: {
      "@type": "Offer",
      priceCurrency: "MYR",
      availability: "https://schema.org/InStock",
      url: `${siteUrl}/contact#quote`,
    },
  };

  return (
    <>
      <JsonLd
        id={`service-schema-${service.slug}`}
        data={graph([
          serviceSchema,
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: service.name, path: `/services/${service.slug}` },
          ]),
          getFaqSchema(service.faqs),
          getLocalBusinessSchema(),
        ])}
      />

      <PageHero
        eyebrow={service.name}
        title={service.headline}
        description={service.summary}
        crumbs={[{ name: "Services", href: "/services" }, { name: service.name }]}
      >
        <div className="flex flex-wrap items-center gap-3">
          <Button asChild variant="brand" size="lg">
            <Link href="#quote">Get free quotation</Link>
          </Button>
          <Button asChild variant="whatsapp" size="lg">
            <a
              href={whatsappLink(getServiceWhatsAppMessage(service))}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon className="size-4" />
              WhatsApp us
            </a>
          </Button>
          <span className="inline-flex items-center gap-1.5 text-[13px] text-white/60">
            <BadgeCheck aria-hidden className="size-4 text-teal-400" />
            {siteConfig.warranties.workmanship}
          </span>
        </div>
      </PageHero>

      <section className="py-14 sm:py-16 lg:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <div>
            <div className="relative overflow-hidden rounded-2xl ring-1 ring-border">
              <Image
                src={service.image.src}
                alt={service.image.alt}
                width={service.image.width}
                height={service.image.height}
                priority
                sizes="(min-width: 1024px) 58vw, 92vw"
                className="h-auto w-full object-cover"
              />
            </div>

            <div className="mt-8 space-y-4">
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-ink-950">
                What {service.name.toLowerCase()} involves
              </h2>
              {service.description.map((paragraph) => (
                <p key={paragraph.slice(0, 24)} className="text-[14.5px] leading-relaxed text-ink-600">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-9">
              <h2 className="font-display text-xl font-extrabold tracking-tight text-ink-950">
                What&apos;s included
              </h2>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {service.includes.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-xl border border-border bg-muted/40 px-3.5 py-3 text-[13px] leading-snug text-ink-700"
                  >
                    <Check
                      aria-hidden
                      className="mt-0.5 size-4 shrink-0 text-teal-600"
                      strokeWidth={2.6}
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-brand-100 bg-brand-50/60 p-5">
                <span className="inline-flex size-9 items-center justify-center rounded-lg bg-white text-brand-700 shadow-soft">
                  <Sparkles aria-hidden className="size-4" />
                </span>
                <h3 className="mt-3 font-display text-sm font-bold text-ink-950">
                  Best for
                </h3>
                <p className="mt-1 text-[13px] leading-relaxed text-ink-600">
                  {service.bestFor}
                </p>
              </div>
              <div className="rounded-2xl border border-border bg-muted/50 p-5">
                <span className="inline-flex size-9 items-center justify-center rounded-lg bg-white text-brand-700 shadow-soft">
                  <Clock aria-hidden className="size-4" />
                </span>
                <h3 className="mt-3 font-display text-sm font-bold text-ink-950">
                  Recommended interval
                </h3>
                <p className="mt-1 text-[13px] leading-relaxed text-ink-600">
                  {service.recommendedInterval}
                </p>
              </div>
            </div>
          </div>

          {/* Sticky quote card */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-lift">
              <div className="bg-ink-950 p-5 text-white">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex size-9 items-center justify-center rounded-lg bg-white/10 text-brand-200">
                    <ServiceIcon name={service.icon} className="size-4" />
                  </span>
                  <p className="font-display text-sm font-bold">
                    {service.name} quotation
                  </p>
                </div>
                <p className="mt-2 text-[12.5px] leading-relaxed text-white/60">
                  Free, no obligation. Tell us your unit count and area for a fixed
                  price — usually within 15 minutes.
                </p>
              </div>
              <div className="space-y-2.5 p-5">
                <Button asChild variant="whatsapp" size="lg" className="w-full">
                  <a
                    href={whatsappLink(getServiceWhatsAppMessage(service))}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <WhatsAppIcon className="size-4" />
                    WhatsApp for a quote
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg" className="w-full">
                  <a href={telLink}>
                    <Phone aria-hidden />
                    {siteConfig.phoneDisplay}
                  </a>
                </Button>
                <Button asChild variant="brand" size="lg" className="w-full">
                  <Link href="#quote">
                    Use the quote form
                    <ArrowRight aria-hidden />
                  </Link>
                </Button>
              </div>
              <ul className="space-y-2 border-t border-border bg-muted/40 p-5 text-[12.5px] text-ink-600">
                <li className="flex items-center gap-2">
                  <BadgeCheck aria-hidden className="size-4 text-teal-600" />
                  12-month workmanship warranty
                </li>
                <li className="flex items-center gap-2">
                  <BadgeCheck aria-hidden className="size-4 text-teal-600" />
                  Fixed price agreed before work starts
                </li>
                <li className="flex items-center gap-2">
                  <BadgeCheck aria-hidden className="size-4 text-teal-600" />
                  Same-day slots across the Klang Valley
                </li>
              </ul>
            </div>

            <div className="mt-5 rounded-2xl border border-border bg-muted/50 p-5">
              <Badge variant="amber">
                <Sparkle aria-hidden /> Free site inspection
              </Badge>
              <p className="mt-2 text-[13px] leading-relaxed text-ink-600">
                For installations and multi-unit jobs we visit, measure and advise
                before you commit to anything.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-y border-border bg-muted/40 py-14 sm:py-16">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-ink-950">
              Other services
            </h2>
            <Button asChild variant="outline" className="bg-white">
              <Link href="/services">
                View all services
                <ArrowRight aria-hidden />
              </Link>
            </Button>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {related.map((item) => (
              <Reveal key={item.slug}>
                <Link
                  href={`/services/${item.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-border bg-white p-5 transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-lift"
                >
                  <span className="inline-flex size-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                    <ServiceIcon name={item.icon} className="size-5" />
                  </span>
                  <h3 className="mt-3.5 font-display text-[15px] font-bold text-ink-950">
                    {item.name}
                  </h3>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink-500">
                    {item.summary}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-bold text-brand-700">
                    Learn more
                    <ArrowRight
                      aria-hidden
                      className="size-3.5 transition-transform group-hover:translate-x-0.5"
                    />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="container-page grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <div>
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-ink-950 sm:text-3xl">
              {service.name} questions, answered
            </h2>
            <p className="mt-2 max-w-sm text-[14px] leading-relaxed text-ink-600">
              Still curious? Send us a message — you&apos;ll talk to a technician, not
              a call centre.
            </p>
            <Button asChild variant="outline" className="mt-5">
              <Link href="/faq">All frequently asked questions</Link>
            </Button>
          </div>
          <Accordion type="single" collapsible className="flex flex-col gap-2.5">
            {service.faqs.map((faq, index) => (
              <AccordionItem key={faq.question} value={`service-faq-${index}`}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <QuoteSection
        defaultService={service.slug}
        title={`Book ${service.name.toLowerCase()} today`}
        description="Fill in the form and we'll confirm your slot and fixed price. Prefer to chat? WhatsApp us with a photo of your unit."
      />
      <CtaBand />
    </>
  );
}
