import type { Localized } from "@/lib/content/types";

/**
 * Preview pricing for the home page.
 *
 * SOURCE: verified from acservice.my/aircond-service-price on 30 Nov 2026,
 * the pricing reference named in the master brief. These are *starting*
 * prices for the smallest wall-mounted unit in each category.
 *
 * STATUS: preview only. The owner must approve the final published price list
 * before this page is treated as final (see docs/phase-1 §11 item 1).
 * Never invent a figure that is not in this table.
 */
export interface PricingHighlight {
  key: string;
  service: Localized;
  unit: Localized;
  includes: Localized;
  price: string;
}

export const pricingHighlights: PricingHighlight[] = [
  {
    key: "servicing",
    service: { en: "Routine servicing", ms: "Servis berkala", zh: "常规保养" },
    unit: { en: "Wall 1.0–1.5 HP", ms: "Dinding 1.0–1.5 HP", zh: "壁挂 1.0–1.5 匹" },
    includes: {
      en: "Filter, blower, coil face, drain flush, gas check",
      ms: "Penapis, blower, permukaan gegelung, saliran, semakan gas",
      zh: "滤网、风轮、盘管表面、排水疏通、冷媒检查",
    },
    price: "RM 99",
  },
  {
    key: "chemical-wash",
    service: { en: "Chemical wash", ms: "Cuci kimia", zh: "化学清洗" },
    unit: { en: "Wall 1.0–1.5 HP", ms: "Dinding 1.0–1.5 HP", zh: "壁挂 1.0–1.5 匹" },
    includes: {
      en: "Full dismantle, coil-safe wash, drain treatment, airflow test",
      ms: "Buka penuh, cucian selamat gegelung, rawatan saliran, ujian aliran",
      zh: "整机拆洗、不伤盘管清洁、排水处理、风量测试",
    },
    price: "RM 160",
  },
  {
    key: "chemical-overhaul",
    service: { en: "Chemical overhaul", ms: "Overhaul kimia", zh: "化学大修" },
    unit: { en: "Wall 1.0–1.5 HP", ms: "Dinding 1.0–1.5 HP", zh: "壁挂 1.0–1.5 匹" },
    includes: {
      en: "Unit removed, coil front and back cleaned, recharge to weight",
      ms: "Unit ditanggalkan, gegelung depan dan belakang dicuci, isi semula ikut berat",
      zh: "拆机、正反面盘管清洗、按重量充注冷媒",
    },
    price: "RM 220",
  },
  {
    key: "installation",
    service: { en: "Installation", ms: "Pemasangan", zh: "安装" },
    unit: { en: "Wall 1.0–1.5 HP (labour)", ms: "Dinding 1.0–1.5 HP (buruh)", zh: "壁挂 1.0–1.5 匹（人工）" },
    includes: {
      en: "7 ft pipe + wiring + drain, vacuum, commissioning test",
      ms: "Paip 7 kaki + pendawaian + saliran, vakum, ujian pentauliahan",
      zh: "7 英尺铜管＋电线＋排水管、抽真空、调试测试",
    },
    price: "RM 250",
  },
  {
    key: "gas",
    service: { en: "Gas top-up", ms: "Tambah gas", zh: "充注冷媒" },
    unit: { en: "R32 · Wall 1.0–1.5 HP", ms: "R32 · Dinding 1.0–1.5 HP", zh: "R32 · 壁挂 1.0–1.5 匹" },
    includes: {
      en: "Leak test first, then recharge to the correct pressure",
      ms: "Ujian kebocoran dahulu, kemudian isi semula ke tekanan betul",
      zh: "先检漏，再按正确压力充注",
    },
    price: "RM 130",
  },
  {
    key: "diagnostic",
    service: { en: "Diagnostic", ms: "Diagnostik", zh: "诊断" },
    unit: { en: "Any unit", ms: "Mana-mana unit", zh: "任何机型" },
    includes: {
      en: "Waived when the repair proceeds on the same visit",
      ms: "Dikreditkan jika pembaikan diteruskan pada lawatan yang sama",
      zh: "同次上门继续维修则折抵",
    },
    price: "RM 88",
  },
];

/** Conditions that change any published price. Stated honestly, everywhere. */
export const priceFactors: Localized<string[]> = {
  en: [
    "Unit type and capacity — cassette and floor-standing units cost more than wall-mounted units of the same horsepower.",
    "Condition — heavily fouled or neglected units take longer and may need an overhaul rather than a wash.",
    "Access — units high on a wall, above stairs, or behind heavy furniture take more time and equipment.",
    "Pipe runs — copper beyond the first 7 ft is charged per foot; wall hacking, trunking and extra brackets are quoted separately.",
    "Parts — replacement components are itemised and confirmed with you before ordering.",
    "Location and travel — all quoted areas in Kuala Lumpur and Selangor are covered; out-of-area jobs are confirmed first.",
    "Volume — multiple units on the same visit qualify for a discount, confirmed in the quote.",
  ],
  ms: [
    "Jenis dan kapasiti unit — unit cassette dan berdiri lantai lebih mahal daripada unit dinding dengan kuasa kuda yang sama.",
    "Keadaan — unit yang sangat kotor atau diabaikan mengambil masa lebih lama dan mungkin memerlukan overhaul dan bukan cucian.",
    "Akses — unit tinggi di dinding, di atas tangga, atau di belakang perabot berat mengambil lebih masa dan peralatan.",
    "Laluan paip — tembaga melebihi 7 kaki pertama dicaj setiap kaki; pemecahan dinding, trunking dan braket tambahan disebut harga berasingan.",
    "Alat ganti — komponen pengganti diperincikan dan disahkan dengan anda sebelum pesanan.",
    "Lokasi dan perjalanan — semua kawasan yang disebut harga di Kuala Lumpur dan Selangor diliputi; kerja luar kawasan disahkan dahulu.",
    "Isipadu — berbilang unit dalam lawatan sama layak untuk diskaun, disahkan dalam sebut harga.",
  ],
  zh: [
    "机型与匹数 —— 同匹数下，天花机与座地机比壁挂机更贵。",
    "脏污程度 —— 长期未保养的机器耗时更久，可能需要大修而非清洗。",
    "施工位置 —— 高墙、楼梯上方或被重家具挡住的机器，需要更多时间与器材。",
    "管路长度 —— 超出首 7 英尺的铜管按尺计费；打墙、线槽与额外挂架另行报价。",
    "零件 —— 更换部件会逐项列明，并在订货前与您确认。",
    "地区与交通 —— 报价范围内吉隆坡与雪兰莪全境覆盖；区外工程须先确认。",
    "数量 —— 同次上门多台可享折扣，会在报价中注明。",
  ],
};

/**
 * Per-unit price table, transcribed from the verified acservice.my table in
 * docs/phase-1-discovery-research.md §4. Same status as the highlights above:
 * preview figures pending owner sign-off. Every figure here appears in that
 * source table — nothing is extrapolated.
 */
export interface UnitPriceRow {
  unit: Localized;
  hp: string;
  price: string;
}

export interface UnitPriceGroup {
  key: string;
  title: Localized;
  rows: UnitPriceRow[];
}

const WALL = { en: "Wall-mounted", ms: "Dinding", zh: "壁挂" };
const CASSETTE = { en: "Ceiling cassette", ms: "Cassette siling", zh: "天花嵌入式" };
const FLOOR = { en: "Floor standing", ms: "Berdiri lantai", zh: "座地式" };
const WINDOW = { en: "Window", ms: "Tingkap", zh: "窗式" };

export const unitPriceTable: UnitPriceGroup[] = [
  {
    key: "servicing",
    title: { en: "Routine service", ms: "Servis rutin", zh: "常规保养" },
    rows: [
      { unit: WALL, hp: "1.0–1.5", price: "RM 99" },
      { unit: WALL, hp: "2.0–2.5", price: "RM 150" },
      { unit: WALL, hp: "3.0–3.5", price: "RM 180" },
      { unit: CASSETTE, hp: "1.0–1.5", price: "RM 150" },
      { unit: CASSETTE, hp: "2.0–3.0", price: "RM 200" },
      { unit: CASSETTE, hp: "3.5–5.0", price: "RM 250" },
    ],
  },
  {
    key: "chemicalWash",
    title: { en: "Chemical wash", ms: "Cuci kimia", zh: "化学清洗" },
    rows: [
      { unit: WALL, hp: "1.0–1.5", price: "RM 160" },
      { unit: WALL, hp: "2.0–2.5", price: "RM 220" },
      { unit: WALL, hp: "3.0–3.5", price: "RM 250" },
      { unit: CASSETTE, hp: "1.0–1.5", price: "RM 220" },
      { unit: CASSETTE, hp: "2.0–3.0", price: "RM 280" },
      { unit: FLOOR, hp: "3.0–5.0", price: "RM 320" },
      { unit: WINDOW, hp: "1.0–2.0", price: "RM 130" },
    ],
  },
  {
    key: "chemicalOverhaul",
    title: { en: "Chemical overhaul", ms: "Overhaul kimia", zh: "化学大修" },
    rows: [
      { unit: WALL, hp: "1.0–1.5", price: "RM 220" },
      { unit: WALL, hp: "2.0–2.5", price: "RM 280" },
      { unit: WALL, hp: "3.0", price: "RM 350" },
      { unit: CASSETTE, hp: "1.0–3.0", price: "RM 380" },
    ],
  },
  {
    key: "installation",
    title: { en: "Installation (labour)", ms: "Pemasangan (buruh)", zh: "安装（人工）" },
    rows: [
      { unit: WALL, hp: "1.0–1.5", price: "RM 250" },
      { unit: WALL, hp: "2.0–2.5", price: "RM 280" },
      { unit: WALL, hp: "3.0–3.5", price: "RM 350" },
      { unit: CASSETTE, hp: "1.0–1.5", price: "RM 250" },
      { unit: CASSETTE, hp: "2.0–3.0", price: "RM 350" },
    ],
  },
  {
    key: "gas",
    title: { en: "Gas top-up", ms: "Tambah gas", zh: "充注冷媒" },
    rows: [
      { unit: { en: "R32", ms: "R32", zh: "R32" }, hp: "1.0–1.5", price: "RM 130–150" },
      { unit: { en: "R32", ms: "R32", zh: "R32" }, hp: "2.0–2.5", price: "RM 150–180" },
      { unit: { en: "R410A", ms: "R410A", zh: "R410A" }, hp: "1.0–1.5", price: "RM 100–120" },
      { unit: { en: "R22", ms: "R22", zh: "R22" }, hp: "1.0–1.5", price: "RM 80–100" },
    ],
  },
];
