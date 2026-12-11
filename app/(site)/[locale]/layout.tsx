import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "../../globals.css";
import { fontBody, fontHeading } from "@/app/fonts";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { FloatingWhatsApp } from "@/components/layout/floating-whatsapp";
import { MobileCallBar } from "@/components/layout/mobile-call-bar";
import { ConsentBanner } from "@/components/consent-banner";
import { WebAnalytics } from "@/components/analytics";
import { JsonLd } from "@/components/json-ld";
import { localeMeta, locales, type Locale } from "@/lib/i18n/config";
import { dictionaries } from "@/lib/i18n/dictionary";
import { siteConfig, siteUrl } from "@/lib/site";
import {
  getLocalBusinessSchema,
  getOrganizationSchema,
  getWebsiteSchema,
  graph,
} from "@/lib/structured-data";
import { cn } from "@/lib/utils";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

/** Only the three supported locales are valid — anything else is a 404. */
function assertLocale(value: string): Locale {
  if (!(locales as readonly string[]).includes(value)) notFound();
  return value as Locale;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = assertLocale(raw);
  const t = dictionaries[locale];

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: `${t.brand.tagline} | ${siteConfig.name}`,
      template: `%s | ${siteConfig.name}`,
    },
    other: {
      "og:locale": localeMeta[locale].ogLocale,
      // Bing/Yandex verification, if the owner has one. Absent → no tag.
      ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
        ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
        : {}),
    },
    /**
     * Search Console verification.
     *
     * Set NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION in Vercel to the `content` value
     * of the HTML-tag method and redeploy — no code change, no file to edit.
     * While it is unset, no meta tag is rendered at all.
     */
    verification: {
      google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#050f2b" },
  ],
  width: "device-width",
  initialScale: 1,
  colorScheme: "light",
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = assertLocale(raw);
  const t = dictionaries[locale];

  return (
    <html
      lang={localeMeta[locale].htmlLang}
      dir={localeMeta[locale].dir}
      className={cn(fontHeading.variable, fontBody.variable)}
    >
      <body className="min-h-dvh bg-background font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink-950 focus:shadow-lift"
        >
          {t.header.skipToContent}
        </a>

        <JsonLd
          id="site-schema"
          data={graph([
            getOrganizationSchema(),
            getWebsiteSchema(locale),
            getLocalBusinessSchema(locale),
          ])}
        />

        <SiteHeader locale={locale} />
        <main id="main-content" className="pb-16 sm:pb-0">
          {children}
        </main>
        <SiteFooter locale={locale} />
        <FloatingWhatsApp locale={locale} />
        <MobileCallBar locale={locale} />
        <ConsentBanner locale={locale} />
        <WebAnalytics />
      </body>
    </html>
  );
}
