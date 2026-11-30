import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  BadgeCheck,
  ClipboardCheck,
  HandCoins,
  HeartHandshake,
  MapPin,
  ShieldCheck,
  Users,
} from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { QuoteSection } from "@/components/sections/quote-section";
import { CtaBand } from "@/components/sections/cta-band";
import { JsonLd } from "@/components/json-ld";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { pageMetadata } from "@/lib/seo";
import { getBreadcrumbSchema, getLocalBusinessSchema, graph } from "@/lib/structured-data";
import { siteConfig, siteUrl } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "About Us",
  description:
    "Al Fazal Air Care is a Klang Valley air-conditioning service company built on honest diagnostics, transparent pricing and a 12-month workmanship warranty.",
  path: "/about",
  image: "/images/team-van.jpg",
  imageWidth: 1312,
  imageHeight: 816,
});

const values = [
  {
    icon: HandCoins,
    title: "Honest pricing, in writing",
    description:
      "Every job starts with a fixed quotation you approve. If we find something extra mid-service, we stop and ask — never surprise you at payment time.",
  },
  {
    icon: ClipboardCheck,
    title: "We diagnose, then we quote",
    description:
      "Gauges, meters and leak detectors come out before any recommendation. We would rather sell you a RM 30 fix than a RM 300 part you don't need.",
  },
  {
    icon: ShieldCheck,
    title: "We stand behind the work",
    description:
      "A 12-month workmanship warranty on every job, and genuine parts with their manufacturer warranty. If it's not right, we return.",
  },
  {
    icon: HeartHandshake,
    title: "Respect for your home",
    description:
      "Drop cloths, shoe covers and a full clean-up. We treat your home the way we'd want ours treated — because word of mouth is how we grow.",
  },
];

const promises = [
  { icon: BadgeCheck, label: "Trained, uniformed technicians" },
  { icon: Users, label: "Residential & commercial experience" },
  { icon: MapPin, label: "Klang Valley based, locally dispatched" },
];

const numbers = [
  { value: "7 days", label: "Open every week" },
  { value: "12 mo", label: "Workmanship warranty" },
  { value: "2", label: "States of coverage" },
  { value: "15 min", label: "Typical reply time" },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        id="about-schema"
        data={graph([
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
          getLocalBusinessSchema(),
          {
            "@context": "https://schema.org",
            "@type": "AboutPage",
            url: `${siteUrl}/about`,
            name: `About ${siteConfig.name}`,
            description:
              "The story, values and standards behind Al Fazal Air Care's air-conditioning service across the Klang Valley.",
          },
        ])}
      />
      <PageHero
        eyebrow="About us"
        title={
          <>
            A local air-cond team built on{" "}
            <span className="text-gradient">repeat customers</span>
          </>
        }
        description="Al Fazal Air Care was started with a simple observation: most people don't know whether they need a service, a chemical wash or a repair — and too many companies take advantage of that. We do the opposite."
        crumbs={[{ name: "About" }]}
      >
        <div className="flex flex-wrap gap-3">
          <Button asChild variant="brand" size="lg">
            <Link href="/contact#quote">Work with us</Link>
          </Button>
          <Button asChild variant="outline-light" size="lg">
            <Link href="/services">Our services</Link>
          </Button>
        </div>
      </PageHero>

      <section className="py-16 sm:py-20">
        <div className="container-page grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <Reveal>
            <div className="relative overflow-hidden rounded-[1.5rem] ring-1 ring-border">
              <Image
                src="/images/team-van.jpg"
                alt="Al Fazal Air Care technicians ready for a day of air-cond service in the Klang Valley"
                width={1312}
                height={816}
                priority
                sizes="(min-width: 1024px) 48vw, 92vw"
                className="h-auto w-full object-cover"
              />
            </div>
          </Reveal>
          <div>
            <SectionHeading
              align="left"
              eyebrow="Our story"
              title="We'd rather explain the problem than upsell the solution"
              description="Air-cond units are simple machines, but the industry around them isn't. A dirty coil can look identical to a failing compressor to someone who has never seen one opened. Our job is to close that knowledge gap for you."
            />
            <div className="mt-5 space-y-3.5 text-[14px] leading-relaxed text-ink-600">
              <p>
                We started with a handful of regular customers in Puchong and Cheras.
                They told their neighbours, the neighbours told their families, and the
                business grew the only way we wanted it to — on results.
              </p>
              <p>
                Today we serve homes, shops, offices and rental properties across
                Kuala Lumpur and Selangor. The same standard applies whether it is one
                bedroom unit or forty units in a commercial building: diagnose properly,
                quote honestly, document the work and stand behind it.
              </p>
              <p>
                That is why we offer a {siteConfig.warranties.workmanship} and free site
                inspections. If we are not confident we can fix something properly, we
                will tell you before you spend a ringgit.
              </p>
            </div>
            <ul className="mt-6 space-y-2.5">
              {promises.map((promise) => (
                <li key={promise.label} className="flex items-center gap-2.5 text-[13.5px] font-medium text-ink-700">
                  <span className="inline-flex size-7 items-center justify-center rounded-lg bg-teal-500/10 text-teal-700">
                    <promise.icon aria-hidden className="size-4" />
                  </span>
                  {promise.label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-muted/50 py-14">
        <div className="container-page grid grid-cols-2 gap-6 lg:grid-cols-4">
          {numbers.map((item) => (
            <div key={item.label} className="text-center">
              <p className="font-display text-3xl font-extrabold tracking-tight text-ink-950">
                {item.value}
              </p>
              <p className="mt-1 text-[12px] font-semibold uppercase tracking-wide text-ink-500">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="What we stand for"
            title="Four commitments that don't change"
            description="These aren't posters on a wall — they're the rules our technicians are trained on and measured against."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {values.map((value, index) => (
              <Reveal key={value.title} delay={index * 70}>
                <div className="h-full rounded-2xl border border-border bg-white p-6 shadow-soft">
                  <span className="inline-flex size-11 items-center justify-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                    <value.icon aria-hidden className="size-5" strokeWidth={1.9} />
                  </span>
                  <h3 className="mt-4 font-display text-base font-bold text-ink-950">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-ink-600">
                    {value.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-brand-100 bg-gradient-to-br from-brand-50 to-teal-500/[0.06] p-6 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-base font-bold text-ink-950">
                Business owner or property manager?
              </h3>
              <p className="mt-1 max-w-xl text-[13.5px] leading-relaxed text-ink-600">
                Talk to us about a maintenance plan — scheduled servicing, photo
                reports and one clean invoice per cycle for every unit you manage.
              </p>
            </div>
            <Button asChild variant="brand" className="shrink-0">
              <Link href="/services/maintenance-plan">
                Maintenance plans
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
