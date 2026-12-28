"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, Search, X, Clock, Star, Mail } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { WhatsAppIcon } from "@/components/icons/whatsapp";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { mailtoLink, publishedPhone, siteConfig, telLink, whatsappLink } from "@/lib/site";
import { dictionaries } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/config";
import { href, type RouteKey } from "@/lib/i18n/routes";
import { searchPath, searchUi } from "@/lib/search/i18n";
import { cn } from "@/lib/utils";

export function SiteHeader({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const t = dictionaries[locale];
  const search = searchUi[locale];

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const nav: { key: RouteKey; label: string; wideOnly?: boolean }[] = [
    { key: "services", label: t.nav.services },
    // Equipment-type hubs. They join the desktop bar from 1280px so the
    // seven-link nav keeps its spacing at 1024px; the mobile sheet always
    // shows them.
    { key: "wallMountServicing", label: t.nav.wallUnits, wideOnly: true },
    { key: "cassetteServicing", label: t.nav.cassetteUnits, wideOnly: true },
    { key: "brands", label: t.nav.brands },
    { key: "problems", label: t.nav.problems },
    { key: "pricing", label: t.nav.pricing },
    { key: "serviceAreas", label: t.nav.areas },
    { key: "faq", label: t.nav.faq },
    { key: "contact", label: t.nav.contact },
  ];

  const isActive = (routeKey: RouteKey) => {
    const target = href(locale, routeKey);
    return pathname === target || pathname.startsWith(`${target}/`);
  };

  return (
    <>
      {/* Top utility bar — hours, response promise, phone */}
      <div className="hidden bg-ink-950 text-white/80 lg:block">
        <div className="container-page flex h-9 items-center justify-between text-[12.5px]">
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-1.5">
              <Clock aria-hidden className="size-3.5 text-brand-300" />
              {t.header.hours}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Star aria-hidden className="size-3.5 text-brand-300" />
              {t.header.promise}
            </span>
          </div>
          <div className="flex items-center gap-5">
            {/*
              The address is the useful label once there is room for it, but at
              1024px the bar already holds hours, the promise and the WhatsApp
              number, so the short label carries the 1024–1279 band.
            */}
            <a
              href={mailtoLink(t.email.general, t.email.body)}
              className="inline-flex items-center gap-1.5 text-white/80 transition hover:text-white"
            >
              <Mail aria-hidden className="size-3.5" />
              <span className="xl:hidden">{t.header.emailUs}</span>
              <span className="hidden xl:inline">{siteConfig.email}</span>
            </a>
            {publishedPhone && (
              <a
                href={whatsappLink(t.whatsapp.floating, locale)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-white/80 transition hover:text-white"
              >
                <WhatsAppIcon className="size-3.5" />
                WhatsApp {publishedPhone}
              </a>
            )}
            <a
              href={telLink(locale)}
              className="inline-flex items-center gap-1.5 font-semibold text-white transition hover:text-brand-300"
            >
              <Phone aria-hidden className="size-3.5" />
              {publishedPhone ? t.header.call : t.nav.contact}
            </a>
          </div>
        </div>
      </div>

      <header
        className={cn(
          "sticky top-0 z-40 border-b backdrop-blur-xl transition-all duration-300",
          scrolled
            ? "border-border/80 bg-white/90 shadow-[0_1px_0_rgb(6_18_31/0.04),0_12px_28px_-24px_rgb(6_18_31/0.5)]"
            : "border-transparent bg-white/75",
        )}
      >
        <div className="container-page flex h-16 items-center justify-between gap-4 md:h-[4.5rem]">
          <Logo href={href(locale, "home")} />

          <nav aria-label={t.nav.mainLabel} className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {nav.map((link) => (
                <li key={link.key} className={cn(link.wideOnly && "hidden xl:block")}>
                  <Link
                    href={href(locale, link.key)}
                    className={cn(
                      "relative rounded-lg px-2.5 py-2 text-sm font-semibold transition-colors",
                      isActive(link.key)
                        ? "text-brand-800"
                        : "text-ink-600 hover:text-ink-950",
                    )}
                  >
                    {link.label}
                    <span
                      className={cn(
                        "absolute inset-x-2.5 -bottom-0.5 h-0.5 rounded-full bg-brand-600 transition-transform duration-200",
                        isActive(link.key) ? "scale-x-100" : "scale-x-0",
                      )}
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="hidden items-center gap-2.5 lg:flex">
            {/*
              A labelled pill rather than a bare 36 px square, matching the
              phone header. The 56 px it adds is exactly what the nav links gave
              up above, so the phone and WhatsApp buttons do not shift.
            */}
            <Link
              href={searchPath(locale)}
              prefetch={false}
              aria-label={search.ariaLabel}
              title={search.pageTitle}
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-border px-2.5 text-[13px] font-semibold text-ink-700 transition hover:border-brand-300 hover:text-brand-700"
            >
              <Search aria-hidden className="size-4" />
              <span>{search.searchButton}</span>
            </Link>
            <LanguageSwitcher locale={locale} />
            <Button asChild variant="outline" size="default" className="px-4">
              <a href={telLink(locale)}>
                <Phone aria-hidden />
                {publishedPhone ? (
                  <>
                    <span className="hidden xl:inline">{publishedPhone}</span>
                    <span className="xl:hidden">{t.header.callShort}</span>
                  </>
                ) : (
                  <span>{t.nav.contact}</span>
                )}
              </a>
            </Button>
            <Button asChild variant="whatsapp" size="default">
              <Link href={href(locale, "contact")}>
                <WhatsAppIcon className="size-4" />
                {t.header.quote}
              </Link>
            </Button>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            {/*
              Search sits immediately beside the language button and reads as a
              control, not a surprise: the magnifier is joined by the word
              ("Search" / "Cari" / "搜索") wherever there is room for it. Below
              384 px — older 360 px and 375 px phones — the logo, this pill, the
              language pill and the menu no longer fit on one line, so the word
              drops and the button keeps a slightly wider icon-only shape. The
              phone and WhatsApp actions live in their own places (desktop
              cluster / fixed bottom bar) and are not touched by this width.
            */}
            <Link
              href={searchPath(locale)}
              prefetch={false}
              aria-label={search.ariaLabel}
              title={search.pageTitle}
              className="inline-flex h-10 w-11 shrink-0 items-center justify-center gap-1.5 rounded-xl border border-border bg-white text-[13px] font-semibold text-ink-700 transition hover:border-brand-300 hover:text-brand-700 min-[384px]:w-auto min-[384px]:px-2.5"
            >
              <Search aria-hidden className="size-4" />
              <span className="hidden min-[384px]:inline">{search.searchButton}</span>
            </Link>
            <LanguageSwitcher locale={locale} />
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex size-10 items-center justify-center rounded-xl border border-border bg-white text-ink-800 transition hover:bg-muted"
              aria-label={t.header.openMenu}
              aria-expanded={open}
            >
              <Menu aria-hidden className="size-5" />
            </button>
          </div>
        </div>
      </header>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent className="flex flex-col">
          <div className="flex items-center justify-between border-b border-border px-5 py-4">
            <Logo href={href(locale, "home")} />
            <SheetClose
              className="inline-flex size-10 items-center justify-center rounded-xl border border-border text-ink-700 transition hover:bg-muted"
              aria-label={t.header.closeMenu}
            >
              <X aria-hidden className="size-5" />
            </SheetClose>
          </div>
          <SheetTitle className="sr-only">{t.header.menuTitle}</SheetTitle>
          <SheetDescription className="sr-only">{t.header.menuDescription}</SheetDescription>

          <nav aria-label={t.nav.mobileLabel} className="flex-1 overflow-y-auto px-3 py-4">
            <ul className="flex flex-col">
              <li>
                <SheetClose asChild>
                  <Link
                    href={href(locale, "home")}
                    className={cn(
                      "flex items-center justify-between rounded-xl px-3 py-3.5 text-[15px] font-semibold transition",
                      pathname === href(locale, "home")
                        ? "bg-brand-50 text-brand-800"
                        : "text-ink-800 hover:bg-muted",
                    )}
                  >
                    {t.nav.home}
                  </Link>
                </SheetClose>
              </li>
              {nav.map((link) => (
                <li key={link.key}>
                  <SheetClose asChild>
                    <Link
                      href={href(locale, link.key)}
                      className={cn(
                        "flex items-center justify-between rounded-xl px-3 py-3.5 text-[15px] font-semibold transition",
                        isActive(link.key)
                          ? "bg-brand-50 text-brand-800"
                          : "text-ink-800 hover:bg-muted",
                      )}
                    >
                      {link.label}
                    </Link>
                  </SheetClose>
                </li>
              ))}
              <li>
                <SheetClose asChild>
                  <Link
                    href={href(locale, "blog")}
                    className="flex items-center justify-between rounded-xl px-3 py-3.5 text-[15px] font-semibold text-ink-800 transition hover:bg-muted"
                  >
                    {t.nav.blog}
                  </Link>
                </SheetClose>
              </li>
              <li>
                <SheetClose asChild>
                  <Link
                    href={href(locale, "about")}
                    className="flex items-center justify-between rounded-xl px-3 py-3.5 text-[15px] font-semibold text-ink-800 transition hover:bg-muted"
                  >
                    {t.nav.about}
                  </Link>
                </SheetClose>
              </li>
            </ul>
          </nav>

          <div className="space-y-2.5 border-t border-border p-5">
            <Button asChild variant="whatsapp" size="lg" className="w-full">
              <a
                href={whatsappLink(t.whatsapp.hero, locale)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon className="size-4" />
                {t.header.whatsappUs}
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="w-full">
              <a href={telLink(locale)}>
                <Phone aria-hidden />
                {publishedPhone || t.nav.contact}
              </a>
            </Button>
            <Button asChild variant="ghost" size="lg" className="w-full">
              <a href={mailtoLink(t.email.general, t.email.body)}>
                <Mail aria-hidden />
                {t.header.emailUs}
              </a>
            </Button>
            <p className="pt-1 text-center text-xs text-ink-500">{t.header.hours}</p>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
