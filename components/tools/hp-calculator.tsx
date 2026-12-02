"use client";

import * as React from "react";
import type { Locale } from "@/lib/i18n/config";
import { fmt } from "@/lib/tools/i18n";
import { estimateBtu, pickCapacity, type RoomType } from "@/lib/tools/calc";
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
    intro:
      "Enter the room and the conditions. The answer is given in the horsepower labels Malaysian shops actually use, not just a BTU number.",
    length: "Room length",
    width: "Room width",
    measure: "Measurement unit",
    metres: "Metres",
    feet: "Feet",
    height: "Ceiling height",
    occupants: "People in the room",
    sun: "Direct sunlight",
    sunNone: "Little or none",
    sunModerate: "Some sun during the day",
    sunStrong: "Strong afternoon sun",
    roomType: "Room used as",
    bedroom: "Bedroom",
    living: "Living or dining room",
    office: "Office or study",
    kitchen: "Kitchen",
    commercial: "Shop or commercial space",
    insulation: "Insulation quality",
    insulationGood: "Good",
    insulationAverage: "Average",
    insulationPoor: "Poor",
    resultTitle: "Horsepower needed",
    hpUnit: "HP",
    capacity: "Matching standard capacity",
    area: "Floor area",
    load: "Load before rounding",
    ladder: "Why this HP",
    ladderBody:
      "Units are sold in fixed steps. The load is rounded up to the next capacity on that ladder, and the horsepower label attached to that capacity is the answer.",
    capacityRow: "Standard capacity chosen",
    hpRow: "Nominal horsepower",
    loadRow: "Calculated load",
  },
  ms: {
    intro:
      "Masukkan saiz bilik dan keadaannya. Jawapan diberi dalam label kuasa kuda yang digunakan kedai di Malaysia, bukan sekadar angka BTU.",
    length: "Panjang bilik",
    width: "Lebar bilik",
    measure: "Unit ukuran",
    metres: "Meter",
    feet: "Kaki",
    height: "Tinggi siling",
    occupants: "Bilangan orang",
    sun: "Cahaya matahari langsung",
    sunNone: "Sedikit atau tiada",
    sunModerate: "Sedikit cahaya siang",
    sunStrong: "Matahari petang kuat",
    roomType: "Kegunaan bilik",
    bedroom: "Bilik tidur",
    living: "Ruang tamu atau makan",
    office: "Pejabat atau bilik belajar",
    kitchen: "Dapur",
    commercial: "Kedai atau komersial",
    insulation: "Kualiti penebat",
    insulationGood: "Baik",
    insulationAverage: "Sederhana",
    insulationPoor: "Lemah",
    resultTitle: "Kuasa kuda diperlukan",
    hpUnit: "HP",
    capacity: "Kapasiti standard sepadan",
    area: "Luas lantai",
    load: "Beban sebelum dibundarkan",
    ladder: "Mengapa HP ini",
    ladderBody:
      "Unit dijual dalam langkah tetap. Beban dibundarkan ke atas kepada kapasiti seterusnya, dan label kuasa kuda bagi kapasiti itulah jawapannya.",
    capacityRow: "Kapasiti standard dipilih",
    hpRow: "Kuasa kuda nominal",
    loadRow: "Beban dikira",
  },
  zh: {
    intro:
      "输入房间与使用条件。结果直接给出马来西亚门店实际使用的「匹数」标签，而不只是一个 BTU 数字。",
    length: "房间长度",
    width: "房间宽度",
    measure: "测量单位",
    metres: "米",
    feet: "英尺",
    height: "室内净高",
    occupants: "房间人数",
    sun: "直射日照",
    sunNone: "几乎没有",
    sunModerate: "白天有些日照",
    sunStrong: "下午西晒很强",
    roomType: "房间用途",
    bedroom: "卧室",
    living: "客厅或餐厅",
    office: "办公室或书房",
    kitchen: "厨房",
    commercial: "店铺或商业空间",
    insulation: "隔热状况",
    insulationGood: "良好",
    insulationAverage: "一般",
    insulationPoor: "较差",
    resultTitle: "所需匹数",
    hpUnit: "匹",
    capacity: "对应的标准制冷量",
    area: "地面面积",
    load: "进位前的负荷",
    ladder: "为什么是这个匹数",
    ladderBody:
      "机型容量是固定的阶梯。负荷会进到阶梯上的下一级容量，而该容量对应的匹数就是答案。",
    capacityRow: "选用的标准容量",
    hpRow: "名义匹数",
    loadRow: "计算负荷",
  },
} as const;

const initial = {
  length: 4,
  width: 3.5,
  unit: "m" as "m" | "ft",
  height: 2.7,
  occupants: 2,
  sun: "moderate" as "none" | "moderate" | "strong",
  roomType: "bedroom" as RoomType,
  insulation: "average" as "good" | "average" | "poor",
};

export function HpCalculator({ locale }: { locale: Locale }) {
  const c = copy[locale];
  const [state, setState] = React.useState(initial);
  const set = <K extends keyof typeof initial>(key: K, value: (typeof initial)[K]) =>
    setState((prev) => ({ ...prev, [key]: value }));

  const result = estimateBtu(
    {
      length: state.length,
      width: state.width,
      unit: state.unit,
      ceilingHeight: state.height,
      occupants: state.occupants,
      windows: 1,
      sunExposure: state.sun,
      roomType: state.roomType,
      equipment: "few",
      insulation: state.insulation,
    },
    loadFactors,
  );

  const capacity = pickCapacity(result.totalBtu);
  const hp = fmt(result.recommendedHp, locale, result.recommendedHp % 1 ? 2 : 0);
  const message = [
    "Hi ALFAZAL AIR CARE, I used the HP calculator.",
    `Room: ${state.length}${state.unit} x ${state.width}${state.unit}, ceiling ${state.height} m, ${state.roomType}`,
    `Sun: ${state.sun}, occupants: ${state.occupants}, insulation: ${state.insulation}`,
    `Result: ${result.totalBtu} BTU/hr load → ${capacity} BTU/hr unit (${result.recommendedHp} HP)`,
    "Please confirm availability and a quotation.",
  ].join("\n");

  return (
    <div className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
      <ToolCard>
        <p className="text-[13px] leading-relaxed text-ink-600">{c.intro}</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <NumberField
            id="hp-length"
            label={c.length}
            value={state.length}
            onChange={(value) => set("length", value)}
            min={1}
            max={30}
            step={0.1}
            suffix={state.unit}
          />
          <NumberField
            id="hp-width"
            label={c.width}
            value={state.width}
            onChange={(value) => set("width", value)}
            min={1}
            max={30}
            step={0.1}
            suffix={state.unit}
          />
          <SelectField
            id="hp-unit"
            label={c.measure}
            value={state.unit}
            onChange={(value) => set("unit", value as "m" | "ft")}
            options={[
              { value: "m", label: c.metres },
              { value: "ft", label: c.feet },
            ]}
          />
          <NumberField
            id="hp-height"
            label={c.height}
            value={state.height}
            onChange={(value) => set("height", value)}
            min={2}
            max={5}
            step={0.1}
            suffix="m"
          />
          <NumberField
            id="hp-occupants"
            label={c.occupants}
            value={state.occupants}
            onChange={(value) => set("occupants", value)}
            min={1}
            max={30}
          />
          <SelectField
            id="hp-sun"
            label={c.sun}
            value={state.sun}
            onChange={(value) => set("sun", value as typeof state.sun)}
            options={[
              { value: "none", label: c.sunNone },
              { value: "moderate", label: c.sunModerate },
              { value: "strong", label: c.sunStrong },
            ]}
          />
          <SelectField
            id="hp-room"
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
            id="hp-insulation"
            label={c.insulation}
            value={state.insulation}
            onChange={(value) => set("insulation", value as typeof state.insulation)}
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
          value={hp}
          unit={c.hpUnit}
          sub={`${c.capacity}: ${fmt(capacity, locale)} BTU/hr`}
        />
        <div className="mt-3 grid grid-cols-2 gap-2.5">
          <Stat label={c.area} value={`${fmt(result.areaSqm, locale, 1)} m²`} />
          <Stat label={c.load} value={`${fmt(result.totalBtu, locale)} BTU/hr`} />
        </div>
        <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.12em] text-ink-500">
          {c.ladder}
        </p>
        <p className="mt-1 text-[12.5px] leading-relaxed text-ink-600">{c.ladderBody}</p>
        <Breakdown
          rows={[
            { label: c.loadRow, value: `${fmt(result.totalBtu, locale)} BTU/hr` },
            { label: c.capacityRow, value: `${fmt(capacity, locale)} BTU/hr` },
            { label: c.hpRow, value: `${result.recommendedHp} HP` },
          ]}
        />
        <EstimateNote locale={locale} />
      </ToolCard>
    </div>
  );
}

