"use client";

import * as React from "react";
import type { Locale } from "@/lib/i18n/config";
import { fmt, ringgit, toolUi } from "@/lib/tools/i18n";
import { lookupPrice, type ServiceType } from "@/lib/tools/calc";
import { servicePrices } from "@/lib/tools/config";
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
      "Choose the service, the unit shape and the horsepower bracket. The price shown is the published rate for that exact combination.",
    service: "Service",
    servicing: "Routine service",
    chemicalWash: "Chemical wash",
    chemicalOverhaul: "Chemical overhaul",
    unit: "Unit type",
    wall: "Wall-mounted",
    cassette: "Ceiling cassette",
    floor: "Floor standing",
    window: "Window unit",
    hp: "Capacity bracket",
    units: "Number of units",
    resultTitle: "Estimated service cost",
    perUnit: "Per unit",
    total: "Total",
    unlistedTitle: "This combination is quoted after a look",
    unlistedBody:
      "Please contact our team for a quotation. The published rate card carries no approved figure for this unit type at this capacity, and we confirm the price after inspecting the unit rather than guessing it here.",
    includedTitle: "At this price",
    included: [
      "The standard published scope for the service, per unit",
      "Same-visit pricing for every unit booked at the same address",
      "Written confirmation before work starts",
    ],
    notIncludedTitle: "Quoted separately if needed",
    notIncluded: [
      "Gas top-up, parts or repairs found during the service",
      "Access equipment for very high or obstructed units",
      "After-hours or weekend scheduling, if requested",
    ],
  },
  ms: {
    intro:
      "Pilih servis, bentuk unit dan kategori kuasa kuda. Harga yang dipaparkan ialah kadar rasmi bagi gabungan tepat itu.",
    service: "Servis",
    servicing: "Servis rutin",
    chemicalWash: "Cuci kimia",
    chemicalOverhaul: "Overhaul kimia",
    unit: "Jenis unit",
    wall: "Dinding",
    cassette: "Cassette siling",
    floor: "Berdiri lantai",
    window: "Unit tingkap",
    hp: "Kategori kapasiti",
    units: "Bilangan unit",
    resultTitle: "Anggaran kos servis",
    perUnit: "Seunit",
    total: "Jumlah",
    unlistedTitle: "Gabungan ini disebut selepas pemeriksaan",
    unlistedBody:
      "Sila hubungi pasukan kami untuk sebut harga. Kad kadar rasmi tiada angka yang diluluskan untuk jenis unit pada kapasiti ini, dan harga disahkan selepas memeriksa unit — bukan diteka di sini.",
    includedTitle: "Pada harga ini",
    included: [
      "Skop standard yang diterbitkan untuk servis ini, seunit",
      "Harga lawatan sama untuk setiap unit di alamat yang sama",
      "Pengesahan bertulis sebelum kerja bermula",
    ],
    notIncludedTitle: "Disebut berasingan jika perlu",
    notIncluded: [
      "Tambah gas, alat ganti atau pembaikan yang ditemui semasa servis",
      "Peralatan akses untuk unit sangat tinggi atau terhalang",
      "Jadual selepas waktu bekerja atau hujung minggu, jika diminta",
    ],
  },
  zh: {
    intro: "选择服务类型、机型与匹数档。显示的价格就是该组合的公开费率。",
    service: "服务类型",
    servicing: "常规保养",
    chemicalWash: "化学清洗",
    chemicalOverhaul: "化学大修",
    unit: "机型",
    wall: "壁挂式",
    cassette: "天花嵌入式",
    floor: "座地式",
    window: "窗式",
    hp: "容量档",
    units: "台数",
    resultTitle: "估算服务费用",
    perUnit: "每台",
    total: "合计",
    unlistedTitle: "此组合须现场查看后报价",
    unlistedBody:
      "请联系我们的团队获取报价。公开价目表对此机型在该容量下没有核准金额，务必在查看机器后确认，这里不做猜测。",
    includedTitle: "此价格包含",
    included: [
      "该项服务的公开标准范围（按台计）",
      "同一地址的多台机器按同一次上门计价",
      "动工前书面确认",
    ],
    notIncludedTitle: "如需另计的项目",
    notIncluded: [
      "保养过程中发现的加冷媒、零件或维修",
      "位置过高或被遮挡机器的登高器材",
      "如要求的下班后或周末时段",
    ],
  },
} as const;

const initial = {
  service: "servicing" as ServiceType,
  unitType: "wall",
  hpBracket: "1.0–1.5",
  units: 1,
};

export function ServicingCostEstimator({ locale }: { locale: Locale }) {
  const c = copy[locale];
  const t = toolUi[locale];
  const [state, setState] = React.useState(initial);
  const set = <K extends keyof typeof initial>(key: K, value: (typeof initial)[K]) =>
    setState((prev) => ({ ...prev, [key]: value }));

  const tableFor = (service: ServiceType) => servicePrices.table[service] ?? {};
  const unitOptions = Object.keys(tableFor(state.service));
  const effectiveUnit = unitOptions.includes(state.unitType) ? state.unitType : (unitOptions[0] ?? "wall");
  const brackets = Object.keys(tableFor(state.service)[effectiveUnit] ?? {});
  const effectiveBracket = brackets.includes(state.hpBracket) ? state.hpBracket : (brackets[0] ?? "");

  const result = lookupPrice(servicePrices, state.service, effectiveUnit, effectiveBracket, state.units);

  const serviceLabel = {
    servicing: c.servicing,
    chemicalWash: c.chemicalWash,
    chemicalOverhaul: c.chemicalOverhaul,
  }[state.service];
  const unitLabel = {
    wall: c.wall,
    cassette: c.cassette,
    floor: c.floor,
    window: c.window,
  }[effectiveUnit] ?? effectiveUnit;

  const message = [
    "Hi ALFAZAL AIR CARE, I used the servicing cost estimator.",
    `Service: ${serviceLabel}`,
    `Unit: ${state.units} x ${unitLabel}, ${effectiveBracket} HP`,
    result.listed
      ? `Estimate: RM ${result.perUnit} per unit, RM ${result.total} total`
      : "Please contact our team for a quotation.",
    "Please confirm the earliest slot.",
  ].join("\n");

  return (
    <div className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
      <ToolCard>
        <p className="text-[13px] leading-relaxed text-ink-600">{c.intro}</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <SelectField
            id="svc-service"
            label={c.service}
            value={state.service}
            onChange={(value) => set("service", value as ServiceType)}
            options={[
              { value: "servicing", label: c.servicing },
              { value: "chemicalWash", label: c.chemicalWash },
              { value: "chemicalOverhaul", label: c.chemicalOverhaul },
            ]}
          />
          <SelectField
            id="svc-unit"
            label={c.unit}
            value={effectiveUnit}
            onChange={(value) => set("unitType", value)}
            options={unitOptions.map((key) => ({
              value: key,
              label:
                ({
                  wall: c.wall,
                  cassette: c.cassette,
                  floor: c.floor,
                  window: c.window,
                } as Record<string, string>)[key] ?? key,
            }))}
          />
          <SelectField
            id="svc-hp"
            label={c.hp}
            value={effectiveBracket}
            onChange={(value) => set("hpBracket", value)}
            options={brackets.map((bracket) => ({ value: bracket, label: `${bracket} HP` }))}
          />
          <NumberField
            id="svc-units"
            label={c.units}
            value={state.units}
            onChange={(value) => set("units", value)}
            min={1}
            max={20}
          />
        </div>
        <ToolActions locale={locale} onReset={() => setState(initial)} message={message} />
      </ToolCard>

      <ToolCard className="lg:sticky lg:top-24">
        {result.listed ? (
          <>
            <ResultHero
              eyebrow={c.resultTitle}
              value={ringgit(result.total ?? 0, locale, 0)}
              unit={`${locale === "en" ? "for" : locale === "ms" ? "untuk" : "共"} ${state.units} ${t.units}`}
              sub={`${c.perUnit}: ${ringgit(result.perUnit ?? 0, locale, 0)}`}
            />
            <div className="mt-3 grid grid-cols-2 gap-2.5">
              <Stat label={c.perUnit} value={ringgit(result.perUnit ?? 0, locale, 0)} />
              <Stat label={c.total} value={ringgit(result.total ?? 0, locale, 0)} />
            </div>
          </>
        ) : (
          <div className="rounded-2xl border border-brand-200 bg-brand-50/70 p-5">
            <p className="font-display text-[15px] font-bold text-brand-900">{c.unlistedTitle}</p>
            <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink-700">{c.unlistedBody}</p>
          </div>
        )}

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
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
            { label: c.service, value: serviceLabel },
            { label: c.unit, value: unitLabel },
            { label: c.hp, value: `${effectiveBracket} HP` },
            { label: c.units, value: fmt(state.units, locale) },
          ]}
        />
        <EstimateNote locale={locale} />
      </ToolCard>
    </div>
  );
}
