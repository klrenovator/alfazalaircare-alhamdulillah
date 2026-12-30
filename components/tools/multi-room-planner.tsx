"use client";

import * as React from "react";
import type { Locale } from "@/lib/i18n/config";
import { fmt, ringgit, toolUi } from "@/lib/tools/i18n";
import { planRoomByArea, type Insulation, type RoomType, type SunExposure } from "@/lib/tools/calc";
import { installBracketFor, installPriceFor, loadFactors } from "@/lib/tools/config";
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
      "List the rooms, their floor area and how much sun they get. Each room gets a cooling load, the standard horsepower that covers it, and the published installation price for that band — so the total below is what the units cost to install, not a guess at what they might cost.",
    roomsTitle: "Rooms",
    room: "Room",
    area: "Floor area",
    use: "How the room is used",
    sun: "Sun on the windows",
    add: "Add another room",
    remove: "Remove",
    bedroom: "Bedroom",
    living: "Living room",
    office: "Office / study",
    kitchen: "Kitchen",
    commercial: "Shop / commercial",
    sunNone: "Shaded most of the day",
    sunModerate: "Some direct sun",
    sunStrong: "Direct afternoon sun",
    resultTitle: "Estimated installation cost",
    units: "Units",
    totalHp: "Total horsepower",
    install: "Installation",
    perRoom: "Per room",
    roomCol: "Room",
    btuCol: "Cooling load",
    hpCol: "Unit",
    priceCol: "Installation",
    quoted: "Quoted after a look",
    quotedWhy:
      "This room needs more than a wall-mounted unit can carry on the published table (wall-mounted stops at 3.5 HP). A ceiling cassette or two smaller units is the usual answer, and both are priced after the ceiling void or the second position is seen.",
    includedTitle: "Included per unit",
    included: [
      "Up to 7 ft copper and wiring, each with its casing",
      "Up to 10 ft drain pipe and insulation — no casing on the drain",
      "Standard outdoor bracket and one power switch",
      "Vacuum, pressure test and a recorded temperature split",
    ],
    notIncludedTitle: "Quoted separately",
    notIncluded: [
      "Pipe or casing beyond the free lengths, per foot",
      "Wall hacking, trunking, a second bracket",
      "Dismantling an old unit, or lifting equipment",
    ],
  },
  ms: {
    intro:
      "Senaraikan bilik, luas lantai dan berapa banyak matahari masuk. Setiap bilik mendapat beban penyejukan, kuasa kuda standard yang menampungnya, dan harga pemasangan yang diterbitkan bagi kategori itu — jadi jumlah di bawah ialah kos memasang unit, bukan tekaan.",
    roomsTitle: "Bilik",
    room: "Bilik",
    area: "Luas lantai",
    use: "Kegunaan bilik",
    sun: "Matahari pada tingkap",
    add: "Tambah bilik lain",
    remove: "Buang",
    bedroom: "Bilik tidur",
    living: "Ruang tamu",
    office: "Pejabat / bilik kerja",
    kitchen: "Dapur",
    commercial: "Kedai / komersial",
    sunNone: "Teduh sepanjang hari",
    sunModerate: "Sedikit matahari terus",
    sunStrong: "Matahari petang terus",
    resultTitle: "Anggaran kos pemasangan",
    units: "Unit",
    totalHp: "Jumlah kuasa kuda",
    install: "Pemasangan",
    perRoom: "Setiap bilik",
    roomCol: "Bilik",
    btuCol: "Beban penyejukan",
    hpCol: "Unit",
    priceCol: "Pemasangan",
    quoted: "Disebut selepas pemeriksaan",
    quotedWhy:
      "Bilik ini memerlukan lebih daripada yang unit dinding boleh tampung pada jadual rasmi (dinding berhenti pada 3.5 HP). Cassette siling atau dua unit lebih kecil biasanya jawapannya, dan kedua-duanya dihargakan selepas ruang siling atau kedudukan kedua dilihat.",
    includedTitle: "Termasuk setiap unit",
    included: [
      "Tembaga dan pendawaian sehingga 7 kaki, masing-masing dengan sarungnya",
      "Paip saliran dan penebat sehingga 10 kaki — tiada sarung pada saliran",
      "Braket luar standard dan satu suis kuasa",
      "Vakum, ujian tekanan dan bacaan suhu direkod",
    ],
    notIncludedTitle: "Disebut berasingan",
    notIncluded: [
      "Paip atau sarung melebihi panjang percuma, setiap kaki",
      "Pemecahan dinding, trunking, braket kedua",
      "Menanggalkan unit lama, atau peralatan angkat",
    ],
  },
  zh: {
    intro:
      "把房间、面积和日照情况列出来。每间房会得到制冷负荷、覆盖它的标准匹数，以及该档公开的安装价 —— 所以下面的合计是安装这些机器的费用，不是猜出来的数字。",
    roomsTitle: "房间",
    room: "房间",
    area: "楼面面积",
    use: "房间用途",
    sun: "窗户日照",
    add: "再加一间房",
    remove: "删除",
    bedroom: "卧室",
    living: "客厅",
    office: "书房 / 办公",
    kitchen: "厨房",
    commercial: "店铺 / 商用",
    sunNone: "大部分时间有遮阴",
    sunModerate: "有部分直射",
    sunStrong: "下午西晒直射",
    resultTitle: "估算安装费用",
    units: "台数",
    totalHp: "总匹数",
    install: "安装费",
    perRoom: "每间房",
    roomCol: "房间",
    btuCol: "制冷负荷",
    hpCol: "机型",
    priceCol: "安装费",
    quoted: "看场后报价",
    quotedWhy:
      "这间房所需的容量超过公开表上壁挂机可承载的上限（壁挂止于 3.5 匹）。通常改用天花机或两台较小的机器，两者都要在看天花板空间或第二个机位后定价。",
    includedTitle: "每台包含",
    included: [
      "铜管与电线各 7 英尺，各含线槽",
      "排水管与保温最多 10 英尺 —— 排水管不加线槽",
      "标准室外挂架与一个电源开关",
      "抽真空、压力测试并记录进出风温差",
    ],
    notIncludedTitle: "另计项目",
    notIncluded: ["超出免费长度的管道或线槽（按尺）", "打墙、桥架、第二个挂架", "拆旧机或吊装设备"],
  },
} as const;

interface RoomRow {
  id: number;
  label: string;
  area: number;
  roomType: RoomType;
  sun: SunExposure;
}

const initialRooms: RoomRow[] = [
  { id: 1, label: "1", area: 12, roomType: "bedroom", sun: "moderate" },
  { id: 2, label: "2", area: 22, roomType: "living", sun: "strong" },
];

const insulation: Insulation = "average";

export function MultiRoomPlanner({ locale }: { locale: Locale }) {
  const c = copy[locale];
  const t = toolUi[locale];
  const [rooms, setRooms] = React.useState<RoomRow[]>(initialRooms);
  const nextId = React.useRef(3);

  const update = (id: number, patch: Partial<RoomRow>) =>
    setRooms((prev) => prev.map((room) => (room.id === id ? { ...room, ...patch } : room)));

  const addRoom = () => {
    if (rooms.length >= 8) return;
    const id = nextId.current++;
    setRooms((prev) => [...prev, { id, label: String(prev.length + 1), area: 14, roomType: "bedroom", sun: "moderate" }]);
  };

  const removeRoom = (id: number) =>
    setRooms((prev) =>
      prev.length === 1
        ? prev
        : prev.filter((room) => room.id !== id).map((room, index) => ({ ...room, label: String(index + 1) })),
    );

  const plan = rooms.map((room) => {
    const load = planRoomByArea(
      { areaSqm: room.area, roomType: room.roomType, sunExposure: room.sun, insulation, occupants: 2 },
      loadFactors,
    );
    const bracket = installBracketFor("wall", load.hp);
    const price = installPriceFor("wall", load.hp);
    return { room, load, bracket, price };
  });

  const priced = plan.filter((row) => row.price !== null);
  const unpriced = plan.filter((row) => row.price === null);
  const totalInstall = priced.reduce((sum, row) => sum + (row.price ?? 0), 0);

  const message = [
    "Hi ALFAZAL AIR CARE, I used the multi-room planner.",
    ...plan.map(
      (row) =>
        `${c.room} ${row.room.label}: ${row.room.area} m², ${row.load.hp} HP, ${
          row.price ? `RM ${row.price}` : "quotation after a look"
        }`,
    ),
    `Total install (published bands): RM ${totalInstall}`,
    "Please confirm the earliest slot.",
  ].join("\n");

  return (
    <div className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
      <ToolCard>
        <p className="text-[13px] leading-relaxed text-ink-600">{c.intro}</p>

        <div className="mt-4 space-y-3">
          {rooms.map((room, index) => (
            <div key={room.id} className="rounded-2xl border border-border bg-white p-4">
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-brand-700">
                  {c.room} {index + 1}
                </p>
                {rooms.length > 1 ? (
                  <button
                    type="button"
                    onClick={() => removeRoom(room.id)}
                    className="text-[11.5px] font-semibold text-ink-500 underline underline-offset-2 hover:text-ink-800"
                  >
                    {c.remove}
                  </button>
                ) : null}
              </div>
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                <NumberField
                  id={`room-area-${room.id}`}
                  label={c.area}
                  value={room.area}
                  onChange={(value) => update(room.id, { area: value })}
                  min={3}
                  max={400}
                  step={1}
                  suffix={locale === "zh" ? "㎡" : "m²"}
                />
                <SelectField
                  id={`room-use-${room.id}`}
                  label={c.use}
                  value={room.roomType}
                  onChange={(value) => update(room.id, { roomType: value as RoomType })}
                  options={[
                    { value: "bedroom", label: c.bedroom },
                    { value: "living", label: c.living },
                    { value: "office", label: c.office },
                    { value: "kitchen", label: c.kitchen },
                    { value: "commercial", label: c.commercial },
                  ]}
                />
                <SelectField
                  id={`room-sun-${room.id}`}
                  label={c.sun}
                  value={room.sun}
                  onChange={(value) => update(room.id, { sun: value as SunExposure })}
                  options={[
                    { value: "none", label: c.sunNone },
                    { value: "moderate", label: c.sunModerate },
                    { value: "strong", label: c.sunStrong },
                  ]}
                />
              </div>
            </div>
          ))}
        </div>

        {rooms.length < 8 ? (
          <button
            type="button"
            onClick={addRoom}
            className="mt-3 rounded-xl border border-brand-200 bg-brand-50/70 px-4 py-2 text-[12.5px] font-bold text-brand-800 transition hover:bg-brand-100"
          >
            + {c.add}
          </button>
        ) : null}

        <ToolActions
          locale={locale}
          onReset={() => {
            nextId.current = 3;
            setRooms(initialRooms);
          }}
          message={message}
        />
      </ToolCard>

      <ToolCard className="lg:sticky lg:top-24">
        <ResultHero
          eyebrow={c.resultTitle}
          value={ringgit(totalInstall, locale, 0)}
          unit={`${locale === "en" ? "for" : locale === "ms" ? "untuk" : "共"} ${priced.length} ${
            locale === "zh" ? "台" : t.units
          }`}
          sub={
            unpriced.length
              ? `${unpriced.length} × ${c.quoted}`
              : `${c.perRoom} ≈ ${ringgit(totalInstall / Math.max(priced.length, 1), locale, 0)}`
          }
        />
        <div className="mt-3 grid grid-cols-2 gap-2.5">
          <Stat label={c.units} value={fmt(plan.length, locale)} />
          <Stat
            label={c.totalHp}
            value={`${fmt(
              plan.reduce((sum, row) => sum + row.load.hp, 0),
              locale,
            )} HP`}
          />
        </div>

        <div className="mt-4 overflow-hidden rounded-2xl border border-border">
          <table className="w-full text-left">
            <thead className="bg-muted/50">
              <tr>
                {[c.roomCol, c.btuCol, c.hpCol, c.priceCol].map((head) => (
                  <th
                    key={head}
                    className="px-3 py-2 text-[10.5px] font-bold uppercase tracking-[0.1em] text-ink-500"
                  >
                    {head}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {plan.map((row) => (
                <tr key={row.room.id} className="border-t border-border bg-white">
                  <td className="px-3 py-2 text-[12px] font-semibold text-ink-800">
                    {row.room.label} · {fmt(row.room.area, locale)} {locale === "zh" ? "㎡" : "m²"}
                  </td>
                  <td className="px-3 py-2 text-[12px] text-ink-600">
                    {fmt(row.load.recommendedBtu, locale)} BTU
                  </td>
                  <td className="px-3 py-2 text-[12px] text-ink-600">{fmt(row.load.hp, locale)} HP</td>
                  <td className="px-3 py-2 text-[12px] font-semibold text-ink-800">
                    {row.price !== null ? ringgit(row.price, locale, 0) : c.quoted}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {unpriced.length ? (
          <div className="mt-3 rounded-2xl border border-brand-200 bg-brand-50/70 p-4">
            <p className="font-display text-[13px] font-bold text-brand-900">{c.quotedWhy}</p>
          </div>
        ) : null}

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
            { label: c.roomsTitle, value: fmt(plan.length, locale) },
            {
              label: c.totalHp,
              value: `${fmt(
                plan.reduce((sum, row) => sum + row.load.hp, 0),
                locale,
              )} HP`,
            },
            { label: c.install, value: ringgit(totalInstall, locale, 0) },
          ]}
        />
        <EstimateNote locale={locale} />
      </ToolCard>
    </div>
  );
}
