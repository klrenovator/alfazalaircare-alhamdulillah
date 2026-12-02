"use client";

import * as React from "react";
import type { Locale } from "@/lib/i18n/config";
import { fmt } from "@/lib/tools/i18n";
import { estimateBtu, type BtuResult, type RoomType } from "@/lib/tools/calc";
import { loadFactors } from "@/lib/tools/config";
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
    intro: "Answer eight questions about the room. The load is recalculated as you type.",
    length: "Room length",
    width: "Room width",
    measure: "Measurement unit",
    metres: "Metres",
    feet: "Feet",
    height: "Ceiling height",
    occupants: "People in the room",
    windows: "Windows",
    windowsHint: "Count each separate window or glass door.",
    sun: "Direct sunlight",
    sunNone: "Little or none (shaded, north-facing)",
    sunModerate: "Some (morning or filtered sun)",
    sunStrong: "Strong (west-facing, top floor, afternoon sun)",
    roomType: "Room used as",
    bedroom: "Bedroom",
    living: "Living or dining room",
    office: "Office or study",
    kitchen: "Kitchen",
    commercial: "Shop or commercial space",
    equipment: "Heat-producing equipment",
    equipmentNone: "None",
    equipmentFew: "A TV or one computer",
    equipmentSeveral: "Several screens, console or appliances",
    equipmentMany: "Server rack, cooking appliances or machinery",
    insulation: "Ceiling and wall insulation",
    insulationGood: "Good — insulated ceiling, shaded walls",
    insulationAverage: "Average — standard Malaysian house",
    insulationPoor: "Poor — bare metal roof, west-facing wall",
    resultTitle: "Recommended capacity",
    btuHr: "BTU/hr",
    hp: "HP",
    range: "Suitable range",
    rangeSub: "Any unit inside this band will work; the recommendation is the standard size above the calculated load.",
    load: "Calculated cooling load",
    loadSub: "Before rounding up to a standard unit size.",
    area: "Floor area",
    breakdownTitle: "Where the load comes from",
    baseLoad: "Floor area load",
    heightLoad: "Ceiling height above 2.7 m",
    occupantsLoad: "People above the first two",
    windowsLoad: "Windows and sun",
    equipmentLoadRow: "Equipment",
    insulationRow: "Insulation adjustment",
    standardSize: "Standard unit size selected",
  },
  ms: {
    intro: "Jawab lapan soalan tentang bilik ini. Beban dikira semula semasa anda menaip.",
    length: "Panjang bilik",
    width: "Lebar bilik",
    measure: "Unit ukuran",
    metres: "Meter",
    feet: "Kaki",
    height: "Tinggi siling",
    occupants: "Bilangan orang dalam bilik",
    windows: "Tingkap",
    windowsHint: "Kira setiap tingkap atau pintu kaca yang berasingan.",
    sun: "Cahaya matahari langsung",
    sunNone: "Sedikit atau tiada (teduh, menghadap utara)",
    sunModerate: "Sedikit (pagi atau cahaya tertapis)",
    sunStrong: "Kuat (menghadap barat, tingkat atas, matahari petang)",
    roomType: "Kegunaan bilik",
    bedroom: "Bilik tidur",
    living: "Ruang tamu atau makan",
    office: "Pejabat atau bilik belajar",
    kitchen: "Dapur",
    commercial: "Kedai atau ruang komersial",
    equipment: "Peralatan penghasil haba",
    equipmentNone: "Tiada",
    equipmentFew: "TV atau satu komputer",
    equipmentSeveral: "Beberapa skrin, konsol atau peralatan",
    equipmentMany: "Rak pelayan, alat memasak atau mesin",
    insulation: "Penebat siling dan dinding",
    insulationGood: "Baik — siling bertebat, dinding terdedah naungan",
    insulationAverage: "Sederhana — rumah biasa Malaysia",
    insulationPoor: "Lemah — bumbung logam terdedah, dinding menghadap barat",
    resultTitle: "Kapasiti disyorkan",
    btuHr: "BTU/j",
    hp: "HP",
    range: "Julat sesuai",
    rangeSub: "Mana-mana unit dalam julat ini boleh digunakan; cadangan ialah saiz standard melebihi beban yang dikira.",
    load: "Beban penyejukan dikira",
    loadSub: "Sebelum dibundarkan kepada saiz unit standard.",
    area: "Luas lantai",
    breakdownTitle: "Dari mana beban ini datang",
    baseLoad: "Beban luas lantai",
    heightLoad: "Siling melebihi 2.7 m",
    occupantsLoad: "Orang selepas dua yang pertama",
    windowsLoad: "Tingkap dan matahari",
    equipmentLoadRow: "Peralatan",
    insulationRow: "Pelarasan penebat",
    standardSize: "Saiz unit standard dipilih",
  },
  zh: {
    intro: "回答关于房间的八个问题，制冷负荷会随输入即时重算。",
    length: "房间长度",
    width: "房间宽度",
    measure: "测量单位",
    metres: "米",
    feet: "英尺",
    height: "室内净高",
    occupants: "房间内人数",
    windows: "窗户数量",
    windowsHint: "每个独立窗户或玻璃门各算一个。",
    sun: "直射日照",
    sunNone: "几乎没有（有遮阴、朝北）",
    sunModerate: "有一些（上午或散射光）",
    sunStrong: "很强（朝西、顶层、西晒）",
    roomType: "房间用途",
    bedroom: "卧室",
    living: "客厅或餐厅",
    office: "办公室或书房",
    kitchen: "厨房",
    commercial: "店铺或商业空间",
    equipment: "发热电器",
    equipmentNone: "没有",
    equipmentFew: "一台电视或一台电脑",
    equipmentSeveral: "多块屏幕、游戏机或电器",
    equipmentMany: "服务器机柜、烹饪电器或机械",
    insulation: "天花与墙体隔热",
    insulationGood: "良好 —— 天花有隔热、墙体有遮阴",
    insulationAverage: "一般 —— 马来西亚常见住宅",
    insulationPoor: "较差 —— 金属屋顶无隔热、西晒墙",
    resultTitle: "建议制冷量",
    btuHr: "BTU/小时",
    hp: "匹",
    range: "适用区间",
    rangeSub: "落在此区间的机型都可胜任；建议值是高于计算负荷的标准机容量。",
    load: "计算出的制冷负荷",
    loadSub: "尚未进位到标准机型容量。",
    area: "地面面积",
    breakdownTitle: "负荷从哪里来",
    baseLoad: "面积基础负荷",
    heightLoad: "净高超过 2.7 米部分",
    occupantsLoad: "超出前两人的人体负荷",
    windowsLoad: "窗户与日照",
    equipmentLoadRow: "电器",
    insulationRow: "隔热调整",
    standardSize: "选用的标准机型容量",
  },
} as const;

interface State {
  length: number;
  width: number;
  unit: "m" | "ft";
  height: number;
  occupants: number;
  windows: number;
  sun: "none" | "moderate" | "strong";
  roomType: RoomType;
  equipment: "none" | "few" | "several" | "many";
  insulation: "good" | "average" | "poor";
}

const initial: State = {
  length: 4,
  width: 3.5,
  unit: "m",
  height: 2.7,
  occupants: 2,
  windows: 1,
  sun: "moderate",
  roomType: "bedroom",
  equipment: "few",
  insulation: "average",
};

export function BtuCalculator({ locale }: { locale: Locale }) {
  const c = copy[locale];
  const [state, setState] = React.useState<State>(initial);

  const set = <K extends keyof State>(key: K, value: State[K]) =>
    setState((prev) => ({ ...prev, [key]: value }));

  const result: BtuResult = estimateBtu(
    {
      length: state.length,
      width: state.width,
      unit: state.unit,
      ceilingHeight: state.height,
      occupants: state.occupants,
      windows: state.windows,
      sunExposure: state.sun,
      roomType: state.roomType,
      equipment: state.equipment,
      insulation: state.insulation,
    },
    loadFactors,
  );

  const n = (value: number) => fmt(value, locale);
  const message = [
    locale === "en"
      ? "Hi ALFAZAL AIR CARE, I used the BTU calculator."
      : locale === "ms"
        ? "Hi ALFAZAL AIR CARE, saya guna kalkulator BTU."
        : "AlFAZAL AIR CARE 您好，我用了 BTU 计算器。",
    `Room: ${state.length}${state.unit} x ${state.width}${state.unit}, ceiling ${state.height} m, ${state.roomType}`,
    `Windows: ${state.windows}, sun: ${state.sun}, occupants: ${state.occupants}`,
    `Result: ${result.totalBtu} BTU/hr load, recommended ${result.recommendedBtu} BTU/hr (${result.recommendedHp} HP)`,
    `Area: ${result.areaSqm} m²`,
    locale === "en" ? "Please confirm availability and a quotation." : locale === "ms" ? "Mohon sahkan kekosongan dan sebut harga." : "请确认时段与报价。",
  ].join("\n");

  return (
    <div className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
      <ToolCard>
        <p className="text-[13px] leading-relaxed text-ink-600">{c.intro}</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <NumberField
            id="btu-length"
            label={c.length}
            value={state.length}
            onChange={(value) => set("length", value)}
            min={1}
            max={30}
            step={0.1}
            suffix={state.unit}
          />
          <NumberField
            id="btu-width"
            label={c.width}
            value={state.width}
            onChange={(value) => set("width", value)}
            min={1}
            max={30}
            step={0.1}
            suffix={state.unit}
          />
          <SelectField
            id="btu-unit"
            label={c.measure}
            value={state.unit}
            onChange={(value) => set("unit", value as "m" | "ft")}
            options={[
              { value: "m", label: c.metres },
              { value: "ft", label: c.feet },
            ]}
          />
          <NumberField
            id="btu-height"
            label={c.height}
            value={state.height}
            onChange={(value) => set("height", value)}
            min={2}
            max={5}
            step={0.1}
            suffix="m"
          />
          <NumberField
            id="btu-occupants"
            label={c.occupants}
            value={state.occupants}
            onChange={(value) => set("occupants", value)}
            min={1}
            max={30}
          />
          <NumberField
            id="btu-windows"
            label={c.windows}
            hint={c.windowsHint}
            value={state.windows}
            onChange={(value) => set("windows", value)}
            min={0}
            max={12}
          />
          <SelectField
            id="btu-sun"
            label={c.sun}
            value={state.sun}
            onChange={(value) => set("sun", value as State["sun"])}
            options={[
              { value: "none", label: c.sunNone },
              { value: "moderate", label: c.sunModerate },
              { value: "strong", label: c.sunStrong },
            ]}
          />
          <SelectField
            id="btu-room"
            label={c.roomType}
            value={state.roomType}
            onChange={(value) => set("roomType", value as RoomType)}
            options={[
              { value: "bedroom", label: c.bedroom },
              { value: "living", label: c.living },
              { value: "office", label: c.office },
              { value: "kitchen", label: c.kitchen },
              { value: "commercial", label: c.commercial },
            ]}
          />
          <SelectField
            id="btu-equipment"
            label={c.equipment}
            value={state.equipment}
            onChange={(value) => set("equipment", value as State["equipment"])}
            options={[
              { value: "none", label: c.equipmentNone },
              { value: "few", label: c.equipmentFew },
              { value: "several", label: c.equipmentSeveral },
              { value: "many", label: c.equipmentMany },
            ]}
          />
          <SelectField
            id="btu-insulation"
            label={c.insulation}
            value={state.insulation}
            onChange={(value) => set("insulation", value as State["insulation"])}
            options={[
              { value: "good", label: c.insulationGood },
              { value: "average", label: c.insulationAverage },
              { value: "poor", label: c.insulationPoor },
            ]}
          />
        </div>
        <ToolActions locale={locale} onReset={() => setState(initial)} message={message} />
      </ToolCard>

      <ToolCard className="lg:sticky lg:top-24">
        <ResultHero
          eyebrow={c.resultTitle}
          value={`${n(result.recommendedBtu)}`}
          unit={c.btuHr}
          sub={`${c.range}: ${n(result.rangeMin)} – ${n(result.rangeMax)} ${c.btuHr}`}
        />
        <div className="mt-3 grid grid-cols-2 gap-2.5">
          <Stat label={c.hp} value={`${fmt(result.recommendedHp, locale, result.recommendedHp % 1 ? 1 : 0)} HP`} />
          <Stat label={c.area} value={`${fmt(result.areaSqm, locale, 1)} m²`} />
        </div>
        <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.12em] text-ink-500">
          {c.breakdownTitle}
        </p>
        <Breakdown
          rows={[
            { label: c.baseLoad, value: `${n(result.heightBtu)} → ${n(result.baseBtu + result.heightBtu)} BTU/hr` },
            { label: c.occupantsLoad, value: `${n(result.occupantBtu)} BTU/hr` },
            { label: c.windowsLoad, value: `${n(result.windowBtu)} BTU/hr` },
            { label: c.equipmentLoadRow, value: `${n(result.equipmentBtu)} BTU/hr` },
            { label: c.insulationRow, value: `× ${result.insulationFactor.toFixed(2)}` },
            { label: c.load, value: `${n(result.totalBtu)} BTU/hr` },
            { label: c.standardSize, value: `${n(result.recommendedBtu)} BTU/hr · ${result.recommendedHp} HP` },
          ]}
        />
        <EstimateNote locale={locale} />
      </ToolCard>
    </div>
  );
}
