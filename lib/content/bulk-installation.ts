import type { Faq } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n/config";
import type { RouteKey } from "@/lib/i18n/routes";
import { installationRates, installationTiers } from "@/lib/pricing/installation";

/**
 * Bulk installation, per equipment system.
 *
 * The site published bulk servicing but not bulk installation: the rates were on
 * the pricing page and the per-HP pages, and nowhere did a page say "five or more
 * units, 5–25% off the installation charge". Three pages close that gap — a hub
 * for both systems, and one page per system so a building can link to the one it
 * is buying.
 *
 * Every figure is read from `lib/pricing/installation.json` or the owner price
 * list; the copy below only describes them.
 */

export type BulkInstallSystem = "both" | "wall" | "cassette";

export const bulkInstallMeta: Record<
  BulkInstallSystem,
  { route: RouteKey; systems: ("wall" | "cassette")[] }
> = {
  both: { route: "bulkInstallation", systems: ["wall", "cassette"] },
  wall: { route: "bulkInstallWall", systems: ["wall"] },
  cassette: { route: "bulkInstallCassette", systems: ["cassette"] },
};

export interface BulkInstallCopy {
  eyebrow: string;
  title: string;
  description: string;
  heroPrimary: string;
  heroSecondary: string;
  heroNote: string;
  heroFacts: string[];
  ratesTitle: string;
  ratesBody: string;
  ratesHead: { work: string; applies: string; price: string };
  ratesRows: { work: string; applies: string; price: string }[];
  ladderTitle: string;
  ladderBody: string;
  ladderHead: { units: string; discount: string; what: string };
  ladderRows: { units: string; discount: string }[];
  ladderApplied: string;
  exampleTitle: string;
  exampleLines: string[];
  inclusionsTitle: string;
  inclusionsBody: string;
  inclusions: string[];
  extrasTitle: string;
  extrasBody: string;
  notIncludedTitle: string;
  notIncluded: string[];
  estimatorTitle: string;
  estimatorBody: string;
  faqs: Faq[];
  relatedTitle: string;
}

const systemLabel: Record<"wall" | "cassette", Record<Locale, string>> = {
  wall: { en: "wall-mounted", ms: "unit dinding", zh: "壁挂机" },
  cassette: { en: "ceiling cassette", ms: "cassette siling", zh: "天花卡式机" },
};

function ratesFor(system: "wall" | "cassette") {
  return installationRates.filter((rate) => rate.type === system);
}

function ladderRows(locale: Locale, unitWord: string) {
  return installationTiers.map((tier) => ({
    units:
      tier.max === null
        ? `${tier.min}+ ${unitWord}`
        : tier.min === tier.max
          ? `${tier.min} ${unitWord}`
          : `${tier.min}–${tier.max} ${unitWord}`,
    discount:
      tier.discountPercent === 0
        ? locale === "en"
          ? "none"
          : locale === "ms"
            ? "tiada"
            : "无"
        : `${tier.discountPercent}%`,
  }));
}

export function bulkInstallCopy(
  key: BulkInstallSystem,
  locale: Locale,
): BulkInstallCopy {
  const systems = bulkInstallMeta[key].systems;
  const unitWord = locale === "en" ? "units" : locale === "ms" ? "unit" : "台";
  const bandRows = systems.flatMap((system) =>
    ratesFor(system).map((rate) => ({
      work:
        locale === "en"
          ? "New installation"
          : locale === "ms"
            ? "Pemasangan baharu"
            : "新安装",
      applies:
        systems.length > 1
          ? `${systemLabel[system][locale]} · ${rate.band}`
          : rate.band,
      price: `RM ${rate.price.toLocaleString("en-MY")}`,
    })),
  );

  const heroFacts =
    locale === "en"
      ? [
          "5% off from 5 units, 25% off from 100",
          "Wall and cassette units count together",
          "Installation charge only — materials stay at published rates",
          "Written quotation before any work",
        ]
      : locale === "ms"
        ? [
            "5% diskaun dari 5 unit, 25% dari 100 unit",
            "Unit dinding dan cassette dikira bersama",
            "Caj pemasangan sahaja — bahan kekal pada kadar diterbitkan",
            "Sebut harga bertulis sebelum kerja bermula",
          ]
        : [
            "5 台起 5%，100 台起 25%",
            "壁挂机与天花机合并计算台数",
            "只打在安装费 —— 材料按公布价",
            "动工前先出书面报价",
          ];

  const titles: Record<BulkInstallSystem, Record<Locale, string>> = {
    both: {
      en: "Bulk air-cond installation: wall-mounted and ceiling cassette",
      ms: "Pemasangan aircond pukal: unit dinding dan cassette siling",
      zh: "批量安装空调：壁挂机与天花卡式机",
    },
    wall: {
      en: "Bulk wall-mounted air-cond installation",
      ms: "Pemasangan pukal aircond unit dinding",
      zh: "壁挂式空调批量安装",
    },
    cassette: {
      en: "Bulk ceiling cassette air-cond installation",
      ms: "Pemasangan pukal aircond cassette siling",
      zh: "天花卡式空调批量安装",
    },
  };

  const descriptions: Record<BulkInstallSystem, Record<Locale, string>> = {
    both: {
      en: "Five or more units and the installation charge drops 5%, twenty drops 15%, a hundred drops 25%. Approved rates for both systems, what the charge includes, and what is added at published rates.",
      ms: "Lima unit atau lebih dan caj pemasangan turun 5%, dua puluh turun 15%, seratus turun 25%. Kadar diluluskan untuk kedua-dua sistem, apa yang termasuk, dan apa yang ditambah pada kadar diterbitkan.",
      zh: "五台起安装费减 5%，二十台减 15%，一百台减 25%，折扣只打在安装费上。这一页给出壁挂机与天花机的核准价、每台包含的铜管与排水配额，以及超出后每尺加收多少。",
    },
    wall: {
      en: "Wall-mounted installation from RM 360 a unit, less 5–25% by quantity. What the charge covers, where the allowances stop and what extra copper actually costs.",
      ms: "Pemasangan unit dinding dari RM 360 seunit, kurang 5–25% mengikut kuantiti. Apa yang diliputi, di mana elaun berhenti dan berapa kos tembaga tambahan.",
      zh: "壁挂机安装每台 RM 360 起，按数量再减 5–25%。这一页写清费用包含什么、每台 7 尺铜管与电线、10 尺排水管与保温从哪里算起，超出后每尺加收多少，以及哪些项目永远不在安装费之内。",
    },
    cassette: {
      en: "Ceiling cassette installation RM 390 to RM 650 a unit, less 5–25% by quantity. Panel work, drain and commissioning included; everything else at published rates.",
      ms: "Pemasangan cassette siling RM 390 hingga RM 650 seunit, kurang 5–25% mengikut kuantiti. Kerja panel, saliran dan pentauliahan termasuk; selebihnya pada kadar diterbitkan.",
      zh: "天花机安装每台 RM 390 至 RM 650，按数量再减 5–25%。面板作业、排水与调试包含在内，其余材料按公布价另计。这一页列出每一档的固定价、整体计算示例，以及超出配额后的每尺收费。",
    },
  };

  const ladder = ladderRows(locale, unitWord);

  return {
    eyebrow:
      locale === "en"
        ? "Bulk installation · 5+ units"
        : locale === "ms"
          ? "Pemasangan pukal · 5+ unit"
          : "批量安装 · 5 台起",
    title: titles[key][locale],
    description: descriptions[key][locale],
    heroPrimary:
      locale === "en"
        ? "Get a written installation quotation"
        : locale === "ms"
          ? "Dapatkan sebut harga pemasangan bertulis"
          : "获取书面安装报价",
    heroSecondary:
      locale === "en"
        ? "Open the estimator"
        : locale === "ms"
          ? "Buka penganggar"
          : "打开估算器",
    heroNote:
      locale === "en"
        ? "Tell us the unit count, the types and the site. The matching rows are confirmed in writing before any work starts."
        : locale === "ms"
          ? "Beritahu bilangan unit, jenis dan tapak. Baris yang sepadan disahkan secara bertulis sebelum kerja bermula."
          : "告诉我们台数、机型与现场。相符的价格行会在动工前以书面确认。",
    heroFacts,
    ratesTitle:
      locale === "en"
        ? "Approved installation rates"
        : locale === "ms"
          ? "Kadar pemasangan yang diluluskan"
          : "核准安装价",
    ratesBody:
      locale === "en"
        ? "Per unit, standard installation. The quantity percentage is applied to these charges and to nothing else."
        : locale === "ms"
          ? "Seunit, pemasangan standard. Peratusan kuantiti dikenakan pada caj ini dan bukan yang lain."
          : "每台标准安装。数量折扣只打在这些费用上，不打别处。",
    ratesHead: {
      work: locale === "en" ? "Work" : locale === "ms" ? "Kerja" : "工作",
      applies: locale === "en" ? "Applies to" : locale === "ms" ? "Untuk" : "适用",
      price: locale === "en" ? "Price" : locale === "ms" ? "Harga" : "价格",
    },
    ratesRows: bandRows,
    ladderTitle:
      locale === "en"
        ? "The quantity ladder"
        : locale === "ms"
          ? "Tangga kuantiti"
          : "数量阶梯",
    ladderBody:
      locale === "en"
        ? "The tier is set by the combined number of units in the job, because one mobilisation serves the whole site. Tiers never stack: the highest one reached replaces the lower ones."
        : locale === "ms"
          ? "Lapisan ditentukan oleh jumlah unit dalam kerja, kerana satu pengerahan melayani seluruh tapak. Lapisan tidak bertindan: yang tertinggi menggantikan yang lebih rendah."
          : "档位由工程总台数决定，因为一次进场服务整个现场。档位不叠加：达到的最高档取代较低档。",
    ladderHead: {
      units: locale === "en" ? "Units" : locale === "ms" ? "Unit" : "台数",
      discount:
        locale === "en"
          ? "Off the installation charge"
          : locale === "ms"
            ? "Potongan caj pemasangan"
            : "安装费折扣",
      what: locale === "en" ? "Applies to" : locale === "ms" ? "Dikenakan pada" : "适用对象",
    },
    ladderRows: ladder,
    ladderApplied:
      locale === "en"
        ? "installation charge only"
        : locale === "ms"
          ? "caj pemasangan sahaja"
          : "仅安装费",
    exampleTitle:
      locale === "en"
        ? "A worked example: forty-two units"
        : locale === "ms"
          ? "Contoh kiraan: empat puluh dua unit"
          : "算一遍：四十二台",
    exampleLines:
      locale === "en"
        ? [
            "Thirty wall-mounted 1.0–1.5 HP at RM 360 = RM 10,800. Fifteen per cent off = RM 9,180.",
            "Twelve cassettes 2.0–2.5 HP at RM 450 = RM 5,400. Fifteen per cent off = RM 4,590.",
            "Installation after discount: RM 13,770 — and that is the only figure the 15% touched.",
            "Extra copper, trunking, brackets, hacking and dismantling are added at published rates, undiscounted.",
          ]
        : locale === "ms"
          ? [
              "Tiga puluh unit dinding 1.0–1.5 HP pada RM 360 = RM 10,800. Diskaun 15% = RM 9,180.",
              "Dua belas cassette 2.0–2.5 HP pada RM 450 = RM 5,400. Diskaun 15% = RM 4,590.",
              "Pemasangan selepas diskaun: RM 13,770 — dan itulah satu-satunya angka yang disentuh 15%.",
              "Tembaga tambahan, trunking, braket, hacking dan tanggal unit ditambah pada kadar diterbitkan, tanpa diskaun.",
            ]
          : [
              "三十台 1.0–1.5 匹壁挂机，每台 RM 360 = RM 10,800，减 15% = RM 9,180。",
              "十二台 2.0–2.5 匹天花机，每台 RM 450 = RM 5,400，减 15% = RM 4,590。",
              "折后安装费合计 RM 13,770 —— 15% 只动了这个数。",
              "额外铜管、线槽、支架、打墙与拆机按公布价另加，不打折。",
            ],
    inclusionsTitle:
      locale === "en"
        ? "What the installation charge includes"
        : locale === "ms"
          ? "Apa yang termasuk dalam caj pemasangan"
          : "安装费包含什么",
    inclusionsBody:
      locale === "en"
        ? "Per unit. Beyond these allowances every item is a published line, quoted before work starts."
        : locale === "ms"
          ? "Seunit. Melebihi elaun ini setiap item ialah baris yang diterbitkan, disebut sebelum kerja bermula."
          : "每台。超出这些配额的项目都是公布价行，动工前先报价。",
    inclusions:
      locale === "en"
        ? [
            "Standard outdoor bracket",
            "Power switch",
            "Up to 7 ft copper piping",
            "Up to 7 ft electrical wiring",
            "Up to 10 ft drain pipe",
            "Up to 10 ft insulation",
            "Vacuum and commissioning test",
          ]
        : locale === "ms"
          ? [
              "Braket luar standard",
              "Suis kuasa",
              "Paip tembaga sehingga 7 kaki",
              "Pendawaian elektrik sehingga 7 kaki",
              "Paip saliran sehingga 10 kaki",
              "Penebat sehingga 10 kaki",
              "Ujian vakum dan pentauliahan",
            ]
          : [
              "标准室外挂架",
              "电源开关",
              "铜管最多 7 英尺",
              "电线最多 7 英尺",
              "排水管最多 10 英尺",
              "保温管最多 10 英尺",
              "抽真空与调试验收",
            ],
    extrasTitle:
      locale === "en"
        ? "Beyond the allowance"
        : locale === "ms"
          ? "Melebihi elaun"
          : "超出配额",
    extrasBody:
      locale === "en"
        ? "Extra copper RM 23–35 per foot by capacity, extra wiring RM 12 per foot, extra drain RM 7 per foot, extra insulation RM 9 per foot, metal trunking RM 18 per foot. None of it is discounted by quantity."
        : locale === "ms"
          ? "Tembaga tambahan RM 23–35 sekaki mengikut kapasiti, wayar tambahan RM 12 sekaki, saliran tambahan RM 7 sekaki, penebat tambahan RM 9 sekaki, trunking logam RM 18 sekaki. Tiada satu pun didiskaun mengikut kuantiti."
          : "额外铜管按匹数每英尺 RM 23–35，额外电线每英尺 RM 12，额外排水每英尺 RM 7，额外保温每英尺 RM 9，金属线槽每英尺 RM 18。这些都不随数量打折。",
    notIncludedTitle:
      locale === "en"
        ? "Never included, never discounted"
        : locale === "ms"
          ? "Tidak pernah termasuk, tidak pernah didiskaun"
          : "从不包含，也从不打折",
    notIncluded:
      locale === "en"
        ? [
            "Gas top-up and refrigerant",
            "Dismantling and relocation of existing units",
            "Wall hacking, concealment and making good",
            "Crane, gondola or other lifting equipment",
            "Transport outside Kuala Lumpur and Selangor",
            "Electrical upgrades beyond a standard plug point",
          ]
        : locale === "ms"
          ? [
              "Tambah gas dan refrijeran",
              "Tanggal dan pindah unit sedia ada",
              "Hacking dinding, penyembunyian dan menampal semula",
              "Kren, gondola atau peralatan angkat lain",
              "Pengangkutan di luar Kuala Lumpur dan Selangor",
              "Naik taraf elektrik melebihi titik plag standard",
            ]
          : [
              "补充冷媒与制冷剂",
              "现有机器的拆机与移机",
              "打墙、暗管与修补",
              "吊车、吊篮或其他吊装设备",
              "吉隆坡与雪兰莪以外的运输",
              "超出标准插座点的电气升级",
            ],
    estimatorTitle:
      locale === "en"
        ? "Work it out for your building"
        : locale === "ms"
          ? "Kira untuk bangunan anda"
          : "按你的楼算一算",
    estimatorBody:
      locale === "en"
        ? "Pick the work, the unit type, the capacity and the count. The quantity discount is applied as you type."
        : locale === "ms"
          ? "Pilih kerja, jenis unit, kapasiti dan bilangan. Diskaun kuantiti dikenakan serta-merta."
          : "选工作、机型、匹数与台数，折扣即时计算。",
    faqs:
      locale === "en"
        ? [
            { question: "How many units before the installation discount starts?", answer: "Five. Five to nine units take 5%, ten to nineteen take 10%, twenty to forty-nine take 15%, fifty to ninety-nine take 20% and a hundred or more take 25% — always on the installation charge, never on materials." },
            { question: "Do wall-mounted and cassette units count together?", answer: "Yes, the tier comes from the combined count because one mobilisation serves the site. Each unit is still priced from its own row, so a cassette is never charged at a wall rate." },
            { question: "Is the old unit taken away?", answer: "Only if it is on the quotation. Dismantling is its own published row — RM 120–180 for a wall unit, RM 200–350 for a cassette — and it is not discounted." },
            { question: "What if the site needs more than seven feet of copper?", answer: "The extra is charged per foot at the published rate for that capacity: RM 23–35 per foot depending on the band, undiscounted, and it is measured and agreed before the work starts." },
            { question: "When is the discount confirmed in writing?", answer: "Every job gets a written quotation. From a hundred units the final figure is confirmed after a site check, because access, staging and crew numbers change the job at that size." },
          ]
        : locale === "ms"
          ? [
              { question: "Berapa unit sebelum diskaun pemasangan bermula?", answer: "Lima. Lima hingga sembilan unit 5%, sepuluh hingga sembilan belas 10%, dua puluh hingga empat puluh sembilan 15%, lima puluh hingga sembilan puluh sembilan 20% dan seratus ke atas 25% — sentiasa pada caj pemasangan, bukan pada bahan." },
              { question: "Adakah unit dinding dan cassette dikira bersama?", answer: "Ya, lapisan datang daripada jumlah gabungan kerana satu pengerahan melayani tapak. Setiap unit tetap dinilai pada barisnya sendiri." },
              { question: "Adakah unit lama dibuang?", answer: "Hanya jika ada dalam sebut harga. Tanggal unit ialah baris tersendiri — RM 120–180 untuk unit dinding, RM 200–350 untuk cassette — dan ia tidak didiskaun." },
              { question: "Jika tapak perlukan lebih tujuh kaki tembaga?", answer: "Lebihan dicaj sekaki pada kadar diterbitkan mengikut kapasiti: RM 23–35 sekaki, tanpa diskaun, dan diukur serta dipersetujui sebelum kerja bermula." },
              { question: "Bila diskaun disahkan secara bertulis?", answer: "Setiap kerja mendapat sebut harga bertulis. Dari seratus unit, angka akhir disahkan selepas pemeriksaan tapak." },
            ]
          : [
              { question: "多少台开始有安装折扣？", answer: "五台。5–9 台 5%、10–19 台 10%、20–49 台 15%、50–99 台 20%、100 台起 25% —— 始终打在安装费上，不打在材料上。" },
              { question: "壁挂机与天花机合并计算吗？", answer: "是，档位按合计台数，因为一次进场服务整个现场。每台仍按自己的价格行计价。" },
              { question: "旧机会被搬走吗？", answer: "只有写进报价才会。拆机是独立公布行 —— 壁挂机 RM 120–180，天花机 RM 200–350 —— 而且不打折。" },
              { question: "现场需要超过七英尺铜管怎么办？", answer: "超出部分按该匹数的公布单价每英尺计：RM 23–35 一英尺，不打折，并在开工前量好、谈定。" },
              { question: "折扣什么时候以书面确认？", answer: "每项工程都有书面报价。100 台起，最终金额在勘察后确认，因为进出条件、作业平台与班组数量会改变工作量。" },
            ],
    relatedTitle:
      locale === "en"
        ? "Related pages"
        : locale === "ms"
          ? "Halaman berkaitan"
          : "相关页面",
  };
}
