import type { Metadata, Viewport } from "next";
import "./globals.css";
import { fontBody, fontHeading } from "@/app/fonts";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { FloatingWhatsApp } from "@/components/layout/floating-whatsapp";
import { MobileCallBar } from "@/components/layout/mobile-call-bar";
import { ConsentBanner } from "@/components/consent-banner";
import { WebAnalytics } from "@/components/analytics";
import { JsonLd } from "@/components/json-ld";
import { siteConfig, siteUrl } from "@/lib/site";
import {
  getLocalBusinessSchema,
  getOrganizationSchema,
  getWebsiteSchema,
  graph,
} from "@/lib/structured-data";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteConfig.name} | Air-Cond Servicing, Repair & Installation in Klang Valley`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: siteUrl }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: "Air Conditioning Services",
  keywords: [
    "air cond service Klang Valley",
    "aircond servicing Kuala Lumpur",
    "chemical wash air cond",
    "air cond repair Selangor",
    "air cond installation Puchong",
    "aircond gas top up Shah Alam",
    "air conditioning service Cheras",
    "Al Fazal Air Care",
  ],
  alternates: { canonical: siteUrl },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteUrl,
    siteName: siteConfig.name,
    title: `${siteConfig.name} | Air-Cond Servicing, Repair & Installation`,
    description: siteConfig.description,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} — air-cond servicing across the Klang Valley`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | Air-Cond Servicing in the Klang Valley`,
    description: siteConfig.description,
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: { telephone: true, address: true, email: true },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180" }],
  },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#06121f" },
  ],
  width: "device-width",
  initialScale: 1,
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-MY" className={cn(fontHeading.variable, fontBody.variable)}>
      <body className="min-h-dvh bg-background font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink-950 focus:shadow-lift"
        >
          Skip to content
        </a>

        <JsonLd
          id="site-schema"
          data={graph([
            getOrganizationSchema(),
            getWebsiteSchema(),
            getLocalBusinessSchema(),
          ])}
        />

        <SiteHeader />
        <main id="main-content" className="pb-16 sm:pb-0">
          {children}
        </main>
        <SiteFooter />
        <FloatingWhatsApp />
        <MobileCallBar />
        <ConsentBanner />
        <WebAnalytics />
      </body>
    </html>
  );
}
