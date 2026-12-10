import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { href } from "@/lib/i18n/routes";
import { findUnitRow, priceText } from "@/lib/pricing";
import { hpBands } from "@/lib/pricing/hp-bands";

/**
 * "What a visit costs in this area" — a small table on the deepened area pages.
 *
 * Every figure is read out of `lib/pricing`, the typed transcription of the
 * owner's price list, so an area page can never quote a price the pricing page
 * does not. The rates are the same city-wide; the point of the block on an area
 * page is that a reader who arrived by neighbourhood should not have to go and
 * find the price page to learn what a service costs.
 */

const copy = {
  en: {
    title: "What a visit costs in this area",
    body: "The same published rates apply across the Klang Valley — there is no surcharge for a particular neighbourhood. Figures below are per unit, before any work is agreed.",
    service: "Normal service",
    wash: "Chemical wash",
    wall: "Wall-mounted",
    cassette: "Ceiling cassette",
    more: "Full price list and what each service includes",
    bulk: "Bulk rates from twenty units",
  },
  ms: {
    title: "Kos lawatan di kawasan ini",
    body: "Kadar yang diterbitkan sama di seluruh Lembah Klang — tiada caj tambahan untuk kawasan tertentu. Angka di bawah ialah seunit, sebelum apa-apa kerja dipersetujui.",
    service: "Servis biasa",
    wash: "Cuci kimia",
    wall: "Unit dinding",
    cassette: "Cassette siling",
    more: "Senarai harga penuh dan apa yang termasuk",
    bulk: "Kadar pukal dari dua puluh unit",
  },
  zh: {
    title: "本区上门的价格",
    body: "整个巴生谷适用同一份已公布价格 —— 不会因为某个社区而加价。下列数字为每台价格，是在确认工程之前。",
    service: "常规保养",
    wash: "化学清洗",
    wall: "壁挂式",
    cassette: "天花卡式",
    more: "完整价目表与各项包含内容",
    bulk: "二十台起的批量价",
  },
} as const;

const systems = [
  {
    key: "wall" as const,
    labelKey: "wall" as const,
    page: "wallMountServicing" as const,
  },
  {
    key: "cassette" as const,
    labelKey: "cassette" as const,
    page: "cassetteServicing" as const,
  },
];

function figure(
  system: "wall" | "cassette",
  category: "Normal Servicing" | "Chemical Wash",
  hp: string,
) {
  const row = findUnitRow(category, system, hp);
  return row ? priceText(row) : "—";
}

export function AreaPriceBlock({ locale }: { locale: Locale }) {
  const c = copy[locale];

  return (
    <section className="mt-10 rounded-2xl border border-border bg-ink-50/40 p-5 sm:p-6">
      <h2 className="font-display text-xl font-bold text-ink-950">{c.title}</h2>
      <p className="mt-2 text-[13.5px] leading-relaxed text-ink-600">
        {c.body}
      </p>

      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[26rem] border-collapse text-left text-[13px]">
          <thead>
            <tr className="text-[11.5px] uppercase tracking-wide text-ink-500">
              <th scope="col" className="pb-2 pr-3 font-medium">
                &nbsp;
              </th>
              <th scope="col" className="pb-2 pr-3 font-medium">
                {c.service}
              </th>
              <th scope="col" className="pb-2 font-medium">
                {c.wash}
              </th>
            </tr>
          </thead>
          <tbody>
            {systems.map((system) => (
              <tr key={system.key} className="border-t border-border/70">
                <th
                  scope="row"
                  className="py-2 pr-3 text-left font-semibold text-ink-900"
                >
                  <Link
                    href={href(locale, system.page)}
                    className="hover:text-brand-700"
                  >
                    {c[system.labelKey]}
                  </Link>
                </th>
                <td className="py-2 pr-3 tabular-nums text-ink-700">
                  {hpBands[system.key]
                    .map((band) =>
                      figure(
                        system.key,
                        "Normal Servicing",
                        band.label.replace(" HP", ""),
                      ),
                    )
                    .join(" · ")}
                </td>
                <td className="py-2 text-ink-700">
                  {hpBands[system.key]
                    .map((band) =>
                      figure(
                        system.key,
                        "Chemical Wash",
                        band.label.replace(" HP", ""),
                      ),
                    )
                    .join(" · ")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[12.5px]">
        <Link
          href={href(locale, "pricing")}
          className="inline-flex items-center gap-1.5 font-semibold text-brand-700 hover:text-brand-800"
        >
          {c.more}
          <ArrowRight aria-hidden className="size-3.5" />
        </Link>
        <Link
          href={href(locale, "bulkServicing")}
          className="font-medium text-ink-600 hover:text-brand-700"
        >
          {c.bulk}
        </Link>
      </p>
    </section>
  );
}
