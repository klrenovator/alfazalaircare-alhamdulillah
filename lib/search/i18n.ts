/**
 * Interface copy for search and the assistant.
 *
 * Client-safe: no content imports, so the browser bundle stays small. The
 * server engine imports `popularQueries` from here so the chips and the
 * ranking agree on what is being searched.
 */
import type { Locale } from "@/lib/i18n/config";
import type { DocKind } from "@/lib/search/types";

export interface SearchUi {
  // Field
  placeholder: string;
  ariaLabel: string;
  searchButton: string;
  clear: string;
  openSuggestions: string;
  closeSuggestions: string;
  keyboardHint: string;
  // Suggestions
  popular: string;
  recent: string;
  clearRecent: string;
  suggestions: string;
  noSuggestions: string;
  // Results
  resultsFor: string;
  resultCount: (count: number) => string;
  noResultsTitle: string;
  noResultsBody: string;
  tryThese: string;
  loading: string;
  openResult: string;
  // Answer blocks
  answerTitle: string;
  causesTitle: string;
  checksTitle: string;
  diagnosticTitle: string;
  includesTitle: string;
  pricesTitle: string;
  priceNote: string;
  faqsTitle: string;
  relatedTitle: string;
  safetyTitle: string;
  safetyStop: string;
  inspectionTitle: string;
  inspectionBody: string;
  understood: string;
  // Conversion
  ctaQuote: string;
  ctaWhatsApp: string;
  ctaContact: string;
  ctaPrices: string;
  ctaTools: string;
  ctaServices: string;
  photoHint: string;
  // Assistant
  assistantTitle: string;
  assistantIntro: string;
  assistantPlaceholder: string;
  assistantSend: string;
  assistantReset: string;
  assistantDisclaimer: string;
  assistantThinking: string;
  followUpLabel: string;
  assistantError: string;
  assistantEmpty: string;
  // Home
  homeChipsLabel: string;
  homeChips: string[];
  // Results page
  pageTitle: string;
  pageDescription: string;
  pageH1: string;
  pageLead: string;
  backHome: string;
  searchAgain: string;
}

export const searchUi: Record<Locale, SearchUi> = {
  en: {
    placeholder: "Search for any air conditioning service, problem or solution…",
    ariaLabel: "Search air conditioning services, problems, prices and technical guides",
    searchButton: "Search",
    clear: "Clear search",
    openSuggestions: "Show suggestions",
    closeSuggestions: "Hide suggestions",
    keyboardHint: "Press / to search · Enter to open · Esc to close",
    popular: "Popular searches",
    recent: "Recent searches",
    clearRecent: "Clear history",
    suggestions: "Suggestions",
    noSuggestions: "No page suggestions — press Enter to search anyway.",
    resultsFor: "Results for",
    resultCount: (count) => `${count} ${count === 1 ? "result" : "results"}`,
    noResultsTitle: "Nothing matched that yet",
    noResultsBody:
      "Try a symptom, a service, a price question or a brand. For example ‘not cold’, ‘chemical wash’, ‘how much’ or ‘Daikin’.",
    tryThese: "Try one of these",
    loading: "Searching…",
    openResult: "Open page",
    answerTitle: "Short answer",
    causesTitle: "Most likely causes",
    checksTitle: "Checks you can do safely",
    diagnosticTitle: "What the technician tests",
    includesTitle: "What the job includes",
    pricesTitle: "Published starting rates",
    priceNote:
      "Starting rates from our published price list. The final price is confirmed in writing before work starts.",
    faqsTitle: "Answered on this page",
    relatedTitle: "Read next",
    safetyTitle: "Safety first",
    safetyStop:
      "Stop using the unit and switch it off at the breaker if you smell burning, see smoke or sparks, or the plug feels hot. Do not run it again until a technician has checked it.",
    inspectionTitle: "This needs an inspection",
    inspectionBody:
      "We cannot confirm the actual fault from a search. The technical team confirms it on site, and no booking or arrival time is agreed until they contact you.",
    understood: "Understood as",
    ctaQuote: "Request a quotation",
    ctaWhatsApp: "Send details on WhatsApp",
    ctaContact: "Contact the team",
    ctaPrices: "See the full price list",
    ctaTools: "Open the calculators",
    ctaServices: "All services",
    photoHint:
      "Send the unit type, horsepower and a photo of the indoor and outdoor unit — the team confirms the price in writing before any work.",
    assistantTitle: "Ask the aircon assistant",
    assistantIntro:
      "A follow-up question, in your own words. Answers come from this site’s published content, and the assistant will ask for details before recommending work.",
    assistantPlaceholder: "Ask a follow-up, e.g. why does my indoor unit drip at night?",
    assistantSend: "Ask",
    assistantReset: "Start over",
    assistantDisclaimer:
      "General guidance only. The technical team confirms the fault on site. Prices are estimates from the published list until confirmed in writing.",
    assistantThinking: "Checking the site…",
    followUpLabel: "You can ask next",
    assistantError: "The assistant could not answer that. Please try the search, or contact the team.",
    assistantEmpty: "Ask anything about servicing, faults, prices, sizing or brands.",
    homeChipsLabel: "Common searches",
    homeChips: ["Not cold", "Water leaking", "Chemical wash price", "1.5 HP BTU", "Gas top-up", "Installation"],
    pageTitle: "Search",
    pageDescription:
      "Search air conditioning services, faults, prices, calculators and brand guides across the ALFAZAL AIR CARE site.",
    pageH1: "Find any air-cond answer",
    pageLead:
      "One field for services, faults, prices, sizing and brands — in English, Bahasa Malaysia or Chinese. Every result opens a real page.",
    backHome: "Back to home",
    searchAgain: "Search again",
  },

  ms: {
    placeholder: "Cari servis, masalah atau maklumat penghawa dingin…",
    ariaLabel: "Cari servis, masalah, harga dan panduan teknikal penghawa dingin",
    searchButton: "Cari",
    clear: "Kosongkan carian",
    openSuggestions: "Tunjuk cadangan",
    closeSuggestions: "Sembunyi cadangan",
    keyboardHint: "Tekan / untuk cari · Enter untuk buka · Esc untuk tutup",
    popular: "Carian popular",
    recent: "Carian terkini",
    clearRecent: "Padam sejarah",
    suggestions: "Cadangan",
    noSuggestions: "Tiada cadangan halaman — tekan Enter untuk terus mencari.",
    resultsFor: "Keputusan untuk",
    resultCount: (count) => `${count} keputusan`,
    noResultsTitle: "Belum ada padanan",
    noResultsBody:
      "Cuba simptom, servis, soalan harga atau jenama. Contohnya ‘tidak sejuk’, ‘cuci kimia’, ‘berapa harga’ atau ‘Daikin’.",
    tryThese: "Cuba salah satu ini",
    loading: "Mencari…",
    openResult: "Buka halaman",
    answerTitle: "Jawapan ringkas",
    causesTitle: "Punca paling mungkin",
    checksTitle: "Pemeriksaan selamat sebelum tempah",
    diagnosticTitle: "Apa yang juruteknik uji",
    includesTitle: "Apa termasuk dalam kerja",
    pricesTitle: "Kadar permulaan yang diterbitkan",
    priceNote:
      "Kadar permulaan daripada senarai harga kami. Harga akhir disahkan secara bertulis sebelum kerja bermula.",
    faqsTitle: "Dijawab pada halaman ini",
    relatedTitle: "Baca seterusnya",
    safetyTitle: "Keselamatan dahulu",
    safetyStop:
      "Hentikan penggunaan dan matikan pemutus litar jika anda terhidu bau terbakar, melihat asap atau percikan, atau palam terasa panas. Jangan hidupkan semula sehingga juruteknik memeriksanya.",
    inspectionTitle: "Ini memerlukan pemeriksaan",
    inspectionBody:
      "Kami tidak boleh mengesahkan kerosakan sebenar melalui carian. Pasukan teknikal mengesahkannya di lokasi, dan tiada tempahan atau masa ketibaan dipersetujui sehingga mereka menghubungi anda.",
    understood: "Difahami sebagai",
    ctaQuote: "Minta sebut harga",
    ctaWhatsApp: "Hantar butiran di WhatsApp",
    ctaContact: "Hubungi pasukan",
    ctaPrices: "Lihat senarai harga penuh",
    ctaTools: "Buka kalkulator",
    ctaServices: "Semua servis",
    photoHint:
      "Hantar jenis unit, kuasa kuda dan gambar unit dalam serta luar — pasukan mengesahkan harga secara bertulis sebelum kerja bermula.",
    assistantTitle: "Tanya pembantu aircond",
    assistantIntro:
      "Soalan susulan, dengan kata-kata anda sendiri. Jawapan diambil daripada kandungan laman ini, dan pembantu akan meminta butiran sebelum mencadangkan kerja.",
    assistantPlaceholder: "Tanya susulan, cth. kenapa unit dalam menitik pada waktu malam?",
    assistantSend: "Tanya",
    assistantReset: "Mula semula",
    assistantDisclaimer:
      "Panduan umum sahaja. Pasukan teknikal mengesahkan kerosakan di lokasi. Harga ialah anggaran daripada senarai yang diterbitkan sehingga disahkan secara bertulis.",
    assistantThinking: "Menyemak laman…",
    followUpLabel: "Anda boleh tanya seterusnya",
    assistantError: "Pembantu tidak dapat menjawab itu. Sila cuba carian, atau hubungi pasukan.",
    assistantEmpty: "Tanya apa sahaja tentang servis, kerosakan, harga, saiz atau jenama.",
    homeChipsLabel: "Carian biasa",
    homeChips: ["Tidak sejuk", "Bocor air", "Harga cuci kimia", "1.5 HP BTU", "Tambah gas", "Pemasangan"],
    pageTitle: "Carian",
    pageDescription:
      "Cari servis, kerosakan, harga, kalkulator dan panduan jenama penghawa dingin di laman ALFAZAL AIR CARE.",
    pageH1: "Cari jawapan aircond anda",
    pageLead:
      "Satu ruang untuk servis, kerosakan, harga, saiz dan jenama — dalam bahasa Melayu, Inggeris atau Cina. Setiap keputusan membuka halaman sebenar.",
    backHome: "Kembali ke laman utama",
    searchAgain: "Cari lagi",
  },

  zh: {
    placeholder: "搜索空调服务、故障、价格或技术信息…",
    ariaLabel: "搜索空调服务、故障、价格与技术指南",
    searchButton: "搜索",
    clear: "清除搜索",
    openSuggestions: "显示建议",
    closeSuggestions: "隐藏建议",
    keyboardHint: "按 / 开始搜索 · Enter 打开 · Esc 关闭",
    popular: "热门搜索",
    recent: "最近搜索",
    clearRecent: "清除记录",
    suggestions: "建议",
    noSuggestions: "没有页面建议 — 按 Enter 直接搜索。",
    resultsFor: "搜索结果",
    resultCount: (count) => `${count} 个结果`,
    noResultsTitle: "暂时没有匹配结果",
    noResultsBody:
      "试试症状、服务、价格问题或品牌，例如“不冷”、“化学清洗”、“多少钱”或“Daikin”。",
    tryThese: "试试这些",
    loading: "搜索中…",
    openResult: "打开页面",
    answerTitle: "简要回答",
    causesTitle: "最常见原因",
    checksTitle: "预约前可安全自查",
    diagnosticTitle: "技师会检测什么",
    includesTitle: "服务包含内容",
    pricesTitle: "公开起步价",
    priceNote: "价格来自公开价目表的起步价。动工前会以书面形式确认最终价格。",
    faqsTitle: "本页已解答",
    relatedTitle: "接着阅读",
    safetyTitle: "安全第一",
    safetyStop:
      "若闻到烧焦味、看到冒烟或火花，或插头过热，请立即停止使用并在配电箱断电。在技师检查之前，不要再次开机。",
    inspectionTitle: "需要现场检查",
    inspectionBody:
      "仅凭搜索无法确认实际故障。技术团队会到场确认；在他们与您联系之前，不会确认预约或到达时间。",
    understood: "识别为",
    ctaQuote: "索取报价",
    ctaWhatsApp: "通过 WhatsApp 发送资料",
    ctaContact: "联系团队",
    ctaPrices: "查看完整价目表",
    ctaTools: "打开计算器",
    ctaServices: "全部服务",
    photoHint: "发送机型、匹数，以及室内机与室外机的照片 —— 团队会在动工前以书面形式确认价格。",
    assistantTitle: "询问空调助手",
    assistantIntro:
      "用您自己的话继续追问。回答来自本站已发布的内容，助手会先了解情况再建议施工。",
    assistantPlaceholder: "继续提问，例如：为什么室内机晚上会滴水？",
    assistantSend: "提问",
    assistantReset: "重新开始",
    assistantDisclaimer:
      "仅为一般参考。实际故障由技术团队现场确认。价格在书面确认前均属公开价目表的估算。",
    assistantThinking: "正在查询本站…",
    followUpLabel: "您可以接着问",
    assistantError: "助手暂时无法回答。请使用搜索，或联系团队。",
    assistantEmpty: "可以询问保养、故障、价格、选型或品牌相关问题。",
    homeChipsLabel: "常见搜索",
    homeChips: ["不冷", "漏水", "化学清洗价格", "1.5匹 BTU", "加冷媒", "安装"],
    pageTitle: "搜索",
    pageDescription: "在 ALFAZAL AIR CARE 全站搜索空调服务、故障、价格、计算器与品牌指南。",
    pageH1: "查找空调问题的答案",
    pageLead:
      "一个搜索框覆盖服务、故障、价格、选型与品牌，支持中文、英文与马来文。每个结果都会打开真实页面。",
    backHome: "返回首页",
    searchAgain: "重新搜索",
  },
};

/** Popular queries, also used as chips on the hero and the results page. */
export const popularQueries: Record<Locale, string[]> = {
  en: [
    "aircon not cold",
    "water leaking from indoor unit",
    "chemical wash price",
    "1.5 HP BTU",
    "gas top-up price",
    "aircon bising",
    "cuci kimia harga",
    "空调不冷",
  ],
  ms: [
    "aircond tidak sejuk",
    "bocor air",
    "harga cuci kimia",
    "1.5 HP berapa BTU",
    "harga tambah gas",
    "aircon bising",
    "servis aircond berapa",
    "空调不冷",
  ],
  zh: [
    "空调不冷",
    "室内机漏水",
    "化学清洗价格",
    "1.5匹 多少 BTU",
    "加冷媒价格",
    "空调噪音",
    "aircon not cold",
    "清洗费用",
  ],
};

export const kindLabels: Record<Locale, Record<DocKind, string>> = {
  en: {
    service: "Service",
    problem: "Problem",
    brand: "Brand",
    post: "Guide",
    faq: "FAQ",
    price: "Price",
    tool: "Calculator",
    area: "Area",
    page: "Page",
  },
  ms: {
    service: "Servis",
    problem: "Masalah",
    brand: "Jenama",
    post: "Panduan",
    faq: "Soalan lazim",
    price: "Harga",
    tool: "Kalkulator",
    area: "Kawasan",
    page: "Halaman",
  },
  zh: {
    service: "服务",
    problem: "故障",
    brand: "品牌",
    post: "指南",
    faq: "常见问题",
    price: "价格",
    tool: "计算器",
    area: "地区",
    page: "页面",
  },
};

/** Human labels for the concepts a query was understood as. */
export const conceptLabels: Record<Locale, Record<string, string>> = {
  en: {
    "not-cooling": "not cooling",
    "water-leaking": "water leaking",
    noise: "noise",
    smell: "smell",
    "no-power": "not switching on",
    compressor: "compressor",
    freezing: "freezing",
    "weak-airflow": "weak airflow",
    pcb: "control board",
    remote: "remote",
    "switching-off": "switching off",
    tripping: "electrical tripping",
    "error-code": "error code",
    "electricity-bill": "electricity use",
    installation: "installation",
    servicing: "servicing",
    "chemical-wash": "chemical wash",
    "chemical-overhaul": "overhaul",
    "gas-topup": "gas top-up",
    repair: "repair",
    dismantle: "dismantle or relocate",
    commercial: "commercial",
    residential: "residential",
    btu: "BTU",
    hp: "horsepower",
    sizing: "sizing",
    inverter: "inverter",
    efficiency: "efficiency",
    temperature: "temperature",
    filter: "filter",
    "maintenance-guide": "maintenance interval",
    price: "price",
    quote: "quotation",
    booking: "booking",
    contact: "contact",
    brand: "brand",
    tool: "calculator",
    problem: "problem",
    service: "service",
  },
  ms: {
    "not-cooling": "tidak sejuk",
    "water-leaking": "bocor air",
    noise: "bising",
    smell: "bau",
    "no-power": "tidak hidup",
    compressor: "kompressor",
    freezing: "berais",
    "weak-airflow": "angin lemah",
    pcb: "papan litar",
    remote: "alat kawalan",
    "switching-off": "terpadam sendiri",
    tripping: "trip elektrik",
    "error-code": "kod ralat",
    "electricity-bill": "penggunaan elektrik",
    installation: "pemasangan",
    servicing: "servis",
    "chemical-wash": "cuci kimia",
    "chemical-overhaul": "overhaul",
    "gas-topup": "tambah gas",
    repair: "pembaikan",
    dismantle: "tanggalkan atau alih",
    commercial: "komersial",
    residential: "kediaman",
    btu: "BTU",
    hp: "kuasa kuda",
    sizing: "saiz",
    inverter: "inverter",
    efficiency: "kecekapan",
    temperature: "suhu",
    filter: "penapis",
    "maintenance-guide": "jadual penyelenggaraan",
    price: "harga",
    quote: "sebut harga",
    booking: "tempahan",
    contact: "hubungan",
    brand: "jenama",
    tool: "kalkulator",
    problem: "masalah",
    service: "servis",
  },
  zh: {
    "not-cooling": "不冷",
    "water-leaking": "漏水",
    noise: "噪音",
    smell: "异味",
    "no-power": "无法开机",
    compressor: "压缩机",
    freezing: "结冰",
    "weak-airflow": "风弱",
    pcb: "电路板",
    remote: "遥控器",
    "switching-off": "自动关机",
    tripping: "跳电",
    "error-code": "故障码",
    "electricity-bill": "用电量",
    installation: "安装",
    servicing: "保养",
    "chemical-wash": "化学清洗",
    "chemical-overhaul": "大修",
    "gas-topup": "加冷媒",
    repair: "维修",
    dismantle: "拆机或移机",
    commercial: "商业",
    residential: "住宅",
    btu: "BTU",
    hp: "匹数",
    sizing: "选型",
    inverter: "变频",
    efficiency: "能效",
    temperature: "温度",
    filter: "滤网",
    "maintenance-guide": "保养周期",
    price: "价格",
    quote: "报价",
    booking: "预约",
    contact: "联系",
    brand: "品牌",
    tool: "计算器",
    problem: "故障",
    service: "服务",
  },
};

/** `/search` in every locale — not a `routes` key, so it is written out once. */
export function searchPath(locale: Locale): string {
  return locale === "en" ? "/search" : `/${locale}/search`;
}

export function searchHref(locale: Locale, query: string): string {
  const trimmed = query.trim();
  return trimmed ? `${searchPath(locale)}?q=${encodeURIComponent(trimmed)}` : searchPath(locale);
}
