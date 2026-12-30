import type { BlogPost } from "@/lib/content/types";

/**
 * The inclusion post. Written to be read next to `/aircond-price-included`: the
 * page is the reference table, this is the argument around it — what the free
 * lengths actually are, which parts are included but rarely named, and what is
 * genuinely extra. Every figure is an approved row.
 */
const post: BlogPost = {
  slug: "aircond-installation-whats-included",
  categoryKey: "pricing",
  category: { en: "Pricing", ms: "Harga", zh: "价格" },
  title: {
    en: "What is included in an air-cond installation — down to the casing, the bracket and the switch",
    ms: "Apa yang termasuk dalam pemasangan aircond — hingga ke sarung, braket dan suis",
    zh: "空调安装到底包含什么 —— 线槽、挂架、开关，一项一项说清",
  },
  excerpt: {
    en: "7 ft of copper, 7 ft of wiring with its PVC casing, 7 ft of copper casing, 10 ft of bare drain pipe, the outdoor bracket and one power switch. Here is the list, with the rate for everything beyond it.",
    ms: "7 kaki tembaga, 7 kaki pendawaian dengan sarung PVC, 7 kaki sarung tembaga, 10 kaki paip saliran kosong, braket luar dan satu suis kuasa. Inilah senarainya, dengan kadar untuk apa-apa melebihinya.",
    zh: "铜管 7 英尺、电线连带 PVC 线槽 7 英尺、铜管线槽 7 英尺、光排水管 10 英尺、室外挂架与一个电源开关。清单在这里，超出部分的费率也一起给出。",
  },
  differentiator: {
    en: "The price list tells you what installation costs. This post tells you what that money buys, in feet and in parts, so you can measure a quotation against a wall instead of against another advert.",
    ms: "Senarai harga memberitahu kos pemasangan. Pos ini memberitahu apa yang wang itu beli, dalam kaki dan dalam bahagian, supaya anda boleh mengukur sebut harga pada dinding, bukan pada iklan lain.",
    zh: "价目表告诉你安装要多少钱。这一篇告诉你那笔钱买到了什么 —— 以英尺和配件计 —— 让你拿报价单去量墙，而不是去比另一张广告。",
  },
  date: "2026-12-30",
  pricesChecked: "2026-12-30",
  readingMinutes: 7,
  image: {
    src: "/blog/aircond-installation-whats-included.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "Copper pipe, insulated drain hose and white PVC casing running neatly along a wall below a newly installed indoor unit",
      ms: "Paip tembaga, hos saliran bertebat dan sarung PVC putih berjalan kemas di dinding bawah unit dalam yang baru dipasang",
      zh: "新装室内机下方，铜管、保温排水管与白色 PVC 线槽整齐地沿墙走线",
    },
  },
  body: {
    en: [
      {
        heading: "The free lengths are stated in feet, so measure them",
        paragraphs: [
          "A standard installation is priced per unit by capacity: RM 360 for wall-mounted 1.0–1.5 HP, RM 420 for 2.0–2.5 HP, RM 460 for 3.0–3.5 HP; ceiling cassette from RM 390 to RM 650 across five bands. Those numbers are fixed rows, not starting points, and each one carries the same scope at every capacity.",
          "The scope is: up to 7 ft of copper pair with insulation, up to 7 ft of electrical wiring from the indoor unit to the switch, up to 7 ft of PVC casing on that wire run, up to 7 ft of copper casing over the copper, wire and insulation from the indoor unit to the outdoor unit, up to 10 ft of bare drain pipe with a fall proven by water, a standard outdoor bracket, and one power switch. Copper is charged at RM 23 per foot for 1.0–1.5 HP, RM 27 for 2.0–2.5, RM 32 for 3.0–3.5, and RM 35–40 for the larger cassette bands — but only beyond the first seven feet.",
          "That is why the first thing to do with any installation quote is to look at the run: stand where the indoor unit will go, look at where the outdoor unit can sit, and pace the distance. If it is under seven feet in a straight line and the wall does not need opening, a standard installation really is the whole price.",
        ],
      },
      {
        heading: "Three parts people assume are extra, but are not",
        paragraphs: [
          "Casing. There are two, and they cover different runs. The wire casing is the channel from the indoor unit to the power switch, hiding the electrical cable. The copper casing is the larger channel that carries the copper pair, the wire and the insulation from behind the indoor unit out to the outdoor unit — the part of the run that lives on the wall and takes the sun. Both are included for 7 ft. The drain pipe is bare on both counts — no insulation, no casing — clipped or run alongside, so its 10 ft is pipe and nothing else. Beyond 7 ft, small PVC casing is RM 7 per foot and copper casing is RM 15 per foot.",
          "The bracket and the switch. A standard outdoor bracket and one power switch are part of the installation price. What is not included is a second bracket (RM 50 for standard, RM 85 heavy-duty), a second plug point (RM 150), or a new circuit back to the switchboard.",
          "The vacuum. Every installation on this list ends with a pressure test and a vacuum before the gas is released, then a run test with the temperature split recorded. It is not a paid upgrade and it is not optional — a system commissioned without a vacuum holds moisture, and moisture plus refrigerant forms acid that quietly eats the compressor over a couple of years.",
        ],
      },
      {
        heading: "What genuinely costs extra, and why it is fair that it does",
        paragraphs: [
          "Work beyond the standard run is real work, and pricing it separately is not a trick — the trick is leaving it out of the headline and adding it at the end. Hacking and concealment is RM 30 per foot, metal trunking is RM 18 per foot, and both depend on the wall: a hollow brick wall in an older KL terrace behaves nothing like a concrete beam in a new condo.",
          "Removing an old unit is the dismantle row: RM 120 for a 1.0–1.5 HP wall unit, RM 150 for 2.0–2.5, RM 180 for 3.0–3.5, RM 200 upwards for cassette. A drain pump, where gravity cannot reach an outlet, starts at RM 400. Lifting equipment for a condenser that has to go up a sheer wall is a job cost, not a unit cost.",
          "A quotation that names these, with the rate, lets you decide before the crew arrives. A quotation that hides them turns the same work into a conversation on the day, when the unit is already out of its box.",
        ],
      },
      {
        heading: "How to compare two installation quotes in five minutes",
        paragraphs: [
          "Put both quotes side by side and ask four questions. The answers decide the comparison far more than the headline figure does.",
        ],
        bullets: [
          "How many feet of copper, and at what rate per foot beyond it?",
          "Is both casing included — the wire run to the switch, and the copper run to the outdoor unit — and for how many feet?",
          "Is the outdoor bracket included, and which bracket (standard or heavy-duty)?",
          "Is there a power switch in the price, and what happens if the isolator has to be moved?",
          "What happens to the old unit, and is disposal in the price?",
        ],
      },
    ],
    ms: [
      {
        heading: "Panjang percuma dinyatakan dalam kaki, jadi ukurlah",
        paragraphs: [
          "Pemasangan standard dihargakan seunit mengikut kapasiti: RM 360 untuk dinding 1.0–1.5 HP, RM 420 untuk 2.0–2.5 HP, RM 460 untuk 3.0–3.5 HP; cassette siling dari RM 390 hingga RM 650 merentas lima jalur. Angka itu baris tetap, bukan titik permulaan, dan setiap satu membawa skop yang sama pada setiap kapasiti.",
          "Skopnya: sehingga 7 kaki paip tembaga bertebat, sehingga 7 kaki pendawaian elektrik dari unit dalam ke suis, sehingga 7 kaki sarung PVC pada laluan wayar itu, sehingga 7 kaki sarung tembaga menutup tembaga, wayar dan penebat dari unit dalam ke unit luar, sehingga 10 kaki paip saliran kosong dengan cerun dibuktikan dengan air, braket luar standard, dan satu suis kuasa. Tembaga dicaj RM 23 sekaki untuk 1.0–1.5 HP, RM 27 untuk 2.0–2.5, RM 32 untuk 3.0–3.5, dan RM 35–40 untuk jalur cassette yang lebih besar — tetapi hanya melebihi tujuh kaki pertama.",
          "Sebab itu perkara pertama dengan mana-mana sebut harga pemasangan ialah lihat laluannya: berdiri di tempat unit dalam akan dipasang, lihat tempat unit luar boleh duduk, dan langkah jaraknya. Jika kurang tujuh kaki dalam garis lurus dan dinding tidak perlu dibuka, pemasangan standard benar-benar harga penuh.",
        ],
      },
      {
        heading: "Tiga bahagian yang disangka tambahan, tetapi tidak",
        paragraphs: [
          "Sarung. Ada dua, dan ia menutup laluan berbeza. Sarung wayar ialah saluran dari unit dalam ke suis kuasa, menyembunyikan kabel elektrik. Sarung tembaga ialah saluran lebih besar yang membawa paip tembaga, wayar dan penebat dari belakang unit dalam ke unit luar — bahagian laluan yang tinggal di dinding dan kena matahari. Kedua-duanya termasuk untuk 7 kaki. Paip saliran kosong pada kedua-dua perkara — tiada penebat, tiada sarung — diklip atau dilalukan di sisi, jadi 10 kaki itu hanyalah paip. Melebihi 7 kaki, sarung PVC kecil RM 7 sekaki dan sarung tembaga RM 15 sekaki.",
          "Braket dan suis. Braket luar standard dan satu suis kuasa ialah sebahagian daripada harga pemasangan. Yang tidak termasuk ialah braket kedua (RM 50 standard, RM 85 heavy-duty), titik palam kedua (RM 150), atau litar baharu ke papan suis.",
          "Vakum. Setiap pemasangan dalam senarai ini berakhir dengan ujian tekanan dan vakum sebelum gas dilepaskan, kemudian ujian larian dengan perbezaan suhu direkod. Ia bukan peningkatan berbayar dan bukan pilihan — sistem yang ditauliahkan tanpa vakum menyimpan kelembapan, dan kelembapan bersama refrigeran membentuk asid yang memakan kompresor dalam beberapa tahun.",
        ],
      },
      {
        heading: "Apa yang benar-benar berbayar tambahan, dan mengapa wajar",
        paragraphs: [
          "Kerja melebihi larian standard ialah kerja sebenar, dan menghargakannya berasingan bukan tipu — tipunya ialah meninggalkannya daripada harga tajuk lalu menambahnya di hujung. Pemecahan dan penyembunyian RM 30 sekaki, batang logam RM 18 sekaki, dan kedua-duanya bergantung pada dinding: dinding bata berongga di teres lama KL sama sekali berbeza daripada rasuk konkrit di kondominium baharu.",
          "Menanggalkan unit lama ialah baris buka-pasang: RM 120 untuk dinding 1.0–1.5 HP, RM 150 untuk 2.0–2.5, RM 180 untuk 3.0–3.5, RM 200 ke atas untuk cassette. Pam saliran, jika graviti tidak dapat sampai ke alur keluar, bermula RM 400. Peralatan angkat untuk kondenser yang perlu dinaikkan di dinding tegak ialah kos kerja, bukan kos unit.",
          "Sebut harga yang menyenaraikan ini, dengan kadarnya, membolehkan anda memutuskan sebelum kru tiba. Sebut harga yang menyembunyikannya menukar kerja yang sama menjadi perbualan pada hari kejadian, apabila unit sudah keluar dari kotak.",
        ],
      },
      {
        heading: "Cara membandingkan dua sebut harga pemasangan dalam lima minit",
        paragraphs: [
          "Letakkan kedua-dua sebut harga bersebelahan dan tanya empat soalan. Jawapannya menentukan perbandingan jauh lebih daripada angka tajuk.",
        ],
        bullets: [
          "Berapa kaki tembaga, dan pada kadar berapa sekaki selepas itu?",
          "Adakah kedua-dua sarung termasuk — laluan wayar ke suis, dan laluan tembaga ke unit luar — dan untuk berapa kaki?",
          "Adakah braket luar termasuk, dan braket yang mana (standard atau heavy-duty)?",
          "Adakah suis kuasa dalam harga, dan apa berlaku jika isolator perlu dialihkan?",
          "Apa jadi kepada unit lama, dan adakah pelupusan dalam harga?",
        ],
      },
    ],
    zh: [
      {
        heading: "免费长度是用英尺写的，请自己量一遍",
        paragraphs: [
          "标准安装按台、按匹数计价：壁挂 1.0–1.5 匹 RM 360、2.0–2.5 匹 RM 420、3.0–3.5 匹 RM 460；天花机五个档从 RM 390 到 RM 650。这些是固定行，不是起步价，而且每一档包含的范围完全相同。",
          "范围是：保温铜管最多 7 英尺，从室内机到开关的电线最多 7 英尺，这段电线外加 PVC 线槽 7 英尺，包覆铜管、电线与保温、从室内机到室外机的铜管线槽 7 英尺，光排水管最多 10 英尺并以水实测坡度，标准室外挂架，以及一个电源开关。铜管超出部分：1.0–1.5 匹每尺 RM 23，2.0–2.5 匹 RM 27，3.0–3.5 匹 RM 32，较大的天花机档 RM 35–40 —— 但只算超出前七英尺的部分。",
          "所以拿到安装报价，第一件事是看走线：站到室内机要装的位置，看室外机能放哪里，用脚步量距离。如果直线不到七英尺、墙体也不需要开凿，标准安装就是全部价格。",
        ],
      },
      {
        heading: "三样大家以为要加钱、其实包含的东西",
        paragraphs: [
          "线槽。有两种，覆盖的走线不同。电线线槽是从室内机到电源开关的那段，遮住电缆；铜管线槽更大，把铜管、电线与保温从室内机背后一路包到室外机 —— 也就是挂在墙上、晒太阳的那一段。两种各免费 7 英尺。排水管两样都没有 —— 不包保温，也不加线槽 —— 用管夹固定或与铜管并排走，所以那 10 英尺只有管身。超出 7 英尺后，小 PVC 线槽每尺 RM 7，铜管线槽每尺 RM 15。",
          "挂架与开关。标准室外挂架与一个电源开关都算在安装价里。不含的是第二个挂架（标准 RM 50，重型 RM 85）、第二个插座点（RM 150），或从配电箱拉一条新回路。",
          "抽真空。这份价目上的每一次安装，都在放冷媒前先打压、再抽真空，然后试运行并记录进出风温差。它不是付费升级，也不是可选项 —— 不抽真空就调试的系统里会残留水分，水分与冷媒生成酸性物质，两三年内慢慢吃掉压缩机。",
        ],
      },
      {
        heading: "真正要另计的项目，以及为什么合理",
        paragraphs: [
          "超出标准走线的工程是真工程，单独报价不是套路 —— 套路是把它们从标题价里拿掉，最后再加。打墙与隐藏走管每尺 RM 30，金属桥架每尺 RM 18，两者都取决于墙体：吉隆坡老排屋的空心砖墙，和新公寓的混凝土梁完全不是一回事。",
          "拆旧机属于拆机行：壁挂 1.0–1.5 匹 RM 120、2.0–2.5 匹 RM 150、3.0–3.5 匹 RM 180，天花机 RM 200 起。重力到不了排水口时用的排水泵 RM 400 起。需要把冷凝器吊上垂直外墙的吊装设备，是工程成本，不是机器成本。",
          "把这些连同费率写清楚的报价，让你在师傅上门之前就能决定。把这些藏起来的报价，会把同样的工程变成当天的一场对话 —— 那时机器已经拆箱了。",
        ],
      },
      {
        heading: "五分钟比完两份安装报价",
        paragraphs: [
          "把两份报价并排放，问四个问题。答案比标题价更能决定结果。",
        ],
        bullets: [
          "铜管多少英尺？超出后每尺多少钱？",
          "两种线槽都包含吗 —— 到开关的电线那段，和到室外机的铜管那段 —— 各多少英尺？",
          "室外挂架包含吗？是哪种挂架（标准还是重型）？",
          "价格里有电源开关吗？如果要移动隔离开关怎么算？",
          "旧机怎么处理？清运费在价格里吗？",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Is PVC casing included in the installation price?",
        answer:
          "Yes, in two parts: 7 ft of PVC casing on the wire run from the indoor unit to the switch, and 7 ft of copper casing over the copper, wire and insulation from the indoor unit to the outdoor unit. The drain pipe is bare pipe — no insulation and no casing. Beyond 7 ft it is RM 7 per foot for the wire casing and RM 15 per foot for the copper casing.",
      },
      {
        question: "Is the outdoor bracket extra?",
        answer:
          "A standard outdoor bracket is included. A heavy-duty bracket (RM 85 per set) or a second bracket position (RM 50 per set) is charged on its own row, because it is a different part carrying a different load.",
      },
      {
        question: "What if my pipe run is longer than 7 ft?",
        answer:
          "It is charged per foot on the published rate for the capacity — RM 23, 27, 32 or 35–40 depending on the band — and it appears on the quotation as a quantity times a rate, before any drilling starts.",
      },
    ],
    ms: [
      {
        question: "Adakah sarung PVC termasuk dalam harga pemasangan?",
        answer:
          "Ya, dalam dua bahagian: 7 kaki sarung PVC pada laluan wayar dari unit dalam ke suis, dan 7 kaki sarung tembaga menutup tembaga, wayar dan penebat dari unit dalam ke unit luar. Paip saliran ialah paip kosong — tanpa penebat dan tanpa sarung. Melebihi 7 kaki, RM 7 sekaki untuk sarung wayar dan RM 15 sekaki untuk sarung tembaga.",
      },
      {
        question: "Adakah braket luar tambahan?",
        answer:
          "Braket luar standard termasuk. Braket heavy-duty (RM 85 seset) atau kedudukan braket kedua (RM 50 seset) dicaj pada barisnya sendiri, kerana ia bahagian berbeza yang menanggung beban berbeza.",
      },
      {
        question: "Bagaimana jika laluan paip saya melebihi 7 kaki?",
        answer:
          "Ia dicaj sekaki pada kadar rasmi untuk kapasiti itu — RM 23, 27, 32 atau 35–40 bergantung pada jalur — dan muncul dalam sebut harga sebagai kuantiti kali kadar, sebelum penggerudian bermula.",
      },
    ],
    zh: [
      {
        question: "PVC 线槽包含在安装价里吗？",
        answer:
          "包含，分两部分：从室内机到开关的电线线槽 7 英尺，以及包覆铜管、电线与保温、从室内机到室外机的铜管线槽 7 英尺。排水管是光管 —— 不包保温，也不加线槽。超出 7 英尺后，电线线槽每尺 RM 7，铜管线槽每尺 RM 15。",
      },
      {
        question: "室外挂架要另外加钱吗？",
        answer:
          "标准室外挂架已包含。重型挂架（每套 RM 85）或第二个挂架位置（每套 RM 50）按各自价目另计，因为那是承重不同的另一个部件。",
      },
      {
        question: "如果我的管超过 7 英尺怎么办？",
        answer:
          "按该匹数的公开费率每尺计 —— 视档位为 RM 23、27、32 或 35–40 —— 并在动工打孔前，以“数量 × 单价”写在报价单上。",
      },
    ],
  },
  related: {
    services: ["installation", "gasTopUp"],
    problems: ["freezing", "noisy"],
    posts: ["why-cheap-aircond-quote-costs-more", "aircond-service-same-day-kl"],
  },
};

export default post;
