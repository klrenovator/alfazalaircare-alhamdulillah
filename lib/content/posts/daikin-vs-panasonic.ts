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
          "Whatever you choose, budget for the installation and the servicing, not just the box. A RM 1,700 unit installed badly costs more over ten years than a RM 1,900 unit installed properly.",
        ],
      },
      {
        heading: "The comparison in one table",
        paragraphs: [
          "If you have read everything above and want the decision compressed into something you can screenshot and send to your partner, this is it. It is not a verdict — it is the same five trade-offs, separated so you can see which one you actually care about. Nothing here is a claim about a model we have not seen in a Malaysian catalogue.",
        ],
        table: {
          head: ["What matters", "Daikin", "Panasonic"],
          rows: [
            ["Spare parts from independent shops", "Widest range, usually same week", "Available, narrower range"],
            ["Any technician can diagnose it", "Yes, faults well documented", "Yes, newer boards need the manual"],
            ["Indoor noise at low fan speed", "Good", "Usually quieter"],
            ["Air volume at the same setting", "Moves a little more air", "Gentler airflow"],
            ["Most common failure we see", "Drains, older fan bearings", "Boards and sensors on inverters"],
            ["Both fail from", "A coil that is never washed", "A coil that is never washed"],
          ],
        },
      },
      {
        heading: "The costs nobody puts in the comparison",
        paragraphs: [
          "The purchase price is roughly a third of what a unit costs you over ten years. The rest is installation, servicing and the two or three repairs that are normal for any machine running eight hours a night in Malaysian air. Two units at the same price can differ by a thousand ringgit over a decade on those three lines alone.",
        ],
        bullets: [
          "Installation: a proper vacuum, a flare torqued to spec and a drain with the right fall. Skipping any of them costs a repair within two years, on either brand.",
          "Pipe run: the first 7 ft is included; beyond that, copper is charged per foot. A long run that is not topped up with gas runs weak forever.",
          "Servicing: RM 120 to RM 160 twice a year beats RM 640 once every four years, on both brands, every time.",
          "Parts: a board is the expensive part on either brand; a capacitor is the cheap one. Knowledge of which you are being quoted for matters more than the logo.",
          "Warranty: ours is one month on workmanship, written on the quote. The manufacturer's warranty is separate and does not cover a bad installation.",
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
          "Apa pun pilihan anda, peruntukkan bajet untuk pemasangan dan servis, bukan kotak sahaja. Unit RM 1,700 yang dipasang teruk menelan kos lebih besar dalam sepuluh tahun daripada unit RM 1,900 yang dipasang dengan betul.",
        ],
      },
      {
        heading: "Perbandingan dalam satu jadual",
        paragraphs: [
          "Jika anda sudah membaca semuanya dan mahu keputusan itu dipadatkan menjadi sesuatu yang boleh ditangkap skrin dan dihantar kepada pasangan anda, inilah dia. Ia bukan keputusan muktamad — ia lima timbal balik yang sama, dipisahkan supaya anda nampak mana yang benar-benar anda pedulikan. Tiada satu pun di sini dakwaan tentang model yang belum kami lihat dalam katalog Malaysia.",
        ],
        table: {
          head: ["Apa yang penting", "Daikin", "Panasonic"],
          rows: [
            ["Alat ganti dari kedai bebas", "Paling luas, biasanya minggu sama", "Ada, julat lebih sempit"],
            ["Juruteknik biasa boleh mendiagnosis", "Boleh, kerosakan didokumenkan baik", "Boleh, papan baharu perlu manual"],
            ["Bunyi dalaman pada kelajuan rendah", "Baik", "Biasanya lebih senyap"],
            ["Isipadu udara pada tetapan sama", "Sedikit lebih banyak", "Aliran lebih lembut"],
            ["Kerosakan paling biasa kami lihat", "Saliran, galas kipas model lama", "Papan dan sensor pada inverter"],
            ["Kedua-duanya rosak kerana", "Gegelung yang tidak pernah dicuci", "Gegelung yang tidak pernah dicuci"],
          ],
        },
      },
      {
        heading: "Kos yang tiada dalam perbandingan",
        paragraphs: [
          "Harga beli hanyalah kira-kira satu pertiga daripada kos unit selama sepuluh tahun. Selebihnya ialah pemasangan, servis dan dua atau tiga pembaikan yang normal bagi mana-mana mesin yang berjalan lapan jam setiap malam dalam udara Malaysia. Dua unit pada harga yang sama boleh berbeza seribu ringgit dalam sedekad hanya pada tiga perkara itu.",
        ],
        bullets: [
          "Pemasangan: vakum yang betul, flare diketatkan mengikut spesifikasi dan saliran dengan cerun yang betul. Tersilap mana-mana satu, pembaikan dalam dua tahun, pada kedua-dua jenama.",
          "Laluan paip: 7 kaki pertama termasuk; selebihnya, tembaga dicaj setiap kaki. Laluan panjang yang tidak ditambah gas akan lemah selamanya.",
          "Servis: RM 120 hingga RM 160 dua kali setahun mengalahkan RM 640 sekali setiap empat tahun, pada kedua-dua jenama, setiap kali.",
          "Alat ganti: papan ialah bahagian mahal pada kedua-dua jenama; kapasitor yang murah. Mengetahui yang mana satu anda disebut harga lebih penting daripada logo.",
          "Waranti: kerja tangan kami sebulan, tertulis dalam sebut harga. Waranti pengeluar berasingan dan tidak melindungi pemasangan yang buruk.",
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
          "不管选哪个，预算要留给安装和保养，不是只留给那台机器。装得烂的 RM 1,700，十年下来比装得好的 RM 1,900 更贵。",
        ],
      },
      {
        heading: "一张表看完对比",
        paragraphs: [
          "如果您已经读到这里，只想要一个可以截图发给另一半的结论，就是这个。它不是判决 —— 同样是那五组取舍，只是拆开摆出来，让您看清自己真正在意哪一项。这里没有任何一句是在讲我们没在马来西亚目录里见过的机型。",
        ],
        table: {
          head: ["看重的点", "Daikin", "Panasonic"],
          rows: [
            ["独立零件店供应", "最广，通常当周有货", "有，但范围较窄"],
            ["普通技师能否诊断", "能，故障资料齐全", "能，新电板要查手册"],
            ["低风量时室内噪音", "良好", "通常更安静"],
            ["同档位的风量", "略大一些", "气流更柔"],
            ["我们最常见的故障", "排水、旧机风轮轴承", "变频机的电板与传感器"],
            ["两者共同的死因", "从来不洗盘管", "从来不洗盘管"],
          ],
        },
      },
      {
        heading: "对比表里从来不写的成本",
        paragraphs: [
          "买入价大约只占一台机器十年总花费的三分之一。其余是安装、保养，以及在马来西亚空气里每晚运转八小时、任何机器都躲不掉的两次小修。同价位两台机器，光这三项，十年下来就能差上一千令吉。",
        ],
        bullets: [
          "安装：该抽的真空、该按规格上的扭力、该有的排水坡度。少任何一项，两年内就要修，两个牌子都一样。",
          "管线：首 7 英尺含在价内，之后铜管按尺计费。长管路若不补冷媒，会一直冷得软弱。",
          "保养：一年两次 RM 120 到 RM 160，永远胜过四年一次 RM 640，两个牌子都一样。",
          "零件：电板是两家的贵零件，电容是便宜的那个。知道报价报的是哪一个，比看商标重要。",
          "保修：我们的工艺保修是一个月，写在报价单上。原厂保修是另一回事，并不保障装得不好的工程。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Do you service both brands? Which do you see more of?",
        answer: "We service both, along with 19 other brands in Malaysia, at the same price per unit — servicing is not priced by badge. Daikin is the more common unit in KL and Selangor, so we replace more Daikin fan bearings; but the fault we repair most often on either brand is a drain that was never flushed.",
      },
      {
        question: "Which brand is better for a rental unit?",
        answer: "The one whose parts are stocked near the unit, because a rental cannot wait two weeks for a board. In most of the Klang Valley that is Daikin, which is also why a tenant recognises it. For a quiet bedroom you live in yourself, Panasonic at low fan speed is the more comfortable of the two.",
      },
      {
        question: "Is a cheap inverter from either brand a risk?",
        answer: "The board is, not the brand. Entry-level inverter models from both use proprietary control boards that cost a meaningful fraction of a new unit to replace, and they are less likely to be held by an independent parts shop. If a repair is quoted above roughly half the price of a new unit, replacement is the honest recommendation — and we say so before doing the work.",
      },
      {
        question: "Which one is easier to get parts for in Malaysia?",
        answer:
          "Both are well supported in the Klang Valley, but the specific part matters: boards and compressors are stocked differently by model, not by brand. Ask your technician which model numbers they see most often.",
      },
      {
        question: "Do both brands need the same servicing?",
        answer:
          "Yes. A wash is a wash. The differences show up in access: how the blower and the drain pan come out, and whether the panel clips survive being taken off twice a year.",
      },
    ],
    ms: [
      {
        question: "Adakah anda servis kedua-dua jenama? Mana lebih banyak anda lihat?",
        answer: "Kami servis kedua-duanya, bersama 19 jenama lain di Malaysia, pada harga sama seunit — servis tidak dihargakan mengikut lambang. Daikin lebih biasa di KL dan Selangor, jadi lebih banyak galas kipas Daikin yang kami ganti; tetapi kerosakan yang paling kerap kami baiki pada kedua-dua jenama ialah saliran yang tidak pernah dikumbah.",
      },
      {
        question: "Jenama mana lebih baik untuk unit sewa?",
        answer: "Yang alat gantinya ada stok berhampiran unit itu, kerana rumah sewa tidak boleh menunggu dua minggu untuk papan kawalan. Di kebanyakan Lembah Klang itu Daikin, dan itulah juga sebab penyewa mengenalinya. Untuk bilik tidur sendiri yang tenang, Panasonic pada kelajuan kipas rendah lebih selesa antara keduanya.",
      },
      {
        question: "Adakah inverter murah daripada mana-mana jenama berisiko?",
        answer: "Papannya, bukan jenamanya. Model inverter peringkat masuk daripada kedua-dua jenama menggunakan papan kawalan proprietari yang kosnya sebahagian besar harga unit baharu, dan lebih jarang disimpan kedai alat ganti bebas. Jika pembaikan disebut melebihi kira-kira separuh harga unit baharu, penggantian ialah cadangan yang jujur — dan kami katakan sebelum kerja bermula.",
      },
      {
        question: "Mana lebih mudah mendapat alat ganti di Malaysia?",
        answer:
          "Kedua-duanya disokong baik di Lembah Klang, tetapi alat ganti tertentu penting: papan dan kompresor disimpan mengikut model, bukan jenama. Tanya juruteknik anda model mana yang paling kerap mereka temui.",
      },
      {
        question: "Adakah kedua-dua jenama memerlukan servis yang sama?",
        answer:
          "Ya. Cucian tetap cucian. Perbezaannya muncul pada akses: bagaimana blower dan dulang saliran keluar, dan sama ada klip panel tahan ditanggalkan dua kali setahun.",
      },
    ],
    zh: [
      {
        question: "两个牌子你们都做吗？哪个见得多？",
        answer: "都做，连同马来西亚另外 19 个品牌，按台同价 —— 保养不按商标定价。吉隆坡与雪兰莪 Daikin 的数量更多，所以我们换的 Daikin 风轮轴承更多；但两个牌子上我们修得最多的，都是从来没疏通过的排水管。",
      },
      {
        question: "出租房用哪个牌子更好？",
        answer: "用零件在附近有货的那个，因为出租房等不了两周的电板。在巴生谷多数地区就是 Daikin，租客也认得它。若是您自己睡的安静卧室，低风量下 Panasonic 更舒服。",
      },
      {
        question: "两个牌子的便宜变频机有风险吗？",
        answer: "风险在电板，不在牌子。两个牌子的入门变频机都用专用控制板，换一块的价格占新机相当大比例，独立零件店也较少备货。如果维修报价超过新机价的一半左右，换新才是诚实的建议 —— 我们会在动手前说清楚。",
      },
      {
        question: "在马来西亚哪个更容易拿到零件？",
        answer:
          "两个在巴生谷的支援都不错，但关键看具体零件：主板和压缩机是按机型备货，不是按品牌。问你的技师最常遇到哪些型号。",
      },
      {
        question: "两个牌子的保养一样吗？",
        answer:
          "一样，洗就是洗。差别在拆装：风轮和接水盘怎么拿出来，面板卡扣经不经得起一年拆两次。",
      },
    ],
  },
  related: {
    services: ["installation", "servicing", "repair"],
    problems: ["notCooling", "noisy"],
  },
};

export default post;
