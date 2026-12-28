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
  /** System-specific section: what this kind of installation actually involves. */
  angleTitle: string;
  angle: string[];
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

/**
 * What changes between the three pages.
 *
 * Before this, the hub and the two system pages shared almost every paragraph —
 * 85–87 % of their body text was identical, which is a doorway pattern however
 * useful each page is on its own. The ladder, the rates and the allowances are
 * genuinely the same; the work is not, so the work gets its own words here.
 */
const angleCopy: Record<BulkInstallSystem, Record<Locale, { title: string; body: string[] }>> = {
  both: {
    en: {
      title: "Choosing between the two systems on one site",
      body: [
        "Most bulk installation jobs are not one system. Wall-mounted units go into bedrooms, small offices and back-of-house rooms; cassettes go where the ceiling is the only free surface — a shop floor, a restaurant, a meeting room with a long window wall. The table above prices both, so the plan is made room by room rather than by preference.",
        "Two things move the final figure once the site is surveyed: the distance between the indoor and the outdoor unit, and whether the ceilings can take a cassette at all. Both are measured during the site check, before the quotation is written — not discovered on installation day.",
      ],
    },
    ms: {
      title: "Memilih antara dua sistem di satu tapak",
      body: [
        "Kebanyakan kerja pemasangan pukal bukan satu sistem. Unit dinding masuk ke bilik tidur, pejabat kecil dan bilik belakang; cassette masuk ke tempat siling satu-satunya permukaan lapang — ruang kedai, restoran, bilik mesyuarat dengan dinding tingkap panjang. Jadual di atas menilai kedua-duanya, jadi pelan dibuat bilik demi bilik, bukan mengikut pilihan.",
        "Dua perkara mengubah angka akhir selepas tapak diperiksa: jarak antara unit dalam dan unit luar, dan sama ada siling boleh menampung cassette. Kedua-duanya diukur semasa pemeriksaan tapak, sebelum sebut harga ditulis — bukan ditemui pada hari pemasangan.",
      ],
    },
    zh: {
      title: "同一个现场，两种机型怎么选",
      body: [
        "批量安装很少只做一种机型。壁挂机进入卧室、小办公室与后场房间；天花机则用在只有天花可用的大空间 —— 店铺、餐厅、带整面长窗的会议室。上表两种都列价，所以方案是按房间做的，不是按偏好。",
        "勘察之后，真正会移动最终数字的只有两件事：室内机与室外机的距离，以及天花到底能不能装卡式机。两样都在现场勘察时量好、写进报价之前确定 —— 不是在安装当天才发现。",
      ],
    },
  },
  wall: {
    en: {
      title: "Wall-mounted: what the installation involves",
      body: [
        "A wall unit is the simpler of the two: one bracket indoors, one outdoors, a hole through the wall for the pipes and a fall for the drain. What makes a site easy or hard is the wall itself — whether it can carry the outdoor half, and whether the drain can run downhill to a suitable point.",
        "In a terrace house that is usually straightforward. In a condominium the outdoor unit has to sit where the building allows, which sometimes means a longer copper run and a longer drain; both are measured and priced per foot before the work starts.",
      ],
    },
    ms: {
      title: "Unit dinding: apa yang pemasangan sebenarnya libatkan",
      body: [
        "Unit dinding lebih mudah antara kedua-duanya: satu braket di dalam, satu di luar, satu lubang menembusi dinding untuk paip dan satu kecerunan untuk saliran. Yang menentukan tapak itu senang atau susah ialah dindingnya sendiri — sama ada ia boleh menanggung bahagian luar, dan sama ada saliran boleh mengalir menurun ke titik yang sesuai.",
        "Di rumah teres ini biasanya mudah. Di kondominium, unit luar mesti duduk di tempat yang dibenarkan bangunan, yang kadang-kadang bermaksud laluan tembaga dan saliran lebih panjang; kedua-duanya diukur dan dihargakan sekaki sebelum kerja bermula.",
      ],
    },
    zh: {
      title: "壁挂机：安装实际要做的事",
      body: [
        "壁挂机是两者中较简单的一种：室内一个挂架、室外一个支架、墙上一孔走管，再加排水坡度。决定现场难易的是那面墙本身 —— 它能不能承受室外机，以及排水能不能顺坡走到合适的位置。",
        "排屋通常直接了当。公寓要把室外机放在大楼允许的位置，有时意味着铜管与排水都要走得更长；两样都按英尺量好、报价，才开工。",
      ],
    },
  },
  cassette: {
    en: {
      title: "Ceiling cassette: the ceiling is half the job",
      body: [
        "A cassette is mostly ceiling work. The indoor body sits in the void, the panel closes the ceiling, and the drain has to fall — or be pumped — to a point that will not stain the board six months later. Panel, drain connections and commissioning are inside the charge.",
        "Sequencing matters more than the price: the cassette goes in after the ceiling grid is set and before the final paint, or the panel comes off again. New openings, reinforcement and making good are quoted as their own lines, because the cost depends entirely on the ceiling.",
      ],
    },
    ms: {
      title: "Cassette siling: siling ialah separuh kerja",
      body: [
        "Cassette kebanyakannya kerja siling. Badan dalam duduk dalam ruang siling, panel menutup siling, dan saliran mesti menurun — atau dipam — ke titik yang tidak akan meninggalkan kesan pada papan enam bulan kemudian. Panel, sambungan saliran dan pentauliahan termasuk dalam caj.",
        "Urutan kerja lebih penting daripada harga: cassette dipasang selepas grid siling siap dan sebelum cat akhir, jika tidak panel terpaksa dibuka semula. Bukaan baharu, pengukuhan dan kerja membaik pulih disebut sebagai baris tersendiri, kerana kosnya bergantung sepenuhnya pada siling.",
      ],
    },
    zh: {
      title: "天花卡式机：天花就是半个工程",
      body: [
        "卡式机主要是天花工程。室内机藏在天花内，面板收口，排水必须顺坡 —— 或者加压 —— 走到半年后也不会在天花板上留下水痕的位置。面板、排水接驳与调试验收都含在费用里。",
        "工序顺序比价格更重要：卡式机要在天花龙骨定好之后、最终上漆之前装进去，否则面板还得再拆一次。新开孔、加固与修补另列报价，因为费用完全取决于天花本身。",
      ],
    },
  },
};

/** Worked examples: each page works its own arithmetic, at its own tier. */
const exampleCopy: Record<BulkInstallSystem, Record<Locale, string[]>> = {
  both: {
    en: [
      "Thirty wall-mounted 1.0–1.5 HP at RM 360 = RM 10,800. Fifteen per cent off = RM 9,180.",
      "Twelve cassettes 2.0–2.5 HP at RM 450 = RM 5,400. Fifteen per cent off = RM 4,590.",
      "Installation after discount: RM 13,770 — and that is the only figure the 15% touched.",
      "Extra copper, trunking, brackets, hacking and dismantling are added at published rates, undiscounted.",
    ],
    ms: [
      "Tiga puluh unit dinding 1.0–1.5 HP pada RM 360 = RM 10,800. Diskaun 15% = RM 9,180.",
      "Dua belas cassette 2.0–2.5 HP pada RM 450 = RM 5,400. Diskaun 15% = RM 4,590.",
      "Pemasangan selepas diskaun: RM 13,770 — dan itulah satu-satunya angka yang disentuh 15%.",
      "Tembaga tambahan, trunking, braket, hacking dan tanggal unit ditambah pada kadar diterbitkan, tanpa diskaun.",
    ],
    zh: [
      "三十台 1.0–1.5 匹壁挂机，每台 RM 360 = RM 10,800，减 15% = RM 9,180。",
      "十二台 2.0–2.5 匹天花机，每台 RM 450 = RM 5,400，减 15% = RM 4,590。",
      "折后安装费合计 RM 13,770 —— 15% 只动了这个数。",
      "额外铜管、线槽、支架、打墙与拆机按公布价另加，不打折。",
    ],
  },
  wall: {
    en: [
      "Twenty wall-mounted 1.0–1.5 HP at RM 360 = RM 7,200. Fifteen per cent off = RM 1,080, so RM 6,120.",
      "Six wall-mounted 2.0–2.5 HP at RM 420 = RM 2,520 in the same tier = RM 2,142.",
      "Twenty-six units in total, so the 15% tier was set by the count, not by the mix: RM 8,262 after discount.",
      "A second bracket, extra copper beyond seven feet and any hacking stay at published rates.",
    ],
    ms: [
      "Dua puluh unit dinding 1.0–1.5 HP pada RM 360 = RM 7,200. Diskaun 15% = RM 1,080, jadi RM 6,120.",
      "Enam unit dinding 2.0–2.5 HP pada RM 420 = RM 2,520 pada lapisan yang sama = RM 2,142.",
      "Dua puluh enam unit semuanya, jadi lapisan 15% ditentukan oleh bilangan, bukan campuran: RM 8,262 selepas diskaun.",
      "Braket kedua, tembaga tambahan melebihi tujuh kaki dan hacking kekal pada kadar diterbitkan.",
    ],
    zh: [
      "二十台 1.0–1.5 匹壁挂机，每台 RM 360 = RM 7,200，减 15% = RM 1,080，即 RM 6,120。",
      "六台 2.0–2.5 匹壁挂机，每台 RM 420 = RM 2,520，同一档 = RM 2,142。",
      "合计二十六台，所以 15% 这一档由台数决定，不是由机型组合决定：折后 RM 8,262。",
      "第二个挂架、超过七英尺的铜管与任何打墙，仍按公布价另计。",
    ],
  },
  cassette: {
    en: [
      "Ten ceiling cassettes 2.0–2.5 HP at RM 450 = RM 4,500. Ten per cent off = RM 4,050.",
      "Four cassettes 3.0–3.5 HP at RM 520 = RM 2,080 in the same 10% tier = RM 1,872.",
      "Fourteen units in total, so the tier is 10%: RM 5,922 for the installation after discount.",
      "New openings, ceiling making good, extra copper and pump work are quoted line by line.",
    ],
    ms: [
      "Sepuluh cassette siling 2.0–2.5 HP pada RM 450 = RM 4,500. Diskaun 10% = RM 4,050.",
      "Empat cassette 3.0–3.5 HP pada RM 520 = RM 2,080 pada lapisan 10% yang sama = RM 1,872.",
      "Empat belas unit semuanya, jadi lapisan ialah 10%: RM 5,922 untuk pemasangan selepas diskaun.",
      "Bukaan baharu, kerja membaik pulih siling, tembaga tambahan dan kerja pam disebut baris demi baris.",
    ],
    zh: [
      "十台 2.0–2.5 匹天花机，每台 RM 450 = RM 4,500，减 10% = RM 4,050。",
      "四台 3.0–3.5 匹天花机，每台 RM 520 = RM 2,080，同一 10% 档 = RM 1,872。",
      "合计十四台，所以档位是 10%：折后安装费 RM 5,922。",
      "新开孔、天花修补、额外铜管与水泵相关工作，逐项列价。",
    ],
  },
};

/** Two questions that belong to this page, on top of the three shared ones. */
const keyFaqCopy: Record<BulkInstallSystem, Record<Locale, { question: string; answer: string }[]>> = {
  both: {
    en: [
      {
        question: "Do wall-mounted and cassette units count together for the discount?",
        answer:
          "Yes. The tier comes from the combined count, because one mobilisation serves the site. Each unit is still priced from its own row, so a cassette is never charged at a wall rate.",
      },
      {
        question: "Is the old unit taken away?",
        answer:
          "Only if it is on the quotation. Dismantling is its own published row — RM 120–180 for a wall unit, RM 200–350 for a cassette — and it is not discounted.",
      },
    ],
    ms: [
      {
        question: "Adakah unit dinding dan cassette dikira bersama untuk diskaun?",
        answer:
          "Ya. Lapisan datang daripada jumlah gabungan, kerana satu pengerahan melayani tapak. Setiap unit tetap dinilai pada barisnya sendiri, jadi cassette tidak pernah dicaj pada kadar unit dinding.",
      },
      {
        question: "Adakah unit lama dibuang?",
        answer:
          "Hanya jika ada dalam sebut harga. Tanggal unit ialah baris tersendiri — RM 120–180 untuk unit dinding, RM 200–350 untuk cassette — dan ia tidak didiskaun.",
      },
    ],
    zh: [
      {
        question: "壁挂机与天花机的台数合并计算折扣吗？",
        answer:
          "合并计算。档位按合计台数，因为一次进场服务整个现场；但每台仍按自己的价格行计价，卡式机不会按壁挂机的价位收费。",
      },
      {
        question: "旧机会被搬走吗？",
        answer:
          "只有写进报价才会。拆机是独立的公布价行 —— 壁挂机 RM 120–180，天花机 RM 200–350 —— 而且不打折。",
      },
    ],
  },
  wall: {
    en: [
      {
        question: "How many wall-mounted units before the discount starts?",
        answer:
          "Five. Five to nine take 5%, ten to nineteen 10%, twenty to forty-nine 15%, fifty to ninety-nine 20% and a hundred or more 25% — on the installation charge for each wall unit, never on the copper or the brackets.",
      },
      {
        question: "Is the whole job priced from the wall rate?",
        answer:
          "Each unit is priced from its own row by capacity: RM 360 for 1.0–1.5 HP, RM 420 for 2.0–2.5 HP and RM 460 for 3.0–3.5 HP. The tier then comes off the installation charge of every unit in the job.",
      },
      {
        question: "When is the figure confirmed in writing?",
        answer:
          "Before anything is drilled. The quotation lists each unit, its row, the tier and any extra copper or bracket measured on site; from a hundred units it is confirmed after the site check.",
      },
      {
        question: "Does the outdoor unit have to hang on the wall?",
        answer:
          "No. A service yard, a roof deck or a floor slab is often better: what matters is airflow and access for the next service. Where it sits is agreed at the site check, before anything is drilled.",
      },
      {
        question: "What if the wall is plasterboard or hollow block?",
        answer:
          "The bracket needs a fixing it can hold on to. If the wall cannot take the standard fixing, the frame or the change is measured and quoted as its own line, not discovered after the hole is made.",
      },
    ],
    ms: [
      {
        question: "Berapa unit dinding sebelum diskaun bermula?",
        answer:
          "Lima. Lima hingga sembilan 5%, sepuluh hingga sembilan belas 10%, dua puluh hingga empat puluh sembilan 15%, lima puluh hingga sembilan puluh sembilan 20% dan seratus ke atas 25% — pada caj pemasangan setiap unit dinding, bukan pada tembaga atau braket.",
      },
      {
        question: "Adakah seluruh kerja dinilai pada kadar unit dinding?",
        answer:
          "Setiap unit dinilai pada barisnya sendiri mengikut kapasiti: RM 360 untuk 1.0–1.5 HP, RM 420 untuk 2.0–2.5 HP dan RM 460 untuk 3.0–3.5 HP. Lapisan kemudian ditolak daripada caj pemasangan setiap unit dalam kerja itu.",
      },
      {
        question: "Bila angka disahkan secara bertulis?",
        answer:
          "Sebelum apa-apa digerudi. Sebut harga menyenaraikan setiap unit, barisnya, lapisan dan sebarang tembaga atau braket tambahan yang diukur di tapak; dari seratus unit ia disahkan selepas pemeriksaan tapak.",
      },
      {
        question: "Adakah unit luar mesti digantung pada dinding?",
        answer:
          "Tidak. Laman servis, bumbung atau papak lantai selalunya lebih baik: yang penting aliran udara dan akses untuk servis akan datang. Tempatnya dipersetujui semasa pemeriksaan tapak, sebelum apa-apa digerudi.",
      },
      {
        question: "Bagaimana jika dinding diperbuat daripada papan plaster atau blok berongga?",
        answer:
          "Braket memerlukan pengikat yang boleh menahannya. Jika dinding tidak boleh menerima pengikat standard, rangka atau perubahan diukur dan disebut sebagai baris tersendiri, bukan ditemui selepas lubang dibuat.",
      },
    ],
    zh: [
      {
        question: "多少台壁挂机开始有安装折扣？",
        answer:
          "五台。5–9 台 5%、10–19 台 10%、20–49 台 15%、50–99 台 20%、100 台起 25% —— 打在每台壁挂机的安装费上，不打在铜管或挂架上。",
      },
      {
        question: "整项工程都按壁挂机费率算吗？",
        answer:
          "每台按自己的匹数价格行计价：1.0–1.5 匹 RM 360，2.0–2.5 匹 RM 420，3.0–3.5 匹 RM 460。然后按全场合计台数确定档位，从每台的安装费里扣除。",
      },
      {
        question: "金额什么时候以书面确认？",
        answer:
          "在动钻之前。报价会逐台列出机型、价格行、档位，以及现场量出的额外铜管或挂架；100 台起则在勘察之后确认。",
      },
      {
        question: "室外机一定要挂在墙上吗？",
        answer:
          "不一定。服务阳台、屋顶或楼板往往更合适：关键是通风，以及下一次保养能不能够得着。位置在现场勘察时定下，才动钻。",
      },
      {
        question: "墙面是石膏板或空心砖怎么办？",
        answer:
          "挂架需要有抓得住的受力点。如果墙面吃不住标准固定件，加固框架或改法会在现场量好、单独列价，而不是打完孔才发现。",
      },
    ],
  },
  cassette: {
    en: [
      {
        question: "How many cassettes before the discount starts?",
        answer:
          "Five. The tiers run 5%, 10%, 15%, 20% and 25% at a hundred units, and they come off the installation charge only — the ceiling work quoted alongside them is never discounted.",
      },
      {
        question: "Is every cassette priced the same?",
        answer:
          "No. Each unit is priced from its band: RM 390 for 1.0–1.5 HP, RM 450 for 2.0–2.5 HP, RM 520 for 3.0–3.5 HP, RM 580 for 4.0–4.5 HP and RM 650 for 5.0–6.0 HP, before the tier is applied.",
      },
      {
        question: "When is the figure confirmed in writing?",
        answer:
          "After the ceiling is measured and before any opening is cut. The quotation separates the installation charge, which carries the tier, from the ceiling and drain work, which does not.",
      },
      {
        question: "Can a cassette go into an existing plaster ceiling?",
        answer:
          "Usually, if the void is deep enough for the body and the drain fall. We measure the void first; new openings, reinforcement and making good are quoted as separate lines.",
      },
      {
        question: "Why does a cassette cost more to install than a wall unit?",
        answer:
          "More of the work is overhead: the opening, the panel, the drain run inside the void and the access to it. The rate reflects that work, and the quantity discount applies to it in the same way.",
      },
    ],
    ms: [
      {
        question: "Berapa cassette sebelum diskaun bermula?",
        answer:
          "Lima. Lapisan berjalan 5%, 10%, 15%, 20% dan 25% pada seratus unit, dan ia hanya ditolak daripada caj pemasangan — kerja siling yang disebut bersama tidak pernah didiskaun.",
      },
      {
        question: "Adakah setiap cassette dinilai sama?",
        answer:
          "Tidak. Setiap unit dinilai mengikut kelasnya: RM 390 untuk 1.0–1.5 HP, RM 450 untuk 2.0–2.5 HP, RM 520 untuk 3.0–3.5 HP, RM 580 untuk 4.0–4.5 HP dan RM 650 untuk 5.0–6.0 HP, sebelum lapisan dikenakan.",
      },
      {
        question: "Bila angka disahkan secara bertulis?",
        answer:
          "Selepas siling diukur dan sebelum apa-apa bukaan dibuat. Sebut harga memisahkan caj pemasangan, yang membawa lapisan, daripada kerja siling dan saliran, yang tidak.",
      },
      {
        question: "Bolehkah cassette dipasang pada siling plaster sedia ada?",
        answer:
          "Biasanya boleh, jika ruang siling cukup dalam untuk badan unit dan kecerunan saliran. Kami ukur ruang itu dahulu; bukaan baharu, pengukuhan dan kerja membaik pulih disebut sebagai baris berasingan.",
      },
      {
        question: "Mengapa pemasangan cassette lebih mahal daripada unit dinding?",
        answer:
          "Lebih banyak kerja di atas kepala: bukaan, panel, laluan saliran dalam ruang siling dan akses kepadanya. Kadar itu mencerminkan kerja tersebut, dan diskaun kuantiti dikenakan dengan cara yang sama.",
      },
    ],
    zh: [
      {
        question: "多少台卡式机开始有安装折扣？",
        answer:
          "五台。档位为 5%、10%、15%、20%，100 台起 25%，只打在安装费上 —— 同场列出的天花工程从不打折。",
      },
      {
        question: "每台卡式机价格一样吗？",
        answer:
          "不一样。按匹数档计价：1.0–1.5 匹 RM 390，2.0–2.5 匹 RM 450，3.0–3.5 匹 RM 520，4.0–4.5 匹 RM 580，5.0–6.0 匹 RM 650，之后再套用档位折扣。",
      },
      {
        question: "金额什么时候以书面确认？",
        answer:
          "量完天花、开孔之前。报价把带折扣的安装费，与不带折扣的天花及排水工程分开列出。",
      },
      {
        question: "现有石膏天花能装卡式机吗？",
        answer:
          "通常可以，前提是天花内空间够深、排水有坡。我们会先量空间；新开孔、加固与修补另列报价。",
      },
      {
        question: "为什么卡式机的安装费比壁挂机高？",
        answer:
          "因为更多工作在头顶：开孔、面板、天花内的排水走管，以及够得着的检修空间。费率反映这些工作，数量折扣也照同样方式适用。",
      },
    ],
  },
};

/** The three questions every bulk installation page has to answer. */
const commonFaqs: Record<Locale, { question: string; answer: string }[]> = {
  en: [
    {
      question: "How many units before the installation discount starts?",
      answer:
        "Five. Five to nine units take 5%, ten to nineteen take 10%, twenty to forty-nine take 15%, fifty to ninety-nine take 20% and a hundred or more take 25% — always on the installation charge, never on materials.",
    },
    {
      question: "What if the site needs more than seven feet of copper?",
      answer:
        "The extra is charged per foot at the published rate for that capacity: RM 23–35 per foot depending on the band, undiscounted, and it is measured and agreed before the work starts.",
    },
    {
      question: "When is the discount confirmed in writing?",
      answer:
        "Every job gets a written quotation. From a hundred units the final figure is confirmed after a site check, because access, staging and crew numbers change the job at that size.",
    },
  ],
  ms: [
    {
      question: "Berapa unit sebelum diskaun pemasangan bermula?",
      answer:
        "Lima. Lima hingga sembilan unit 5%, sepuluh hingga sembilan belas 10%, dua puluh hingga empat puluh sembilan 15%, lima puluh hingga sembilan puluh sembilan 20% dan seratus ke atas 25% — sentiasa pada caj pemasangan, bukan pada bahan.",
    },
    {
      question: "Jika tapak perlukan lebih tujuh kaki tembaga?",
      answer:
        "Lebihan dicaj sekaki pada kadar diterbitkan mengikut kapasiti: RM 23–35 sekaki, tanpa diskaun, dan diukur serta dipersetujui sebelum kerja bermula.",
    },
    {
      question: "Bila diskaun disahkan secara bertulis?",
      answer:
        "Setiap kerja mendapat sebut harga bertulis. Dari seratus unit, angka akhir disahkan selepas pemeriksaan tapak, kerana akses, ruang kerja dan bilangan kru mengubah kerja pada saiz itu.",
    },
  ],
  zh: [
    {
      question: "多少台开始有安装折扣？",
      answer:
        "五台。5–9 台 5%、10–19 台 10%、20–49 台 15%、50–99 台 20%、100 台起 25% —— 始终打在安装费上，不打在材料上。",
    },
    {
      question: "现场需要超过七英尺铜管怎么办？",
      answer:
        "超出部分按该匹数的公布单价每英尺计：RM 23–35 一英尺，不打折，并在开工前量好、谈定。",
    },
    {
      question: "折扣什么时候以书面确认？",
      answer:
        "每项工程都有书面报价。100 台起，最终金额在勘察后确认，因为进出条件、作业平台与班组数量会改变工作量。",
    },
  ],
};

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
      /* The h1 names both systems, so the title has to name them too. */
      en: "Bulk air-cond installation, wall & cassette",
      ms: "Pemasangan aircond pukal, dinding & cassette",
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
    exampleLines: exampleCopy[key][locale],
    angleTitle: angleCopy[key][locale].title,
    angle: angleCopy[key][locale].body,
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
      key === "both"
        ? [...commonFaqs[locale], ...keyFaqCopy.both[locale]]
        : keyFaqCopy[key][locale],
    relatedTitle:
      locale === "en"
        ? "Related pages"
        : locale === "ms"
          ? "Halaman berkaitan"
          : "相关页面",
  };
}
