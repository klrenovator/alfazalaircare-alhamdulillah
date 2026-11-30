import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { QuoteSection } from "@/components/sections/quote-section";
import { CtaBand } from "@/components/sections/cta-band";
import { ProcessSection } from "@/components/sections/process";
import { JsonLd } from "@/components/json-ld";
import { ServiceIcon } from "@/components/icon-map";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { services } from "@/lib/data/services";
import { pageMetadata } from "@/lib/seo";
import { getBreadcrumbSchema, getLocalBusinessSchema, graph } from "@/lib/structured-data";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Air-Cond Services & Pricing",
  description:
    "Chemical wash, normal service, installation, repair, gas top-up and maintenance plans for air-cond units across the Klang Valley. Transparent pricing and free site inspection.",
  path: "/services",
  image: "/images/chemical-wash.jpg",
  imageWidth: 1312,
  imageHeight: 816,
  keywords: [
    "air cond services Klang Valley",
    "chemical wash price Malaysia",
    "aircond installation Selangor",
  ],
});

const serviceListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Air-cond services by Al Fazal Air Care",
  itemListElement: services.map((service, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: service.name,
    url: `${siteUrl}/services/${service.slug}`,
  })),
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        id="services-schema"
        data={graph([
          serviceListSchema,
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
          ]),
          getLocalBusinessSchema(),
        ])}
      />
      <PageHero
        eyebrow="Services"
        title={
          <>
            Air-cond services for every unit,{" "}
            <span className="text-gradient">every season</span>
          </>
        }
        description="Whether your unit needs a deep clean, a repair, or a full installation, we do the whole job — with the right tools, genuine parts and a fixed quote you approve first."
        crumbs={[{ name: "Services" }]}
      >
        <div className="flex flex-wrap gap-3">
          <Button asChild variant="brand" size="lg">
            <Link href="/contact#quote">Get free quotation</Link>
          </Button>
          <Button asChild variant="outline-light" size="lg">
            <Link href="/contact">Book a site inspection</Link>
          </Button>
        </div>
      </PageHero>

      <section className="py-16 sm:py-20">
        <div className="container-page flex flex-col gap-12">
          {services.map((service, index) => (
            <Reveal key={service.slug} as="article" delay={index * 40}>
              <div
                id={service.slug}
                className="grid scroll-mt-28 gap-8 rounded-3xl border border-border bg-white p-5 shadow-soft sm:p-7 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:gap-10"
              >
                <div className={index % 2 === 1 ? "lg:order-2" : undefined}>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-brand-800 text-white">
                      <ServiceIcon name={service.icon} className="size-5" />
                    </span>
                    <Badge variant="outline">{service.recommendedInterval}</Badge>
                    {service.popular ? <Badge variant="brand">Most booked</Badge> : null}
                  </div>

                  <h2 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-ink-950">
                    {service.name}
                  </h2>
                  <p className="mt-2 max-w-xl text-[14.5px] leading-relaxed text-ink-600">
                    {service.summary}
                  </p>

                  <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                    {service.includes.slice(0, 6).map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-[13px] leading-snug text-ink-700"
                      >
                        <Check
                          aria-hidden
                          className="mt-0.5 size-3.5 shrink-0 text-teal-600"
                          strokeWidth={3}
                        />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <Button asChild variant="brand" size="default">
                      <Link href={`/services/${service.slug}`}>
                        Service details
                        <ArrowRight aria-hidden />
                      </Link>
                    </Button>
                    <span className="text-[12.5px] text-ink-500">
                      Best for: {service.bestFor}
                    </span>
                  </div>
                </div>

                <div
                  className={`relative overflow-hidden rounded-2xl ring-1 ring-border ${
                    index % 2 === 1 ? "lg:order-1" : ""
                  }`}
                >
                  <Image
                    src={service.image.src}
                    alt={service.image.alt}
                    width={service.image.width}
                    height={service.image.height}
                    sizes="(min-width: 1024px) 44vw, 92vw"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <ProcessSection />
      <QuoteSection
        title="Tell us what you need — we'll quote it properly"
        description="One form, one reply, no pressure. We'll confirm the scope and price in writing before any work is booked."
      />
      <CtaBand />
    </>
  );
}
