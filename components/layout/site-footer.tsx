import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { ConsentSettingsButton } from "@/components/consent-settings-button";
import { WhatsAppIcon } from "@/components/icons/whatsapp";
import { Button } from "@/components/ui/button";
import { services } from "@/lib/data/services";
import {
  siteConfig,
  telLink,
  whatsappLink,
  coverageGroups,
  navLinks,
} from "@/lib/site";
import { waMessages } from "@/lib/whatsapp-messages";

const year = new Date().getFullYear();

const companyLinks = [
  { label: "About us", href: "/about" },
  { label: "Service areas", href: "/service-areas" },
  { label: "FAQs", href: "/faq" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy & PDPA", href: "/privacy" },
];

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-ink-950 text-white/70">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-0 size-[32rem] rounded-full bg-brand-700/20 blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 bottom-0 size-[26rem] rounded-full bg-teal-500/10 blur-[120px]"
      />

      <div className="container-page relative">
        {/* CTA strip */}
        <div className="flex flex-col gap-6 border-b border-white/10 py-10 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-[1.7rem]">
              Need your air-cond looked at this week?
            </h2>
            <p className="mt-1.5 text-sm text-white/60">
              Free quotations and site inspections across the Klang Valley. No obligation.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="whatsapp" size="lg">
              <a
                href={whatsappLink(waMessages.hero)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon className="size-4" />
                WhatsApp us
              </a>
            </Button>
            <Button asChild variant="outline-light" size="lg">
              <Link href="/contact#quote">Get free quotation</Link>
            </Button>
          </div>
        </div>

        {/* Main grid */}
        <div className="grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Logo invert />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
              {siteConfig.name} keeps homes, shops and offices across the Klang
              Valley cool — with honest pricing, trained technicians and a
              12-month workmanship warranty on every job.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              <li>
                <a
                  href={telLink}
                  className="group inline-flex items-center gap-3 text-white/75 transition hover:text-white"
                >
                  <span className="inline-flex size-8 items-center justify-center rounded-lg bg-white/8 ring-1 ring-white/10 transition group-hover:bg-white/15">
                    <Phone aria-hidden className="size-4" />
                  </span>
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={whatsappLink(waMessages.floating)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 text-white/75 transition hover:text-white"
                >
                  <span className="inline-flex size-8 items-center justify-center rounded-lg bg-white/8 ring-1 ring-white/10 transition group-hover:bg-white/15">
                    <WhatsAppIcon className="size-4" />
                  </span>
                  WhatsApp {siteConfig.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="group inline-flex items-center gap-3 break-all text-white/75 transition hover:text-white"
                >
                  <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-white/8 ring-1 ring-white/10 transition group-hover:bg-white/15">
                    <Mail aria-hidden className="size-4" />
                  </span>
                  {siteConfig.email}
                </a>
              </li>
              <li className="inline-flex items-center gap-3 text-white/60">
                <span className="inline-flex size-8 items-center justify-center rounded-lg bg-white/8 ring-1 ring-white/10">
                  <MapPin aria-hidden className="size-4" />
                </span>
                Klang Valley, Malaysia
              </li>
              <li className="inline-flex items-center gap-3 text-white/60">
                <span className="inline-flex size-8 items-center justify-center rounded-lg bg-white/8 ring-1 ring-white/10">
                  <Clock aria-hidden className="size-4" />
                </span>
                Mon–Sat 9am–7pm · Sun 10am–5pm
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/40">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-white/65 transition hover:text-white"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/40">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/65 transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/40">
              Service areas
            </h3>
            <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-2 text-[13px]">
              {coverageGroups.flatMap((group) => group.areas.slice(0, 6)).map((area) => (
                <li key={area}>
                  <Link
                    href="/service-areas"
                    className="text-white/60 transition hover:text-white"
                  >
                    {area}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/service-areas"
                  className="font-semibold text-brand-300 transition hover:text-white"
                >
                  View all areas →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-6 text-xs text-white/45 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {siteConfig.name}. All rights reserved. · Air-conditioning
            services in Kuala Lumpur & Selangor.
          </p>
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {navLinks.slice(0, 4).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition hover:text-white"
              >
                {link.label}
              </Link>
            ))}
            <Link href="/contact" className="transition hover:text-white">
              Contact
            </Link>
            <Link href="/privacy" className="transition hover:text-white">
              Privacy
            </Link>
            <ConsentSettingsButton className="text-left transition hover:text-white" />
          </nav>
        </div>
      </div>
    </footer>
  );
}
