import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HomeHero } from "@/components/sections/home-hero";
import { HomeServices } from "@/components/sections/home-services";
import { HomeProblems } from "@/components/sections/home-problems";
import { HomeTools } from "@/components/sections/home-tools";
import { HomePricing } from "@/components/sections/home-pricing";
import { HomeProcess } from "@/components/sections/home-process";
import { HomePromise } from "@/components/sections/home-promise";
import { HomeCoverage } from "@/components/sections/home-coverage";
import { HomeFaq } from "@/components/sections/home-faq";
import { HomeCta } from "@/components/sections/home-cta";
import { locales, type Locale } from "@/lib/i18n/config";
import { localizedMetadata } from "@/lib/i18n/metadata";

const copy = {
  en: {
    title: "Air-Cond Servicing, Chemical Wash & Installation",
    description:
      "Air-cond specialist in KL and Selangor. Chemical wash from RM160, servicing RM99, installation RM250. Written quote before work; weekly booking slots Mon–Sat.",
    keywords: [
      "aircond service KL",
      "air cond servicing Selangor",
      "chemical wash aircond price",
      "aircond installation Kuala Lumpur",
      "aircond repair near me",
      "ALFAZAL AIR CARE",
    ],
  },
  ms: {
    title: "Servis Aircond, Cuci Kimia & Pemasangan di KL & Selangor",
    description:
      "Pakar aircond di KL dan Selangor. Cuci kimia dari RM160, servis RM99, pasang RM250. Sebut harga bertulis sebelum kerja; tempahan Isnin–Sabtu.",
    keywords: [
      "servis aircond KL",
      "cuci kimia aircond",
      "harga servis aircond",
      "pasang aircond baru",
      "baiki aircond Selangor",
      "ALFAZAL AIR CARE",
    ],
  },
  zh: {
    title: "吉隆坡与雪兰莪空调保养、化学清洗与安装",
    description:
      "吉隆坡与雪兰莪的空调专家。化学清洗 RM160 起、保养 RM99 起、安装 RM250 起。动工前书面报价，周一至周六接受预约。",
    keywords: [
      "吉隆坡空调服务",
      "空调清洗",
      "空调维修",
      "马来西亚空调安装",
      "雪兰莪空调",
      "ALFAZAL AIR CARE",
    ],
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  if (!locales.includes(locale)) return {};
  const c = copy[locale];

  return localizedMetadata({
    locale,
    key: "home",
    title: c.title,
    description: c.description,
    keywords: c.keywords,
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  if (!locales.includes(locale)) notFound();

  return (
    <>
      <HomeHero locale={locale} />
      <HomeServices locale={locale} />
      <HomeProblems locale={locale} />
      <HomeTools locale={locale} />
      <HomePricing locale={locale} />
      <HomeProcess locale={locale} />
      <HomePromise locale={locale} />
      <HomeCoverage locale={locale} />
      <HomeFaq locale={locale} />
      <HomeCta locale={locale} />
    </>
  );
}
