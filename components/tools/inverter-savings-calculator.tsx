"use client";

import * as React from "react";
import type { Locale } from "@/lib/i18n/config";
import { fmt, ringgit } from "@/lib/tools/i18n";
import { inverterSavings } from "@/lib/tools/calc";
import { energyDefaults } from "@/lib/tools/config";
import {
  Breakdown,
  EstimateNote,
  Field,
  NumberField,
  ResultHero,
  Stat,
  ToolActions,
  ToolCard,
} from "@/components/tools/parts";

const copy = {
  en: {
    intro:
      "Compare the same room served by a non-inverter and an inverter unit. The saving percentage is an assumption you control — not a claim we make.",
    kw: "Rated power (non-inverter)",
    hours: "Hours per day",
    days: "Days per month",
    units: "Number of units",
    tariff: "Electricity tariff",
    saving: "Assumed inverter saving",
    savingHint:
      "25% is a reasonable middle for a bedroom running most of the night. Short, hard runs save less; long, steady runs save more.",
    price: "Price difference between the two models",
    priceHint: "Inverter models usually cost RM 300–600 more for the same capacity.",
    resultTitle: "Estimated monthly saving",
    perMonth: "per month",
    standard: "Non-inverter",
    inverter: "Inverter",
    annual: "Saving per year",
    payback: "Pays back in",
    months: "months",
    noPayback: "Enter a price difference to see payback",
    comparison: "Monthly running cost",
    caveat:
      "This compares running cost only. An inverter unit also holds a steadier temperature, which most people notice more than the bill. The percentage above is an assumption for comparison, not a guaranteed saving.",
  },
  ms: {
    intro:
      "Bandingkan bilik yang sama dengan unit bukan inverter dan unit inverter. Peratus penjimatan ialah andaian yang anda kawal — bukan dakwaan kami.",
    kw: "Kuasa terkadar (bukan inverter)",
    hours: "Jam sehari",
    days: "Hari sebulan",
    units: "Bilangan unit",
    tariff: "Tarif elektrik",
    saving: "Andaian penjimatan inverter",
    savingHint:
      "25% ialah anggaran pertengahan untuk bilik tidur yang beroperasi hampir sepanjang malam. Penggunaan singkat menjimatkan kurang; penggunaan lama dan stabil menjimatkan lebih.",
    price: "Perbezaan harga antara dua model",
    priceHint: "Model inverter biasanya RM 300–600 lebih untuk kapasiti yang sama.",
    resultTitle: "Anggaran penjimatan bulanan",
    perMonth: "sebulan",
    standard: "Bukan inverter",
    inverter: "Inverter",
    annual: "Penjimatan setahun",
    payback: "Pulang modal dalam",
    months: "bulan",
    noPayback: "Masukkan perbezaan harga untuk melihat tempoh pulang modal",
    comparison: "Kos operasi bulanan",
    caveat:
      "Ini membandingkan kos operasi sahaja. Unit inverter juga mengekalkan suhu lebih stabil, yang lebih dirasai berbanding bil. Peratus di atas ialah andaian perbandingan, bukan jaminan penjimatan.",
  },
  zh: {
    intro:
      "比较同一间房使用定频机与变频机的运行成本。省电百分比是您可以调整的假设 —— 不是我们的宣传承诺。",
    kw: "额定功率（定频机）",
    hours: "每天使用小时",
    days: "每月使用天数",
    units: "台数",
    tariff: "电价",
    saving: "假设的变频省电比例",
    savingHint: "整夜运行的卧室取 25% 是合理中值。短时间猛开省得少；长时间稳定运行省得多。",
    price: "两个型号的价差",
    priceHint: "同容量下变频机型通常贵 RM 300–600。",
    resultTitle: "估算每月省下",
    perMonth: "每月",
    standard: "定频机",
    inverter: "变频机",
    annual: "每年省下",
    payback: "回本时间",
    months: "个月",
    noPayback: "填写价差即可看到回本时间",
    comparison: "每月运行费用",
    caveat:
      "这里只比较运行费用。变频机也能让温度更稳定，多数人对此的感受比电费更明显。上方的百分比是对比用的假设，不是保证的省电幅度。",
  },
} as const;

const initial = {
  kw: 1.1,
  hours: 8,
  days: 30,
  units: 1,
  tariff: energyDefaults.tariff,
  saving: 25,
  price: 400,
};

export function InverterSavingsCalculator({ locale }: { locale: Locale }) {
  const c = copy[locale];
  const [state, setState] = React.useState(initial);
  const set = <K extends keyof typeof initial>(key: K, value: number) =>
    setState((prev) => ({ ...prev, [key]: value }));

  const result = inverterSavings({
    kw: state.kw,
    hoursPerDay: state.hours,
    daysPerMonth: state.days,
    units: state.units,
    tariff: state.tariff,
    savingPercent: state.saving,
    priceDifference: state.price,
  });

  const message = [
    "Hi ALFAZAL AIR CARE, I compared inverter and non-inverter running costs.",
    `Unit: ${state.units} x ${state.kw} kW, ${state.hours} h/day, ${state.days} days/month, RM ${state.tariff.toFixed(2)}/kWh`,
    `Assumed inverter saving: ${state.saving}%`,
    `Result: RM ${result.monthlySaving.toFixed(2)}/month saved, RM ${result.annualSaving.toFixed(2)}/year`,
    state.price > 0 ? `Price difference RM ${state.price}, payback ${result.paybackMonths ?? "–"} months` : "",
    "Please quote an inverter replacement for my room.",
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <div className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
      <ToolCard>
        <p className="text-[13px] leading-relaxed text-ink-600">{c.intro}</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <NumberField
            id="iv-kw"
            label={c.kw}
            value={state.kw}
            onChange={(value) => set("kw", value)}
            min={0.1}
            max={15}
            step={0.05}
            suffix="kW"
          />
          <NumberField
            id="iv-hours"
            label={c.hours}
            value={state.hours}
            onChange={(value) => set("hours", value)}
            min={0.5}
            max={24}
            step={0.5}
            suffix="h"
          />
          <NumberField
            id="iv-days"
            label={c.days}
            value={state.days}
            onChange={(value) => set("days", value)}
            min={1}
            max={31}
          />
          <NumberField
            id="iv-units"
            label={c.units}
            value={state.units}
            onChange={(value) => set("units", value)}
            min={1}
            max={30}
          />
          <NumberField
            id="iv-tariff"
            label={c.tariff}
            value={state.tariff}
            onChange={(value) => set("tariff", value)}
            min={0.3}
            max={0.8}
            step={0.01}
            suffix="RM/kWh"
          />
          <NumberField
            id="iv-price"
            label={c.price}
            hint={c.priceHint}
            value={state.price}
            onChange={(value) => set("price", value)}
            min={0}
            max={5000}
            step={50}
            suffix="RM"
          />
          <Field id="iv-saving" label={c.saving} hint={c.savingHint} className="sm:col-span-2">
            <div className="flex items-center gap-3">
              <input
                id="iv-saving"
                type="range"
                min={5}
                max={50}
                step={1}
                value={state.saving}
                onChange={(event) => set("saving", Number(event.target.value))}
                className="h-2 w-full cursor-pointer appearance-none rounded-full bg-brand-100 accent-brand-600"
                aria-valuetext={`${state.saving}%`}
              />
              <span className="w-20 shrink-0 rounded-lg border border-border bg-muted/50 px-2.5 py-1.5 text-center text-[13px] font-bold tabular-nums text-ink-900">
                {state.saving}%
              </span>
            </div>
          </Field>
        </div>
        <ToolActions locale={locale} onReset={() => setState(initial)} message={message} />
      </ToolCard>

      <ToolCard className="lg:sticky lg:top-24">
        <ResultHero
          eyebrow={c.resultTitle}
          value={ringgit(result.monthlySaving, locale)}
          unit={c.perMonth}
          sub={`${c.annual}: ${ringgit(result.annualSaving, locale, 0)}`}
        />
        <div className="mt-3 grid grid-cols-2 gap-2.5">
          <Stat label={c.standard} value={ringgit(result.standardMonthlyCost, locale)} />
          <Stat label={c.inverter} value={ringgit(result.inverterMonthlyCost, locale)} />
        </div>
        <div className="mt-2.5">
          <Stat
            label={c.payback}
            value={
              result.paybackMonths === null
                ? c.noPayback
                : `${fmt(result.paybackMonths, locale)} ${c.months}`
            }
            sub={state.price > 0 ? `RM ${fmt(state.price, locale)} ${locale === "en" ? "price difference" : locale === "ms" ? "perbezaan harga" : "价差"}` : undefined}
          />
        </div>
        <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.12em] text-ink-500">
          {c.comparison}
        </p>
        <Breakdown
          rows={[
            { label: c.standard, value: ringgit(result.standardMonthlyCost, locale) },
            { label: c.inverter, value: ringgit(result.inverterMonthlyCost, locale) },
            { label: `${c.annual}`, value: ringgit(result.annualSaving, locale, 0) },
          ]}
        />
        <p className="mt-3 text-[12px] leading-relaxed text-ink-600">{c.caveat}</p>
        <EstimateNote locale={locale} />
      </ToolCard>
    </div>
  );
}
