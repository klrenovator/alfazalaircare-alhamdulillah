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
