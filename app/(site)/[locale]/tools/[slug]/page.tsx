import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ToolPage } from "@/components/pages/tool-page";
import { locales, localeMeta, type Locale } from "@/lib/i18n/config";
import { siteConfig, siteUrl } from "@/lib/site";
import { liveTools, toolBySlug } from "@/lib/tools/registry";
import { toolUi } from "@/lib/tools/i18n";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => liveTools.map((tool) => ({ locale, slug: tool.slug })));
}

function assertLocale(value: string): Locale {
  if (!(locales as readonly string[]).includes(value)) notFound();
  return value as Locale;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale = assertLocale(raw);
  const tool = toolBySlug(slug);
  if (!tool || tool.status !== "live") notFound();

  const prefix = locale === "en" ? "" : `/${locale}`;
  const canonical = `${siteUrl}${prefix}/tools/${tool.slug}`;
  const languages: Record<string, string> = {};
  for (const entry of locales) {
    languages[localeMeta[entry].hreflang] =
      `${siteUrl}/${entry === "en" ? "" : `${entry}/`}tools/${tool.slug}`;
  }
  languages["x-default"] = `${siteUrl}/tools/${tool.slug}`;

  return {
    title: tool.metaTitle[locale],
    description: tool.metaDescription[locale],
    alternates: { canonical, languages },
    openGraph: {
      type: "website",
      locale: localeMeta[locale].ogLocale,
      alternateLocale: localeMeta[locale].ogAlternates,
      url: canonical,
      siteName: siteConfig.name,
      title: tool.metaTitle[locale],
      description: tool.metaDescription[locale],
      images: [{ url: `${siteUrl}/og-image.png`, width: 1200, height: 630, alt: tool.title[locale] }],
    },
    twitter: {
      card: "summary_large_image",
      title: tool.metaTitle[locale],
      description: tool.metaDescription[locale],
      images: [`${siteUrl}/og-image.png`],
    },
    robots: { index: true, follow: true },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale = assertLocale(raw);
  const tool = toolBySlug(slug);
  if (!tool || tool.status !== "live") notFound();

  // A live tool with no component would render an empty page — treat that as
  // a build error rather than shipping a calculator page with no calculator.
  if (!toolUi[locale]) notFound();

  return <ToolPage locale={locale} tool={tool} />;
}
