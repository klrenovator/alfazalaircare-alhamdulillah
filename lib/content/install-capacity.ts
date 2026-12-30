import type { Faq } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n/config";

/**
 * Installation price by capacity — one page, eight published bands.
 *
 * The sister site splits this into a page per horsepower; this one keeps a
 * single table and points at the eight capacity pages that already exist, each
 * of which prices every service for that band. Two pages quoting the same
 * number is how a site starts competing with itself, and the band pages are
 * stronger than a one-band landing page could be.
 *
 * Every figure is an approved row rendered through `priceText`; nothing here is
 * typed by hand.
 */

export interface InstallCapacityCopy {
  eyebrow: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  paragraphs: string[];
  tableTitle: string;
  tableHead: { unit: string; band: string; price: string };
  tableNote: string;
  bandTitle: string;
  bandLead: string;
  includedTitle: string;
  included: string[];
  excludedTitle: string;
  excluded: string[];
  driversTitle: string;
  drivers: string[];
  faqTitle: string;
  faqs: Faq[];
  bandLinkLabel: string;
  pricingLink: string;
  servicingLink: string;
}

export const installCapacityCopy: Record<Locale, InstallCapacityCopy> = {
  en: {
    eyebrow: "Installation · price by capacity",
    title: "Air-cond installation price by horsepower",
    description:
      "Installation prices by capacity: wall-mounted 1.0–1.5 HP RM 360 up to 3.0–3.5 HP RM 460; ceiling cassette RM 390 to RM 650. Every published band, one table.",
    h1: "Air-cond installation price by horsepower",
    lead:
      "Eight published bands, one table. Wall-mounted and ceiling cassette, 1.0 HP to 6.0 HP, fixed per unit — and the capacity pages that show what each band costs for every service, not just installation.",
    paragraphs: [
      "A standard installation is priced by the machine's capacity, because capacity decides the physical work: the size of the copper pair, the length of the standard run, the bracket that carries the weight, the breaker and isolator rating, and — for a cassette — the size of the opening cut into the ceiling. The figures below are the owner's approved rows for a standard installation, per unit, before any extra pipe or material.",
      "What a standard installation includes is the same at every capacity: up to seven feet of copper pair with insulation, up to seven feet of wiring with PVC casing on the wire run, up to seven feet of copper casing over the copper, wire and insulation, the standard outdoor bracket, one power switch, a pressure test and vacuum before the gas is released, and a run test with the temperature split recorded. Extra pipe beyond the standard run is charged per foot at the rate for that capacity, and every extra is quoted and approved before drilling starts.",
      "The band is the price unit, so half a horsepower does not change the figure: a 1.0 HP and a 1.5 HP wall unit are installed for the same RM 360. Where the job is not standard — a long run, a high wall, a condo ledge, a second-hand unit, an old one to come out first — the variant pages price that work instead of hiding it inside an average.",
    ],
    tableTitle: "Standard installation, every published band",
    tableHead: { unit: "Unit type", band: "Capacity", price: "Price per unit" },
    tableNote:
      "Fixed prices, per unit, one indoor and one outdoor position. Extra copper, brackets, an extra plug point and any hacking are separate approved rows, shown on the quotation as a quantity times a rate.",
    bandTitle: "What that band pays for everything else",
    bandLead:
      "Each capacity page prices servicing, chemical wash, overhaul, dismantling and installation for its own band, from the same approved rows as this table.",
    includedTitle: "In every standard installation",
    included: [
      "Up to 7 ft of copper pair, insulated, with flare connections torqued to spec",
      "Up to 7 ft of electrical wiring, indoor unit to the power switch",
      "Up to 7 ft of PVC casing on the wire run, indoor unit to switch",
      "Up to 7 ft of copper casing over the copper, wire and insulation, indoor unit to outdoor unit",
      "Up to 10 ft of drain pipe, with a fall proven by water, not assumed",
      "Up to 10 ft of drain pipe insulation — the drain carries no casing",
      "Standard outdoor bracket and one power switch",
      "Pressure test, then vacuum before the gas is released — never a flush-and-fill",
      "Run test with the temperature split recorded on the job sheet",
    ],
    excludedTitle: "Not in the standard price",
    excluded: [
      "Copper, wiring or casing beyond the free lengths — charged per foot at the rate for that capacity",
      "Hacking, concealment or metal trunking",
      "A second plug point, or a new circuit from the switchboard",
      "Removing an old unit — that is the dismantle row, priced on its own",
      "A drain pump where gravity cannot reach an outlet",
    ],
    driversTitle: "What moves the figure",
    drivers: [
      "Pipe length: the standard run is seven feet; every extra foot has a published rate for the band",
      "The outdoor position: a ledge, a high wall or a long vertical drop adds access work, not unit cost",
      "The building: a condo needs the management office's lift booking and hours; a shoplot needs the work done before opening",
      "Whether the old unit comes out first, and whether its pipe can be reused after a flush and a pressure test",
      "Cassette bands: the ceiling void and opening size are checked before the price is confirmed",
    ],
    faqTitle: "Installation price questions",
    faqs: [
      {
        question: "Is a 1.5 HP unit more expensive to install than a 1.0 HP unit?",
        answer:
          "No. They sit in the same published band, so both are RM 360 for a standard wall-mounted installation. What changes between them is the room they cool, not the labour.",
      },
      {
        question: "Why is a cassette more than a wall unit at the same capacity?",
        answer:
          "The opening in the ceiling, the drain pump that is usually needed, and the time spent working above head height. At 1.0–1.5 HP that is RM 390 against RM 360; the gap widens with capacity because the panel and the void work do.",
      },
      {
        question: "Does the installation price include the copper pipe?",
        answer:
          "The standard seven feet is included. Beyond that it is charged per foot at the approved rate for the capacity, and it appears on the quotation as a quantity times a rate rather than a lump sum.",
      },
      {
        question: "Is the price the same in every area you cover?",
        answer:
          "The installation rows are the same rows everywhere; they come from one price list and there is no area multiplier. What differs between Kuala Lumpur, Selangor and Putrajaya is the arrival window and the building's access rules.",
      },
    ],
    bandLinkLabel: "Prices for this band",
    pricingLink: "Full price list",
    servicingLink: "Servicing prices by capacity",
  },
  ms: {
    eyebrow: "Pemasangan · harga ikut kapasiti",
    title: "Harga pemasangan aircond mengikut kapasiti",
    description:
      "Harga pemasangan ikut kapasiti: dinding 1.0–1.5 HP RM 360 hingga 3.0–3.5 HP RM 460; cassette RM 390 hingga RM 650. Setiap jalur, satu jadual.",
    h1: "Harga pemasangan aircond ikut kuasa kuda",
    lead:
      "Lapan jalur yang diterbitkan, satu jadual. Dinding dan cassette siling, 1.0 HP hingga 6.0 HP, harga tetap seunit — serta halaman kapasiti yang menunjukkan kos setiap servis untuk jalur itu, bukan pemasangan sahaja.",
    paragraphs: [
      "Pemasangan standard dinilai mengikut kapasiti mesin, kerana kapasiti menentukan kerja fizikal: saiz paip kuprum, panjang larian standard, pendakap yang menanggung berat, kadaran pemutus dan pengasing, dan — untuk cassette — saiz bukaan yang dipotong pada siling. Angka di bawah ialah baris pemasangan standard yang diluluskan pemilik, seunit, sebelum paip atau bahan tambahan.",
      "Apa yang termasuk dalam pemasangan standard sama pada setiap kapasiti: sehingga tujuh kaki paip kuprum berpenebat, paip saliran dengan kecondongannya, sambungan elektrik ke pengasing, pendakap atau bukaan siling, ujian tekanan dan vakum sebelum gas dilepaskan, serta ujian larian dengan perbezaan suhu direkod. Paip melebihi larian standard dicaj sekaki pada kadar untuk kapasiti itu, dan setiap tambahan disebut harga serta diluluskan sebelum kerja menebuk bermula.",
      "Jalur ialah unit harga, jadi setengah kuasa kuda tidak mengubah angka: unit dinding 1.0 HP dan 1.5 HP dipasang pada RM 360 yang sama. Jika kerja bukan standard — larian panjang, dinding tinggi, birai kondominium, unit terpakai, unit lama perlu dikeluarkan dahulu — halaman varian menilai kerja itu dan bukannya menyembunyikannya dalam purata.",
    ],
    tableTitle: "Pemasangan standard, setiap jalur yang diterbitkan",
    tableHead: { unit: "Jenis unit", band: "Kapasiti", price: "Harga seunit" },
    tableNote:
      "Harga tetap, seunit, satu kedudukan dalam dan satu luar. Kuprum tambahan, pendakap, titik palam tambahan dan kerja menebuk ialah baris berasingan yang diluluskan, ditunjukkan pada sebut harga sebagai kuantiti darab kadar.",
    bandTitle: "Apa yang dibayar oleh jalur itu untuk servis lain",
    bandLead:
      "Setiap halaman kapasiti menyenaraikan harga servis, cuci kimia, overhaul, buka-pasang dan pemasangan untuk jalurnya sendiri, daripada baris yang sama seperti jadual ini.",
    includedTitle: "Dalam setiap pemasangan standard",
    included: [
      "Sehingga 7 kaki paip tembaga bertebat, sambungan flare diketatkan mengikut spesifikasi",
      "Sehingga 7 kaki pendawaian elektrik, unit dalam ke suis kuasa",
      "Sehingga 7 kaki sarung PVC pada laluan wayar, unit dalam ke suis",
      "Sehingga 7 kaki sarung tembaga pada laluan tembaga, wayar dan penebat, unit dalam ke unit luar",
      "Sehingga 10 kaki paip saliran, dengan cerun dibuktikan dengan air, bukan diandaikan",
      "Sehingga 10 kaki penebat paip saliran — saliran tidak bersarung",
      "Braket luar standard dan satu suis kuasa",
      "Ujian tekanan, kemudian vakum sebelum gas dilepaskan — bukan isi terus",
      "Ujian larian dengan perbezaan suhu direkod pada helaian kerja",
    ],
    excludedTitle: "Tidak termasuk dalam harga standard",
    excluded: [
      "Tembaga, pendawaian atau sarung melebihi panjang percuma — dicaj sekaki pada kadar kapasiti itu",
      "Kerja menebuk, menyembunyi atau batang logam",
      "Titik palam kedua, atau litar baharu dari papan suis",
      "Mengeluarkan unit lama — itu baris buka-pasang, dinilai berasingan",
      "Pam saliran jika graviti tidak dapat sampai ke alur keluar",
    ],
    driversTitle: "Apa yang mengubah angka",
    drivers: [
      "Panjang paip: larian standard tujuh kaki; setiap kaki tambahan ada kadar yang diterbitkan untuk jalur itu",
      "Kedudukan unit luar: birai, dinding tinggi atau turunan menegak panjang menambah kerja akses, bukan kos unit",
      "Bangunan: kondominium memerlukan tempahan lif dan waktu pengurusan; kedai perlu kerja siap sebelum dibuka",
      "Sama ada unit lama perlu dikeluarkan dahulu, dan sama ada paipnya boleh diguna semula selepas dibilas dan diuji",
      "Jalur cassette: ruang siling dan saiz bukaan diperiksa sebelum harga disahkan",
    ],
    faqTitle: "Soalan harga pemasangan",
    faqs: [
      {
        question: "Adakah unit 1.5 HP lebih mahal dipasang daripada 1.0 HP?",
        answer:
          "Tidak. Kedua-duanya dalam jalur yang sama, jadi kedua-duanya RM 360 untuk pemasangan dinding standard. Yang berbeza ialah bilik yang disejukkan, bukan kerja tangan.",
      },
      {
        question: "Mengapa cassette lebih mahal daripada unit dinding pada kapasiti sama?",
        answer:
          "Bukaan pada siling, pam saliran yang biasanya diperlukan, dan masa bekerja di atas kepala. Pada 1.0–1.5 HP ia RM 390 berbanding RM 360; jurang melebar dengan kapasiti kerana kerja panel dan ruang siling bertambah.",
      },
      {
        question: "Adakah harga pemasangan termasuk paip kuprum?",
        answer:
          "Tujuh kaki standard termasuk. Selebihnya dicaj sekaki pada kadar yang diluluskan untuk kapasiti itu, dan ia muncul pada sebut harga sebagai kuantiti darab kadar, bukan jumlah pukal.",
      },
      {
        question: "Adakah harganya sama di setiap kawasan yang diliputi?",
        answer:
          "Baris pemasangan sama di semua tempat; ia datang dari satu senarai harga dan tiada pengganda kawasan. Yang berbeza antara Kuala Lumpur, Selangor dan Putrajaya ialah tetingkap ketibaan dan peraturan akses bangunan.",
      },
    ],
    bandLinkLabel: "Harga untuk jalur ini",
    pricingLink: "Senarai harga penuh",
    servicingLink: "Harga servis ikut kapasiti",
  },
  zh: {
    eyebrow: "安装 · 按匹数计价",
    title: "空调安装价格：按匹数一览",
    description:
      "按匹数的安装价：壁挂 1.0–1.5 匹 RM 360 至 3.0–3.5 匹 RM 460；天花机 RM 390 至 RM 650。全部已公布区间，一张表。",
    h1: "空调安装价格：按匹数（马力）",
    lead:
      "八个已公布的匹数区间，一张表。壁挂机与天花机，1.0 匹到 6.0 匹，按台固定价 —— 并附上各区间的整机服务价格页，而不只是安装。",
    paragraphs: [
      "标准安装按机组的制冷量计价，因为匹数决定实际工作量：铜管规格、标准走管长度、承重支架、断路器与隔离开关的额定值，天花机还要加上天花开孔尺寸。下面的数字是业主已核准的标准安装行，按台计，未含任何加长管与附加材料。",
      "标准安装在任何匹数下包含的内容都一样：不超过七尺的保温铜管、带坡度的排水管、接到隔离开关的电源、支架或天花开孔、放冷媒前的打压与抽真空，以及记录进出风温差的试运行。超出标准长度的铜管按该匹数的每尺单价计费，任何追加都会先报价、经同意后才开始钻孔。",
      "匹数是计价单位，所以半匹之差不会改变价格：1.0 匹与 1.5 匹的壁挂机，标准安装同为 RM 360。若工程本身不属于标准情况 —— 长走管、高墙、公寓机位、二手机组、旧机需先拆 —— 由对应的专项页单独报价，而不是混进一个平均数。",
    ],
    tableTitle: "标准安装：每一个已公布的区间",
    tableHead: { unit: "机型", band: "匹数", price: "每台价格" },
    tableNote:
      "固定价，按台，含一个室内机位与一个室外机位。加长铜管、支架、额外插座与打墙是分开的已核准行，在报价单上以「数量 × 单价」列出。",
    bandTitle: "同一区间，其他服务收多少",
    bandLead:
      "每个匹数页都用与本表相同的已核准行，列出该区间的保养、化学清洗、大修、拆机与安装价格。",
    includedTitle: "标准安装包含",
    included: [
      "不超过 7 尺的保温铜管，喇叭口按规格扭矩紧固",
      "不超过 7 尺的电线，室内机到电源开关",
      "不超过 7 尺的电线线槽，室内机到开关",
      "不超过 7 尺的铜管线槽，包覆铜管、电线与保温，室内机到室外机",
      "不超过 10 尺的排水管，带坡度并用水实测，而不是「应该没问题」",
      "不超过 10 尺的排水管保温 —— 排水管不加线槽",
      "标准室外挂架与一个电源开关",
      "放冷媒前先打压、再抽真空 —— 不冲管直接充注",
      "试运行并记录进出风温差，写入工单",
    ],
    excludedTitle: "标准价不含",
    excluded: [
      "超出免费长度的铜管、电线或线槽 —— 按该匹数的每尺单价计",
      "打墙、隐藏走管或金属线槽",
      "第二个插座点，或从配电箱拉新回路",
      "拆除旧机 —— 那是单独的拆机行",
      "重力排水到不了的位置所需的排水泵",
    ],
    driversTitle: "哪些情况会改变价格",
    drivers: [
      "管长：标准走管七尺，每加一尺都有该匹数对应的公布单价",
      "室外机位：机位平台、高墙或长距离垂直落差增加的是高空作业量，不是机器成本",
      "楼宇：公寓要管理处预约货梯与施工时段；店铺要在开门前完工",
      "旧机是否先拆，以及旧管能否在冲洗与打压后继续使用",
      "天花机：施工前先确认天花高度与开孔尺寸，再确认价格",
    ],
    faqTitle: "安装价格常见问题",
    faqs: [
      {
        question: "1.5 匹的安装是不是比 1.0 匹贵？",
        answer:
          "不是。两者落在同一个已公布区间，标准壁挂安装同为 RM 360。差别在于它要冷却的空间，而不在于工时。",
      },
      {
        question: "同样匹数，天花机为什么比壁挂机贵？",
        answer:
          "天花开孔、通常需要的排水泵，以及高空作业时间。1.0–1.5 匹是 RM 390 对 RM 360；匹数越大，面板与天花内的工作量让差距拉开。",
      },
      {
        question: "安装价含铜管吗？",
        answer:
          "含标准七尺。超出部分按该匹数的核准单价每尺计算，并在报价单上以「数量 × 单价」呈现，而不是一个打包总价。",
      },
      {
        question: "不同地区的价格一样吗？",
        answer:
          "安装行在所有地区都是同一批行，来自同一份价目表，没有地区系数。吉隆坡、雪兰莪与布城之间的差别是到达时段和楼宇的进出规定。",
      },
    ],
    bandLinkLabel: "该区间的价格",
    pricingLink: "完整价目表",
    servicingLink: "按匹数的保养价格",
  },
};
