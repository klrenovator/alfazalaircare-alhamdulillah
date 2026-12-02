import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ToolsHubPage } from "@/components/pages/tools-hub";
import { locales, localeMeta, type Locale } from "@/lib/i18n/config";
import { siteConfig, siteUrl } from "@/lib/site";
import { toolUi } from "@/lib/tools/i18n";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

function assertLocale(value: string): Locale {
  if (!(locales as readonly string[]).includes(value)) notFound();
  return value as Locale;
}

const meta = {
  en: {
    title: "Aircon Calculators & Estimators (Free Online Tools)",
    description:
      "Free aircon calculators for Malaysia: BTU and HP sizing, running cost, inverter payback, installation and servicing estimates, repair-or-replace and fault finding.",
  },
  ms: {
    title: "Kalkulator & Penganggar Aircond (Alat Dalam Talian Percuma)",
    description:
      "Kalkulator aircond percuma untuk Malaysia: saiz BTU dan HP, kos elektrik, pulang modal inverter, anggaran pemasangan dan servis, serta pembantu kerosakan.",
  },
  zh: {
    title: "空调计算器与估算工具（免费在线）",
    description:
      "马来西亚免费空调计算器：BTU 与匹数选型、电费、变频回本、安装与保养价格估算、维修对比更换，以及故障自查助手。",
  },
} as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = assertLocale(raw);
  const c = meta[locale];
  const prefix = locale === "en" ? "" : `/${locale}`;
  const canonical = `${siteUrl}${prefix}/aircon-calculators`;

  const languages: Record<string, string> = {};
  for (const entry of locales) {
    languages[localeMeta[entry].hreflang] =
      `${siteUrl}/${entry === "en" ? "" : `${entry}/`}aircon-calculators`;
  }
  languages["x-default"] = `${siteUrl}/aircon-calculators`;

  return {
    title: c.title,
    description: c.description,
    alternates: { canonical, languages },
    openGraph: {
      type: "website",
      locale: localeMeta[locale].ogLocale,
      alternateLocale: localeMeta[locale].ogAlternates,
      url: canonical,
      siteName: siteConfig.name,
      title: c.title,
      description: c.description,
      images: [{ url: `${siteUrl}/og-image.png`, width: 1200, height: 630, alt: c.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: c.title,
      description: c.description,
      images: [`${siteUrl}/og-image.png`],
    },
    robots: { index: true, follow: true },
    other: {
      "content-language": localeMeta[locale].htmlLang,
    },
  };
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = assertLocale(raw);
  if (!toolUi[locale]) notFound();
  return <ToolsHubPage locale={locale} />;
}
