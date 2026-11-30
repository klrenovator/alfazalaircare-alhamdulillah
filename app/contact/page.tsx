import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone, ShieldCheck, Zap } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { QuoteForm } from "@/components/quote-form";
import { CtaBand } from "@/components/sections/cta-band";
import { JsonLd } from "@/components/json-ld";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/icons/whatsapp";
import { pageMetadata } from "@/lib/seo";
import {
  getBreadcrumbSchema,
  getLocalBusinessSchema,
  graph,
} from "@/lib/structured-data";
import { coverageGroups, siteConfig, telLink, whatsappLink } from "@/lib/site";
import { waMessages } from "@/lib/whatsapp-messages";

export const metadata: Metadata = pageMetadata({
  title: "Contact & Free Quotation",
  description:
    "Request a free air-cond quotation or book a site inspection with Al Fazal Air Care. WhatsApp, call or fill in the form — we serve all of the Klang Valley.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        id="contact-schema"
        data={graph([
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
          getLocalBusinessSchema(),
          {
            "@context": "https://schema.org",
            "@type": "ContactPage",
            name: `Contact ${siteConfig.name}`,
            url: `${siteConfig.url}/contact`,
          },
        ])}
      />
      <PageHero
        eyebrow="Get in touch"
        title={
          <>
            Tell us what&apos;s wrong.
            <br className="hidden sm:block" />{" "}
            <span className="text-gradient">We&apos;ll tell you what it needs.</span>
          </>
        }
        description="Free quotations, free site inspections and no pressure. WhatsApp is usually the fastest way to reach us — photos welcome."
        crumbs={[{ name: "Contact" }]}
      >
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-white/65">
          <span className="inline-flex items-center gap-2">
            <Clock aria-hidden className="size-4 text-brand-300" />
            Mon–Sat 9am–7pm · Sun 10am–5pm
          </span>
          <span className="inline-flex items-center gap-2">
            <MapPin aria-hidden className="size-4 text-brand-300" />
            Kuala Lumpur &amp; Selangor
          </span>
          <span className="inline-flex items-center gap-2">
            <Zap aria-hidden className="size-4 text-brand-300" />
            {siteConfig.responseNote}
          </span>
        </div>
      </PageHero>

      <section id="quote" className="scroll-mt-24 py-14 sm:py-16 lg:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          <div className="rounded-2xl border border-border bg-white p-5 shadow-lift sm:p-7">
            <div className="mb-6">
              <Badge variant="brand">Free · No obligation</Badge>
              <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-ink-950">
                Request your quotation
              </h2>
              <p className="mt-1.5 text-[14px] leading-relaxed text-ink-600">
                Fill in a few details and we&apos;ll come back with a fixed price — usually
                within 15 minutes during working hours.
              </p>
            </div>
            <QuoteForm />
          </div>

          <aside className="space-y-4">
            <div className="rounded-2xl border border-border bg-white p-5 shadow-soft">
              <h2 className="font-display text-base font-bold text-ink-950">
                Prefer to talk?
              </h2>
              <p className="mt-1 text-[13px] leading-relaxed text-ink-600">
                Reach a technician directly — no call centres, no scripts.
              </p>
              <div className="mt-4 space-y-2.5">
                <a
                  href={whatsappLink(waMessages.floating)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-border p-3.5 transition hover:border-[#1faa53]/40 hover:bg-[#1faa53]/[0.04]"
                >
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#1faa53]/10 text-[#178f46]">
                    <WhatsAppIcon className="size-5" />
                  </span>
                  <span>
                    <span className="block text-[11px] font-semibold uppercase tracking-wide text-ink-400">
                      WhatsApp — fastest
                    </span>
                    <span className="block font-display text-sm font-bold text-ink-950">
                      {siteConfig.phoneDisplay}
                    </span>
                  </span>
                </a>
                <a
                  href={telLink}
                  className="flex items-center gap-3 rounded-xl border border-border p-3.5 transition hover:border-brand-200 hover:bg-brand-50/40"
                >
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                    <Phone aria-hidden className="size-5" />
                  </span>
                  <span>
                    <span className="block text-[11px] font-semibold uppercase tracking-wide text-ink-400">
                      Call
                    </span>
                    <span className="block font-display text-sm font-bold text-ink-950">
                      {siteConfig.phoneDisplay}
                    </span>
                  </span>
                </a>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-3 rounded-xl border border-border p-3.5 transition hover:border-brand-200 hover:bg-brand-50/40"
                >
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-muted text-ink-600">
                    <Mail aria-hidden className="size-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[11px] font-semibold uppercase tracking-wide text-ink-400">
                      E-mail
                    </span>
                    <span className="block truncate font-display text-sm font-bold text-ink-950">
                      {siteConfig.email}
                    </span>
                  </span>
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-white p-5 shadow-soft">
              <h2 className="font-display text-base font-bold text-ink-950">
                Opening hours
              </h2>
              <ul className="mt-3 space-y-2 text-[13px]">
                <li className="flex items-center justify-between gap-4">
                  <span className="text-ink-600">Monday – Saturday</span>
                  <span className="font-semibold text-ink-900">9:00 am – 7:00 pm</span>
                </li>
                <li className="flex items-center justify-between gap-4">
                  <span className="text-ink-600">Sunday</span>
                  <span className="font-semibold text-ink-900">10:00 am – 5:00 pm</span>
                </li>
                <li className="flex items-center justify-between gap-4">
                  <span className="text-ink-600">Public holidays</span>
                  <span className="font-semibold text-ink-900">By appointment</span>
                </li>
              </ul>
              <p className="mt-3 flex items-start gap-2 rounded-lg bg-muted/70 p-3 text-[12px] leading-relaxed text-ink-500">
                <ShieldCheck aria-hidden className="mt-0.5 size-3.5 shrink-0 text-teal-600" />
                {siteConfig.hoursNote}
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-gradient-to-br from-brand-50 to-teal-500/[0.06] p-5">
              <h2 className="font-display text-base font-bold text-ink-950">
                Areas we cover
              </h2>
              <p className="mt-1 text-[13px] leading-relaxed text-ink-600">
                {coverageGroups.map((group) => group.name).join(", ")} — including
                Cheras, Puchong, Shah Alam, Petaling Jaya, Subang Jaya, Klang, Kajang
                and Bangi.
              </p>
              <Button asChild variant="outline" className="mt-3 w-full bg-white">
                <Link href="/service-areas">View full coverage</Link>
              </Button>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
