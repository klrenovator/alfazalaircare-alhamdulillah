import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HomeHero } from "@/components/sections/home-hero";
import { HomeServices } from "@/components/sections/home-services";
import { HomeProblems } from "@/components/sections/home-problems";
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
    title: "Air-Cond Servicing, Chemical Wash & Installation in KL & Selangor | ALFAZAL AIR CARE",
    description:
      "Air-cond specialist for Kuala Lumpur and Selangor. Chemical wash from RM160, servicing from RM99, installation from RM250. Written quote before work, diagnosed properly, WhatsApp reply within 15 minutes.",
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
    title: "Servis Aircond, Cuci Kimia & Pemasangan di KL & Selangor | ALFAZAL AIR CARE",
    description:
      "Pakar aircond untuk Kuala Lumpur dan Selangor. Cuci kimia dari RM160, servis dari RM99, pemasangan dari RM250. Sebut harga bertulis sebelum kerja, diagnosis betul, balasan WhatsApp dalam 15 minit.",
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
    title: "吉隆坡与雪兰莪空调保养、化学清洗与安装 | ALFAZAL AIR CARE",
    description:
      "吉隆坡与雪兰莪的空调专家。化学清洗 RM160 起、常规保养 RM99 起、安装 RM250 起。动工前书面报价、正规诊断、WhatsApp 15 分钟内回复。",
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
      <HomePricing locale={locale} />
      <HomeProcess locale={locale} />
      <HomePromise locale={locale} />
      <HomeCoverage locale={locale} />
      <HomeFaq locale={locale} />
      <HomeCta locale={locale} />
    </>
  );
}
