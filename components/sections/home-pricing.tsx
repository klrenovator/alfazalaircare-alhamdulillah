import Link from "next/link";
import { ArrowRight, Info, ShieldCheck } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { pricingHighlights } from "@/lib/content/pricing";
import type { Locale } from "@/lib/i18n/config";
import { href } from "@/lib/i18n/routes";

const heading = {
  en: {
    eyebrow: "Clear pricing",
    title: "Know the number before you book",
    description:
      "These are the starting prices for the most common jobs in the Klang Valley. Every line states what is included, and the final figure is confirmed on site before any work starts.",
    cta: "See the full price list",
    note: "Every figure is per unit, in Ringgit Malaysia, and confirmed in writing before work starts. Conditions that change the price are listed on the price page.",
    warranty: "Written workmanship warranty on every job",
    bulk: "Servicing 20 units or more? See bulk servicing rates",
  },
  ms: {
    eyebrow: "Harga jelas",
    title: "Tahu jumlahnya sebelum menempah",
    description:
      "Ini harga permulaan untuk kerja paling biasa di Lembah Klang. Setiap baris menyatakan apa yang termasuk, dan jumlah akhir disahkan di lokasi sebelum kerja bermula.",
    cta: "Lihat senarai harga penuh",
    note: "Setiap angka adalah seunit, dalam Ringgit Malaysia, dan disahkan secara bertulis sebelum kerja bermula. Syarat yang mengubah harga disenaraikan di halaman harga.",
    warranty: "Waranti kerja bertulis pada setiap kerja",
    bulk: "Servis 20 unit atau lebih? Lihat kadar servis pukal",
  },
  zh: {
    eyebrow: "价格透明",
    title: "预约之前，先知道价钱",
    description:
      "以下是巴生谷最常见工程项目的起价。每一项都注明包含内容，最终金额会在动工前于现场确认。",
    cta: "查看完整价目表",
    note: "所有价格以马币按台计算，动工前以书面确认。影响价格的条件列在价格页。",
    warranty: "每项工程均附书面施工保修",
    bulk: "20 台以上？查看批量保养价格",
  },
};

export function HomePricing({ locale }: { locale: Locale }) {
  const h = heading[locale];

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="container-page">
        <SectionHeading
          align="center"
          eyebrow={h.eyebrow}
          title={h.title}
          description={h.description}
        />

        <div className="mx-auto mt-10 max-w-4xl overflow-hidden rounded-2xl border border-border shadow-soft">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">{h.title}</caption>
            <thead>
              <tr className="bg-ink-950 text-white">
                <th scope="col" className="px-4 py-3 text-[12.5px] font-semibold sm:px-5">
                  {locale === "en" ? "Service" : locale === "ms" ? "Perkhidmatan" : "服务"}
                </th>
                <th scope="col" className="hidden px-4 py-3 text-[12.5px] font-semibold sm:table-cell sm:px-5">
                  {locale === "en" ? "Unit" : locale === "ms" ? "Unit" : "机型"}
                </th>
                <th scope="col" className="px-4 py-3 text-right text-[12.5px] font-semibold sm:px-5">
                  {locale === "en" ? "From" : locale === "ms" ? "Dari" : "起价"}
                </th>
              </tr>
            </thead>
            <tbody>
              {pricingHighlights.map((row, index) => (
                <tr
                  key={row.key}
                  className={index % 2 === 0 ? "bg-white" : "bg-muted/40"}
                >
                  <td className="px-4 py-3 sm:px-5">
                    <span className="block text-[13.5px] font-semibold text-ink-900">
                      {row.service[locale]}
                    </span>
                    <span className="mt-0.5 block text-[12px] leading-snug text-ink-500">
                      {row.includes[locale]}
                    </span>
                  </td>
                  <td className="hidden px-4 py-3 text-[12.5px] text-ink-600 sm:table-cell sm:px-5">
                    {row.unit[locale]}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-right font-display text-[14.5px] font-bold text-ink-950 sm:px-5">
                    {row.price}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mx-auto mt-5 flex max-w-4xl flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <p className="flex items-start gap-2 text-[12px] leading-relaxed text-ink-500">
            <Info aria-hidden className="mt-0.5 size-3.5 shrink-0 text-brand-600" />
            {h.note}
          </p>
          <p className="flex items-start gap-2 text-[12px] leading-relaxed text-ink-500">
            <ShieldCheck aria-hidden className="mt-0.5 size-3.5 shrink-0 text-cyan-700" />
            {h.warranty}
          </p>
        </div>

        <div className="mt-8 flex justify-center">
          <Button asChild variant="brand" size="lg">
            <Link href={href(locale, "pricing")}>
              {h.cta}
              <ArrowRight aria-hidden />
            </Link>
          </Button>
        </div>

        <p className="mt-4 text-center text-[12.5px] text-ink-500">
          <Link
            href={href(locale, "bulkServicing")}
            className="font-semibold text-brand-700 underline-offset-4 hover:underline"
          >
            {h.bulk}
          </Link>
        </p>
      </div>
    </section>
  );
}
