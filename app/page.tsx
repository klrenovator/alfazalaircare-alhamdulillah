import type { Metadata } from "next";
import { Hero } from "@/components/sections/hero";
import { TrustBar } from "@/components/sections/trust-bar";
import { LogoMarquee } from "@/components/logo-marquee";
import { ServicesGrid } from "@/components/sections/services-grid";
import { WhyUs } from "@/components/sections/why-us";
import { ProcessSection } from "@/components/sections/process";
import { CoverageSection } from "@/components/sections/coverage";
import { Testimonials } from "@/components/sections/testimonials";
import { FaqSection } from "@/components/faq-section";
import { QuoteSection } from "@/components/sections/quote-section";
import { CtaBand } from "@/components/sections/cta-band";
import { JsonLd } from "@/components/json-ld";
import { getFaqSchema, graph } from "@/lib/structured-data";
import { pageMetadata } from "@/lib/seo";
import { faqs } from "@/lib/data/faqs";

export const metadata: Metadata = pageMetadata({
  absoluteTitle: true,
  title:
    "Al Fazal Air Care | Air-Cond Servicing, Chemical Wash & Repair in Klang Valley",
  description:
    "Professional air-cond chemical wash, servicing, repair, gas top-up and installation across Kuala Lumpur, Cheras, Puchong, Shah Alam and Selangor. Fixed pricing, free quotation, 12-month workmanship warranty.",
  path: "/",
  keywords: [
    "air cond service Klang Valley",
    "aircond chemical wash Kuala Lumpur",
    "air cond repair Selangor",
    "aircond installation Puchong",
  ],
});

export default function HomePage() {
  return (
    <>
      <JsonLd id="home-faq-schema" data={graph([getFaqSchema(faqs.slice(0, 8))])} />
      <Hero />
      <TrustBar />
      <LogoMarquee />
      <ServicesGrid />
      <WhyUs />
      <ProcessSection />
      <CoverageSection />
      <Testimonials />
      <FaqSection limit={6} />
      <QuoteSection />
      <CtaBand />
    </>
  );
}
