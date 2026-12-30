"use client";

import * as React from "react";
import type { Locale } from "@/lib/i18n/config";
import { fmt, ringgit, toolUi } from "@/lib/tools/i18n";
import { gasTopUp } from "@/lib/tools/calc";
import { gasTopUpRates, isFromRate } from "@/lib/tools/config";
import {
  Breakdown,
  EstimateNote,
  NumberField,
  ResultHero,
  SelectField,
  Stat,
  ToolActions,
  ToolCard,
} from "@/components/tools/parts";

const copy = {
  en: {
    intro:
      "A top-up is priced by pressure added, not by unit size: pick the refrigerant on the nameplate, say how many PSI the system is short, and the approved rate per PSI does the rest. The figure is a starting point until the leak test is done — gas that leaves once leaves again.",
    gas: "Refrigerant on the nameplate",
    psi: "PSI to add",
    units: "Number of units",
    resultTitle: "Starting top-up price",
    perUnit: "Per unit",
    total: "Total",
    perPsi: "Rate per PSI",
    fromLabel: "From",
    fixedLabel: "Fixed",
    whyTitle: "Why the price is a starting figure",
    why: [
      "The final charge depends on how much pressure the system actually takes once it is connected — a system holding 40 PSI of a gas that should sit at 130 PSI needs more than one that is only slightly low.",
      "If the leak test finds a leak, the gas leaves again within weeks. The repair is a separate approved row, quoted before it starts, and a top-up without finding the leak is money spent twice.",
    ],
    includedTitle: "Included in the top-up",
    included: [
      "Pressure check on both the low and high side before anything is added",
      "Leak test at the joints and the service valves",
      "Top-up to the pressure the manufacturer specifies for the ambient",
      "A written note of what went in and what the system is holding",
    ],
    notIncludedTitle: "Quoted separately if found",
    notIncluded: [
      "Leak repair — minor from RM 180, major from RM 300",
      "Parts such as a faulty valve, flare or PCB",
      "A second visit if the leak returns after a repair",
    ],
  },
  ms: {
    intro:
      "Tambah gas dihargakan mengikut tekanan yang ditambah, bukan saiz unit: pilih refrigeran pada plat nama, nyatakan berapa PSI sistem kurang, dan kadar rasmi setiap PSI akan mengira selebihnya. Angka ini titik permulaan sehingga ujian kebocoran dibuat — gas yang keluar sekali akan keluar lagi.",
    gas: "Refrigeran pada plat nama",
    psi: "PSI untuk ditambah",
    units: "Bilangan unit",
    resultTitle: "Harga permulaan tambah gas",
    perUnit: "Seunit",
    total: "Jumlah",
    perPsi: "Kadar setiap PSI",
    fromLabel: "Dari",
    fixedLabel: "Tetap",
    whyTitle: "Mengapa harga ini titik permulaan",
    why: [
      "Caj akhir bergantung pada berapa banyak tekanan yang benar-benar masuk apabila disambung — sistem yang memegang 40 PSI bagi gas yang sepatutnya 130 PSI memerlukan lebih daripada sistem yang hanya sedikit rendah.",
      "Jika ujian kebocoran menemui kebocoran, gas akan keluar semula dalam beberapa minggu. Pembaikan ialah baris berasingan yang diluluskan, disebut sebelum bermula, dan tambah gas tanpa mencari kebocoran ialah wang dibelanjakan dua kali.",
    ],
    includedTitle: "Termasuk dalam tambah gas",
    included: [
      "Semakan tekanan sisi rendah dan tinggi sebelum apa-apa ditambah",
      "Ujian kebocoran pada sambungan dan injap servis",
      "Tambah sehingga tekanan yang ditetapkan pengeluar untuk suhu sekeliling",
      "Nota bertulis tentang apa yang dimasukkan dan apa yang dipegang sistem",
    ],
    notIncludedTitle: "Disebut berasingan jika ditemui",
    notIncluded: [
      "Pembaikan kebocoran — kecil dari RM 180, besar dari RM 300",
      "Alat ganti seperti injap, flare atau PCB yang rosak",
      "Lawatan kedua jika kebocoran kembali selepas pembaikan",
    ],
  },
  zh: {
    intro:
      "加冷媒按补充的压力计价，不按机身大小：选铭牌上的冷媒型号，填入系统差多少 PSI，核准的每 PSI 费率会算出其余部分。在测漏完成前，这只是起点 —— 漏过一次的冷媒，还会再漏。",
    gas: "铭牌上的冷媒型号",
    psi: "需补充的 PSI",
    units: "台数",
    resultTitle: "加冷媒起步价",
    perUnit: "每台",
    total: "合计",
    perPsi: "每 PSI 费率",
    fromLabel: "起",
    fixedLabel: "固定",
    whyTitle: "为什么这是一个起步价",
    why: [
      "最终充注量取决于接上压力表后系统实际能吃进多少 —— 该到 130 PSI 却只剩 40 PSI 的系统，比只低一点的系统要多加。",
      "如果测漏发现泄漏，冷媒几周内又会漏掉。维修是另一条核准价目，动工前报价；不找漏点只加冷媒，等于同一笔钱花两次。",
    ],
    includedTitle: "加冷媒包含",
    included: [
      "加注前先测低压与高压两侧压力",
      "接头与检修阀的测漏",
      "按厂家针对环境温度规定的压力加注到位",
      "书面记录加了多少、系统目前压力多少",
    ],
    notIncludedTitle: "如发现则另计",
    notIncluded: [
      "漏点维修 —— 小的 RM 180 起，大的 RM 300 起",
      "故障阀门、喇叭口或电路板等零件",
      "维修后再次泄漏的第二次上门",
    ],
  },
} as const;

const firstGas = gasTopUpRates[0]?.gas ?? "R32";

const initial = {
  gas: firstGas,
  psi: 10,
  units: 1,
};

export function GasTopUpEstimator({ locale }: { locale: Locale }) {
  const c = copy[locale];
  const t = toolUi[locale];
  const [state, setState] = React.useState(initial);
  const set = <K extends keyof typeof initial>(key: K, value: (typeof initial)[K]) =>
    setState((prev) => ({ ...prev, [key]: value }));

  const rate = gasTopUpRates.find((entry) => entry.gas === state.gas) ?? gasTopUpRates[0];
  const result = gasTopUp({ perPsi: rate?.perPsi ?? 0, psi: state.psi, units: state.units });
  const from = rate ? isFromRate(rate.gas) : true;

  const message = [
    "Hi ALFAZAL AIR CARE, I used the gas top-up estimator.",
    `Gas: ${state.gas}`,
    `Units: ${state.units}`,
    `PSI to add: ${state.psi}`,
    `Starting price: RM ${result.perUnit} per unit, RM ${result.total} total`,
    "Please confirm after the leak test.",
  ].join("\n");

  return (
    <div className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
      <ToolCard>
        <p className="text-[13px] leading-relaxed text-ink-600">{c.intro}</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <SelectField
            id="gas-type"
            label={c.gas}
            value={state.gas}
            onChange={(value) => set("gas", value)}
            options={gasTopUpRates.map((entry) => ({
              value: entry.gas,
              label: `${entry.gas} — ${ringgit(entry.perPsi, locale, 2)}/${locale === "zh" ? "PSI" : "PSI"}`,
            }))}
          />
          <NumberField
            id="gas-psi"
            label={c.psi}
            value={state.psi}
            onChange={(value) => set("psi", value)}
            min={1}
            max={60}
            step={1}
            suffix="PSI"
          />
          <NumberField
            id="gas-units"
            label={c.units}
            value={state.units}
            onChange={(value) => set("units", value)}
            min={1}
            max={10}
          />
        </div>
        <ToolActions locale={locale} onReset={() => setState(initial)} message={message} />
      </ToolCard>

      <ToolCard className="lg:sticky lg:top-24">
        <ResultHero
          eyebrow={c.resultTitle}
          value={`${from ? `${c.fromLabel} ` : ""}${ringgit(result.total, locale, 0)}`}
          unit={`${locale === "en" ? "for" : locale === "ms" ? "untuk" : "共"} ${result.units} ${t.units}`}
          sub={`${c.perUnit}: ${ringgit(result.perUnit, locale, 0)} · ${c.perPsi}: ${ringgit(rate?.perPsi ?? 0, locale, 2)}`}
        />
        <div className="mt-3 grid grid-cols-2 gap-2.5">
          <Stat label={c.perUnit} value={ringgit(result.perUnit, locale, 0)} />
          <Stat
            label={c.perPsi}
            value={`${ringgit(rate?.perPsi ?? 0, locale, 2)} · ${from ? c.fromLabel : c.fixedLabel}`}
          />
        </div>

        <div className="mt-4 rounded-2xl border border-brand-200 bg-brand-50/70 p-4">
          <p className="font-display text-[13px] font-bold text-brand-900">{c.whyTitle}</p>
          <ul className="mt-2 space-y-1.5">
            {c.why.map((item) => (
              <li key={item} className="text-[12px] leading-relaxed text-ink-700">
                • {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-border bg-white p-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-brand-700">
              {c.includedTitle}
            </p>
            <ul className="mt-2 space-y-1.5">
              {c.included.map((item) => (
                <li key={item} className="text-[12px] leading-relaxed text-ink-700">
                  • {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-border bg-muted/40 p-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-ink-500">
              {c.notIncludedTitle}
            </p>
            <ul className="mt-2 space-y-1.5">
              {c.notIncluded.map((item) => (
                <li key={item} className="text-[12px] leading-relaxed text-ink-600">
                  • {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Breakdown
          rows={[
            { label: c.gas, value: state.gas },
            { label: c.psi, value: `${fmt(result.psi, locale)} PSI` },
            { label: c.units, value: fmt(result.units, locale) },
          ]}
        />
        <EstimateNote locale={locale} />
      </ToolCard>
    </div>
  );
}
