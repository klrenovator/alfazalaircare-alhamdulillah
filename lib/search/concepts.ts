/**
 * Cross-language concepts.
 *
 * A visitor may type English into the Malay site, or Malay into the English
 * one. Keyword matching alone cannot connect `tidak sejuk`, `not cold` and
 * `不冷` — this table does. Each concept is a stable id with aliases in all
 * three languages; documents are tagged with concept ids when the index is
 * built, and a query is mapped through the same table.
 *
 * Aliases are matched against the normalised query as substrings, so
 * `cuci kimia aircond` and `chemical wash price` both land on their concept.
 */
export interface Concept {
  id: string;
  aliases: string[];
}

export const concepts: Concept[] = [
  // ── Services ───────────────────────────────────────────────────────────────
  {
    id: "installation",
    aliases: [
      "install",
      "installation",
      "installer",
      "pasang",
      "pemasangan",
      "pasang baru",
      "new unit",
      "unit baru",
      "安装",
      "裝機",
      "新机",
      "装空调",
    ],
  },
  {
    id: "servicing",
    aliases: [
      "service",
      "servicing",
      "servis",
      "maintenance service",
      "routine service",
      "cuci servis",
      "保养",
      "维修保养",
      "例行保养",
      "清洗",
    ],
  },
  {
    id: "chemical-wash",
    aliases: [
      "chemical wash",
      "chemical cleaning",
      "cuci kimia",
      "cuci chemical",
      "wash",
      "coil clean",
      "化学清洗",
      "药水清洗",
      "清洗盘管",
    ],
  },
  {
    id: "chemical-overhaul",
    aliases: [
      "overhaul",
      "chemical overhaul",
      "overhaul kimia",
      "turbo clean",
      "deep clean",
      "大修",
      "深度清洗",
      "拆洗",
    ],
  },
  {
    id: "gas-topup",
    aliases: [
      "gas",
      "top up gas",
      "gas top up",
      "tambah gas",
      "isi gas",
      "refill gas",
      "refrigerant",
      "freon",
      "r32",
      "r410a",
      "r22",
      "冷媒",
      "加雪种",
      "充气",
    ],
  },
  {
    id: "repair",
    aliases: [
      "repair",
      "fix",
      "baiki",
      "membaiki",
      "pembaikan",
      "rosak",
      "broken",
      "not working",
      "维修",
      "修理",
      "坏了",
    ],
  },
  {
    id: "dismantle",
    aliases: [
      "dismantle",
      "dismantling",
      "relocation",
      "relocate",
      "move unit",
      "tanggalkan",
      "alih",
      "pindah",
      "拆机",
      "搬迁",
      "移机",
    ],
  },
  {
    id: "commercial",
    aliases: ["commercial", "office", "shop", "restaurant", "kedai", "pejabat", "商业", "办公室", "店铺", "餐厅"],
  },
  {
    id: "residential",
    aliases: ["residential", "home", "house", "rumah", "kediaman", "住家", "住宅", "家庭"],
  },

  // ── Problems ───────────────────────────────────────────────────────────────
  {
    id: "not-cooling",
    aliases: [
      "not cold",
      "no cold",
      "not cooling",
      "warm air",
      "tidak sejuk",
      "tak sejuk",
      "kurang sejuk",
      "panas",
      "angin panas",
      "不冷",
      "不够冷",
      "不凉",
      "热风",
    ],
  },
  {
    id: "water-leaking",
    aliases: [
      "leak",
      "leaking",
      "water",
      "drip",
      "bocor",
      "air menitik",
      "titisan",
      "漏水",
      "滴水",
      "渗水",
    ],
  },
  {
    id: "noise",
    aliases: ["noise", "noisy", "sound", "bising", "bunyi", "噪音", "声音", "很吵", "响"],
  },
  {
    id: "smell",
    aliases: [
      "smell",
      "smelly",
      "odour",
      "odor",
      "musty",
      "burning",
      "bau",
      "hapak",
      "bau hangus",
      "臭味",
      "异味",
      "霉味",
      "烧焦味",
    ],
  },
  {
    id: "no-power",
    aliases: [
      "not turning on",
      "wont turn on",
      "no power",
      "dead",
      "tidak hidup",
      "tak hidup",
      "tidak menyala",
      "不开机",
      "不能开",
      "没电",
    ],
  },
  {
    id: "compressor",
    aliases: ["compressor", "kompressor", "outdoor unit dead", "unit luar", "压缩机", "外机"],
  },
  {
    id: "freezing",
    aliases: ["freezing", "frozen", "ice", "berais", "ais", "结冰", "结霜", "冰"],
  },
  {
    id: "weak-airflow",
    aliases: ["weak airflow", "low airflow", "angin lemah", "tak kuat", "风小", "风弱", "不够风"],
  },
  {
    id: "pcb",
    aliases: ["pcb", "board", "control board", "papan litar", "电路板", "主板"],
  },
  {
    id: "remote",
    aliases: ["remote", "controller", "alat kawalan", "遥控", "遥控器"],
  },
  {
    id: "switching-off",
    aliases: ["switching off", "turns off", "terpadam", "mati sendiri", "自动关机", "自动关"],
  },
  {
    id: "tripping",
    aliases: ["trip", "tripping", "breaker", "mcb", "pemutus litar", "跳电", "跳闸", "断路器"],
  },
  {
    id: "error-code",
    aliases: ["error code", "error", "kod ralat", "kod error", "故障码", "错误代码", "显示代码"],
  },
  {
    id: "electricity-bill",
    aliases: [
      "electricity",
      "electric bill",
      "bil elektrik",
      "kos elektrik",
      "watt",
      "kw",
      "电费",
      "耗电",
      "用电",
    ],
  },

  // ── Technical ──────────────────────────────────────────────────────────────
  {
    id: "btu",
    aliases: ["btu", "btu hr", "cooling capacity", "kapasiti", "制冷量", "冷量", "能力"],
  },
  { id: "hp", aliases: ["hp", "horsepower", "kuasa kuda", "匹", "马力", "几匹"] },
  {
    id: "sizing",
    aliases: ["room size", "saiz bilik", "size for room", "how many hp", "berapa hp", "适合", "房间大小", "选多大"],
  },
  {
    id: "inverter",
    aliases: ["inverter", "non inverter", "inverter vs", "penyongsang", "变频", "非变频", "定频"],
  },
  {
    id: "efficiency",
    aliases: ["efficiency", "efficient", "energy saving", "cekap tenaga", "jimat elektrik", "能效", "省电", "节能"],
  },
  {
    id: "temperature",
    aliases: ["temperature", "degrees", "suhu", "berapa darjah", "温度", "几度", "设定温度"],
  },
  {
    id: "filter",
    aliases: ["filter", "penapis", "滤网", "过滤网"],
  },
  {
    id: "maintenance-guide",
    aliases: ["how often", "maintenance guide", "jadual servis", "berapa kerap", "多久保养", "保养周期"],
  },

  // ── Commercial intent ─────────────────────────────────────────────────────
  { id: "price", aliases: ["price", "cost", "how much", "harga", "kos", "berapa", "收费", "价格", "多少钱", "费用"] },
  { id: "quote", aliases: ["quote", "quotation", "sebut harga", "quotation", "报价", "估价"] },
  { id: "booking", aliases: ["book", "booking", "appointment", "tempah", "janji", "预约", "预定"] },
  { id: "contact", aliases: ["contact", "whatsapp", "call", "hubungi", "telefon", "联系", "电话", "客服"] },
];

/** concept id → aliases, for query mapping. */
export const conceptAliasIndex: { concept: string; alias: string }[] = concepts.flatMap(
  (concept) => concept.aliases.map((alias) => ({ concept: concept.id, alias })),
);

/** Search intent. Drives both ranking boosts and the answer template. */
export type Intent =
  | "price"
  | "sizing"
  | "problem"
  | "service"
  | "brand"
  | "compare"
  | "howto"
  | "contact"
  | "general";

export const intentWords: Record<Exclude<Intent, "general" | "brand">, string[]> = {
  price: [
    "price",
    "prices",
    "cost",
    "costs",
    "how much",
    "fee",
    "rate",
    "charges",
    "harga",
    "kos",
    "berapa",
    "caj",
    "价格",
    "收费",
    "费用",
    "多少钱",
    "价钱",
  ],
  sizing: [
    "btu",
    "hp",
    "horsepower",
    "size",
    "sizing",
    "how many hp",
    "saiz",
    "kuasa kuda",
    "berapa hp",
    "匹",
    "马力",
    "容量",
    "多大",
    "选型",
  ],
  problem: [
    "not cold",
    "not cooling",
    "leak",
    "leaking",
    "noisy",
    "noise",
    "smell",
    "smelly",
    "not turning on",
    "broken",
    "fault",
    "problem",
    "error",
    "freezing",
    "tidak sejuk",
    "tak sejuk",
    "bocor",
    "bising",
    "bau",
    "rosak",
    "masalah",
    "tidak hidup",
    "berais",
    "不冷",
    "漏水",
    "噪音",
    "异味",
    "故障",
    "坏了",
    "结冰",
    "不工作",
  ],
  service: [
    "service",
    "servicing",
    "chemical",
    "wash",
    "overhaul",
    "install",
    "installation",
    "maintenance",
    "repair",
    "servis",
    "cuci",
    "pasang",
    "pembaikan",
    "penyelenggaraan",
    "服务",
    "清洗",
    "安装",
    "维修",
    "保养",
  ],
  compare: ["vs", "versus", "compare", "comparison", "difference", "beza", "banding", "perbandingan", "对比", "比较", "区别", "差别"],
  howto: ["how", "how to", "why", "what is", "cara", "macam mana", "kenapa", "apa itu", "如何", "怎么", "为什么", "是什么"],
  contact: ["contact", "whatsapp", "call", "book", "booking", "appointment", "hubungi", "tempah", "联系", "预约", "电话"],
};

/** Words that carry no ranking signal in any of the three languages. */
export const stopwords = new Set([
  "the", "a", "an", "and", "or", "of", "to", "in", "on", "at", "for", "with", "by",
  "is", "are", "was", "were", "be", "been", "am", "do", "does", "did", "can", "could",
  "should", "would", "will", "i", "me", "my", "we", "our", "you", "your", "it", "its",
  "this", "that", "these", "those", "there", "here", "please", "help", "need", "want",
  "saya", "aku", "yang", "dan", "atau", "di", "ke", "dari", "untuk", "dengan", "ini",
  "itu", "ada", "adalah", "boleh", "akan", "sedang", "kami", "anda", "apa", "adakah",
  "的", "了", "是", "我", "你", "他", "她", "它", "在", "和", "或", "吗", "呢", "吧",
  "请问", "一下", "有", "可以", "这个", "那个",
]);

/** Safety-critical phrases: answered with a stop-use notice before anything else. */
export const safetyPhrases: { phrase: string; locale: "en" | "ms" | "zh" | "all" }[] = [
  { phrase: "burning smell", locale: "all" },
  { phrase: "smell burning", locale: "all" },
  { phrase: "burning", locale: "all" },
  { phrase: "smoke", locale: "all" },
  { phrase: "sparks", locale: "all" },
  { phrase: "sparking", locale: "all" },
  { phrase: "bau terbakar", locale: "all" },
  { phrase: "berasap", locale: "all" },
  { phrase: "percikan", locale: "all" },
  { phrase: "烧焦", locale: "all" },
  { phrase: "冒烟", locale: "all" },
  { phrase: "火花", locale: "all" },
  { phrase: "electric shock", locale: "all" },
  { phrase: "kena renjatan", locale: "all" },
  { phrase: "触电", locale: "all" },
];
