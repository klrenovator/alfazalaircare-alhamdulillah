import type { Localized } from "@/lib/content/types";

/**
 * The single registry of every tool on the site.
 *
 * Adding a calculator means: (1) add an entry here, (2) add its component to
 * `components/tools/registry.tsx`, (3) add its long-form copy to
 * `lib/content/tools.ts`, (4) run the audit. The directory page, the sitemap,
 * the breadcrumbs, the hreflang alternates, the related-tool links and the
 * inventory doc all read from this file — no page needs editing.
 *
 * `status: "planned"` entries are documented but never rendered: shipping a
 * "coming soon" card is a promise the site cannot keep, so the public
 * directory lists live tools only.
 */

export type ToolCategoryKey =
  | "capacity"
  | "energy"
  | "installation"
  | "servicing"
  | "converters"
  | "diagnostics"
  | "inverter"
  | "planning";

export type ToolIcon =
  | "ruler"
  | "gauge"
  | "bolt"
  | "piggy"
  | "wrench"
  | "sparkles"
  | "swap"
  | "stethoscope"
  | "layers"
  | "calculator";

export interface ToolDef {
  /** URL slug — identical in every locale; only the locale prefix changes. */
  slug: string;
  category: ToolCategoryKey;
  status: "live" | "planned";
  icon: ToolIcon;
  title: Localized;
  /** Card description, one sentence. */
  short: Localized;
  /** The benefit line on the card. */
  benefit: Localized;
  metaTitle: Localized;
  metaDescription: Localized;
  /** Related tool slugs, used for the "related tools" block. */
  related: string[];
  /** Related service route keys, used for the "related services" block. */
  services: string[];
}

export const toolCategories: { key: ToolCategoryKey; name: Localized; blurb: Localized }[] = [
  {
    key: "capacity",
    name: { en: "Aircon BTU & HP calculators", ms: "Kalkulator BTU & HP", zh: "BTU 与匹数计算器" },
    blurb: {
      en: "Work out the cooling capacity a room actually needs before you buy a unit.",
      ms: "Tentukan kapasiti penyejukan yang benar-benar diperlukan sebelum membeli unit.",
      zh: "先算清房间真正需要的制冷量，再决定买哪一台。",
    },
  },
  {
    key: "energy",
    name: { en: "Electricity & energy calculators", ms: "Kalkulator elektrik & tenaga", zh: "电费与能耗计算器" },
    blurb: {
      en: "Estimate what your air-conditioner costs to run, month by month.",
      ms: "Anggarkan kos menjalankan penghawa dingin bulan demi bulan.",
      zh: "按月估算空调的实际用电开销。",
    },
  },
  {
    key: "installation",
    name: { en: "Installation estimators", ms: "Penganggar pemasangan", zh: "安装费用估算" },
    blurb: {
      en: "See the verified labour price for your unit type before booking.",
      ms: "Lihat harga buruh yang disahkan untuk jenis unit anda sebelum menempah.",
      zh: "预约前先看清按机型核实的安装工费。",
    },
  },
  {
    key: "servicing",
    name: { en: "Servicing & maintenance estimators", ms: "Penganggar servis & penyelenggaraan", zh: "保养与维修估算" },
    blurb: {
      en: "Price a service, chemical wash or overhaul from the published rate card.",
      ms: "Harga servis, cuci kimia atau overhaul daripada senarai harga rasmi.",
      zh: "依公开价目表计算保养、化学清洗或大修费用。",
    },
  },
  {
    key: "converters",
    name: { en: "Unit converters", ms: "Penukar unit", zh: "单位换算" },
    blurb: {
      en: "Convert BTU, HP, area, temperature, airflow and power without a spreadsheet.",
      ms: "Tukar BTU, HP, luas, suhu, aliran udara dan kuasa tanpa hamparan.",
      zh: "BTU、匹数、面积、温度、风量与功率的即时换算。",
    },
  },
  {
    key: "diagnostics",
    name: { en: "Troubleshooting & assessment", ms: "Penyelesaian masalah & penilaian", zh: "故障排查与评估" },
    blurb: {
      en: "Describe the symptom, answer a few questions, get a safe next step.",
      ms: "Terangkan simptom, jawab beberapa soalan, dapatkan langkah selamat.",
      zh: "描述症状、回答几个问题，得到安全的下一步。",
    },
  },
  {
    key: "inverter",
    name: { en: "Inverter & savings tools", ms: "Alat inverter & penjimatan", zh: "变频与省电工具" },
    blurb: {
      en: "Compare inverter and non-inverter running costs with your own numbers.",
      ms: "Bandingkan kos operasi inverter dan bukan inverter dengan angka anda.",
      zh: "用您自己的数据比较变频与定频的运行成本。",
    },
  },
  {
    key: "planning",
    name: { en: "Multi-room planning", ms: "Perancangan berbilang bilik", zh: "多房间规划" },
    blurb: {
      en: "Plan several rooms at once instead of guessing room by room.",
      ms: "Rancang beberapa bilik sekali gus daripada meneka satu demi satu.",
      zh: "一次规划多个房间，不必逐间猜。",
    },
  },
];

export const tools: ToolDef[] = [
  {
    slug: "aircon-btu-calculator",
    category: "capacity",
    status: "live",
    icon: "ruler",
    title: {
      en: "Aircon BTU Calculator",
      ms: "Kalkulator BTU Aircond",
      zh: "空调 BTU 计算器",
    },
    short: {
      en: "Room size, sun, occupants and equipment turned into a required BTU/hr figure.",
      ms: "Saiz bilik, matahari, penghuni dan peralatan ditukar kepada keperluan BTU/jam.",
      zh: "把面积、日照、人数与设备换算成所需的 BTU/小时。",
    },
    benefit: {
      en: "Stops you buying a unit that is too small to cool the room, or too big to dehumidify it.",
      ms: "Elak membeli unit terlalu kecil untuk menyejukkan bilik, atau terlalu besar sehingga lembap.",
      zh: "避免买到太小不够冷、或太大反而除湿不良的机器。",
    },
    metaTitle: {
      en: "Aircon BTU Calculator Malaysia",
      ms: "Kalkulator BTU Aircond Malaysia",
      zh: "马来西亚空调 BTU 计算器（按房间面积）",
    },
    metaDescription: {
      en: "Free BTU calculator for Malaysian rooms: enter length, width, sun exposure and occupants to get the cooling load, recommended BTU/hr and horsepower.",
      ms: "Kalkulator BTU percuma untuk bilik di Malaysia: masukkan panjang, lebar, pendedahan matahari dan penghuni untuk beban penyejukan, BTU/jam dan kuasa kuda.",
      zh: "免费 BTU 计算器：输入房间长宽、净高、日照方向与人数，得出制冷负荷、建议 BTU/小时与对应匹数，并附安装提示。",
    },
    related: ["aircon-hp-calculator", "aircon-electricity-cost-calculator", "aircon-installation-cost-estimator", "multi-room-aircon-planner"],
    services: ["installation", "servicing"],
  },
  {
    slug: "aircon-hp-calculator",
    category: "capacity",
    status: "live",
    icon: "gauge",
    title: {
      en: "Aircon HP Calculator",
      ms: "Kalkulator HP Aircond",
      zh: "空调匹数计算器",
    },
    short: {
      en: "How many horsepower a room needs, using the capacity ladder Malaysian units are sold on.",
      ms: "Berapa kuasa kuda diperlukan bilik, mengikut tangga kapasiti unit di Malaysia.",
      zh: "按马来西亚在售机型的容量阶梯，算出房间需要多少匹。",
    },
    benefit: {
      en: "Converts your room into the 1.0, 1.5, 2.0, 2.5 HP labels you see on shop price tags.",
      ms: "Menukar bilik anda kepada label 1.0, 1.5, 2.0, 2.5 HP yang tertera pada harga kedai.",
      zh: "把房间条件换成店里标价牌上的 1.0、1.5、2.0、2.5 匹。",
    },
    metaTitle: {
      en: "Aircon HP Calculator Malaysia",
      ms: "Kalkulator HP Aircond Malaysia",
      zh: "马来西亚空调匹数计算器 — 需要多少匹？",
    },
    metaDescription: {
      en: "Calculate the aircon horsepower a room needs in Malaysia. Enter the room size and conditions to get the recommended HP and the matching BTU capacity.",
      ms: "Kira kuasa kuda aircond yang diperlukan untuk bilik di Malaysia. Masukkan saiz bilik dan keadaan untuk HP disyorkan serta kapasiti BTU.",
      zh: "免费匹数计算器：输入房间面积、净高与使用条件，得出马来西亚常用的空调匹数、对应 BTU 容量与安装建议。",
    },
    related: ["aircon-btu-calculator", "aircon-electricity-cost-calculator", "aircon-installation-cost-estimator", "multi-room-aircon-planner"],
    services: ["installation", "residential"],
  },
  {
    slug: "aircon-electricity-cost-calculator",
    category: "energy",
    status: "live",
    icon: "bolt",
    title: {
      en: "Aircon Electricity Cost Calculator",
      ms: "Kalkulator Kos Elektrik Aircond",
      zh: "空调电费计算器",
    },
    short: {
      en: "Rated kW, hours, days and your own tariff, converted into RM per day, month and year.",
      ms: "kW, jam, hari dan tarif anda sendiri, ditukar kepada RM sehari, sebulan dan setahun.",
      zh: "以额定功率、使用时长与自填电价，换算每天、每月、每年电费。",
    },
    benefit: {
      en: "Shows what one hour of cooling actually costs before the bill arrives.",
      ms: "Tunjukkan kos sebenar sejam penyejukan sebelum bil sampai.",
      zh: "在电费单来之前，先看清一小时到底花多少钱。",
    },
    metaTitle: {
      en: "Aircon Electricity Cost Calculator",
      ms: "Kalkulator Kos Elektrik Aircond",
      zh: "马来西亚空调电费计算器（每月 RM）",
    },
    metaDescription: {
      en: "Estimate aircon running cost in Malaysia: enter kW, hours and tariff to get RM per day, month and year, with editable TNB tariff assumptions.",
      ms: "Anggarkan kos aircond di Malaysia: masukkan kW, jam dan tarif untuk RM sehari, sebulan dan setahun, dengan andaian tarif TNB yang boleh diubah.",
      zh: "估算马来西亚空调运行成本：输入功率、时长与电价，得出每日、每月、每年 RM 开销，电价假设可自行调整。",
    },
    related: ["inverter-savings-calculator", "aircon-hp-calculator", "aircon-servicing-cost-estimator"],
    services: ["residential", "commercial", "maintenance"],
  },
  {
    slug: "inverter-savings-calculator",
    category: "inverter",
    status: "live",
    icon: "piggy",
    title: {
      en: "Inverter vs Non-Inverter Savings Calculator",
      ms: "Kalkulator Penjimatan Inverter vs Bukan Inverter",
      zh: "变频与定频省电计算器",
    },
    short: {
      en: "Monthly saving, annual saving and payback months for an inverter upgrade.",
      ms: "Penjimatan bulanan, tahunan dan tempoh pulang modal untuk naik taraf inverter.",
      zh: "变频升级的每月省下多少、一年省多少、几个月回本。",
    },
    benefit: {
      en: "Turns a showroom claim into a payback figure based on your own usage.",
      ms: "Menukar dakwaan bilik pameran kepada angka pulang modal berdasarkan penggunaan anda.",
      zh: "把展厅里的说法，换成以您用电量计算的回本周期。",
    },
    metaTitle: {
      en: "Inverter Aircon Savings Calculator",
      ms: "Kalkulator Penjimatan Inverter Aircond",
      zh: "马来西亚变频空调省电计算器",
    },
    metaDescription: {
      en: "Compare inverter and non-inverter aircon running costs in Malaysia, and see how many months the price difference takes to pay back.",
      ms: "Bandingkan kos operasi aircond inverter dan bukan inverter di Malaysia, dan lihat berapa bulan perbezaan harga pulang modal.",
      zh: "比较变频与定频空调的运行成本：输入功率、每天时长与电价，自行调整省电假设，算出差价几个月能回本。",
    },
    related: ["aircon-electricity-cost-calculator", "aircon-hp-calculator", "aircon-repair-vs-replacement"],
    services: ["installation", "residential"],
  },
  {
    slug: "aircon-installation-cost-estimator",
    category: "installation",
    status: "live",
    icon: "wrench",
    title: {
      en: "Aircon Installation Cost Estimator",
      ms: "Penganggar Kos Pemasangan Aircond",
      zh: "空调安装费用估算器",
    },
    short: {
      en: "Verified installation labour for your unit type and horsepower, plus what is quoted on site.",
      ms: "Harga buruh pemasangan yang disahkan untuk jenis dan kuasa unit anda, serta apa yang disebut di tapak.",
      zh: "按机型与匹数给出的核实安装工费，并说明哪些项目须现场报价。",
    },
    benefit: {
      en: "Shows the real labour price and names the extras before the technician arrives.",
      ms: "Tunjukkan harga buruh sebenar dan senaraikan caj tambahan sebelum juruteknik tiba.",
      zh: "在技师上门前，先看清真实工费与另外计费的项目。",
    },
    metaTitle: {
      en: "Aircon Installation Cost Estimator",
      ms: "Penganggar Kos Pasang Aircond",
      zh: "马来西亚空调安装费用估算",
    },
    metaDescription: {
      en: "Estimate aircon installation labour in Kuala Lumpur and Selangor from the published price list, by unit type and horsepower, plus work quoted on site.",
      ms: "Anggarkan buruh pemasangan aircond di KL dan Selangor daripada senarai harga rasmi, mengikut jenis unit dan kuasa kuda, serta kerja yang disebut di tapak.",
      zh: "按已公开价目表估算吉隆坡与雪兰莪的空调安装工费，并列出打墙、加长铜管等必须在现场勘查后才报价的工程。",
    },
    related: ["aircon-servicing-cost-estimator", "aircon-btu-calculator", "aircon-repair-vs-replacement"],
    services: ["installation", "residential", "commercial"],
  },
  {
    slug: "aircon-servicing-cost-estimator",
    category: "servicing",
    status: "live",
    icon: "sparkles",
    title: {
      en: "Aircon Servicing Cost Estimator",
      ms: "Penganggar Kos Servis Aircond",
      zh: "空调保养费用估算器",
    },
    short: {
      en: "Routine service, chemical wash or overhaul priced per unit from the published rate card.",
      ms: "Servis rutin, cuci kimia atau overhaul mengikut harga seunit daripada senarai harga rasmi.",
      zh: "依公开价目表，按台计算常规保养、化学清洗或大修的价格。",
    },
    benefit: {
      en: "Multi-unit totals without arithmetic, and no surprise line items.",
      ms: "Jumlah berbilang unit tanpa kira-kira, dan tiada caj mengejut.",
      zh: "多台合计不用自己算，也不会冒出意外收费。",
    },
    metaTitle: {
      en: "Aircon Servicing Cost Estimator Malaysia",
      ms: "Penganggar Kos Servis Aircond Malaysia",
      zh: "马来西亚空调保养费用估算",
    },
    metaDescription: {
      en: "Work out aircon service, chemical wash and chemical overhaul costs in Malaysia by unit type, horsepower and quantity, using the published per-unit price table.",
      ms: "Kira kos servis, cuci kimia dan overhaul aircond di Malaysia mengikut jenis unit, kuasa kuda dan kuantiti, menggunakan jadual harga seunit yang diterbitkan.",
      zh: "按机型、匹数与数量估算马来西亚的空调保养、化学清洗与化学大修费用，价格全部取自公开的每台价目表。",
    },
    related: ["aircon-installation-cost-estimator", "aircon-repair-vs-replacement", "aircon-electricity-cost-calculator", "multi-room-aircon-planner"],
    services: ["servicing", "chemicalWash", "chemicalOverhaul"],
  },
  {
    slug: "aircon-repair-vs-replacement",
    category: "diagnostics",
    status: "live",
    icon: "swap",
    title: {
      en: "Aircon Repair vs Replacement Calculator",
      ms: "Kalkulator Baiki vs Ganti Aircond",
      zh: "空调维修或更换计算器",
    },
    short: {
      en: "Repair cost per year of remaining life, against a new unit's cost and running saving.",
      ms: "Kos baiki setahun hayat baki, berbanding kos unit baharu dan penjimatan operasi.",
      zh: "把维修费摊到剩余寿命，再与新机成本及省下的电费对比。",
    },
    benefit: {
      en: "A written reason to repair — or to stop spending on a unit that is finished.",
      ms: "Sebab bertulis untuk membaiki — atau berhenti membelanjakan wang pada unit yang sudah tamat.",
      zh: "给出继续修、还是别再投钱的书面依据。",
    },
    metaTitle: {
      en: "Aircon Repair or Replace Calculator",
      ms: "Kalkulator Baiki atau Ganti Aircond",
      zh: "马来西亚空调维修还是更换计算器",
    },
    metaDescription: {
      en: "Decide whether to repair or replace an aircon unit: compare repair cost per remaining year with a new unit's installed price and running-cost saving.",
      ms: "Tentukan sama ada membaiki atau mengganti unit aircond di Malaysia: bandingkan kos baiki setahun hayat baki dengan harga unit baharu dan penjimatan kos operasi.",
      zh: "判断马来西亚的空调该修还是该换：把维修费按剩余年限摊分，再与新机安装价、每月节省的电费一起对比。",
    },
    related: ["aircon-servicing-cost-estimator", "aircon-troubleshooting-assistant", "inverter-savings-calculator", "aircon-gas-top-up-estimator"],
    services: ["repair", "installation"],
  },
  {
    slug: "aircon-troubleshooting-assistant",
    category: "diagnostics",
    status: "live",
    icon: "stethoscope",
    title: {
      en: "Aircon Troubleshooting Assistant",
      ms: "Pembantu Penyelesaian Masalah Aircond",
      zh: "空调故障排查助手",
    },
    short: {
      en: "Pick the symptom, answer two questions, get causes, safe checks and the right next step.",
      ms: "Pilih simptom, jawab dua soalan, dapatkan punca, semakan selamat dan langkah seterusnya.",
      zh: "选择症状、回答两个问题，得到可能原因、安全自检与正确下一步。",
    },
    benefit: {
      en: "Separates a blocked filter from a gas leak before anyone opens a toolbox.",
      ms: "Bezakan penapis tersumbat daripada kebocoran gas sebelum kotak alat dibuka.",
      zh: "在开工具箱之前，先分清洗网堵塞还是冷媒泄漏。",
    },
    metaTitle: {
      en: "Aircon Troubleshooting Assistant",
      ms: "Pembantu Masalah Aircond",
      zh: "马来西亚空调故障自查助手",
    },
    metaDescription: {
      en: "Interactive aircon troubleshooting for Malaysian homes: not cooling, leaking, noisy or not starting — likely causes, safe checks and when to call a technician.",
      ms: "Penyelesaian masalah aircond interaktif: tidak sejuk, bocor, bising, berbau atau tidak hidup — punca, semakan selamat dan bila perlu panggil juruteknik.",
      zh: "面向马来西亚家庭的空调自查：不冷、漏水、噪音、异味或无法开机 —— 可能原因、安全自检与何时该叫技师。",
    },
    related: ["aircon-repair-vs-replacement", "aircon-servicing-cost-estimator", "aircon-hp-calculator", "aircon-gas-top-up-estimator"],
    services: ["repair", "servicing"],
  },

  {
    slug: "aircon-gas-top-up-estimator",
    category: "diagnostics",
    status: "live",
    icon: "gauge",
    title: {
      en: "Aircon Gas Top-Up Estimator",
      ms: "Penganggar Tambah Gas Aircond",
      zh: "空调加冷媒费用估算",
    },
    short: {
      en: "Priced by PSI of pressure added, for R22, R32 and R410A, at the published per-PSI rate.",
      ms: "Dihargakan mengikut PSI tekanan yang ditambah, bagi R22, R32 dan R410A, pada kadar rasmi setiap PSI.",
      zh: "按补充的 PSI 计价，涵盖 R22、R32 与 R410A，采用公开的每 PSI 费率。",
    },
    benefit: {
      en: "Stops the two failures that cost people twice: gas added without a leak test, and a quote that never says how many PSI are being paid for.",
      ms: "Elak dua kegagalan yang membuat orang membayar dua kali: gas ditambah tanpa ujian kebocoran, dan sebut harga yang tidak menyatakan berapa PSI dibayar.",
      zh: "避免两个让人花两次钱的坑：不测漏就加冷媒，以及报价里从不说清付的是多少 PSI。",
    },
    metaTitle: {
      en: "Aircon Gas Top-Up Cost Calculator (R22, R32, R410A)",
      ms: "Kalkulator Kos Tambah Gas Aircond (R22, R32, R410A)",
      zh: "空调加冷媒费用计算器（R22 / R32 / R410A）",
    },
    metaDescription: {
      en: "Work out what an aircon gas top-up costs in Malaysia: choose R22, R32 or R410A, set the PSI added and the number of units, and see the published per-PSI rate. Why a top-up without a leak test is money spent twice.",
      ms: "Kira kos tambah gas aircond di Malaysia: pilih R22, R32 atau R410A, tetapkan PSI yang ditambah dan bilangan unit, dan lihat kadar rasmi setiap PSI. Mengapa tambah gas tanpa ujian kebocoran ialah wang dibelanjakan dua kali.",
      zh: "计算马来西亚空调加冷媒的费用：选 R22、R32 或 R410A，填入补充的 PSI 与台数，查看公开的每 PSI 费率，并说明为何不测漏就加冷媒等于花两次钱。",
    },
    related: ["aircon-troubleshooting-assistant", "aircon-repair-vs-replacement", "aircon-servicing-cost-estimator"],
    services: ["repair", "troubleshooting"],
  },

  /* ── Planned (documented, not rendered) ───────────────────────────────── */
  {
    slug: "btu-to-hp-converter",
    category: "converters",
    status: "planned",
    icon: "calculator",
    title: { en: "BTU to HP Converter", ms: "Penukar BTU ke HP", zh: "BTU 转匹数换算器" },
    short: {
      en: "Convert a rated BTU/hr figure into nominal horsepower and back.",
      ms: "Tukar angka BTU/jam kepada kuasa kuda nominal dan sebaliknya.",
      zh: "把 BTU/小时换算成名义匹数，或反向换算。",
    },
    benefit: {
      en: "Matches a shop listing to the HP label used in Malaysia.",
      ms: "Padankan senarai kedai dengan label HP yang digunakan di Malaysia.",
      zh: "把商品规格对上马来西亚使用的匹数标签。",
    },
    metaTitle: { en: "BTU to HP Converter Malaysia", ms: "Penukar BTU ke HP Malaysia", zh: "BTU 转匹数换算（马来西亚）" },
    metaDescription: {
      en: "Convert aircon BTU/hr to horsepower and horsepower to BTU/hr using the Malaysian capacity ladder.",
      ms: "Tukar BTU/jam aircond kepada kuasa kuda dan sebaliknya menggunakan tangga kapasiti Malaysia.",
      zh: "依马来西亚容量阶梯，在 BTU/小时与匹数之间互相换算，涵盖 1.0、1.5、2.0 与 2.5 匹常见机型。",
    },
    related: ["aircon-btu-calculator", "aircon-hp-calculator", "aircon-gas-top-up-estimator"],
    services: ["installation"],
  },
  {
    slug: "aircon-unit-converter",
    category: "converters",
    status: "planned",
    icon: "swap",
    title: { en: "Aircon Unit Converter", ms: "Penukar Unit Aircond", zh: "空调单位换算器" },
    short: {
      en: "Area, temperature, power and airflow conversions on one page.",
      ms: "Penukaran luas, suhu, kuasa dan aliran udara dalam satu halaman.",
      zh: "面积、温度、功率与风量换算，集中在一页。",
    },
    benefit: {
      en: "One page instead of five bookmarks when comparing specs.",
      ms: "Satu halaman daripada lima penanda buku ketika membandingkan spesifikasi.",
      zh: "比较规格时，不必再收藏五个网页。",
    },
    metaTitle: { en: "Aircon Unit Converter (Area, °C, kW, Airflow)", ms: "Penukar Unit Aircond (Luas, °C, kW, Aliran)", zh: "空调单位换算（面积、温度、功率、风量）" },
    metaDescription: {
      en: "Convert square feet to square metres, Celsius to Fahrenheit, kW to BTU/hr and CFM to m³/h for aircon work in Malaysia.",
      ms: "Tukar kaki persegi ke meter persegi, Celsius ke Fahrenheit, kW ke BTU/jam dan CFM ke m³/j untuk kerja aircond di Malaysia.",
      zh: "换算平方英尺与平方米、摄氏与华氏、kW 与 BTU/小时、CFM 与 m³/h，并列出空调工程常用参考值。",
    },
    related: ["aircon-btu-calculator"],
    services: ["installation"],
  },
  {
    slug: "multi-room-aircon-planner",
    category: "planning",
    status: "live",
    icon: "layers",
    title: { en: "Multi-Room Aircon Planner", ms: "Perancang Aircond Berbilang Bilik", zh: "多房间空调规划器" },
    short: {
      en: "Size and price several rooms in one pass, with a combined total.",
      ms: "Saiz dan harga beberapa bilik sekali gus, dengan jumlah gabungan.",
      zh: "一次为多个房间定容量并估价，得出合计。",
    },
    benefit: {
      en: "Plans a whole house instead of guessing one room at a time.",
      ms: "Rancang seluruh rumah daripada meneka satu bilik demi satu.",
      zh: "一次规划整间屋子，不必逐间猜。",
    },
    metaTitle: { en: "Multi-Room Aircon Planner Malaysia", ms: "Perancang Aircond Berbilang Bilik Malaysia", zh: "多房间空调规划（马来西亚）" },
    metaDescription: {
      en: "Plan aircon capacity and installation cost for several rooms at once, with per-room BTU and a combined estimate.",
      ms: "Rancang kapasiti dan kos pemasangan aircond untuk beberapa bilik sekali gus, dengan BTU setiap bilik dan anggaran gabungan.",
      zh: "一次规划多个房间的空调容量与安装费用，含每间所需的 BTU、匹数、机型选择与合计估算。",
    },
    related: ["aircon-btu-calculator", "aircon-installation-cost-estimator"],
    services: ["installation", "commercial"],
  },
];

/** Live tools only — what the public directory renders. */
export const liveTools = tools.filter((tool) => tool.status === "live");

export const toolBySlug = (slug: string) => tools.find((tool) => tool.slug === slug);

/** URL for a tool page, e.g. `/tools/aircon-btu-calculator` or `/ms/tools/…`. */
export function toolHref(locale: "en" | "ms" | "zh", slug: string): string {
  return locale === "en" ? `/tools/${slug}` : `/${locale}/tools/${slug}`;
}

/** URL for the directory hub. */
export function toolsHubHref(locale: "en" | "ms" | "zh"): string {
  return locale === "en" ? "/aircon-calculators" : `/${locale}/aircon-calculators`;
}

export function toolsByCategory(category: ToolCategoryKey): ToolDef[] {
  return liveTools.filter((tool) => tool.category === category);
}
