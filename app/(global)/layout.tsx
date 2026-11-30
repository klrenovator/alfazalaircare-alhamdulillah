import type { Metadata, Viewport } from "next";
import "../globals.css";
import { fontBody, fontHeading } from "@/app/fonts";
import { siteConfig, siteUrl } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * Layout for non-localised routes: the 404 page, the API and the generated
 * files. It owns the `<html>` element so `app/(site)` can own its own.
 */
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteConfig.name} | Air-Cond Servicing, Repair & Installation in Klang Valley`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  robots: { index: false, follow: true },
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

export default function GlobalLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-MY" className={cn(fontHeading.variable, fontBody.variable)}>
      <body className="min-h-dvh bg-background font-sans antialiased">{children}</body>
    </html>
  );
}
