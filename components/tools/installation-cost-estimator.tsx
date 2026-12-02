"use client";

import * as React from "react";
import type { Locale } from "@/lib/i18n/config";
import { ringgit, toolUi } from "@/lib/tools/i18n";
import { lookupPrice } from "@/lib/tools/calc";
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
      "Installation labour is published per unit and per horsepower. Choose the unit and the quantity to see the labour total; extra materials are named, and quoted after a look.",
    unit: "Unit type",
    wall: "Wall-mounted",
    cassette: "Ceiling cassette",
    hp: "Capacity bracket",
    units: "Number of units",
    extrasTitle: "Extra work that is quoted separately",
    extrasHint:
      "Tick anything that applies. These are not priced here because the cost depends on the site, and guessing a figure is worse than saying so.",
    extras: {
      pipe: "Copper pipe run beyond the first 7 ft",
      hacking: "Wall hacking, trunking or concealment",
      bracket: "Extra bracket, stand or lifting for a high wall",
      electrical: "New electrical point or isolator",
      dismantle: "Dismantle an existing unit",
      crane: "Lifting equipment for a high floor or tight access",
    },
    resultTitle: "Installation labour",
    perUnit: "Per unit",
    total: "Labour total",
    includesTitle: "What the labour price includes",
    includes: [
      "Up to 7 ft of copper pipe, drain hose and interconnection cable",
      "Vacuum, commissioning and a cooling test before we leave",
      "Bracket fixing onto a standard wall",
    ],
    unlistedTitle: "This capacity is quoted on site",
    unlistedBody:
      "The published table covers this unit type at 1.0–1.5, 2.0–2.5 and 3.0–3.5 HP only for wall units, and 1.0–1.5 / 2.0–3.0 HP for cassettes. Anything outside that is confirmed after a site check.",
  },
  ms: {
    intro:
      "Buruh pemasangan diterbitkan seunit dan mengikut kuasa kuda. Pilih unit dan kuantiti untuk melihat jumlah buruh; bahan tambahan disenaraikan dan disebut selepas pemeriksaan.",
    unit: "Jenis unit",
    wall: "Dinding",
    cassette: "Cassette siling",
    hp: "Kategori kapasiti",
    units: "Bilangan unit",
    extrasTitle: "Kerja tambahan yang disebut berasingan",
    extrasHint:
      "Tanda apa yang berkenaan. Ini tidak dihargakan di sini kerana kos bergantung pada tapak, dan meneka angka lebih buruk daripada menyatakannya.",
    extras: {
      pipe: "Laluan paip tembaga melebihi 7 kaki pertama",
      hacking: "Pemecahan dinding, trunking atau penyembunyian",
      bracket: "Braket, dirian atau pengangkatan tambahan untuk dinding tinggi",
      electrical: "Titik elektrik atau pengasing baru",
      dismantle: "Menanggalkan unit sedia ada",
      crane: "Peralatan angkat untuk tingkat tinggi atau akses sempit",
    },
    resultTitle: "Buruh pemasangan",
    perUnit: "Seunit",
    total: "Jumlah buruh",
    includesTitle: "Apa yang termasuk dalam harga buruh",
    includes: [
      "Sehingga 7 kaki paip tembaga, hos saliran dan kabel sambungan",
      "Vakum, pentauliahan dan ujian penyejukan sebelum kami beredar",
      "Pemasangan braket pada dinding standard",
    ],
    unlistedTitle: "Kapasiti ini disebut di tapak",
    unlistedBody:
      "Jadual rasmi meliputi unit dinding 1.0–1.5, 2.0–2.5 dan 3.0–3.5 HP sahaja, dan cassette 1.0–1.5 / 2.0–3.0 HP. Di luar itu disahkan selepas pemeriksaan tapak.",
  },
  zh: {
    intro:
      "安装工费按机型与匹数公开。选择机型与数量即可看到工费合计；额外材料会列明，并在上门查看后报价。",
    unit: "机型",
    wall: "壁挂式",
    cassette: "天花嵌入式",
    hp: "容量档",
    units: "台数",
    extrasTitle: "另行报价的额外工程",
    extrasHint: "勾选适用的项目。这里不标价，因为费用取决于现场；随意猜一个数字比说明更糟。",
    extras: {
      pipe: "超出自带 7 英尺的铜管路",
      hacking: "打墙、线槽或隐藏走线",
      bracket: "高墙所需的额外挂架、支架或吊装",
      electrical: "新增电源点或隔离开关",
      dismantle: "拆除旧机",
      crane: "高层或狭窄通道的吊装设备",
    },
    resultTitle: "安装工费",
    perUnit: "每台",
    total: "工费合计",
    includesTitle: "工费包含",
    includes: [
      "最多 7 英尺铜管、排水管与连接线",
      "抽真空、调试与离开前的制冷测试",
      "标准墙面的挂架安装",
    ],
    unlistedTitle: "此容量须现场报价",
    unlistedBody:
      "公开表仅涵盖壁挂机 1.0–1.5、2.0–2.5、3.0–3.5 匹，以及天花机 1.0–1.5 / 2.0–3.0 匹。超出范围须现场确认。",
  },
} as const;

const EXTRA_KEYS = ["pipe", "hacking", "bracket", "electrical", "dismantle", "crane"] as const;

const initial = {
  unitType: "wall",
  hpBracket: "1.0–1.5",
  units: 1,
  extras: [] as string[],
};

export function InstallationCostEstimator({ locale }: { locale: Locale }) {
  const c = copy[locale];
  const t = toolUi[locale];
  const [state, setState] = React.useState(initial);

  const table = servicePrices.table.installation;
  const unitOptions = Object.keys(table);
  const effectiveUnit = unitOptions.includes(state.unitType) ? state.unitType : "wall";
  const brackets = Object.keys(table[effectiveUnit] ?? {});
  const effectiveBracket = brackets.includes(state.hpBracket) ? state.hpBracket : (brackets[0] ?? "");

  const result = lookupPrice(servicePrices, "installation", effectiveUnit, effectiveBracket, state.units);

  const unitLabel = ({ wall: c.wall, cassette: c.cassette } as Record<string, string>)[effectiveUnit] ?? effectiveUnit;

  const toggleExtra = (key: string) =>
    setState((prev) => ({
      ...prev,
      extras: prev.extras.includes(key)
        ? prev.extras.filter((item) => item !== key)
        : [...prev.extras, key],
    }));

  const message = [
    "Hi ALFAZAL AIR CARE, I used the installation cost estimator.",
    `Unit: ${state.units} x ${unitLabel}, ${effectiveBracket} HP`,
    result.listed
      ? `Labour estimate: RM ${result.perUnit} per unit, RM ${result.total} total`
      : "This capacity is not on the published table — please quote after a site check.",
    state.extras.length
      ? `Extra work: ${state.extras.map((key) => c.extras[key as keyof typeof c.extras]).join("; ")}`
      : "No extra work ticked.",
    "Please confirm the earliest installation date.",
  ].join("\n");

  return (
    <div className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
      <ToolCard>
        <p className="text-[13px] leading-relaxed text-ink-600">{c.intro}</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <SelectField
            id="inst-unit"
            label={c.unit}
            value={effectiveUnit}
            onChange={(value) => setState((prev) => ({ ...prev, unitType: value }))}
            options={unitOptions.map((key) => ({
              value: key,
              label: ({ wall: c.wall, cassette: c.cassette } as Record<string, string>)[key] ?? key,
            }))}
          />
          <SelectField
            id="inst-hp"
            label={c.hp}
            value={effectiveBracket}
            onChange={(value) => setState((prev) => ({ ...prev, hpBracket: value }))}
            options={brackets.map((bracket) => ({ value: bracket, label: `${bracket} HP` }))}
          />
          <NumberField
            id="inst-units"
            label={c.units}
            value={state.units}
            onChange={(value) => setState((prev) => ({ ...prev, units: value }))}
            min={1}
            max={20}
          />
        </div>

        <fieldset className="mt-5">
          <legend className="text-[13px] font-semibold text-ink-800">{c.extrasTitle}</legend>
          <p className="mt-1 text-[12px] leading-relaxed text-ink-500">{c.extrasHint}</p>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {EXTRA_KEYS.map((key) => (
              <label
                key={key}
                className="flex cursor-pointer items-start gap-2 rounded-xl border border-border bg-white px-3 py-2.5 text-[12.5px] leading-snug text-ink-700 transition hover:border-brand-200 hover:bg-brand-50/40"
              >
                <input
                  type="checkbox"
                  checked={state.extras.includes(key)}
                  onChange={() => toggleExtra(key)}
                  className="mt-0.5 size-4 shrink-0 rounded border-ink-300 accent-brand-600"
                />
                {c.extras[key]}
              </label>
            ))}
          </div>
        </fieldset>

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
          <div className="rounded-2xl border border-amber-600/30 bg-amber-50 p-5">
            <p className="font-display text-[15px] font-bold text-amber-900">{c.unlistedTitle}</p>
            <p className="mt-1.5 text-[12.5px] leading-relaxed text-amber-900/90">{c.unlistedBody}</p>
          </div>
        )}

        <div className="mt-4 rounded-2xl border border-border bg-white p-4">
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-brand-700">
            {c.includesTitle}
          </p>
          <ul className="mt-2 space-y-1.5">
            {c.includes.map((item) => (
              <li key={item} className="text-[12px] leading-relaxed text-ink-700">
                • {item}
              </li>
            ))}
          </ul>
        </div>

        <Breakdown
          rows={[
            { label: c.unit, value: unitLabel },
            { label: c.hp, value: `${effectiveBracket} HP` },
            { label: t.units, value: `${state.units}` },
            {
              label: t.notIncluded,
              value: state.extras.length ? `${state.extras.length}` : "—",
            },
          ]}
        />
        <EstimateNote locale={locale} />
      </ToolCard>
    </div>
  );
}
