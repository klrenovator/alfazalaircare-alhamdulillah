import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { ConsentSettingsButton } from "@/components/consent-settings-button";
import { WhatsAppIcon } from "@/components/icons/whatsapp";
import { ProfileLinks } from "@/components/site/profile-links";
import { Button } from "@/components/ui/button";
import { services } from "@/lib/content";
import { dictionaries } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/config";
import { href, type RouteKey } from "@/lib/i18n/routes";
import {
  addressLine,
  mailtoLink,
  mapsLink,
  publishedPhone,
  siteConfig,
  telLink,
  whatsappLink,
} from "@/lib/site";

const year = new Date().getFullYear();

export function SiteFooter({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];

  const companyLinks: { key: RouteKey; label: string }[] = [
    { key: "about", label: t.nav.about },
    { key: "brands", label: t.nav.brands },
    { key: "serviceAreas", label: t.nav.areas },
    { key: "problems", label: t.nav.problems },
    { key: "blog", label: t.nav.blog },
    { key: "faq", label: t.nav.faq },
    { key: "contact", label: t.nav.contact },
  ];

  const legalLinks: { key: RouteKey; label: string }[] = [
    { key: "privacy", label: t.footer.privacy },
    { key: "terms", label: t.footer.terms },
    { key: "cookies", label: t.footer.cookies },
  ];

  return (
    <footer className="relative overflow-hidden bg-ink-950 text-white/70">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-0 size-[32rem] rounded-full bg-brand-700/20 blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 bottom-0 size-[26rem] rounded-full bg-cyan-500/10 blur-[120px]"
      />

      <div className="container-page relative">
        {/* CTA strip */}
        <div className="flex flex-col gap-6 border-b border-white/10 py-10 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-[1.7rem]">
              {t.footer.ctaTitle}
            </h2>
            <p className="mt-1.5 max-w-xl text-sm text-white/60">{t.footer.ctaBody}</p>
          </div>
          <div className="flex flex-col gap-2.5 sm:flex-row">
            <Button asChild variant="whatsapp" size="lg">
              <a
                href={whatsappLink(t.whatsapp.general, locale)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon className="size-4" />
                {t.footer.ctaWhatsapp}
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white"
            >
              <a href={telLink(locale)}>
                <Phone aria-hidden />
                {publishedPhone || t.nav.contact}
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="ghost"
              className="text-white/85 hover:bg-white/10 hover:text-white"
            >
              <a href={mailtoLink(t.email.general, t.email.body)}>
                <Mail aria-hidden />
                {t.footer.ctaEmail}
              </a>
            </Button>
          </div>
        </div>

        <div className="grid gap-10 py-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo invert href={href(locale, "home")} tagline={t.brand.tagline} showTagline />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">
              {t.footer.serving}
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              {/* Phone and WhatsApp appear only once the owner confirms the number. */}
              {publishedPhone ? (
                <>
                  <li>
                    <a
                      href={telLink(locale)}
                      className="group inline-flex items-center gap-3 font-semibold text-white transition hover:text-brand-300"
                    >
                      <span className="inline-flex size-8 items-center justify-center rounded-lg bg-white/8 ring-1 ring-white/10 transition group-hover:bg-white/15">
                        <Phone aria-hidden className="size-4" />
                      </span>
                      {publishedPhone}
                    </a>
                  </li>
                  <li>
                    <a
                      href={whatsappLink(t.whatsapp.floating, locale)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-3 text-white/75 transition hover:text-white"
                    >
                      <span className="inline-flex size-8 items-center justify-center rounded-lg bg-white/8 ring-1 ring-white/10 transition group-hover:bg-white/15">
                        <WhatsAppIcon className="size-4" />
                      </span>
                      WhatsApp {publishedPhone}
                    </a>
                  </li>
                </>
              ) : (
                <li>
                  <Link
                    href={href(locale, "contact")}
                    className="group inline-flex items-center gap-3 font-semibold text-white transition hover:text-brand-300"
                  >
                    <span className="inline-flex size-8 items-center justify-center rounded-lg bg-white/8 ring-1 ring-white/10 transition group-hover:bg-white/15">
                      <Phone aria-hidden className="size-4" />
                    </span>
                    {t.footer.colContact}
                  </Link>
                </li>
              )}
              <li>
                <a
                  href={mailtoLink(t.email.general, t.email.body)}
                  className="group inline-flex items-center gap-3 break-all text-white/75 transition hover:text-white"
                >
                  <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-white/8 ring-1 ring-white/10 transition group-hover:bg-white/15">
                    <Mail aria-hidden className="size-4" />
                  </span>
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={mapsLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-start gap-3 text-white/75 transition hover:text-white"
                >
                  <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-white/8 ring-1 ring-white/10 transition group-hover:bg-white/15">
                    <MapPin aria-hidden className="size-4" />
                  </span>
                  <span className="max-w-[15rem] leading-relaxed">{addressLine(locale)}</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-3 text-white/60">
                <span className="inline-flex size-8 items-center justify-center rounded-lg bg-white/8 ring-1 ring-white/10">
                  <Clock aria-hidden className="size-4" />
                </span>
                {t.footer.hours}
              </li>
            </ul>
            <ProfileLinks locale={locale} className="mt-6" />
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/40">
              {t.footer.colServices}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={href(locale, service.route)}
                    className="text-white/65 transition hover:text-white"
                  >
                    {service.name[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/40">
              {t.footer.colCompany}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {companyLinks.map((link) => (
                <li key={link.key}>
                  <Link
                    href={href(locale, link.key)}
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
              {t.footer.colAreas}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-2 text-[13px]">
              <li>
                <Link
                  href={href(locale, "serviceAreas")}
                  className="font-semibold text-brand-300 transition hover:text-white"
                >
                  {t.footer.viewAllAreas} →
                </Link>
              </li>
            </ul>

            <div className="mt-8">
              <LanguageSwitcher locale={locale} variant="footer" />
            </div>
          </div>
        </div>

        {/*
          Bottom row gets clearance for the fixed phone/contact bar on mobile,
          which otherwise sits on top of the copyright.
        */}
        <div className="flex flex-col gap-4 border-t border-white/10 pb-24 pt-6 text-xs text-white/60 sm:pb-6 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {siteConfig.name}. {t.footer.rights} {t.footer.serving}
          </p>
          <nav aria-label={t.nav.footerLabel} className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {legalLinks.map((link) => (
              <Link
                key={link.key}
                href={href(locale, link.key)}
                className="transition hover:text-white"
              >
                {link.label}
              </Link>
            ))}
            <ConsentSettingsButton
              label={t.footer.cookieSettings}
              className="text-left transition hover:text-white"
            />
          </nav>
        </div>
      </div>
    </footer>
  );
}
