"use client";

import * as React from "react";
import type { Locale } from "@/lib/i18n/config";
import { fmt, ringgit, toolUi } from "@/lib/tools/i18n";
import { energyCost } from "@/lib/tools/calc";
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
      "Use the kW figure on the unit's rating plate (or the brochure), the hours you actually run it, and your own tariff. Everything recalculates instantly.",
    kw: "Rated power consumption",
    kwHint: "Look for ‘input power’ in kW on the sticker. A 1.0 HP inverter unit is usually 0.7–1.1 kW.",
    hours: "Hours per day",
    days: "Days per month",
    units: "Number of units running",
    tariff: "Electricity tariff",
    tariffHint:
      "Blended RM/kWh. The default is a typical domestic figure once a household passes 600 kWh; your bill is the only authority.",
    resultTitle: "Estimated running cost",
    perMonth: "per month",
    daily: "Per day",
    annual: "Per year",
    kwhMonth: "kWh per month",
    perHour: "Cost per hour",
    comparison: "Same unit, different habits",
    comparisonHint: "What the same air-conditioner costs if it runs for fewer or more hours a day.",
    hoursShort: "hours a day",
    note: "Inverter units draw less than their rated maximum most of the time, and a dirty coil or a hot room pushes consumption up. Treat the rated figure as a ceiling, and the bill as the test.",
  },
  ms: {
    intro:
      "Gunakan angka kW pada plat penilaian unit (atau risalah), jam penggunaan sebenar dan tarif anda sendiri. Semua nilai dikira semula serta-merta.",
    kw: "Penggunaan kuasa terkadar",
    kwHint: "Cari ‘kuasa input’ dalam kW pada pelekat. Unit inverter 1.0 HP biasanya 0.7–1.1 kW.",
    hours: "Jam sehari",
    days: "Hari sebulan",
    units: "Bilangan unit beroperasi",
    tariff: "Tarif elektrik",
    tariffHint:
      "RM/kWh campuran. Lalai ialah angka domestik biasa apabila isi rumah melebihi 600 kWh; bil anda ialah rujukan sebenar.",
    resultTitle: "Anggaran kos operasi",
    perMonth: "sebulan",
    daily: "Sehari",
    annual: "Setahun",
    kwhMonth: "kWh sebulan",
    perHour: "Kos sejam",
    comparison: "Unit sama, tabiat berbeza",
    comparisonHint: "Kos aircond yang sama jika digunakan lebih sedikit atau lebih lama sehari.",
    hoursShort: "jam sehari",
    note: "Unit inverter menarik kurang daripada maksimum sebahagian besar masa, dan gegelung kotor atau bilik panas menaikkan penggunaan. Anggap angka terkadar sebagai had atas, dan bil sebagai ujian.",
  },
  zh: {
    intro:
      "用机身铭牌（或宣传单）上的 kW 数值、您实际使用的时长，以及自己的电价。所有数字会即时重算。",
    kw: "额定输入功率",
    kwHint: "在铭牌上找「输入功率 / input power」的 kW 数值。1.0 匹变频机通常是 0.7–1.1 kW。",
    hours: "每天使用小时",
    days: "每月使用天数",
    units: "同时运行的台数",
    tariff: "电价",
    tariffHint: "综合 RM/kWh。默认值取家庭用电超过 600 kWh 后的常见水平；真正的依据是您的电费单。",
    resultTitle: "估算运行费用",
    perMonth: "每月",
    daily: "每天",
    annual: "每年",
    kwhMonth: "每月用电量",
    perHour: "每小时费用",
    comparison: "同一台机，不同习惯",
    comparisonHint: "同一台空调每天开更少或更久，费用分别是多少。",
    hoursShort: "小时/天",
    note: "变频机大部分时间低于额定功率运行；盘管脏污或房间太热会让耗电上升。请把额定值当作上限，把电费单当作检验。",
  },
} as const;

const initial = {
  kw: energyDefaults.defaultKw,
  hours: energyDefaults.defaultHours,
  days: energyDefaults.defaultDays,
  units: 1,
  tariff: energyDefaults.tariff,
};

export function ElectricityCostCalculator({ locale }: { locale: Locale }) {
  const c = copy[locale];
  const t = toolUi[locale];
  const [state, setState] = React.useState(initial);
  const set = <K extends keyof typeof initial>(key: K, value: number) =>
    setState((prev) => ({ ...prev, [key]: value }));

  const input = {
    kw: state.kw,
    hoursPerDay: state.hours,
    daysPerMonth: state.days,
    tariff: state.tariff,
    units: state.units,
  };
  const result = energyCost(input);
  const profiles = [4, 8, 12].map((hours) => ({
    hours,
    cost: energyCost({ ...input, hoursPerDay: hours }).monthlyCost,
  }));

  const message = [
    "Hi ALFAZAL AIR CARE, I used the electricity cost calculator.",
    `Units: ${state.units} x ${state.kw} kW, ${state.hours} h/day, ${state.days} days/month`,
    `Tariff: RM ${state.tariff.toFixed(2)}/kWh`,
    `Result: ${result.monthlyKwh} kWh/month, about RM ${result.monthlyCost.toFixed(2)}/month`,
    "Please advise on servicing or a more efficient unit.",
  ].join("\n");

  return (
    <div className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
      <ToolCard>
        <p className="text-[13px] leading-relaxed text-ink-600">{c.intro}</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <NumberField
            id="ec-kw"
            label={c.kw}
            hint={c.kwHint}
            value={state.kw}
            onChange={(value) => set("kw", value)}
            min={0.1}
            max={15}
            step={0.05}
            suffix="kW"
          />
          <NumberField
            id="ec-hours"
            label={c.hours}
            value={state.hours}
            onChange={(value) => set("hours", value)}
            min={0.5}
            max={24}
            step={0.5}
            suffix="h"
          />
          <NumberField
            id="ec-days"
            label={c.days}
            value={state.days}
            onChange={(value) => set("days", value)}
            min={1}
            max={31}
          />
          <NumberField
            id="ec-units"
            label={c.units}
            value={state.units}
            onChange={(value) => set("units", value)}
            min={1}
            max={30}
          />
          <Field id="ec-tariff" label={c.tariff} hint={c.tariffHint} className="sm:col-span-2">
            <div className="flex items-center gap-3">
              <input
                id="ec-tariff"
                type="range"
                min={energyDefaults.tariffMin}
                max={energyDefaults.tariffMax}
                step={energyDefaults.tariffStep}
                value={state.tariff}
                onChange={(event) => set("tariff", Number(event.target.value))}
                className="h-2 w-full cursor-pointer appearance-none rounded-full bg-brand-100 accent-brand-600"
                aria-valuetext={`RM ${state.tariff.toFixed(2)} per kWh`}
              />
              <span className="w-28 shrink-0 rounded-lg border border-border bg-muted/50 px-2.5 py-1.5 text-center text-[13px] font-bold tabular-nums text-ink-900">
                RM {state.tariff.toFixed(2)}
              </span>
            </div>
          </Field>
        </div>
        <ToolActions locale={locale} onReset={() => setState(initial)} message={message} />
      </ToolCard>

      <ToolCard className="lg:sticky lg:top-24">
        <ResultHero
          eyebrow={c.resultTitle}
          value={ringgit(result.monthlyCost, locale)}
          unit={c.perMonth}
          sub={`${fmt(result.monthlyKwh, locale, 1)} kWh · ${fmt(result.costPerHour, locale, 2)} RM/hour`}
        />
        <div className="mt-3 grid grid-cols-2 gap-2.5">
          <Stat label={c.daily} value={ringgit(result.dailyCost, locale)} />
          <Stat label={c.annual} value={ringgit(result.annualCost, locale, 0)} />
        </div>

        <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.12em] text-ink-500">
          {c.comparison}
        </p>
        <p className="mt-1 text-[12px] leading-relaxed text-ink-500">{c.comparisonHint}</p>
        <Breakdown
          rows={profiles.map((profile) => ({
            label: `${profile.hours} ${c.hoursShort}`,
            value: ringgit(profile.cost, locale),
          }))}
        />
        <p className="mt-3 text-[12px] leading-relaxed text-ink-600">{c.note}</p>
        <EstimateNote locale={locale} />
        <p className="sr-only">{t.disclaimer}</p>
      </ToolCard>
    </div>
  );
}
