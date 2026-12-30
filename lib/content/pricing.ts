import type { Localized } from "@/lib/content/types";
import {
  publicRows,
  priceText,
  unitGroups,
  unitTypeLabels,
  priceOf,
  type PriceRow,
} from "@/lib/pricing";

/**
 * Pricing content for the home page, the pricing page and the search index.
 *
 * EVERY figure is read from `lib/pricing` — the typed transcription of the
 * owner master price list. Nothing in this file contains a hand-typed amount,
 * so a price can only ever be correct in one place. Rows the owner withheld are
 * already filtered out upstream and can never be reached from here.
 */

export interface PricingHighlight {
  key: string;
  service: Localized;
  unit: Localized;
  includes: Localized;
  price: string;
}

function amount(row: PriceRow | null, locale: "en" | "ms" | "zh" = "en"): string {
  if (!row) return "—";
  const base = priceText(row, locale);
  return row.unit.startsWith("per ") && row.unit !== "per unit" ? `${base} ${row.unit}` : base;
}

export const pricingHighlights: PricingHighlight[] = [
  {
    key: "servicing",
    service: { en: "Routine servicing", ms: "Servis berkala", zh: "常规保养" },
    unit: { en: "Wall mounted · 1.0–1.5 HP", ms: "Dinding · 1.0–1.5 HP", zh: "壁挂 · 1.0–1.5 匹" },
    includes: {
      en: "Filter, blower, coil face, drain flush, gas check",
      ms: "Penapis, blower, permukaan gegelung, saliran, semakan gas",
      zh: "滤网、风轮、盘管表面、排水疏通、冷媒检查",
    },
    price: amount(publicRows.find((row) => row.category === "Normal Servicing" && row.unitType === "wall" && row.hp === "1.0–1.5") ?? null),
  },
  {
    key: "chemical-wash",
    service: { en: "Chemical wash", ms: "Cuci kimia", zh: "化学清洗" },
    unit: { en: "Wall mounted · 1.0–1.5 HP", ms: "Dinding · 1.0–1.5 HP", zh: "壁挂 · 1.0–1.5 匹" },
    includes: {
      en: "Full dismantle, coil-safe wash, drain treatment, airflow test",
      ms: "Buka penuh, cucian selamat gegelung, rawatan saliran, ujian aliran",
      zh: "整机拆洗、不伤盘管清洁、排水处理、风量测试",
    },
    price: amount(publicRows.find((row) => row.category === "Chemical Wash" && row.unitType === "wall" && row.hp === "1.0–1.5") ?? null),
  },
  {
    key: "chemical-overhaul",
    service: { en: "Chemical overhaul", ms: "Overhaul kimia", zh: "化学大修" },
    unit: { en: "Wall mounted · 1.0–1.5 HP", ms: "Dinding · 1.0–1.5 HP", zh: "壁挂 · 1.0–1.5 匹" },
    includes: {
      en: "Unit removed, coil front and back cleaned, refitted and tested",
      ms: "Unit ditanggalkan, gegelung depan dan belakang dicuci, dipasang semula dan diuji",
      zh: "拆机、正反面盘管清洗、重新安装并测试",
    },
    price: amount(publicRows.find((row) => row.category === "Chemical Overhaul" && row.unitType === "wall" && row.hp === "1.0–1.5") ?? null),
  },
  {
    key: "installation",
    service: { en: "Standard installation", ms: "Pemasangan standard", zh: "标准安装" },
    unit: { en: "Wall mounted · 1.0–1.5 HP", ms: "Dinding · 1.0–1.5 HP", zh: "壁挂 · 1.0–1.5 匹" },
    includes: {
      en: "Bracket, power switch, 7 ft copper with casing, 7 ft wiring with casing, 10 ft bare drain pipe",
      ms: "Braket, suis kuasa, tembaga 7 kaki dengan sarung, pendawaian 7 kaki dengan sarung, paip saliran kosong 10 kaki",
      zh: "挂架、电源开关、7 英尺铜管含线槽、7 英尺电线含线槽、10 英尺光排水管",
    },
    price: amount(publicRows.find((row) => row.category === "New Installation" && row.unitType === "wall" && row.hp === "1.0–1.5") ?? null),
  },
  {
    key: "gas",
    service: { en: "Gas top-up", ms: "Tambah gas", zh: "充注冷媒" },
    unit: { en: "R32 · per PSI", ms: "R32 · per PSI", zh: "R32 · 每 PSI" },
    includes: {
      en: "Leak check first, then recharge — billed per PSI used",
      ms: "Semakan kebocoran dahulu, kemudian isi semula — dicaj per PSI",
      zh: "先查漏，再充注 —— 按使用的 PSI 计费",
    },
    price: amount(publicRows.find((row) => row.service === "R32 gas top-up") ?? null),
  },
  {
    key: "troubleshooting",
    service: { en: "Basic troubleshooting", ms: "Penyelesaian masalah asas", zh: "基础故障排查" },
    unit: { en: "Any unit", ms: "Mana-mana unit", zh: "任何机型" },
    includes: {
      en: "Fixed call-out fee, confirmed in writing before work starts",
      ms: "Fi panggilan tetap, disahkan secara bertulis sebelum kerja bermula",
      zh: "固定上门费，动工前书面确认",
    },
    price: amount(publicRows.find((row) => row.service === "Basic troubleshooting") ?? null),
  },
];

/** Unit shapes in the order the price list presents them. */
export interface UnitPriceRow {
  unit: Localized;
  hp: string;
  price: string;
}

export interface UnitPriceGroup {
  key: string;
  title: Localized;
  rows: UnitPriceRow[];
  /** Optional line shown under the group — used by relocation and gas. */
  note?: Localized;
}

function groupsFor(category: string): UnitPriceRow[] {
  return unitGroups(category).flatMap((group) =>
    group.rows.map((row) => ({
      unit: unitTypeLabels[group.unitType],
      hp: row.hp ?? "",
      price: amount(row),
    })),
  );
}

export const unitPriceTable: UnitPriceGroup[] = [
  {
    key: "servicing",
    title: { en: "Normal servicing", ms: "Servis biasa", zh: "常规保养" },
    rows: groupsFor("Normal Servicing"),
  },
  {
    key: "chemicalWash",
    title: { en: "Chemical wash", ms: "Cuci kimia", zh: "化学清洗" },
    rows: groupsFor("Chemical Wash"),
  },
  {
    key: "chemicalOverhaul",
    title: { en: "Chemical overhaul", ms: "Overhaul kimia", zh: "化学大修" },
    rows: groupsFor("Chemical Overhaul"),
  },
  {
    key: "installation",
    title: { en: "Standard installation", ms: "Pemasangan standard", zh: "标准安装" },
    rows: groupsFor("New Installation"),
  },
  {
    key: "dismantling",
    title: { en: "Dismantling", ms: "Tanggal unit", zh: "拆机" },
    rows: groupsFor("Dismantling"),
  },
  {
    key: "gas",
    title: { en: "Gas top-up", ms: "Tambah gas", zh: "充注冷媒" },
    rows: publicRows
      .filter((row) => row.service.endsWith("gas top-up"))
      .map((row) => ({
        unit: { en: row.specification, ms: row.specification, zh: row.specification },
        hp: row.unit,
        price: amount(row),
      })),
  },
];

/** The call-out fee that replaces the old RM 120 diagnostic claim. */
export const diagnosticFee = priceOf("Basic troubleshooting");

/** Conditions that change any published price. Stated honestly, everywhere. */
export const priceFactors: Localized<string[]> = {
  en: [
    "Unit type and capacity — cassette and floor-standing units cost more than wall-mounted units of the same horsepower.",
    "Condition — heavily fouled or neglected units take longer and may need an overhaul rather than a wash.",
    "Access — units high on a wall, above stairs, or behind heavy furniture take more time and equipment.",
    "Pipe runs — copper beyond the first 7 ft is charged per foot; wall hacking, trunking and extra brackets are quoted separately.",
    "Parts — replacement components are itemised and confirmed with you before ordering.",
    "Location and travel — all quoted areas in Kuala Lumpur and Selangor are covered; out-of-area jobs are confirmed first.",
    "Number of units — each unit is charged at its own published rate, and the quotation lists every unit separately.",
  ],
  ms: [
    "Jenis dan kapasiti unit — unit cassette dan berdiri lantai lebih mahal daripada unit dinding dengan kuasa kuda yang sama.",
    "Keadaan — unit yang sangat kotor atau diabaikan mengambil masa lebih lama dan mungkin memerlukan overhaul dan bukan cucian.",
    "Akses — unit tinggi di dinding, di atas tangga, atau di belakang perabot berat mengambil lebih masa dan peralatan.",
    "Laluan paip — tembaga melebihi 7 kaki pertama dicaj setiap kaki; pemecahan dinding, trunking dan braket tambahan disebut harga berasingan.",
    "Alat ganti — komponen pengganti diperincikan dan disahkan dengan anda sebelum pesanan.",
    "Lokasi dan perjalanan — semua kawasan yang disebut harga di Kuala Lumpur dan Selangor diliputi; kerja luar kawasan disahkan dahulu.",
    "Bilangan unit — setiap unit dicaj pada kadar yang diterbitkan, dan sebut harga menyenaraikan setiap unit secara berasingan.",
  ],
  zh: [
    "机型与匹数 —— 同匹数下，天花机与座地机比壁挂机更贵。",
    "脏污程度 —— 长期未保养的机器耗时更久，可能需要大修而非清洗。",
    "施工位置 —— 高墙、楼梯上方或被重家具挡住的机器，需要更多时间与器材。",
    "管路长度 —— 超出首 7 英尺的铜管按尺计费；打墙、线槽与额外挂架另行报价。",
    "零件 —— 更换部件会逐项列明，并在订货前与您确认。",
    "地区与交通 —— 报价范围内吉隆坡与雪兰莪全境覆盖；区外工程须先确认。",
    "台数 —— 每台按其公开费率计费，报价单会逐台列明。",
  ],
};
