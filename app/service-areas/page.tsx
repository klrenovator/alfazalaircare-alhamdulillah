import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, MapPin, Navigation } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { QuoteSection } from "@/components/sections/quote-section";
import { CtaBand } from "@/components/sections/cta-band";
import { JsonLd } from "@/components/json-ld";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { pageMetadata } from "@/lib/seo";
import {
  getBreadcrumbSchema,
  getLocalBusinessSchema,
  graph,
} from "@/lib/structured-data";
import { coverageGroups, flatCoverageAreas, siteConfig, whatsappLink } from "@/lib/site";
import { waMessages } from "@/lib/whatsapp-messages";

export const metadata: Metadata = pageMetadata({
  title: "Service Areas — KL & Selangor",
  description:
    "Air-cond service coverage across the Klang Valley: Kuala Lumpur, Cheras, Puchong, Shah Alam, Petaling Jaya, Subang Jaya, Klang, Kajang, Bangi and more. Check if your area is covered.",
  path: "/service-areas",
});

const highlights = [
  {
    title: "Same-day availability",
    body: "Most Klang Valley addresses can be visited same or next day, subject to slot availability.",
  },
  {
    title: "No travel surprises",
    body: "No hidden travel charges within our coverage area. Outlying areas are quoted upfront.",
  },
  {
    title: "Free site inspections",
    body: "Installations and multi-unit jobs include a free survey anywhere we cover.",
  },
];

export default function ServiceAreasPage() {
  return (
    <>
      <JsonLd
        id="areas-schema"
        data={graph([
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Service areas", path: "/service-areas" },
          ]),
          getLocalBusinessSchema(),
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: `Service areas — ${siteConfig.name}`,
            description:
              "Air-conditioning service coverage across Kuala Lumpur and Selangor, Malaysia.",
            about: flatCoverageAreas.map((area) => ({
              "@type": "City",
              name: area,
            })),
          },
        ])}
      />
      <PageHero
        eyebrow="Coverage"
        title={
          <>
            Air-cond service across{" "}
            <span className="text-gradient">KL &amp; Selangor</span>
          </>
        }
        description="We keep our coverage tight on purpose. Being local to the Klang Valley means shorter travel times, fewer reschedules and technicians who already know the roads, buildings and parking."
        crumbs={[{ name: "Service areas" }]}
      >
        <div className="flex flex-wrap gap-3">
          <Button asChild variant="brand" size="lg">
            <Link href="/contact#quote">Book a visit</Link>
          </Button>
          <Button asChild variant="outline-light" size="lg">
            <a href={whatsappLink(waMessages.inspection)} target="_blank" rel="noopener noreferrer">
              Check my area on WhatsApp
            </a>
          </Button>
        </div>
      </PageHero>

      <section className="py-16 sm:py-20">
        <div className="container-page">
          <div className="grid gap-5 sm:grid-cols-3">
            {highlights.map((item, index) => (
              <Reveal key={item.title} delay={index * 70}>
                <div className="flex h-full gap-3 rounded-2xl border border-border bg-white p-5 shadow-soft">
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-teal-500/10 text-teal-700">
                    <Check aria-hidden className="size-4" strokeWidth={3} />
                  </span>
                  <div>
                    <h2 className="font-display text-[14.5px] font-bold text-ink-950">
                      {item.title}
                    </h2>
                    <p className="mt-1 text-[13px] leading-relaxed text-ink-600">
                      {item.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {coverageGroups.map((group, index) => (
              <Reveal key={group.name} delay={index * 80}>
                <div className="h-full rounded-2xl border border-border bg-white p-6 shadow-soft sm:p-7">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex size-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                        <MapPin aria-hidden className="size-5" />
                      </span>
                      <div>
                        <h2 className="font-display text-lg font-extrabold tracking-tight text-ink-950">
                          {group.name}
                        </h2>
                        <p className="text-[11.5px] font-semibold uppercase tracking-wide text-ink-400">
                          {group.areas.length} areas covered
                        </p>
                      </div>
                    </div>
                  </div>
                  <p className="mt-3 text-[13px] leading-relaxed text-ink-600">
                    {group.blurb}
                  </p>
                  <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2">
                    {group.areas.map((area) => (
                      <li key={area} className="flex items-center gap-2 text-[13px] text-ink-700">
                        <Check
                          aria-hidden
                          className="size-3.5 shrink-0 text-teal-600"
                          strokeWidth={3}
                        />
                        {area}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-border bg-muted/60 p-6 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-white text-brand-700 shadow-soft ring-1 ring-border">
                <Navigation aria-hidden className="size-5" />
              </span>
              <div>
                <h2 className="font-display text-sm font-bold text-ink-950">
                  Not listed? We probably still cover you.
                </h2>
                <p className="mt-1 text-[13px] leading-relaxed text-ink-600">
                  Send your postcode and unit type — we&apos;ll confirm availability and
                  any travel charge (usually none) before you book.
                </p>
              </div>
            </div>
            <Button asChild variant="brand" className="shrink-0">
              <a href={whatsappLink(waMessages.inspection)} target="_blank" rel="noopener noreferrer">
                Confirm my area
                <ArrowRight aria-hidden />
              </a>
            </Button>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-muted/50 py-14 sm:py-16">
        <div className="container-page">
          <SectionHeading
            eyebrow="Popular requests"
            title="What we're called for most in these areas"
            description="Condominium units, landed homes, shop lots and offices — all handled by the same team."
          />
          <div className="mt-8 flex flex-wrap justify-center gap-2.5">
            {[
              "Chemical wash — condo units",
              "Water leaking repair",
              "Not cooling diagnosis",
              "New unit installation",
              "Gas top-up & leak repair",
              "Landlord servicing packages",
              "Office & shop maintenance",
              "Ceiling cassette servicing",
            ].map((item) => (
              <span
                key={item}
                className="rounded-full border border-border bg-white px-3.5 py-1.5 text-[12.5px] font-medium text-ink-700 shadow-xs"
              >
                {item}
              </span>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Button asChild variant="default">
              <Link href="/services">
                Explore all services
                <ArrowRight aria-hidden />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <QuoteSection />
      <CtaBand />
    </>
  );
}
