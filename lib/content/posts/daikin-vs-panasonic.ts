import type { BlogPost } from "@/lib/content/types";

/**
 * Brand comparisons are where most Malaysian content invents numbers. This one
 * sticks to things a repair technician can actually observe: parts, access,
 * noise, and what breaks.
 */
const post: BlogPost = {
  slug: "daikin-vs-panasonic",
  categoryKey: "guides",
  category: { en: "Buying guides", ms: "Panduan pembelian", zh: "选购指南" },
  title: {
    en: "Daikin or Panasonic? What actually differs after five years",
    ms: "Daikin atau Panasonic? Apa yang benar-benar berbeza selepas lima tahun",
    zh: "Daikin 还是 Panasonic？五年后真正的差别在哪里",
  },
  excerpt: {
    en: "Both brands are built well. The differences that matter in Malaysia show up in spare parts, service access, noise and how the unit behaves when it ages.",
    ms: "Kedua-dua jenama dibina dengan baik. Perbezaan yang penting di Malaysia muncul pada alat ganti, akses servis, bunyi dan tingkah laku unit apabila menua.",
    zh: "两个牌子都做得不错。在马来西亚真正有分别的，是零件、维修可达性、噪音，以及机器老了以后的样子。",
  },
  date: "2026-11-30",
  readingMinutes: 4,
  image: {
    src: "/blog/daikin-vs-panasonic.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "Two wall-mounted air-cond indoor units of different brands installed side by side",
      ms: "Dua unit aircond dinding daripada jenama berbeza dipasang bersebelahan",
      zh: "两台不同品牌的壁挂式冷气室内机并排安装",
    },
  },
  body: {
    en: [
      {
        heading: "The honest starting point",
        paragraphs: [
          "At the same price band and the same capacity, both brands will cool a Malaysian bedroom for a decade. Nobody choosing between them is choosing between good and bad — they are choosing between two sets of trade-offs that only become visible in year four or five.",
          "So the useful question is not \"which is better\", but \"which one is easier to live with in this country, at this budget, in this building\".",
        ],
      },
      {
        heading: "Parts and how quickly they arrive",
        paragraphs: [
          "This is the biggest practical difference and the least discussed. Daikin has the deepest independent spare-parts supply in Malaysia — a control board, a fan motor or a capacitor is usually available the same week from a parts shop in most cities, not only from the brand's own service centre.",
          "Panasonic parts are available too, but the range held by independent shops is narrower, so a less common model can mean a longer wait or a dealer-only price. If you own a unit that is already eight years old, this is the factor that decides whether a repair takes two days or two weeks.",
        ],
      },
      {
        heading: "Service access — can a normal technician work on it?",
        paragraphs: [
          "Daikin's internals are familiar to almost every technician in the country; the diagnostic procedure and the fault codes are well documented outside the brand's own network. That means more quotes and more competition on price.",
          "Panasonic's units are not difficult, but newer inverter models lean more on proprietary boards and error codes that need the service manual. A technician who does not carry that knowledge will guess, and guessing on a board is expensive.",
        ],
      },
      {
        heading: "Noise and airflow behaviour",
        paragraphs: [
          "In the entry-level 1.0 HP and 1.5 HP wall units, Panasonic's indoor fan is often the quieter of the two at low speed, and its louvre movement is smoother. Daikin tends to move slightly more air at the same nominal speed, which some people prefer in a larger room.",
          "Neither difference is decisive. What matters more is installation: a badly mounted unit of either brand transmits vibration into the wall and sounds worse than a well-mounted unit of the other.",
        ],
      },
      {
        heading: "What tends to fail, and when",
        paragraphs: [
          "From the repair side, the common Daikin failures we see are drain-related and, on older models, the indoor fan motor bearing after many years of nightly use. Panasonic failures skew slightly more towards control boards and sensors on inverter models, which are more expensive parts.",
          "Both brands suffer equally from the real killer: a coil that is never chemically washed. No brand survives ten years of a blocked coil and a compressor working against it.",
        ],
      },
      {
        heading: "How to decide",
        paragraphs: [
          "If you are buying for a rental or a unit you intend to keep well past ten years, choose the one whose parts are stocked near you — in most of Malaysia that is Daikin. If you are buying for your own room and quietness at night matters more than repairability, Panasonic's entry models are a reasonable pick.",
          "Whatever you choose, budget for the installation and the servicing, not just the box. A RM1,700 unit installed badly costs more over ten years than a RM1,900 unit installed properly.",
        ],
      },
    ],
    ms: [
      {
        heading: "Titik permulaan yang jujur",
        paragraphs: [
          "Pada julat harga dan kapasiti yang sama, kedua-dua jenama akan menyejukkan bilik tidur Malaysia selama sedekad. Tiada sesiapa yang memilih antara keduanya sedang memilih antara baik dan buruk — mereka memilih antara dua set timbal balik yang hanya kelihatan pada tahun keempat atau kelima.",
          "Jadi soalan yang berguna bukan \"mana lebih baik\", tetapi \"mana lebih mudah didiami di negara ini, dengan bajet ini, dalam bangunan ini\".",
        ],
      },
      {
        heading: "Alat ganti dan berapa cepat ia tiba",
        paragraphs: [
          "Ini perbezaan praktikal terbesar dan paling jarang dibincangkan. Daikin mempunyai bekalan alat ganti bebas yang paling luas di Malaysia — papan kawalan, motor kipas atau kapasitor biasanya ada dalam minggu yang sama di kedai alat ganti di kebanyakan bandar, bukan hanya di pusat servis jenama itu.",
          "Alat ganti Panasonic juga ada, tetapi julat yang disimpan kedai bebas lebih sempit, jadi model yang kurang biasa bermakna tunggu lebih lama atau harga melalui pengedar sahaja. Jika unit anda sudah lapan tahun, inilah faktor yang menentukan sama ada pembaikan mengambil dua hari atau dua minggu.",
        ],
      },
      {
        heading: "Akses servis — bolehkah juruteknik biasa mengerjakannya?",
        paragraphs: [
          "Bahagian dalaman Daikin biasa kepada hampir setiap juruteknik di negara ini; prosedur diagnostik dan kod kerosakannya didokumenkan dengan baik di luar rangkaian jenama. Ini bermakna lebih banyak sebut harga dan lebih banyak persaingan harga.",
          "Unit Panasonic tidak sukar, tetapi model inverter yang lebih baharu lebih bergantung pada papan proprietari dan kod ralat yang memerlukan manual servis. Juruteknik yang tidak membawa pengetahuan itu akan meneka, dan meneka pada papan itu mahal.",
        ],
      },
      {
        heading: "Bunyi dan tingkah laku aliran udara",
        paragraphs: [
          "Pada unit dinding peringkat permulaan 1.0 HP dan 1.5 HP, kipas dalaman Panasonic selalunya lebih senyap pada kelajuan rendah, dan pergerakan louvrenya lebih licin. Daikin cenderung menggerakkan sedikit lebih banyak udara pada kelajuan nominal yang sama, yang sesetengah orang lebih suka untuk bilik besar.",
          "Tiada satu pun perbezaan ini yang menentukan. Yang lebih penting ialah pemasangan: unit mana-mana jenama yang dipasang teruk memindahkan getaran ke dinding dan kedengaran lebih buruk daripada unit jenama lain yang dipasang dengan betul.",
        ],
      },
      {
        heading: "Apa yang selalu rosak, dan bila",
        paragraphs: [
          "Dari sisi pembaikan, kegagalan Daikin yang biasa kami lihat berkaitan saliran dan, pada model lama, galas motor kipas dalaman selepas bertahun-tahun penggunaan malam. Kegagalan Panasonic lebih condong kepada papan kawalan dan sensor pada model inverter, yang merupakan alat lebih mahal.",
          "Kedua-dua jenama sama-sama tewas kepada pembunuh sebenar: gegelung yang tidak pernah dicuci kimia. Tiada jenama bertahan sepuluh tahun dengan gegelung tersumbat dan kompressor yang bekerja melawannya.",
        ],
      },
      {
        heading: "Cara membuat pilihan",
        paragraphs: [
          "Jika anda membeli untuk disewa atau untuk unit yang mahu disimpan melebihi sepuluh tahun, pilih jenama yang alat gantinya ada berhampiran anda — di kebanyakan tempat di Malaysia itu Daikin. Jika anda membeli untuk bilik sendiri dan kesenyapan malam lebih penting daripada kebolehbaikan, model permulaan Panasonic ialah pilihan yang wajar.",
          "Apa pun pilihan anda, peruntukkan bajet untuk pemasangan dan servis, bukan kotak sahaja. Unit RM1,700 yang dipasang teruk menelan kos lebih besar dalam sepuluh tahun daripada unit RM1,900 yang dipasang dengan betul.",
        ],
      },
    ],
    zh: [
      {
        heading: "诚实的起点",
        paragraphs: [
          "同样的价位、同样的匹数，两个牌子都能替马来西亚的卧室吹十年。在这里选的人不是在选择好与坏 —— 他们是在两套取舍之间做选择，而那套取舍要等到第四、第五年才看得见。",
          "所以有用的问题不是「哪个更好」，而是「在这个国家、这个预算、这栋楼里，哪个更好过日子」。",
        ],
      },
      {
        heading: "零件，以及多久能到",
        paragraphs: [
          "这是最实际、却最少人谈的差别。Daikin 在马来西亚的独立零件供应最广 —— 控制板、风机马达、电容，多数城市的一般零件店当周就能拿到，不必只走品牌自己的服务中心。",
          "Panasonic 的零件也有，但一般店囤的型号范围较窄；冷门机型要么等更久，要么只能走代理价。机器已经八年了，决定「两天修好」还是「两周修好」的，就是这个。",
        ],
      },
      {
        heading: "维修可达性 —— 一般师傅做得了吗？",
        paragraphs: [
          "Daikin 的内部结构，全国几乎每个技师都熟；诊断流程和故障码在品牌体系外也有大量资料。这意味着报价更多、价格竞争更充分。",
          "Panasonic 并不难做，但较新的变频机型更依赖自有的电路板和需要维修手册的故障码。手上没有这份资料的技师只能猜，而在电路板上猜，很贵。",
        ],
      },
      {
        heading: "噪音与送风",
        paragraphs: [
          "在入门级 1.0 匹与 1.5 匹壁挂机里，Panasonic 的室内风机在低速时往往更安静，导风板动作也更顺。Daikin 在相同标称风速下送的风略多一点，房间大一点的人会更喜欢。",
          "这两点都不决定成败。更关键的是安装：任何牌子装歪了，都会把震动传进墙里，听起来比另一牌子装正了还差。",
        ],
      },
      {
        heading: "通常坏什么、什么时候坏",
        paragraphs: [
          "从维修现场看，Daikin 常见的故障和排水有关，老机型则是长年夜用之后室内风机轴承。Panasonic 的故障略偏向变频机的控制板和传感器，零件也更贵。",
          "两个牌子在真正的杀手面前一样脆弱：从不做化学清洗的盘管。没有任何牌子能撑过十年堵死的盘管和一台硬顶着它的压缩机。",
        ],
      },
      {
        heading: "怎么决定",
        paragraphs: [
          "如果是买来出租，或打算用超过十年，选附近零件充足的牌子 —— 在马来西亚大部分地区就是 Daikin。如果是自己房间、夜里安静比可修性更重要，Panasonic 的入门机是合理的选择。",
          "不管选哪个，预算要留给安装和保养，不是只留给那台机器。装得烂的 RM1,700，十年下来比装得好的 RM1,900 更贵。",
        ],
      },
    ],
  },
  related: {
    services: ["installation", "servicing", "repair"],
    problems: ["notCooling", "noisy"],
  },
};

export default post;
