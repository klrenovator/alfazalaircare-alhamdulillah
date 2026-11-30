import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { CtaBand } from "@/components/sections/cta-band";
import { JsonLd } from "@/components/json-ld";
import { pageMetadata } from "@/lib/seo";
import { getBreadcrumbSchema, getLocalBusinessSchema, graph } from "@/lib/structured-data";
import { siteConfig, siteUrl } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Privacy & PDPA Notice",
  description:
    "How Al Fazal Air Care collects, uses and protects your personal data under Malaysia's Personal Data Protection Act 2010 (PDPA) — what we collect, why, how long we keep it and how to reach us.",
  path: "/privacy",
});

const LAST_UPDATED = "30 November 2026";

const sections = [
  {
    id: "what-we-collect",
    heading: "1. What we collect",
    body: [
      "When you submit the quotation form, WhatsApp or call us, we may collect your name, phone number, e-mail address (optional), the area you live in, the property type, and the details of the air-cond issue you describe.",
      "Our web server also receives standard technical information such as your IP address, browser type and the pages you visit. This is used for security, spam prevention and aggregate traffic reporting.",
    ],
  },
  {
    id: "why",
    heading: "2. Why we use it",
    body: [
      "To respond to your enquiry, prepare a quotation, arrange a site inspection and carry out the service you booked.",
      "To confirm appointments, send service reminders and follow up on the workmanship warranty.",
      "To keep records of jobs for warranty, accounting and legal purposes.",
      "To improve the website and understand which services customers look for — in aggregate only.",
    ],
  },
  {
    id: "legal-basis",
    heading: "3. Our basis for processing",
    body: [
      "We process your personal data in line with Malaysia's Personal Data Protection Act 2010 (PDPA). For enquiries and quotations we rely on your consent, which you give by submitting the form or messaging us. For completed work we also rely on the need to perform our contract with you and to meet legal obligations.",
    ],
  },
  {
    id: "analytics",
    heading: "4. Cookies & analytics",
    body: [
      "This website does not use advertising cookies or third-party tracking pixels. We use Vercel Web Analytics and Speed Insights, which are cookieless and do not identify you personally.",
      "Analytics are optional. You can accept or decline them in the notice shown on your first visit, and change your choice at any time using the “Cookie settings” link in the footer. Declining does not affect your ability to use any part of the site.",
    ],
  },
  {
    id: "sharing",
    heading: "5. Who we share data with",
    body: [
      "We do not sell or rent your personal data. It is shared only with service providers who help us run the business — our website and hosting provider (Vercel), our e-mail delivery provider (Resend, when e-mail notifications are enabled), and our technicians assigned to your job.",
      "We may disclose information where required by law, or to protect our legal rights.",
    ],
  },
  {
    id: "retention",
    heading: "6. How long we keep it",
    body: [
      "Enquiry records are kept for up to 24 months so we can follow up and honour quotations. Job records, including invoices and warranty details, are kept for up to seven years to meet accounting and legal requirements. Analytics data is aggregated and retained by our hosting provider in line with their standard retention periods.",
    ],
  },
  {
    id: "storage",
    heading: "7. Where it is stored",
    body: [
      "Submissions are stored on servers operated by our hosting provider, which may be located outside Malaysia. Where personal data is transferred outside Malaysia, we take reasonable steps to ensure it is protected to a standard comparable to the PDPA.",
    ],
  },
  {
    id: "your-rights",
    heading: "8. Your rights",
    body: [
      "Under the PDPA you may request access to the personal data we hold about you, ask us to correct it, withdraw your consent to future marketing, or ask us to limit how we use it.",
      `To make a request, e-mail ${siteConfig.privacyEmail} or message us on WhatsApp at ${siteConfig.phoneDisplay}. We will respond within 21 days.`,
    ],
  },
  {
    id: "security",
    heading: "9. How we protect it",
    body: [
      "The site is served over HTTPS, form submissions are validated and rate-limited, and access to enquiry records is restricted to staff who need it to do their job. If a data breach occurs that is likely to cause harm, we will notify affected individuals and the relevant authority as required.",
    ],
  },
  {
    id: "changes",
    heading: "10. Changes to this notice",
    body: [
      `We may update this notice from time to time. The current version always lives at ${siteUrl}/privacy and the date at the top shows when it last changed.`,
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <JsonLd
        id="privacy-schema"
        data={graph([
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Privacy", path: "/privacy" },
          ]),
          getLocalBusinessSchema(),
          {
            "@context": "https://schema.org",
            "@type": "PrivacyPolicy",
            name: `${siteConfig.name} privacy & PDPA notice`,
            url: `${siteUrl}/privacy`,
            dateModified: "2026-11-30",
          },
        ])}
      />
      <PageHero
        eyebrow="Privacy"
        title={
          <>
            Your data, handled with{" "}
            <span className="text-gradient">the same care as your unit</span>
          </>
        }
        description="Plain-English details of what we collect when you request a quotation, why we need it, and the control you have under Malaysia's PDPA."
        crumbs={[{ name: "Privacy" }]}
      >
        <span className="inline-flex items-center gap-2 rounded-lg bg-white/5 px-3 py-1.5 text-[12.5px] text-white/70 ring-1 ring-white/10">
          <ShieldCheck aria-hidden className="size-4 text-teal-400" />
          Last updated {LAST_UPDATED}
        </span>
      </PageHero>

      <section className="py-14 sm:py-16 lg:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-[15rem_1fr] lg:gap-14">
          <nav aria-label="On this page" className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink-400">
              On this page
            </p>
            <ul className="mt-3 space-y-1.5 border-l border-border pl-3">
              {sections.map((section) => (
                <li key={section.id}>
                  <Link
                    href={`#${section.id}`}
                    className="block py-0.5 text-[12.5px] leading-snug text-ink-600 transition hover:text-brand-700"
                  >
                    {section.heading}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="max-w-3xl">
            <p className="rounded-xl border border-border bg-muted/60 p-4 text-[13.5px] leading-relaxed text-ink-700">
              This notice explains how <strong>{siteConfig.name}</strong> handles
              personal data collected through this website and our WhatsApp
              enquiries. It is written for customers, not lawyers — but it follows
              the requirements of the PDPA. This is a template drafted for a
              small Malaysian service business; have it reviewed by your
              company secretary or legal adviser before launch.
            </p>

            <div className="mt-8 space-y-9">
              {sections.map((section) => (
                <section key={section.id} id={section.id} className="scroll-mt-28">
                  <h2 className="font-display text-lg font-extrabold tracking-tight text-ink-950 sm:text-xl">
                    {section.heading}
                  </h2>
                  <div className="mt-2.5 space-y-2.5">
                    {section.body.map((paragraph) => (
                      <p
                        key={paragraph.slice(0, 32)}
                        className="text-[14px] leading-relaxed text-ink-600"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </section>
              ))}

              <section id="contact-us" className="scroll-mt-28">
                <h2 className="font-display text-lg font-extrabold tracking-tight text-ink-950 sm:text-xl">
                  11. Contacting us about privacy
                </h2>
                <div className="mt-3 rounded-xl border border-brand-100 bg-brand-50/60 p-4 text-[13.5px] leading-relaxed text-ink-700">
                  <p>
                    Data protection enquiries:{" "}
                    <a
                      href={`mailto:${siteConfig.privacyEmail}`}
                      className="font-semibold text-brand-700 underline-offset-2 hover:underline"
                    >
                      {siteConfig.privacyEmail}
                    </a>
                  </p>
                  <p className="mt-1">
                    General enquiries:{" "}
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="font-semibold text-brand-700 underline-offset-2 hover:underline"
                    >
                      {siteConfig.email}
                    </a>{" "}
                    · WhatsApp{" "}
                    <span className="font-semibold">{siteConfig.phoneDisplay}</span>
                  </p>
                  <p className="mt-1">Serving the Klang Valley, Malaysia.</p>
                </div>
              </section>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
